// =============================================================================
// HyperCore v0.5.7 — Motor do Simulador Interativo (100% fiel à aplicação WPF)
// =============================================================================

const NAV_SECTIONS = [
    {
        id: 'home', group: '', title: 'Início', icon: '🏠',
        desc: 'A nota do teu PC, o que melhorar e o estado ao vivo.',
        tabs: [{ id: 'home', title: 'Início' }]
    },
    {
        id: 'games', group: 'JOGAR', title: 'Jogos', icon: '🎮',
        desc: 'Os teus jogos, FPS medidos e o que travou em cada sessão.',
        tabs: [
            { id: 'games_lib', title: 'Biblioteca' },
            { id: 'games_sessions', title: 'Sessões gravadas' }
        ]
    },
    {
        id: 'overlay', group: 'JOGAR', title: 'Overlay', icon: '🖥️',
        desc: 'FPS, temperaturas e gargalos por cima do jogo (sem injeção, 100% Anti-Cheat Safe).',
        tabs: [{ id: 'overlay_main', title: 'Overlay Externo' }]
    },
    {
        id: 'net', group: 'JOGAR', title: 'Rede para jogos', icon: '🌐',
        desc: 'Ping, perdas, lag quando alguém usa a net (Bufferbloat) e DNS mais rápido.',
        tabs: [
            { id: 'net_ping', title: 'Ping & Bufferbloat' },
            { id: 'net_dns', title: 'Benchmark de DNS' }
        ]
    },
    {
        id: 'gamemode', group: 'JOGAR', title: 'Modo Jogo', icon: '⚡',
        desc: 'Um clique antes de jogar: fecha o que pesa em fundo, liberta RAM e repõe ao sair.',
        tabs: [{ id: 'gamemode_main', title: 'Modo Jogo' }]
    },
    {
        id: 'scan', group: 'DESEMPENHO', title: 'Scan e afinação', icon: '🔍',
        desc: 'Mede CPU, RAM, disco e gráfica, afina a gráfica com segurança e sugere upgrades.',
        tabs: [{ id: 'scan_main', title: 'Scan Completo' }]
    },
    {
        id: 'levels', group: 'DESEMPENHO', title: 'Níveis de desempenho', icon: '🚀',
        desc: 'Ajustes seguros para ganhar fluidez, escolhidos por nível, e tudo o que o PC precisa para jogar.',
        tabs: [
            { id: 'levels_tiers', title: 'Níveis (Seguro / Equilibrado / Competitivo)' },
            { id: 'levels_gamer', title: 'Configuração gamer (Hz, HAGS, Shaders)' }
        ]
    },
    {
        id: 'oc', group: 'DESEMPENHO', title: 'Overclock', icon: '🎛️',
        desc: 'Mais velocidade na placa gráfica com limites seguros e Crash Guard.',
        tabs: [
            { id: 'oc_gpu', title: 'Overclock da Gráfica' },
            { id: 'oc_fans', title: 'Ventoinhas' }
        ]
    },
    {
        id: 'clean', group: 'DESEMPENHO', title: 'Limpeza e arranque', icon: '🧹',
        desc: 'Programas que abrem com o Windows, limpeza de temporários e mapa visual do disco.',
        tabs: [
            { id: 'clean_startup', title: 'Programas no arranque' },
            { id: 'clean_disk', title: 'Mapa de disco' },
            { id: 'clean_temp', title: 'Limpeza de temporários' }
        ]
    },
    {
        id: 'mypc', group: 'O MEU PC', title: 'O meu PC', icon: '💻',
        desc: 'Peças, temperaturas, gráfica, saúde dos discos (S.M.A.R.T.) e energia.',
        tabs: [
            { id: 'mypc_sys', title: 'Sistema & Gráfica' },
            { id: 'mypc_sensors', title: 'Sensores ao vivo' },
            { id: 'mypc_disks', title: 'Discos (S.M.A.R.T.)' }
        ]
    },
    {
        id: 'tests', group: 'O MEU PC', title: 'Testes', icon: '🎯',
        desc: 'Benchmark, stress test térmico e suite 6-em-1 de periféricos.',
        tabs: [
            { id: 'tests_periph', title: 'Periféricos (Rato · Teclado · Ecrã · Comando · Fones)' },
            { id: 'tests_bench', title: 'Benchmark & Stress Test' }
        ]
    },
    {
        id: 'drivers', group: 'O MEU PC', title: 'Drivers e RGB', icon: '🔌',
        desc: 'Drivers atualizados, backup antes de formatar, luzes RGB e ferramentas Maker/Arduino.',
        tabs: [
            { id: 'drv_main', title: 'Drivers & Backup' },
            { id: 'drv_rgb', title: 'Iluminação RGB' },
            { id: 'drv_maker', title: 'Maker · Portas COM & Seriais' }
        ]
    },
    {
        id: 'apps', group: 'O MEU PC', title: 'Aplicações', icon: '📦',
        desc: 'Atualiza apps instalados, instala em lote (+16.500 apps winstall) e desinstala com limpeza de resíduos (Revo).',
        tabs: [
            { id: 'apps_update', title: 'Atualizar aplicações' },
            { id: 'apps_install', title: 'Instalar aplicações' },
            { id: 'apps_uninstall', title: 'Desinstalar aplicações' }
        ]
    },
    {
        id: 'undo', group: 'FOOTER', title: 'Central Desfazer', icon: '↩️',
        desc: 'Tudo o que o HyperCore mudou, para desfazer com um clique.',
        tabs: [{ id: 'undo_main', title: 'Central Desfazer' }]
    },
    {
        id: 'help', group: 'FOOTER', title: 'Ajuda', icon: '❓',
        desc: 'Dicas que dão mesmo FPS, o que é mito e glossário técnico explicado.',
        tabs: [
            { id: 'help_tips', title: 'Dicas e mitos de FPS' },
            { id: 'help_glossary', title: 'Glossário' }
        ]
    },
    {
        id: 'settings', group: 'FOOTER', title: 'Configurações', icon: '⚙️',
        desc: 'Arranque com o Windows, área de notificação e atualizações automáticas do HyperCore.',
        tabs: [{ id: 'settings_main', title: 'Configurações' }]
    }
];

