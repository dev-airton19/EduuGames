// --- BANCO DE DADOS DE EVENTOS HISTÓRICOS ---
const fullDatabase = [
    { event: "Construção das Pirâmides de Gizé", year: -2580 },
    { event: "Código de Hamurabi é escrito", year: -1754 },
    { event: "Guerra de Troia (estimada)", year: -1200 },
    { event: "Fundação de Roma", year: -753 },
    { event: "Batalha das Termópilas (300 de Esparta)", year: -480 },
    { event: "Morte de Alexandre, o Grande", year: -323 },
    { event: "Início da Construção da Muralha da China", year: -221 },
    { event: "Morte de Júlio César", year: -44 },
    { event: "Erupção do Vulcão Vesúvio (Pompéia)", year: 79 },
    { event: "Nascimento de Cristo (Ano 1)", year: 1 },
    { event: "Queda do Império Romano do Ocidente", year: 476 },
    { event: "Fundação do Islã por Maomé", year: 622 },
    { event: "Coroação de Carlos Magno", year: 800 },
    { event: "Chegada dos Vikings à América (Leif Erikson)", year: 1000 },
    { event: "Batalha de Hastings", year: 1066 },
    { event: "Assinatura da Magna Carta", year: 1215 },
    { event: "Viagens de Marco Polo à China", year: 1271 },
    { event: "Início da Peste Negra na Europa", year: 1347 },
    { event: "Joana d'Arc na Batalha de Orleans", year: 1429 },
    { event: "Invenção da Imprensa por Gutenberg", year: 1440 },
    { event: "Queda de Constantinopla", year: 1453 },
    { event: "Cristóvão Colombo chega à América", year: 1492 },
    { event: "Tratado de Tordesilhas", year: 1494 },
    { event: "Chegada dos Portugueses ao Brasil", year: 1500 },
    { event: "Michelangelo termina o teto da Capela Sistina", year: 1512 },
    { event: "Martin Lutero publica as 95 Teses", year: 1517 },
    { event: "Primeira viagem de circunavegação (Magalhães)", year: 1519 },
    { event: "Fundação de São Paulo", year: 1554 },
    { event: "Morte de William Shakespeare", year: 1616 },
    { event: "Chegada do navio Mayflower aos EUA", year: 1620 },
    { event: "Publicação de 'Principia' por Isaac Newton", year: 1687 },
    { event: "Início da Revolução Industrial", year: 1760 },
    { event: "Independência dos Estados Unidos", year: 1776 },
    { event: "Revolução Francesa", year: 1789 },
    { event: "Coroação de Napoleão Bonaparte", year: 1804 },
    { event: "Chegada da Família Real ao Brasil", year: 1808 },
    { event: "Batalha de Waterloo", year: 1815 },
    { event: "Independência do Brasil", year: 1822 },
    { event: "Invenção da Fotografia (Daguerre)", year: 1839 },
    { event: "Publicação de 'A Origem das Espécies' (Darwin)", year: 1859 },
    { event: "Guerra de Secessão Americana", year: 1861 },
    { event: "Guerra do Paraguai", year: 1864 },
    { event: "Invenção da Lâmpada Elétrica (Edison)", year: 1879 },
    { event: "Abolição da Escravidão no Brasil", year: 1888 },
    { event: "Proclamação da República no Brasil", year: 1889 },
    { event: "Invenção do Cinema (Irmãos Lumière)", year: 1895 },
    { event: "Voo do 14-bis (Santos Dumont)", year: 1906 },
    { event: "Naufrágio do Titanic", year: 1912 },
    { event: "Primeira Guerra Mundial", year: 1914 },
    { event: "Revolução Russa", year: 1917 },
    { event: "Semana de Arte Moderna", year: 1922 },
    { event: "Quebra da Bolsa de Nova York", year: 1929 },
    { event: "Invenção da Penicilina", year: 1928 },
    { event: "Ascensão de Hitler ao poder", year: 1933 },
    { event: "Segunda Guerra Mundial", year: 1939 },
    { event: "Ataque a Pearl Harbor", year: 1941 },
    { event: "Bombas Atômicas em Hiroshima e Nagasaki", year: 1945 },
    { event: "Fundação da ONU", year: 1945 },
    { event: "Criação do Estado de Israel", year: 1948 },
    { event: "Inauguração de Brasília", year: 1960 },
    { event: "Construção do Muro de Berlim", year: 1961 },
    { event: "Crise dos Mísseis em Cuba", year: 1962 },
    { event: "Assassinato de John F. Kennedy", year: 1963 },
    { event: "Golpe Militar no Brasil", year: 1964 },
    { event: "Assassinato de Martin Luther King Jr.", year: 1968 },
    { event: "O Homem pisa na Lua", year: 1969 },
    { event: "Festival de Woodstock", year: 1969 },
    { event: "Guerra do Vietnã termina", year: 1975 },
    { event: "Lançamento do Apple I", year: 1976 },
    { event: "Morte de Elvis Presley", year: 1977 },
    { event: "Revolução Iraniana", year: 1979 },
    { event: "Início da Epidemia de AIDS", year: 1981 },
    { event: "Guerra das Malvinas", year: 1982 },
    { event: "Diretas Já no Brasil", year: 1984 },
    { event: "Desastre Nuclear de Chernobyl", year: 1986 },
    { event: "Promulgação da Constituição Brasileira", year: 1988 },
    { event: "Queda do Muro de Berlim", year: 1989 },
    { event: "Libertação de Nelson Mandela", year: 1990 },
    { event: "Dissolução da União Soviética", year: 1991 },
    { event: "Lançamento do Windows 95", year: 1995 },
    { event: "Morte da Princesa Diana", year: 1997 },
    { event: "Fundação do Google", year: 1998 },
    { event: "Lançamento do Euro", year: 1999 },
    { event: "Ataque às Torres Gêmeas", year: 2001 },
    { event: "Brasil Penta Campeão Mundial de Futebol", year: 2002 },
    { event: "Invasão do Iraque", year: 2003 },
    { event: "Criação do Facebook", year: 2004 },
    { event: "Tsunami no Oceano Índico", year: 2004 },
    { event: "Lançamento do primeiro iPhone", year: 2007 },
    { event: "Crise Econômica Global", year: 2008 },
    { event: "Morte de Michael Jackson", year: 2009 },
    { event: "Primavera Árabe", year: 2010 },
    { event: "Morte de Osama bin Laden", year: 2011 },
    { event: "Impeachment de Dilma Rousseff", year: 2016 },
    { event: "Incêndio na Catedral de Notre-Dame", year: 2019 },
    { event: "Pandemia de COVID-19", year: 2020 },
    { event: "Invasão da Ucrânia pela Rússia", year: 2022 },
    { event: "Coroação de Rei Charles III", year: 2023 },
    { event: "Explosão da Inteligência Artificial Generativa", year: 2023 },
    { event: "Jogos Olímpicos de Paris", year: 2024 }
];

