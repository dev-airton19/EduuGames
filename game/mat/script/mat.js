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

// --- BANCO DE DADOS DE EXPRESSÕES ---
const wordsDb = [
    // --- LOW (Fácil) ---
    { word: "12 + 5", type: "low" },
    { word: "7 + 8", type: "low" },
    { word: "20 - 4", type: "low" },
    { word: "3 x 5", type: "low" },
    { word: "2 + 2", type: "low" },
    { word: "10 + 10", type: "low" },
    { word: "9 - 3", type: "low" },
    { word: "4 x 2", type: "low" },
    { word: "15 - 5", type: "low" },
    { word: "6 + 6", type: "low" },
    { word: "8 + 4", type: "low" },
    { word: "12 - 7", type: "low" },
    { word: "5 x 2", type: "low" },
    { word: "20 / 2", type: "low" },
    { word: "11 + 3", type: "low" },
    { word: "18 - 9", type: "low" },
    { word: "3 x 3", type: "low" },
    { word: "7 + 7", type: "low" },
    { word: "10 - 8", type: "low" },
    { word: "4 x 4", type: "low" },
    { word: "13 + 6", type: "low" },
    { word: "25 - 5", type: "low" },
    { word: "2 x 8", type: "low" },
    { word: "9 + 5", type: "low" },
    { word: "16 / 4", type: "low" },
    { word: "22 - 2", type: "low" },
    { word: "5 x 5", type: "low" },
    { word: "3 + 9", type: "low" },
    { word: "14 - 4", type: "low" },
    { word: "2 x 9", type: "low" },
    { word: "6 + 12", type: "low" },
    { word: "10 x 1", type: "low" },
    { word: "30 / 3", type: "low" },

    // --- MID (Médio) ---
    { word: "15 + 15", type: "mid" },
    { word: "45 - 10", type: "mid" },
    { word: "7 x 6", type: "mid" },
    { word: "25 + 24", type: "mid" },
    { word: "33 + 12", type: "mid" },
    { word: "50 - 25", type: "mid" },
    { word: "8 x 4", type: "mid" },
    { word: "12 x 3", type: "mid" },
    { word: "60 / 2", type: "mid" },
    { word: "35 + 15", type: "mid" },
    { word: "42 - 12", type: "mid" },
    { word: "9 x 4", type: "mid" },
    { word: "14 + 26", type: "mid" },
    { word: "55 - 15", type: "mid" },
    { word: "7 x 5", type: "mid" },
    { word: "80 / 4", type: "mid" },
    { word: "18 + 18", type: "mid" },
    { word: "48 - 18", type: "mid" },
    { word: "6 x 8", type: "mid" },
    { word: "21 + 21", type: "mid" },
    { word: "100 / 5", type: "mid" },
    { word: "36 + 14", type: "mid" },
    { word: "65 - 20", type: "mid" },
    { word: "4 x 12", type: "mid" },
    { word: "13 x 2", type: "mid" },
    { word: "27 + 13", type: "mid" },
    { word: "90 - 45", type: "mid" },
    { word: "7 x 4", type: "mid" },
    { word: "32 + 18", type: "mid" },
    { word: "40 / 8", type: "mid" },
    { word: "11 x 4", type: "mid" },
    { word: "29 + 11", type: "mid" },
    { word: "58 - 28", type: "mid" },

    // --- HIGH (Difícil) ---
    { word: "80 - 10", type: "high" },
    { word: "9 x 9", type: "high" },
    { word: "55 + 20", type: "high" },
    { word: "100 - 30", type: "high" },
    { word: "4 x 15", type: "high" },
    { word: "12 x 6", type: "high" },
    { word: "75 + 25", type: "high" },
    { word: "150 / 3", type: "high" },
    { word: "8 x 8", type: "high" },
    { word: "99 - 44", type: "high" },
    { word: "13 x 4", type: "high" },
    { word: "45 + 45", type: "high" },
    { word: "7 x 12", type: "high" },
    { word: "120 / 4", type: "high" },
    { word: "66 + 33", type: "high" },
    { word: "200 - 120", type: "high" },
    { word: "14 x 3", type: "high" },
    { word: "85 - 25", type: "high" },
    { word: "9 x 7", type: "high" },
    { word: "11 x 8", type: "high" },
    { word: "25 x 3", type: "high" },
    { word: "18 x 2", type: "high" },
    { word: "100 / 4", type: "high" },
    { word: "47 + 33", type: "high" },
    { word: "110 - 55", type: "high" },
    { word: "15 x 5", type: "high" },
    { word: "8 x 9", type: "high" },
    { word: "72 / 8", type: "high" },
    { word: "38 + 42", type: "high" },
    { word: "95 - 15", type: "high" },
    { word: "6 x 15", type: "high" },
    { word: "125 / 5", type: "high" },
    { word: "17 x 2", type: "high" },
    { word: "49 + 51", type: "high" }
];

let currentScore = 0;
let currentLives = 3;
let currentWordObj = null;
let timerInterval;
let timeLeft = 100;
let gameSpeed = 5000;
let isPlaying = false;
let startTime;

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
    gameSpeed = 10000;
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
    setTimeout(() => wordBox.classList.add('active'), 50);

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
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleError();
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
        if (gameSpeed > 1200) gameSpeed -= 50;
        nextWord();
    } else {
        handleError();
    }
}

function handleError() {
    currentLives--;
    livesEl.innerText = currentLives;
    conveyorBelt.classList.add('wrong-flash');
    setTimeout(() => conveyorBelt.classList.remove('wrong-flash'), 200);
    if (currentLives <= 0) endGame();
    else setTimeout(nextWord, 500);
}

function endGame() {
    isPlaying = false;
    clearInterval(timerInterval);
    const durationHours = (Date.now() - startTime) / 1000 / 3600;
    saveGameDataToDB('matematica', currentScore, durationHours);
    finalInfoEl.innerHTML = `Pontuação Final: ${currentScore}`;
    gameOverScreen.classList.remove('hidden');
}

function voltarMenu() {
    window.location.href = "../../index.html";
}

async function saveGameDataToDB(gameType, score, durationHours) {
    const token = localStorage.getItem("authToken");
    if (!token) return;
    try {
        await fetch("https://site-gamificadoback-cliente.onrender.com/stats/update", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ gameType, score, duration: durationHours })
        });
    } catch (e) { console.error("Erro ao guardar dados:", e); }
}