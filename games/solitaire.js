window.arcade_games['solitaire'] = {
    init: function (mount) {
        let deck = [], waste = [], foundations = [[], [], [], []], tableau = Array(7).fill(0).map(() => []);
        const suits = ['♠', '♥', '♦', '♣'], values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        const suitsIcons = { '♠': '♠', '♥': '♥', '♦': '♦', '♣': '♣' };
        const colors = { '♠': 'black', '♣': 'black', '♥': 'pink', '♦': 'pink' };
        let selected = null; // { type: 'waste'|'tableau', idx: number, cardIdx: number }

        const gen = () => {
            deck = []; suits.forEach(s => values.forEach(v => deck.push({ s, v, f: false, c: colors[s] })));
            deck.sort(() => Math.random() - 0.5);
            tableau = Array(7).fill(0).map(() => []);
            foundations = [[], [], [], []]; waste = [];
            for (let i = 0; i < 7; i++) for (let j = 0; j <= i; j++) {
                let card = deck.pop();
                if (j === i) card.f = true;
                tableau[i].push(card);
            }
            selected = null; render();
        };

        const renderCard = (card, isT = false, pI = 0, cI = 0) => {
            if (!card) return '';
            const isSel = selected && selected.type === (isT ? 'tableau' : 'waste') && selected.idx === pI && (isT ? cI >= selected.cardIdx : true);
            const style = isT ? `style="top: ${cI * 25}px; position: absolute;"` : '';
            const selClr = isSel ? 'border-2 border-[#00d2ff] shadow-[0_0_15px_#00d2ff] z-50 -translate-y-1' : 'border border-white/10';

            if (!card.f) return `<div class="w-10 h-14 md:w-16 md:h-24 bg-blue-900/40 rounded shadow-lg ${selClr}" ${style}></div>`;

            return `
                <div class="card w-10 h-14 md:w-16 md:h-24 bg-white rounded flex flex-col justify-between p-1 shadow-xl cursor-pointer transition-all ${card.c === 'pink' ? 'text-pink-600' : 'text-slate-900'} ${selClr}" 
                     ${style} data-type="${isT ? 'tableau' : 'waste'}" data-pile="${pI}" data-card="${cI}">
                    <div class="text-[8px] md:text-[10px] font-black leading-none">${card.v}${card.s}</div>
                    <div class="text-center text-lg md:text-2xl">${card.s}</div>
                    <div class="rotate-180 text-[8px] md:text-[10px] font-black leading-none">${card.v}${card.s}</div>
                </div>`;
        };

        const render = () => {
            mount.innerHTML = `
                <div class="flex flex-col items-center w-full select-none scale-90 md:scale-100">
                    <div class="flex justify-between w-full max-w-2xl mb-8">
                        <div class="flex gap-3">
                            <div id="draw" class="w-10 h-14 md:w-16 md:h-24 bg-white/5 border-2 border-dashed border-white/20 rounded flex items-center justify-center cursor-pointer text-white/30 hover:bg-white/10 transition-all font-black text-xl">${deck.length ? '?' : '↺'}</div>
                            <div class="w-10 h-14 md:w-16 md:h-24 relative pile-target" data-type="waste">${renderCard(waste[waste.length - 1], false, 0, waste.length - 1)}</div>
                        </div>
                        <div class="flex gap-2">
                            ${foundations.map((f, i) => `<div class="w-10 h-14 md:w-16 md:h-24 border-2 border-white/5 rounded bg-white/5 flex items-center justify-center text-white/10 text-2xl md:text-4xl pile-target" data-type="foundation" data-pile="${i}">${renderCard(f[f.length - 1]) || suits[i]}</div>`).join('')}
                        </div>
                    </div>
                    <div class="flex gap-2 md:gap-4 h-96 w-full justify-center">
                        ${tableau.map((t, i) => `
                            <div class="w-10 h-14 md:w-16 md:h-24 relative pile-target" data-type="tableau" data-pile="${i}">
                                ${t.length === 0 ? '<div class="absolute inset-0 border-2 border-dashed border-white/10 rounded"></div>' : ''}
                                ${t.map((c, ci) => renderCard(c, true, i, ci)).join('')}
                            </div>
                        `).join('')}
                    </div>
                    <button id="res" class="mt-8 btn-primary px-8 py-2 text-[10px] tracking-[4px]">REINITIALIZE</button>
                    ${checkWin() ? '<div class="mt-4 neon-text text-xl font-black">SOLITAIRE COMPLETE!</div>' : ''}
                </div>`;

            mount.querySelector('#draw').onclick = () => {
                selected = null;
                if (deck.length) { waste.push({ ...deck.pop(), f: true }); }
                else { deck = waste.reverse().map(c => ({ ...c, f: false })); waste = []; }
                render();
            };
            mount.querySelector('#res').onclick = gen;

            mount.onclick = (e) => {
                const cEl = e.target.closest('.card');
                const tEl = e.target.closest('.pile-target');
                if (cEl) {
                    const type = cEl.dataset.type, pI = parseInt(cEl.dataset.pile), cI = parseInt(cEl.dataset.card);
                    if (!selected) { if (type === 'tableau' && tableau[pI][cI].f) selected = { type, idx: pI, cardIdx: cI }; else if (type === 'waste') selected = { type, idx: pI, cardIdx: cI }; }
                    else { if (type === 'tableau') tryMove(pI); else selected = { type, idx: pI, cardIdx: cI }; }
                } else if (tEl) {
                    if (selected) { const type = tEl.dataset.type, pI = parseInt(tEl.dataset.pile); tryMove(pI, type); }
                } else { selected = null; }
                render();
            };
        };

        const tryMove = (toIdx, toType = 'tableau') => {
            let moveCards = selected.type === 'waste' ? [waste[waste.length - 1]] : tableau[selected.idx].slice(selected.cardIdx);
            let src = selected.type === 'waste' ? waste : tableau[selected.idx];

            if (toType === 'tableau') {
                const dest = tableau[toIdx], top = dest[dest.length - 1], first = moveCards[0];
                let ok = false;
                if (!top) { if (first.v === 'K') ok = true; }
                else { if (values.indexOf(top.v) === values.indexOf(first.v) + 1 && top.c !== first.c) ok = true; }
                if (ok) {
                    src.splice(src.length - moveCards.length);
                    dest.push(...moveCards);
                    if (src.length) src[src.length - 1].f = true;
                    selected = null;
                }
            } else if (toType === 'foundation' && moveCards.length === 1) {
                const first = moveCards[0], dest = foundations[toIdx], top = dest[dest.length - 1];
                let ok = false;
                if (suits.indexOf(first.s) === toIdx) {
                    if (!top && first.v === 'A') ok = true;
                    else if (top && values.indexOf(first.v) === values.indexOf(top.v) + 1) ok = true;
                }
                if (ok) {
                    src.pop(); dest.push(first);
                    if (src.length) src[src.length - 1].f = true;
                    selected = null;
                }
            }
        };

        const checkWin = () => foundations.every(f => f.length === 13);
        gen();
    }
};
