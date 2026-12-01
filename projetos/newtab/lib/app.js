// JS DE NEW TAB (Versão Organizada e Sincronizada com Multi-Busca)

// --- VARIÁVEIS GLOBAIS E CONFIGURAÇÕES ---
const MAX_HISTORY = 10;

const engineMap = {
    'Google': 'google', 'Bing': 'bing', 'Yahoo': 'yahoo', 'DuckDuckGo': 'duckduckgo',
    'Multi': 'multi',
    'Qwant': 'qwant', 'Amazon': 'amazon', 'Wikipedia': 'wikipedia', 'YouTube': 'youtube', 'PirateBay': 'piratebay'
};

// --- MULTI-BUSCA HELPER FUNCTIONS ---
function getMultiEngines() {
    try {
        const stored = JSON.parse(localStorage.getItem('prefMultiEngines'));
        if (Array.isArray(stored) && stored.length > 0) return stored;
    } catch(e) {}
    return ['Google', 'Bing'];
}

function saveMultiEngines(list) {
    localStorage.setItem('prefMultiEngines', JSON.stringify(list));
}

function toggleMultiEngine(engineName) {
    if (engineName === 'Multi') return getMultiEngines();
    let list = getMultiEngines();
    if (list.includes(engineName)) {
        if (list.length > 1) { // Mantém pelo menos 1 motor selecionado
            list = list.filter(item => item !== engineName);
        }
    } else {
        list.push(engineName);
    }
    saveMultiEngines(list);
    return list;
}

function buildSearchUrl(engineName, query) {
    const q = encodeURIComponent(query);
    switch (engineName) {
        case 'Google': return `https://www.google.com/search?q=${q}`;
        case 'Bing': return `https://www.bing.com/search?q=${q}`;
        case 'Yahoo': return `https://search.yahoo.com/search?p=${q}`;
        case 'DuckDuckGo': return `https://duckduckgo.com/?q=${q}`;
        case 'Qwant': return `https://www.qwant.com/?q=${q}`;
        case 'Amazon': return `https://www.amazon.com.br/s?k=${q}`;
        case 'Wikipedia': return `https://pt.wikipedia.org/wiki/Special:Search?search=${q}`;
        case 'YouTube': return `https://www.youtube.com/results?search_query=${q}`;
        case 'PirateBay': return `https://thepiratebay.org/search.php?q=${q}`;
        default: return `https://www.google.com/search?q=${q}`;
    }
}

// --- HISTÓRICO DE PESQUISAS ---
let searchHistoryData = JSON.parse(localStorage.getItem('searchHistory') || '[]');

function saveHistory() {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistoryData));
}

function renderHistory(suffix) {
    const historyList = document.getElementById(`history-list${suffix}`);
    if (!historyList) return;

    historyList.innerHTML = '';
    if (searchHistoryData.length === 0) {
        historyList.innerHTML = '<div class="history-item" style="color: #999; cursor: default;">Nenhuma pesquisa recente</div>';
        return;
    }
    
    searchHistoryData.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'history-item';
        const engineLabel = item.engine ? ` <small style="color: #00d4ff; font-size: 10px;">[${item.engine}]</small>` : '';
        div.innerHTML = `<span>${item.query}${engineLabel}</span><span class="delete-item" data-index="${index}">×</span>`;
        
        div.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-item')) {
                e.stopPropagation();
                searchHistoryData.splice(index, 1);
                saveHistory();
                ['', '-2', '-3', '-4'].forEach(s => renderHistory(s));
            } else {
                const searchInput = document.getElementById(`search-input${suffix}`);
                const searchForm = document.getElementById(`search-form${suffix}`);
                if (searchInput && searchForm) {
                    searchInput.value = item.query;
                    // Dispara a busca (suporta Multi ou normal)
                    executeSearch(item.query);
                }
            }
        });
        historyList.appendChild(div);
    });
}

function addToHistory(query, engineName) {
    if (!query.trim()) return;
    searchHistoryData = searchHistoryData.filter(item => item.query !== query);
    searchHistoryData.unshift({ query: query, engine: engineName, timestamp: Date.now() });
    if (searchHistoryData.length > MAX_HISTORY) searchHistoryData = searchHistoryData.slice(0, MAX_HISTORY);
    saveHistory();
    ['', '-2', '-3', '-4'].forEach(s => renderHistory(s));
}

