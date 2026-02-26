/* --- Grid de Fundo --- */
const gridContainer = document.getElementById('background-grid');
const tileSize = 80;

function createGrid() {
    if (!gridContainer) return;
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
createGrid();

// --- BANCO DE PALAVRAS CIÊNCIAS ---
const wordsDb = [
    { word: "Pedra", type: "solido" },
    { word: "Água", type: "liquido" },
    { word: "Vapor", type: "gasoso" },
    { word: "Madeira", type: "solido" },
    { word: "Suco", type: "liquido" },
    { word: "Oxigênio", type: "gasoso" },
    { word: "Gelo", type: "solido" },
    { word: "Leite", type: "liquido" },
    { word: "Hélio", type: "gasoso" },
    { word: "Ferro", type: "solido" },
    { word: "Óleo", type: "liquido" },
    { word: "Fumaça", type: "gasoso" },
    { word: "Areia", type: "solido" },
    { word: "Chuva", type: "liquido" },
    { word: "Ar", type: "gasoso" },
    { word: "Cadeira", type: "solido" },
    { word: "Refrigerante", type: "liquido" },
    { word: "Neblina", type: "gasoso" },
    { word: "Tijolo", type: "solido" },
    { word: "Vinho", type: "liquido" },
    { word: "Nitrogênio", type: "gasoso" },
    { word: "Ouro", type: "solido" },
    { word: "Gasolina", type: "liquido" },
    { word: "Metano", type: "gasoso" },
    { word: "Vidro", type: "solido" },
    { word: "Café", type: "liquido" },
    { word: "Gás Carbônico", type: "gasoso" },
    { word: "Papel", type: "solido" },
    { word: "Mel", type: "liquido" },
    { word: "Butano", type: "gasoso" },
    { word: "Plástico", type: "solido" },
    { word: "Vinagre", type: "liquido" },
    { word: "Propano", type: "gasoso" },
    { word: "Carvão", type: "solido" },
    { word: "Mercúrio", type: "liquido" },
    { word: "Vapor de Álcool", type: "gasoso" },
    { word: "Diamante", type: "solido" },
    { word: "Chá", type: "liquido" },
    { word: "Ozônio", type: "gasoso" },
    { word: "Sal", type: "solido" },
    { word: "Xarope", type: "liquido" },
    { word: "Monóxido de Carbono", type: "gasoso" },
    { word: "Aço", type: "solido" },
    { word: "Sangue", type: "liquido" },
    { word: "Hidrogênio", type: "gasoso" },
    { word: "Cobre", type: "solido" },
    { word: "Detergente", type: "liquido" },
    { word: "Amônia", type: "gasoso" },
    { word: "Alumínio", type: "solido" },
    { word: "Álcool", type: "liquido" },
    { word: "Cloro", type: "gasoso" },
    { word: "Borracha", type: "solido" },
    { word: "Sopa", type: "liquido" },
    { word: "Argônio", type: "gasoso" },
    { word: "Cimento", type: "solido" },
    { word: "Shampoo", type: "liquido" },
    { word: "Gás Natural", type: "gasoso" },
    { word: "Granito", type: "solido" },
    { word: "Azeite", type: "liquido" },
    { word: "Néon", type: "gasoso" },
    { word: "Prata", type: "solido" },
    { word: "Lama", type: "liquido" },
    { word: "Criptônio", type: "gasoso" },
    { word: "Tecido", type: "solido" },
    { word: "Tinta", type: "liquido" },
    { word: "Xenônio", type: "gasoso" },
    { word: "Porcelana", type: "solido" },
    { word: "Ketchup", type: "liquido" },
    { word: "Radônio", type: "gasoso" },
    { word: "Grafite", type: "solido" },
    { word: "Limonada", type: "liquido" },
    { word: "Vapor d'água", type: "gasoso" },
    { word: "Couro", type: "solido" },
    { word: "Esmalte", type: "liquido" },
    { word: "Gás de Cozinha", type: "gasoso" },
    { word: "Giz", type: "solido" },
    { word: "Perfume", type: "liquido" },
    { word: "Éter", type: "gasoso" },
    { word: "Mármore", type: "solido" },
    { word: "Acetona", type: "liquido" },
    { word: "Ar Rarefeito", type: "gasoso" },
    { word: "Livro", type: "solido" },
    { word: "Iogurte", type: "liquido" },
    { word: "Fumaça de Escapamento", type: "gasoso" },
    { word: "Moeda", type: "solido" },
    { word: "Sorvete Derretido", type: "liquido" },
    { word: "Nuvem", type: "gasoso" },
    { word: "Sabonete", type: "solido" },
    { word: "Água do Mar", type: "liquido" },
    { word: "Gás de Buzina", type: "gasoso" },
    { word: "Computador", type: "solido" },
    { word: "Plasma Sanguíneo", type: "liquido" },
    { word: "Vapor de Mercúrio", type: "gasoso" },
    { word: "Chave", type: "solido" },
    { word: "Líquido Sinovial", type: "liquido" },
    { word: "Ar Exalado", type: "gasoso" },
    { word: "Martelo", type: "solido" },
    { word: "Diesel", type: "liquido" },
    { word: "Gás Hélio", type: "gasoso" },
    { word: "Osso", type: "solido" }
];

// --- VARIÁVEIS DO JOGO ---
let currentScore = 0;
let currentLives = 3;
let currentWordObj = null;
let gameInterval;
let timerInterval;
let timeLeft = 100;
let gameSpeed = 5000;
let isPlaying = false;
let startTime;

// --- ELEMENTOS DOM ---
const wordBox = document.getElementById('word-box');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const timerBar = document.getElementById('timer-bar');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const finalInfoEl = document.getElementById('final-info');
const conveyorBelt = document.getElementById('conveyor-belt');

function startGame() {
    currentScore = 0;
    currentLives = 3;
    gameSpeed = 5000;
    scoreEl.innerText = currentScore;
    livesEl.innerText = currentLives;
    startTime = Date.now();

    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    isPlaying = true;

    nextWord();
}

function nextWord() {
    if (!isPlaying) return;

    const randomIndex = Math.floor(Math.random() * wordsDb.length);
    currentWordObj = wordsDb[randomIndex];

    wordBox.innerText = currentWordObj.word;
    wordBox.classList.remove('active');

    setTimeout(() => {
        wordBox.classList.add('active');
    }, 50);

    timeLeft = 100;
    timerBar.style.width = '100%';
    timerBar.style.backgroundColor = '#27ae60';

    clearInterval(timerInterval);
    const tickRate = 20;
    const decrement = 100 / (gameSpeed / tickRate);

    timerInterval = setInterval(() => {
        timeLeft -= decrement;
        timerBar.style.width = timeLeft + '%';

        if (timeLeft < 30) timerBar.style.backgroundColor = '#e74c3c';
        else if (timeLeft < 60) timerBar.style.backgroundColor = '#f39c12';

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleError("tempo");
        }
    }, tickRate);
}

