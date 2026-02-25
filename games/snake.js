window.arcade_games['snake'] = {
    init: function (mount) {
        const size = 20;
        let snake = [{ x: 10, y: 10 }], food = { x: 5, y: 5 }, dir = { x: 0, y: 0 }, nextDir = { x: 0, y: 0 }, score = 0, over = false, speed = 150;
        let interval;

        const render = () => {
            mount.innerHTML = `
                <div class="flex flex-col items-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Score: ${score}</div>
                    <div id="snake-grid" class="relative bg-white/5 border border-white/10 rounded overflow-hidden" style="width: 300px; height: 300px; display: grid; grid-template-columns: repeat(${size}, 1fr);">
                        ${Array(size * size).fill(0).map((_, i) => {
                const x = i % size, y = Math.floor(i / size);
                const isSnake = snake.some(s => s.x === x && s.y === y);
                const isFood = food.x === x && food.y === y;
                const isHead = snake[0].x === x && snake[0].y === y;
                return `<div class="w-full h-full ${isSnake ? (isHead ? 'bg-[#00d2ff] shadow-[0_0_10px_#00d2ff] z-10' : 'bg-blue-800/50') : ''} ${isFood ? 'bg-pink-500 shadow-[0_0_15px_#ec4899] animate-pulse rounded-full border-2 border-white/20' : ''}"></div>`;
            }).join('')}
                    </div>
                    <div class="mt-6 text-[9px] text-white/20 uppercase tracking-[3px] font-bold">Terminal Control: ARROW KEYS</div>
                    ${over ? `<div class="mt-4 text-xl font-black neon-text italic uppercase animate-bounce">System Crash</div><button id="res" class="mt-4 btn-primary px-8 py-2 text-[10px]">REBOOT</button>` : ''}
                </div>`;
            if (over) mount.querySelector('#res').onclick = start;
        };

        const start = () => {
            snake = [{ x: 10, y: 10 }]; food = { x: 5, y: 5 }; dir = { x: 1, y: 0 }; nextDir = { x: 1, y: 0 }; score = 0; over = false; speed = 150;
            if (interval) clearInterval(interval);
            interval = setInterval(tick, speed);
            render();
        };

        const tick = () => {
            if (over) return;
            dir = nextDir;
            const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

            if (head.x < 0 || head.x >= size || head.y < 0 || head.y >= size || snake.some(s => s.x === head.x && s.y === head.y)) {
                over = true; clearInterval(interval); render(); return;
            }

            snake.unshift(head);
            if (head.x === food.x && head.y === food.y) {
                score += 10;
                // Increase speed
                speed = Math.max(50, speed - 2);
                clearInterval(interval);
                interval = setInterval(tick, speed);

                // Spawn food not on snake
                let newFood;
                while (!newFood || snake.some(s => s.x === newFood.x && s.y === newFood.y)) {
                    newFood = { x: Math.floor(Math.random() * size), y: Math.floor(Math.random() * size) };
                }
                food = newFood;
            } else {
                snake.pop();
            }
            render();
        };

        window.onkeydown = (e) => {
            if (e.key === 'ArrowUp' && dir.y === 0) nextDir = { x: 0, y: -1 };
            if (e.key === 'ArrowDown' && dir.y === 0) nextDir = { x: 0, y: 1 };
            if (e.key === 'ArrowLeft' && dir.x === 0) nextDir = { x: -1, y: 0 };
            if (e.key === 'ArrowRight' && dir.x === 0) nextDir = { x: 1, y: 0 };
        };

        start();
    }
};