// --- EXECUÇÃO CENTRALIZADA DE PESQUISA (SUPORTE A MULTI) ---
function executeSearch(query) {
    query = (query || '').trim();
    if (!query) return;

    const currentMode = localStorage.getItem('prefEngineName') || 'Google';

    if (currentMode === 'Multi') {
        const multiList = getMultiEngines();
        addToHistory(query, 'Multi');
        
        // Abre todos os motores selecionados simultaneamente em novas abas
        multiList.forEach(engName => {
            const url = buildSearchUrl(engName, query);
            window.open(url, '_blank');
        });
    } else {
        const url = localStorage.getItem('prefEngineUrl') || 'https://www.google.com/search';
        const param = localStorage.getItem('prefEngineParam') || 'q';
        addToHistory(query, currentMode);
        
        const fullUrl = buildSearchUrl(currentMode, query);
        window.open(fullUrl, '_blank');
    }
}

// --- DADOS PADRÃO DOS TILES ---
let localData = JSON.parse(localStorage.getItem('customTiles'));
let userTiles = (localData && Object.keys(localData).length > 0) ? localData : window.defaultTiles;

// --- FUNÇÃO GERADORA DE TILES ---
function renderAllTiles() {
    if (!userTiles) return;
    
    Object.keys(userTiles).forEach(gridId => {
        const gridContainer = document.getElementById(gridId);
        if (!gridContainer) return;

        const tilesAntigos = gridContainer.querySelectorAll('.tile');
        tilesAntigos.forEach(t => t.remove());

        userTiles[gridId].forEach(tileData => {
            const a = document.createElement('a');
            a.href = tileData.url;
            a.target = tileData.url.startsWith('http') ? '_blank' : '_self';
            a.className = `tile ${tileData.pos}`;
            a.style.backgroundColor = tileData.bg;
            a.title = tileData.title;

            const img = document.createElement('img');
            img.src = tileData.img;
            img.alt = tileData.title;

            a.appendChild(img);
            
            const searchBox = gridContainer.querySelector('.search-metro-box');
            if (searchBox) {
                gridContainer.insertBefore(a, searchBox.nextSibling);
            } else {
                gridContainer.appendChild(a);
            }
        });
    });
}

// --- SINCRONIZAÇÃO DE BUSCADORES ---
function applyGlobalSearchEngine() {
    const name = localStorage.getItem('prefEngineName') || 'Google';
    const key = localStorage.getItem('prefEngineKey') || 'google';
    const url = localStorage.getItem('prefEngineUrl') || 'https://www.google.com/search';
    const param = localStorage.getItem('prefEngineParam') || 'q';
    const multiList = getMultiEngines();

    ['', '-2', '-3', '-4'].forEach(suffix => {
        const searchForm = document.getElementById(`search-form${suffix}`);
        const searchInput = document.getElementById(`search-input${suffix}`);
        const currentIcon = document.getElementById(`current-engine-icon${suffix}`);
        const menu = document.getElementById(`engines-menu${suffix}`);

        if (searchForm && searchInput && currentIcon && menu) {
            if (name === 'Multi') {
                searchForm.removeAttribute('action');
                searchInput.placeholder = `Multi-Busca (${multiList.join(', ')})...`;
                currentIcon.src = `lib/buttons/multi.png`;
                currentIcon.title = `Multi-Busca Simultânea: ${multiList.join(', ')}`;
                menu.classList.add('multi-mode-open');
            } else {
                searchForm.setAttribute('action', url);
                searchInput.setAttribute('name', param);
                searchInput.placeholder = `Pesquisar no ${name}...`;
                currentIcon.src = `lib/buttons/${key}.png`;
                currentIcon.title = name;
                menu.classList.remove('multi-mode-open');
            }
            
            // Atualiza os ícones dentro do menu
            menu.querySelectorAll('.quick-engine').forEach(iconMenu => {
                const engName = iconMenu.getAttribute('data-name');
                const engKey = engineMap[engName] || (engName ? engName.toLowerCase() : 'google');
                iconMenu.classList.remove('active', 'multi-selected');
                iconMenu.src = `lib/buttons/${engKey}.png`;
                
                if (name === 'Multi') {
                    if (engName === 'Multi') {
                        iconMenu.classList.add('active');
                        iconMenu.src = `lib/buttons/multi-hover.png`;
                    } else if (multiList.includes(engName)) {
                        iconMenu.classList.add('multi-selected');
                        iconMenu.src = `lib/buttons/${engKey}-hover.png`;
                    }
                } else {
                    if (engName === name) {
                        iconMenu.classList.add('active');
                        iconMenu.src = `lib/buttons/${engKey}-hover.png`;
                    }
                }
            });
        }
    });
}

