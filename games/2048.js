window.arcade_games['2048'] = {
    init: function (mount) {
        let grid = Array(4).fill(0).map(() => Array(4).fill(0));
        let score = 0, over = false;

        const addTile = () => {
            let empty = [];
            for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (grid[r][c] === 0) empty.push({ r, c });
            if (empty.length) {
                let { r, c } = empty[Math.floor(Math.random() * empty.length)];
                grid[r][c] = Math.random() < 0.9 ? 2 : 4;
            }
        };

        const render = () => {
            mount.innerHTML = `
                <div class="flex flex-col items-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Score: ${score}</div>
                    <div class="grid grid-cols-4 gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                        ${grid.flat().map(v => `
                            <div class="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded font-black text-xl transition-all duration-100 ${v ? 'bg-blue-500/20 text-[#00d2ff] border border-[#00d2ff]/30 shadow-[inset_0_0_10px_rgba(0,210,255,0.2)]' : 'bg-white/5 text-transparent border border-white/5'}">
                                ${v || ''}
                            </div>
                        `).join('')}
                    </div>
                    ${over ? `<div class="mt-6 text-xl font-black neon-text italic uppercase animate-pulse">Critical Failure</div><button id="res" class="mt-4 btn-primary px-8 py-2 text-[10px]">REBOOT SYSTEM</button>` : ''}
                </div>`;
            if (over) mount.querySelector('#res').onclick = start;
        };

        const slide = (row) => {
            let res = row.filter(v => v !== 0);
            for (let i = 0; i < res.length - 1; i++) {
                if (res[i] === res[i + 1]) {
                    res[i] *= 2;
                    score += res[i];
                    res.splice(i + 1, 1);
                }
            }
            while (res.length < 4) res.push(0);
            return res;
        };

        const move = (dir) => {
            if (over) return;
            let old = JSON.stringify(grid);
            if (dir === 'left') grid = grid.map(r => slide(r));
            if (dir === 'right') grid = grid.map(r => slide([...r].reverse()).reverse());
            if (dir === 'up') {
                for (let c = 0; c < 4; c++) {
                    let col = slide([grid[0][c], grid[1][c], grid[2][c], grid[3][c]]);
                    for (let r = 0; r < 4; r++) grid[r][c] = col[r];
                }
            }
            if (dir === 'down') {
                for (let c = 0; c < 4; c++) {
                    let col = slide([grid[3][c], grid[2][c], grid[1][c], grid[0][c]]).reverse();
                    for (let r = 0; r < 4; r++) grid[r][c] = col[r];
                }
            }
            if (old !== JSON.stringify(grid)) { addTile(); checkOver(); render(); }
        };

        const checkOver = () => {
            if (grid.flat().includes(0)) return;
            for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
                if (c < 3 && grid[r][c] === grid[r][c + 1]) return;
                if (r < 3 && grid[r][c] === grid[r + 1][c]) return;
            }
            over = true;
        };

        const start = () => { grid = Array(4).fill(0).map(() => Array(4).fill(0)); score = 0; over = false; addTile(); addTile(); render(); };
        window.onkeydown = (e) => {
            if (e.key === 'ArrowLeft') move('left');
            if (e.key === 'ArrowRight') move('right');
            if (e.key === 'ArrowUp') move('up');
            if (e.key === 'ArrowDown') move('down');
        };
        start();
    }
};
