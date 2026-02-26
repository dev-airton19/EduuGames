// script.js - DASHBOARD FLIP (SEM TÍTULOS)

document.addEventListener("DOMContentLoaded", () => {
    
    // --- GRID DE FUNDO ANIMADO ---
    const gridContainer = document.getElementById('background-grid');
    function createGrid() {
        if (!gridContainer) return;
        gridContainer.innerHTML = '';
        const tileSize = 80;
        const cols = Math.ceil(window.innerWidth / tileSize);
        const rows = Math.ceil(window.innerHeight / tileSize);
        const totalTiles = cols * rows;
        gridContainer.style.width = `${cols * tileSize}px`;
        gridContainer.style.height = `${rows * tileSize}px`;

        for (let i = 0; i < totalTiles; i++) {
            const tile = document.createElement('div');
            tile.classList.add('grid-tile');
            tile.style.width = `${tileSize}px`;
            tile.style.height = `${tileSize}px`;
            tile.addEventListener('mouseenter', () => tile.classList.add('active'));
            tile.addEventListener('mouseleave', () => setTimeout(() => tile.classList.remove('active'), 100));
            gridContainer.appendChild(tile);
        }
    }
    createGrid();
    window.addEventListener('resize', () => setTimeout(createGrid, 200));

    // --- NAVEGAÇÃO DOS JOGOS ---
    const subjects = [
        { id: "btn-matematica", url: "game/mat/matematica.html" },
        { id: "btn-historia", url: "game/his/historia.html" },
        { id: "btn-computacao", url: "game/com/computacao.html" },
        { id: "btn-portugues", url: "game/por/portugues.html" },
        { id: "btn-ingles", url: "game/ing/ingles.html" },
        { id: "btn-geografia", url: "game/geo/geografia.html" },
        { id: "btn-ciencias", url: "game/cie/ciencias.html" }
    ];

    subjects.forEach(sub => {
        const btn = document.getElementById(sub.id);
        if (btn) {
            btn.addEventListener("click", () => {
                window.location.href = sub.url;
            });
        }
    });
});