// Estado reativo do Simulador
const state = {
    activeSectionId: 'home',
    activeTabId: 'home',
    score: 89,
    gameModeOn: false,
    activeLevel: 'Equilibrado',
    periphTab: 'screen',
    pixelFixerOpen: false,
    ocCore: 135,
    ocMem: 600,
    ocPower: 108,
    // Aba 1: Atualizar aplicações
    appsViewExclusions: false,
    appsUpdatedSession: 0,
    appsSearch: '',
    updatableApps: [
        { id: 'Google.Antigravity', name: 'Antigravity 2.34.0', cur: '2.34.0', avail: '2.35.2', src: 'winget', selected: true, excluded: false, status: '', state: 'Available' },
        { id: 'Discord.Discord', name: 'Discord', cur: '1.0.9168', avail: '1.0.9172', src: 'winget', selected: true, excluded: false, status: '', state: 'Available' },
        { id: 'Valve.Steam', name: 'Steam', cur: '2.10.91.91', avail: '2.10.94.12', src: 'winget', selected: true, excluded: false, status: '', state: 'Available' },
        { id: 'OBSProject.OBSStudio', name: 'OBS Studio', cur: '31.0.1', avail: '31.2.0', src: 'winget', selected: false, excluded: false, status: '', state: 'Available' },
        { id: 'TechPowerUp.GPU-Z', name: 'TechPowerUp GPU-Z', cur: '2.71.0', avail: '2.72.0', src: 'winget', selected: true, excluded: false, status: '', state: 'Available' },
        { id: 'CrystalDewWorld.CrystalDiskInfo', name: 'CrystalDiskInfo', cur: '9.9.4', avail: '9.9.5', src: 'winget', selected: false, excluded: false, status: '', state: 'Available' },
        { id: 'WeMod.WeMod', name: 'WeMod', cur: '11.6.0', avail: '12.70.0', src: 'winget', selected: false, excluded: true, status: '', state: 'Available' }
    ],
    // Aba 2: Instalar aplicações (Winstall API)
    catalogCategory: 'trending',
    catalogSearch: '',
    catalogViewQueue: false,
    catalogInstalledSession: 0,
    catalogApps: [
        { id: 'Google.Chrome', name: 'Google Chrome', pub: 'Google LLC', ver: '158.0.8127', dl: '10.5k', cat: 'browser', desc: 'Navegador rápido, seguro e personalizável.', selected: false, installed: true, state: 'Done' },
        { id: 'Brave.Brave', name: 'Brave Browser', pub: 'Brave Software', ver: '158.1.100', dl: '4.2k', cat: 'browser', desc: 'Navegador focado em privacidade com bloqueador de anúncios integrado.', selected: true, installed: false, state: 'Idle' },
        { id: 'Mozilla.Firefox', name: 'Mozilla Firefox', pub: 'Mozilla', ver: '145.0.2', dl: '6.1k', cat: 'browser', desc: 'Navegador código aberto rápido e independente.', selected: false, installed: false, state: 'Idle' },
        { id: 'Discord.Discord', name: 'Discord', pub: 'Discord Inc.', ver: '1.0.9172', dl: '14.8k', cat: 'chat', desc: 'Voz, vídeo e chat para comunidades e jogadores.', selected: false, installed: true, state: 'Done' },
        { id: 'Valve.Steam', name: 'Steam', pub: 'Valve Corporation', ver: '2.10.94', dl: '19.2k', cat: 'gaming', desc: 'A maior plataforma de jogos para PC.', selected: false, installed: true, state: 'Done' },
        { id: 'EpicGames.EpicGamesLauncher', name: 'Epic Games Launcher', pub: 'Epic Games', ver: '1.3.119', dl: '8.4k', cat: 'gaming', desc: 'Loja de jogos, Unreal Engine e jogos gratuitos semanais.', selected: true, installed: false, state: 'Idle' },
        { id: 'Playnite.Playnite', name: 'Playnite', pub: 'Josef Nemec', ver: '10.35', dl: '3.1k', cat: 'gaming', desc: 'Gestor open-source que unifica todas as tuas bibliotecas de jogos.', selected: false, installed: false, state: 'Idle' },
        { id: 'VideoLAN.VLC', name: 'VLC media player', pub: 'VideoLAN', ver: '3.0.21', dl: '12.9k', cat: 'media', desc: 'Reprodutor multimédia gratuito e open-source que reproduz tudo.', selected: true, installed: false, state: 'Idle' },
        { id: 'OBSProject.OBSStudio', name: 'OBS Studio', pub: 'OBS Project', ver: '31.2.0', dl: '9.7k', cat: 'media', desc: 'Gravação de vídeo e transmissão ao vivo gratuita e open-source.', selected: false, installed: true, state: 'Done' },
        { id: 'Spotify.Spotify', name: 'Spotify', pub: 'Spotify AB', ver: '1.2.52', dl: '11.3k', cat: 'media', desc: 'Música e podcasts em streaming.', selected: false, installed: false, state: 'Idle' },
        { id: 'Microsoft.VisualStudioCode', name: 'Visual Studio Code', pub: 'Microsoft', ver: '1.104.2', dl: '16.4k', cat: 'developer', desc: 'Editor de código leve e poderoso com suporte a extensões.', selected: false, installed: true, state: 'Done' },
        { id: 'Git.Git', name: 'Git', pub: 'The Git Development Community', ver: '2.49.0', dl: '11.1k', cat: 'developer', desc: 'Sistema de controlo de versões distribuído.', selected: false, installed: true, state: 'Done' },
        { id: '7zip.7zip', name: '7-Zip', pub: 'Igor Pavlov', ver: '24.09', dl: '15.6k', cat: 'utility', desc: 'Compactador de ficheiros com alta taxa de compressão.', selected: false, installed: true, state: 'Done' },
        { id: 'Microsoft.PowerToys', name: 'PowerToys', pub: 'Microsoft', ver: '0.91.0', dl: '9.2k', cat: 'utility', desc: 'Utilitários de sistema para utilizadores avançados do Windows.', selected: true, installed: false, state: 'Idle' },
        { id: 'Proton.ProtonVPN', name: 'Proton VPN', pub: 'Proton AG', ver: '5.1.10', dl: '4.8k', cat: 'security', desc: 'VPN rápida e segura com foco em privacidade suíça.', selected: false, installed: false, state: 'Idle' },
        { id: 'Bitwarden.Bitwarden', name: 'Bitwarden', pub: 'Bitwarden Inc.', ver: '2026.10.1', dl: '5.5k', cat: 'security', desc: 'Gestor de palavras-passe open-source seguro.', selected: false, installed: false, state: 'Idle' }
    ],
    catalogPacks: [
        { id: 'p_gaming', name: 'Gaming Essentials', count: '4 apps', desc: 'Launchers, voz e ferramentas essenciais para qualquer PC Gamer.', preview: 'Steam · Discord · Epic Games Launcher · Playnite', appIds: ['Valve.Steam', 'Discord.Discord', 'EpicGames.EpicGamesLauncher', 'Playnite.Playnite'] },
        { id: 'p_win', name: 'Windows Essentials (Pós-Formatação)', count: '5 apps', desc: 'Coleção essencial após formatar o PC: navegador, compactador, multimédia e utilitários.', preview: 'Google Chrome · 7-Zip · VLC media player · PowerToys · Bitwarden', appIds: ['Google.Chrome', '7zip.7zip', 'VideoLAN.VLC', 'Microsoft.PowerToys', 'Bitwarden.Bitwarden'] },
        { id: 'p_dev', name: 'Developer Essentials', count: '3 apps', desc: 'Ferramentas indispensáveis para programação e controlo de código.', preview: 'Visual Studio Code · Git · PowerToys', appIds: ['Microsoft.VisualStudioCode', 'Git.Git', 'Microsoft.PowerToys'] }
    ],
    // Aba 3: Desinstalar aplicações (Revo Uninstaller)
    uninstFilter: 'all',
    uninstSearch: '',
    uninstRemovedSession: 0,
    pendingDangerProg: null,
    activeRevoProg: null,
    revoItems: [],
    installedPrograms: [
        { id: 'u1', name: 'CapCut', pub: 'ByteDance Pte. Ltd.', ver: '9.8.0', size: '684 MB', store: false, critical: false, reason: '', removed: false },
        { id: 'u2', name: 'Opera GX Stable', pub: 'Opera Software', ver: '116.0.5366', size: '312 MB', store: false, critical: false, reason: '', removed: false },
        { id: 'u3', name: 'NVIDIA Graphics Driver 572.42', pub: 'NVIDIA Corporation', ver: '572.42', size: '1,4 GB', store: false, critical: true, reason: 'Driver de hardware essencial. Desinstalar pode remover vídeo, som ou acelerador 3D do PC.', removed: false },
        { id: 'u4', name: 'Microsoft Visual C++ 2015-2022 Redistributable (x64)', pub: 'Microsoft Corporation', ver: '14.42.34433', size: '24,8 MB', store: false, critical: true, reason: 'Biblioteca/Runtime necessária para jogos e programas funcionarem corretamente.', removed: false },
        { id: 'u5', name: 'McAfee LiveSafe Trial (Bloatware)', pub: 'McAfee, LLC', ver: '16.0.121', size: '490 MB', store: false, critical: false, reason: '', removed: false },
        { id: 'u6', name: 'Clipchamp', pub: 'Microsoft Store', ver: '3.1.11920', size: '142 MB', store: true, critical: false, reason: '', removed: false },
        { id: 'u7', name: 'Microsoft Edge WebView2 Runtime', pub: 'Microsoft Corporation', ver: '133.0.3065', size: '610 MB', store: false, critical: true, reason: 'Componente importante do sistema Windows. Desinstalar pode quebrar interfaces modernas.', removed: false }
    ],
    undoItems: [
        { id: 'z1', title: 'Nível Equilibrado aplicado', when: 'Hoje às 12:04', detail: 'Modo de Jogo ativo · Game DVR desligado · Atraso de menus reduzido' },
        { id: 'z2', title: 'Taxa de atualização do monitor principal', when: 'Hoje às 11:48', detail: '144 Hz → 240 Hz (AOC AG274FZ)' },
        { id: 'z3', title: 'DNS alterado na placa Ethernet', when: 'Ontem às 22:15', detail: 'Automático (ISP) → Cloudflare (1.1.1.1 / 1.0.0.1)' }
    ]
};

// =============================================================================
// Inicialização e Navegação Lateral
// =============================================================================

function initSimulator() {
    renderSidebar();
    selectSection('home');

    // Telemetria viva no rodapé da barra lateral
    setInterval(() => {
        const cpuEl = document.getElementById('sim-live-cpu');
        const loadEl = document.getElementById('sim-live-load');
        const gpuEl = document.getElementById('sim-live-gpu');
        if (cpuEl && loadEl && gpuEl) {
            const temp = (52 + Math.random() * 4.5).toFixed(1).replace('.', ',');
            const load = Math.floor(11 + Math.random() * 14);
            const gTemp = (47 + Math.random() * 3.2).toFixed(1).replace('.', ',');
            cpuEl.textContent = `${temp} °C`;
            loadEl.textContent = `${load}%`;
            gpuEl.textContent = `${gTemp} °C`;
        }
    }, 1800);

    // Atalho global Ctrl+K para pesquisa rápida
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            openSimSearch();
        } else if (e.key === 'Escape') {
            closeSimSearch();
            closeRevoModal();
            closeDangerModal();
        }
    });
}

function renderSidebar() {
    const mainList = document.getElementById('sim-nav-list');
    const footerList = document.getElementById('sim-nav-footer');
    if (!mainList || !footerList) return;

    let mainHtml = '';
    let footerHtml = '';
    let lastGroup = null;

    for (const sec of NAV_SECTIONS) {
        const activeClass = sec.id === state.activeSectionId ? 'active' : '';
        const itemHtml = `
            <div class="sim-nav-item ${activeClass}" onclick="selectSection('${sec.id}')">
                <span class="sim-nav-icon">${sec.icon}</span>
                <span>${sec.title}</span>
            </div>
        `;

        if (sec.group === 'FOOTER') {
            footerHtml += itemHtml;
        } else {
            if (sec.group && sec.group !== lastGroup) {
                mainHtml += `<div class="sim-nav-header">${sec.group}</div>`;
                lastGroup = sec.group;
            }
            mainHtml += itemHtml;
        }
    }

    mainList.innerHTML = mainHtml;
    footerList.innerHTML = footerHtml;
}

function selectSection(sectionId, tabId = null) {
    const sec = NAV_SECTIONS.find(s => s.id === sectionId) || NAV_SECTIONS[0];
    state.activeSectionId = sec.id;
    state.activeTabId = tabId || sec.tabs[0].id;

    renderSidebar();

    document.getElementById('sim-title').textContent = sec.title;
    document.getElementById('sim-desc').textContent = sec.desc;

    const subtabsEl = document.getElementById('sim-subtabs');
    if (sec.tabs.length > 1) {
        subtabsEl.style.display = 'flex';
        subtabsEl.innerHTML = sec.tabs.map(t => `
            <button class="sim-subtab ${t.id === state.activeTabId ? 'active' : ''}" onclick="selectSection('${sec.id}', '${t.id}')">
                ${t.title}
            </button>
        `).join('');
    } else {
        subtabsEl.style.display = 'none';
        subtabsEl.innerHTML = '';
    }

    renderViewport();
}

function jumpToSimSection(sectionId, tabId = null) {
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
    selectSection(sectionId, tabId);
}

// =============================================================================
// Renderizador das Páginas do Simulador
// =============================================================================

