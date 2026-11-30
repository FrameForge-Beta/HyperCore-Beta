// =============================================================================
// HyperCore v0.5.7 — Motor do Simulador Interativo (100% Fiel a Pages/NavCatalog.cs)
// =============================================================================

const NAV_SECTIONS = [
    {
        id: 'home', group: '', title: 'Início', icon: '🏠',
        desc: 'A nota do teu PC, o que melhorar e o estado ao vivo.',
        tabs: [{ id: 'home', title: 'Resumo' }]
    },
    {
        id: 'games', group: 'JOGAR', title: 'Jogos', icon: '🎮',
        desc: 'Os teus jogos, FPS medidos e o que travou em cada sessão.',
        tabs: [
            { id: 'games_lib', title: 'Biblioteca' },
            { id: 'games_classic', title: 'Clássica' },
            { id: 'games_sessions', title: 'Sessões e relatórios' },
            { id: 'games_results', title: 'Os meus resultados' }
        ]
    },
    {
        id: 'overlay', group: 'JOGAR', title: 'Overlay', icon: '🖥️',
        desc: 'FPS e temperaturas por cima do jogo e quem está a travar os FPS agora.',
        tabs: [
            { id: 'overlay_editor', title: 'Editor' },
            { id: 'overlay_simple', title: 'Simples' },
            { id: 'overlay_bottleneck', title: 'Gargalo ao vivo' }
        ]
    },
    {
        id: 'net', group: 'JOGAR', title: 'Rede para jogos', icon: '🌐',
        desc: 'Ping, perdas, lag quando alguém usa a net e DNS mais rápido.',
        tabs: [
            { id: 'net_ping', title: 'Ping e lag' },
            { id: 'net_dns', title: 'Rede' }
        ]
    },
    {
        id: 'gamemode', group: 'JOGAR', title: 'Modo Jogo', icon: '⚡',
        desc: 'Um clique antes de jogar: fecha o que pesa, liberta RAM e repõe ao sair.',
        tabs: [{ id: 'gamemode_main', title: 'Modo Jogo' }]
    },
    {
        id: 'scan', group: 'DESEMPENHO', title: 'Scan e afinação', icon: '🔍',
        desc: 'Mede o PC todo, afina a gráfica com segurança e diz que peça vale a pena trocar.',
        tabs: [
            { id: 'scan_main', title: 'Scan' },
            { id: 'scan_stability', title: 'Teste de estabilidade' }
        ]
    },
    {
        id: 'levels', group: 'DESEMPENHO', title: 'Níveis de desempenho', icon: '🚀',
        desc: 'Ajustes seguros para ganhar fluidez, escolhidos por nível, e tudo o que o PC precisa para jogar.',
        tabs: [
            { id: 'levels_tiers', title: 'Níveis' },
            { id: 'levels_priorities', title: 'Prioridade dos programas' },
            { id: 'levels_gamer', title: 'Configuração gamer' }
        ]
    },
    {
        id: 'oc', group: 'DESEMPENHO', title: 'Overclock', icon: '🎛️',
        desc: 'Mais velocidade na placa gráfica e curvas de ventoinhas com limites seguros.',
        tabs: [
            { id: 'oc_gpu', title: 'Gráfica' },
            { id: 'oc_fans', title: 'Ventoinhas' }
        ]
    },
    {
        id: 'clean', group: 'DESEMPENHO', title: 'Limpeza e arranque', icon: '🧹',
        desc: 'Limpar memória, ficheiros temporários, programas do arranque e ver o que enche o disco.',
        tabs: [
            { id: 'clean_quick', title: 'Limpeza rápida' },
            { id: 'clean_maint', title: 'Manutenção' },
            { id: 'clean_startup', title: 'Arranque do Windows' },
            { id: 'clean_disk', title: 'Mapa do Disco' }
        ]
    },
    {
        id: 'mypc', group: 'O MEU PC', title: 'O meu PC', icon: '💻',
        desc: 'Peças, temperaturas, gráfica, saúde dos discos e energia.',
        tabs: [
            { id: 'mypc_diag', title: 'Diagnóstico' },
            { id: 'mypc_overview', title: 'Visão geral' },
            { id: 'mypc_sys', title: 'Sistema' },
            { id: 'mypc_sensors', title: 'Sensores' },
            { id: 'mypc_gpu', title: 'Gráfica' },
            { id: 'mypc_disks', title: 'Discos' },
            { id: 'mypc_energy', title: 'Energia' }
        ]
    },
    {
        id: 'tests', group: 'O MEU PC', title: 'Testes', icon: '🎯',
        desc: 'Benchmark, stress test e testes de rato, teclado, comando, fones, câmara e ecrã.',
        tabs: [
            { id: 'tests_bench', title: 'Benchmark' },
            { id: 'tests_stress', title: 'Stress test' },
            { id: 'tests_periph', title: 'Periféricos' }
        ]
    },
    {
        id: 'drivers', group: 'O MEU PC', title: 'Drivers e RGB', icon: '🔌',
        desc: 'Drivers do PC, cópia de segurança antes de formatar, luzes RGB e placas Arduino/ESP32.',
        tabs: [
            { id: 'drv_main', title: 'Drivers' },
            { id: 'drv_rgb', title: 'Iluminação RGB' },
            { id: 'drv_com', title: 'Portas COM' },
            { id: 'drv_serial', title: 'Drivers seriais' }
        ]
    },
    {
        id: 'apps', group: 'O MEU PC', title: 'Aplicações', icon: '📦',
        desc: 'Atualizar programas instalados, instalar novos em lote (+16.500 apps) e desinstalar com limpeza de resíduos.',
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
        desc: 'Dicas que dão mesmo FPS, o que é mito e termos explicados.',
        tabs: [
            { id: 'help_tips', title: 'Dicas e avisos' },
            { id: 'help_glossary', title: 'Glossário' }
        ]
    },
    {
        id: 'settings', group: 'FOOTER', title: 'Configurações', icon: '⚙️',
        desc: 'Arranque com o Windows, área de notificação e atualizações do HyperCore.',
        tabs: [{ id: 'settings_main', title: 'Configurações' }]
    }
];

