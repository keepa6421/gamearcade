// Global Arcade Store
window.arcade_games = {};

const games_metadata = [
    { id: 'sudoku', name: 'Sudoku', icon: 'grid' },
    { id: 'blackjack', name: 'Blackjack', icon: 'credit-card' },
    { id: 'minesweeper', name: 'Minesweeper', icon: 'bomb' },
    { id: 'solitaire', name: 'Solitaire', icon: 'layout-grid' },
    { id: 'ttt', name: 'Tic-Tac-Toe', icon: 'hash' },
    { id: 'memory', name: 'Memory', icon: 'brain' },
    { id: 'snake', name: 'Snake', icon: 'gamepad-2' },
    { id: '2048', name: '2048', icon: 'binary' },
    { id: 'breakout', name: 'Breakout', icon: 'brick-wall' },
    { id: 'connect4', name: 'Connect 4', icon: 'list-todo' },
    { id: 'pong', name: 'Pong', icon: 'move-vertical' },
    { id: 'flappy', name: 'Flappy Bird', icon: 'bird' },
    { id: 'tetris', name: 'Tetris', icon: 'layout-panel-top' },
    { id: 'whack', name: 'Whack-a-Mole', icon: 'hammer' },
    { id: 'simon', name: 'Simon Says', icon: 'disc' }
];

class ArcadeApp {
    constructor() {
        this.dashboard = document.getElementById('dashboard');
        this.stage = document.getElementById('game-stage');
        this.mount = document.getElementById('game-mount-point');
        this.backBtn = document.getElementById('back-to-hub');
        this.init();
    }

    init() {
        if (!this.dashboard) return;
        this.dashboard.innerHTML = games_metadata.map(g => `
            <div class="game-card glass-panel p-6 group" onclick="arcade.launch('${g.id}')">
                <div class="mb-3 flex justify-center">
                    <i data-lucide="${g.icon}" class="w-8 h-8 text-white/50 group-hover:text-[#00d2ff] transition-colors"></i>
                </div>
                <div class="text-[9px] font-black uppercase tracking-[2px] text-white/40 group-hover:text-white transition-colors">${g.name}</div>
            </div>
        `).join('');
        lucide.createIcons();
        this.backBtn.onclick = () => this.showHub();
    }

    launch(id) {
        this.dashboard.classList.add('hidden');
        this.stage.classList.remove('hidden');
        this.backBtn.classList.remove('hidden');
        this.mount.innerHTML = `<div id="game-root" class="w-full"></div>`;

        const game = window.arcade_games[id];
        if (game && game.init) {
            game.init(document.getElementById('game-root'));
        } else {
            this.mount.innerHTML = `<div class="text-red-500 font-bold uppercase text-[10px] tracking-widest">System Error: ${id.toUpperCase()} Offline or Loading...</div>`;
            console.error(`Game ${id} not found in arcade_games`);
        }
    }

    showHub() {
        this.dashboard.classList.remove('hidden');
        this.stage.classList.add('hidden');
        this.backBtn.classList.add('hidden');
        this.mount.innerHTML = '';
        if (window.onkeydown) window.onkeydown = null;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.arcade = new ArcadeApp();
});
