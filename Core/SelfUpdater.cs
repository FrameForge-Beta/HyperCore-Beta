using System;
using System.Diagnostics;
using System.IO;
using System.Net.Http;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

namespace FrameForge.Core;

public sealed record SelfUpdateInfo(
    Version CurrentVersion,
    Version LatestVersion,
    string TagName,
    string ReleaseNotes,
    string HtmlUrl,
    string? SetupExeUrl,
    string? SetupExeName,
    string? SingleExeUrl,
    string? SingleExeSha256Url)
{
    public bool HasUpdate => LatestVersion > CurrentVersion;
}

/// <summary>
/// Sistema de atualização automática do próprio HyperCore.
/// Consulta sempre o novo repositório oficial: FrameForge-Beta/HyperCore-Beta.
/// Suporta tanto atualização por instalador (HyperCore-Setup-*.exe) quanto substituição
/// direta de executável single-file (HyperCore.exe + verificação SHA-256).
/// </summary>
public static class SelfUpdater
{
    public const string RepoOwner = "FrameForge-Beta";
    public const string RepoName = "HyperCore-Beta";
    public const string LatestReleaseApiUrl = $"https://api.github.com/repos/{RepoOwner}/{RepoName}/releases/latest";

    private static readonly HttpClient Http = CreateClient();

    public static Version CurrentVersion =>
        Assembly.GetExecutingAssembly().GetName().Version is { } v
            ? new Version(v.Major, v.Minor, Math.Max(0, v.Build))
            : new Version(0, 5, 6);

    private static HttpClient CreateClient()
    {
        var c = new HttpClient { Timeout = TimeSpan.FromMinutes(10) };
        c.DefaultRequestHeaders.TryAddWithoutValidation("User-Agent", $"HyperCore/{CurrentVersion}");
        c.DefaultRequestHeaders.TryAddWithoutValidation("Accept", "application/vnd.github+json");
        return c;
    }

    public static async Task<SelfUpdateInfo?> CheckForUpdateAsync(CancellationToken ct = default)
    {
        using var req = new HttpRequestMessage(HttpMethod.Get, LatestReleaseApiUrl);
        using var resp = await Http.SendAsync(req, HttpCompletionOption.ResponseHeadersRead, ct);
        if (!resp.IsSuccessStatusCode) return null;

        await using var stream = await resp.Content.ReadAsStreamAsync(ct);
        using var doc = await JsonDocument.ParseAsync(stream, cancellationToken: ct);
        var root = doc.RootElement;

        string tag = root.TryGetProperty("tag_name", out var tagEl) ? (tagEl.GetString() ?? "") : "";
        if (!TryParseTagVersion(tag, out var latest)) return null;

        string body = root.TryGetProperty("body", out var bodyEl) ? (bodyEl.GetString() ?? "") : "";
        string htmlUrl = root.TryGetProperty("html_url", out var urlEl) ? (urlEl.GetString() ?? "") : "";

        string? setupUrl = null;
        string? setupName = null;
        string? singleUrl = null;
        string? shaUrl = null;

        if (root.TryGetProperty("assets", out var assets) && assets.ValueKind == JsonValueKind.Array)
        {
            foreach (var asset in assets.EnumerateArray())
            {
                string name = asset.TryGetProperty("name", out var nEl) ? (nEl.GetString() ?? "") : "";
                string dl = asset.TryGetProperty("browser_download_url", out var dEl) ? (dEl.GetString() ?? "") : "";
                if (string.IsNullOrWhiteSpace(name) || string.IsNullOrWhiteSpace(dl)) continue;

                if (name.Equals("HyperCore.exe", StringComparison.OrdinalIgnoreCase))
                    singleUrl = dl;
                else if (name.Equals("HyperCore.exe.sha256", StringComparison.OrdinalIgnoreCase))
                    shaUrl = dl;
                else if (name.StartsWith("HyperCore-Setup", StringComparison.OrdinalIgnoreCase) &&
                         name.EndsWith(".exe", StringComparison.OrdinalIgnoreCase))
                {
                    setupUrl = dl;
                    setupName = name;
                }
            }
        }

        return new SelfUpdateInfo(
            CurrentVersion,
            latest,
            tag,
            body.Trim(),
            htmlUrl,
            setupUrl,
            setupName,
            singleUrl,
            shaUrl);
    }