// Estado reativo completo do Simulador
const state = {
    activeSectionId: 'home',
    activeTabId: 'home',
    score: 89,
    gameModeOn: false,
    gameModeCloseBrowsers: true,
    gameModeCleanRam: true,
    gameModeMaxPower: true,
    activeLevel: 'Equilibrado',
    // Jogos Clássica
    classicSelectedGame: 'Counter-Strike 2',
    classicPreset: 'Competitivo (Máximo FPS)',
    classicFlags: '-novid -high +fps_max 0 -nojoy',
    // Overlay
    ovShowFps: true,
    ovShow1Low: true,
    ovShowCpu: true,
    ovShowGpu: true,
    ovShowRam: true,
    ovShowBottleneck: true,
    ovShowGraph: true,
    ovColor: '#2E9BFF',
    ovCorner: 'Superior Esquerdo',
    // Rede
    netTesting: false,
    netActiveDns: 'Cloudflare (1.1.1.1 / 1.0.0.1)',
    // Scan
    scanProgress: 100,
    scanStatusText: 'Scan concluído · Curva segura +135 MHz verificada',
    // Prioridade dos programas
    processPriorities: [
        { exe: 'cs2.exe', desc: 'Counter-Strike 2', prio: 'Alta' },
        { exe: 'VALORANT-Win64-Shipping.exe', desc: 'Valorant', prio: 'Alta' },
        { exe: 'Cyberpunk2077.exe', desc: 'Cyberpunk 2077', prio: 'Acima do Normal' },
        { exe: 'Discord.exe', desc: 'Discord Voice & Overlay', prio: 'Normal' },
        { exe: 'chrome.exe', desc: 'Google Chrome (Segundo plano)', prio: 'Abaixo do Normal' }
    ],
    // Overclock & Ventoinhas
    ocCore: 135,
    ocMem: 600,
    ocPower: 108,
    fanProfile: 'Equilibrado',
    fanSource: 'GPU Core (49 °C)',
    fanHysteresis: 3,
    fanSpeedManual: 48,
    // Limpeza
    ramFreedMb: 0,
    tempCleaned: false,
    // O meu PC
    sensorChartWindow: '5m',
    sensorSearch: '',
    activePowerPlan: 'HyperCore Desempenho Máximo',
    // Testes & Periféricos (6 Subabas internas)
    benchRunning: false,
    benchCpu: 14820,
    benchGpu: 21450,
    benchRt: 12940,
    benchRam: '52,4 GB/s',
    stressPreset: 'Rápido (5 min)',
    stressRunning: false,
    stressCutoffTemp: 88,
    periphTab: 'mouse', // mouse | keyboard | screen | gamepad | audio | camera
    mouseClicks: 0,
    mouseDoubleFaults: 0,
    mouseLastClickTs: 0,
    mouseHz: 1000,
    pressedKeys: ['W', 'A', 'S', 'D', 'SHIFT', 'SPACE'],
    pixelFixerOpen: false,
    deadPixelColorIdx: 0,
    gamepadVibration: false,
    audioChannel: 'Ambos (Estéreo)',
    audioFreq: 440,
    cameraActive: true,
    cameraRes: '1920×1080 @ 60 FPS',
    // Drivers & RGB & Maker
    rgbColor: '#2E9BFF',
    rgbMode: 'Temperatura CPU/GPU',
    comGhostCleaned: false,
    serialDrivers: [
        { name: 'WCH CH340 / CH341 USB-UART', chip: 'ESP32 / Arduino Nano Clones', installed: true },
        { name: 'Silicon Labs CP210x USB to UART Bridge', chip: 'ESP32 DevKitC / NodeMCU', installed: true },
        { name: 'FTDI FT232R USB UART', chip: 'Arduino Pro Mini / Adaptadores FTDI', installed: false },
        { name: 'Arduino Official USB Driver (AVR / R3 / Mega)', chip: 'Arduino Uno / Mega 2560', installed: false }
    ],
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
// Renderizador de Todas as Páginas e Subabas do Simulador
// =============================================================================

function renderViewport() {
    const vp = document.getElementById('sim-viewport');
    if (!vp) return;

    switch (state.activeTabId) {
        // 1. Início
        case 'home': vp.innerHTML = renderHome(); break;
        // 2. Jogos (4 subabas)
        case 'games_lib': vp.innerHTML = renderGamesLib(); break;
        case 'games_classic': vp.innerHTML = renderGamesClassic(); break;
        case 'games_sessions': vp.innerHTML = renderGamesSessions(); break;
        case 'games_results': vp.innerHTML = renderGamesResults(); break;
        // 3. Overlay (3 subabas)
        case 'overlay_editor': vp.innerHTML = renderOverlayEditor(); break;
        case 'overlay_simple': vp.innerHTML = renderOverlaySimple(); break;
        case 'overlay_bottleneck': vp.innerHTML = renderOverlayBottleneck(); break;
        // 4. Rede para jogos (2 subabas)
        case 'net_ping': vp.innerHTML = renderNetPing(); break;
        case 'net_dns': vp.innerHTML = renderNetDns(); break;
        // 5. Modo Jogo
        case 'gamemode_main': vp.innerHTML = renderGameMode(); break;
        // 6. Scan e afinação (2 subabas)
        case 'scan_main': vp.innerHTML = renderScan(); break;
        case 'scan_stability': vp.innerHTML = renderScanStability(); break;
        // 7. Níveis de desempenho (3 subabas)
        case 'levels_tiers': vp.innerHTML = renderLevelsTiers(); break;
        case 'levels_priorities': vp.innerHTML = renderLevelsPriorities(); break;
        case 'levels_gamer': vp.innerHTML = renderLevelsGamer(); break;
        // 8. Overclock (2 subabas)
        case 'oc_gpu': vp.innerHTML = renderOverclock(); break;
        case 'oc_fans': vp.innerHTML = renderFans(); break;
        // 9. Limpeza e arranque (4 subabas)
        case 'clean_quick': vp.innerHTML = renderCleanQuick(); break;
        case 'clean_maint': vp.innerHTML = renderCleanMaint(); break;
        case 'clean_startup': vp.innerHTML = renderCleanStartup(); break;
        case 'clean_disk': vp.innerHTML = renderCleanDiskMap(); break;
        // 10. O meu PC (7 subabas)
        case 'mypc_diag': vp.innerHTML = renderMyPcDiag(); break;
        case 'mypc_overview': vp.innerHTML = renderMyPcOverview(); break;
        case 'mypc_sys': vp.innerHTML = renderMyPcSys(); break;
        case 'mypc_sensors': vp.innerHTML = renderMyPcSensors(); break;
        case 'mypc_gpu': vp.innerHTML = renderMyPcGpu(); break;
        case 'mypc_disks': vp.innerHTML = renderMyPcDisks(); break;
        case 'mypc_energy': vp.innerHTML = renderMyPcEnergy(); break;
        // 11. Testes (3 subabas + 6 subabas internas de Periféricos)
        case 'tests_bench': vp.innerHTML = renderTestsBench(); break;
        case 'tests_stress': vp.innerHTML = renderTestsStress(); break;
        case 'tests_periph': vp.innerHTML = renderTestsPeriph(); break;
        // 12. Drivers e RGB (4 subabas)
        case 'drv_main': vp.innerHTML = renderDriversMain(); break;
        case 'drv_rgb': vp.innerHTML = renderDriversRgb(); break;
        case 'drv_com': vp.innerHTML = renderDriversCom(); break;
        case 'drv_serial': vp.innerHTML = renderDriversSerial(); break;
        // 13. Aplicações (3 subabas)
        case 'apps_update': vp.innerHTML = renderAppsUpdate(); break;
        case 'apps_install': vp.innerHTML = renderAppsInstall(); break;
        case 'apps_uninstall': vp.innerHTML = renderAppsUninstall(); break;
        // 14-16. Rodapé
        case 'undo_main': vp.innerHTML = renderUndo(); break;
        case 'help_tips': vp.innerHTML = renderHelpTips(); break;
        case 'help_glossary': vp.innerHTML = renderHelpGlossary(); break;
        case 'settings_main': vp.innerHTML = renderSettings(); break;
        default: vp.innerHTML = renderHome(); break;
    }
}

// =============================================================================
// 1. INÍCIO (Resumo + Nota HyperCore + 12 Atalhos "O que queres fazer?")
// =============================================================================
function renderHome() {
    const quickActions = [
        { icon: '🎮', title: 'Ganhar FPS nos jogos', sub: 'Níveis seguros sem mitos', sec: 'levels', tab: 'levels_tiers' },
        { icon: '📉', title: 'O jogo dá travadas (stutter)', sub: 'Ver relatório de 1% Low', sec: 'games', tab: 'games_sessions' },
        { icon: '🌐', title: 'Ping alto ou lag na rede', sub: 'Testar Bufferbloat e DNS', sec: 'net', tab: 'net_ping' },
        { icon: '🔍', title: 'Fazer Scan completo ao PC', sub: 'Mede peças e sugere upgrades', sec: 'scan', tab: 'scan_main' },
        { icon: '🖥️', title: 'Mostrar FPS em cima do jogo', sub: 'Overlay ETW Anti-Cheat Safe', sec: 'overlay', tab: 'overlay_editor' },
        { icon: '⚡', title: 'Preparar o PC antes de jogar', sub: 'Modo Jogo com 1 clique', sec: 'gamemode', tab: 'gamemode_main' },
        { icon: '📦', title: 'Atualizar programas do PC', sub: 'Winget com Nunca atualizar', sec: 'apps', tab: 'apps_update' },
        { icon: '🛒', title: 'Instalar apps em lote', sub: '+16.500 apps Winstall', sec: 'apps', tab: 'apps_install' },
        { icon: '🗑️', title: 'Desinstalar a fundo (Revo)', sub: 'Limpa pastas e Registro', sec: 'apps', tab: 'apps_uninstall' },
        { icon: '🎯', title: 'Testar Rato, Teclado ou Ecrã', sub: 'Hz real, ghosting e JScreenFix', sec: 'tests', tab: 'tests_periph' },
        { icon: '🧹', title: 'Libertar espaço e arranque', sub: 'Treemap e apps do Windows', sec: 'clean', tab: 'clean_disk' },
        { icon: '↩️', title: 'Desfazer alguma alteração', sub: 'Central Desfazer com 1 clique', sec: 'undo', tab: 'undo_main' }
    ];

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
                <div class="ff-label" style="color:var(--good);">ÚLTIMA SESSÃO DE JOGO</div>
                <div style="font-size:1.05rem;font-weight:700;margin-bottom:4px;">Counter-Strike 2 · Nota A+ (342 FPS)</div>
                <div style="font-size:0.8rem;color:var(--muted);margin-bottom:12px;">
                    1% Low: 218 FPS · 0,1% Low: 184 FPS · 0 travadas/minuto · Limitado pela GPU (ideal).
                </div>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-primary btn-sm" onclick="selectSection('games','games_sessions')">Ver relatório da sessão ›</button>
                    <button class="btn btn-sm" onclick="selectSection('games','games_lib')">Biblioteca ›</button>
                </div>
            </div>
        </div>

        <div class="ff-label" style="margin-bottom:8px;">O QUE QUERES FAZER? (12 ATALHOS DIRETOS)</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
            ${quickActions.map(q => `
                <div class="ff-card" style="margin:0;padding:12px 14px;cursor:pointer;" onclick="selectSection('${q.sec}','${q.tab}')">
                    <div style="font-weight:600;font-size:0.86rem;">${q.icon} ${q.title}</div>
                    <div style="font-size:0.74rem;color:var(--muted);margin-top:2px;">${q.sub}</div>
                </div>
            `).join('')}
        </div>
    `;
}

// =============================================================================
// 2. JOGOS (4 Subabas: Biblioteca, Clássica, Sessões e relatórios, Os meus resultados)
// =============================================================================
function renderGamesLib() {
    const games = [
        { name: 'Counter-Strike 2', platform: 'Steam', fps: '342 FPS', low: '218 FPS (1% Low)', grade: 'A+', status: 'Sem quebras · Fluidez excelente' },
        { name: 'Cyberpunk 2077', platform: 'Steam', fps: '114 FPS', low: '86 FPS (1% Low)', grade: 'A', status: 'Limitado pela GPU (99% uso)' },
        { name: 'Valorant', platform: 'Riot Games', fps: '460 FPS', low: '310 FPS (1% Low)', grade: 'A+', status: 'Anti-Cheat Vanguard compatível (ETW)' },
        { name: 'Forza Horizon 5', platform: 'Xbox / Steam', fps: '158 FPS', low: '129 FPS (1% Low)', grade: 'A', status: 'Consistência de 98,4%' },
        { name: 'EA SPORTS FC 25', platform: 'EA App', fps: '144 FPS', low: '118 FPS (1% Low)', grade: 'A', status: 'V-Sync / 144 Hz bloqueado sem drops' },
        { name: 'Fortnite', platform: 'Epic Games', fps: '240 FPS', low: '176 FPS (1% Low)', grade: 'A', status: 'DirectX 12 · Shader Cache quente' }
    ];
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">JOGOS DETETADOS AUTOMATICAMENTE (STEAM · EPIC · RIOT · GOG · EA · UBISOFT)</span>
                <button class="btn btn-sm" onclick="this.textContent='✓ 6 plataformas verificadas'">🔄 Procurar novos jogos</button>
            </div>
            ${games.map(g => `
                <div class="ff-row">
                    <div style="display:flex;align-items:center;gap:12px;">
                        <div class="ff-avatar" style="color:var(--good);">${g.grade}</div>
                        <div>
                            <div style="font-weight:700;font-size:0.95rem;">${g.name} <span class="ff-badge" style="margin-left:6px;">${g.platform}</span></div>
                            <div style="font-size:0.78rem;color:var(--muted);margin-top:2px;">Última sessão: <strong style="color:var(--good);">${g.fps}</strong> · ${g.low} · ${g.status}</div>
                        </div>
                    </div>
                    <div style="display:flex;gap:8px;">
                        <button class="btn btn-sm" onclick="state.classicSelectedGame='${g.name}';selectSection('games','games_classic')">Opções de Arranque</button>
                        <button class="btn btn-primary btn-sm" onclick="selectSection('games','games_sessions')">Ver Relatório ›</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderGamesClassic() {
    const games = ['Counter-Strike 2', 'Cyberpunk 2077', 'Valorant', 'Fortnite', 'Forza Horizon 5'];
    const presets = ['Competitivo (Máximo FPS)', 'Equilibrado (Qualidade + Fluidez)', 'Qualidade Máxima (Ultra / RT)'];
    return `
        <div class="ff-card">
            <div class="ff-label">LAUNCHER CLÁSSICO & OPÇÕES DE ARRANQUE STEAM / EXECUTÁVEL</div>
            <div class="ff-row">
                <span>Jogo selecionado:</span>
                <div class="ff-chip-bar" style="margin:0;">
                    ${games.map(g => `<button class="ff-chip ${state.classicSelectedGame === g ? 'active' : ''}" onclick="state.classicSelectedGame='${g}';renderViewport();">${g}</button>`).join('')}
                </div>
            </div>
            <div class="ff-row">
                <span>Perfil gráfico recomendado:</span>
                <div class="ff-chip-bar" style="margin:0;">
                    ${presets.map(p => `<button class="ff-chip ${state.classicPreset === p ? 'active' : ''}" onclick="state.classicPreset='${p}';renderViewport();">${p}</button>`).join('')}
                </div>
            </div>
            <div style="margin:12px 0;">
                <div class="ff-label">PARÂMETROS DE LANÇAMENTO (STEAM LAUNCH OPTIONS)</div>
                <input type="text" class="ff-input" value="${state.classicFlags}" oninput="state.classicFlags=this.value" />
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:0.78rem;color:var(--muted);">Ativa automaticamente o Modo Jogo e prioridade Alta ao iniciar o jogo.</span>
                <button class="btn btn-primary btn-sm" onclick="this.textContent='✓ Opções aplicadas a ' + state.classicSelectedGame">Guardar e Aplicar ao Jogo</button>
            </div>
        </div>
    `;
}

function renderGamesSessions() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">NOTA DA SESSÃO</div><div class="ff-kpi-val" style="color:var(--good);">A+ (98%)</div></div>
            <div class="ff-kpi"><div class="ff-label">FPS MÉDIO</div><div class="ff-kpi-val" style="color:var(--good);">342,4</div></div>
            <div class="ff-kpi"><div class="ff-label">1% LOW / 0,1% LOW</div><div class="ff-kpi-val" style="color:var(--accent2);">218 / 184</div></div>
            <div class="ff-kpi"><div class="ff-label">QUEBRAS (STUTTERS)</div><div class="ff-kpi-val" style="color:var(--good);">0,0 / min</div></div>
        </div>
        <div class="ff-card">
            <div class="ff-label">GRÁFICO DE FRAMETIME & DIAGNÓSTICO AUTOMÁTICO — COUNTER-STRIKE 2 (28 MINUTOS)</div>
            <div style="background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:14px;margin:10px 0;">
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:var(--muted);margin-bottom:8px;">
                    <span>Frametime estável: 2,92 ms (variação &lt; 0,4 ms)</span>
                    <span style="color:var(--good);">● 100% Capturado via Kernel ETW (Zero Injeção)</span>
                </div>
                <div style="display:flex;align-items:flex-end;gap:4px;height:56px;">
                    ${[28,30,29,31,29,28,32,29,30,28,29,31,30,29,28,30,29,31,28,29,30,29,28,30,29,31,29,28,30,29].map(h => `
                        <div style="flex:1;height:${h}px;background:linear-gradient(180deg,var(--accent2),var(--accent));border-radius:3px;"></div>
                    `).join('')}
                </div>
            </div>
            <div class="ff-row">
                <div><strong>Causa de quebras detetada:</strong> Nenhuma anomalia. Sem picos de disco, sem falta de VRAM (4,8 / 12 GB) e sem throttling térmico (CPU 64 °C, GPU 61 °C).</div>
                <span class="ff-badge good">SESSÃO LIMPA</span>
            </div>
        </div>
    `;
}

function renderGamesResults() {
    const history = [
        { date: 'Hoje, 12:40', game: 'Counter-Strike 2', avg: '342 FPS', low1: '218 FPS', low01: '184 FPS', dur: '28 min', bottleneck: 'GPU (Ideal)' },
        { date: 'Ontem, 23:15', game: 'Valorant', avg: '460 FPS', low1: '310 FPS', low01: '265 FPS', dur: '42 min', bottleneck: 'CPU Single-Core' },
        { date: 'Ontem, 20:05', game: 'Cyberpunk 2077 (1440p DLSS Q)', avg: '114 FPS', low1: '86 FPS', low01: '74 FPS', dur: '65 min', bottleneck: 'GPU 99%' },
        { date: '28 Nov, 19:20', game: 'Forza Horizon 5', avg: '158 FPS', low1: '129 FPS', low01: '112 FPS', dur: '35 min', bottleneck: 'Equilibrado' }
    ];
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">OS MEUS RESULTADOS — HISTÓRICO DE JOGOS MEDIDOS (${history.length})</span>
                <button class="btn btn-sm" onclick="this.textContent='✓ Exportado para CSV'">Exportar CSV</button>
            </div>
            ${history.map(h => `
                <div class="ff-row">
                    <div>
                        <div style="font-weight:700;font-size:0.92rem;">${h.game} <span style="font-size:0.75rem;color:var(--faint);">· ${h.date} (${h.dur})</span></div>
                        <div style="font-size:0.8rem;color:var(--muted);margin-top:2px;">
                            Média: <strong style="color:var(--good);">${h.avg}</strong> · 1% Low: <strong style="color:var(--accent2);">${h.low1}</strong> · 0,1% Low: <strong>${h.low01}</strong>
                        </div>
                    </div>
                    <span class="ff-badge">${h.bottleneck}</span>
                </div>
            `).join('')}
        </div>
    `;
}

// =============================================================================
// 3. OVERLAY (3 Subabas: Editor, Simples, Gargalo ao vivo)
// =============================================================================
function renderOverlayEditor() {
    const colors = ['#2E9BFF', '#34D399', '#FBBF24', '#F87171', '#A78BFA', '#FFFFFF'];
    const corners = ['Superior Esquerdo', 'Superior Direito', 'Inferior Esquerdo', 'Inferior Direito'];
    return `
        <div class="ff-card ff-card-accent">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <div class="ff-label" style="color:var(--accent2);margin:0;">PRÉ-VISUALIZAÇÃO DO HUD AO VIVO (${state.ovCorner.toUpperCase()} · ATALHO CTRL+ALT+O)</div>
                <span class="ff-badge good">100% ANTI-CHEAT SAFE (ETW)</span>
            </div>
            <div style="background:#070B14;border:1px solid ${state.ovColor};border-radius:12px;padding:14px 18px;display:inline-flex;flex-wrap:wrap;gap:20px;font-family:var(--font-mono);font-size:0.85rem;margin:12px 0;">
                ${state.ovShowFps ? `<span>FPS <strong style="color:${state.ovColor};">240</strong></span>` : ''}
                ${state.ovShow1Low ? `<span>1% LOW <strong style="color:var(--good);">198</strong></span>` : ''}
                ${state.ovShowCpu ? `<span>CPU <strong>54°C · 24% · 48W</strong></span>` : ''}
                ${state.ovShowGpu ? `<span>GPU <strong>58°C · 95% · 195W</strong></span>` : ''}
                ${state.ovShowRam ? `<span>RAM <strong>12,1 GB</strong></span>` : ''}
                ${state.ovShowBottleneck ? `<span>GARGALO <strong style="color:var(--good);">GPU (Ideal)</strong></span>` : ''}
                ${state.ovShowGraph ? `<span style="color:${state.ovColor};">▂▃▂▃▄▃▂▃▂ (4,1 ms)</span>` : ''}
            </div>
        </div>

        <div class="ff-card">
            <div class="ff-label">EDITOR DO OVERLAY — ESCOLHE OS SENSORES, COR E POSIÇÃO</div>
            <div class="ff-row"><span>Mostrar FPS Médio ao vivo</span><div class="ff-switch ${state.ovShowFps ? 'on' : ''}" onclick="state.ovShowFps=!state.ovShowFps;renderViewport();"></div></div>
            <div class="ff-row"><span>Mostrar 1% Low e Frametime (ms)</span><div class="ff-switch ${state.ovShow1Low ? 'on' : ''}" onclick="state.ovShow1Low=!state.ovShow1Low;renderViewport();"></div></div>
            <div class="ff-row"><span>Mostrar Processador (Temp, Uso e Watts)</span><div class="ff-switch ${state.ovShowCpu ? 'on' : ''}" onclick="state.ovShowCpu=!state.ovShowCpu;renderViewport();"></div></div>
            <div class="ff-row"><span>Mostrar Placa Gráfica (Temp, Uso, VRAM e Watts)</span><div class="ff-switch ${state.ovShowGpu ? 'on' : ''}" onclick="state.ovShowGpu=!state.ovShowGpu;renderViewport();"></div></div>
            <div class="ff-row"><span>Mostrar Memória RAM</span><div class="ff-switch ${state.ovShowRam ? 'on' : ''}" onclick="state.ovShowRam=!state.ovShowRam;renderViewport();"></div></div>
            <div class="ff-row"><span>Mostrar Detetor de Gargalo ao vivo</span><div class="ff-switch ${state.ovShowBottleneck ? 'on' : ''}" onclick="state.ovShowBottleneck=!state.ovShowBottleneck;renderViewport();"></div></div>
            <div class="ff-row"><span>Mostrar Mini-Gráfico de Frametime</span><div class="ff-switch ${state.ovShowGraph ? 'on' : ''}" onclick="state.ovShowGraph=!state.ovShowGraph;renderViewport();"></div></div>
            <div class="ff-row">
                <span>Cor de destaque do HUD:</span>
                <div style="display:flex;gap:8px;">
                    ${colors.map(c => `<div onclick="state.ovColor='${c}';renderViewport();" style="width:24px;height:24px;border-radius:50%;background:${c};cursor:pointer;border:2px solid ${state.ovColor === c ? '#fff' : 'transparent'};"></div>`).join('')}
                </div>
            </div>
            <div class="ff-row">
                <span>Posição no ecrã:</span>
                <div class="ff-chip-bar" style="margin:0;">
                    ${corners.map(pos => `<button class="ff-chip ${state.ovCorner === pos ? 'active' : ''}" onclick="state.ovCorner='${pos}';renderViewport();">${pos}</button>`).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderOverlaySimple() {
    return `
        <div class="ff-card">
            <div class="ff-label">MODO OVERLAY SIMPLES (COMPACTO DE 1 LINHA)</div>
            <p style="font-size:0.84rem;color:var(--muted);margin-bottom:12px;">Modo minimalista para quem quer apenas uma barra discreta no canto do monitor sem distrair durante partidas competitivas.</p>
            <div style="background:#070B14;border:1px solid var(--line-strong);border-radius:8px;padding:8px 14px;display:inline-flex;gap:14px;font-family:var(--font-mono);font-size:0.8rem;">
                <span style="color:var(--good);">240 FPS</span>
                <span>4.1 ms</span>
                <span>CPU 54°C</span>
                <span>GPU 58°C</span>
            </div>
        </div>
    `;
}

function renderOverlayBottleneck() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">LIMITADOR ATUAL</div><div class="ff-kpi-val" style="color:var(--good);">GPU (96%)</div></div>
            <div class="ff-kpi"><div class="ff-label">FIO MAIS CARREGADO DA CPU</div><div class="ff-kpi-val">62% (Thread #4)</div></div>
            <div class="ff-kpi"><div class="ff-label">PRESSÃO DE VRAM</div><div class="ff-kpi-val" style="color:var(--good);">5,8 / 12 GB (48%)</div></div>
            <div class="ff-kpi"><div class="ff-label">PRESSÃO DE RAM</div><div class="ff-kpi-val" style="color:var(--good);">13,4 / 32 GB</div></div>
        </div>
        <div class="ff-card">
            <div class="ff-label">ANALISADOR DE GARGALO AO VIVO (QUEM ESTÁ A LIMITAR OS TEUS FPS AGORA?)</div>
            <p style="font-size:0.85rem;color:var(--muted);">
                O HyperCore analisa o fio (thread) mais ocupado do processador em vez da média global da CPU, distinguindo gargalos reais de single-core, falta de VRAM, paginação de RAM ou limite saudável da placa gráfica.
            </p>
        </div>
    `;
}

// =============================================================================
// 4. REDE PARA JOGOS (2 Subabas: Ping e lag, Rede)
// =============================================================================
function renderNetPing() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">PING BASE</div><div class="ff-kpi-val" style="color:var(--good);">9 ms</div></div>
            <div class="ff-kpi"><div class="ff-label">JITTER (VARIAÇÃO)</div><div class="ff-kpi-val" style="color:var(--good);">0,8 ms</div></div>
            <div class="ff-kpi"><div class="ff-label">PERDA DE PACOTES</div><div class="ff-kpi-val" style="color:var(--good);">0,0%</div></div>
            <div class="ff-kpi"><div class="ff-label">BUFFERBLOAT SOB CARGA</div><div class="ff-kpi-val" style="color:var(--good);">Nota A+ (+2 ms)</div></div>
        </div>
        <div class="ff-card">
            <div class="ff-label">ONDE ESTÁ O PROBLEMA? (PC → ROUTER DE CASA → OPERADORA / INTERNET)</div>
            <div class="ff-row">
                <div><strong>1. Teu PC até ao Router (Gateway 192.168.1.1)</strong><div style="font-size:0.78rem;color:var(--muted);">Cabo Ethernet Gigabit · Latência local: 0,4 ms (Sem interferência de Wi-Fi).</div></div>
                <span class="ff-badge good">PERFEITO · 0,4 MS</span>
            </div>
            <div class="ff-row">
                <div><strong>2. Router até à Operadora / Servidores de Jogo</strong><div style="font-size:0.78rem;color:var(--muted);">Latência externa: 8,6 ms · 0% pacotes perdidos em 200 amostras.</div></div>
                <span class="ff-badge good">ESTÁVEL · 8,6 MS</span>
            </div>
            <div class="ff-row">
                <div><strong>3. Teste de Bufferbloat (Quando alguém vê vídeos 4K ou baixa ficheiros em casa)</strong><div style="font-size:0.78rem;color:var(--muted);">O teu ping sobe apenas +2 ms durante download pesado.</div></div>
                <button class="btn btn-primary btn-sm" onclick="this.textContent='✓ Teste concluído: Bufferbloat A+ (+2 ms)'">Testar Bufferbloat Agora</button>
            </div>
        </div>
    `;
}

function renderNetDns() {
    const dnsList = [
        { name: 'Cloudflare (1.1.1.1 / 1.0.0.1)', avg: '7,2 ms' },
        { name: 'Google Public DNS (8.8.8.8 / 8.8.4.4)', avg: '11,4 ms' },
        { name: 'Quad9 Security (9.9.9.9)', avg: '14,8 ms' },
        { name: 'OpenDNS (208.67.222.222)', avg: '17,1 ms' }
    ];
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">TESTE DE ESTABILIDADE DE 30S & BENCHMARK DE SERVIDORES DNS</span>
                <button class="btn btn-sm" onclick="this.textContent='✓ Cloudflare é o mais rápido (7,2 ms)'">Medir Todos os DNS</button>
            </div>
            ${dnsList.map(d => {
                const isAct = state.netActiveDns === d.name;
                return `
                    <div class="ff-row">
                        <div>
                            <div style="font-weight:600;font-size:0.9rem;">${d.name}</div>
                            <div style="font-size:0.78rem;font-family:var(--font-mono);color:var(--accent2);">Tempo médio de resposta UDP: ${d.avg}</div>
                        </div>
                        <div style="display:flex;align-items:center;gap:8px;">
                            ${isAct ? `<span class="ff-badge good">DNS ATIVO</span>` : `<button class="btn btn-sm" onclick="state.netActiveDns='${d.name}';renderViewport();">Aplicar DNS</button>`}
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// =============================================================================
// 5. MODO JOGO
// =============================================================================
function renderGameMode() {
    return `
        <div class="ff-card ff-card-accent">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                    <div class="ff-label" style="color:var(--accent2);">MODO JOGO INTELIGENTE (COM REPOSIÇÃO AUTOMÁTICA AO SAIR)</div>
                    <div style="font-size:1.15rem;font-weight:700;">${state.gameModeOn ? '⚡ Modo Jogo ATIVO — 1,8 GB de RAM libertados e 7 apps em pausa' : 'Modo Jogo Desligado'}</div>
                    <div style="font-size:0.82rem;color:var(--muted);margin-top:4px;">Ao desligar o Modo Jogo ou fechar o jogo, o HyperCore repõe o plano de energia e configurações originais.</div>
                </div>
                <button class="btn ${state.gameModeOn ? 'btn-danger' : 'btn-primary'}" onclick="state.gameModeOn=!state.gameModeOn;renderViewport();">
                    ${state.gameModeOn ? 'Desligar Modo Jogo' : '⚡ Ligar Modo Jogo Agora'}
                </button>
            </div>
        </div>
        <div class="ff-card">
            <div class="ff-label">O QUE O MODO JOGO FAZ QUANDO O LIGAS</div>
            <div class="ff-row"><span>Fechar browsers e launchers que não estão a ser usados</span><div class="ff-switch ${state.gameModeCloseBrowsers ? 'on' : ''}" onclick="state.gameModeCloseBrowsers=!state.gameModeCloseBrowsers;renderViewport();"></div></div>
            <div class="ff-row"><span>Limpar Working Sets de memória RAM e Standby List</span><div class="ff-switch ${state.gameModeCleanRam ? 'on' : ''}" onclick="state.gameModeCleanRam=!state.gameModeCleanRam;renderViewport();"></div></div>
            <div class="ff-row"><span>Ativar plano de energia de Desempenho Máximo e Nível Competitivo</span><div class="ff-switch ${state.gameModeMaxPower ? 'on' : ''}" onclick="state.gameModeMaxPower=!state.gameModeMaxPower;renderViewport();"></div></div>
            <div class="ff-row"><span>Lista Branca (Protegidos — Nunca fechar):</span><span class="ff-badge">Discord · OBS Studio · Voicemeeter · Steam</span></div>
        </div>
    `;
}

// =============================================================================
// 6. SCAN E AFINAÇÃO (2 Subabas: Scan, Teste de estabilidade)
// =============================================================================
function renderScan() {
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <div>
                    <div class="ff-label" style="color:var(--accent2);margin:0;">SCAN COMPLETO AO PC & AFINADOR AUTOMÁTICO DA GRÁFICA</div>
                    <div style="font-size:0.82rem;color:var(--muted);">${state.scanStatusText}</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="state.scanStatusText='✓ Novo Scan concluído agora mesmo · Todos os 4 subsistemas excelentes!';renderViewport();">▶ Iniciar Scan Completo</button>
            </div>
            <div class="ff-kpi-grid">
                <div class="ff-kpi"><div class="ff-label">CPU MULTI-CORE</div><div class="ff-kpi-val" style="color:var(--good);">Acima da média</div></div>
                <div class="ff-kpi"><div class="ff-label">RAM DUAL-CHANNEL</div><div class="ff-kpi-val" style="color:var(--good);">3600 MHz CL16</div></div>
                <div class="ff-kpi"><div class="ff-label">NVMe LEITURA</div><div class="ff-kpi-val" style="color:var(--accent2);">5.180 MB/s</div></div>
                <div class="ff-kpi"><div class="ff-label">CURVA GPU SEGURA</div><div class="ff-kpi-val" style="color:var(--good);">+135 MHz Core</div></div>
            </div>
        </div>
        <div class="ff-card">
            <div class="ff-label">CONSELHEIRO DE UPGRADE (QUE PEÇA VALE A PENA TROCAR PRIMEIRO?)</div>
            <div class="ff-row">
                <div><strong>Equilíbrio atual: Ryzen 7 5700X + RTX 4070 Super + 32 GB RAM</strong><div style="font-size:0.78rem;color:var(--muted);">Em 1440p o sistema está muito bem equilibrado. Em jogos eSports a 240+ FPS, o próximo salto seria um CPU X3D (ex.: Ryzen 7 5700X3D ou plataforma AM5).</div></div>
                <span class="ff-badge good">SISTEMA EQUILIBRADO</span>
            </div>
        </div>
    `;
}

function renderScanStability() {
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">VERIFICAÇÃO DE ESTABILIDADE & GUIA DE BIOS PARA A TUA PLACA-MÃE</span>
                <button class="btn btn-primary btn-sm" onclick="this.textContent='✓ Estabilidade verificada (0 erros WHEA / 0 artefatos)'">Testar Estabilidade Agora</button>
            </div>
            <div class="ff-row">
                <div><strong>Placa-mãe detetada: ASUS ROG STRIX B550-F GAMING (BIOS 3404)</strong><div style="font-size:0.78rem;color:var(--muted);">Guia passo-a-passo personalizado para as teclas e menus exatos da ASUS (Ai Tweaker).</div></div>
                <span class="ff-badge good">BIOS RECONHECIDA</span>
            </div>
            <div class="ff-row"><div><strong>1. D.O.C.P. / XMP:</strong> Ativo a 3600 MHz (FCLK 1800 MHz 1:1).</div><span class="ff-badge good">ATIVO</span></div>
            <div class="ff-row"><div><strong>2. Above 4G Decoding & Re-Size BAR Support:</strong> Ativos (dão até +12% FPS).</div><span class="ff-badge good">ATIVO</span></div>
            <div class="ff-row"><div><strong>3. Precision Boost Overdrive (PBO2) & Curve Optimizer:</strong> Recomendado -15 All Cores para baixar 6 °C.</div><span class="ff-badge">DICA DE BIOS</span></div>
        </div>
    `;
}

// =============================================================================
// 7. NÍVEIS DE DESEMPENHO (3 Subabas: Níveis, Prioridade dos programas, Configuração gamer)
// =============================================================================
function renderLevelsTiers() {
    const tiers = ['Seguro', 'Equilibrado', 'Competitivo'];
    return `
        <div class="ff-card">
            <div class="ff-label">ESCOLHE O NÍVEL DE OTIMIZAÇÃO DO WINDOWS (TUDO REVERSÍVEL NA CENTRAL DESFAZER)</div>
            <div class="ff-chip-bar" style="margin-bottom:14px;">
                ${tiers.map(t => `<button class="ff-chip ${state.activeLevel === t ? 'active' : ''}" onclick="state.activeLevel='${t}';renderViewport();">Nível ${t}</button>`).join('')}
            </div>
            <div class="ff-row"><div><strong>Modo de Jogo do Windows & HAGS</strong><div style="font-size:0.78rem;color:var(--muted);">Prioriza o jogo na GPU e reduz latência de agendamento por hardware.</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Desativar Game DVR / Gravação oculta em segundo plano</strong><div style="font-size:0.78rem;color:var(--muted);">Evita perda de 3–8% de FPS e micro-stutters causados por captura em fundo.</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Otimizações de ecrã inteiro & VRR (Flip Model)</strong><div style="font-size:0.78rem;color:var(--muted);">Menor input lag em modo janela sem bordas.</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Desativar Telemetria pesada e hibernação desnecessária em Desktop</strong><div style="font-size:0.78rem;color:var(--muted);">Reduz uso de disco e CPU em segundo plano.</div></div><div class="ff-switch ${state.activeLevel === 'Competitivo' ? 'on' : ''}" onclick="this.classList.toggle('on')"></div></div>
        </div>
    `;
}

function renderLevelsPriorities() {
    const levels = ['Baixa', 'Abaixo do Normal', 'Normal', 'Acima do Normal', 'Alta'];
    return `
        <div class="ff-card">
            <div class="ff-label">PRIORIDADE PERSISTENTE DOS PROGRAMAS (GUARDADA NO REGISTRO — IMAGE FILE EXECUTION OPTIONS)</div>
            <p style="font-size:0.82rem;color:var(--muted);margin-bottom:12px;">Define que jogos recebem sempre prioridade Alta da CPU automaticamente assim que abrem, sem precisares de abrir o Gestor de Tarefas.</p>
            ${state.processPriorities.map((p, idx) => `
                <div class="ff-row">
                    <div>
                        <div style="font-weight:700;font-size:0.9rem;font-family:var(--font-mono);">${p.exe}</div>
                        <div style="font-size:0.76rem;color:var(--muted);">${p.desc}</div>
                    </div>
                    <div class="ff-chip-bar" style="margin:0;">
                        ${levels.map(l => `
                            <button class="ff-chip ${p.prio === l ? 'active' : ''}" onclick="state.processPriorities[${idx}].prio='${l}';renderViewport();">${l}</button>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderLevelsGamer() {
    return `
        <div class="ff-card">
            <div class="ff-label">CONFIGURAÇÃO GAMER COMPLETA (HZ DO MONITOR, VRR, HAGS, MPO & CACHE DE SHADERS)</div>
            <div class="ff-row">
                <div><strong>Monitor Principal · 2560×1440 @ 240 Hz</strong><div style="font-size:0.78rem;color:var(--good);">No máximo suportado pelo ecrã (com reversão automática de segurança em 15s se o ecrã ficar preto).</div></div>
                <span class="ff-badge good">240 HZ CERTO</span>
            </div>
            <div class="ff-row">
                <div><strong>VRR / G-Sync / FreeSync & Otimizações de Janela (MPO)</strong><div style="font-size:0.78rem;color:var(--muted);">Taxa de atualização variável ativa e sem cintilação (flicker).</div></div>
                <span class="ff-badge good">ATIVO</span>
            </div>
            <div class="ff-row">
                <div><strong>Cache de Shaders (NVIDIA DXCache + GLCache + DirectX)</strong><div style="font-size:0.78rem;color:var(--muted);">1,42 GB acumulados. Limpar resolve travadas após atualizar driver ou jogo (guarda cópia de segurança por 7 dias).</div></div>
                <button class="btn btn-primary btn-sm" onclick="this.textContent='✓ Cache limpo (backup de 7 dias guardado)'">Limpar Cache de Shaders</button>
            </div>
        </div>
    `;
}

// =============================================================================
// 8. OVERCLOCK (2 Subabas: Gráfica, Ventoinhas)
// =============================================================================
function renderOverclock() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">CORE CLOCK ATUAL</div><div class="ff-kpi-val" style="color:var(--accent2);">${2315 + Number(state.ocCore)} MHz</div></div>
            <div class="ff-kpi"><div class="ff-label">VRAM CLOCK</div><div class="ff-kpi-val">${10500 + Number(state.ocMem)} MHz</div></div>
            <div class="ff-kpi"><div class="ff-label">TEMPERATURA GPU</div><div class="ff-kpi-val" style="color:var(--good);">49,0 °C</div></div>
            <div class="ff-kpi"><div class="ff-label">CRASH GUARD</div><div class="ff-kpi-val" style="color:var(--good);">Protegido</div></div>
        </div>
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <div>
                    <div class="ff-label" style="color:var(--accent2);margin:0;">AFINAÇÃO SEGURA DE GPU COM CRASH GUARD</div>
                    <div style="font-size:0.82rem;color:var(--muted);">Se o driver de vídeo reiniciar, o Crash Guard repõe automaticamente os valores de fábrica (Stock).</div>
                </div>
                <button class="btn btn-sm" onclick="state.ocCore=0;state.ocMem=0;state.ocPower=100;renderViewport();">Repor Stock</button>
            </div>
            <div class="ff-row">
                <span>Core Clock Offset: <strong style="color:var(--accent2);font-family:var(--font-mono);">+${state.ocCore} MHz</strong></span>
                <input type="range" min="0" max="225" value="${state.ocCore}" oninput="state.ocCore=this.value;renderViewport();" style="width:240px;" />
            </div>
            <div class="ff-row">
                <span>Memory Clock Offset: <strong style="color:var(--accent2);font-family:var(--font-mono);">+${state.ocMem} MHz</strong></span>
                <input type="range" min="0" max="1200" step="50" value="${state.ocMem}" oninput="state.ocMem=this.value;renderViewport();" style="width:240px;" />
            </div>
            <div class="ff-row">
                <span>Power Limit: <strong style="color:var(--good);font-family:var(--font-mono);">${state.ocPower}%</strong></span>
                <input type="range" min="80" max="115" value="${state.ocPower}" oninput="state.ocPower=this.value;renderViewport();" style="width:240px;" />
            </div>
        </div>
    `;
}

function renderFans() {
    const profiles = ['Silencioso', 'Equilibrado', 'Arrefecimento Máximo', 'Curva Personalizada'];
    const sources = ['GPU Core (49 °C)', 'CPU Package (54 °C)', 'GPU Hot Spot (58 °C)'];
    return `
        <div class="ff-card">
            <div class="ff-label">CONTROLADOR E EDITOR DE CURVAS DE VENTOINHAS</div>
            <div class="ff-row">
                <span>Perfil ativo:</span>
                <div class="ff-chip-bar" style="margin:0;">
                    ${profiles.map(p => `<button class="ff-chip ${state.fanProfile === p ? 'active' : ''}" onclick="state.fanProfile='${p}';renderViewport();">${p}</button>`).join('')}
                </div>
            </div>
            <div class="ff-row">
                <span>Sensor de referência térmica:</span>
                <div class="ff-chip-bar" style="margin:0;">
                    ${sources.map(s => `<button class="ff-chip ${state.fanSource === s ? 'active' : ''}" onclick="state.fanSource='${s}';renderViewport();">${s}</button>`).join('')}
                </div>
            </div>
            <div class="ff-row">
                <span>Velocidade atual das ventoinhas: <strong style="color:var(--accent2);font-family:var(--font-mono);">${state.fanSpeedManual}% (1.420 RPM)</strong></span>
                <input type="range" min="25" max="100" value="${state.fanSpeedManual}" oninput="state.fanSpeedManual=this.value;renderViewport();" style="width:220px;" />
            </div>
            <div class="ff-row">
                <span>Histerese (suavização para não acelerar/travar a cada 1 °C): <strong style="color:var(--good);">${state.fanHysteresis} °C</strong></span>
                <input type="range" min="1" max="8" value="${state.fanHysteresis}" oninput="state.fanHysteresis=this.value;renderViewport();" style="width:220px;" />
            </div>
        </div>
    `;
}

// =============================================================================
// 9. LIMPEZA E ARRANQUE (4 Subabas: Limpeza rápida, Manutenção, Arranque do Windows, Mapa do Disco)
// =============================================================================
function renderCleanQuick() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">RAM EM USO</div><div class="ff-kpi-val">${state.ramFreedMb ? '9,4 GB' : '11,2 GB'}</div></div>
            <div class="ff-kpi"><div class="ff-label">RAM LIVRE</div><div class="ff-kpi-val" style="color:var(--good);">${state.ramFreedMb ? '22,6 GB' : '20,8 GB'}</div></div>
            <div class="ff-kpi"><div class="ff-label">LIBERTADO AGORA</div><div class="ff-kpi-val" style="color:var(--accent2);">${state.ramFreedMb} MB</div></div>
            <div class="ff-kpi"><div class="ff-label">APPS EM FUNDO</div><div class="ff-kpi-val">3 pesados</div></div>
        </div>
        <div class="ff-card">
            <div class="ff-label">LIMPEZA RÁPIDA DE MEMÓRIA RAM & PROCESSOS EM SEGUNDO PLANO</div>
            <p style="font-size:0.84rem;color:var(--muted);margin-bottom:12px;">Encolhe o Working Set de aplicações inativas sem fechar o teu trabalho nem causar travamentos.</p>
            <button class="btn btn-primary btn-sm" onclick="state.ramFreedMb=1840;renderViewport();">⚡ Libertar Memória RAM Agora</button>
        </div>
    `;
}

function renderCleanMaint() {
    return `
        <div class="ff-card">
            <div class="ff-label">MANUTENÇÃO SEGURA DO DISCO & FICHEIROS TEMPORÁRIOS</div>
            <div class="ff-row">
                <div>
                    <strong>Ficheiros Temporários Antigos (&gt; 24 horas)</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">Ignora ficheiros criados nas últimas 24h para nunca quebrar programas abertos.</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="state.tempCleaned=true;renderViewport();">
                    ${state.tempCleaned ? '✓ 3,8 GB Libertados (1.428 ficheiros)' : 'Limpar Temporários (3,8 GB)'}
                </button>
            </div>
            <div class="ff-row">
                <div>
                    <strong>Proteção Inteligente de SSD vs. Desfragmentação de HDD</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">C:\\ Kingston KC3000 detetado como NVMe SSD — desfragmentação bloqueada automaticamente (apenas TRIM permitido) para não gastar a vida útil da memória flash.</div>
                </div>
                <span class="ff-badge good">SSD PROTEGIDO (TRIM)</span>
            </div>
        </div>
    `;
}

function renderCleanStartup() {
    return `
        <div class="ff-card">
            <div class="ff-label">ARRANQUE DO WINDOWS (ATIVAR, DESATIVAR OU RESTAURAR COM SEGURANÇA)</div>
            <div class="ff-row"><div><strong>Spotify Web Helper</strong><div style="font-size:0.75rem;color:var(--faint);">HKCU\\...\\Run · Impacto Alto no arranque</div></div><div class="ff-switch" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Epic Games Launcher</strong><div style="font-size:0.75rem;color:var(--faint);">HKCU\\...\\Run · Impacto Alto no arranque</div></div><div class="ff-switch" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Adobe Acrobat Synchronizer</strong><div style="font-size:0.75rem;color:var(--faint);">HKLM\\...\\Run · Impacto Médio</div></div><div class="ff-switch" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>Discord</strong><div style="font-size:0.75rem;color:var(--faint);">HKCU\\...\\Run · Impacto Médio</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
            <div class="ff-row"><div><strong>HyperCore</strong><div style="font-size:0.75rem;color:var(--faint);">Tarefa agendada · Monitorização leve</div></div><div class="ff-switch on" onclick="this.classList.toggle('on')"></div></div>
        </div>
    `;
}

function renderCleanDiskMap() {
    return `
        <div class="ff-card">
            <div class="ff-label">MAPA VISUAL DO DISCO (TREEMAP DE ALTA VELOCIDADE — CLICA PARA INSPECIONAR)</div>
            <div style="display:grid;grid-template-columns:2fr 1.2fr 1fr;gap:8px;height:190px;margin-top:8px;">
                <div style="background:#19325C;border:1px solid var(--accent);border-radius:10px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;">
                    <div>
                        <strong>C:\\Program Files (x86)\\Steam\\steamapps\\common</strong>
                        <div style="font-size:0.76rem;color:var(--muted);margin-top:4px;">Cyberpunk 2077 (78 GB) · Forza Horizon 5 (112 GB) · CS2 (38 GB)</div>
                    </div>
                    <span style="font-family:var(--font-mono);color:var(--accent2);">284,6 GB (48%)</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                    <div style="flex:1;background:#163832;border:1px solid var(--good);border-radius:10px;padding:10px;">
                        <strong>C:\\Riot Games (Valorant)</strong><div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--good);">48,2 GB</div>
                    </div>
                    <div style="flex:1;background:#332914;border:1px solid var(--warn);border-radius:10px;padding:10px;">
                        <strong>AppData\\Local\\Temp & Cache</strong><div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--warn);">18,4 GB</div>
                    </div>
                </div>
                <div style="background:var(--panel);border:1px solid var(--line-strong);border-radius:10px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;">
                    <strong>C:\\Windows & Sistema</strong>
                    <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--muted);">34,1 GB</div>
                </div>
            </div>
        </div>
    `;
}

// =============================================================================
// 10. O MEU PC (7 Subabas: Diagnóstico, Visão geral, Sistema, Sensores, Gráfica, Discos, Energia)
// =============================================================================
function renderMyPcDiag() {
    const checks = [
        { title: 'Memória RAM em Dual-Channel e XMP/DOCP ativo', detail: '2× 16 GB DDR4 a 3600 MHz (Perfil XMP 1 ativo)', ok: true },
        { title: 'Resizable BAR (ReBAR / Smart Access Memory)', detail: 'Ativo na BIOS e no driver NVIDIA', ok: true },
        { title: 'Barramento da Placa Gráfica PCIe', detail: 'PCIe 4.0 x16 @ x16 (velocidade máxima sem estrangulamento)', ok: true },
        { title: 'Margem Térmica CPU & GPU', detail: 'Sem Thermal Throttling (folga de +35 °C até ao limite TJMax)', ok: true },
        { title: 'Isolamento de Núcleo (HVCI / VBS)', detail: 'Desativado para +5% a +8% mais FPS em jogos competitivos', ok: true }
    ];
    return `
        <div class="ff-card">
            <div class="ff-label">AUDITORIA AUTOMÁTICA DE CONFIGURAÇÃO DE HARDWARE (${checks.length} VERIFICAÇÕES)</div>
            ${checks.map(c => `
                <div class="ff-row">
                    <div>
                        <div style="font-weight:600;font-size:0.9rem;">✓ ${c.title}</div>
                        <div style="font-size:0.78rem;color:var(--muted);">${c.detail}</div>
                    </div>
                    <span class="ff-badge good">IDEAL</span>
                </div>
            `).join('')}
        </div>
    `;
}

function renderMyPcOverview() {
    const wins = ['1m', '5m', '15m'];
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">HISTÓRICO DE TEMPERATURAS E USO AO VIVO</span>
                <div class="ff-chip-bar" style="margin:0;">
                    ${wins.map(w => `<button class="ff-chip ${state.sensorChartWindow === w ? 'active' : ''}" onclick="state.sensorChartWindow='${w}';renderViewport();">Janela ${w}</button>`).join('')}
                </div>
            </div>
            <div style="background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:14px;">
                <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:8px;">
                    <span style="color:var(--accent2);">● CPU Temp: 54,2 °C (Média ${state.sensorChartWindow})</span>
                    <span style="color:var(--good);">● GPU Temp: 49,0 °C (Média ${state.sensorChartWindow})</span>
                </div>
                <div style="display:flex;align-items:flex-end;gap:5px;height:64px;">
                    ${[42,44,45,43,46,48,47,45,44,46,49,47,45,44,46,45,47,48,46,45,44,46,47,45].map(v => `
                        <div style="flex:1;height:${v}px;background:rgba(46,155,255,0.45);border-top:2px solid var(--accent2);border-radius:2px;"></div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderMyPcSys() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">PROCESSADOR</div><div class="ff-kpi-val" style="font-size:1.05rem;">Ryzen 7 5700X (8C/16T)</div></div>
            <div class="ff-kpi"><div class="ff-label">PLACA GRÁFICA</div><div class="ff-kpi-val" style="font-size:1.05rem;color:var(--accent2);">RTX 4070 Super 12 GB</div></div>
            <div class="ff-kpi"><div class="ff-label">PLACA-MÃE</div><div class="ff-kpi-val" style="font-size:1.05rem;">ASUS ROG B550-F</div></div>
            <div class="ff-kpi"><div class="ff-label">MEMÓRIA RAM</div><div class="ff-kpi-val" style="font-size:1.05rem;">32 GB DDR4-3600</div></div>
        </div>
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="ff-label" style="margin:0;">FICHA COMPLETA DO SISTEMA</span>
                <button class="btn btn-sm" onclick="this.textContent='✓ Relatório copiado para a área de transferência'">Exportar Relatório do PC</button>
            </div>
            <div class="ff-row"><span>Sistema Operativo</span><strong>Windows 11 Pro 24H2 (64 bits · Build 26100)</strong></div>
            <div class="ff-row"><span>Processador</span><strong>AMD Ryzen 7 5700X · 8 Núcleos / 16 Threads · Boost até 4.650 MHz · L3 Cache 32 MB</strong></div>
            <div class="ff-row"><span>Memória RAM</span><strong>32 GB (2× 16 GB Kingston Fury Renegade DDR4-3600 CL16 · Dual-Channel)</strong></div>
            <div class="ff-row"><span>Monitor Principal</span><strong>AOC AGON AG274FZ · 2560×1440 · 240 Hz · G-Sync Compatible</strong></div>
        </div>
    `;
}

function renderMyPcSensors() {
    const sensors = [
        { name: 'CPU Package Temperature', val: '54,2 °C', min: '41,0 °C', max: '66,0 °C' },
        { name: 'CPU Core #1 - #8 Effective Clock', val: '4.650 MHz', min: '3.400 MHz', max: '4.650 MHz' },
        { name: 'CPU Package Power (PPT)', val: '42,8 W', min: '24,1 W', max: '78,0 W' },
        { name: 'CPU Core Voltage (SVI2 TFN)', val: '1,212 V', min: '0,980 V', max: '1,325 V' },
        { name: 'GPU Core Temperature', val: '49,0 °C', min: '38,0 °C', max: '64,0 °C' },
        { name: 'GPU Hot Spot Temperature', val: '58,4 °C', min: '44,0 °C', max: '74,2 °C' },
        { name: 'GPU Memory Junction (VRAM)', val: '56,0 °C', min: '42,0 °C', max: '68,0 °C' },
        { name: 'GPU Board Power Draw', val: '38,5 W', min: '14,0 W', max: '218,4 W' },
        { name: 'NVMe SSD Kingston KC3000 Composite Temp', val: '39,0 °C', min: '34,0 °C', max: '46,0 °C' }
    ].filter(s => !state.sensorSearch || s.name.toLowerCase().includes(state.sensorSearch.toLowerCase()));

    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">TABELA DE SENSORES AO VIVO (ATUALIZAÇÃO ASSÍNCRONA FORA DA UI THREAD)</span>
                <input type="text" class="ff-input" style="max-width:260px;" placeholder="Filtrar sensor (ex.: GPU, W, °C)…" value="${state.sensorSearch}" oninput="state.sensorSearch=this.value;renderViewport();" />
            </div>
            ${sensors.map(s => `
                <div class="ff-row">
                    <span>${s.name}</span>
                    <div style="font-family:var(--font-mono);font-size:0.82rem;display:flex;gap:16px;">
                        <strong style="color:var(--good);">${s.val}</strong>
                        <span style="color:var(--faint);">Mín: ${s.min}</span>
                        <span style="color:var(--muted);">Máx: ${s.max}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderMyPcGpu() {
    return `
        <div class="ff-card">
            <div class="ff-label">DETALHES AVANÇADOS DA PLACA GRÁFICA (ESTILO GPU-Z)</div>
            <div class="ff-row"><span>Modelo & Arquitetura</span><strong>NVIDIA GeForce RTX 4070 Super (AD104 · 5 nm TSMC · 7.168 CUDA Cores)</strong></div>
            <div class="ff-row"><span>Memória de Vídeo (VRAM)</span><strong>12.288 MB GDDR6X (Micron · 192-bit · 504,2 GB/s)</strong></div>
            <div class="ff-row"><span>Interface de Barramento</span><strong>PCIe 4.0 x16 @ x16 4.0 · Resizable BAR Ativo</strong></div>
            <div class="ff-row"><span>Driver & BIOS</span><strong>Game Ready 572.42 (WDDM 3.2) · VBIOS 95.04.69.00.AS</strong></div>
            <div class="ff-row"><span>Limites de Potência (TDP)</span><strong>Padrão: 220 W · Máximo permitido: 250 W (+13,6%)</strong></div>
        </div>
    `;
}