// --- INICIALIZAÇÃO DE CAIXA DE PESQUISA INDIVIDUAL ---
function initSearchBox(suffix) {
    const btnConfig = document.getElementById(`btn-config${suffix}`);
    const enginesMenu = document.getElementById(`engines-menu${suffix}`);
    const searchForm = document.getElementById(`search-form${suffix}`);
    const searchInput = document.getElementById(`search-input${suffix}`);
    const currentEngineIcon = document.getElementById(`current-engine-icon${suffix}`);
    const clearSearchBtn = document.getElementById(`clear-search${suffix}`);
    const searchHistory = document.getElementById(`search-history${suffix}`);
    const engineIcons = document.querySelectorAll(`#engines-menu${suffix} .quick-engine`);

    if (!searchForm || !searchInput) return; 

    function updateClearButton() {
        if (clearSearchBtn) clearSearchBtn.style.display = searchInput.value.trim().length > 0 ? 'block' : 'none';
    }

    function toggleHistory(show) {
        if (show && searchHistoryData.length > 0) {
            renderHistory(suffix);
            searchHistory.classList.add('show');
        } else {
            searchHistory.classList.remove('show');
        }
    }

    searchInput.addEventListener('input', () => {
        updateClearButton();
        toggleHistory(searchInput.value === '');
    });
    
    searchInput.addEventListener('focus', () => {
        if (searchInput.value === '') toggleHistory(true);
    });

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('mouseenter', () => clearSearchBtn.src = 'lib/buttons/clear-hover.png');
        clearSearchBtn.addEventListener('mouseleave', () => clearSearchBtn.src = 'lib/buttons/clear.png');

        clearSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            updateClearButton();
            searchInput.focus();
            toggleHistory(true);
        });
    }

    if (currentEngineIcon) {
        currentEngineIcon.addEventListener('mouseenter', () => {
            const currentKey = localStorage.getItem('prefEngineKey') || 'google';
            currentEngineIcon.src = `lib/buttons/${currentKey}-hover.png`;
        });
        currentEngineIcon.addEventListener('mouseleave', () => {
            const currentKey = localStorage.getItem('prefEngineKey') || 'google';
            currentEngineIcon.src = `lib/buttons/${currentKey}.png`;
        });
        
        // Clicar no ícone central também alterna para abrir o menu de motores
        currentEngineIcon.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            enginesMenu.classList.toggle('show');
            searchHistory.classList.remove('show');
        });
    }

    if (btnConfig) {
        btnConfig.addEventListener('mouseenter', () => btnConfig.src = 'lib/buttons/search-config-hover.png');
        btnConfig.addEventListener('mouseleave', () => btnConfig.src = 'lib/buttons/search-config.png');

        btnConfig.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            enginesMenu.classList.toggle('show');
            searchHistory.classList.remove('show');
        });
    }

    engineIcons.forEach(icon => {
        const engineName = icon.getAttribute('data-name');
        const engineKey = engineMap[engineName] || (engineName ? engineName.toLowerCase() : 'google');
        const normalSrc = `lib/buttons/${engineKey}.png`;
        const hoverSrc = `lib/buttons/${engineKey}-hover.png`;

        icon.addEventListener('mouseenter', () => { 
            if (!icon.classList.contains('active') && !icon.classList.contains('multi-selected')) {
                icon.src = hoverSrc; 
            }
        });
        icon.addEventListener('mouseleave', () => { 
            if (!icon.classList.contains('active') && !icon.classList.contains('multi-selected')) {
                icon.src = normalSrc; 
            }
        });
        
        // CLIQUE NO ÍCONE DO MENU
        icon.addEventListener('click', (e) => {
            e.stopPropagation();
            const currentMode = localStorage.getItem('prefEngineName') || 'Google';

            if (engineName === 'Multi') {
                if (currentMode === 'Multi') {
                    // Clicar no Multi enquanto ele já está ativo desliga o Multi e volta para o Google
                    localStorage.setItem('prefEngineName', 'Google');
                    localStorage.setItem('prefEngineKey', 'google');
                    localStorage.setItem('prefEngineUrl', 'https://www.google.com/search');
                    localStorage.setItem('prefEngineParam', 'q');
                    document.querySelectorAll('.engines-menu').forEach(m => m.classList.remove('show'));
                } else {
                    // Ativa o modo Multi-Busca!
                    localStorage.setItem('prefEngineName', 'Multi');
                    localStorage.setItem('prefEngineKey', 'multi');
                    // Mantém o menu aberto para o usuário ver e selecionar os motores!
                }
                applyGlobalSearchEngine();
            } else {
                if (currentMode === 'Multi') {
                    // Modo Multi ativo: clicar em um motor adiciona ou remove ele da lista de busca simultânea!
                    toggleMultiEngine(engineName);
                    applyGlobalSearchEngine();
                } else {
                    // Modo individual padrão: seleciona o motor e fecha o menu
                    localStorage.setItem('prefEngineName', engineName);
                    localStorage.setItem('prefEngineKey', engineKey);
                    localStorage.setItem('prefEngineUrl', icon.getAttribute('data-url'));
                    localStorage.setItem('prefEngineParam', icon.getAttribute('data-param'));
                    document.querySelectorAll('.engines-menu').forEach(m => m.classList.remove('show'));
                    applyGlobalSearchEngine();
                }
            }
            
            // Efeito visual sutil de foco no campo de pesquisa
            searchInput.style.opacity = '0';
            setTimeout(() => {
                searchInput.style.opacity = '1';
                searchInput.focus();
            }, 100);
        });

        // DUPLO CLIQUE: Sai do modo Multi e seleciona este motor diretamente como único!
        icon.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            if (engineName !== 'Multi') {
                localStorage.setItem('prefEngineName', engineName);
                localStorage.setItem('prefEngineKey', engineKey);
                localStorage.setItem('prefEngineUrl', icon.getAttribute('data-url'));
                localStorage.setItem('prefEngineParam', icon.getAttribute('data-param'));
                document.querySelectorAll('.engines-menu').forEach(m => m.classList.remove('show'));
                applyGlobalSearchEngine();
                searchInput.focus();
            }
        });
    });

    // SUBMIT DO FORMULÁRIO (ENTER OU CLIQUE EM PESQUISAR)
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Controlado via JS para abrir abas corretamente
        const query = searchInput.value.trim();
        if (query) {
            executeSearch(query);
            searchInput.value = '';
            updateClearButton();
        }
    });

    renderHistory(suffix);
    updateClearButton();
}

