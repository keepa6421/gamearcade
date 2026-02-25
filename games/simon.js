window.arcade_games['simon'] = {
    init: function (mount) {
        let seq = [], userIdx = 0, playing = false, activeIdx = null;
        const colors = ['#00d2ff', '#db2777', '#10b981', '#f59e0b'];

        const render = (msg = 'Ready to sync?') => {
            mount.innerHTML = `
                <div class="text-center">
                    <div class="mb-6 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff] h-4">${msg}</div>
                    <div class="grid grid-cols-2 gap-4 mx-auto w-fit p-4 bg-white/5 rounded-3xl border border-white/10 shadow-2xl">
                        ${colors.map((c, i) => `
                            <div class="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-4 border-white/5 cursor-pointer shadow-lg transition-all transform active:scale-95
                                ${activeIdx === i ? 'border-white brightness-125' : 'opacity-40'}" 
                                style="background-color: ${c}; ${activeIdx === i ? `box-shadow: 0 0 30px ${c}` : ''}" 
                                data-i="${i}">
                            </div>`).join('')}
                    </div>
                    <div class="mt-8 flex flex-col items-center">
                        <div class="text-[9px] text-white/20 uppercase tracking-[3px] mb-4">Current Complexity: ${seq.length}</div>
                        <button id="start" class="btn-primary px-10 py-2 text-[10px] tracking-widest ${playing || activeIdx !== null ? 'opacity-50 pointer-events-none' : ''}">${seq.length ? 'CONTINUE' : 'START SYNC'}</button>
                    </div>
                </div>`;

            mount.querySelectorAll('[data-i]').forEach(p => {
                p.onmousedown = () => { if (playing && activeIdx === null) click(parseInt(p.dataset.i)); };
            });
            const btn = mount.querySelector('#start');
            if (btn) btn.onclick = start;
        };

        const start = () => { if (seq.length === 0) seq = []; next(); };

        const next = () => {
            playing = false; userIdx = 0;
            seq.push(Math.floor(Math.random() * 4));
            showSeq();
        };

        const showSeq = async () => {
            if (!mount.isConnected) return;
            render('Transmitting sequence...');
            for (let i of seq) {
                await new Promise(r => setTimeout(r, 600));
                if (!mount.isConnected) return;
                activeIdx = i; render('Transmitting sequence...');
                await new Promise(r => setTimeout(r, 400));
                activeIdx = null; render('Transmitting sequence...');
            }
            playing = true; render('Your response required');
        };

        const click = (i) => {
            activeIdx = i; render('Your response required');
            setTimeout(() => {
                activeIdx = null;
                if (i === seq[userIdx]) {
                    userIdx++;
                    if (userIdx === seq.length) { next(); }
                    else render('Continue sequence...');
                } else {
                    playing = false; seq = [];
                    render('SYNC FAILURE - RETRY?');
                }
            }, 300);
        };

        render();
    }
};
