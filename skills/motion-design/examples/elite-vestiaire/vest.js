// Élite Maillot — "Le vestiaire". A new universe: a locker room at night, one continuous camera move, no cut.
// Black → a ceiling neon flickers on and reveals a wall of metal lockers (floor reflection, bench in the foreground).
// The camera glides along the wall; each locker door swings open, its inner light switches on and a 26/27 home jersey
// hangs inside with its 19,99 € tag (Real → Barça → Paris → Arsenal, Inter, Juve in one gliding run). "Tous à 19,99 €."
// → the camera pulls back on the last four lockers: three badges count 1, 2, 3, the fourth locker's seam glows teal,
// it opens on the OM jersey tagged OFFERT → the camera dives into that locker's light, the light fills the screen
// and settles into the end card: logo, url, "Lien en bio."
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back, inC = k => k * k * k;
  const TEAL = '#5ce1e6';
  const CSS = `
  .vs { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; background:#05070b; }
  .vs .v-abs { position:absolute; box-sizing:border-box; }
  .vs .v-world { position:absolute; left:0; top:0; transform-origin: 0 0; }
  .vs .v-row { position:absolute; left:-600px; top:300px; width:4600px; height:1300px; -webkit-box-reflect: below 0 linear-gradient(transparent 62%, rgba(255,255,255,.2)); }
  .vs .v-wall { position:absolute; inset:0; background:
      linear-gradient(180deg, rgba(0,0,0,.0), rgba(0,0,0,.35)),
      repeating-linear-gradient(90deg, rgba(255,255,255,.035) 0 2px, transparent 2px 120px),
      repeating-linear-gradient(180deg, rgba(255,255,255,.03) 0 2px, transparent 2px 120px), #121620; }
  .vs .v-lk { position:absolute; top:220px; width:440px; height:1080px; }
  .vs .v-in { position:absolute; inset:0; border-radius:10px; background: linear-gradient(180deg, #0d1017, #07080c); box-shadow: inset 0 0 0 6px #1b202b, inset 0 30px 60px rgba(0,0,0,.8); overflow:hidden; }
  .vs .v-in .lt { position:absolute; left:30px; right:30px; top:22px; height:10px; border-radius:5px; background:#fff; box-shadow: 0 0 20px #fff, 0 0 80px rgba(200,225,255,.9); }
  .vs .v-in .cone { position:absolute; left:-40px; right:-40px; top:20px; height:700px; background: radial-gradient(60% 70% at 50% 0%, rgba(220,235,255,.35), transparent 70%); }
  .vs .v-in .bar { position:absolute; left:20px; right:20px; top:96px; height:12px; border-radius:6px; background: linear-gradient(180deg,#c9ced8,#7b8190); }
  .vs .v-in .jr { position:absolute; left:16px; right:16px; top:70px; height:720px; background: center top/contain no-repeat; }
  .vs .v-in .shelf { position:absolute; left:6px; right:6px; top:850px; height:14px; background: linear-gradient(180deg,#3a4150,#1d222c); }
  .vs .v-tg { position:absolute; left:50%; top:900px; height:92px; line-height:92px; padding:0 34px; border-radius:46px; background:#fff; color:#0b1020; font-size:54px; font-weight:800; letter-spacing:-.02em; white-space:nowrap; box-shadow: 0 0 40px rgba(255,255,255,.45); font-variant-numeric: tabular-nums; }
  .vs .v-dr { position:absolute; inset:0; transform-origin: 0 50%; transform-style: preserve-3d; }
  .vs .v-dr > div { position:absolute; inset:0; border-radius:10px; backface-visibility:hidden; }
  .vs .v-fr { background: linear-gradient(90deg, #3b4352 0%, #2b313d 45%, #353d4b 100%); box-shadow: inset 0 0 0 3px #4a5262, inset 0 0 0 9px #262b35; }
  .vs .v-fr .vt { position:absolute; left:70px; right:70px; height:150px; background: repeating-linear-gradient(180deg, #0f1218 0 9px, transparent 9px 24px); border-radius:4px; opacity:.9; }
  .vs .v-fr .pl { position:absolute; left:70px; right:70px; top:300px; height:110px; border-radius:8px; background: linear-gradient(180deg,#e9edf3,#bfc6d2); color:#141925; display:grid; place-items:center; font-size:38px; font-weight:800; letter-spacing:.06em; box-shadow: 0 4px 0 #8a92a0; }
  .vs .v-fr .nb { position:absolute; left:0; right:0; top:470px; text-align:center; font-size:170px; font-weight:800; color:rgba(255,255,255,.12); letter-spacing:-.04em; }
  .vs .v-fr .hd { position:absolute; right:40px; top:600px; width:22px; height:150px; border-radius:11px; background: linear-gradient(90deg,#9aa2b0,#5d6472); box-shadow: 0 6px 12px rgba(0,0,0,.5); }
  .vs .v-fr .sm { position:absolute; inset:0; border-radius:10px; }
  .vs .v-bk { transform: rotateY(180deg); background: linear-gradient(90deg,#252a34,#1a1e26); box-shadow: inset 0 0 0 3px #3a4150; }
  .vs .v-bd { position:absolute; right:-26px; top:-26px; width:96px; height:96px; border-radius:50%; background:${TEAL}; color:#04232a; font-size:56px; font-weight:800; display:grid; place-items:center; box-shadow: 0 0 0 8px #05070b, 0 0 40px rgba(92,225,230,.7); z-index:5; }
  .vs .v-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 700; letter-spacing: -.035em; line-height: 1.06; white-space: nowrap; z-index: 60; color:#fff; text-shadow: 0 0 30px rgba(190,215,255,.45), 0 4px 20px rgba(0,0,0,.6); }
  .vs .v-cap .w { display:inline-block; margin: 0 .11em; }
  .vs .v-pill { display:inline-block; padding: .04em .42em .1em; border-radius: 1em; border: 6px solid currentColor; }
  .vs .v-u { position:relative; display:inline-block; } .vs .v-u > i { position:absolute; left:1%; right:1%; bottom:-.1em; height:.07em; border-radius:.04em; background: currentColor; transform-origin: 0 50%; }
  `;
  const CLUBS = [['real.png', 'REAL MADRID', '7'], ['barca.png', 'FC BARCELONE', '10'], ['psg.png', 'PARIS SG', '10'], ['ars.png', 'ARSENAL', '7'], ['inter.png', 'INTER', '9'], ['juv.png', 'JUVENTUS', '10'], ['om.png', 'OM', '10']];
  const X0 = 400, DX = 480, LX = i => X0 + i * DX, LY = 1060;

  SCENES.vest = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'vs', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const F = [];

    // ---- world: wall, neon, lockers, floor
    const W = el(R, 'v-world', { zIndex: 5 });
    el(W, 'v-abs', { left: '-600px', top: '1600px', width: '4600px', height: '1400px', background: 'linear-gradient(180deg, #0b0e14, #05070b 60%)' });
    const ROW = el(W, 'v-row'); el(ROW, 'v-wall');
    const NEON = el(W, 'v-abs', { left: '-600px', top: '420px', width: '4600px', height: '16px', borderRadius: '8px', background: '#f4f8ff', boxShadow: '0 0 24px #dbe8ff, 0 0 90px rgba(150,190,255,.75), 0 60px 200px rgba(150,190,255,.35)' });
    const WASH = el(W, 'v-abs', { left: '-600px', top: '430px', width: '4600px', height: '900px', background: 'linear-gradient(180deg, rgba(170,200,255,.22), rgba(170,200,255,.05) 55%, transparent)' });
    const LK = CLUBS.map(([img, name, nb], i) => {
      const L = el(ROW, 'v-lk', { left: (LX(i) + 600 - 220) + 'px' });
      const IN = el(L, 'v-in'); const cone = el(IN, 'cone'), lt = el(IN, 'lt'); el(IN, 'bar'); const jr = el(IN, 'jr', { backgroundImage: `url(${IMG(img)})` }); el(IN, 'shelf');
      const tg = el(L, 'v-tg', {}, i === 6 ? 'OFFERT' : '19,99 €');
      const DR = el(L, 'v-dr'), FR = el(DR, 'v-fr'); el(DR, 'v-bk');
      el(FR, 'vt', { top: '70px' }); el(FR, 'pl', {}, name); el(FR, 'nb', {}, nb); el(FR, 'hd'); const sm = el(FR, 'sm');
      const bd = i >= 3 && i <= 5 ? el(L, 'v-bd', {}, String(i - 2)) : null;
      return { L, cone, lt, jr, tg, DR, sm, bd };
    });
    const DT = [T.d0, T.d1, T.d2, T.d3, T.d4, T.d5, T.d6];
    F.push(t => LK.forEach((k, i) => {
      const td = DT[i], o = prog(t, td, .75, bk), a = 96 * o;
      k.DR.style.transform = `perspective(1500px) rotateY(${-a}deg)`;
      const on = t < td + .12 ? 0 : t < td + .17 ? .6 : t < td + .22 ? .1 : prog(t, td + .22, .25, oq);
      k.lt.style.opacity = on; k.cone.style.opacity = on; k.jr.style.filter = `brightness(${lerp(.25, 1, on)})`;
      const tk = prog(t, td + .55, .4, bk); k.tg.style.display = tk > 0 ? '' : 'none'; k.tg.style.transform = `translateX(-50%) scale(${clamp(tk, 0, 1.2)})`;
      if (i === 6) { const sg = prog(t, T.offert - 1.0, .8, oq) * (1 - prog(t, td + .3, .3)); k.sm.style.boxShadow = `inset 0 0 0 ${4 * sg}px ${TEAL}`; k.L.style.boxShadow = `0 0 ${80 * sg}px rgba(92,225,230,${.8 * sg})`;
        k.tg.style.background = TEAL; k.tg.style.color = '#04232a'; k.tg.style.boxShadow = '0 0 50px rgba(92,225,230,.8)'; }
      if (k.bd) { const bb = prog(t, T.trois + .6 + (i - 3) * .3, .4, bk); k.bd.style.display = bb > 0 ? '' : 'none'; k.bd.style.transform = `scale(${clamp(bb, 0, 1.25)})`; }
    }));

    // ---- light: neon flicker (one time) + darkness overlay + vignette
    const DARK = el(R, 'v-abs', { inset: '0', background: '#020305', zIndex: 20 });
    el(R, 'v-abs', { inset: '0', background: 'radial-gradient(75% 60% at 50% 50%, transparent 55%, rgba(0,0,0,.75))', zIndex: 21 });
    const FLK = [[0, 0], [.25, .85], [.31, .05], [.42, .9], [.47, .25], [.6, 1]];
    F.push(t => { let lit = 0; for (const [t0, v] of FLK) if (t >= t0) lit = v; if (t > .6) lit = 1; NEON.style.opacity = lit; WASH.style.opacity = lit; DARK.style.opacity = (1 - lit) * .94; });

    // ---- foreground bench (parallax, out of focus)
    const BENCH = el(R, 'v-abs', { left: '0', top: '1650px', width: '6000px', height: '300px', zIndex: 30, filter: 'blur(5px)' },
      `<div style="position:absolute;left:0;right:0;top:0;height:60px;border-radius:12px;background:linear-gradient(180deg,#5a3f2a,#2c1d12);box-shadow:0 -2px 0 rgba(255,220,180,.25)"></div>` + Array.from({ length: 14 }, (_, i) => `<div style="position:absolute;left:${200 + i * 420}px;top:60px;width:36px;height:240px;background:#111"></div>`).join(''));

    // ---- camera
    const CK = [[0, { x: LX(0) - 140, y: LY, s: 1.14 }], [1.5, { x: LX(0), y: LY, s: 1 }, oq], [T.d1 - .55, { x: LX(0), y: LY, s: 1 }], [T.d1 + .15, { x: LX(1), y: LY, s: 1 }], [T.d2 - .55, { x: LX(1), y: LY, s: 1 }], [T.d2 + .15, { x: LX(2), y: LY, s: 1 }],
      [T.d3 - .5, { x: LX(2), y: LY, s: 1 }], [T.d5 + .45, { x: LX(5), y: LY, s: 1 }], [T.pull, { x: LX(5), y: LY, s: 1 }], [T.pull + .9, { x: (LX(3) + LX(6)) / 2, y: LY + 40, s: .6 }],
      [T.dive, { x: (LX(3) + LX(6)) / 2, y: LY + 40, s: .6 }], [T.dive + 1.0, { x: LX(6), y: LY - 120, s: 3.4 }, inC]];
    F.push(t => { const c = kfo(t, CK), drift = Math.sin(t * .5) * 6;
      W.style.transform = `translate(${540 - c.x * c.s}px, ${1010 + drift - c.y * c.s}px) scale(${c.s})`;
      const bo = 1 - prog(t, T.pull, .5); BENCH.style.display = bo > 0 ? '' : 'none'; BENCH.style.opacity = bo; BENCH.style.transform = `translateX(${-(c.x * 1.35) % 420 - 420}px)`; });

    // ---- captions
    const cap = (words, y, size, a, b) => {
      const c = el(R, 'v-cap', { top: y + 'px', fontSize: size + 'px' });
      const W2 = words.map(w => { const p = w.startsWith('*'), u = w.startsWith('_'), x = w.replace(/^[*_]/, ''); const sp = h('span', 'w', c, p ? `<span class="v-pill">${x}</span>` : u ? `<span class="v-u">${x}<i></i></span>` : x); sp._p = p ? sp.firstChild : null; sp._u = u ? sp.querySelector('i') : null; return sp; });
      const at = i => Array.isArray(a) ? a[Math.min(i, a.length - 1)] + (i >= a.length ? (i - a.length + 1) * .09 : 0) : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : ''; if (c.style.display) return;
        W2.forEach((sp, i) => { const k = prog(t, at(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 30 - out * 20}px)`;
          if (sp._p) { const q = prog(t, at(i) + .1, .45, bk); sp._p.style.boxShadow = `0 0 ${30 * q}px rgba(255,255,255,${.7 * q})`; } if (sp._u) sp._u.style.transform = `scaleX(${prog(t, at(i) + .2, .4, oq)})`; }); };
    };
    const CY = 200;
    const CAPS = [
      cap(['Veille', 'de', '_match.'], CY, 108, [T.open, T.open + .2, T.open + .4], T.d0 + .4),
      cap(['Le', '_Real.'], CY, 116, T.d0 + .3, T.d1 - .3), cap(['Le', '_Barça.'], CY, 116, T.d1 + .2, T.d2 - .3), cap(['_Paris.'], CY, 116, T.d2 + .2, T.d3),
      cap(['Arsenal.'], CY, 116, T.d3 + .1, T.d4 + .05), cap(["L'Inter."], CY, 116, T.d4 + .1, T.d5 + .05), cap(['La', 'Juve.'], CY, 116, T.d5 + .1, T.tous),
      cap(['Tous', 'à', '*19,99 €.'], CY, 112, [T.tous, T.tous + .2, T.tous + .45], T.pull + .2),
      cap(['Pour', '_3', 'achetés…'], CY, 108, T.trois, T.dive), cap(['le', '4ème', 'est', '*offert.'], CY + 140, 108, [T.offert, T.offert + .1, T.offert + .2, T.offert + .35], T.dive),
      cap(['Lien', 'en', '_bio.'], 1300, 96, T.bio, D + 5),
    ];

    // ---- dive into the light → end card
    const FLASH = el(R, 'v-abs', { inset: '0', background: 'radial-gradient(circle at 50% 45%, #ffffff, #e8fbfc 45%, #bdeff2)', zIndex: 40 });
    const END = el(R, 'v-abs', { inset: '0', zIndex: 41, background: 'radial-gradient(90% 60% at 50% 42%, #14324a 0%, #08121e 55%, #04070c 100%)' });
    const LG = el(END, 'v-abs', { left: '170px', top: '560px', width: '740px' }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 34px rgba(92,225,230,.6))">`);
    const URL = el(END, 'v-abs', { left: '50%', top: '1060px', padding: '0 46px', height: '110px', lineHeight: '104px', borderRadius: '55px', border: `4px solid ${TEAL}`, color: '#fff', fontSize: '56px', fontWeight: 700, whiteSpace: 'nowrap', boxShadow: `0 0 40px rgba(92,225,230,.55), inset 0 0 30px rgba(92,225,230,.25)` }, 'elite-maillot.fr');
    F.push(t => {
      const fk = prog(t, T.dive + .45, .55, k => k * k), fo = prog(t, T.dive + 1.05, .7, io);
      FLASH.style.display = fk > 0 && fo < 1 ? '' : 'none'; FLASH.style.opacity = fk * (1 - fo);
      END.style.display = t > T.dive + 1.0 ? '' : 'none'; END.style.opacity = prog(t, T.dive + 1.0, .3);
      const lk = prog(t, T.dive + 1.3, .7, oq); LG.style.opacity = lk; LG.style.transform = `translateY(${(1 - lk) * 40}px) scale(${lerp(.9, 1, lk)})`; LG.style.filter = lk < 1 ? `blur(${(1 - lk) * 14}px)` : 'none';
      const uk = prog(t, T.dive + 1.75, .5, bk); URL.style.opacity = clamp(uk * 2); URL.style.transform = `translateX(-50%) scale(${clamp(uk, 0, 1.2)})`;
    });

    return t => { F.forEach(f => f(t)); CAPS.forEach(f => f(t)); };
  };
})();
