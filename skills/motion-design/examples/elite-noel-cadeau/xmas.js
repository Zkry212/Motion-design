// Élite Maillot — Christmas ad, one continuous shot, the GIFT BOX is the anchor:
//  snow and fairy lights; the box drops in and lands ("Cette année…") → the lid pops, a golden beam, a jersey rises
//  ("offre-lui son maillot") → on every club name the jersey flips to the next one and a copy flies off to build a
//  Christmas tree of jerseys → "sous le sapin": the tree completes, garland draws, the star lights → "Et pour Noël…":
//  the jerseys drop into four small boxes → three close with badges ①②③ → the fourth turns gold with a swinging
//  OFFERT tag, snow burst → slot-machine price 19,99 € → the big box opens once more and the logo rises out of it,
//  "Joyeux Noël", url. Times in spec t (estimated from the script, re-keyed to the real take later).
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back;
  const RED = '#d62839', GOLD = '#f2c14e', GREEN = '#1f7a4d', NIGHT = '#0b1530', INK = '#0d1a4a';
  const CLUBS = [['real', 'Le Real.'], ['barca', 'Le Barça.'], ['psg', 'Paris.'], ['city', 'City.'], ['arsenal', 'Arsenal.'], ['milan', 'Milan.']];
  const CSS = `
  @font-face { font-family: ArchivoX; src: url(../../short-editing/engine/fonts/Archivo.ttf); font-weight: 100 900; font-stretch: 62% 125%; }
  .xm { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; background: radial-gradient(90% 60% at 50% 35%, #1d2f66 0%, ${NIGHT} 60%, #050a1c 100%); }
  .xm .x-stage { position:absolute; inset:0; }
  .xm .x-abs { position:absolute; box-sizing:border-box; }
  .xm .x-img { position:absolute; background: center/contain no-repeat; }
  .xm .x-snow { position:absolute; border-radius:50%; background:#fff; }
  .xm .x-bulb { position:absolute; width: 22px; height: 22px; border-radius: 50%; }
  .xm .x-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 800; letter-spacing: -.035em; line-height: 1.04; white-space: nowrap; z-index: 60; color:#fff; text-shadow: 0 6px 30px rgba(0,0,0,.4); }
  .xm .x-cap .w { display:inline-block; margin: 0 .1em; }
  .xm .x-hl { display:inline-block; padding: 0 .18em .04em; border-radius: .18em; }
  .xm .x-badge { position:absolute; width: 60px; height: 60px; border-radius: 50%; background: ${RED}; color:#fff; font-size: 30px; font-weight: 800; display:grid; place-items:center; box-shadow: 0 0 0 6px #fff; z-index: 45; }
  .xm .x-digit { display:inline-block; height: 1em; line-height: 1em; overflow:hidden; vertical-align: top; } .xm .x-digit .st { display:block; } .xm .x-digit b { display:block; height: 1em; line-height: 1em; font-weight: inherit; }
  `;
  // a gift box: body + lid + ribbons + bow
  const box = (par, col, rib, css = {}) => {
    const g = h('div', 'x-abs', par); Object.assign(g.style, css);
    const body = h('div', 'x-abs', g); Object.assign(body.style, { left: '4%', right: '4%', top: '26%', bottom: '0', borderRadius: '6% 6% 8% 8%', background: `linear-gradient(160deg, ${col}, ${col}cc 60%, ${col}99)`, boxShadow: '0 30px 60px rgba(0,0,0,.45), inset 0 -20px 40px rgba(0,0,0,.18)' });
    const rv = h('div', 'x-abs', body); Object.assign(rv.style, { left: '42%', width: '16%', top: '0', bottom: '0', background: `linear-gradient(90deg, ${rib}, #fff6c9 50%, ${rib})` });
    const lid = h('div', 'x-abs', g); Object.assign(lid.style, { left: '0', right: '0', top: '12%', height: '18%', borderRadius: '8%', background: `linear-gradient(160deg, ${col}, ${col}dd)`, boxShadow: '0 12px 24px rgba(0,0,0,.35)', transformOrigin: '10% 100%' });
    const rl = h('div', 'x-abs', lid); Object.assign(rl.style, { left: '42%', width: '16%', top: '0', bottom: '0', background: `linear-gradient(90deg, ${rib}, #fff6c9 50%, ${rib})` });
    const bow = h('div', 'x-abs', lid); Object.assign(bow.style, { left: '30%', width: '40%', top: '-70%', height: '80%' }); bow.innerHTML = `<svg viewBox="0 0 100 60" width="100%" height="100%"><path d="M50 40 C 20 0, 0 20, 10 40 C 20 55, 40 50, 50 40 C 60 50, 80 55, 90 40 C 100 20, 80 0, 50 40Z" fill="${rib}" stroke="#b8862a" stroke-width="2"/><circle cx="50" cy="40" r="8" fill="#fff3bf"/></svg>`;
    g._lid = lid; g._body = body; return g;
  };

  SCENES.xmas = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'xm', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const stage = el(R, 'x-stage');
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const cap = (words, y, size, a, b, hl) => {
      const c = el(R, 'x-cap', { top: y + 'px', fontSize: size + 'px' });
      const W = words.map(w => { const k = w.startsWith('*'), x = w.replace(/^\*/, ''); const sp = h('span', 'w', c, k ? `<span class="x-hl">${x}</span>` : x); sp._k = k ? sp.firstChild : null; return sp; });
      const at = i => Array.isArray(a) ? a[i] : a + i * .08;
      return t => { const out = prog(t, b - .2, .2, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : '';
        W.forEach((sp, i) => { const k = prog(t, at(i), .32, bk); sp.style.opacity = clamp(k * 2) * (1 - out); sp.style.transform = `translateY(${(1 - clamp(k)) * 50 - out * 30}px) scale(${lerp(.6, 1, clamp(k))})`;
          if (sp._k) { const q = prog(t, at(i) + .1, .3, oq); sp._k.style.background = `linear-gradient(90deg, ${hl || RED} ${q * 100}%, transparent ${q * 100}%)`; } }); };
    };
    const F = [];

    // ---- snow + fairy lights + soft bokeh
    const BOK = Array.from({ length: 12 }, (_, i) => el(stage, 'x-abs', { width: (120 + (i * 41) % 140) + 'px', height: (120 + (i * 41) % 140) + 'px', borderRadius: '50%', left: ((i * 197) % 1000) + 'px', top: ((i * 331) % 1800) + 'px', background: `radial-gradient(closest-side, ${[GOLD, RED, '#7fb2ff'][i % 3]}55, transparent)`, filter: 'blur(10px)' }));
    const BULBS = Array.from({ length: 13 }, (_, i) => { const x = 20 + i * 85, y = 70 + Math.sin(i / 12 * Math.PI) * 60; return el(stage, 'x-bulb', { left: x + 'px', top: y + 'px', background: [RED, GOLD, GREEN, '#7fb2ff'][i % 4] }); });
    const WIRE = el(stage, 'x-abs', { left: '0', top: '0', width: '1080px', height: '200px' }, '<svg viewBox="0 0 1080 200" width="1080" height="200"><path d="M0 70 Q 540 190 1080 70" stroke="#2b3a66" stroke-width="4" fill="none"/></svg>');
    const SNOW = Array.from({ length: 70 }, (_, i) => { const sz = 4 + (i % 5) * 3; const f = el(stage, 'x-snow', { width: sz + 'px', height: sz + 'px', opacity: .5 + (i % 4) * .12 }); f._x = (i * 157) % 1080; f._y = (i * 263) % 1920; f._v = 40 + (i % 6) * 22; f._s = sz; return f; });
    F.push(t => { SNOW.forEach((f, i) => { f.style.left = (f._x + Math.sin(t * .8 + i) * 30) + 'px'; f.style.top = (((f._y + t * f._v) % 1960) - 20) + 'px'; f.style.filter = f._s > 12 ? 'blur(2px)' : 'none'; });
      BULBS.forEach((b, i) => { const on = .55 + .45 * Math.sin(t * 3 + i * 1.7); b.style.opacity = on; b.style.boxShadow = `0 0 ${10 + on * 26}px ${b.style.background}`; }); BOK.forEach((b, i) => { b.style.transform = `translateY(${Math.sin(t * .5 + i) * 30}px)`; }); });

    // ---- the big gift box (anchor)
    const BIGB = box(stage, RED, GOLD, { zIndex: 20 });
    const BEAM = el(stage, 'x-abs', { zIndex: 19, background: 'linear-gradient(0deg, rgba(255,226,140,.75), rgba(255,226,140,0))', clipPath: 'polygon(30% 100%, 70% 100%, 100% 0, 0 0)', filter: 'blur(6px)' });
    const JER = CLUBS.map(([f]) => el(stage, 'x-img', { zIndex: 21, backgroundImage: `url(${IMG(f + '.png')})`, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.5))' }));
    const BX = [[0, { x: 330, y: -700, w: 420, h: 440 }], [.15, { x: 330, y: -700, w: 420, h: 440 }], [.55, { x: 330, y: 1420, w: 420, h: 440 }, z => z * z], [T.sapin, { x: 330, y: 1420, w: 420, h: 440 }], [T.sapin + .6, { x: 340, y: 1950, w: 400, h: 420 }], [T.end - .6, { x: 340, y: 1950, w: 400, h: 420 }], [T.end, { x: 290, y: 1080, w: 500, h: 520 }, bk]];
    F.push(t => { const g = kfo(t, BX); Object.assign(BIGB.style, { left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px' });
      const land = prog(t, .55, .35), sq = t > .55 && t < .9 ? Math.sin(land * Math.PI) : 0; const land2 = prog(t, T.end, .35), sq2 = t > T.end + .2 && t < T.end + .55 ? Math.sin(prog(t, T.end + .2, .35) * Math.PI) : 0;
      BIGB.style.transform = `scaleY(${1 - (sq + sq2) * .1}) scaleX(${1 + (sq + sq2) * .06})`; BIGB.style.transformOrigin = '50% 100%';
      const open1 = prog(t, T.offre - .1, .4, bk), close1 = prog(t, T.sapin - .3, .3, io), open2 = prog(t, T.end + .5, .4, bk); const op = Math.max(open1 * (1 - close1), open2);
      BIGB._lid.style.transform = `translateY(${-op * 140}px) rotate(${-op * 28}deg)`;
      const bv = Math.max(Math.min(prog(t, T.offre, .3), 1 - close1), prog(t, T.end + .6, .4)); BEAM.style.display = bv > 0 ? '' : 'none'; Object.assign(BEAM.style, { left: (g.x - 100) + 'px', top: (g.y - 760) + 'px', width: (g.w + 200) + 'px', height: '900px', opacity: bv * (.8 + .2 * Math.sin(t * 6)) });
      // the jersey rising out of the box, flipping to the next club on every name
      let ci = 0; T.clubs.forEach((c, i) => { if (t >= c) ci = i; }); const lastC = Math.max(-9, ...T.clubs.filter(c => c <= t + .15)), fk = clamp((t - (lastC - .15)) / .3), flip = lastC > T.clubs[0] - .2 && t > T.clubs[0] ? Math.abs(Math.cos(fk * Math.PI)) : 1;
      const rise = prog(t, T.offre + .1, .6, bk), sink = prog(t, T.sapin - .4, .3, io);
      JER.forEach((j, i) => { const on = i === ci && rise > 0 && sink < 1; j.style.display = on ? '' : 'none'; if (!on) return; Object.assign(j.style, { left: '330px', width: '420px', height: '440px', top: (lerp(1450, 1000, clamp(rise)) + sink * 600) + 'px' }); j.style.transform = `scaleX(${flip}) rotate(${Math.sin(t * 1.4) * 3}deg)`; j.style.opacity = 1 - sink; }); });

    // ---- the jersey tree (built as the names are said)
    const TS = [[465, 240], [365, 430], [565, 430], [265, 620], [465, 620], [665, 620]];   // slots (top-left of 150×170 cards)
    const TREE = CLUBS.map(([f]) => el(stage, 'x-abs', { width: '150px', height: '170px', borderRadius: '20px', background: '#fff', boxShadow: '0 16px 40px rgba(0,0,0,.4)', zIndex: 22 }, `<div class="x-img" style="inset:10px;background-image:url(${IMG(f + '.png')})"></div>`));
    const TRUNK = el(stage, 'x-abs', { left: '505px', top: '790px', width: '70px', height: '100px', borderRadius: '10px', background: 'linear-gradient(90deg,#6b3e1f,#8b5a2b,#6b3e1f)', zIndex: 21 });
    const STAR = el(stage, 'x-abs', { left: '490px', top: '120px', width: '100px', height: '100px', zIndex: 23 }, `<svg viewBox="0 0 24 24" width="100" height="100"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="${GOLD}" stroke="#fff3bf" stroke-width=".8"/></svg>`);
    const GAR = el(stage, 'x-abs', { left: '0', top: '0', width: '1080px', height: '1920px', zIndex: 24, pointerEvents: 'none' }, `<svg viewBox="0 0 1080 1920" width="1080" height="1920"><path id="gp" d="M340 410 Q 540 480 740 410 M 240 600 Q 540 690 840 600 M 170 790 Q 540 890 910 790" stroke="${GOLD}" stroke-width="7" fill="none" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" stroke-dashoffset="1000"/></svg>`);
    const gp = GAR.querySelector('#gp');
    const GIFT = [0, 1, 2, 3].map(i => box(stage, i < 3 ? (i % 2 ? GREEN : RED) : GOLD, i < 3 ? GOLD : RED, { zIndex: 25, width: '220px', height: '230px', left: (40 + i * 255) + 'px', top: '1250px' }));
    F.push(t => { const tk = Math.min(1, 1 - prog(t, T.noel, .1));
      TREE.forEach((c, i) => { const a = T.clubs[i] + .15, k = prog(t, a, .6, io), [tx, ty] = TS[i];
        let x = lerp(465, tx, k), y = lerp(1100, ty, k) - Math.sin(k * Math.PI) * 120, sc = lerp(.5, 1, k), o = k > 0 ? 1 : 0;
        // "Et pour Noël": each jersey drops into a small gift box (six into four: 1-3 go to boxes 1-3, the rest fade; the 4th box gets Milan)
        const tgt = [0, 1, 2, -1, -1, 3][i];
        if (t > T.noel) { const q = prog(t, T.noel + (tgt >= 0 ? tgt * .15 : 0), .6, io); if (tgt >= 0) { x = lerp(tx, 40 + tgt * 255 + 35, q); y = lerp(ty, 1250 + 40, q) - Math.sin(q * Math.PI) * 160; sc = lerp(1, .8, q); o = 1 - prog(t, T.noel + tgt * .15 + .55, .1); } else { o = 1 - q; } }
        c.style.display = o > 0 ? '' : 'none'; c.style.left = x + 'px'; c.style.top = y + 'px'; c.style.opacity = o; c.style.transform = `scale(${sc}) rotate(${Math.sin(t * 2 + i) * (t > T.sapin ? 3 : 0)}deg)`; c.style.boxShadow = t > T.sapin + .5 && t < T.noel ? `0 0 0 4px ${GOLD}, 0 0 30px rgba(242,193,78,.6)` : '0 16px 40px rgba(0,0,0,.4)'; });
      const tv = Math.min(prog(t, T.sapin, .4, bk), 1 - prog(t, T.noel + .2, .4)); TRUNK.style.display = tv > 0 ? '' : 'none'; TRUNK.style.transform = `scaleY(${clamp(tv)})`; TRUNK.style.transformOrigin = '50% 0';
      const sk = prog(t, T.sapin + .7, .45, bk); STAR.style.display = sk > 0 && tv > 0 ? '' : 'none'; STAR.style.transform = `scale(${sk * (1 + .08 * Math.sin(t * 5))}) rotate(${(1 - clamp(sk)) * 90}deg)`; STAR.style.filter = `drop-shadow(0 0 ${20 + 15 * Math.sin(t * 5)}px rgba(242,193,78,.9))`; STAR.style.opacity = tv;
      gp.setAttribute('stroke-dashoffset', 1000 - prog(t, T.sapin + .3, .9, io) * 1000); GAR.style.opacity = tv;
      // gift boxes: rise in, lids close on 1-3 with badges, 4th turns gold and gets the tag
      GIFT.forEach((g, i) => { const k = prog(t, T.noel - .1 + i * .08, .45, bk), out = prog(t, T.price, .3); g.style.display = k > 0 && out < 1 ? '' : 'none'; g.style.transform = `translateY(${(1 - clamp(k)) * 500}px) scale(${1 - out * .2})`; g.style.opacity = 1 - out;
        const cl = i < 3 ? prog(t, T.trois + i * .2, .3, bk) : prog(t, T.offert + .3, .3, bk); const open = 1 - cl; g._lid.style.transform = `translateY(${-open * 60}px) rotate(${-open * 20}deg)`;
        const land = i < 3 ? T.trois + i * .2 + .3 : T.offert + .6; const bq = t > land && t < land + .3 ? Math.sin((t - land) / .3 * Math.PI) : 0; g._body.style.transform = `scaleY(${1 - bq * .08})`; }); });
    const BAD = [0, 1, 2].map(i => el(stage, 'x-badge', {}, i + 1));
    const TAG = el(stage, 'x-abs', { zIndex: 46, padding: '12px 26px', borderRadius: '16px', background: GOLD, color: INK, fontSize: '40px', fontWeight: 900, transformOrigin: '50% -40px', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)' }, 'OFFERT');
    const STR = el(stage, 'x-abs', { width: '3px', height: '60px', background: '#fff3bf', zIndex: 45 });
    const BURST = Array.from({ length: 40 }, (_, i) => { const b = el(stage, 'x-snow', { width: (8 + (i % 4) * 4) + 'px', height: (8 + (i % 4) * 4) + 'px', zIndex: 47, background: i % 3 ? '#fff' : GOLD }); b._a = i / 40 * Math.PI * 2; b._v = 300 + (i * 37) % 400; return b; });
    const BIG = el(stage, 'x-cap', { top: '520px', fontSize: '300px', fontWeight: 900, letterSpacing: '-.05em', zIndex: 40 }, `<span class="w">3</span><span class="w" style="color:${GOLD}">+</span><span class="w" style="color:${GOLD};text-shadow:0 0 60px rgba(242,193,78,.8)">1</span>`); const BW = [...BIG.querySelectorAll('.w')];
    F.push(t => { BAD.forEach((b, i) => { const k = prog(t, T.trois + i * .2 + .25, .3, bk), o = prog(t, T.price, .3); b.style.display = k > 0 && o < 1 ? '' : 'none'; b.style.left = (40 + i * 255 + 180) + 'px'; b.style.top = '1240px'; b.style.transform = `scale(${k * (1 - o)})`; });
      const tk = prog(t, T.offert + .5, .35, bk), to = prog(t, T.price, .3), sw = Math.sin((t - T.offert - .5) * 7) * 22 * Math.exp(-(t - T.offert - .5) * 1.6); TAG.style.display = STR.style.display = tk > 0 && to < 1 ? '' : 'none'; TAG.style.left = (40 + 3 * 255 + 30) + 'px'; TAG.style.top = '1180px'; TAG.style.transform = `rotate(${sw}deg) scale(${tk})`; TAG.style.opacity = 1 - to; STR.style.left = (40 + 3 * 255 + 110) + 'px'; STR.style.top = '1130px'; STR.style.opacity = 1 - to;
      const bt = t - T.offert - .55; BURST.forEach(b => { const vis = bt > 0 && bt < 1.4; b.style.display = vis ? '' : 'none'; if (!vis) return; const r = b._v * bt; b.style.left = 40 + 3 * 255 + 110 + Math.cos(b._a) * r + 'px'; b.style.top = 1350 + Math.sin(b._a) * r + 300 * bt * bt + 'px'; b.style.opacity = 1 - bt / 1.4; });
      const bo = prog(t, T.price - .1, .3, io); BIG.style.display = t > T.trois + .1 && bo < 1 ? '' : 'none'; [T.trois + .2, T.offert, T.offert + .3].forEach((a, i) => { const k = prog(t, a, .35, bk); BW[i].style.opacity = clamp(k * 2) * (1 - bo); BW[i].style.transform = `scale(${lerp(1.8, 1, clamp(k))})`; });
      const sh = t > T.offert + .3 ? Math.max(0, 1 - (t - T.offert - .3) / .35) : 0; stage.style.transform = sh > 0 ? `translate(${Math.sin(t * 95) * 16 * sh}px, ${Math.cos(t * 80) * 12 * sh}px)` : ''; });

    // ---- price (slot machine) and the end
    const reel = (txt, size, y) => { const w = el(stage, 'x-cap', { top: y + 'px', fontSize: size + 'px', zIndex: 42 }); const D2 = [...txt].map(ch => { if (!/\d/.test(ch)) { h('span', 'w', w, ch); return null; } const d = h('span', 'x-digit', w); d.innerHTML = '<span class="st">' + Array.from({ length: 30 }, (_, i) => i % 10).concat([+ch]).map(n => `<b>${n}</b>`).join('') + '</span>'; return d; }).filter(Boolean); w._r = D2; return w; };
    const P1 = reel('19,99 €', 220, 660), P1s = el(stage, 'x-cap', { top: '920px', fontSize: '70px', zIndex: 42 }, 'le maillot'), P2 = el(stage, 'x-cap', { top: '1120px', fontSize: '58px', zIndex: 42 }, `4 maillots · <b style="font-size:1.6em;color:${GOLD}">59,97 €</b> <s style="opacity:.6;font-size:.8em">79,96 €</s>`);
    F.push(t => { const vis = t > T.price && t < T.end + .2; [P1, P1s, P2].forEach(x => { x.style.display = vis ? '' : 'none'; });
      P1._r.forEach((d, i) => { const k = prog(t, T.price + .1 + i * .12, .9 + i * .1, oq); d.firstChild.style.transform = `translateY(${-k * 30}em)`; d.firstChild.style.filter = k < .95 ? `blur(${(1 - k) * 6}px)` : 'none'; });
      const ek = prog(t, T.end - .2, .3); P1.style.opacity = 1 - ek; P1s.style.opacity = prog(t, T.price + .9, .3) * (1 - ek); const k2 = prog(t, T.price + 1.4, .4, bk); P2.style.transform = `scale(${k2})`; P2.style.opacity = clamp(k2 * 2) * (1 - ek); });
    const LG = el(stage, 'x-abs', { left: '240px', top: '700px', width: '600px', zIndex: 22, overflow: 'hidden' }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 40px rgba(92,225,230,.6))">`);
    const LS = el(LG, 'x-abs', { top: '-20%', bottom: '-20%', width: '30%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.8), transparent)', mixBlendMode: 'overlay', filter: 'blur(6px)' });
    const URL = el(stage, 'x-abs', { left: '50%', top: '1660px', padding: '22px 46px', borderRadius: '60px', background: GOLD, color: INK, fontSize: '48px', fontWeight: 800, zIndex: 50, whiteSpace: 'nowrap' }, 'elite-maillot.fr');
    F.push(t => { const k = prog(t, T.end + .6, .7, bk); LG.style.display = k > 0 ? '' : 'none'; LG.style.top = lerp(1150, 400, clamp(k)) + 'px'; LG.style.transform = `scale(${lerp(.4, 1, clamp(k))})`; LG.style.opacity = clamp(k * 2); LS.style.left = lerp(-40, 130, prog(t, T.end + 1.4, .9, io)) + '%';
      const u = prog(t, T.joyeux + .8, .4, bk); URL.style.display = u > 0 ? '' : 'none'; URL.style.transform = `translateX(-50%) scale(${u})`; });

    const CAPS = [cap(['Cette', 'année…'], 600, 110, [T.c1, T.c1 + .25], T.offre + .1), cap(['offre-lui', 'son', '*maillot.'], 600, 100, [T.offre, T.offre + .3, T.offre + .45], T.clubs[0])];
    CLUBS.forEach(([, n], i) => CAPS.push(cap([n], 870, 100, T.clubs[i], T.clubs[i + 1] ?? T.sapin)));
    CAPS.push(cap(['Tout', 'le', 'foot,'], 960, 96, [T.sapin, T.sapin + .15, T.sapin + .3], T.noel), cap(['sous', 'le', '*sapin.'], 1080, 110, [T.sapin + .6, T.sapin + .75, T.sapin + .9], T.noel, GREEN),
      cap(['Et', 'pour', '*Noël…'], 260, 110, [T.noel, T.noel + .15, T.noel + .3], T.trois),
      cap(['3', '*achetés,'], 230, 100, [T.trois, T.trois + .15], T.offert), cap(['le', '4ème', '*offert.'], 230, 100, [T.offert, T.offert + .15, T.offert + .3], T.price, '#b8862a'),
      cap(['*Joyeux', '*Noël'], 900, 120, [T.joyeux, T.joyeux + .25], D + 1));
    return t => { F.forEach(f => f(t)); CAPS.forEach(f => f(t)); };
  };
})();
