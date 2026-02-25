window.arcade_games['connect4'] = {
    init: function (mount) {
        let grid = Array(6).fill(0).map(() => Array(7).fill(0));
        let turn = 1, over = false, msg = 'Player 1 Turn';

        const render = () => {
            mount.innerHTML = `
                <div class="text-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">${msg}</div>
                    <div class="grid grid-cols-7 gap-2 bg-blue-900/10 p-4 rounded-2xl border border-white/10 mx-auto w-fit shadow-2xl">
                        ${grid.map((r, ri) => r.map((c, ci) => `
                            <div class="w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/5 cursor-pointer flex items-center justify-center transition-all 
                                ${c === 1 ? 'bg-pink-600 shadow-[0_0_15px_#db2777] border-pink-400' : (c === 2 ? 'bg-[#00d2ff] shadow-[0_0_15px_#00d2ff] border-blue-400' : 'bg-white/5 hover:bg-white/10')}" 
                                data-c="${ci}">
                                <div class="w-2/3 h-2/3 rounded-full border border-white/10 opacity-30"></div>
                            </div>
                        `).join('')).join('')}
                    </div>
                    ${over ? `<button id="res" class="mt-8 btn-primary px-10 py-2 text-[10px] tracking-widest">REINITIALIZE BOARD</button>` : ''}
                </div>`;

            mount.querySelectorAll('[data-c]').forEach(slot => {
                slot.onclick = () => drop(parseInt(slot.dataset.c));
            });
            if (over) mount.querySelector('#res').onclick = start;
        };

        const drop = (c) => {
            if (over) return;
            for (let r = 5; r >= 0; r--) {
                if (grid[r][c] === 0) {
                    grid[r][c] = turn;
                    if (checkWin(r, c)) {
                        over = true;
                        msg = `Player ${turn} Decimation!`;
                    } else if (grid.flat().every(v => v !== 0)) {
                        over = true;
                        msg = 'Stalemate Detected';
                    } else {
                        turn = turn === 1 ? 2 : 1;
                        msg = `Player ${turn} Turn`;
                    }
                    render();
                    return;
                }
            }
        };

        const checkWin = (r, c) => {
            const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
            for (const [dr, dc] of dirs) {
                let count = 1;
                for (const d of [1, -1]) {
                    let nr = r + dr * d, nc = c + dc * d;
                    while (nr >= 0 && nr < 6 && nc >= 0 && nc < 7 && grid[nr][nc] === turn) {
                        count++;
                        nr += dr * d;
                        nc += dc * d;
                    }
                }
                if (count >= 4) return true;
            }
            return false;
        };

        const start = () => { grid = Array(6).fill(0).map(() => Array(7).fill(0)); turn = 1; over = false; msg = 'Player 1 Turn'; render(); };
        start();
    }
};