/* --- GRID DE FUNDO (Lógica da Matemática) --- */
const gridContainer = document.getElementById('background-grid');
const tileSize = 80;

function createGrid() {
    gridContainer.innerHTML = '';
    const cols = Math.ceil(window.innerWidth / tileSize);
    const rows = Math.ceil(window.innerHeight / tileSize);
    for (let i = 0; i < cols * rows; i++) {
        const tile = document.createElement('div');
        tile.className = 'grid-tile';
        tile.style.width = tileSize + "px";
        tile.style.height = tileSize + "px";
        gridContainer.appendChild(tile);
    }
}
createGrid(); // Chama imediatamente

// Variáveis de Estado
let gameEvents = []; // Eventos que ainda precisam ser jogados
let timelineEvents = []; // Eventos já colocados na linha
let currentEvent = null; // Evento atual na mão do jogador
let score = 0;
let lives = 3;
let startTime; // Variável para o tempo

// Elementos DOM
const timelineEl = document.getElementById('timeline');
const currentCardText = document.getElementById('card-text');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');

// Audio
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === 'win') {
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(500, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 0.1);
    } else {
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(200, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + 0.3);
    }

    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.3);
    oscillator.stop(audioCtx.currentTime + 0.3);
}

function startGame() {
    // Resetar variáveis
    score = 0;
    lives = 3;
    updateStats();

    // Inicia contagem de tempo
    startTime = Date.now();

    // Clonar o banco de dados para não estragar o original e embaralhar
    let tempDb = [...fullDatabase];
    tempDb.sort(() => Math.random() - 0.5);

    // Pegar o primeiro evento para começar a linha do tempo (semente)
    timelineEvents = [tempDb.pop()];
    gameEvents = tempDb;

    // Esconder telas
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('victory-screen').classList.add('hidden');

    // Renderizar primeira vez
    pickNextCard();
    renderTimeline();
}