function renderMyPcDisks() {
    return `
        <div class="ff-card">
            <div class="ff-label">SAÚDE DOS DISCOS & LEITURA S.M.A.R.T.</div>
            <div class="ff-row">
                <div>
                    <strong>Disco 0 (C:\\) · Kingston KC3000 1024 GB NVMe PCIe 4.0 x4</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">Temperatura: 39 °C · Vida útil restante: 99% · Escritas totais: 11,4 TBW · 0 setores realocados</div>
                </div>
                <span class="ff-badge good">SAUDÁVEL · 99%</span>
            </div>
            <div class="ff-row">
                <div>
                    <strong>Disco 1 (D:\\) · Samsung SSD 870 EVO 1000 GB SATA III</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">Temperatura: 33 °C · Vida útil restante: 97% · Escritas totais: 19,8 TBW · 0 erros de CRC</div>
                </div>
                <span class="ff-badge good">SAUDÁVEL · 97%</span>
            </div>
        </div>
    `;
}

function renderMyPcEnergy() {
    const plans = ['HyperCore Desempenho Máximo', 'Elevado Desempenho', 'Equilibrado (Recomendado fora de jogos)'];
    return `
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="ff-label" style="margin:0;">ENERGIA, CONSUMO EM WATTS & PLANOS DO WINDOWS</span>
                <button class="btn btn-sm" onclick="state.activePowerPlan='HyperCore Desempenho Máximo';renderViewport();">⚡ Criar Plano HyperCore</button>
            </div>
            ${plans.map(p => `
                <div class="ff-row">
                    <div>
                        <strong>${p}</strong>
                        <div style="font-size:0.76rem;color:var(--muted);">${p.includes('HyperCore') ? 'USB Selective Suspend desligado · PCIe Link State Off · CPU Min 100% em jogo' : 'Plano padrão do Windows'}</div>
                    </div>
                    ${state.activePowerPlan === p
                        ? `<span class="ff-badge good">PLANO ATIVO</span>`
                        : `<button class="btn btn-sm" onclick="state.activePowerPlan='${p}';renderViewport();">Ativar</button>`
                    }
                </div>
            `).join('')}
        </div>
    `;
}

