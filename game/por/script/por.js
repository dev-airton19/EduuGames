/* --- Grid de Fundo (Adicionado do Mat.js) --- */
const gridContainer = document.getElementById('background-grid');
const tileSize = 80;

function createGrid() {
    if (!gridContainer) return; // Segurança caso o ID não exista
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

// --- BANCO DE PALAVRAS (Você pode adicionar mais aqui) ---
const wordsDb = [
    // --- SUBSTANTIVOS (40 itens) ---
    { word: "Cachorro", type: "substantivo" },
    { word: "Mesa", type: "substantivo" },
    { word: "Felicidade", type: "substantivo" },
    { word: "Brasil", type: "substantivo" },
    { word: "Computador", type: "substantivo" },
    { word: "Lápis", type: "substantivo" },
    { word: "Cidade", type: "substantivo" },
    { word: "Montanha", type: "substantivo" },
    { word: "Astronauta", type: "substantivo" },
    { word: "Livro", type: "substantivo" },
    { word: "Nuvem", type: "substantivo" },
    { word: "Oceano", type: "substantivo" },
    { word: "Professor", type: "substantivo" },
    { word: "Criança", type: "substantivo" },
    { word: "Telefone", type: "substantivo" },
    { word: "Floresta", type: "substantivo" },
    { word: "Coração", type: "substantivo" },
    { word: "Dinheiro", type: "substantivo" },
    { word: "Janela", type: "substantivo" },
    { word: "Universo", type: "substantivo" },
    { word: "Bicicleta", type: "substantivo" },
    { word: "Relógio", type: "substantivo" },
    { word: "Sapato", type: "substantivo" },
    { word: "Sorvete", type: "substantivo" },
    { word: "Estrela", type: "substantivo" },
    { word: "Avião", type: "substantivo" },
    { word: "Guitarra", type: "substantivo" },
    { word: "Vulcão", type: "substantivo" },
    { word: "Espelho", type: "substantivo" },
    { word: "Pássaro", type: "substantivo" },
    { word: "Castelo", type: "substantivo" },
    { word: "Foguete", type: "substantivo" },
    { word: "Jardim", type: "substantivo" },
    { word: "Escola", type: "substantivo" },
    { word: "Trabalho", type: "substantivo" },
    { word: "Cinema", type: "substantivo" },
    { word: "Energia", type: "substantivo" },
    { word: "Liberdade", type: "substantivo" },
    { word: "História", type: "substantivo" },
    { word: "Inverno", type: "substantivo" },

    // --- VERBOS (40 itens) ---
    { word: "Correr", type: "verbo" },
    { word: "Pular", type: "verbo" },
    { word: "Estudar", type: "verbo" },
    { word: "Amar", type: "verbo" },
    { word: "Escrever", type: "verbo" },
    { word: "Sorrir", type: "verbo" },
    { word: "Cantar", type: "verbo" },
    { word: "Dançar", type: "verbo" },
    { word: "Viajar", type: "verbo" },
    { word: "Comer", type: "verbo" },
    { word: "Beber", type: "verbo" },
    { word: "Dormir", type: "verbo" },
    { word: "Trabalhar", type: "verbo" },
    { word: "Pensar", type: "verbo" },
    { word: "Ouvir", type: "verbo" },
    { word: "Olhar", type: "verbo" },
    { word: "Falar", type: "verbo" },
    { word: "Dirigir", type: "verbo" },
    { word: "Comprar", type: "verbo" },
    { word: "Vender", type: "verbo" },
    { word: "Ajudar", type: "verbo" },
    { word: "Brincar", type: "verbo" },
    { word: "Cozinhar", type: "verbo" },
    { word: "Limpar", type: "verbo" },
    { word: "Desenhar", type: "verbo" },
    { word: "Nadar", type: "verbo" },
    { word: "Voar", type: "verbo" },
    { word: "Lutar", type: "verbo" },
    { word: "Ganhar", type: "verbo" },
    { word: "Perder", type: "verbo" },
    { word: "Abrir", type: "verbo" },
    { word: "Fechar", type: "verbo" },
    { word: "Partir", type: "verbo" },
    { word: "Chegar", type: "verbo" },
    { word: "Acreditar", type: "verbo" },
    { word: "Esquecer", type: "verbo" },
    { word: "Lembrar", type: "verbo" },
    { word: "Sentir", type: "verbo" },
    { word: "Criar", type: "verbo" },
    { word: "Destruir", type: "verbo" },

    // --- ADJETIVOS (40 itens) ---
    { word: "Bonito", type: "adjetivo" },
    { word: "Rápido", type: "adjetivo" },
    { word: "Verde", type: "adjetivo" },
    { word: "Inteligente", type: "adjetivo" },
    { word: "Gelado", type: "adjetivo" },
    { word: "Longo", type: "adjetivo" },
    { word: "Forte", type: "adjetivo" },
    { word: "Pequeno", type: "adjetivo" },
    { word: "Grande", type: "adjetivo" },
    { word: "Quente", type: "adjetivo" },
    { word: "Brilhante", type: "adjetivo" },
    { word: "Escuro", type: "adjetivo" },
    { word: "Triste", type: "adjetivo" },
    { word: "Alegre", type: "adjetivo" },
    { word: "Antigo", type: "adjetivo" },
    { word: "Novo", type: "adjetivo" },
    { word: "Caro", type: "adjetivo" },
    { word: "Barato", type: "adjetivo" },
    { word: "Difícil", type: "adjetivo" },
    { word: "Fácil", type: "adjetivo" },
    { word: "Corajoso", type: "adjetivo" },
    { word: "Calmo", type: "adjetivo" },
    { word: "Barulhento", type: "adjetivo" },
    { word: "Pesado", type: "adjetivo" },
    { word: "Leve", type: "adjetivo" },
    { word: "Macio", type: "adjetivo" },
    { word: "Duro", type: "adjetivo" },
    { word: "Doce", type: "adjetivo" },
    { word: "Salgado", type: "adjetivo" },
    { word: "Rico", type: "adjetivo" },
    { word: "Pobre", type: "adjetivo" },
    { word: "Famoso", type: "adjetivo" },
    { word: "Elegante", type: "adjetivo" },
    { word: "Sujo", type: "adjetivo" },
    { word: "Limpo", type: "adjetivo" },
    { word: "Lento", type: "adjetivo" },
    { word: "Curto", type: "adjetivo" },
    { word: "Mágico", type: "adjetivo" },
    { word: "Perigoso", type: "adjetivo" },
    { word: "Seguro", type: "adjetivo" }
];

// --- VARIÁVEIS DO JOGO ---
let currentScore = 0;
let currentLives = 3;
let currentWordObj = null;
let gameInterval;
let timerInterval;
let timeLeft = 100; // porcentagem
let gameSpeed = 5000; // ms para responder
let isPlaying = false;
let startTime; // NOVO: Tempo inicial para cálculo de duração

// --- ELEMENTOS DOM ---
const wordBox = document.getElementById('word-box');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const timerBar = document.getElementById('timer-bar');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const finalInfoEl = document.getElementById('final-info'); // NOVO: Elemento para exibir score e tempo
const conveyorBelt = document.getElementById('conveyor-belt');

function startGame() {
    // Resetar variáveis
    currentScore = 0;
    currentLives = 3;
    gameSpeed = 5000;
    scoreEl.innerText = currentScore;
    livesEl.innerText = currentLives;
    startTime = Date.now(); // NOVO: Marca o tempo de início

    // UI Toggle
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    isPlaying = true;

    nextWord();
}

function nextWord() {
    if (!isPlaying) return;

    // Escolher palavra aleatória
    const randomIndex = Math.floor(Math.random() * wordsDb.length);
    currentWordObj = wordsDb[randomIndex];

    // Atualizar UI
    wordBox.innerText = currentWordObj.word;
    wordBox.classList.remove('active');

    // Pequeno delay para animação de "pop"
    setTimeout(() => {
        wordBox.classList.add('active');
    }, 50);

    // Resetar Timer
    timeLeft = 100;
    timerBar.style.width = '100%';
    timerBar.style.backgroundColor = '#27ae60';

    // Iniciar Contagem
    clearInterval(timerInterval);
    const tickRate = 20; // atualizar a cada 20ms
    const decrement = 100 / (gameSpeed / tickRate);

    timerInterval = setInterval(() => {
        timeLeft -= decrement;
        timerBar.style.width = timeLeft + '%';

        // Mudar cor da barra se estiver acabando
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

    clearInterval(timerInterval); // Pausa o timer atual

    if (type === currentWordObj.type) {
        // ACERTOU
        currentScore += 10;
        scoreEl.innerText = currentScore;

        // Feedback Visual
        conveyorBelt.classList.add('correct-flash');
        setTimeout(() => conveyorBelt.classList.remove('correct-flash'), 200);

        // Aumentar dificuldade (diminuir tempo em 50ms a cada acerto, limite 1s)
        if (gameSpeed > 1000) gameSpeed -= 50;

        nextWord();
    } else {
        // ERROU
        handleError("erro");
    }
}

function handleError(reason) {
    currentLives--;
    livesEl.innerText = currentLives;

    // Feedback Visual
    conveyorBelt.classList.add('wrong-flash');
    setTimeout(() => conveyorBelt.classList.remove('wrong-flash'), 200);

    if (currentLives <= 0) {
        endGame();
    } else {
        // Dá um tempinho para o jogador respirar antes da próxima
        setTimeout(nextWord, 500);
    }
}

function endGame() {
    isPlaying = false;
    clearInterval(timerInterval);

    // --- NOVO: CÁLCULO DE TEMPO E REGISTRO DE SCORE ---
    const endTime = Date.now();
    const durationMs = endTime - startTime;

    // Converte para decimal para salvar (horas)
    const durationHours = durationMs / 1000 / 60 / 60;

    // Converte para String Legível para exibir (ex: 1m 20s)
    const totalSeconds = Math.floor(durationMs / 1000);
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    const durationString = `${m} min ${s} s`;

    saveGameDataToDB('portugues', currentScore, durationHours);

    // Atualiza a tela de Game Over
    finalInfoEl.innerHTML = `Pontuação Final: ${currentScore} <br> Tempo: ${durationString}`;
    gameOverScreen.classList.remove('hidden');
}

// NOVO: Função para Voltar ao Dashboard
function goToDashboard() {
    window.location.href = "../../index.html";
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