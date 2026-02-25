window.arcade_games['blackjack'] = {
    init: function (mount) {
        let p = [], d = [], deck = [], chips = 1000, bet = 10, state = 'bet';
        const val = (h) => { let v = h.reduce((s, c) => s + (isNaN(c.v) ? (c.v === 'A' ? 11 : 10) : parseInt(c.v)), 0), a = h.filter(c => c.v === 'A').length; while (v > 21 && a--) v -= 10; return v; };

        const render = (msg = '') => {
            mount.innerHTML = `<div class="text-center"><div class="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#00d2ff]">Credits: $${chips} | Active Stake: $${bet}</div><div class="mb-4 text-white/20 uppercase text-[9px] tracking-widest">Dealer Hub: ${state === 'bet' ? '?' : val(d)}<div class="flex justify-center gap-2 mt-2">${d.map((c, i) => `<div class="w-12 h-16 bg-white rounded text-black flex items-center justify-center font-bold shadow-lg transition-all ${state === 'play' && i === 1 ? 'blur-sm grayscale' : ''}">${state === 'play' && i === 1 ? '?' : c.v + c.s}</div>`).join('')}</div></div><div class="mb-4 text-xl font-black uppercase italic neon-text animate-pulse">${msg}</div><div class="mb-6 text-white/20 uppercase text-[9px] tracking-widest">Player Matrix: ${val(p)}<div class="flex justify-center gap-2 mt-2">${p.map(c => `<div class="w-12 h-16 bg-white rounded text-black flex items-center justify-center font-bold shadow-lg">${c.v + c.s}</div>`).join('')}</div></div><div class="flex justify-center gap-4">${state === 'bet' ? '<button id="deal" class="btn-primary px-10 py-2 text-[10px]">INITIATE DEAL</button>' : '<button id="hit" class="btn-primary px-6 py-2 text-[10px]">HIT</button><button id="stand" class="btn-primary px-6 py-2 text-[10px]">STAND</button>'}</div></div>`;
            if (state === 'bet') mount.querySelector('#deal').onclick = start; else { mount.querySelector('#hit').onclick = hit; mount.querySelector('#stand').onclick = stand; }
        };

        const start = () => {
            deck = [];['♠', '♥', '♦', '♣'].forEach(s => ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'].forEach(v => deck.push({ s, v })));
            deck.sort(() => Math.random() - 0.5);
            p = [deck.pop(), deck.pop()]; d = [deck.pop(), deck.pop()]; state = 'play'; chips -= bet;
            if (val(p) === 21) { if (val(d) === 21) { chips += bet; end('Double Blackjack (Push)'); } else { chips += bet * 2.5; end('BLACKJACK!'); } }
            else render();
        };

        const hit = () => { p.push(deck.pop()); if (val(p) > 21) end('System Bust'); else render(); };
        const stand = () => { while (val(d) < 17) d.push(deck.pop()); let pv = val(p), dv = val(d); if (dv > 21 || pv > dv) { chips += bet * 2; end('Profit Secured'); } else if (pv < dv) end('Asset Loss'); else { chips += bet; end('Neutral Push'); } };
        const end = (m) => { state = 'bet'; render(m); };
        render();
    }
};