// =============================================================================
// 11. TESTES (3 Subabas: Benchmark, Stress test, e Periféricos com todas as 6 subabas)
// =============================================================================
function renderTestsBench() {
    return `
        <div class="ff-kpi-grid">
            <div class="ff-kpi"><div class="ff-label">CPU MULTI / SINGLE</div><div class="ff-kpi-val" style="color:var(--accent2);">${state.benchCpu} pts</div></div>
            <div class="ff-kpi"><div class="ff-label">GPU DX11 / DX12</div><div class="ff-kpi-val" style="color:var(--good);">${state.benchGpu} pts</div></div>
            <div class="ff-kpi"><div class="ff-label">RAY TRACING</div><div class="ff-kpi-val" style="color:var(--accent2);">${state.benchRt} pts</div></div>
            <div class="ff-kpi"><div class="ff-label">MEMÓRIA RAM</div><div class="ff-kpi-val">${state.benchRam}</div></div>
        </div>
        <div class="ff-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                    <div class="ff-label" style="margin:0;">BENCHMARK SINTÉTICO HYPERCORE (CPU · GPU · RAY TRACING · RAM · DISCO)</div>
                    <div style="font-size:0.82rem;color:var(--muted);margin-top:4px;">Pausa automaticamente a leitura de sensores em segundo plano durante o teste para não roubar 1 único ciclo de relógio.</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="state.benchCpu+=120;state.benchGpu+=190;state.benchRt+=85;renderViewport();">▶ Correr Benchmark Completo</button>
            </div>
        </div>
    `;
}

