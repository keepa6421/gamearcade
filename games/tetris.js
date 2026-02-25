window.arcade_games['tetris'] = {
    init: function (mount) {
        const COLS = 10, ROWS = 20;
        let grid = Array(ROWS).fill(0).map(() => Array(COLS).fill(0));
        let piece, score = 0, over = false, interval;
        const shapes = [
            [[1, 1, 1, 1]], [[1, 1], [1, 1]], [[0, 1, 0], [1, 1, 1]], [[1, 1, 0], [0, 1, 1]], [[0, 1, 1], [1, 1, 0]], [[1, 0, 0], [1, 1, 1]], [[0, 0, 1], [1, 1, 1]]
        ];
        const start = () => {
            mount.innerHTML = `<div class="text-center"><div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Score: ${score}</div><div id="tetris-grid" class="grid grid-cols-10 gap-px bg-white/5 p-1 border border-white/20 mx-auto w-fit" style="width: 200px; height: 400px;"></div>${over ? '<button id="res" class="mt-4 btn-primary px-8 py-2 text-[10px]">REBOOT</button>' : ''}</div>`;
            if (over) mount.querySelector('#res').onclick = start;
            grid = Array(ROWS).fill(0).map(() => Array(COLS).fill(0));
            score = 0; over = false; spawn();
            if (interval) clearInterval(interval);
            interval = setInterval(tick, 500); render();
        };
        const spawn = () => {
            piece = { s: shapes[Math.floor(Math.random() * shapes.length)], x: 3, y: 0 };
            if (collide(0, 0)) { over = true; clearInterval(interval); render(); }
        };
        const collide = (dx, dy, s = piece.s) => {
            for (let r = 0; r < s.length; r++) for (let c = 0; c < s[r].length; c++) {
                if (s[r][c]) {
                    let nx = piece.x + c + dx, ny = piece.y + r + dy;
                    if (nx < 0 || nx >= COLS || ny >= ROWS || (ny >= 0 && grid[ny][nx])) return true;
                }
            }
            return false;
        };
        const tick = () => {
            if (collide(0, 1)) {
                piece.s.forEach((r, ri) => r.forEach((v, ci) => { if (v) grid[piece.y + ri][piece.x + ci] = 1; }));
                grid = grid.filter(r => r.some(v => v === 0));
                while (grid.length < ROWS) { grid.unshift(Array(COLS).fill(0)); score += 100; }
                spawn();
            } else piece.y++;
            render();
        };
        const render = () => {
            const g = mount.querySelector('#tetris-grid'); if (!g) return;
            let cur = JSON.parse(JSON.stringify(grid));
            if (piece) piece.s.forEach((r, ri) => r.forEach((v, ci) => { if (v) cur[piece.y + ri][piece.x + ci] = 2; }));
            g.innerHTML = cur.flat().map(v => `<div class="w-full h-full ${v ? (v === 2 ? 'bg-blue-400 shadow-[inset_0_0_5px_#fff]' : 'bg-blue-800 border border-white/5') : 'bg-white/5'}"></div>`).join('');
        };
        window.onkeydown = (e) => {
            if (e.key === 'ArrowLeft' && !collide(-1, 0)) piece.x--;
            if (e.key === 'ArrowRight' && !collide(1, 0)) piece.x++;
            if (e.key === 'ArrowDown' && !collide(0, 1)) piece.y++;
            if (e.key === 'ArrowUp') {
                let rot = piece.s[0].map((_, i) => piece.s.map(r => r[i]).reverse());
                if (!collide(0, 0, rot)) piece.s = rot;
            }
            render();
        };
        start();
    }
};
