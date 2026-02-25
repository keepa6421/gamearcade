window.arcade_games['flappy'] = {
    init: function (mount) {
        let canvas, ctx, bird, pipes = [], score = 0, over = false, ani, state = 'start';
        const BW = 320, BH = 480;

        const renderShell = () => {
            mount.innerHTML = `
                <div class="flex flex-col items-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Distance: ${score}m</div>
                    <canvas id="flappy" width="${BW}" height="${BH}" class="bg-blue-900/10 border border-white/10 rounded-lg shadow-2xl overflow-hidden"></canvas>
                    ${state === 'start' ? `<div class="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-20"><div class="text-xl font-black neon-text italic mb-4">READY PILOT?</div><button id="begin" class="btn-primary px-8 py-2 text-[10px]">INITIATE FLIGHT</button></div>` : ''}
                    ${over ? `<div class="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md z-20"><div class="text-xl font-black neon-text italic mb-4">ENGINE FAILURE</div><button id="res" class="btn-primary px-8 py-2 text-[10px]">REBOOT</button></div>` : ''}
                </div>`;
            canvas = mount.querySelector('#flappy');
            if (canvas) {
                ctx = canvas.getContext('2d');
                const btn = mount.querySelector('#begin') || mount.querySelector('#res');
                if (btn) btn.onclick = start;
                if (state === 'play') tick();
            }
        };

        const start = () => {
            bird = { x: 50, y: BH / 2, v: 0, g: 0.25, j: -4.5, r: 12 };
            pipes = []; score = 0; over = false; state = 'play';
            if (ani) cancelAnimationFrame(ani);
            renderShell();
        };

        const tick = () => {
            if (over || state !== 'play' || !mount.isConnected) return;
            ctx.clearRect(0, 0, BW, BH);

            // Bird
            bird.v += bird.g; bird.y += bird.v;
            if (bird.y + bird.r > BH || bird.y - bird.r < 0) { over = true; renderShell(); return; }

            // Pipes
            if (pipes.length === 0 || pipes[pipes.length - 1].x < BW - 180) {
                let gap = 140, min = 60, max = BH - 200;
                let y = Math.random() * (max - min) + min;
                pipes.push({ x: BW, y: y, w: 50, g: gap, passed: false });
            }

            pipes.forEach((p, i) => {
                p.x -= 2.5;
                if (!p.passed && bird.x > p.x + p.w) { p.passed = true; score++; }
                if (p.x + p.w < 0) { pipes.splice(i, 1); }

                // Collision
                if (bird.x + bird.r > p.x && bird.x - bird.r < p.x + p.w) {
                    if (bird.y - bird.r < p.y || bird.y + bird.r > p.y + p.g) { over = true; }
                }

                // Draw Pipes - Cyber Style
                ctx.fillStyle = 'rgba(0, 210, 255, 0.4)';
                ctx.fillRect(p.x, 0, p.w, p.y);
                ctx.fillRect(p.x, p.y + p.g, p.w, BH - p.y - p.g);
                ctx.strokeStyle = '#00d2ff'; ctx.lineWidth = 2;
                ctx.strokeRect(p.x, 0, p.w, p.y);
                ctx.strokeRect(p.x, p.y + p.g, p.w, BH - p.y - p.g);
            });

            // Bird Draw
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bird.x, bird.y, bird.r, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#00d2ff'; ctx.lineWidth = 3; ctx.stroke();

            ani = requestAnimationFrame(tick);
        };

        const jump = () => { if (state === 'play') bird.v = bird.j; };
        window.onkeydown = (e) => { if (e.key === ' ' || e.key === 'ArrowUp') jump(); };
        mount.onclick = jump;

        renderShell();
    }
};
