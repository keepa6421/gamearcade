window.arcade_games['minesweeper'] = {
    init: function (mount) {
        const S = 10, M = 15;
        let b = [], over = false, left = M, first = true;

        const gen = (safeR, safeC) => {
            b = Array(S).fill(0).map(() => Array(S).fill(0).map(() => ({ m: false, r: false, f: false, n: 0 })));
            let p = 0;
            while (p < M) {
                let r = Math.floor(Math.random() * S), c = Math.floor(Math.random() * S);
                // Ensure no mine on first click or its neighbors
                if (!b[r][c].m && (Math.abs(r - safeR) > 1 || Math.abs(c - safeC) > 1)) {
                    b[r][c].m = true; p++;
                }
            }
            for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) {
                if (!b[r][c].m) {
                    let n = 0;
                    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (b[r + i]?.[c + j]?.m) n++;
                    b[r][c].n = n;
                }
            }
        };

        const reveal = (r, c) => {
            if (over || b[r][c]?.f) return;
            if (first) {
                first = false;
                gen(r, c);
            }
            if (b[r][c].r) return;
            b[r][c].r = true;

            if (b[r][c].m) {
                over = true;
                b.flat().forEach(x => { if (x.m) x.r = true; });
                render('CRITICAL BREACH');
                return;
            }

            if (b[r][c].n === 0) {
                for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
                    if (b[r + i]?.[c + j] && !b[r + i][c + j].r) reveal(r + i, c + j);
                }
            }

            if (b.flat().filter(x => !x.m && !x.r).length === 0) {
                over = true;
                render('SECTOR CLEAR');
            } else render();
        };

        const flag = (e, r, c) => {
            e.preventDefault();
            if (over || b[r][c].r) return;
            b[r][c].f = !b[r][c].f;
            left += b[r][c].f ? -1 : 1;
            render();
        };

        const render = (msg = '') => {
            mount.innerHTML = `
                <div class="text-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Threats: ${left}</div>
                    <div class="grid grid-cols-10 gap-1 mx-auto w-fit border border-white/10 p-1 bg-white/5 rounded">
                        ${b.length ? b.map((r, ri) => r.map((cell, ci) => `
                            <div class="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center text-[10px] font-black cursor-pointer transition-all ${cell.r ? (cell.m ? 'bg-red-500 shadow-[0_0_10px_red]' : 'bg-white/10 text-blue-300') : 'bg-white/5 hover:bg-white/15'}" data-r="${ri}" data-c="${ci}">
                                ${cell.r ? (cell.m ? '💣' : cell.n || '') : (cell.f ? '🚩' : '')}
                            </div>
                        `).join('')).join('') : `<div class="w-[310px] h-[310px] flex items-center justify-center text-white/20 text-[10px] uppercase tracking-widest">Initial Scan Ready</div>`}
                    </div>
                    <div class="mt-4 text-xl font-black italic neon-text uppercase tracking-widest h-8">${msg}</div>
                    <button id="res" class="mt-4 btn-primary px-8 py-2 text-[10px] tracking-widest">RESET SCANNER</button>
                </div>`;

            mount.querySelectorAll('[data-r]').forEach(c => {
                c.onclick = () => reveal(parseInt(c.dataset.r), parseInt(c.dataset.c));
                c.oncontextmenu = (e) => flag(e, parseInt(c.dataset.r), parseInt(c.dataset.c));
            });
            mount.querySelector('#res').onclick = start;
        };

        const start = () => { b = []; over = false; left = M; first = true; render(); };
        start();
    }
};