function renderViewport() {
    const vp = document.getElementById('sim-viewport');
    if (!vp) return;

    switch (state.activeTabId) {
        case 'home': vp.innerHTML = renderHome(); break;
        case 'games_lib': vp.innerHTML = renderGamesLib(); break;
        case 'games_sessions': vp.innerHTML = renderGamesSessions(); break;
        case 'overlay_main': vp.innerHTML = renderOverlay(); break;
        case 'net_ping': vp.innerHTML = renderNetPing(); break;
        case 'net_dns': vp.innerHTML = renderNetDns(); break;
        case 'gamemode_main': vp.innerHTML = renderGameMode(); break;
        case 'scan_main': vp.innerHTML = renderScan(); break;
        case 'levels_tiers': vp.innerHTML = renderLevelsTiers(); break;
        case 'levels_gamer': vp.innerHTML = renderLevelsGamer(); break;
        case 'oc_gpu': vp.innerHTML = renderOverclock(); break;
        case 'oc_fans': vp.innerHTML = renderFans(); break;
        case 'clean_startup': vp.innerHTML = renderCleanStartup(); break;
        case 'clean_disk': vp.innerHTML = renderCleanDiskMap(); break;
        case 'clean_temp': vp.innerHTML = renderCleanTemp(); break;
        case 'mypc_sys': vp.innerHTML = renderMyPcSys(); break;
        case 'mypc_sensors': vp.innerHTML = renderMyPcSensors(); break;
        case 'mypc_disks': vp.innerHTML = renderMyPcDisks(); break;
        case 'tests_periph': vp.innerHTML = renderTestsPeriph(); break;
        case 'tests_bench': vp.innerHTML = renderTestsBench(); break;
        case 'drv_main': vp.innerHTML = renderDriversMain(); break;
        case 'drv_rgb': vp.innerHTML = renderDriversRgb(); break;
        case 'drv_maker': vp.innerHTML = renderDriversMaker(); break;
        case 'apps_update': vp.innerHTML = renderAppsUpdate(); break;
        case 'apps_install': vp.innerHTML = renderAppsInstall(); break;
        case 'apps_uninstall': vp.innerHTML = renderAppsUninstall(); break;
        case 'undo_main': vp.innerHTML = renderUndo(); break;
        case 'help_tips': vp.innerHTML = renderHelpTips(); break;
        case 'help_glossary': vp.innerHTML = renderHelpGlossary(); break;
        case 'settings_main': vp.innerHTML = renderSettings(); break;
        default: vp.innerHTML = renderHome(); break;
    }
}

// ---------------- 1. INÍCIO ----------------
function renderHome() {
    return `
        <div class="ff-card" style="display:flex;flex-wrap:wrap;gap:24px;align-items:center;padding:22px 24px;">
            <div style="width:128px;height:128px;border-radius:50%;border:6px solid var(--good);display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 24px rgba(52,211,153,0.22);flex-shrink:0;">
                <span style="font-size:2.1rem;font-weight:800;font-family:var(--font-mono);color:var(--good);line-height:1;">${state.score}</span>
                <span style="font-size:0.68rem;color:var(--muted);">de 100</span>
                <span style="font-size:0.63rem;font-weight:700;color:var(--good);margin-top:6px;cursor:pointer;" onclick="state.score = Math.min(98, state.score + 3); renderViewport();">ANALISAR DE NOVO</span>
            </div>
            <div style="flex:1;min-width:260px;">
                <div class="ff-label" style="color:var(--accent2);">NOTA HYPERCORE · HOJE ÀS 13:03</div>
                <div style="font-size:1.3rem;font-weight:700;margin-bottom:4px;"><span style="color:var(--good);">Muito bom</span> · 2 coisas a melhorar</div>
                <div style="font-size:0.82rem;color:var(--muted);margin-bottom:12px;">Carrega num ponto para ir direto à solução. Começa pelo de cima.</div>

                <div class="ff-row" style="padding:8px 0;">
                    <div>
                        <div style="font-size:0.88rem;font-weight:600;">⚠️ Arranque pesado: 14 programas</div>
                        <div style="font-size:0.76rem;color:var(--muted);">Abrem sozinhos com o Windows e ficam a gastar RAM e CPU enquanto jogas.</div>
                    </div>
                    <button class="btn btn-sm" onclick="selectSection('clean','clean_startup')">Rever arranque ›</button>
                </div>
                <div class="ff-row" style="padding:8px 0;">
                    <div>
                        <div style="font-size:0.88rem;font-weight:600;">📦 6 aplicações com atualização disponível</div>
                        <div style="font-size:0.76rem;color:var(--muted);">Mantém o Discord, Steam, OBS e ferramentas atualizadas com 1 clique via winget.</div>
                    </div>
                    <button class="btn btn-sm" onclick="selectSection('apps','apps_update')">Atualizar apps ›</button>
                </div>
                <div style="font-size:0.76rem;color:var(--good);margin-top:6px;">✓ 9 verificações sem problemas (ReBAR ativo, XMP 3600 MHz, 240 Hz, HAGS ativo)</div>
            </div>
        </div>

        <div class="ff-label" style="margin:14px 0 8px;">AGORA NO TEU PC</div>
        <div class="ff-kpi-grid">
            <div class="ff-kpi">
                <div class="ff-label">PROCESSADOR</div>
                <div class="ff-kpi-val">4,65 GHz</div>
                <div style="font-size:0.75rem;color:var(--muted);">AMD Ryzen 7 5700X · 14% uso</div>
            </div>
            <div class="ff-kpi">
                <div class="ff-label">GRÁFICA</div>
                <div class="ff-kpi-val" style="color:var(--accent2);">2.450 MHz</div>
                <div style="font-size:0.75rem;color:var(--muted);">RTX 4070 Super · 3,4 / 12 GB VRAM</div>
            </div>
            <div class="ff-kpi">
                <div class="ff-label">MEMÓRIA RAM</div>
                <div class="ff-kpi-val">11,2 GB</div>
                <div style="font-size:0.75rem;color:var(--muted);">de 32 GB em uso (20,8 GB livres)</div>
            </div>
            <div class="ff-kpi">
                <div class="ff-label">TEMPERATURAS</div>
                <div class="ff-kpi-val" style="color:var(--good);">54 °C / 49 °C</div>
                <div style="font-size:0.75rem;color:var(--muted);">CPU e GPU frias e silenciosas</div>
            </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">
            <div class="ff-card" style="margin:0;">
                <div class="ff-label" style="color:var(--accent);">MODO JOGO</div>
                <div style="font-size:1.05rem;font-weight:700;margin-bottom:4px;">${state.gameModeOn ? '⚡ Modo Jogo ATIVO' : 'Pronto para jogar?'}</div>
                <div style="font-size:0.8rem;color:var(--muted);margin-bottom:12px;">
                    Um clique antes de jogar: fecha o que pesa em fundo, liberta RAM e aplica o teu nível. Ao desligar, repõe tudo.
                </div>
                <div style="display:flex;gap:8px;">
                    <button class="btn ${state.gameModeOn ? 'btn-danger' : 'btn-primary'} btn-sm" onclick="state.gameModeOn=!state.gameModeOn;renderViewport();">
                        ${state.gameModeOn ? 'Desligar Modo Jogo' : 'Ligar Modo Jogo'}
                    </button>
                    <button class="btn btn-sm" onclick="selectSection('gamemode')">Opções ›</button>
                </div>
            </div>
            <div class="ff-card" style="margin:0;">
                <div class="ff-label">CENTRAL DE APLICAÇÕES 3-EM-1</div>
                <div style="font-size:1.05rem;font-weight:700;margin-bottom:4px;">Atualizar · Instalar (+16.500 apps) · Desinstalar (Revo)</div>
                <div style="font-size:0.8rem;color:var(--muted);margin-bottom:12px;">
                    Gere todos os programas do PC com winget, pacotes do winstall.app e limpeza profunda de resíduos.
                </div>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-primary btn-sm" onclick="selectSection('apps','apps_update')">Abrir Aplicações ›</button>
                    <button class="btn btn-sm" onclick="selectSection('apps','apps_install')">Loja Winstall ›</button>
                </div>
            </div>
        </div>

        <div class="ff-label" style="margin-bottom:8px;">ATALHOS RÁPIDOS</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;">
            <div class="ff-card" style="margin:0;padding:12px 14px;cursor:pointer;" onclick="selectSection('scan')">
                <div style="font-weight:600;font-size:0.86rem;">🔍 Scan completo</div>
                <div style="font-size:0.74rem;color:var(--muted);">Mede e afina sozinho</div>
            </div>
            <div class="ff-card" style="margin:0;padding:12px 14px;cursor:pointer;" onclick="selectSection('levels')">
                <div style="font-weight:600;font-size:0.86rem;">🚀 Níveis</div>
                <div style="font-size:0.74rem;color:var(--muted);">Afinar o Windows</div>
            </div>
            <div class="ff-card" style="margin:0;padding:12px 14px;cursor:pointer;" onclick="selectSection('tests','tests_periph')">
                <div style="font-weight:600;font-size:0.86rem;">🎯 Periféricos & Ecrã</div>
                <div style="font-size:0.74rem;color:var(--muted);">Hz, Rato, Teclado e Píxeis</div>
            </div>
            <div class="ff-card" style="margin:0;padding:12px 14px;cursor:pointer;" onclick="selectSection('undo')">
                <div style="font-weight:600;font-size:0.86rem;">↩️ Central Desfazer</div>
                <div style="font-size:0.74rem;color:var(--muted);">Repor o que mudou</div>
            </div>
        </div>
    `;
}

// ---------------- 13. APLICAÇÕES (AS 3 SUBABAS COMPLETAS) ----------------

