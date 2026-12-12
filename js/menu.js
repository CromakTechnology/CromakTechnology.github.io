// menu.js
// Script para injetar o Cabeçalho, Rodapé e Caixa de Pesquisa Global do site Cromak Technology

// Lista centralizada das páginas que existem apenas em /pt/ (ainda sem tradução em /en/).
// Quando alguma dessas páginas ganhar versão em /en/, basta remover o arquivo desta lista.
const PAGINAS_SOMENTE_PT = [
    "acerto-viagem.html",
    "almoxarifado-cautela.html",
    "assistencia-tecnica.html",
    "backup-vault.html",
    "certificados-cursos.html",
    "cipa-brigada.html",
    "clinica-prontuario.html",
    "cobranca-inadimplencia.html",
    "conciliador-ofx.html",
    "condominio.html",
    "controle-frota.html",
    "diario-obra.html",
    "etiquetas-qr.html",
    "ferias-rescisao.html",
    "gestao-rural-safra.html",
    "holerite-engine.html",
    "honorarios-prazos.html",
    "hospedagens.html",
    "imobiliaria-aluguel.html",
    "lgpd-pdf-redactor.html",
    "manutencao-pmoc.html",
    "oficina-mecanica.html",
    "orcamentos-os.html",
    "pet-shop-vet.html",
    "ponto-escala-engine.html",
    "portaria-visitantes.html",
    "recibos-pedidos.html",
    "sst-epi-control.html"
];

