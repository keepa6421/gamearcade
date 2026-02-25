window.arcade_games['whack'] = {
    init: function (mount) {
        let score = 0, time = 30, mole = null, interval, timer, active = false;
        const render = (msg = '') => {
            mount.innerHTML = `
                <div class="text-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Reflex Score: ${score} | Time: ${time}s</div>
                    <div class="grid grid-cols-3 gap-4 mx-auto w-fit bg-white/5 p-6 rounded-2xl border border-white/10 shadow-2xl relative">
                        ${Array(9).fill(0).map((_, i) => `
                            <div class="w-16 h-16 md:w-24 md:h-24 bg-blue-900/10 rounded-full border-2 border-white/5 flex items-center justify-center cursor-pointer transition-all hover:bg-white/10 overflow-hidden group" data-i="${i}">
                                ${mole === i ? '<div class="w-12 h-12 md:w-16 md:h-16 bg-pink-600 rounded-full shadow-[0_0_20px_#db2777] animate-bounce text-2xl flex items-center justify-center border-4 border-pink-400">👾</div>' : ''}
                                <div class="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>`).join('')}
                    </div>
                    <div class="mt-6 text-xl font-black neon-text italic uppercase h-8">${msg}</div>
                    <button id="start" class="mt-4 btn-primary px-10 py-2 text-[10px] tracking-widest ${active ? 'opacity-50 pointer-events-none' : ''}">${time === 0 ? 'REBOOT' : 'INITIATE HUNT'}</button>
                </div>`;

            mount.querySelectorAll('[data-i]').forEach(slot => {
                slot.onmousedown = () => { if (parseInt(slot.dataset.i) === mole) { score += 15; mole = null; render(); } };
            });
            if (!active) mount.querySelector('#start').onclick = begin;
        };

        const begin = () => {
            score = 0; time = 30; mole = null; active = true;
            if (interval) clearInterval(interval);
            if (timer) clearInterval(timer);

            const nextMole = () => {
                if (!active) return;
                mole = Math.floor(Math.random() * 9);
                render();
                // Difficulty increase: faster moles as time goes on
                let delay = Math.max(400, 800 - (30 - time) * 15);
                setTimeout(nextMole, delay);
            };

            nextMole();
            timer = setInterval(() => {
                time--;
                if (time <= 0) {
                    active = false;
                    clearInterval(timer);
                    mole = null;
                    render('HUNT TERMINATED');
                } else render();
            }, 1000);
        };

        render();
    }
};
