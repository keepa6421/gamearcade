window.arcade_games['pong'] = {
    init: function (mount) {
        let canvas, ctx, ball, p1, p2, ani, over = false, score = [0, 0];
        const BW = 500, BH = 300;

        const renderShell = () => {
            mount.innerHTML = `
                <div class="flex flex-col items-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[10px] text-[#00d2ff]">
                        ${score[0]} <span class="mx-4 text-white/20">VS</span> ${score[1]}
                    </div>
                    <canvas id="pong" width="${BW}" height="${BH}" class="bg-white/5 border border-white/10 rounded-lg shadow-2xl cursor-none"></canvas>
                    ${over ? `<div class="mt-6 text-xl font-black neon-text italic uppercase">Match Terminated</div><button id="res" class="mt-4 btn-primary px-8 py-2 text-[10px]">REMATCH</button>` : ''}
                </div>`;
            canvas = mount.querySelector('#pong');
            if (canvas) {
                ctx = canvas.getContext('2d');
                if (over) mount.querySelector('#res').onclick = start;
                else tick();
            }
        };

        const start = () => {
            ball = { x: BW / 2, y: BH / 2, dx: 4, dy: (Math.random() - 0.5) * 4, r: 6 };
            p1 = { y: BH / 2 - 25, h: 50, w: 8 };
            p2 = { y: BH / 2 - 25, h: 50, w: 8 };
            over = false;
            if (ani) cancelAnimationFrame(ani);
            renderShell();
        };

        const tick = () => {
            if (over || !mount.isConnected) return;
            ctx.clearRect(0, 0, BW, BH);

            // Ball Physics
            ball.x += ball.dx; ball.y += ball.dy;
            if (ball.y - ball.r < 0 || ball.y + ball.r > BH) ball.dy *= -1;

            // AI (P2) - Smarter tracking
            const p2Target = ball.y - p2.h / 2;
            p2.y += (p2Target - p2.y) * 0.12;
            p2.y = Math.max(0, Math.min(BH - p2.h, p2.y));

            // Collision Detection
            if (ball.dx < 0 && ball.x < 30 && ball.y > p1.y && ball.y < p1.y + p1.h) {
                ball.dx *= -1.05;
                ball.dy += (ball.y - (p1.y + p1.h / 2)) * 0.2; // Angle control
                ball.x = 30;
            }
            if (ball.dx > 0 && ball.x > BW - 30 && ball.y > p2.y && ball.y < p2.y + p2.h) {
                ball.dx *= -1.05;
                ball.dy += (ball.y - (p2.y + p2.h / 2)) * 0.2;
                ball.x = BW - 30;
            }

            // Scoring
            if (ball.x < 0) { score[1]++; over = true; renderShell(); return; }
            if (ball.x > BW) { score[0]++; over = true; renderShell(); return; }

            // Draw
            ctx.fillStyle = '#00d2ff'; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.fillRect(20, p1.y, p1.w, p1.h);
            ctx.fillStyle = '#fff'; ctx.fillRect(BW - 28, p2.y, p2.w, p2.h);

            // Middle Line
            ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.beginPath(); ctx.moveTo(BW / 2, 0); ctx.lineTo(BW / 2, BH); ctx.stroke();

            ani = requestAnimationFrame(tick);
        };

        window.onkeydown = (e) => {
            if (e.key === 'ArrowUp') p1.y = Math.max(0, p1.y - 25);
            if (e.key === 'ArrowDown') p1.y = Math.min(BH - p1.h, p1.y + 25);
        };
        // Mouse/Touch support
        mount.onmousemove = (e) => {
            const rect = canvas.getBoundingClientRect();
            const y = e.clientY - rect.top;
            p1.y = Math.max(0, Math.min(BH - p1.h, y - p1.h / 2));
        };

        start();
    }
};
