window.arcade_games['sudoku'] = {
    init: function (mount) {
        let grid = Array(9).fill(0).map(() => Array(9).fill(0)), initial = [], selected = null;

        const isValid = (g, r, c, n) => {
            for (let i = 0; i < 9; i++) if (g[r][i] === n || g[i][c] === n) return false;
            let sr = Math.floor(r / 3) * 3, sc = Math.floor(c / 3) * 3;
            for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (g[sr + i][sc + j] === n) return false;
            return true;
        };

        const solve = (g) => {
            for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
                if (g[r][c] === 0) {
                    let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
                    for (let n of nums) {
                        if (isValid(g, r, c, n)) {
                            g[r][c] = n;
                            if (solve(g)) return true;
                            g[r][c] = 0;
                        }
                    }
                    return false;
                }
            }
            return true;
        };

        const gen = () => {
            grid = Array(9).fill(0).map(() => Array(9).fill(0));
            solve(grid);
            let attempts = 45; // Difficulty
            while (attempts > 0) {
                let r = Math.floor(Math.random() * 9), c = Math.floor(Math.random() * 9);
                if (grid[r][c] !== 0) { grid[r][c] = 0; attempts--; }
            }
            initial = grid.map(r => [...r]);
            render();
        };

        const render = () => {
            mount.innerHTML = `
                <div class="flex flex-col items-center">
                    <div class="grid grid-cols-9 border-2 border-white/20 bg-white/5 p-1 rounded-sm">
                        ${grid.map((r, ri) => r.map((v, ci) => `
                            <div class="w-8 h-8 md:w-10 md:h-10 border border-white/5 flex items-center justify-center cursor-pointer transition-all
                                ${selected?.[0] === ri && selected?.[1] === ci ? 'bg-blue-500/30' : ''} 
                                ${initial[ri][ci] ? 'text-white/40 font-black' : 'text-blue-400 font-bold'}
                                ${ri % 3 === 2 && ri !== 8 ? 'border-b-2 border-b-white/20' : ''}
                                ${ci % 3 === 2 && ci !== 8 ? 'border-r-2 border-r-white/20' : ''}" 
                                data-r="${ri}" data-c="${ci}">${v || ''}</div>
                        `).join('')).join('')}
                    </div>
                    <div class="grid grid-cols-5 gap-2 mt-6">
                        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button class="p-2 bg-white/5 border border-white/10 w-12 h-12 font-bold hover:bg-white/10 active:scale-95 transition-all text-[#00d2ff]" data-n="${n}">${n || '⌫'}</button>`).join('')}
                    </div>
                    <button id="new" class="mt-8 btn-primary px-8 py-2 text-[10px] tracking-widest">GENERATE NEW MATRIX</button>
                    ${checkWin() ? '<div class="mt-4 text-green-400 font-black tracking-widest animate-bounce">PUZZLE SOLVED!</div>' : ''}
                </div>`;

            mount.querySelectorAll('[data-r]').forEach(c => c.onclick = () => {
                const r = parseInt(c.dataset.r), col = parseInt(c.dataset.c);
                if (!initial[r][col]) { selected = [r, col]; render(); }
            });

            mount.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
                if (selected) {
                    const val = parseInt(b.dataset.n);
                    grid[selected[0]][selected[1]] = val;
                    render();
                }
            });

            mount.querySelector('#new').onclick = gen;
        };

        const checkWin = () => {
            if (grid.flat().includes(0)) return false;
            for (let r = 0; r < 9; r++) {
                let row = new Set(grid[r]); if (row.size !== 9) return false;
                let col = new Set(grid.map(row => row[r])); if (col.size !== 9) return false;
            }
            return true;
        };

        gen();
    }
};