function renderTestsStress() {
    const presets = ['Rápido (5 min)', 'Completo (15 min)', 'Só Gráfica (10 min)'];
    return `
        <div class="ff-card">
            <div class="ff-label">STRESS TEST TÉRMICO COM CORTE DE SEGURANÇA AUTOMÁTICO</div>
            <div class="ff-row">
                <span>Duração e modo do teste:</span>
                <div class="ff-chip-bar" style="margin:0;">
                    ${presets.map(p => `<button class="ff-chip ${state.stressPreset === p ? 'active' : ''}" onclick="state.stressPreset='${p}';renderViewport();">${p}</button>`).join('')}
                </div>
            </div>
            <div class="ff-row">
                <span>Paragem automática de proteção se a temperatura ultrapassar: <strong style="color:var(--warn);font-family:var(--font-mono);">${state.stressCutoffTemp} °C</strong></span>
                <input type="range" min="75" max="95" value="${state.stressCutoffTemp}" oninput="state.stressCutoffTemp=this.value;renderViewport();" style="width:220px;" />
            </div>
            <div class="ff-row">
                <div>
                    <strong>Estado atual: ${state.stressRunning ? '🔥 A testar 100% de carga (CPU 71 °C · GPU 66 °C — 0 erros detetados)' : 'Pronto para iniciar'}</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">Testa arrefecimento, fonte de alimentação e estabilidade de overclock sob carga máxima.</div>
                </div>
                <button class="btn ${state.stressRunning ? 'btn-danger' : 'btn-primary'} btn-sm" onclick="state.stressRunning=!state.stressRunning;renderViewport();">
                    ${state.stressRunning ? '⏹ Parar Stress Test' : '▶ Iniciar Stress Test'}
                </button>
            </div>
        </div>
    `;
}

