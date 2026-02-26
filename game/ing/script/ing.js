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

// --- BANCO DE PALAVRAS (ENGLISH) ---
const wordsDb = [
    // NOUNS (Substantivos)
    { word: "Car", type: "noun" },
    { word: "House", type: "noun" },
    { word: "Dog", type: "noun" },
    { word: "Book", type: "noun" },
    { word: "Computer", type: "noun" },
    { word: "Teacher", type: "noun" },
    { word: "City", type: "noun" },
    { word: "Tree", type: "noun" },
    { word: "Mountain", type: "noun" },
    { word: "Friend", type: "noun" },
    { word: "Ocean", type: "noun" },
    { word: "Cloud", type: "noun" },
    { word: "Bread", type: "noun" },
    { word: "Watch", type: "noun" },
    { word: "Window", type: "noun" },
    { word: "School", type: "noun" },
    { word: "Market", type: "noun" },
    { word: "Phone", type: "noun" },
    { word: "Child", type: "noun" },
    { word: "Garden", type: "noun" },
    { word: "Music", type: "noun" },
    { word: "Bird", type: "noun" },
    { word: "Road", type: "noun" },
    { word: "Money", type: "noun" },
    { word: "Coffee", type: "noun" },
    { word: "Shirt", type: "noun" },
    { word: "Table", type: "noun" },
    { word: "River", type: "noun" },
    { word: "Forest", type: "noun" },
    { word: "Chair", type: "noun" },
    { word: "Kitchen", type: "noun" },
    { word: "Bottle", type: "noun" },
    { word: "Fire", type: "noun" },

    // VERBS (Verbos)
    { word: "Run", type: "verb" },
    { word: "Eat", type: "verb" },
    { word: "Sleep", type: "verb" },
    { word: "Study", type: "verb" },
    { word: "Play", type: "verb" },
    { word: "Work", type: "verb" },
    { word: "Speak", type: "verb" },
    { word: "Drink", type: "verb" },
    { word: "Write", type: "verb" },
    { word: "Read", type: "verb" },
    { word: "Jump", type: "verb" },
    { word: "Think", type: "verb" },
    { word: "Walk", type: "verb" },
    { word: "Drive", type: "verb" },
    { word: "Cook", type: "verb" },
    { word: "Build", type: "verb" },
    { word: "Clean", type: "verb" },
    { word: "Open", type: "verb" },
    { word: "Close", type: "verb" },
    { word: "Listen", type: "verb" },
    { word: "Watch", type: "verb" },
    { word: "Dance", type: "verb" },
    { word: "Sing", type: "verb" },
    { word: "Laugh", type: "verb" },
    { word: "Smile", type: "verb" },
    { word: "Fly", type: "verb" },
    { word: "Travel", type: "verb" },
    { word: "Buy", type: "verb" },
    { word: "Sell", type: "verb" },
    { word: "Find", type: "verb" },
    { word: "Lose", type: "verb" },
    { word: "Wait", type: "verb" },
    { word: "Help", type: "verb" },

    // ADJECTIVES (Adjetivos)
    { word: "Happy", type: "adjective" },
    { word: "Big", type: "adjective" },
    { word: "Fast", type: "adjective" },
    { word: "Beautiful", type: "adjective" },
    { word: "Red", type: "adjective" },
    { word: "Cold", type: "adjective" },
    { word: "Small", type: "adjective" },
    { word: "Smart", type: "adjective" },
    { word: "Hot", type: "adjective" },
    { word: "Sad", type: "adjective" },
    { word: "Strong", type: "adjective" },
    { word: "Weak", type: "adjective" },
    { word: "Tall", type: "adjective" },
    { word: "Short", type: "adjective" },
    { word: "Heavy", type: "adjective" },
    { word: "Light", type: "adjective" },
    { word: "Expensive", type: "adjective" },
    { word: "Cheap", type: "adjective" },
    { word: "Old", type: "adjective" },
    { word: "Young", type: "adjective" },
    { word: "New", type: "adjective" },
    { word: "Angry", type: "adjective" },
    { word: "Brave", type: "adjective" },
    { word: "Calm", type: "adjective" },
    { word: "Dirty", type: "adjective" },
    { word: "Clean", type: "adjective" },
    { word: "Hard", type: "adjective" },
    { word: "Soft", type: "adjective" },
    { word: "Sweet", type: "adjective" },
    { word: "Sour", type: "adjective" },
    { word: "Rich", type: "adjective" },
    { word: "Poor", type: "adjective" },
    { word: "Quiet", type: "adjective" },
    { word: "Loud", type: "adjective" }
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
    timerBar.style.backgroundColor = '#2980b9'; // Azul

    clearInterval(timerInterval);
    const tickRate = 20;
    const decrement = 100 / (gameSpeed / tickRate);

    timerInterval = setInterval(() => {
        timeLeft -= decrement;
        timerBar.style.width = timeLeft + '%';

        if (timeLeft < 30) timerBar.style.backgroundColor = '#e74c3c';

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

    // SALVA COMO 'ingles'
    saveGameDataToDB('ingles', currentScore, durationHours);

    finalInfoEl.innerHTML = `Score: ${currentScore} <br> Time: ${durationString}`;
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
        console.log("English stats saved!");
    } catch (error) {
        console.error("Error saving stats:", error);
    }
}