function renderAppsUpdate() {
    const visible = state.updatableApps.filter(a => !a.excluded && (
        !state.appsSearch ||
        a.name.toLowerCase().includes(state.appsSearch.toLowerCase()) ||
        a.id.toLowerCase().includes(state.appsSearch.toLowerCase())
    ));
    const excluded = state.updatableApps.filter(a => a.excluded);
    const availableCount = state.updatableApps.filter(a => !a.excluded && a.state !== 'Done').length;
    const selectedCount = state.updatableApps.filter(a => !a.excluded && a.selected && a.state !== 'Done').length;

    return `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <span style="font-size:0.8rem;color:var(--muted);">winget v1.29.380  •  Última verificação agora mesmo</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-sm" onclick="resetDemoUpdates()">🔄 VERIFICAR</button>
                <button class="btn btn-sm" onclick="state.appsViewExclusions=!state.appsViewExclusions;renderViewport();">
                    ${state.appsViewExclusions ? `← VOLTAR ÀS ATUALIZAÇÕES (${availableCount})` : `NUNCA ATUALIZAR (${excluded.length})`}
                </button>
                <button class="btn btn-primary btn-sm" ${selectedCount === 0 ? 'disabled style="opacity:0.4;"' : ''} onclick="runSimulatedAppUpdates()">
                    ATUALIZAR SELECIONADOS (${selectedCount})
                </button>
            </div>
        </div>

        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">DISPONÍVEIS</div><div class="ff-kpi-val">${availableCount}</div></div>
            <div class="ff-kpi"><div class="ff-label">SELECIONADOS</div><div class="ff-kpi-val" style="color:var(--accent);">${selectedCount}</div></div>
            <div class="ff-kpi"><div class="ff-label">ATUALIZADOS</div><div class="ff-kpi-val" style="color:var(--good);">${state.appsUpdatedSession}</div></div>
            <div class="ff-kpi"><div class="ff-label">NUNCA ATUALIZAR</div><div class="ff-kpi-val" style="color:var(--muted);">${excluded.length}</div></div>
        </div>

        <div class="ff-card ff-card-warn" style="display:flex;justify-content:space-between;align-items:center;gap:14px;">
            <div>
                <div style="font-weight:600;font-size:0.86rem;">⚠️ Esta subaba atualiza apenas apps já instalados no teu PC via winget.</div>
                <div style="font-size:0.78rem;color:var(--muted);margin-top:2px;">
                    Para descobrir e instalar novos programas em lote (+16.500 apps do catálogo winstall.app), usa a subaba <strong>Instalar aplicações</strong> ao lado!
                </div>
            </div>
            <button class="btn btn-sm" onclick="selectSection('apps','apps_install')">ABRIR INSTALAR APPS ›</button>
        </div>

        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">
                    ${state.appsViewExclusions ? `APLICATIVOS MARCADOS COMO "NUNCA ATUALIZAR" (${excluded.length})` : `APLICATIVOS COM ATUALIZAÇÃO DISPONÍVEL (${visible.length})`}
                </span>
                <div style="display:flex;gap:6px;">
                    ${state.appsViewExclusions
                        ? `<button class="btn btn-sm" onclick="restoreAllExclusions()">REATIVAR TODOS</button>`
                        : `<button class="btn btn-sm" onclick="toggleAllUpdates(true)">MARCAR TODOS</button>
                           <button class="btn btn-sm" onclick="toggleAllUpdates(false)">DESMARCAR</button>`
                    }
                </div>
            </div>

            <div style="margin-bottom:12px;">
                <input type="text" class="ff-input" placeholder="Filtrar por nome ou ID winget…" value="${state.appsSearch}" oninput="state.appsSearch=this.value;renderViewport();" />
            </div>

            ${state.appsViewExclusions ? (
                excluded.length === 0
                    ? `<div style="text-align:center;padding:24px;color:var(--muted);font-size:0.86rem;">Nenhum aplicativo marcado como "Nunca atualizar".</div>`
                    : excluded.map(a => `
                        <div class="ff-row">
                            <div style="display:flex;align-items:center;gap:12px;">
                                <div class="ff-avatar" style="color:var(--warn);">🚫</div>
                                <div>
                                    <div style="font-weight:600;font-size:0.9rem;">${a.name}</div>
                                    <div style="font-size:0.75rem;color:var(--faint);font-family:var(--font-mono);">${a.id} · Nunca atualizar (bloqueado permanentemente)</div>
                                </div>
                            </div>
                            <button class="btn btn-sm" onclick="toggleExcludeApp('${a.id}', false)">VOLTAR A ATUALIZAR</button>
                        </div>
                    `).join('')
            ) : (
                visible.map(a => `
                    <div class="ff-row">
                        <div style="display:flex;align-items:center;gap:12px;">
                            <div class="ff-switch ${a.selected && a.state !== 'Done' ? 'on' : ''}" onclick="toggleSelectUpdate('${a.id}')"></div>
                            <div>
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                    <span style="font-weight:600;font-size:0.9rem;">${a.name}</span>
                                    <span style="font-size:0.68rem;font-family:var(--font-mono);background:var(--hover);border:1px solid var(--line-strong);padding:1px 6px;border-radius:6px;color:var(--muted);">${a.src}</span>
                                    <span style="font-size:0.78rem;font-family:var(--font-mono);color:var(--muted);">${a.cur} → <strong style="color:var(--accent);">${a.avail}</strong></span>
                                </div>
                                <div style="font-size:0.74rem;color:var(--faint);font-family:var(--font-mono);margin-top:2px;">
                                    ${a.id} ${a.status ? ` • <span style="color:var(--good);font-family:var(--font-ui);">${a.status}</span>` : ''}
                                </div>
                            </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <span class="ff-badge ${a.state === 'Done' ? 'good' : ''}">${a.state === 'Done' ? 'ATUALIZADO' : 'DISPONÍVEL'}</span>
                            <button class="btn btn-sm" onclick="updateSingleApp('${a.id}')" title="Atualizar apenas este app">⬇</button>
                            <button class="btn btn-sm" onclick="toggleExcludeApp('${a.id}', true)">🚫 NUNCA ATUALIZAR</button>
                        </div>
                    </div>
                `).join('')
            )}
        </div>
    `;
}