function resolverUrlPagina(arquivo, isEnglish) {
    if (isEnglish && PAGINAS_SOMENTE_PT.indexOf(arquivo) !== -1) {
        return "../pt/" + arquivo;
    }
    return arquivo;
}

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Detectar o idioma baseado na URL (se tiver "/en/" na URL, é inglês)
    const isEnglish = window.location.pathname.includes("/en/");
    const lang = isEnglish ? "en" : "pt";

    // Dicionário de traduções
    const dict = {
        "pt": {
            "home": "Início",
            "products": "Produtos ▼",
            "features": "Recursos",
            "about": "Sobre",
            "support": "Suporte",
            "search_label": "Pesquisar softwares (Ctrl+K)",
            "search_input_placeholder": "Pesquisar softwares, recursos, ferramentas...",
            "search_all": "Todos",
            "search_navigate": "Navegar",
            "search_select": "Abrir",
            "search_close": "Fechar",
            "search_featured": "Softwares em Destaque",
            "search_results": "Resultados Encontrados",
            "search_empty_title": "Nenhum software encontrado",
            "search_empty_hint": "Tente pesquisar por firewall, rollback, criptografia, ram, apk, nvda...",
            "lang_select": "Mudar Idioma",
            "privacy": "Privacidade",
            "terms": "Termos de Uso",
            "sitemap": "Mapa do Site",
            "rights": "Cromak Technology. Todos os direitos reservados.",
            // Categorias de Produtos
            "cat_business": "Empresarial & RH",
            "cat_privacy": "Privacidade & Dados",
            "cat_security": "Segurança & Rede",
            "cat_dev": "Desenvolvimento",
            "cat_utils": "Utilitários",
            "cat_accessibility": "Acessibilidade & IA",
            "cat_optimization": "Otimização"
        },
        "en": {
            "home": "Home",
            "products": "Products ▼",
            "features": "Features",
            "about": "About",
            "support": "Support",
            "search_label": "Search software (Ctrl+K)",
            "search_input_placeholder": "Search software, features, tools...",
            "search_all": "All",
            "search_navigate": "Navigate",
            "search_select": "Open",
            "search_close": "Close",
            "search_featured": "Featured Software",
            "search_results": "Found Results",
            "search_empty_title": "No software found",
            "search_empty_hint": "Try searching for firewall, rollback, encryption, ram, apk, nvda...",
            "lang_select": "Change Language",
            "privacy": "Privacy",
            "terms": "Terms of Use",
            "sitemap": "Site Map",
            "rights": "Cromak Technology. All rights reserved.",
            // Categorias de Produtos
            "cat_business": "Business & HR",
            "cat_privacy": "Privacy & Data",
            "cat_security": "Security & Network",
            "cat_dev": "Development",
            "cat_utils": "Utilities",
            "cat_accessibility": "Accessibility & AI",
            "cat_optimization": "Optimization"
        }
    };

    const t = dict[lang];

    // 2. Injetar Cabeçalho
    const headerPlaceholder = document.getElementById("cromak-header");
    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = `
        <header>
            <div class="container header-inner">
                <a href="index.html" class="logo"><img src="../images/cromaklogob.png" alt="Cromak Technology"></a>
                
                <div class="header-mobile-actions">
                    <button class="mobile-search-trigger" id="mobileSearchBtn" type="button" aria-label="${t.search_label}" title="${t.search_label}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </button>
                    <button class="menu-toggle" id="mobile-menu">☰</button>
                </div>
                
                <nav id="nav-menu">
                    <a href="index.html">${t.home}</a>
                    
                    <div class="dropdown">
                        <button class="dropbtn">${t.products}</button>
                        <div class="dropdown-content">
                            
                            <!-- Submenu: Empresarial & RH (Ordem Alfabética) -->
                            <div class="dropdown-submenu">
                                <a href="#" class="submenu-btn">${t.cat_business} <span>▸</span></a>
                                <div class="submenu-content submenu-wide">
                                    <a href="${resolverUrlPagina('acerto-viagem.html', isEnglish)}">Acerto de Viagem</a>
                                    <a href="${resolverUrlPagina('almoxarifado-cautela.html', isEnglish)}">Almoxarifado &amp; Cautela</a>
                                    <a href="${resolverUrlPagina('assistencia-tecnica.html', isEnglish)}">Assistência Técnica</a>
                                    <a href="${resolverUrlPagina('backup-vault.html', isEnglish)}">BackupVault</a>
                                    <a href="${resolverUrlPagina('certificados-cursos.html', isEnglish)}">Certificados &amp; Cursos</a>
                                    <a href="${resolverUrlPagina('cipa-brigada.html', isEnglish)}">CIPA &amp; Brigada</a>
                                    <a href="${resolverUrlPagina('clinica-prontuario.html', isEnglish)}">Clínica &amp; Prontuário</a>
                                    <a href="${resolverUrlPagina('cobranca-inadimplencia.html', isEnglish)}">Cobrança &amp; Inadimplência</a>
                                    <a href="${resolverUrlPagina('conciliador-ofx.html', isEnglish)}">Conciliador OFX &amp; Bancário</a>
                                    <a href="${resolverUrlPagina('condominio.html', isEnglish)}">Condomínio</a>
                                    <a href="${resolverUrlPagina('controle-frota.html', isEnglish)}">Controle de Frota &amp; Combustível</a>
                                    <a href="${resolverUrlPagina('diario-obra.html', isEnglish)}">Diário de Obra (RDO) &amp; Medição</a>
                                    <a href="${resolverUrlPagina('etiquetas-qr.html', isEnglish)}">Etiquetas &amp; QR Code</a>
                                    <a href="${resolverUrlPagina('ferias-rescisao.html', isEnglish)}">Férias &amp; Rescisão</a>
                                    <a href="${resolverUrlPagina('gestao-rural-safra.html', isEnglish)}">Gestão Rural &amp; Safra</a>
                                    <a href="${resolverUrlPagina('holerite-engine.html', isEnglish)}">Holerite Engine</a>
                                    <a href="${resolverUrlPagina('honorarios-prazos.html', isEnglish)}">Honorários &amp; Prazos</a>
                                    <a href="${resolverUrlPagina('hospedagens.html', isEnglish)}">Hospedagens</a>
                                    <a href="${resolverUrlPagina('imobiliaria-aluguel.html', isEnglish)}">Imobiliária &amp; Aluguel</a>
                                    <a href="${resolverUrlPagina('manutencao-pmoc.html', isEnglish)}">Manutenção &amp; PMOC</a>
                                    <a href="${resolverUrlPagina('oficina-mecanica.html', isEnglish)}">Oficina Mecânica &amp; Auto Center</a>
                                    <a href="${resolverUrlPagina('orcamentos-os.html', isEnglish)}">Orçamentos &amp; OS</a>
                                    <a href="${resolverUrlPagina('pet-shop-vet.html', isEnglish)}">Pet Shop &amp; Clínica Vet</a>
                                    <a href="${resolverUrlPagina('ponto-escala-engine.html', isEnglish)}">Ponto &amp; Escala Engine</a>
                                    <a href="${resolverUrlPagina('portaria-visitantes.html', isEnglish)}">Portaria, Visitantes &amp; Chaves</a>
                                    <a href="${resolverUrlPagina('recibos-pedidos.html', isEnglish)}">Recibos &amp; Pedidos</a>
                                    <a href="${resolverUrlPagina('sst-epi-control.html', isEnglish)}">SST &amp; EPI Control</a>
                                </div>
                            </div>

                            <!-- Submenu: Privacidade & Dados (Ordem Alfabética) -->
                            <div class="dropdown-submenu">
                                <a href="#" class="submenu-btn">${t.cat_privacy} <span>▸</span></a>
                                <div class="submenu-content">
                                    <a href="${resolverUrlPagina('lgpd-pdf-redactor.html', isEnglish)}">LGPD PDF Redactor</a>
                                    <a href="${resolverUrlPagina('metadata_remover.html', isEnglish)}">Metadata Remover</a>
                                    <a href="${resolverUrlPagina('password_guard.html', isEnglish)}">Password Guard</a>
                                    <a href="${resolverUrlPagina('smart-crypt.html', isEnglish)}">Smart Crypt</a>
                                </div>
                            </div>

                            <!-- Submenu: Segurança & Rede (Ordem Alfabética) -->
                            <div class="dropdown-submenu">
                                <a href="#" class="submenu-btn">${t.cat_security} <span>▸</span></a>
                                <div class="submenu-content">
                                    <a href="${resolverUrlPagina('connection-blackout.html', isEnglish)}">Connection Blackout</a>
                                    <a href="${resolverUrlPagina('forensics.html', isEnglish)}">Forensics Security</a>
                                    <a href="${resolverUrlPagina('install-protector.html', isEnglish)}">Install Protector</a>
                                    <a href="${resolverUrlPagina('instant-rollback.html', isEnglish)}">Instant Rollback</a>
                                    <a href="${resolverUrlPagina('network-fix.html', isEnglish)}">Network Fix</a>
                                    <a href="${resolverUrlPagina('silent-observer.html', isEnglish)}">Silent Observer</a>
                                    <a href="${resolverUrlPagina('syslock.html', isEnglish)}">SysLock</a>
                                    <a href="${resolverUrlPagina('update-guardian.html', isEnglish)}">Update Guardian</a>
                                </div>
                            </div>
                            
                            <!-- Submenu: Desenvolvimento (Ordem Alfabética) -->
                            <div class="dropdown-submenu">
                                <a href="#" class="submenu-btn">${t.cat_dev} <span>▸</span></a>
                                <div class="submenu-content">
                                    <a href="${resolverUrlPagina('install_compiler.html', isEnglish)}">Install Compiler</a>
                                    <a href="${resolverUrlPagina('web_to_apk_compiler.html', isEnglish)}">Web To Apk Compiler</a>
                                </div>
                            </div>
                            
                            <!-- Submenu: Acessibilidade & IA -->
                            <div class="dropdown-submenu">
                                <a href="#" class="submenu-btn">${t.cat_accessibility} <span>▸</span></a>
                                <div class="submenu-content">
                                    <a href="${resolverUrlPagina('bridge-vox.html', isEnglish)}">Bridge Vox</a>
                                </div>
                            </div>

                            <!-- Submenu: Otimização (Ordem Alfabética) -->
                            <div class="dropdown-submenu">
                                <a href="#" class="submenu-btn">${t.cat_optimization} <span>▸</span></a>
                                <div class="submenu-content">
                                    <a href="${resolverUrlPagina('cromak-zip.html', isEnglish)}">Cromak ZIP</a>
                                    <a href="${resolverUrlPagina('deepclean_suite.html', isEnglish)}">DeepClean Suite</a>
                                </div>
                            </div>

                            <!-- Submenu: Utilitários (Ordem Alfabética) -->
                            <div class="dropdown-submenu">
                                <a href="#" class="submenu-btn">${t.cat_utils} <span>▸</span></a>
                                <div class="submenu-content">
                                    <a href="${resolverUrlPagina('clock.html', isEnglish)}">Clock &amp; Alarm</a>
                                    <a href="${resolverUrlPagina('dock.html', isEnglish)}">Dock</a>
                                    <a href="${resolverUrlPagina('file-finder.html', isEnglish)}">File Finder</a>
                                    <a href="${resolverUrlPagina('new-tab-service.html', isEnglish)}">NewTab</a>
                                    <a href="${resolverUrlPagina('photoviewer.html', isEnglish)}">Photo Viewer</a>
                                    <a href="${resolverUrlPagina('png_to_ico_converter.html', isEnglish)}">PNG To ICO Converter</a>
                                    <a href="${resolverUrlPagina('screen-recorder.html', isEnglish)}">Screen Recorder</a>
                                    <a href="${resolverUrlPagina('converter.html', isEnglish)}">Universal Converter</a>
                                </div>
                            </div>

                        </div>
                    </div>

                    <a href="index.html#arsenal">${t.features}</a>
                    <a href="sobre.html">${t.about}</a>
                    <a href="suporte.html">${t.support}</a>
                    
                    <!-- Bloco de Ações e Ferramentas (Divisor + Lupa Neon + Globo) -->
                    <div class="nav-actions-group">
                        <div class="nav-divider" aria-hidden="true"></div>
                        
                        <!-- Botão Minimalista com SVG de Lupa (Efeito Neon) -->
                        <button class="header-search-btn" id="openSearchBtn" type="button" aria-label="${t.search_label}" title="${t.search_label}">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </button>

                        <!-- Seletor Moderno de Idioma com SVG de Globo -->
                        <div class="dropdown lang-dropdown">
                            <button class="dropbtn lang-dropbtn" aria-label="${t.lang_select}" title="${t.lang_select}">
                                <svg class="globe-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="2" y1="12" x2="22" y2="12"></line>
                                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                                </svg>
                                <span class="lang-code-text">${lang.toUpperCase()}</span>
                                <span class="lang-arrow">▾</span>
                            </button>
                            <div class="dropdown-content lang-dropdown-content">
                                <a href="#" onclick="mudarIdioma('pt', event)" class="lang-opt ${lang === 'pt' ? 'active-lang' : ''}">
                                    <svg class="lang-check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    Português
                                </a>
                                <a href="#" onclick="mudarIdioma('en', event)" class="lang-opt ${lang === 'en' ? 'active-lang' : ''}">
                                    <svg class="lang-check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    English
                                </a>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
        `;
    }

    // 3. Injetar Rodapé
    const footerPlaceholder = document.getElementById("cromak-footer");
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = `
        <footer>
            <div class="container">
                <div class="footer-links">
                    <a href="privacidade.html">${t.privacy}</a>
                    <a href="termos.html">${t.terms}</a>
                    <a href="../sitemap.html">${t.sitemap}</a>
                </div>
                <p>&copy; <span id="ano-atual"></span> ${t.rights}</p>
            </div>
        </footer>
        <!-- BOTÃO VOLTAR AO TOPO -->
        <button id="backToTopBtn" title="Voltar ao topo">↑</button>
        
        <!-- MODAL DO LIGHTBOX GLOBAL -->
        <div id="lightboxModal" class="lightbox-modal">
            <span class="lightbox-close" id="closeLightbox">&times;</span>
            <img class="lightbox-content" id="lightboxImg">
            <div class="lightbox-caption" id="lightboxCaption"></div>
        </div>
        `;
        const anoEl = document.getElementById("ano-atual");
        if (anoEl) anoEl.textContent = new Date().getFullYear();
    }

    // 4. Injetar Modal de Pesquisa Global no DOM
    const searchModalHTML = `
    <div id="cromakSearchModal" class="cromak-search-modal" aria-hidden="true" role="dialog" aria-modal="true">
        <div class="cromak-search-backdrop" id="searchBackdrop"></div>
        <div class="cromak-search-card">
            <div class="cromak-search-header">
                <svg class="search-lens-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input type="text" id="cromakSearchInput" class="cromak-search-input" placeholder="${t.search_input_placeholder}" autocomplete="off" spellcheck="false">
                <button type="button" class="cromak-search-clear-btn" id="searchClearBtn" aria-label="Limpar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                <button type="button" class="cromak-search-close-btn" id="searchCloseBtn" title="${t.search_close} (ESC)">
                    <kbd>ESC</kbd>
                </button>
            </div>
            
            <div class="cromak-search-categories" id="searchCategories">
                <button class="cromak-search-pill active" data-category="all">${t.search_all}</button>
                <button class="cromak-search-pill" data-category="business">${t.cat_business}</button>
                <button class="cromak-search-pill" data-category="privacy">${t.cat_privacy}</button>
                <button class="cromak-search-pill" data-category="security">${t.cat_security}</button>
                <button class="cromak-search-pill" data-category="optimization">${t.cat_optimization}</button>
                <button class="cromak-search-pill" data-category="accessibility">${t.cat_accessibility}</button>
                <button class="cromak-search-pill" data-category="dev">${t.cat_dev}</button>
                <button class="cromak-search-pill" data-category="utils">${t.cat_utils}</button>
            </div>

            <div class="cromak-search-body" id="searchResultsBody">
                <!-- Renderizado dinamicamente via JS -->
            </div>

            <div class="cromak-search-footer">
                <div class="cromak-search-footer-hints">
                    <span><kbd>↑</kbd><kbd>↓</kbd> ${t.search_navigate}</span>
                    <span><kbd>↵</kbd> ${t.search_select}</span>
                    <span><kbd>ESC</kbd> ${t.search_close}</span>
                </div>
                <div class="cromak-search-footer-count" id="searchResultsCount">0 softwares</div>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML("beforeend", searchModalHTML);

    // 5. Catálogo Global de Softwares Cromak
    const softwareCatalog = [
        {
            file: "instant-rollback.html",
            category: "security",
            categoryName: t.cat_security,
            badgeClass: "cromak-badge-security",
            badge: "Auto-Heal / VSS",
            name: "Cromak Instant Rollback",
            desc: lang === "pt"
                ? "Recuperação instantânea contra desastres e auto-heal em segundos para PDV, ERP e Windows com Golden Image SHA-256."
                : "Instant disaster recovery and sub-second auto-heal for POS, ERP, and Windows with SHA-256 Golden Image.",
            keywords: "instant rollback auto heal restauracao recuperacao desastre pdv caixa erp vss golden image backup offline"
        },
        {
            file: "silent-observer.html",
            category: "security",
            categoryName: t.cat_security,
            badgeClass: "cromak-badge-security",
            badge: "FIM Forense",
            name: "Cromak Silent Observer",
            desc: lang === "pt"
                ? "File Integrity Monitoring (FIM em tempo real) com 0% CPU, árvores de Merkle e assinaturas digitais Ed25519."
                : "Real-time File Integrity Monitoring (FIM) with 0% CPU overhead, Merkle trees, and Ed25519 digital signatures.",
            keywords: "silent observer fim integridade arquivos forense antifraude merkle tree ed25519 auditoria kernel"
        },
        {
            file: "smart-crypt.html",
            category: "privacy",
            categoryName: t.cat_privacy,
            badgeClass: "cromak-badge-privacy",
            badge: "AES-256-GCM",
            name: "Cromak Smart Crypt",
            desc: lang === "pt"
                ? "Blindagem criptográfica militar AES-256-GCM AEAD e Argon2id para documentos fiscais, bancos e conformidade LGPD."
                : "Military-grade encryption with AES-256-GCM AEAD and Argon2id for enterprise files, databases, and GDPR compliance.",
            keywords: "smart crypt criptografia aes 256 gcm argon2id cofre virtual pastas seguras lgpd gdpr sigilo"
        },
        {
            file: "update-guardian.html",
            category: "security",
            categoryName: t.cat_security,
            badgeClass: "cromak-badge-security",
            badge: "Update Freeze",
            name: "Cromak Update Guardian",
            desc: lang === "pt"
                ? "Governança corporativa de updates do Windows, congelamento de componentes e auditoria de certificados X.509."
                : "Enterprise Windows update governance, component freezing, dry-run simulations, and X.509 cert audits.",
            keywords: "update guardian windows update freeze congelamento simulacao dry run x509 certificados estabilidade"
        },
        {
            file: "connection-blackout.html",
            category: "security",
            categoryName: t.cat_security,
            badgeClass: "cromak-badge-security",
            badge: "Firewall / Kill Switch",
            name: "Cromak Connection Blackout",
            desc: lang === "pt"
                ? "Firewall avançado com Total Lockdown em 50ms, gravador de tráfego .CSV, radar Netstat e filtro web."
                : "Advanced firewall matrix with sub-50ms Total Lockdown, live .CSV traffic recorder, Netstat radar, and web filter.",
            keywords: "connection blackout firewall rede kill switch radar netstat filtro web bloqueio sockets vazamento"
        },
        {
            file: "deepclean_suite.html",
            category: "optimization",
            categoryName: t.cat_optimization,
            badgeClass: "cromak-badge-optimization",
            badge: "Kernel C++",
            name: "Cromak DeepClean Suite",
            desc: lang === "pt"
                ? "Otimizador de PC de nível Kernel, limpeza de registro x64, Game Booster, liberação de RAM e desfragmentação MFT/TRIM."
                : "Kernel-level PC optimizer, x64 registry cleaner, Game Booster, RAM recovery, and MFT/TRIM defragmentation.",
            keywords: "deepclean suite otimizador limpeza pc registro game booster ram ssd trim mft desfragmentador"
        },
        {
            file: "bridge-vox.html",
            category: "accessibility",
            categoryName: t.cat_accessibility,
            badgeClass: "cromak-badge-accessibility",
            badge: "IA Autônoma & NVDA",
            name: "Cromak Bridge Vox",
            desc: lang === "pt"
                ? "Agente autônomo de IA Desktop que unifica Groq, Gemini, OpenAI e Claude com controle por voz e acessibilidade NVDA."
                : "Autonomous desktop AI agent unifying Groq, Gemini, OpenAI, and Claude with voice control and NVDA accessibility.",
            keywords: "bridge vox ia inteligência artificial groq gemini openai claude narrador nvda acessibilidade voz"
        },
        {
            file: "install-protector.html",
            category: "security",
            categoryName: t.cat_security,
            badgeClass: "cromak-badge-security",
            badge: "Zero-Trust",
            name: "Cromak Install Protector",
            desc: lang === "pt"
                ? "Segurança Endpoint Zero-Trust com blindagem do Registro do Windows, bloqueio inteligente de instaladores e anti-adware."
                : "Zero-Trust Endpoint Security for Windows: intelligent installer blocking, registry shield, and anti-adware.",
            keywords: "install protector seguranca instalacao anti adware bloqueio instaladores registro zero trust"
        },
        {
            file: "metadata_remover.html",
            category: "privacy",
            categoryName: t.cat_privacy,
            badgeClass: "cromak-badge-privacy",
            badge: "Anti-Forense",
            name: "Cromak Metadata Remover",
            desc: lang === "pt"
                ? "Destruição atômica e higienização profunda de metadados Exif, IPTC, XMP em fotos, vídeos e documentos."
                : "Deep sanitization and atomic destruction of Exif, IPTC, and XMP metadata in images, videos, and documents.",
            keywords: "metadata remover metadados exif iptc xmp privacidade anonimato higienizacao fotos arquivos"
        },
        {
            file: "network-fix.html",
            category: "security",
            categoryName: t.cat_security,
            badgeClass: "cromak-badge-security",
            badge: "Reparo TCP/IP",
            name: "Cromak Network Fix",
            desc: lang === "pt"
                ? "Diagnóstico, reparo e restauração de pilha de rede TCP/IP, flush de DNS e resets de sockets em segundos."
                : "Diagnose, repair, and restore TCP/IP network stacks, flush DNS, and reset sockets in seconds.",
            keywords: "network fix reparo rede tcp ip dns flush sockets conexao internet reparador ping"
        },
        {
            file: "password_guard.html",
            category: "privacy",
            categoryName: t.cat_privacy,
            badgeClass: "cromak-badge-privacy",
            badge: "Cofre Offline",
            name: "Cromak Password Guard",
            desc: lang === "pt"
                ? "Cofre local de credenciais e senhas criptografadas com derivação PBKDF2 e operação 100% desconectada."
                : "Offline credentials and password vault with PBKDF2 encryption and strict zero-cloud architecture.",
            keywords: "password guard senhas cofre credenciais pbkdf2 criptografia offline segredo"
        },
        {
            file: "syslock.html",
            category: "security",
            categoryName: t.cat_security,
            badgeClass: "cromak-badge-security",
            badge: "Lockdown OS",
            name: "Cromak SysLock",
            desc: lang === "pt"
                ? "Bloqueio e gestão de restrições do sistema operacional, controle de portas USB e travas de integridade."
                : "Complete OS control and restriction management, USB port locks, and system integrity enforcement.",
            keywords: "syslock trava bloqueio sistema portas usb permissoes integridade windows restricoes"
        },
        {
            file: "forensics.html",
            category: "security",
            categoryName: t.cat_security,
            badgeClass: "cromak-badge-security",
            badge: lang === "pt" ? "Perícia & OSINT" : "Forensics & OSINT",
            name: "Cromak Forensics Security",
            desc: lang === "pt"
                ? "Suíte completa com 20 motores modulares: perícia do Windows, criptografia CFE (.cfe) com Pepper, esteganografia LSB e sanitização militar."
                : "Complete digital forensics suite with 20 modular engines: Windows artifacts, CFE (.cfe) encryption with Pepper, LSB steganography, and military disk wipe.",
            keywords: "forensics pericia seguranca cfe pepper esteganografia prefetch shimcache osint wipe shredder investigacao custody artifacts triage"
        },
        {
            file: "cromak-zip.html",
            category: "optimization",
            categoryName: t.cat_optimization,
            badgeClass: "cromak-badge-optimization",
            badge: "CMKZ + Zstd",
            name: "Cromak ZIP",
            desc: lang === "pt"
                ? "Compactador nativo em Rust (cmkz.dll), 18 formatos, miniaturas em RAM, AES-256-GCM e gerador CromakSFX (.exe)."
                : "Native Rust archiver (cmkz.dll), 18 formats, in-RAM image thumbnails, AES-256-GCM encryption, and CromakSFX (.exe) builder.",
            keywords: "cromak zip cmkz rar 7z zstd compactador extrator sfx aes256 miniaturas"
        },
        {
            file: "install_compiler.html",
            category: "dev",
            categoryName: t.cat_dev,
            badgeClass: "cromak-badge-dev",
            badge: "Compilador",
            name: "Cromak Install Compiler",
            desc: lang === "pt"
                ? "Compilador profissional de instaladores executáveis .exe nativos para distribuição segura de softwares."
                : "Professional Windows executable installer builder for reliable and fast software deployment.",
            keywords: "install compiler compilador instalador setup exe criador instaladores dev software"
        },
        {
            file: "web_to_apk_compiler.html",
            category: "dev",
            categoryName: t.cat_dev,
            badgeClass: "cromak-badge-dev",
            badge: "Android APK",
            name: "Cromak Web To Apk Compiler",
            desc: lang === "pt"
                ? "Conversor de aplicações web, HTML5 e PWAs em pacotes APK nativos Android de alta performance."
                : "Convert web apps, HTML5 games, and PWAs into high-performance native Android APK packages.",
            keywords: "web to apk compiler conversor html5 pwa android apk desenvolvedor app mobile"
        },
        {
            file: "converter.html",
            category: "utils",
            categoryName: t.cat_utils,
            badgeClass: "cromak-badge-utils",
            badge: "Conversor Pro",
            name: "Cromak Universal Converter",
            desc: lang === "pt"
                ? "Suíte offline de conversão universal (vídeo, áudio, imagem, PDF, dados) com FFmpeg, Editor de Mídia, Gravador de Tela e Downloader."
                : "Offline all-in-one conversion suite (video, audio, image, PDF, data) with FFmpeg, Media Editor, Screen Recorder, and Downloader.",
            keywords: "universal converter conversor mp4 mp3 webp pdf docx xlsx ffmpeg gravador editor downloader"
        },
        {
            file: "screen-recorder.html",
            category: "utils",
            categoryName: t.cat_utils,
            badgeClass: "cromak-badge-utils",
            badge: lang === "pt" ? "Gratuito / Pro" : "Free / Pro",
            name: "Cromak Screen Recorder",
            desc: lang === "pt"
                ? "Gravador de tela e capturas profissional até 60 FPS, aceleração por GPU, áudio simultâneo e 11 idiomas. 100% gratuito para uso pessoal e comercial."
                : "Professional screen recorder & snipping tool up to 60 FPS, GPU hardware encoding, dual audio, and 11 languages. 100% free for personal & commercial use.",
            keywords: "screen recorder gravador de tela capturar tela print 60fps nvenc ffmpeg gratis comercial"
        },
        {
            file: "file-finder.html",
            category: "utils",
            categoryName: t.cat_utils,
            badgeClass: "cromak-badge-utils",
            badge: lang === "pt" ? "8 Abas / PDF & Hash" : "8 Tabs / PDF & Hash",
            name: "Cromak File Finder",
            desc: lang === "pt"
                ? "Buscador desktop multi-abas com indexação instantânea, pesquisa em PDF/Word/Excel, caçador de duplicados SHA-256, análise de espaço e lote com Undo."
                : "Multi-tab desktop file search with instant indexing, PDF/Word/Excel content grep, 3-stage SHA-256 duplicate hunter, space analyzer, and batch renamer.",
            keywords: "file finder buscador localizar arquivos pdf docx xlsx duplicados sha256 renomear lote espaco disco regex"
        },
        {
            file: "lgpd-pdf-redactor.html",
            category: "privacy",
            categoryName: t.cat_privacy,
            badgeClass: "cromak-badge-privacy",
            badge: lang === "pt" ? "Gratuito / Privacidade LGPD" : "Free / LGPD Privacy",
            name: "Cromak LGPD PDF Redactor",
            desc: lang === "pt"
                ? "100% gratuito. Tarjamento irreversível de CPF, CNPJ, RG e termos em PDFs com limpeza forense de metadados e auditoria SHA-256."
                : "100% freeware. Irreversible PDF redaction of sensitive personal data, forensic metadata cleanup, and SHA-256 audit log.",
            keywords: "lgpd pdf redactor tarjar anonimizar gratis cpf cnpj rg metadados xmp sha256"
        },
        {
            file: "acerto-viagem.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Viagens / Frete / Comissões" : "Trip & Freight Settlement",
            name: "Cromak Acerto de Viagem",
            desc: lang === "pt" ? "Acertos de viagem, fretes, comissões de motoristas, adiantamentos, despesas e consumo médio km/L com PDF A4." : "Trip settlements, freight, driver commissions, expenses & km/L fuel reports.",
            keywords: "acerto de viagem frete comissao motorista diesel pedagio adiantamento km l pdf"
        },
        {
            file: "almoxarifado-cautela.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Ferramentaria / Cautela / Estoque" : "Tool Crib / Inventory",
            name: "Cromak Almoxarifado & Cautela",
            desc: lang === "pt" ? "Controle de ferramentaria, Termo de Cautela PDF, calibração, devoluções e saldo de estoque com auditoria." : "Tool crib control, custody receipts PDF, calibration tracking & stock audit.",
            keywords: "almoxarifado cautela ferramentaria termo devolucao calibracao estoque patrimonio"
        },
        {
            file: "ferias-rescisao.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "RH / Férias / Rescisão TRCT" : "HR / Vacation & Termination",
            name: "Cromak Férias & Rescisão",
            desc: lang === "pt" ? "Cálculo de Férias CLT, Rescisão TRCT, vigia NR-5, avos proporcionais, 1/3 constitucional e auditoria WORM." : "Brazilian labor vacation & TRCT termination calculation with WORM audit.",
            keywords: "ferias rescisao trct clt aviso previo multa fgts nr5 rh calculo trabalhista"
        },
        {
            file: "hospedagens.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Hotel / Pousada / FNRH" : "PMS / Hotel & Inn",
            name: "Cromak Hospedagens",
            desc: lang === "pt" ? "PMS para pousada, hotel e chalés com mapa de quartos, reservas, tarifas, FNRH PDF e fechamento de caixa." : "Hotel & inn PMS with room map, reservations, rates, FNRH PDF & cash register.",
            keywords: "hospedagens hotel pousada chale pms reserva mapa quartos fnrh diaria check in"
        },
        {
            file: "oficina-mecanica.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Oficina / OS Veicular" : "Auto Repair / Work Orders",
            name: "Cromak Oficina Mecânica & Auto Center",
            desc: lang === "pt" ? "Ordens de Serviço veiculares por placa, revisões por KM, peças e mão de obra, vínculo Commerce 360 e PDF A4 com garantia." : "Vehicle repair orders by license plate, mileage tracking & PDF A4.",
            keywords: "oficina mecanica auto center placa os veicular revisao km pecas garantia pdf"
        },
        {
            file: "assistencia-tecnica.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Assistência / IMEI / Garantia" : "Repair Shop / IMEI",
            name: "Cromak Assistência Técnica",
            desc: lang === "pt" ? "OS para celulares, PCs e eletrônicos com IMEI/Serial, checklist de entrada, laudo técnico, garantia 90 dias e PDF A4." : "Smartphone & PC repair shop OS with IMEI, checklist, warranty & PDF A4.",
            keywords: "assistencia tecnica celular notebook pc imei serial checklist laudo garantia pdf"
        },
        {
            file: "pet-shop-vet.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Pet Shop / Banho & Vet" : "Pet Shop & Vet",
            name: "Cromak Pet Shop & Clínica Vet",
            desc: lang === "pt" ? "Agenda de banho e tosa, cadastro de pets e alergias, carteira de vacinas com reforços, vínculo Commerce 360 e Ficha PDF A4." : "Pet grooming schedule, vaccines, pet records & PDF A4 receipts.",
            keywords: "pet shop banho tosa clinica veterinaria vacinas tutor pet ficha pdf"
        },
        {
            file: "certificados-cursos.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Educação / Diplomas A4" : "Courses & Certificates",
            name: "Cromak Certificados & Cursos",
            desc: lang === "pt" ? "Certificados A4 Frente/Verso com conteúdo programático, hash SHA-256, gestão de turmas, lista de presença, declaração e PIX." : "A4 duplex certificates, courses, attendance lists & offline PIX.",
            keywords: "certificados cursos treinamentos diploma nr10 nr35 turma matricula lista presenca pix"
        },
        {
            file: "clinica-prontuario.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Clínica / Prontuário CID-10" : "Clinic & EHR",
            name: "Cromak Clínica & Prontuário",
            desc: lang === "pt" ? "Agenda médica, prontuário CID-10, Receituário CRM A4, Atestado A4, Cupom 80mm, PIX e WhatsApp 100% offline." : "Medical clinic agenda, EHR, prescriptions, certificates & PIX offline.",
            keywords: "clinica medica prontuario cid10 receituario crm atestado medico consulta agenda pix whatsapp"
        },
        {
            file: "cobranca-inadimplencia.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Financeiro / Régua & Acordos" : "Collections & Debt Recovery",
            name: "Cromak Cobrança & Inadimplência",
            desc: lang === "pt" ? "Régua de cobrança, multa/juros automáticos, Termo de Acordo A4, Carta Extrajudicial, Recibo de Quitação e PIX." : "Debt recovery, automatic late fees, A4 settlement terms & offline PIX.",
            keywords: "cobranca inadimplencia devedores juros multa acordo confissao divida carta extrajudicial pix"
        },
        {
            file: "conciliador-ofx.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Bancário / Extrato OFX" : "Bank Reconciliation OFX",
            name: "Cromak Conciliador OFX & Bancário",
            desc: lang === "pt" ? "Importação OFX/QFX/CSV, deduplicação FITID, conciliação automática por valor e data, e Relatório A4 com SHA-256." : "OFX/QFX/CSV import, FITID deduplication, auto-reconciliation & A4 PDF reports.",
            keywords: "conciliador ofx qfx csv extrato bancario banco conciliacao financeira fitid"
        },
        {
            file: "condominio.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Condomínio / Rateio / Portaria" : "Condo / HOA",
            name: "Cromak Condomínio",
            desc: lang === "pt" ? "Rateio por fração ideal, multa 2% + juros 1%, bloqueio de reservas, encomendas, atas e Balancete PDF A4." : "HOA fee split, reservations, packages, minutes & financial report PDF A4.",
            keywords: "condominio sindico rateio fracao ideal inadimplencia multa juros reservas encomendas atas balancete pdf"
        },
        {
            file: "cipa-brigada.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "SESMT / NR-5 & NR-23" : "Safety / CIPA & Fire Brigade",
            name: "Cromak CIPA & Brigada",
            desc: lang === "pt" ? "Dimensionamento NR-5/NR-23, extintores INMETRO com QR 80mm, atas CIPA A4, gráficos Donut + Barras e 5 cores de tema." : "NR-5/NR-23 sizing, extinguishers with QR labels, A4 minutes & 5 theme colors.",
            keywords: "cipa brigada incendio nr5 nr23 extintores hidrantes sesmt ata sipat qr code"
        },
        {
            file: "gestao-rural-safra.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Agronegócio / Safra & Campo" : "Agribusiness & Harvest",
            name: "Cromak Gestão Rural & Safra",
            desc: lang === "pt" ? "Talhões em hectares, insumos, Caderno de Campo A4, Romaneio de Colheita com QR Code PIX e controle de horímetro." : "Farm plots, inputs, field log A4, harvest receipts with PIX QR & machinery.",
            keywords: "gestao rural safra agro fazenda talhoes insumos colheita romaneio caderno de campo maquinario"
        },
        {
            file: "honorarios-prazos.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Advocacia / CNJ & OAB" : "Legal Fees & Deadlines",
            name: "Cromak Honorários & Prazos",
            desc: lang === "pt" ? "Processos CNJ, prazos fatais OAB, pauta em PDF A4 e Nota de Honorários com QR Code PIX 100% offline." : "Case tracking, legal deadlines, A4 fee notes & offline PIX QR Code.",
            keywords: "honorarios prazos oab advocacia processos cnj escritorio juridico pauta nota pix"
        },
        {
            file: "etiquetas-qr.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Etiquetas A4 / QR / Barras" : "Labels & QR Code",
            name: "Cromak Etiquetas & QR Code",
            desc: lang === "pt" ? "Folhas de etiquetas A4 3x6 e térmica 80mm com QR Code vetorial offline, código de barras, lote, preço e validade." : "A4 & thermal 80mm labels with offline vector QR Code, barcodes, batch & expiry.",
            keywords: "etiquetas qr code codigo de barras ean sku gondola patrimonio lote validade a4 termica"
        },
        {
            file: "manutencao-pmoc.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "HVAC / Lei 13.589/2018" : "HVAC & PMOC",
            name: "Cromak Manutenção & PMOC",
            desc: lang === "pt" ? "Plano PMOC (Lei 13.589/2018), parque de equipamentos HVAC, preventivas, Laudo Técnico A4 com ART/TRT e QR PIX." : "HVAC maintenance, PMOC compliance, technical A4 reports & offline PIX.",
            keywords: "manutencao pmoc hvac ar condicionado climatizacao lei 13589 art trt laudo preventivo"
        },
        {
            file: "imobiliaria-aluguel.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Imobiliária / Aluguel / Recibo" : "Real Estate / Rent",
            name: "Cromak Imobiliária & Aluguel",
            desc: lang === "pt" ? "Contratos com garantias, pro-rata, taxa adm e repasse líquido, vistoria com fotos e Recibo de Aluguel 2 Vias editável." : "Lease contracts, owner payouts, pro-rata, inspections & 2-copy rent receipt PDF.",
            keywords: "imobiliaria aluguel contrato garantia caucao pro rata repasse proprietario vistoria recibo 2 vias canhoto"
        },
        {
            file: "controle-frota.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Frota / Combustível / CNH" : "Fleet / Fuel",
            name: "Cromak Controle de Frota & Combustível",
            desc: lang === "pt" ? "Abastecimentos com detecção anti-fraude km/L, R$/km, manutenções, multas, CNH/CRLV, vínculo Commerce 360 e PDF A4." : "Fleet & fuel tracking, km/L anomaly detection, maintenance, driver licenses & Commerce 360.",
            keywords: "controle de frota combustivel abastecimento anti fraude km l manutencoes multas cnh crlv commerce 360 pdf"
        },
        {
            file: "diario-obra.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "RDO / Fotos / Medição EAP" : "Site Diary / Measurement",
            name: "Cromak Diário de Obra (RDO) & Medição",
            desc: lang === "pt" ? "Diário de Obra (RDO) com fotos no PDF A4, cópia rápida de efetivo, assinatura WORM, Boletins de Medição contra EAP e Commerce 360." : "Daily construction log (RDO) with photos in PDF A4, WORM signature & progress billing.",
            keywords: "diario de obra rdo medicao eap boletim construcao civil fotos pdf assinatura worm commerce 360"
        },
        {
            file: "orcamentos-os.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Orçamentos / OS / Bip" : "Quotes / Work Orders",
            name: "Cromak Orçamentos & OS",
            desc: lang === "pt" ? "Orçamentos técnicos, Ordens de Serviço, leitor Bip (EAN) integrado ao Commerce 360, margem bruta e PDF A4." : "Technical quotes, work orders, barcode scanner integrated with Commerce 360, margin & PDF A4.",
            keywords: "orcamentos os ordem de servico oficina assistencia tecnica bip codigo de barras commerce 360 pdf a4"
        },
        {
            file: "portaria-visitantes.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Portaria / Chaves / Pátio" : "Gatehouse / Keys / Fleet",
            name: "Cromak Portaria, Visitantes & Chaves",
            desc: lang === "pt" ? "Controle de visitantes e prestadores (ASO/NR), claviculário, veículos e lacres, ocorrências WORM, rendição de turno e LGPD." : "Visitor & contractor access (ASO/NR), key control, vehicles & seals, WORM logbook & shift handover.",
            keywords: "portaria visitantes prestadores aso nr chaves crachas veiculos docas lacres turno rendicao lgpd worm"
        },
        {
            file: "recibos-pedidos.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Recibos / Aluguel / Pedido" : "Receipts / Rent / Orders",
            name: "Cromak Recibos & Pedidos",
            desc: lang === "pt"
                ? "4 modelos clássicos em PDF A4 (Canhoto, Completo, Aluguel e Pedido), valor por extenso automático, busca inteligente 1.000+ clientes e trilha WORM."
                : "4 classic A4 PDF models (Stub, Commercial, Rent, Order), automatic BRL text, smart client search, and WORM audit trail.",
            keywords: "recibos pedidos canhoto aluguel cheque pix pdf a4 extenso clientes"
        },
        {
            file: "backup-vault.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "AES-256 / GFS / WORM" : "AES-256 / GFS / WORM",
            name: "Cromak BackupVault",
            desc: lang === "pt"
                ? "Backup corporativo 100% offline com cofres AES-256-GCM, deduplicação, retenção GFS, anti-ransomware, trilha WORM SHA-256 e prova automática de restore."
                : "100% offline corporate backup with AES-256-GCM vaults, deduplication, GFS retention, anti-ransomware, WORM audit trail, and restore proof.",
            keywords: "backupvault backup corporativo aes 256 gcm gfs ransomware restore rpo rto worm"
        },
        {
            file: "sst-epi-control.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "NR-6 / ASO / NF-e XML" : "PPE / OHS / NF-e",
            name: "Cromak SST & EPI Control",
            desc: lang === "pt"
                ? "Gestão completa de NR-6, CA, ASO/NR-7, importação NF-e XML, bip de crachá/EAN para 4.000+ colaboradores, assinatura em tela e Ficha EPI PDF A4."
                : "Full OHS & PPE management (NR-6/NR-7), NF-e XML import, badge/barcode scanner for 4,000+ workers, screen signature, and A4 PDF reports.",
            keywords: "sst epi control nr6 nr7 aso ca nfe xml ficha epi dossie fiscalizacao bip cracha"
        },
        {
            file: "ponto-escala-engine.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Ponto CLT / Escalas & Crachás" : "Time & Shift / Badges",
            name: "Cromak Ponto & Escala Engine",
            desc: lang === "pt"
                ? "Controle de ponto CLT offline com escalas 5x2/6x1/12x36, Quiosque USB, Control iD/AFD, folha PDF/Excel e 9 modelos de crachás com foto."
                : "Offline CLT time & shift engine with 5x2/6x1/12x36 schedules, USB kiosk, Control iD/AFD sync, PDF/Excel sheets, and 9 ID badge templates.",
            keywords: "ponto escala engine clt afd control id cracha folha ponto 5x2 6x1 12x36 banco horas commerce 360"
        },
        {
            file: "holerite-engine.html",
            category: "business",
            categoryName: t.cat_business,
            badgeClass: "cromak-badge-business",
            badge: lang === "pt" ? "Folha CLT / PDF & Excel" : "CLT Payroll / PDF & Excel",
            name: "Cromak Holerite Engine",
            desc: lang === "pt"
                ? "Sistema de folha de pagamento CLT com Dashboard, cálculo automático de INSS/IRRF, Holerites PDF Modelos 1 e 2, lote, Excel e SQLite offline."
                : "Complete Brazilian CLT payroll desktop engine with Dashboard, automatic INSS/IRRF calculations, PDF/Excel payslips, and local SQLite.",
            keywords: "holerite engine folha pagamento clt inss irrf fgts pdf excel sqlite commerce 360 recibo salario"
        },
        {
            file: "dock.html",
            category: "utils",
            categoryName: t.cat_utils,
            badgeClass: "cromak-badge-utils",
            badge: "Desktop",
            name: "Cromak Dock",
            desc: lang === "pt"
                ? "Barra de tarefas e lançador rápido minimalista, ultraleve e customizável para Windows."
                : "Lightweight, customizable, and minimalist taskbar launcher and dock for Windows.",
            keywords: "dock barra de tarefas lancador launcher desktop personalizacao atalhos organizacao"
        },
        {
            file: "clock.html",
            category: "utils",
            categoryName: t.cat_utils,
            badgeClass: "cromak-badge-utils",
            badge: "Relógio / Alarme",
            name: "Cromak Clock & Alarm",
            desc: lang === "pt"
                ? "Despertador digital de precisão milimétrica, relógio de mesa e timer para produtividade."
                : "High-precision digital desk clock, countdown timer, and alarm system for focus.",
            keywords: "clock alarme relogio despertador cronometro timer mesa produtividade"
        },
        {
            file: "new-tab-service.html",
            category: "utils",
            categoryName: t.cat_utils,
            badgeClass: "cromak-badge-utils",
            badge: "Navegação",
            name: "Cromak NewTab",
            desc: lang === "pt"
                ? "Página inicial inteligente, minimalista e privativa para navegadores com widgets offline."
                : "Smart, distraction-free, and private new tab start page for modern web browsers.",
            keywords: "new tab nova aba pagina inicial navegador widgets privacidade busca"
        },
        {
            file: "photoviewer.html",
            category: "utils",
            categoryName: t.cat_utils,
            badgeClass: "cromak-badge-utils",
            badge: "Visualizador",
            name: "Cromak Photo Viewer",
            desc: lang === "pt"
                ? "Visualizador de fotos clássico e ultrarrápido para Windows 10 e 11, sem anúncios nem telemetria."
                : "Ultra-fast classic image viewer for Windows 10 and 11 with zero telemetry.",
            keywords: "photo viewer visualizador imagens fotos fotos classico leve rapido galeria"
        },
        {
            file: "png_to_ico_converter.html",
            category: "utils",
            categoryName: t.cat_utils,
            badgeClass: "cromak-badge-utils",
            badge: "Ícones .ICO",
            name: "Cromak PNG To ICO Converter",
            desc: lang === "pt"
                ? "Conversor rápido de PNGs para contêineres de ícones .ICO com múltiplas resoluções (16px a 256px)."
                : "Convert PNG images into multi-resolution Windows .ICO files (16px to 256px) in seconds.",
            keywords: "png to ico converter icones ico conversor png favicon windows desenvolvimento"
        }
    ];

    // 6. Lógica Interativa do Modal de Pesquisa
    const searchModal = document.getElementById("cromakSearchModal");
    const searchInput = document.getElementById("cromakSearchInput");
    const searchClearBtn = document.getElementById("searchClearBtn");
    const searchCloseBtn = document.getElementById("searchCloseBtn");
    const searchBackdrop = document.getElementById("searchBackdrop");
    const searchResultsBody = document.getElementById("searchResultsBody");
    const searchResultsCount = document.getElementById("searchResultsCount");
    const searchCategoryPills = document.querySelectorAll(".cromak-search-pill");
    const openSearchBtn = document.getElementById("openSearchBtn");
    const mobileSearchBtn = document.getElementById("mobileSearchBtn");

    let currentCategory = "all";
    let selectedResultIndex = -1;
    let currentResultsList = [];

    function getCategorySvg(category) {
        switch(category) {
            case "security":
                return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`;
            case "optimization":
                return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`;
            case "accessibility":
                return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24"></path><path d="m14.83 9.17 4.24-4.24"></path><path d="m14.83 14.83 4.24 4.24"></path><path d="m9.17 14.83-4.24 4.24"></path><circle cx="12" cy="12" r="4"></circle></svg>`;
            case "dev":
                return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
            default:
                return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`;
        }
    }

    function highlightText(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")})`, "gi");
        return text.replace(regex, `<mark class="search-highlight">$1</mark>`);
    }

    function renderSearchResults(query = "", category = "all") {
        const cleanQuery = query.trim().toLowerCase();
        selectedResultIndex = -1;

        let filtered = softwareCatalog.filter(item => {
            const matchesCategory = (category === "all" || item.category === category);
            if (!matchesCategory) return false;
            if (!cleanQuery) return true;

            const nameMatch = item.name.toLowerCase().includes(cleanQuery);
            const descMatch = item.desc.toLowerCase().includes(cleanQuery);
            const keyMatch = item.keywords.toLowerCase().includes(cleanQuery);
            const catMatch = item.categoryName.toLowerCase().includes(cleanQuery);

            return nameMatch || descMatch || keyMatch || catMatch;
        });

        currentResultsList = filtered;
        if (searchResultsCount) {
            searchResultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "software" : "softwares"}`;
        }

        if (filtered.length === 0) {
            searchResultsBody.innerHTML = `
            <div class="cromak-search-empty">
                <svg class="cromak-search-empty-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    <line x1="8" y1="11" x2="14" y2="11"></line>
                </svg>
                <div class="cromak-search-empty-title">${t.search_empty_title}</div>
                <div class="cromak-search-empty-hint">${t.search_empty_hint}</div>
            </div>
            `;
            return;
        }

        const sectionTitle = cleanQuery ? t.search_results : t.search_featured;
        let html = `<div class="cromak-search-section-title">${sectionTitle} (${filtered.length})</div>`;

        filtered.forEach((item, index) => {
            const itemHref = resolverUrlPagina(item.file, isEnglish);
            html += `
            <a href="${itemHref}" class="cromak-search-item" data-index="${index}">
                <div class="cromak-search-item-icon">
                    ${getCategorySvg(item.category)}
                </div>
                <div class="cromak-search-item-content">
                    <div class="cromak-search-item-header">
                        <span class="cromak-search-item-title">${highlightText(item.name, cleanQuery)}</span>
                        <span class="cromak-search-badge ${item.badgeClass}">${item.badge}</span>
                    </div>
                    <div class="cromak-search-item-desc">${highlightText(item.desc, cleanQuery)}</div>
                </div>
                <svg class="cromak-search-item-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </a>
            `;
        });

        searchResultsBody.innerHTML = html;

        // Auto-selecionar primeiro item para permitir tecla ENTER direto
        updateSelection(0);
    }

    function updateSelection(newIndex) {
        const items = searchResultsBody.querySelectorAll(".cromak-search-item");
        if (items.length === 0) return;

        items.forEach(el => el.classList.remove("is-selected"));

        if (newIndex >= 0 && newIndex < items.length) {
            selectedResultIndex = newIndex;
            const target = items[selectedResultIndex];
            target.classList.add("is-selected");
            target.scrollIntoView({ block: "nearest", behavior: "smooth" });
        } else {
            selectedResultIndex = -1;
        }
    }

    function openSearchModal() {
        if (!searchModal) return;
        searchModal.classList.add("active");
        searchModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        renderSearchResults(searchInput.value, currentCategory);
        setTimeout(() => {
            searchInput.focus();
            searchInput.select();
        }, 60);
    }

    function closeSearchModal() {
        if (!searchModal) return;
        searchModal.classList.remove("active");
        searchModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    if (openSearchBtn) openSearchBtn.addEventListener("click", openSearchModal);
    if (mobileSearchBtn) mobileSearchBtn.addEventListener("click", openSearchModal);
    if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearchModal);
    if (searchBackdrop) searchBackdrop.addEventListener("click", closeSearchModal);

    if (searchInput) {
        searchInput.addEventListener("input", function() {
            const val = this.value;
            if (searchClearBtn) {
                searchClearBtn.style.display = val.length > 0 ? "flex" : "none";
            }
            renderSearchResults(val, currentCategory);
        });

        searchInput.addEventListener("keydown", function(e) {
            if (e.key === "ArrowDown") {
                e.preventDefault();
                updateSelection(selectedResultIndex + 1);
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                updateSelection(selectedResultIndex - 1);
            } else if (e.key === "Enter") {
                e.preventDefault();
                if (selectedResultIndex >= 0 && currentResultsList[selectedResultIndex]) {
                    window.location.href = resolverUrlPagina(currentResultsList[selectedResultIndex].file, isEnglish);
                }
            }
        });
    }

    if (searchClearBtn) {
        searchClearBtn.addEventListener("click", function() {
            searchInput.value = "";
            searchClearBtn.style.display = "none";
            searchInput.focus();
            renderSearchResults("", currentCategory);
        });
    }

    // Filtros de Categoria
    searchCategoryPills.forEach(pill => {
        pill.addEventListener("click", function() {
            searchCategoryPills.forEach(p => p.classList.remove("active"));
            this.classList.add("active");
            currentCategory = this.getAttribute("data-category");
            renderSearchResults(searchInput.value, currentCategory);
        });
    });

    // Atalhos Globais de Teclado (Ctrl+K, Cmd+K, / e ESC)
    document.addEventListener("keydown", function(e) {
        const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
        const isCtrlK = (isMac ? e.metaKey : e.ctrlKey) && (e.key === "k" || e.key === "K");
        
        if (isCtrlK) {
            e.preventDefault();
            if (searchModal.classList.contains("active")) {
                closeSearchModal();
            } else {
                openSearchModal();
            }
            return;
        }

        if (e.key === "/" && !searchModal.classList.contains("active")) {
            const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : "";
            if (tag !== "input" && tag !== "textarea") {
                e.preventDefault();
                openSearchModal();
                return;
            }
        }

        if (e.key === "Escape" && searchModal.classList.contains("active")) {
            e.preventDefault();
            closeSearchModal();
        }
    });

    // 7. Ativar o item de menu correto baseado na URL
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll("#nav-menu a");
    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "var(--accent)";
        }
    });

    // 8. Lógica do Menu Mobile
    const mobileMenu = document.getElementById("mobile-menu");
    const navMenu = document.getElementById("nav-menu");
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            mobileMenu.innerHTML = navMenu.classList.contains("active") ? "✕" : "☰";
        });
    }

    // 9. Contador Global do Ecossistema Cromak
    if (!window.location.pathname.includes("sobre.html")) {
        const hitBeacon = new Image();
        hitBeacon.src = "https://hits.sh/cromaktechnology.github.io.svg";
    }
});

function mudarIdioma(lang, event) {
    if (event) event.preventDefault();
    var paginaAtual = window.location.pathname.split("/").pop() || "index.html";

    if (lang === "en" && PAGINAS_SOMENTE_PT.indexOf(paginaAtual) !== -1) {
        exibirAvisoIdiomaExclusivoPT(paginaAtual);
        return;
    }

    localStorage.setItem("idioma_preferido", lang);
    window.location.href = "../" + lang + "/" + paginaAtual;
}

function exibirAvisoIdiomaExclusivoPT(paginaAtual) {
    var existente = document.getElementById("cromak-lang-notice-modal");
    if (existente) {
        existente.remove();
    }

    var texto = 'Esta página da <strong style="color:#fff;">Cromak Technology</strong> está disponível atualmente apenas em Português (PT-BR).';
    if (paginaAtual === "holerite-engine.html") {
        texto = 'O <strong style="color:#fff;">Cromak Holerite Engine</strong> segue exclusivamente as regras trabalhistas do Brasil (<strong style="color:#fb7185;">CLT, INSS, IRRF e FGTS</strong>), por isso não está disponível na versão em inglês.';
    } else if (paginaAtual === "ponto-escala-engine.html") {
        texto = 'O <strong style="color:#fff;">Cromak Ponto &amp; Escala Engine</strong> segue exclusivamente as regras trabalhistas do Brasil (<strong style="color:#fb7185;">CLT e Portaria 671 MTE</strong>), por isso esta página está disponível apenas em Português.';
    } else if (paginaAtual === "lgpd-pdf-redactor.html") {
        texto = 'O <strong style="color:#fff;">Cromak LGPD PDF Redactor</strong> foi projetado especificamente para a legislação brasileira (<strong style="color:#fb7185;">LGPD — Lei nº 13.709/2018</strong>), por isso esta página está disponível apenas em Português.';
    } else if (paginaAtual === "sst-epi-control.html") {
        texto = 'O <strong style="color:#fff;">Cromak SST &amp; EPI Control</strong> segue exclusivamente as Normas Regulamentadoras do Brasil (<strong style="color:#a78bfa;">NR-1, NR-6, NR-7 e eSocial</strong>), por isso esta página está disponível apenas em Português.';
    } else if (paginaAtual === "backup-vault.html") {
        texto = 'A página web do <strong style="color:#fff;">Cromak BackupVault</strong> está disponível atualmente em Português (o aplicativo já possui alternância PT/EN integrada).';
    } else if (paginaAtual === "recibos-pedidos.html") {
        texto = 'A página web do <strong style="color:#fff;">Cromak Recibos &amp; Pedidos</strong> está disponível atualmente em Português (o aplicativo já possui alternância PT/EN integrada).';
    } else if (paginaAtual === "orcamentos-os.html") {
        texto = 'A página web do <strong style="color:#fff;">Cromak Orçamentos &amp; OS</strong> está disponível atualmente em Português.';
    } else if (paginaAtual === "portaria-visitantes.html") {
        texto = 'A página web do <strong style="color:#fff;">Cromak Portaria, Visitantes &amp; Chaves</strong> está disponível atualmente em Português.';
    } else if (paginaAtual === "controle-frota.html") {
        texto = 'A página web do <strong style="color:#fff;">Cromak Controle de Frota &amp; Combustível</strong> está disponível atualmente em Português.';
    } else if (paginaAtual === "diario-obra.html") {
        texto = 'A página web do <strong style="color:#fff;">Cromak Diário de Obra (RDO) &amp; Medição</strong> está disponível atualmente em Português.';
    } else if (paginaAtual === "condominio.html") {
        texto = 'A página web do <strong style="color:#fff;">Cromak Condomínio</strong> está disponível atualmente em Português.';
    } else if (paginaAtual === "imobiliaria-aluguel.html") {
        texto = 'A página web do <strong style="color:#fff;">Cromak Imobiliária &amp; Aluguel</strong> está disponível atualmente em Português.';
    }

    var overlay = document.createElement("div");
    overlay.id = "cromak-lang-notice-modal";
    overlay.style.cssText = "position:fixed;inset:0;background:rgba(5,8,15,0.78);backdrop-filter:blur(6px);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;";

    overlay.innerHTML = `
        <div style="background:#0f141f;border:1px solid rgba(244,63,94,0.45);border-radius:14px;max-width:440px;width:100%;padding:26px 24px;box-shadow:0 20px 50px rgba(0,0,0,0.65);text-align:center;color:#e6edf3;font-family:'Segoe UI',sans-serif;">
            <div style="width:48px;height:48px;margin:0 auto 14px;border-radius:12px;background:rgba(244,63,94,0.14);border:1px solid rgba(251,113,133,0.4);display:flex;align-items:center;justify-content:center;color:#fb7185;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
            </div>
            <h3 style="margin:0 0 10px;font-size:1.2rem;color:#ffffff;">Disponível apenas em Português (PT-BR)</h3>
            <p style="margin:0 0 20px;font-size:0.95rem;line-height:1.6;color:#94a3b8;">
                ${texto}
            </p>
            <button type="button" id="cromak-lang-notice-ok" style="background:linear-gradient(135deg,#e11d48,#f43f5e);color:#fff;border:none;border-radius:8px;padding:11px 28px;font-size:0.95rem;font-weight:700;cursor:pointer;box-shadow:0 4px 16px rgba(244,63,94,0.35);">
                Entendi
            </button>
        </div>
    `;

    document.body.appendChild(overlay);
    document.getElementById("cromak-lang-notice-ok").addEventListener("click", function() {
        overlay.style.display = "none";
    });
    overlay.addEventListener("click", function(e) {
        if (e.target === overlay) overlay.style.display = "none";
    });
}


// ============================================================
// Submenu largo (Empresarial & RH): mantém dentro da tela
// Tenta 3 colunas, depois 2; se ainda sobrar à direita, desloca para a esquerda.
// ============================================================
(function () {
    function ajustarSubmenuLargo(sub) {
        const box = sub.querySelector('.submenu-wide');
        if (!box || window.innerWidth <= 768) return;
        const margem = 16;
        const limite = window.innerWidth - margem;
        box.style.transform = '';
        for (const cols of [3, 2]) {
            box.style.columnCount = String(cols);
            if (box.getBoundingClientRect().right <= limite) return;
        }
        const r = box.getBoundingClientRect();
        const desloc = Math.min(r.right - limite, Math.max(0, r.left - margem));
        if (desloc > 0) box.style.transform = `translateX(-${Math.round(desloc)}px)`;
    }

    document.addEventListener('mouseenter', function (e) {
        const el = e.target;
        if (el && el.classList && el.classList.contains('dropdown-submenu')) {
            ajustarSubmenuLargo(el);
        }
    }, true);
})();