// Fechar menus ao clicar fora
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-metro-box')) {
        document.querySelectorAll('.engines-menu').forEach(m => m.classList.remove('show'));
        document.querySelectorAll('.search-history').forEach(h => h.classList.remove('show'));
    }
});

// --- INICIALIZAÇÃO GERAL E EVENTOS GLOBAIS ---
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa as 4 caixas de pesquisa
    initSearchBox('');
    initSearchBox('-2');
    initSearchBox('-3');
    initSearchBox('-4');

    // Aplica configurações aos buscadores
    applyGlobalSearchEngine(); 
	
	renderAllTiles();

    // --- LÓGICA DO SLIDER ---
    let currentSlide = 0;
    const totalSlides = 4;
    const sliderContainer = document.querySelector('.slider-container');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    function updateSlider() {
        if (!sliderContainer) return;
        sliderContainer.style.transform = `translateX(-${currentSlide * 100}vw)`;
        if (btnPrev) btnPrev.style.display = currentSlide === 0 ? 'none' : 'block';
        if (btnNext) btnNext.style.display = currentSlide >= totalSlides - 1 ? 'none' : 'block';
    }

    if (btnNext) btnNext.addEventListener('click', () => { if (currentSlide < totalSlides - 1) { currentSlide++; updateSlider(); } });
    if (btnPrev) btnPrev.addEventListener('click', () => { if (currentSlide > 0) { currentSlide--; updateSlider(); } });

    // --- NAVEGAÇÃO POR SCROLL (RODA DO MOUSE) ---
    let isScrolling = false;
    
    window.addEventListener('wheel', (e) => {
        if (isScrolling) return;

        if (e.deltaY > 0 || e.deltaX > 0) {
            if (currentSlide < totalSlides - 1) {
                currentSlide++;
                updateSlider();
                travarScroll();
            }
        } else if (e.deltaY < 0 || e.deltaX < 0) {
            if (currentSlide > 0) {
                currentSlide--;
                updateSlider();
                travarScroll();
            }
        }
    });

    function travarScroll() {
        isScrolling = true;
        setTimeout(() => {
            isScrolling = false;
        }, 600);
    }
});
