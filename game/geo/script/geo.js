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

// --- BANCO DE PALAVRAS GEOGRAFIA ---
const wordsDb = [
    { word: "Brasil", type: "pais" },
    { word: "Paris", type: "capital" },
    { word: "África", type: "continente" },
    { word: "Argentina", type: "pais" },
    { word: "Tóquio", type: "capital" },
    { word: "Ásia", type: "continente" },
    { word: "Espanha", type: "pais" },
    { word: "Londres", type: "capital" },
    { word: "Europa", type: "continente" },
    { word: "Canadá", type: "pais" },
    { word: "Brasília", type: "capital" },
    { word: "Oceania", type: "continente" },
    { word: "Japão", type: "pais" },
    { word: "Roma", type: "capital" },
    { word: "América", type: "continente" },
    { word: "Chile", type: "pais" },
    { word: "Berlim", type: "capital" },
    { word: "Antártida", type: "continente" },
    { word: "México", type: "pais" },
    { word: "Lisboa", type: "capital" },
    { word: "América do Sul", type: "continente" },
    { word: "Itália", type: "pais" },
    { word: "Madrid", type: "capital" },
    { word: "América do Norte", type: "continente" },
    { word: "Egito", type: "pais" },
    { word: "Cairo", type: "capital" },
    { word: "Portugal", type: "pais" },
    { word: "Atenas", type: "capital" },
    { word: "Alemanha", type: "pais" },
    { word: "Pequim", type: "capital" },
    { word: "França", type: "pais" },
    { word: "Seul", type: "capital" },
    { word: "Austrália", type: "pais" },
    { word: "Camberra", type: "capital" },
    { word: "Rússia", type: "pais" },
    { word: "Moscou", type: "capital" },
    { word: "Índia", type: "pais" },
    { word: "Nova Deli", type: "capital" },
    { word: "Tailândia", type: "pais" },
    { word: "Bangkok", type: "capital" },
    { word: "Colômbia", type: "pais" },
    { word: "Bogotá", type: "capital" },
    { word: "Peru", type: "pais" },
    { word: "Lima", type: "capital" },
    { word: "Noruega", type: "pais" },
    { word: "Oslo", type: "capital" },
    { word: "Suécia", type: "pais" },
    { word: "Estocolmo", type: "capital" },
    { word: "Grécia", type: "pais" },
    { word: "Amsterdã", type: "capital" },
    { word: "Holanda", type: "pais" },
    { word: "Dublin", type: "capital" },
    { word: "Irlanda", type: "pais" },
    { word: "Viena", type: "capital" },
    { word: "Áustria", type: "pais" },
    { word: "Varsóvia", type: "capital" },
    { word: "Polônia", type: "pais" },
    { word: "Praga", type: "capital" },
    { word: "República Tcheca", type: "pais" },
    { word: "Copenhague", type: "capital" },
    { word: "Dinamarca", type: "pais" },
    { word: "Bruxelas", type: "capital" },
    { word: "Bélgica", type: "pais" },
    { word: "Budapeste", type: "capital" },
    { word: "Hungria", type: "pais" },
    { word: "Suíça", type: "pais" },
    { word: "Berna", type: "capital" },
    { word: "Turquia", type: "pais" },
    { word: "Ancara", type: "capital" },
    { word: "Vietnã", type: "pais" },
    { word: "Hanói", type: "capital" },
    { word: "Indonésia", type: "pais" },
    { word: "Jacarta", type: "capital" },
    { word: "Nova Zelândia", type: "pais" },
    { word: "Wellington", type: "capital" },
    { word: "Coreia do Sul", type: "pais" },
    { word: "Ottawa", type: "capital" },
    { word: "Uruguai", type: "pais" },
    { word: "Montevidéu", type: "capital" },
    { word: "Paraguai", type: "pais" },
    { word: "Assunção", type: "capital" },
    { word: "Equador", type: "pais" },
    { word: "Quito", type: "capital" },
    { word: "África do Sul", type: "pais" },
    { word: "Pretória", type: "capital" },
    { word: "Marrocos", type: "pais" },
    { word: "Rabat", type: "capital" },
    { word: "Nigéria", type: "pais" },
    { word: "Abuja", type: "capital" },
    { word: "Quênia", type: "pais" },
    { word: "Nairóbi", type: "capital" },
    { word: "Israel", type: "pais" },
    { word: "Jerusalém", type: "capital" },
    { word: "Arábia Saudita", type: "pais" },
    { word: "Riade", type: "capital" },
    { word: "Catar", type: "pais" },
    { word: "Doha", type: "capital" },
    { word: "Irã", type: "pais" },
    { word: "Teerã", type: "capital" },
    { word: "Filipinas", type: "pais" },
    { word: "Manila", type: "capital" }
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

    // SALVA COMO 'geografia'
    saveGameDataToDB('geografia', currentScore, durationHours);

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
        console.log("Dados de Geografia salvos!");
    } catch (error) {
        console.error("Erro ao salvar:", error);
    }
}