    public static async Task DownloadAndApplyAsync(
        SelfUpdateInfo info,
        IProgress<(double Percent, string Status)>? progress = null,
        CancellationToken ct = default)
    {
        var currentExe = Environment.ProcessPath;
        if (string.IsNullOrWhiteSpace(currentExe) || !File.Exists(currentExe))
            throw new InvalidOperationException("Não foi possível localizar o executável atual do HyperCore.");

        var currentDir = Path.GetDirectoryName(currentExe) ?? "";
        bool isInstalledViaNsis = File.Exists(Path.Combine(currentDir, "Uninstall.exe"));

        // Escolhe o método ideal conforme o tipo de instalação atual e assets disponíveis
        bool useSetup = isInstalledViaNsis && !string.IsNullOrWhiteSpace(info.SetupExeUrl)
                        || string.IsNullOrWhiteSpace(info.SingleExeUrl);

        var tempDir = Path.Combine(Path.GetTempPath(), "HyperCore-Update");
        Directory.CreateDirectory(tempDir);

        if (useSetup && !string.IsNullOrWhiteSpace(info.SetupExeUrl))
        {
            var setupPath = Path.Combine(tempDir, info.SetupExeName ?? $"HyperCore-Setup-{info.LatestVersion}.exe");
            await DownloadFileAsync(info.SetupExeUrl, setupPath, progress, ct);

            progress?.Report((100, "Iniciando instalador de atualização…"));
            var batPath = Path.Combine(tempDir, "apply-setup.cmd");
            var script = $"""
                @echo off
                timeout /t 2 /nobreak >nul
                "{setupPath}" /S
                timeout /t 2 /nobreak >nul
                start "" "{currentExe}"
                del "%~f0"
                """;
            await File.WriteAllTextAsync(batPath, script, Encoding.UTF8, ct);

            Process.Start(new ProcessStartInfo("cmd.exe", $"/c \"{batPath}\"")
            {
                UseShellExecute = false,
                CreateNoWindow = true
            });
            return;
        }

        if (!string.IsNullOrWhiteSpace(info.SingleExeUrl))
        {
            var newExePath = Path.Combine(tempDir, "HyperCore.new.exe");
            await DownloadFileAsync(info.SingleExeUrl, newExePath, progress, ct);

            if (!string.IsNullOrWhiteSpace(info.SingleExeSha256Url))
            {
                progress?.Report((99, "Verificando integridade SHA-256…"));
                var expectedRaw = (await Http.GetStringAsync(info.SingleExeSha256Url, ct)).Trim();
                var expectedHash = expectedRaw.Split(new[] { ' ', '\t', '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries)[0];
                var actualHash = await ComputeSha256Async(newExePath, ct);
                if (!actualHash.Equals(expectedHash, StringComparison.OrdinalIgnoreCase))
                {
                    try { File.Delete(newExePath); } catch { }
                    throw new InvalidOperationException("Falha na verificação SHA-256 do executável transferido.");
                }
            }

            progress?.Report((100, "Aplicando atualização e reiniciando HyperCore…"));
            var batPath = Path.Combine(tempDir, "apply-single.cmd");
            var script = $"""
                @echo off
                set "TARGET={currentExe}"
                set "SOURCE={newExePath}"
                :waitloop
                timeout /t 1 /nobreak >nul
                move /y "%SOURCE%" "%TARGET%" >nul 2>&1
                if errorlevel 1 goto waitloop
                start "" "%TARGET%"
                del "%~f0"
                """;
            await File.WriteAllTextAsync(batPath, script, Encoding.UTF8, ct);

            Process.Start(new ProcessStartInfo("cmd.exe", $"/c \"{batPath}\"")
            {
                UseShellExecute = false,
                CreateNoWindow = true
            });
            return;
        }

        throw new InvalidOperationException("A release mais recente não contém um executável compatível.");
    }

    private static async Task DownloadFileAsync(
        string url,
        string destinationPath,
        IProgress<(double Percent, string Status)>? progress,
        CancellationToken ct)
    {
        using var resp = await Http.GetAsync(url, HttpCompletionOption.ResponseHeadersRead, ct);
        resp.EnsureSuccessStatusCode();

        long? total = resp.Content.Headers.ContentLength;
        await using var src = await resp.Content.ReadAsStreamAsync(ct);
        await using var dst = new FileStream(destinationPath, FileMode.Create, FileAccess.Write, FileShare.None, 81920, useAsync: true);

        var buffer = new byte[81920];
        long readTotal = 0;
        int read;
        while ((read = await src.ReadAsync(buffer, ct)) > 0)
        {
            await dst.WriteAsync(buffer.AsMemory(0, read), ct);
            readTotal += read;
            if (total.HasValue && total.Value > 0)
            {
                double pct = Math.Min(98, readTotal * 100.0 / total.Value);
                progress?.Report((pct, $"Transferindo atualização… {readTotal / (1024.0 * 1024.0):0.0} / {total.Value / (1024.0 * 1024.0):0.0} MB ({pct:0}%)"));
            }
            else
            {
                progress?.Report((50, $"Transferindo atualização… {readTotal / (1024.0 * 1024.0):0.0} MB"));
            }
        }
    }

    private static async Task<string> ComputeSha256Async(string path, CancellationToken ct)
    {
        await using var fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.Read, 81920, useAsync: true);
        using var sha = SHA256.Create();
        var hash = await sha.ComputeHashAsync(fs, ct);
        return Convert.ToHexString(hash).ToLowerInvariant();
    }

    private static bool TryParseTagVersion(string tag, out Version version)
    {
        version = new Version(0, 0, 0);
        if (string.IsNullOrWhiteSpace(tag)) return false;
        var clean = tag.Trim().TrimStart('v', 'V');
        int dash = clean.IndexOf('-');
        if (dash > 0) clean = clean[..dash];
        if (!Version.TryParse(clean, out var parsed) || parsed == null) return false;
        version = new Version(parsed.Major, parsed.Minor, Math.Max(0, parsed.Build));
        return true;
    }
}
