using System;
using System.Threading.Tasks;
using System.Windows;
using FrameForge.Core;

namespace ResetExplode;

public partial class MainWindow
{
    private SelfUpdateInfo? _pendingSelfUpdate;
    private bool _selfUpdateRunning;

    private async Task CheckHyperCoreSelfUpdateAsync()
    {
        try
        {
            await Task.Delay(3500);
            var info = await SelfUpdater.CheckForUpdateAsync();
            if (info == null || !info.HasUpdate) return;

            _pendingSelfUpdate = info;
            SelfUpdateHeading.Text = $"HyperCore {info.TagName} disponível (atual: v{info.CurrentVersion.ToString(3)})";
            SelfUpdateNotes.Text = string.IsNullOrWhiteSpace(info.ReleaseNotes)
                ? "Nova versão disponível no repositório oficial FrameForge-Beta/HyperCore-Beta."
                : info.ReleaseNotes;
            SelfUpdateProgressTrack.Visibility = Visibility.Collapsed;
            SelfUpdateStatus.Visibility = Visibility.Collapsed;
            SelfUpdateOverlay.Visibility = Visibility.Visible;
        }
        catch { }
    }

    private void BtnSelfUpdateLater_Click(object sender, RoutedEventArgs e)
    {
        if (_selfUpdateRunning) return;
        SelfUpdateOverlay.Visibility = Visibility.Collapsed;
    }

    private async void BtnSelfUpdateNow_Click(object sender, RoutedEventArgs e)
    {
        if (_selfUpdateRunning || _pendingSelfUpdate == null) return;
        _selfUpdateRunning = true;
        BtnSelfUpdateNow.IsEnabled = false;
        BtnSelfUpdateLater.IsEnabled = false;
        SelfUpdateProgressTrack.Visibility = Visibility.Visible;
        SelfUpdateStatus.Visibility = Visibility.Visible;
        SelfUpdateProgress.ScaleX = 0;
        SelfUpdateStatus.Text = "A transferir atualização de FrameForge-Beta/HyperCore-Beta…";

        try
        {
            var progress = new Progress<(double Percent, string Status)>(p =>
            {
                SelfUpdateProgress.ScaleX = Math.Clamp(p.Percent / 100.0, 0, 1);
                SelfUpdateStatus.Text = p.Status;
            });

            await SelfUpdater.DownloadAndApplyAsync(_pendingSelfUpdate, progress);
            Application.Current.Shutdown();
        }
        catch (Exception ex)
        {
            _selfUpdateRunning = false;
            BtnSelfUpdateNow.IsEnabled = true;
            BtnSelfUpdateLater.IsEnabled = true;
            SelfUpdateStatus.Text = "Erro ao atualizar: " + ex.Message;
        }
    }
}