function renderAppsInstall() {
    const categories = [
        { key: 'trending', label: '⭐ Em Alta' },
        { key: 'packs', label: '📦 Pacotes Prontos' },
        { key: 'browser', label: '🌐 Navegadores' },
        { key: 'gaming', label: '🎮 Jogos' },
        { key: 'chat', label: '💬 Comunicação' },
        { key: 'media', label: '🎬 Áudio & Vídeo' },
        { key: 'developer', label: '💻 Desenvolvimento' },
        { key: 'utility', label: '🛠️ Utilitários' },
        { key: 'security', label: '🔒 Segurança & VPN' }
    ];

    const queue = state.catalogApps.filter(a => a.selected);
    const localCount = state.catalogApps.filter(a => a.installed).length;

    let displayed = state.catalogApps;
    if (state.catalogViewQueue) {
        displayed = queue;
    } else if (state.catalogSearch.trim()) {
        const q = state.catalogSearch.toLowerCase();
        displayed = state.catalogApps.filter(a => a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q));
    } else if (state.catalogCategory !== 'trending' && state.catalogCategory !== 'packs') {
        displayed = state.catalogApps.filter(a => a.cat === state.catalogCategory);
    }

    return `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <span style="font-size:0.8rem;color:var(--muted);">API personalizada Winstall (+16.537 pacotes via winget)</span>
            <div style="display:flex;gap:8px;">
                <button class="btn btn-sm" onclick="state.catalogViewQueue=!state.catalogViewQueue;renderViewport();">
                    ${state.catalogViewQueue ? `← VOLTAR AO CATÁLOGO (${queue.length})` : `VER FILA (${queue.length})`}
                </button>
                <button class="btn btn-sm" ${queue.length === 0 ? 'disabled style="opacity:0.4;"' : ''} onclick="clearCatalogQueue()">LIMPAR FILA</button>
                <button class="btn btn-primary btn-sm" ${queue.length === 0 ? 'disabled style="opacity:0.4;"' : ''} onclick="runCatalogBatchInstall()">
                    INSTALAR SELECIONADOS (${queue.length})
                </button>
            </div>
        </div>

        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">CATÁLOGO</div><div class="ff-kpi-val">16.537</div></div>
            <div class="ff-kpi"><div class="ff-label">NA FILA (LOTE)</div><div class="ff-kpi-val" style="color:var(--accent);">${queue.length}</div></div>
            <div class="ff-kpi"><div class="ff-label">INSTALADOS AGORA</div><div class="ff-kpi-val" style="color:var(--good);">${state.catalogInstalledSession}</div></div>
            <div class="ff-kpi"><div class="ff-label">NO TEU PC</div><div class="ff-kpi-val" style="color:var(--muted);">${localCount}</div></div>
        </div>

        <div class="ff-card">
            <div style="display:flex;gap:8px;margin-bottom:10px;">
                <input type="text" class="ff-input" placeholder="Pesquisar em +16.500 apps (ex.: Discord, OBS, Brave, Steam, PowerToys)…" value="${state.catalogSearch}" oninput="state.catalogSearch=this.value;state.catalogViewQueue=false;renderViewport();" />
                ${state.catalogSearch ? `<button class="btn btn-sm" onclick="state.catalogSearch='';renderViewport();">LIMPAR</button>` : ''}
            </div>
            <div class="ff-label">CATEGORIAS E COLEÇÕES</div>
            <div class="ff-chip-bar">
                ${categories.map(c => `
                    <button class="ff-chip ${!state.catalogViewQueue && !state.catalogSearch && state.catalogCategory === c.key ? 'active' : ''}"
                            onclick="state.catalogCategory='${c.key}';state.catalogSearch='';state.catalogViewQueue=false;renderViewport();">
                        ${c.label}
                    </button>
                `).join('')}
            </div>
        </div>

        ${(!state.catalogViewQueue && !state.catalogSearch && state.catalogCategory === 'packs') ? `
            <div class="ff-card">
                <div class="ff-label">PACOTES PRONTOS (ADICIONA VÁRIOS APPS À FILA COM 1 CLIQUE)</div>
                ${state.catalogPacks.map(p => `
                    <div class="ff-row">
                        <div>
                            <div style="display:flex;align-items:center;gap:8px;">
                                <span style="font-weight:700;font-size:0.95rem;">${p.name}</span>
                                <span class="ff-badge">${p.count}</span>
                            </div>
                            <div style="font-size:0.8rem;color:var(--muted);margin-top:2px;">${p.desc}</div>
                            <div style="font-size:0.74rem;color:var(--faint);margin-top:4px;">${p.preview}</div>
                        </div>
                        <button class="btn btn-primary btn-sm" onclick="addPackToQueue('${p.id}')">+ ADICIONAR PACOTE</button>
                    </div>
                `).join('')}
            </div>
        ` : `
            <div class="ff-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <span class="ff-label" style="margin:0;">
                        ${state.catalogViewQueue ? `FILA DE INSTALAÇÃO EM LOTE (${displayed.length})` : `APLICATIVOS (${displayed.length})`}
                    </span>
                </div>
                ${displayed.length === 0 ? `<div style="text-align:center;padding:24px;color:var(--muted);">Nenhum aplicativo encontrado.</div>` : displayed.map(a => `
                    <div class="ff-row">
                        <div style="display:flex;align-items:center;gap:12px;">
                            <div class="ff-switch ${a.selected ? 'on' : ''}" onclick="toggleCatalogSelect('${a.id}')"></div>
                            <div class="ff-avatar">${a.name.substring(0, 2).toUpperCase()}</div>
                            <div>
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                    <span style="font-weight:600;font-size:0.9rem;">${a.name}</span>
                                    <span style="font-size:0.7rem;font-family:var(--font-mono);background:var(--hover);border:1px solid var(--line-strong);padding:1px 6px;border-radius:6px;color:var(--muted);">v${a.ver}</span>
                                    <span style="font-size:0.75rem;color:var(--faint);">${a.pub} · ⬇ ${a.dl}</span>
                                </div>
                                <div style="font-size:0.78rem;color:var(--muted);margin-top:2px;">${a.desc}</div>
                                <div style="font-size:0.72rem;font-family:var(--font-mono);color:var(--faint);margin-top:2px;">${a.id}</div>
                            </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:8px;">
                            ${a.installed ? `<span class="ff-badge good">JÁ INSTALADO</span>` : (a.selected ? `<span class="ff-badge">NA FILA</span>` : '')}
                            <button class="btn btn-sm" onclick="installSingleCatalogApp('${a.id}')">⬇ INSTALAR</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `}
    `;
}

function renderAppsUninstall() {
    const active = state.installedPrograms.filter(p => !p.removed);
    const criticalCount = active.filter(p => p.critical).length;

    const filtered = active.filter(p => {
        if (state.uninstFilter === 'desktop' && p.store) return false;
        if (state.uninstFilter === 'store' && !p.store) return false;
        if (state.uninstFilter === 'system' && !p.critical) return false;
        if (state.uninstSearch && !p.name.toLowerCase().includes(state.uninstSearch.toLowerCase()) && !p.pub.toLowerCase().includes(state.uninstSearch.toLowerCase())) return false;
        return true;
    });

    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">INSTALADOS</div><div class="ff-kpi-val">${active.length}</div></div>
            <div class="ff-kpi"><div class="ff-label">PROGRAMAS</div><div class="ff-kpi-val" style="color:var(--accent);">${active.filter(p => !p.store).length}</div></div>
            <div class="ff-kpi"><div class="ff-label">CRÍTICOS / SISTEMA</div><div class="ff-kpi-val" style="color:var(--bad);">${criticalCount}</div></div>
            <div class="ff-kpi"><div class="ff-label">REMOVIDOS</div><div class="ff-kpi-val" style="color:var(--good);">${state.uninstRemovedSession}</div></div>
        </div>

        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
                <input type="text" class="ff-input" style="max-width:360px;" placeholder="Filtrar por nome ou fabricante…" value="${state.uninstSearch}" oninput="state.uninstSearch=this.value;renderViewport();" />
                <div class="ff-chip-bar" style="margin:0;">
                    <button class="ff-chip ${state.uninstFilter === 'all' ? 'active' : ''}" onclick="state.uninstFilter='all';renderViewport();">Todos</button>
                    <button class="ff-chip ${state.uninstFilter === 'desktop' ? 'active' : ''}" onclick="state.uninstFilter='desktop';renderViewport();">Programas</button>
                    <button class="ff-chip ${state.uninstFilter === 'store' ? 'active' : ''}" onclick="state.uninstFilter='store';renderViewport();">Microsoft Store</button>
                    <button class="ff-chip ${state.uninstFilter === 'system' ? 'active' : ''}" onclick="state.uninstFilter='system';renderViewport();">Sistema / Críticos</button>
                </div>
            </div>

            <div class="ff-label">PROGRAMAS INSTALADOS (${filtered.length}) — EXPERIMENTA CLICAR EM DESINSTALAR OU NUM ITEM EM VERMELHO</div>

            ${filtered.map(p => `
                <div class="ff-row">
                    <div style="display:flex;align-items:center;gap:12px;">
                        <div class="ff-avatar ${p.critical ? 'bad' : ''}">${p.name.substring(0, 2).toUpperCase()}</div>
                        <div>
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                <span style="font-weight:600;font-size:0.9rem;">${p.name}</span>
                                <span style="font-size:0.68rem;font-family:var(--font-mono);background:var(--hover);border:1px solid var(--line-strong);padding:1px 6px;border-radius:6px;color:var(--muted);">${p.store ? 'Store / UWP' : 'Programa'}</span>
                                <span style="font-size:0.75rem;font-family:var(--font-mono);color:var(--muted);">v${p.ver} · ${p.size}</span>
                            </div>
                            <div style="font-size:0.76rem;color:var(--muted);margin-top:2px;">${p.pub}</div>
                            ${p.critical ? `<div style="font-size:0.76rem;font-weight:600;color:var(--bad);margin-top:4px;">⚠️ ${p.reason}</div>` : ''}
                        </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;">
                        ${p.critical ? `<span class="ff-badge bad">PERIGOSO · SISTEMA</span>` : ''}
                        <button class="btn btn-sm" onclick="triggerUninstall('${p.id}', false)">DESINSTALAR</button>
                        <button class="btn btn-sm" onclick="triggerUninstall('${p.id}', true)">🗑️ FORÇAR</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// ---------------- Ações Interativas de Aplicações & Revo ----------------

function toggleSelectUpdate(id) {
    const app = state.updatableApps.find(a => a.id === id);
    if (app && app.state !== 'Done') {
        app.selected = !app.selected;
        renderViewport();
    }
}

function toggleAllUpdates(val) {
    state.updatableApps.forEach(a => { if (!a.excluded && a.state !== 'Done') a.selected = val; });
    renderViewport();
}

function toggleExcludeApp(id, excl) {
    const app = state.updatableApps.find(a => a.id === id);
    if (app) {
        app.excluded = excl;
        if (excl) app.selected = false;
        renderViewport();
    }
}

function restoreAllExclusions() {
    state.updatableApps.forEach(a => a.excluded = false);
    renderViewport();
}

function updateSingleApp(id) {
    const app = state.updatableApps.find(a => a.id === id);
    if (app && app.state !== 'Done') {
        app.state = 'Done';
        app.selected = false;
        app.status = 'Atualizado com sucesso via winget.';
        state.appsUpdatedSession++;
        renderViewport();
    }
}

function runSimulatedAppUpdates() {
    state.updatableApps.forEach(a => {
        if (!a.excluded && a.selected && a.state !== 'Done') {
            a.state = 'Done';
            a.selected = false;
            a.status = 'Atualizado com sucesso.';
            state.appsUpdatedSession++;
        }
    });
    renderViewport();
}

function resetDemoUpdates() {
    state.updatableApps.forEach(a => { a.state = 'Available'; a.status = ''; a.selected = !a.excluded; });
    renderViewport();
}

function toggleCatalogSelect(id) {
    const app = state.catalogApps.find(a => a.id === id);
    if (app) {
        app.selected = !app.selected;
        renderViewport();
    }
}

function addPackToQueue(packId) {
    const pack = state.catalogPacks.find(p => p.id === packId);
    if (!pack) return;
    pack.appIds.forEach(id => {
        const app = state.catalogApps.find(a => a.id === id);
        if (app) app.selected = true;
    });
    state.catalogViewQueue = true;
    renderViewport();
}

function clearCatalogQueue() {
    state.catalogApps.forEach(a => a.selected = false);
    renderViewport();
}

function installSingleCatalogApp(id) {
    const app = state.catalogApps.find(a => a.id === id);
    if (app) {
        app.installed = true;
        app.selected = false;
        state.catalogInstalledSession++;
        renderViewport();
    }
}

function runCatalogBatchInstall() {
    state.catalogApps.forEach(a => {
        if (a.selected) {
            a.installed = true;
            a.selected = false;
            state.catalogInstalledSession++;
        }
    });
    state.catalogViewQueue = false;
    renderViewport();
}

function triggerUninstall(progId, force) {
    const prog = state.installedPrograms.find(p => p.id === progId);
    if (!prog) return;

    if (prog.critical) {
        state.pendingDangerProg = { prog, force };
        document.getElementById('sim-danger-app').textContent = prog.name;
        document.getElementById('sim-danger-reason').textContent = prog.reason;
        document.getElementById('sim-danger-modal').classList.add('open');
        return;
    }

    openRevoModal(prog, force);
}

function closeDangerModal() {
    state.pendingDangerProg = null;
    document.getElementById('sim-danger-modal').classList.remove('open');
}

function confirmDangerUninstall() {
    const pending = state.pendingDangerProg;
    closeDangerModal();
    if (pending) openRevoModal(pending.prog, pending.force);
}

function openRevoModal(prog, force) {
    state.activeRevoProg = prog;
    const cleanName = prog.name.split(' ')[0];
    state.revoItems = [
        { kind: 'PASTA', path: `C:\\Users\\Gamer\\AppData\\Local\\${cleanName}`, detail: 'Cache e dados locais residuais (148,4 MB)', selected: true },
        { kind: 'PASTA', path: `C:\\Users\\Gamer\\AppData\\Roaming\\${cleanName}`, detail: 'Configurações órfãs em AppData (19,2 MB)', selected: true },
        { kind: 'ATALHO', path: `C:\\Users\\Gamer\\Desktop\\${prog.name}.lnk`, detail: 'Atalho residual na Área de Trabalho (2 KB)', selected: true },
        { kind: 'REGISTRO', path: `HKCU\\Software\\${cleanName}`, detail: 'Chave residual de preferências no Registro', selected: true },
        { kind: 'REGISTRO', path: `HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${cleanName}`, detail: force ? 'Entrada de desinstalação (remoção forçada)' : 'Entrada órfã no Registro', selected: true }
    ];

    document.getElementById('sim-revo-tag').textContent = force ? 'REMOÇÃO FORÇADA E LIMPEZA DE RESÍDUOS' : 'LIMPEZA DE RESÍDUOS (ESTILO REVO)';
    document.getElementById('sim-revo-app').textContent = prog.name;
    renderRevoList();
    document.getElementById('sim-revo-modal').classList.add('open');
}

function renderRevoList() {
    const listEl = document.getElementById('sim-revo-list');
    const selCount = state.revoItems.filter(i => i.selected).length;
    document.getElementById('sim-revo-sub').textContent = `${state.revoItems.length} itens residuais encontrados • ${selCount} selecionados (167,6 MB). Revise antes de limpar.`;

    listEl.innerHTML = state.revoItems.map((item, idx) => `
        <div class="ff-row" style="padding:8px 4px;">
            <div style="display:flex;align-items:center;gap:10px;">
                <div class="ff-switch ${item.selected ? 'on' : ''}" onclick="state.revoItems[${idx}].selected=!state.revoItems[${idx}].selected;renderRevoList();"></div>
                <span class="ff-badge">${item.kind}</span>
                <div>
                    <div style="font-family:var(--font-mono);font-size:0.76rem;">${item.path}</div>
                    <div style="font-size:0.72rem;color:var(--faint);">${item.detail}</div>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleAllRevoItems(val) {
    state.revoItems.forEach(i => i.selected = val);
    renderRevoList();
}

function closeRevoModal() {
    document.getElementById('sim-revo-modal').classList.remove('open');
}

function cleanRevoItems() {
    if (state.activeRevoProg) {
        state.activeRevoProg.removed = true;
        state.uninstRemovedSession++;
    }
    closeRevoModal();
    renderViewport();
}

// ---------------- Outras Páginas do Simulador ----------------

function renderGamesLib() {
    const games = [
        { name: 'Counter-Strike 2', platform: 'Steam', fps: '342 FPS', low: '218 FPS (1% Low)', status: 'Sem quebras · Fluidez excelente' },
        { name: 'Cyberpunk 2077', platform: 'Steam', fps: '114 FPS', low: '86 FPS (1% Low)', status: 'Limitado pela GPU (99% uso)' },
        { name: 'Valorant', platform: 'Riot Games', fps: '460 FPS', low: '310 FPS (1% Low)', status: 'Anti-Cheat Vanguard compatível (ETW)' },
        { name: 'Forza Horizon 5', platform: 'Xbox / Steam', fps: '158 FPS', low: '129 FPS (1% Low)', status: 'Consistência de 98,4%' }
    ];
    return `
        <div class="ff-card">
            <div class="ff-label">JOGOS DETETADOS AUTOMATICAMENTE (${games.length})</div>
            ${games.map(g => `
                <div class="ff-row">
                    <div style="display:flex;align-items:center;gap:12px;">
                        <div class="ff-avatar">🎮</div>
                        <div>
                            <div style="font-weight:700;font-size:0.95rem;">${g.name} <span class="ff-badge" style="margin-left:6px;">${g.platform}</span></div>
                            <div style="font-size:0.78rem;color:var(--muted);margin-top:2px;">Última sessão: <strong style="color:var(--good);">${g.fps}</strong> · ${g.low} · ${g.status}</div>
                        </div>
                    </div>
                    <button class="btn btn-primary btn-sm" onclick="selectSection('games','games_sessions')">Ver Relatório ›</button>
                </div>
            `).join('')}
        </div>
    `;
}

function renderGamesSessions() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">FPS MÉDIO</div><div class="ff-kpi-val" style="color:var(--good);">342,4</div></div>
            <div class="ff-kpi"><div class="ff-label">1% LOW (FLUIDEZ)</div><div class="ff-kpi-val" style="color:var(--accent2);">218,1</div></div>
            <div class="ff-kpi"><div class="ff-label">0,1% LOW</div><div class="ff-kpi-val">184,0</div></div>
            <div class="ff-kpi"><div class="ff-label">STUTTERS / MIN</div><div class="ff-kpi-val" style="color:var(--good);">0,0</div></div>
        </div>
        <div class="ff-card">
            <div class="ff-label">DIAGNÓSTICO AUTOMÁTICO DA SESSÃO — COUNTER-STRIKE 2 (28 MIN)</div>
            <p style="font-size:0.86rem;color:var(--muted);">
                Capturado via <strong>ETW (Kernel Present Events)</strong> sem tocar na memória do jogo. Frametime médio de <strong>2,92 ms</strong> sem picos de disco nem throttling térmico (CPU máx. 64 °C, GPU máx. 61 °C).
            </p>
        </div>
    `;
}

function renderOverlay() {
    return `
        <div class="ff-card ff-card-accent">
            <div class="ff-label" style="color:var(--accent2);">PRÉ-VISUALIZAÇÃO AO VIVO DO OVERLAY (ATALHO: CTRL + ALT + O)</div>
            <div style="background:#070B14;border:1px solid var(--accent);border-radius:12px;padding:14px 18px;display:inline-flex;gap:22px;font-family:var(--font-mono);font-size:0.84rem;margin:10px 0;">
                <span>FPS <strong style="color:var(--good);">240</strong></span>
                <span>1% LOW <strong style="color:var(--accent2);">198</strong></span>
                <span>CPU <strong>55°C · 24%</strong></span>
                <span>GPU <strong>58°C · 94%</strong></span>
                <span>RAM <strong>12,1 GB</strong></span>
                <span>GARGALO <strong style="color:var(--good);">GPU (Ideal)</strong></span>
            </div>
            <p style="font-size:0.82rem;color:var(--muted);margin-top:6px;">
                100% externo (janela WPF Topmost Transparent) — zero risco de banimento em jogos com Vanguard, EAC, BattlEye ou Ricochet.
            </p>
        </div>
    `;
}

function renderNetPing() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">PING BASE</div><div class="ff-kpi-val" style="color:var(--good);">9 ms</div></div>
            <div class="ff-kpi"><div class="ff-label">JITTER</div><div class="ff-kpi-val" style="color:var(--good);">0,8 ms</div></div>
            <div class="ff-kpi"><div class="ff-label">PERDA DE PACOTES</div><div class="ff-kpi-val" style="color:var(--good);">0%</div></div>
            <div class="ff-kpi"><div class="ff-label">BUFFERBLOAT</div><div class="ff-kpi-val" style="color:var(--good);">Nota A+ (+2 ms)</div></div>
        </div>
        <div class="ff-card">
            <div class="ff-label">DIAGNÓSTICO DE REDE PARA JOGOS</div>
            <p style="font-size:0.86rem;color:var(--muted);">Ligação por cabo Ethernet Gigabit sem congestionamento sob download/upload (Bufferbloat A+). Pronta para jogos competitivos.</p>
        </div>
    `;
}

function renderNetDns() {
    const dns = [
        { name: 'Cloudflare (1.1.1.1 / 1.0.0.1)', avg: '7,2 ms', state: 'MAIS RÁPIDO · ATIVO' },
        { name: 'Google Public DNS (8.8.8.8)', avg: '11,4 ms', state: 'DISPONÍVEL' },
        { name: 'Quad9 Security (9.9.9.9)', avg: '14,8 ms', state: 'DISPONÍVEL' }
    ];
    return `
        <div class="ff-card">
            <div class="ff-label">BENCHMARK DIRETO DE SERVIDORES DNS (QUERIES UDP REAIS)</div>
            ${dns.map(d => `
                <div class="ff-row">
                    <div>
                        <div style="font-weight:600;font-size:0.9rem;">${d.name}</div>
                        <div style="font-size:0.78rem;font-family:var(--font-mono);color:var(--accent2);">Tempo médio de resposta: ${d.avg}</div>
                    </div>
                    <span class="ff-badge ${d.state.includes('ATIVO') ? 'good' : ''}">${d.state}</span>
                </div>
            `).join('')}
        </div>
    `;
}

function renderGameMode() {
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                    <div class="ff-label" style="color:var(--accent);">MODO JOGO INTELIGENTE</div>
                    <div style="font-size:1.15rem;font-weight:700;">${state.gameModeOn ? '⚡ Modo Jogo Ativo — PC otimizado para máxima fluidez' : 'Modo Jogo Desligado'}</div>
                    <div style="font-size:0.82rem;color:var(--muted);margin-top:4px;">Suspende processos pesados em segundo plano, limpa working sets de RAM e ativa o plano de energia de máximo desempenho.</div>
                </div>
                <div class="ff-switch ${state.gameModeOn ? 'on' : ''}" onclick="state.gameModeOn=!state.gameModeOn;renderViewport();"></div>
            </div>
        </div>
    `;
}

function renderScan() {
    return `
        <div class="ff-card">
            <div class="ff-label">SCAN COMPLETO E AFINAÇÃO AUTOMÁTICA</div>
            <p style="font-size:0.86rem;color:var(--muted);margin-bottom:14px;">Testa CPU, memória RAM, velocidade do SSD e estabilidade da placa gráfica num único fluxo guiado.</p>
            <div class="ff-kpi-grid">
                <div class="ff-kpi"><div class="ff-label">CPU MULTI-CORE</div><div class="ff-kpi-val" style="color:var(--good);">Acima da média</div></div>
                <div class="ff-kpi"><div class="ff-label">RAM DUAL-CHANNEL</div><div class="ff-kpi-val" style="color:var(--good);">3600 MHz CL16</div></div>
                <div class="ff-kpi"><div class="ff-label">NVMe LEITURA</div><div class="ff-kpi-val" style="color:var(--accent2);">5.180 MB/s</div></div>
                <div class="ff-kpi"><div class="ff-label">CURVA GPU</div><div class="ff-kpi-val" style="color:var(--good);">+135 MHz estável</div></div>
            </div>
        </div>
    `;
}

function renderLevelsTiers() {
    const tiers = ['Seguro', 'Equilibrado', 'Competitivo'];
    return `
        <div class="ff-card">
            <div class="ff-label">ESCOLHE O NÍVEL DE OTIMIZAÇÃO DO WINDOWS</div>
            <div class="ff-chip-bar" style="margin-bottom:14px;">
                ${tiers.map(t => `<button class="ff-chip ${state.activeLevel === t ? 'active' : ''}" onclick="state.activeLevel='${t}';renderViewport();">Nível ${t}</button>`).join('')}
            </div>
            <div class="ff-row"><div><strong>Modo de Jogo do Windows & HAGS</strong><div style="font-size:0.78rem;color:var(--muted);">Prioriza o jogo na GPU e reduz latência de agendamento por hardware.</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Desativar Game DVR / Gravação em segundo plano</strong><div style="font-size:0.78rem;color:var(--muted);">Evita perda de 3–8% de FPS e micro-stutters causados por captura oculta.</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Otimizações de ecrã inteiro & VRR</strong><div style="font-size:0.78rem;color:var(--muted);">Flip Model ativo para menor input lag em modo janela sem bordas.</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
        </div>
    `;
}

function renderLevelsGamer() {
    return `
        <div class="ff-card">
            <div class="ff-label">MONITORES & CACHE DE SHADERS</div>
            <div class="ff-row">
                <div><strong>Monitor Principal · 2560×1440 @ 240 Hz</strong><div style="font-size:0.78rem;color:var(--good);">No máximo suportado pelo ecrã (240 Hz · DisplayPort · VRR ativo).</div></div>
                <span class="ff-badge good">240 HZ CERTO</span>
            </div>
            <div class="ff-row">
                <div><strong>Cache de Shaders (NVIDIA DXCache + GLChache + DirectX)</strong><div style="font-size:0.78rem;color:var(--muted);">1,42 GB acumulados. Limpar resolve travadas após atualizar driver ou jogo (guarda cópia por 7 dias).</div></div>
                <button class="btn btn-sm" onclick="this.textContent='✓ Cache limpo (backup guardado)'">Limpar Cache de Shaders</button>
            </div>
        </div>
    `;
}

function renderOverclock() {
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <div>
                    <div class="ff-label" style="color:var(--accent2);">AFINAÇÃO SEGURA DE GPU COM CRASH GUARD</div>
                    <div style="font-size:0.82rem;color:var(--muted);">Se o driver de vídeo reiniciar, o Crash Guard repõe automaticamente os valores Stock.</div>
                </div>
                <button class="btn btn-sm" onclick="state.ocCore=0;state.ocMem=0;state.ocPower=100;renderViewport();">Repor Stock</button>
            </div>
            <div class="ff-row">
                <span>Core Clock Offset: <strong style="color:var(--accent2);font-family:var(--font-mono);">+${state.ocCore} MHz</strong></span>
                <input type="range" min="0" max="225" value="${state.ocCore}" oninput="state.ocCore=this.value;renderViewport();" style="width:220px;" />
            </div>
            <div class="ff-row">
                <span>Memory Clock Offset: <strong style="color:var(--accent2);font-family:var(--font-mono);">+${state.ocMem} MHz</strong></span>
                <input type="range" min="0" max="1200" step="50" value="${state.ocMem}" oninput="state.ocMem=this.value;renderViewport();" style="width:220px;" />
            </div>
            <div class="ff-row">
                <span>Power Limit: <strong style="color:var(--good);font-family:var(--font-mono);">${state.ocPower}%</strong></span>
                <input type="range" min="80" max="115" value="${state.ocPower}" oninput="state.ocPower=this.value;renderViewport();" style="width:220px;" />
            </div>
        </div>
    `;
}

function renderFans() {
    return `
        <div class="ff-card">
            <div class="ff-label">CURVAS DE VENTOINHAS INTELIGENTES</div>
            <p style="font-size:0.86rem;color:var(--muted);">Perfis Silencioso, Equilibrado e Arrefecimento Máximo com histerese suave para evitar subidas bruscas de ruído.</p>
        </div>
    `;
}

function renderCleanStartup() {
    return `
        <div class="ff-card">
            <div class="ff-label">PROGRAMAS DE INICIALIZAÇÃO DO WINDOWS</div>
            <div class="ff-row"><div><strong>Spotify Web Helper</strong><div style="font-size:0.75rem;color:var(--faint);">HKCU\\...\\Run · Impacto Alto</div></div><div class="ff-switch" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Epic Games Launcher</strong><div style="font-size:0.75rem;color:var(--faint);">HKCU\\...\\Run · Impacto Alto</div></div><div class="ff-switch" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Discord</strong><div style="font-size:0.75rem;color:var(--faint);">HKCU\\...\\Run · Impacto Médio</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
        </div>
    `;
}

function renderCleanDiskMap() {
    return `
        <div class="ff-card">
            <div class="ff-label">MAPA VISUAL DE DISCO (TREEMAP DE ALTA VELOCIDADE VIA MFT)</div>
            <div style="display:grid;grid-template-columns:2fr 1.2fr 1fr;gap:8px;height:180px;margin-top:8px;">
                <div style="background:#19325C;border:1px solid var(--accent);border-radius:10px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;">
                    <strong>SteamLibrary\\steamapps\\common</strong>
                    <span style="font-family:var(--font-mono);color:var(--accent2);">284,6 GB (48%)</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                    <div style="flex:1;background:#163832;border:1px solid var(--good);border-radius:10px;padding:10px;">
                        <strong>Riot Games (Valorant)</strong><div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--good);">48,2 GB</div>
                    </div>
                    <div style="flex:1;background:#332914;border:1px solid var(--warn);border-radius:10px;padding:10px;">
                        <strong>AppData\\Local\\Temp & Cache</strong><div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--warn);">18,4 GB</div>
                    </div>
                </div>
                <div style="background:var(--panel);border:1px solid var(--line-strong);border-radius:10px;padding:12px;">
                    <strong>Windows & Sistema</strong>
                    <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--muted);margin-top:4px;">34,1 GB</div>
                </div>
            </div>
        </div>
    `;
}

function renderCleanTemp() {
    return `
        <div class="ff-card">
            <div class="ff-label">LIMPEZA SEGURA DE TEMPORÁRIOS</div>
            <p style="font-size:0.85rem;color:var(--muted);margin-bottom:12px;">Remove apenas ficheiros temporários com mais de 24 horas para nunca interferir com programas abertos.</p>
            <button class="btn btn-primary btn-sm" onclick="this.textContent='✓ 1.428 ficheiros removidos · 3,8 GB libertados'">Limpar temporários antigos</button>
        </div>
    `;
}

function renderMyPcSys() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">PROCESSADOR</div><div class="ff-kpi-val" style="font-size:1.1rem;">Ryzen 7 5700X (8C/16T)</div></div>
            <div class="ff-kpi"><div class="ff-label">PLACA GRÁFICA</div><div class="ff-kpi-val" style="font-size:1.1rem;color:var(--accent2);">RTX 4070 Super 12 GB</div></div>
            <div class="ff-kpi"><div class="ff-label">PLACA-MÃE</div><div class="ff-kpi-val" style="font-size:1.1rem;">ASUS ROG B550-F</div></div>
            <div class="ff-kpi"><div class="ff-label">MEMÓRIA RAM</div><div class="ff-kpi-val" style="font-size:1.1rem;">32 GB DDR4-3600</div></div>
        </div>
    `;
}

