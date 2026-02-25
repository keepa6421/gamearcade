window.arcade_games['breakout'] = {
    init: function (mount) {
        let canvas, ctx, ball, paddle, bricks = [], score = 0, over = false, ani;
        const BW = 440, BH = 400;

        const renderShell = () => {
            mount.innerHTML = `
                <div class="flex flex-col items-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Integrity Score: ${score}</div>
                    <canvas id="breakout" width="${BW}" height="${BH}" class="bg-white/5 border border-white/10 rounded-lg shadow-2xl"></canvas>
                    ${over ? `<div class="mt-6 text-xl font-black neon-text italic uppercase">Matrix Breach</div><button id="res" class="mt-4 btn-primary px-8 py-2 text-[10px]">INITIATE REPAIR</button>` : ''}
                </div>`;
            canvas = mount.querySelector('#breakout');
            if (canvas) {
                ctx = canvas.getContext('2d');
                if (over) mount.querySelector('#res').onclick = start;
                else tick();
            }
        };

        const start = () => {
            ball = { x: BW / 2, y: BH - 40, dx: 3, dy: -4, r: 7 };
            paddle = { x: BW / 2 - 45, w: 90, h: 10 };
            bricks = [];
            const rows = 5, cols = 8;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    bricks.push({ x: c * 52 + 15, y: r * 22 + 40, w: 46, h: 16, s: 1, c: `hsl(${180 + r * 20}, 70%, 50%)` });
                }
            }
            score = 0; over = false;
            if (ani) cancelAnimationFrame(ani);
            renderShell();
        };

        const tick = () => {
            if (over || !mount.isConnected) return;
            ctx.clearRect(0, 0, BW, BH);

            // Ball Physics
            ball.x += ball.dx; ball.y += ball.dy;
            if (ball.x + ball.r > BW || ball.x - ball.r < 0) ball.dx *= -1;
            if (ball.y - ball.r < 0) ball.dy *= -1;

            // Game Over
            if (ball.y + ball.r > BH) { over = true; renderShell(); return; }

            // Paddle Collision
            if (ball.dy > 0 && ball.y + ball.r > BH - 20 && ball.x > paddle.x && ball.x < paddle.x + paddle.w) {
                ball.dy *= -1;
                ball.dx = (ball.x - (paddle.x + paddle.w / 2)) * 0.15; // Paddle influence
            }

            // Brick Collision
            bricks.forEach(b => {
                if (b.s && ball.x + ball.r > b.x && ball.x - ball.r < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) {
                    ball.dy *= -1; b.s = 0; score += 10;
                }
            });

            // Draw
            ctx.fillStyle = '#00d2ff'; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.fillRect(paddle.x, BH - 20, paddle.w, paddle.h);
            bricks.forEach(b => { if (b.s) { ctx.fillStyle = b.c; ctx.fillRect(b.x, b.y, b.w, b.h); } });

            if (bricks.every(b => !b.s)) { over = true; renderShell(); return; }
            ani = requestAnimationFrame(tick);
        };

        window.onkeydown = (e) => {
            if (e.key === 'ArrowLeft') paddle.x = Math.max(0, paddle.x - 30);
            if (e.key === 'ArrowRight') paddle.x = Math.min(BW - paddle.w, paddle.x + 30);
        };
        mount.onmousemove = (e) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            paddle.x = Math.max(0, Math.min(BW - paddle.w, x - paddle.w / 2));
        };

        start();
    }
};