function checkAnswer(type) {
    if (!isPlaying) return;
    clearInterval(timerInterval);

    if (type === currentWordObj.type) {
        currentScore += 10;
        scoreEl.innerText = currentScore;
        conveyorBelt.classList.add('correct-flash');
        setTimeout(() => conveyorBelt.classList.remove('correct-flash'), 200);
        if (gameSpeed > 1000) gameSpeed -= 50;
        nextWord();
    } else {
        handleError("erro");
    }
}

function handleError(reason) {
    currentLives--;
    livesEl.innerText = currentLives;
    conveyorBelt.classList.add('wrong-flash');
    setTimeout(() => conveyorBelt.classList.remove('wrong-flash'), 200);

    if (currentLives <= 0) {
        endGame();
    } else {
        setTimeout(nextWord, 500);
    }
}

function endGame() {
    isPlaying = false;
    clearInterval(timerInterval);

    const endTime = Date.now();
    const durationMs = endTime - startTime;
    const durationHours = durationMs / 1000 / 60 / 60;
    const totalSeconds = Math.floor(durationMs / 1000);
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    const durationString = `${m} min ${s} s`;

    // SALVA COMO 'ciencias'
    saveGameDataToDB('ciencias', currentScore, durationHours);

    finalInfoEl.innerHTML = `Pontuação Final: ${currentScore} <br> Tempo: ${durationString}`;
    gameOverScreen.classList.remove('hidden');
}

function voltarMenu() {
    window.location.href = "../../index.html"
}

async function saveGameDataToDB(gameType, score, durationHours) {
    const token = localStorage.getItem("authToken");
    if (!token) return;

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
        console.log("Dados de Ciências salvos!");
    } catch (error) {
        console.error("Erro ao salvar:", error);
    }
}