function renderMyPcSensors() {
    return `
        <div class="ff-card">
            <div class="ff-label">SENSORES EM TEMPO REAL (LEITURA ASSÍNCRONA FORA DA UI THREAD)</div>
            <div class="ff-row"><span>CPU Package Temperature</span><strong style="font-family:var(--font-mono);color:var(--good);">54,2 °C (Máx: 66,0 °C)</strong></div>
            <div class="ff-row"><span>CPU Package Power</span><strong style="font-family:var(--font-mono);">42,8 W</strong></div>
            <div class="ff-row"><span>GPU Core Temperature / Hot Spot</span><strong style="font-family:var(--font-mono);color:var(--good);">49,0 °C / 58,4 °C</strong></div>
            <div class="ff-row"><span>NVMe SSD Kingston KC3000</span><strong style="font-family:var(--font-mono);color:var(--good);">39,0 °C</strong></div>
        </div>
    `;
}

function renderMyPcDisks() {
    return `
        <div class="ff-card">
            <div class="ff-label">SAÚDE DOS DISCOS (S.M.A.R.T.)</div>
            <div class="ff-row">
                <div><strong>C:\\ Kingston KC3000 1024 GB (NVMe PCIe 4.0 x4)</strong><div style="font-size:0.78rem;color:var(--muted);">Temperatura: 39 °C · Vida útil restante: 99% · 0 blocos defeituosos</div></div>
                <span class="ff-badge good">SAUDÁVEL · 99%</span>
            </div>
        </div>
    `;
}