// Função auxiliar para calcular e formatar o tempo (igual matemática)
function getFormattedTime() {
    const endTime = Date.now();
    const durationMs = endTime - startTime;
    const totalSeconds = Math.floor(durationMs / 1000);
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m} min ${s} s`;
}

function pickNextCard() {
    if (gameEvents.length === 0) {
        // VITÓRIA
        const durationString = getFormattedTime();
        const endTime = Date.now();
        const durationMs = endTime - startTime;
        const durationHours = durationMs / 1000 / 60 / 60;

        saveGameDataToDB('historia', score, durationHours);

        document.getElementById('victory-info').innerHTML = `Pontuação: ${score} <br> Tempo: ${durationString}`;
        document.getElementById('victory-screen').classList.remove('hidden');
        return;
    }
    currentEvent = gameEvents.pop();
    currentCardText.innerText = currentEvent.event;
}

function renderTimeline() {
    timelineEl.innerHTML = '';

    timelineEvents.forEach((event, index) => {
        // Botão de Inserção (Dropzone)
        const btn = document.createElement('button');
        btn.className = 'insert-btn';
        btn.innerText = 'INSERIR AQUI';
        btn.onclick = () => checkAnswer(index);
        timelineEl.appendChild(btn);

        // Card do Evento
        const card = document.createElement('div');
        card.className = 'placed-card';
        let yearDisplay = event.year < 0 ? Math.abs(event.year) + ' a.C.' : event.year;
        card.innerHTML = `
                <div>${event.event}</div>
                <div class="card-year">${yearDisplay}</div>
            `;
        timelineEl.appendChild(card);
    });

    // Botão Final
    const btnFinal = document.createElement('button');
    btnFinal.className = 'insert-btn';
    btnFinal.innerText = 'INSERIR AQUI';
    btnFinal.onclick = () => checkAnswer(timelineEvents.length);
    timelineEl.appendChild(btnFinal);
}

function checkAnswer(insertIndex) {
    const prevEvent = insertIndex > 0 ? timelineEvents[insertIndex - 1] : null;
    const nextEvent = insertIndex < timelineEvents.length ? timelineEvents[insertIndex] : null;

    const myYear = currentEvent.year;
    let isCorrect = true;

    if (prevEvent && myYear < prevEvent.year) isCorrect = false;
    if (nextEvent && myYear > nextEvent.year) isCorrect = false;

    if (isCorrect) {
        // ACERTOU
        playSound('win');
        timelineEvents.splice(insertIndex, 0, currentEvent);
        score += 100;
        updateStats();
        renderTimeline();
        pickNextCard();
    } else {
        // ERROU
        playSound('wrong');
        lives--;
        updateStats();

        // Feedback visual
        const body = document.body;
        body.style.backgroundColor = '#3a1d1d';
        setTimeout(() => body.style.backgroundColor = '', 200);

        if (lives <= 0) {
            // GAME OVER
            const durationString = getFormattedTime();
            const endTime = Date.now();
            const durationMs = endTime - startTime;
            const durationHours = durationMs / 1000 / 60 / 60;

            saveGameDataToDB('historia', score, durationHours);

            document.getElementById('game-over-info').innerHTML = `Pontuação: ${score} <br> Tempo: ${durationString}`;
            document.getElementById('game-over-screen').classList.remove('hidden');
        }
    }
}

function updateStats() {
    scoreEl.innerText = score;
    livesEl.innerText = lives;
}

function voltarMenu() {
    window.location.href = "../../index.html"
}

// --- FUNÇÃO PARA SALVAR NO BANCO DE DADOS ---
async function saveGameDataToDB(gameType, score, durationHours) {
    const token = localStorage.getItem("authToken");
    if (!token) return; // Se não estiver logado, não salva no banco

    try {
        await fetch("https://site-gamificadoback-cliente.onrender.com/stats/update", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                gameType: gameType,
                score: score,
                duration: durationHours
            })
        });
        console.log("Dados salvos no servidor!");
    } catch (error) {
        console.error("Erro ao salvar dados:", error);
    }
}