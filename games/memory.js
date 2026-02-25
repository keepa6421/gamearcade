window.arcade_games['memory'] = {
    init: function (mount) {
        const icons = ['heart', 'star', 'zap', 'moon', 'sun', 'cloud', 'anchor', 'coffee'];
        let cards = [...icons, ...icons].sort(() => Math.random() - 0.5);
        let flipped = [], matched = [], moves = 0, busy = false;

        const render = (msg = '') => {
            mount.innerHTML = `
                <div class="text-center">
                    <div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Neural Sync: ${moves} Moves | Efficiency: ${Math.round((matched.length / Math.max(1, moves)) * 100)}%</div>
                    <div class="grid grid-cols-4 gap-3 mx-auto max-w-[340px] bg-white/5 p-4 rounded-2xl border border-white/10 shadow-2xl">
                        ${cards.map((icon, i) => {
                const isMatched = matched.includes(icon);
                const isFlipped = flipped.includes(i);
                return `
                                <div class="memory-card w-16 h-16 md:w-20 md:h-20 flex items-center justify-center cursor-pointer transition-all duration-300 rounded-xl relative overflow-hidden
                                    ${isMatched || isFlipped ? 'bg-blue-500/10 border-2 border-blue-400/50 rotate-y-180' : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'}" 
                                    data-i="${i}">
                                    ${isMatched || isFlipped ? `<i data-lucide="${icon}" class="w-8 h-8 text-[#00d2ff] animate-scale-in"></i>` : '<div class="w-1/3 h-1/3 border-2 border-white/10 rounded-full opacity-20"></div>'}
                                </div>`;
            }).join('')}
                    </div>
                    <div class="mt-6 text-xl font-black neon-text italic uppercase h-8">${msg}</div>
                    <button id="res" class="mt-4 btn-primary px-10 py-2 text-[10px] tracking-widest ${matched.length === icons.length ? '' : 'hidden'}">RE-SYNC NEURALS</button>
                </div>`;

            lucide.createIcons();
            mount.querySelectorAll('.memory-card').forEach(card => {
                card.onclick = () => {
                    const i = parseInt(card.dataset.i);
                    if (busy || flipped.includes(i) || matched.includes(cards[i])) return;
                    flipped.push(i);
                    render();
                    if (flipped.length === 2) {
                        moves++; busy = true;
                        const [a, b] = flipped;
                        if (cards[a] === cards[b]) {
                            matched.push(cards[a]); flipped = []; busy = false;
                            if (matched.length === icons.length) render('MODULES SYNCED');
                            else render();
                        } else {
                            setTimeout(() => { flipped = []; busy = false; render(); }, 800);
                        }
                    }
                };
            });
            const res = mount.querySelector('#res');
            if (res) res.onclick = refresh;
        };

        const refresh = () => {
            cards = [...icons, ...icons].sort(() => Math.random() - 0.5);
            flipped = []; matched = []; moves = 0; busy = false;
            render();
        };

        render();
    }
};