function renderTestsPeriph() {
    return `
        <div class="ff-card">
            <div class="ff-label">TESTE DE ECRÃ: FREQUÊNCIA REAL (HZ), RASTO E RECUPERADOR DE PÍXEIS (SEM TRAVAMENTOS)</div>
            <div class="ff-row">
                <div>
                    <strong>Monitor Principal · 240 Hz Configurado vs. 240,0 Hz Medido (VBlank)</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">Variação de apenas 0,04 ms · 0 imagens atrasadas.</div>
                </div>
                <span class="ff-badge good">CERTO · 240,0 HZ</span>
            </div>

            <div style="margin:14px 0;">
                <div class="ff-label">PRÉ-VISUALIZAÇÃO DO TESTE DE RASTO E MOVIMENTO (BITMAPCACHE · 0% STUTTER)</div>
                <div style="border-radius:10px;overflow:hidden;border:1px solid var(--line);">
                    <div class="motion-lane" style="background:#000;"><div class="motion-pill"></div></div>
                    <div class="motion-lane" style="background:#3C3C3C;"><div class="motion-pill"></div></div>
                    <div class="motion-lane" style="background:#A0A0A0;"><div class="motion-pill" style="background:#0A0E18;"></div></div>
                </div>
            </div>

            <div class="ff-row">
                <div>
                    <strong>Recuperar Píxeis Presos (Estilo JScreenFix)</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">Alterna cores RGB de alta energia milhões de vezes por segundo para desbloquear subpíxeis presos.</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="state.pixelFixerOpen=!state.pixelFixerOpen;renderViewport();">
                    ${state.pixelFixerOpen ? 'Fechar Caixa JScreenFix' : 'Ativar Caixa de Recuperação'}
                </button>
            </div>
            ${state.pixelFixerOpen ? `
                <div style="margin-top:12px;padding:12px;background:var(--panel);border:1px solid var(--accent);border-radius:10px;display:flex;align-items:center;gap:16px;">
                    <canvas id="jscreen-canvas" width="84" height="84" style="border-radius:6px;border:1px solid var(--accent2);"></canvas>
                    <div style="font-size:0.8rem;color:var(--muted);">
                        <strong>Caixa JScreenFix Ativa (Xorshift32 RGB)</strong><br/>
                        Arrasta para cima do píxel preso durante ~10 minutos. O polling de sensores em background é pausado automaticamente para máxima fluidez.
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function renderTestsBench() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">CPU SCORE</div><div class="ff-kpi-val" style="color:var(--accent2);">14.820 pts</div></div>
            <div class="ff-kpi"><div class="ff-label">GPU DX12 / RT</div><div class="ff-kpi-val" style="color:var(--good);">21.450 pts</div></div>
            <div class="ff-kpi"><div class="ff-label">MEMÓRIA RAM</div><div class="ff-kpi-val">52,4 GB/s</div></div>
            <div class="ff-kpi"><div class="ff-label">STRESS TEST</div><div class="ff-kpi-val" style="color:var(--good);">Estável (Máx 71 °C)</div></div>
        </div>
    `;
}

function renderDriversMain() {
    return `
        <div class="ff-card">
            <div class="ff-label">DRIVERS & CÓPIA DE SEGURANÇA ANTES DE FORMATAR</div>
            <div class="ff-row">
                <div><strong>NVIDIA Game Ready Driver 572.42</strong><div style="font-size:0.78rem;color:var(--good);">Instalado e atualizado.</div></div>
                <span class="ff-badge good">ATUALIZADO</span>
            </div>
            <div class="ff-row">
                <div><strong>Exportar Backup de Todos os Drivers do PC</strong><div style="font-size:0.78rem;color:var(--muted);">Guarda todos os drivers de terceiros numa pasta para restaurar sem internet após formatar.</div></div>
                <button class="btn btn-sm" onclick="this.textContent='✓ Backup exportado'">Fazer Backup de Drivers</button>
            </div>
        </div>
    `;
}

function renderDriversRgb() {
    return `
        <div class="ff-card">
            <div class="ff-label">ILUMINAÇÃO RGB UNIFICADA (CORSAIR iCUE · OPENRGB · RAZER CHROMA)</div>
            <p style="font-size:0.84rem;color:var(--muted);">Sincroniza todas as luzes do PC com a cor Azul Elétrico (#2E9BFF) do HyperCore ou conforme a temperatura da CPU/GPU.</p>
        </div>
    `;
}

function renderDriversMaker() {
    return `
        <div class="ff-card">
            <div class="ff-label">FERRAMENTAS MAKER · PORTAS COM & DRIVERS SERIAIS OFFLINE</div>
            <p style="font-size:0.84rem;color:var(--muted);">Limpa portas COM fantasma que empurram o Arduino/ESP32 para COM20+ e instala drivers CH340, CP210x, FTDI e Arduino embutidos (sem precisar de internet).</p>
        </div>
    `;
}

function renderUndo() {
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">CENTRAL DESFAZER (${state.undoItems.length} ALTERAÇÕES ATIVAS)</span>
                <button class="btn btn-sm" onclick="state.undoItems=[];renderViewport();">Desfazer Tudo</button>
            </div>
            ${state.undoItems.length === 0 ? `<div style="padding:20px;text-align:center;color:var(--muted);">Todas as configurações estão nos valores originais do Windows.</div>` : state.undoItems.map((u, i) => `
                <div class="ff-row">
                    <div>
                        <div style="font-weight:600;font-size:0.9rem;">${u.title} <span style="font-size:0.74rem;color:var(--faint);">· ${u.when}</span></div>
                        <div style="font-size:0.78rem;color:var(--muted);">${u.detail}</div>
                    </div>
                    <button class="btn btn-sm" onclick="state.undoItems.splice(${i},1);renderViewport();">↩️ Desfazer</button>
                </div>
            `).join('')}
        </div>
    `;
}

function renderHelpTips() {
    return `
        <div class="ff-card">
            <div class="ff-label">O QUE DÁ MESMO MAIS FPS VS. O QUE É MITO</div>
            <div class="ff-row"><div><strong style="color:var(--good);">✓ DÁ MESMO FPS:</strong> Ativar XMP/EXPO na BIOS, Dual-Channel, ReBAR, fechar overlays/browsers pesados e usar a taxa máxima de Hz do monitor.</div></div>
            <div class="ff-row"><div><strong style="color:var(--bad);">✕ É MITO:</strong> Scripts milagrosos que desativam serviços vitais do Windows ou apagam chaves de segurança (causam crashes sem ganhar 1 FPS).</div></div>
        </div>
    `;
}

function renderHelpGlossary() {
    return `
        <div class="ff-card">
            <div class="ff-label">GLOSSÁRIO TÉCNICO EXPLICADO DE FORMA SIMPLES</div>
            <div class="ff-row"><div><strong>1% Low FPS:</strong> A média dos 1% piores frames. É o que define se o jogo parece liso ou se dá travadinhas.</div></div>
            <div class="ff-row"><div><strong>ETW (Event Tracing for Windows):</strong> Canal oficial do kernel do Windows usado pelo HyperCore para medir FPS sem tocar no jogo (100% seguro contra ban).</div></div>
            <div class="ff-row"><div><strong>Bufferbloat:</strong> Quando o teu ping sobe de 10 ms para 200 ms porque alguém na mesma casa começou a ver um vídeo 4K ou baixar um ficheiro.</div></div>
        </div>
    `;
}

function renderSettings() {
    return `
        <div class="ff-card">
            <div class="ff-label">ARRANQUE DO WINDOWS E BANDEJA</div>
            <div class="ff-row"><span>Iniciar o HyperCore ao entrar no Windows</span><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><span>Iniciar minimizado na área de notificação (bandeja)</span><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
        </div>
        <div class="ff-card ff-card-accent">
            <div class="ff-label" style="color:var(--accent2);">ATUALIZAÇÕES AUTOMÁTICAS DO HYPERCORE</div>
            <div style="font-weight:600;font-size:0.92rem;">Versão atual: v0.5.7 · Repositório oficial: FrameForge-Beta/HyperCore-Beta</div>
            <div style="font-size:0.8rem;color:var(--good);margin:6px 0 12px;">✓ Já estás na versão mais recente (v0.5.7). Verificação SHA-256 ativa.</div>
            <button class="btn btn-sm" onclick="this.textContent='✓ Verificado agora: v0.5.7 é a versão mais recente'">Verificar atualizações</button>
        </div>
    `;
}

// ---------------- Pesquisa Rápida Ctrl+K ----------------

function openSimSearch() {
    const modal = document.getElementById('sim-search-modal');
    modal.classList.add('open');
    const inp = document.getElementById('sim-search-input');
    inp.value = '';
    renderSimSearchResults('');
    setTimeout(() => inp.focus(), 50);
}

function closeSimSearch() {
    document.getElementById('sim-search-modal').classList.remove('open');
}

function renderSimSearchResults(q) {
    const resEl = document.getElementById('sim-search-results');
    const term = (q || '').trim().toLowerCase();
    const items = [];

    for (const sec of NAV_SECTIONS) {
        for (const tab of sec.tabs) {
            const text = `${sec.title} ${tab.title} ${sec.desc}`.toLowerCase();
            if (!term || text.includes(term)) {
                items.push({ secId: sec.id, tabId: tab.id, icon: sec.icon, title: `${sec.title} › ${tab.title}`, desc: sec.desc });
            }
        }
    }

    resEl.innerHTML = items.map(it => `
        <div class="ff-row" style="cursor:pointer;padding:10px 8px;border-radius:8px;" onclick="closeSimSearch();selectSection('${it.secId}','${it.tabId}')">
            <div style="display:flex;align-items:center;gap:10px;">
                <span>${it.icon}</span>
                <div>
                    <div style="font-weight:600;font-size:0.88rem;">${it.title}</div>
                    <div style="font-size:0.75rem;color:var(--muted);">${it.desc}</div>
                </div>
            </div>
            <span style="font-size:0.75rem;color:var(--accent2);">Abrir ›</span>
        </div>
    `).join('');
}

// Animação canvas do JScreenFix dentro do simulador
setInterval(() => {
    const canvas = document.getElementById('jscreen-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFFFFF', '#000000'];
    for (let y = 0; y < 84; y += 6) {
        for (let x = 0; x < 84; x += 6) {
            ctx.fillStyle = colors[(Math.random() * colors.length) | 0];
            ctx.fillRect(x, y, 6, 6);
        }
    }
}, 60);

document.addEventListener('DOMContentLoaded', initSimulator);
