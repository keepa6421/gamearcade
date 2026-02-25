window.arcade_games['ttt'] = {
    init: function (mount) {
        let board = Array(9).fill(null), isX = true, winner = null;
        mount.innerHTML = `
            <div class="text-center">
                <div class="grid grid-cols-3 gap-2 mx-auto w-64" id="board">
                    ${Array(9).fill(0).map((_, i) => `<div class="w-20 h-20 bg-white/5 border border-white/10 flex items-center justify-center text-5xl font-black cursor-pointer hover:bg-white/10 transition-all text-[#00d2ff]" data-i="${i}"></div>`).join('')}
                </div>
                <div id="stat" class="mt-8 text-[10px] font-black uppercase tracking-[5px] text-white/40">Turn: <span class="text-[#00d2ff]">X</span></div>
                <button id="res" class="hidden mt-6 btn-primary px-8 py-2 text-[10px]">REBOOT MATCH</button>
            </div>`;

        const cells = mount.querySelectorAll('[data-i]'), stat = mount.querySelector('#stat'), res = mount.querySelector('#res');

        const checkWin = (b) => {
            const wins = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
            for (let [a, bIndex, c] of wins) {
                if (b[a] && b[a] === b[bIndex] && b[a] === b[c]) return b[a];
            }
            return b.includes(null) ? null : 'Draw';
        };

        const move = (i) => {
            if (board[i] || winner) return;
            board[i] = isX ? 'X' : 'O';
            cells[i].innerText = board[i];
            cells[i].classList.add(isX ? 'text-[#00d2ff]' : 'text-pink-500');
            isX = !isX;
            winner = checkWin(board);

            if (winner) {
                stat.innerHTML = winner === 'Draw' ? 'NEUTRAL DRAW' : `<span class="${winner === 'X' ? 'text-[#00d2ff]' : 'text-pink-500'}">${winner}</span> DOMINATION`;
                res.classList.remove('hidden');
            } else {
                stat.innerHTML = `Turn: <span class="${isX ? 'text-[#00d2ff]' : 'text-pink-500'}">${isX ? 'X' : 'O'}</span>`;
                if (!isX) setTimeout(ai, 400);
            }
        };

        const ai = () => {
            if (winner) return;
            // 1. Can AI (O) win?
            for (let i = 0; i < 9; i++) {
                if (!board[i]) {
                    board[i] = 'O';
                    if (checkWin(board) === 'O') { move(i); return; }
                    board[i] = null;
                }
            }
            // 2. Block Player (X) win?
            for (let i = 0; i < 9; i++) {
                if (!board[i]) {
                    board[i] = 'X';
                    if (checkWin(board) === 'X') { board[i] = null; move(i); return; }
                    board[i] = null;
                }
            }
            // 3. Random
            const moves = board.map((v, i) => v === null ? i : null).filter(v => v !== null);
            if (moves.length) move(moves[Math.floor(Math.random() * moves.length)]);
        };

        cells.forEach(c => c.onclick = () => isX && !winner && move(parseInt(c.dataset.i)));
        res.onclick = () => {
            board.fill(null);
            cells.forEach(c => { c.innerText = ''; c.classList.remove('text-pink-500', 'text-[#00d2ff]'); });
            winner = null; isX = true;
            stat.innerHTML = 'Turn: <span class="text-[#00d2ff]">X</span>';
            res.classList.add('hidden');
        };
    }
};