function renderTestsPeriph() {
    const subTabs = [
        { id: 'mouse', label: '🖱️ Rato' },
        { id: 'keyboard', label: '⌨️ Teclado' },
        { id: 'screen', label: '🖥️ Ecrã' },
        { id: 'gamepad', label: '🎮 Comando' },
        { id: 'audio', label: '🎧 Fones' },
        { id: 'camera', label: '📷 Câmara' }
    ];

    let innerHtml = '';
    if (state.periphTab === 'mouse') {
        innerHtml = `
            <div class="ff-kpi-grid">
                <div class="ff-kpi"><div class="ff-label">TAXA DE RESPOSTA (POLLING)</div><div class="ff-kpi-val" style="color:var(--good);">${state.mouseHz} Hz (1,0 ms)</div></div>
                <div class="ff-kpi"><div class="ff-label">CLIQUES TESTADOS</div><div class="ff-kpi-val" style="color:var(--accent2);">${state.mouseClicks}</div></div>
                <div class="ff-kpi"><div class="ff-label">DUPLO-CLIQUE DEFEITUOSO</div><div class="ff-kpi-val" style="color:${state.mouseDoubleFaults > 0 ? 'var(--bad)' : 'var(--good)'};">${state.mouseDoubleFaults} falhas</div></div>
                <div class="ff-kpi"><div class="ff-label">CONSISTÊNCIA</div><div class="ff-kpi-val" style="color:var(--good);">99,4%</div></div>
            </div>
            <div class="ff-card" style="text-align:center;padding:24px;cursor:pointer;user-select:none;border-color:var(--accent);" onclick="handleSimMouseClick()">
                <div style="font-size:1.1rem;font-weight:700;color:var(--accent2);">🖱️ CLICA AQUI VÁRIAS VEZES PARA TESTAR O SWITCH DO TEU RATO</div>
                <div style="font-size:0.82rem;color:var(--muted);margin-top:6px;">Deteta micro-cliques involuntários (&lt; 45 ms) causados por switches gastos e mede o Polling Rate real em Hz.</div>
            </div>
        `;
    } else if (state.periphTab === 'keyboard') {
        const keys = ['ESC','1','2','3','4','5','Q','W','E','R','T','A','S','D','F','G','SHIFT','Z','X','C','V','CTRL','SPACE'];
        innerHtml = `
            <div class="ff-card">
                <div class="ff-label">TESTE DE TECLADO, ANTI-GHOSTING & N-KEY ROLLOVER (${state.pressedKeys.length} TECLAS ATIVAS)</div>
                <p style="font-size:0.82rem;color:var(--muted);margin-bottom:12px;">Clica nas teclas abaixo para simular combinações simultâneas (ex.: W + A + SHIFT + SPACE) e verificar se há ghosting.</p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    ${keys.map(k => {
                        const active = state.pressedKeys.includes(k);
                        return `<button class="btn btn-sm ${active ? 'btn-primary' : ''}" style="min-width:${k==='SPACE'?'140px':'48px'};font-family:var(--font-mono);" onclick="toggleSimKey('${k}')">${k}</button>`;
                    }).join('')}
                </div>
            </div>
        `;
    } else if (state.periphTab === 'screen') {
        const deadColors = ['#EF4444', '#22C55E', '#3B82F6', '#FFFFFF', '#000000'];
        const curColor = deadColors[state.deadPixelColorIdx % deadColors.length];
        innerHtml = `
            <div class="ff-card">
                <div class="ff-label">TESTE DE ECRÃ: FREQUÊNCIA REAL (VBLANK HZ), PÍXEIS MORTOS, RASTO & JSCREENFIX</div>
                <div class="ff-row">
                    <div>
                        <strong>Monitor Principal · 240 Hz Configurado vs. 240,0 Hz Medido (VBlank)</strong>
                        <div style="font-size:0.78rem;color:var(--muted);">Variação de apenas 0,04 ms · 0 imagens atrasadas (polling de sensores pausado durante o teste).</div>
                    </div>
                    <span class="ff-badge good">CERTO · 240,0 HZ</span>
                </div>
                <div class="ff-row">
                    <div>
                        <strong>Inspeção de Píxeis Mortos (Cores Sólidas)</strong>
                        <div style="font-size:0.78rem;color:var(--muted);">Clica no retângulo colorido para alternar entre Vermelho, Verde, Azul, Branco e Preto.</div>
                    </div>
                    <div onclick="state.deadPixelColorIdx++;renderViewport();" style="width:120px;height:34px;border-radius:8px;background:${curColor};border:2px solid var(--line-strong);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:700;color:${curColor==='#FFFFFF'?'#000':'#fff'};">TROCAR COR</div>
                </div>
                <div style="margin:14px 0;">
                    <div class="ff-label">TESTE DE RASTO E MOVIMENTO (GHOSTING / OVERDRIVE · BITMAPCACHE 0% STUTTER)</div>
                    <div style="border-radius:10px;overflow:hidden;border:1px solid var(--line);">
                        <div class="motion-lane" style="background:#000;"><div class="motion-pill"></div></div>
                        <div class="motion-lane" style="background:#3C3C3C;"><div class="motion-pill"></div></div>
                        <div class="motion-lane" style="background:#A0A0A0;"><div class="motion-pill" style="background:#0A0E18;"></div></div>
                    </div>
                </div>
                <div class="ff-row">
                    <div>
                        <strong>Recuperar Píxeis Presos (Estilo JScreenFix)</strong>
                        <div style="font-size:0.78rem;color:var(--muted);">Alterna cores RGB de alta energia a 60+ FPS para desbloquear subpíxeis presos.</div>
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
                            Arrasta para cima do píxel preso durante ~10 minutos. O polling de sensores em background é pausado automaticamente.
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    } else if (state.periphTab === 'gamepad') {
        innerHtml = `
            <div class="ff-kpi-grid">
                <div class="ff-kpi"><div class="ff-label">COMANDO DETETADO</div><div class="ff-kpi-val" style="font-size:1rem;">Xbox Wireless (XInput #1)</div></div>
                <div class="ff-kpi"><div class="ff-label">DRIFT ANALÓGICO ESQ.</div><div class="ff-kpi-val" style="color:var(--good);">0,4% (Sem Drift)</div></div>
                <div class="ff-kpi"><div class="ff-label">DRIFT ANALÓGICO DIR.</div><div class="ff-kpi-val" style="color:var(--good);">0,6% (Sem Drift)</div></div>
                <div class="ff-kpi"><div class="ff-label">GATILHOS LT / RT</div><div class="ff-kpi-val" style="color:var(--accent2);">100% Linear</div></div>
            </div>
            <div class="ff-card">
                <div class="ff-label">TESTE DE STICK DRIFT, ZONA MORTA E MOTORES DE VIBRAÇÃO</div>
                <div class="ff-row">
                    <div><strong>Centro dos Analógicos (X: +0.003, Y: -0.004)</strong><div style="font-size:0.78rem;color:var(--muted);">Dentro da zona morta ideal (&lt; 3%). Não puxa a mira sozinho.</div></div>
                    <button class="btn btn-primary btn-sm" onclick="state.gamepadVibration=!state.gamepadVibration;renderViewport();">
                        ${state.gamepadVibration ? '📳 A Vibrar Motores (Parar)' : '📳 Testar Vibração'}
                    </button>
                </div>
            </div>
        `;
    } else if (state.periphTab === 'audio') {
        const channels = ['Esquerda (L)', 'Ambos (Estéreo)', 'Direita (R)'];
        innerHtml = `
            <div class="ff-card">
                <div class="ff-label">TESTE DE FONES ESTÉREO (ESQUERDA / DIREITA) & VARRIMENTO DE FREQUÊNCIAS</div>
                <div class="ff-row">
                    <span>Canal de saída a testar:</span>
                    <div class="ff-chip-bar" style="margin:0;">
                        ${channels.map(c => `<button class="ff-chip ${state.audioChannel === c ? 'active' : ''}" onclick="state.audioChannel='${c}';renderViewport();">🔊 ${c}</button>`).join('')}
                    </div>
                </div>
                <div class="ff-row">
                    <span>Gerador de frequência sinusoidal (Graves 20 Hz → Agudos 16.000 Hz): <strong style="color:var(--accent2);font-family:var(--font-mono);">${state.audioFreq} Hz</strong></span>
                    <input type="range" min="20" max="12000" step="20" value="${state.audioFreq}" oninput="state.audioFreq=this.value;renderViewport();" style="width:240px;" />
                </div>
            </div>
        `;
    } else if (state.periphTab === 'camera') {
        innerHtml = `
            <div class="ff-card">
                <div class="ff-label">TESTE DE CÂMARA / WEBCAM (RESOLUÇÃO REAL, FPS E ILUMINAÇÃO)</div>
                <div class="ff-row">
                    <div>
                        <strong>Logitech Brio 4K Stream Edition · ${state.cameraRes}</strong>
                        <div style="font-size:0.78rem;color:var(--muted);">Exposição equilibrada · 60,0 FPS estáveis sem queda por poupança USB.</div>
                    </div>
                    <span class="ff-badge good">60 FPS ESTÁVEL</span>
                </div>
            </div>
        `;
    }

    return `
        <div class="ff-chip-bar" style="margin-bottom:14px;">
            ${subTabs.map(t => `
                <button class="ff-chip ${state.periphTab === t.id ? 'active' : ''}" onclick="state.periphTab='${t.id}';renderViewport();">
                    ${t.label}
                </button>
            `).join('')}
        </div>
        ${innerHtml}
    `;
}

function handleSimMouseClick() {
    const now = performance.now();
    state.mouseClicks++;
    if (state.mouseLastClickTs && (now - state.mouseLastClickTs) < 45) {
        state.mouseDoubleFaults++;
    }
    state.mouseLastClickTs = now;
    renderViewport();
}

function toggleSimKey(k) {
    const idx = state.pressedKeys.indexOf(k);
    if (idx >= 0) state.pressedKeys.splice(idx, 1);
    else state.pressedKeys.push(k);
    renderViewport();
}

// =============================================================================
// 12. DRIVERS E RGB (4 Subabas: Drivers, Iluminação RGB, Portas COM, Drivers seriais)
// =============================================================================
function renderDriversMain() {
    return `
        <div class="ff-card">
            <div class="ff-label">DRIVERS DO SISTEMA & CÓPIA DE SEGURANÇA ANTES DE FORMATAR</div>
            <div class="ff-row">
                <div><strong>NVIDIA Game Ready Driver 572.42</strong><div style="font-size:0.78rem;color:var(--good);">Instalado e atualizado (verificado diretamente na API NVIDIA).</div></div>
                <span class="ff-badge good">ATUALIZADO</span>
            </div>
            <div class="ff-row">
                <div><strong>AMD Chipset Software 6.10.17.152</strong><div style="font-size:0.78rem;color:var(--muted);">Planos de energia Ryzen e drivers PCIe/SMBus instalados.</div></div>
                <span class="ff-badge good">ATUALIZADO</span>
            </div>
            <div class="ff-row">
                <div><strong>Exportar Backup de Todos os Drivers do PC (DISM)</strong><div style="font-size:0.78rem;color:var(--muted);">Guarda todos os drivers de terceiros numa pasta para restaurar sem internet logo após formatar o Windows.</div></div>
                <button class="btn btn-primary btn-sm" onclick="this.textContent='✓ Backup de 38 drivers exportado'">Fazer Backup de Drivers</button>
            </div>
        </div>
    `;
}

function renderDriversRgb() {
    const colors = ['#2E9BFF', '#5AD1FF', '#34D399', '#F87171', '#A78BFA', '#FBBF24'];
    const modes = ['Temperatura CPU/GPU', 'Cor Fixa HyperCore', 'Respiração Suave', 'Desligar Luzes (Modo Cinema)'];
    return `
        <div class="ff-card">
            <div class="ff-label">ILUMINAÇÃO RGB UNIFICADA (CORSAIR iCUE · OPENRGB · RAZER CHROMA)</div>
            <div class="ff-row">
                <span>Modo de sincronização:</span>
                <div class="ff-chip-bar" style="margin:0;">
                    ${modes.map(m => `<button class="ff-chip ${state.rgbMode === m ? 'active' : ''}" onclick="state.rgbMode='${m}';renderViewport();">${m}</button>`).join('')}
                </div>
            </div>
            <div class="ff-row">
                <span>Cor global sincronizada:</span>
                <div style="display:flex;gap:10px;align-items:center;">
                    ${colors.map(c => `<div onclick="state.rgbColor='${c}';renderViewport();" style="width:26px;height:26px;border-radius:50%;background:${c};cursor:pointer;box-shadow:0 0 12px ${c};border:2px solid ${state.rgbColor===c?'#fff':'transparent'};"></div>`).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderDriversCom() {
    return `
        <div class="ff-card">
            <div class="ff-label">PORTAS COM (ARDUINO, ESP32, IMPRESSORAS 3D & MICROCONTROLADORES)</div>
            <div class="ff-row">
                <div><strong>COM3 · Silicon Labs CP210x USB to UART Bridge (Ligado agora)</strong><div style="font-size:0.78rem;color:var(--good);">ESP32-S3 DevKitC · 115200 baud · Pronto a programar.</div></div>
                <span class="ff-badge good">LIGADO · COM3</span>
            </div>
            <div class="ff-row">
                <div>
                    <strong>Portas COM Fantasma (Dispositivos USB antigos desligados)</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">${state.comGhostCleaned ? '0 portas fantasma. Numeração COM limpa!' : '14 portas fantasma ocupadas (COM4 até COM17) que empurram novas placas para COM18+.'}</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="state.comGhostCleaned=true;renderViewport();">
                    ${state.comGhostCleaned ? '✓ Portas Fantasma Limpas' : 'Limpar 14 Portas Fantasma'}
                </button>
            </div>
        </div>
    `;
}

function renderDriversSerial() {
    return `
        <div class="ff-card">
            <div class="ff-label">DRIVERS SERIAIS OFFLINE EMBUTIDOS (FUNCIONAM MESMO SEM INTERNET)</div>
            ${state.serialDrivers.map((d, idx) => `
                <div class="ff-row">
                    <div>
                        <div style="font-weight:700;font-size:0.9rem;">${d.name}</div>
                        <div style="font-size:0.78rem;color:var(--muted);">Placas compatíveis: ${d.chip}</div>
                    </div>
                    ${d.installed
                        ? `<span class="ff-badge good">INSTALADO</span>`
                        : `<button class="btn btn-primary btn-sm" onclick="state.serialDrivers[${idx}].installed=true;renderViewport();">Instalar Driver Offline</button>`
                    }
                </div>
            `).join('')}
        </div>
    `;
}

// =============================================================================
// 13. APLICAÇÕES (3 Subabas: Atualizar, Instalar em lote Winstall, Desinstalar Revo)
// =============================================================================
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

// =============================================================================
// 14-16. CENTRAL DESFAZER, AJUDA & CONFIGURAÇÕES
// =============================================================================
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
            <div class="ff-row"><div><strong style="color:var(--good);">✓ REDUZ INPUT LAG:</strong> Modo exclusivo / Flip Model, HAGS ativo, limitar FPS 3 frames abaixo do máximo do monitor com VRR/G-Sync.</div></div>
            <div class="ff-row"><div><strong style="color:var(--bad);">✕ É MITO:</strong> Scripts milagrosos que desativam serviços vitais do Windows ou apagam chaves de segurança (causam crashes sem ganhar 1 FPS).</div></div>
        </div>
    `;
}

function renderHelpGlossary() {
    return `
        <div class="ff-card">
            <div class="ff-label">GLOSSÁRIO TÉCNICO EXPLICADO DE FORMA SIMPLES</div>
            <div class="ff-row"><div><strong>1% Low & 0,1% Low FPS:</strong> A média dos 1% e 0,1% piores frames. É o que define se o jogo parece liso ou se dá travadinhas (stutters).</div></div>
            <div class="ff-row"><div><strong>ETW (Event Tracing for Windows):</strong> Canal oficial do kernel do Windows usado pelo HyperCore para medir FPS sem tocar no jogo (100% seguro contra ban).</div></div>
            <div class="ff-row"><div><strong>Bufferbloat:</strong> Quando o teu ping sobe de 10 ms para 200 ms porque alguém na mesma casa começou a ver um vídeo 4K ou baixar um ficheiro.</div></div>
            <div class="ff-row"><div><strong>HAGS (Hardware-Accelerated GPU Scheduling):</strong> Deixa a própria placa gráfica gerir a sua fila de memória e é obrigatório para DLSS 3 Frame Generation.</div></div>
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
            <div style="font-size:0.8rem;color:var(--good);margin:6px 0 12px;">✓ Já estás na versão mais recente (v0.5.7). Verificação SHA-256 e rollback automático ativos.</div>
            <button class="btn btn-sm" onclick="this.textContent='✓ Verificado agora: v0.5.7 é a versão mais recente'">Verificar atualizações</button>
        </div>
    `;
}

// =============================================================================
// Pesquisa Rápida Ctrl+K (Pesquisa todas as 39 Subabas)
// =============================================================================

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
