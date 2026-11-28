// Élite Maillot — Brésil jackets, the eye-grabbing cut (same voice-over keys, no cut, the jacket card is the anchor):
//  frame 1: white flash, the jacket drops in and squashes on landing · "Brésil": the screen floods yellow, a giant
//  BRÉSIL marquee runs behind · each colour: the jacket flips like a card and the screen floods with that colour, the
//  giant word becomes its name · "Six couleurs": six jackets rain into a grid and bounce · "choisir": the lights go
//  down, a spotlight sweeps the grid · "ne choisis pas": three light up ①②③ · "trois": they fly into a big bag ·
//  "offerte": screen shake, giant +1 OFFERTE, confetti, the anchor drops in · price: slot-machine digits 39,99 €,
//  then 4 vestes 119,97 € (159,96 € struck) · end: the bag floods navy, logo shine, tagline, url.
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back;
  const BLUE = '#2347e0', INK = '#0d1a4a', TEAL = '#5ce1e6', YEL = '#ffd60a', GRN = '#009c3b';
  const COL = [['rose', 'ROSE', '#f7a8bb'], ['ciel', 'BLEU CIEL', '#8fc6d1'], ['nuit', 'BLEU NUIT', '#18305e'], ['noir', 'NOIR', '#111114'], ['vert', 'VERT', '#7fbf95'], ['beige', 'BEIGE', '#e6d3ad']];
  const CSS = `
  @font-face { font-family: ArchivoP; src: url(../../short-editing/engine/fonts/Archivo.ttf); font-weight: 100 900; font-stretch: 62% 125%; }
  .pu { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; background:#000; }
  .pu .u-stage { position:absolute; inset:0; overflow:hidden; }
  .pu .u-abs { position:absolute; box-sizing:border-box; }
  .pu .u-img { position:absolute; background: center/contain no-repeat; }
  .pu .u-giant { position:absolute; left:0; white-space: nowrap; font-family: ArchivoP; font-weight: 900; font-variation-settings: 'wdth' 62, 'wght' 900; font-size: 420px; line-height: .9; letter-spacing: -.01em; }
  .pu .u-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 800; letter-spacing: -.035em; line-height: 1.04; white-space: nowrap; z-index: 60; }
  .pu .u-cap .w { display:inline-block; margin: 0 .1em; }
  .pu .u-hl { display:inline-block; padding: 0 .18em .04em; border-radius: .18em; }
  .pu .u-badge { position:absolute; width: 64px; height: 64px; border-radius: 50%; background: ${BLUE}; color:#fff; font-size: 32px; font-weight: 800; display:grid; place-items:center; box-shadow: 0 0 0 6px #fff, 0 8px 20px rgba(35,71,224,.4); z-index: 45; }
  .pu .u-conf { position:absolute; width: 18px; height: 30px; border-radius: 4px; z-index: 58; }
  .pu .u-digit { display:inline-block; height: 1em; line-height: 1em; overflow:hidden; vertical-align: top; }
  .pu .u-digit .st { display:block; } .pu .u-digit b { display:block; height: 1em; line-height: 1em; font-weight: inherit; }
  `;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const lum = c => { const [r, g, b] = hex(c); return (r * .299 + g * .587 + b * .114) / 255; };

  SCENES.punch = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'pu', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const stage = el(R, 'u-stage');
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const cap = (words, y, size, a, b, color, hl) => {
      const c = el(R, 'u-cap', { top: y + 'px', fontSize: size + 'px' });
      const W = words.map(w => { const k = w.startsWith('*'), x = w.replace(/^\*/, ''); const sp = h('span', 'w', c, k ? `<span class="u-hl">${x}</span>` : x); sp._k = k ? sp.firstChild : null; return sp; });
      const at = i => Array.isArray(a) ? a[i] : a + i * .08;
      return t => { const out = prog(t, b - .2, .2, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : ''; const col = typeof color === 'function' ? color(t) : color; c.style.color = col;
        W.forEach((sp, i) => { const k = prog(t, at(i), .3, bk); sp.style.opacity = clamp(k * 2) * (1 - out); sp.style.transform = `translateY(${(1 - clamp(k)) * 50 - out * 30}px) scale(${lerp(.6, 1, clamp(k))})`;
          if (sp._k) { const q = prog(t, at(i) + .1, .3, oq); const hc = typeof hl === 'function' ? hl(t) : hl; sp._k.style.background = `linear-gradient(90deg, ${hc} ${q * 100}%, transparent ${q * 100}%)`; sp._k.style.color = q > .5 ? (lum(hc) > .55 ? INK : '#fff') : col; } }); };
    };
    const F = [];

    // ---- background floods: a base colour + a growing circle per event
    const BASE = el(stage, 'u-abs', { inset: '0' });
    const FLOODS = [];
    const flood = (t0, color, cx, cy) => { const c = el(stage, 'u-abs', { borderRadius: '50%', background: color }); FLOODS.push([t0, color, cx, cy, c]); };
    flood(.02, '#ffffff', 540, 820); flood(.18, '#0d1440', 540, 820); flood(T.veste, YEL, 540, 820);
    COL.forEach(([, , c], i) => flood(T.colors[i], c, 540, 820));
    flood(T.six, '#eef0fb', 540, 820); flood(T.price - .05, BLUE, 540, 1500); flood(T.end, '#0c1749', 540, 1500);
    F.push(t => { let base = '#000';
      FLOODS.forEach(([t0, col, cx, cy, c], i) => { const k = prog(t, t0, i < 2 ? .12 : .55, k2 => 1 - Math.pow(1 - k2, 3)); const done = k >= 1; c.style.display = k > 0 && !done ? '' : 'none'; if (done) base = col;
        const r = k * 2300; Object.assign(c.style, { left: (cx - r) + 'px', top: (cy - r) + 'px', width: r * 2 + 'px', height: r * 2 + 'px' }); });
      BASE.style.background = base; });
    const bgAt = t => { let b = '#000'; FLOODS.forEach(([t0, col]) => { if (t >= t0 + .3) b = col; }); return b; };
    const fg = t => lum(bgAt(t)) > .55 ? INK : '#fff';

    // ---- giant marquee word behind the jacket
    const GW = [0, 1].map(i => el(stage, 'u-giant', { top: (560 + i * 400) + 'px' }));
    F.push(t => { let word = '', col = 'rgba(255,255,255,.12)', vis = t > T.veste && t < T.six;
      if (vis) { word = 'BRÉSIL'; let ci = -1; T.colors.forEach((c, i) => { if (t >= c) ci = i; }); if (ci >= 0) word = COL[ci][1];
        const b = bgAt(t); col = ci < 0 ? GRN : lum(b) > .55 ? 'rgba(13,26,74,.16)' : 'rgba(255,255,255,.16)'; }
      GW.forEach((g, i) => { g.style.display = vis ? '' : 'none'; if (!vis) return; g.textContent = (word + ' · ').repeat(6); g.style.color = i ? 'transparent' : col; g.style.webkitTextStroke = i ? `4px ${col}` : '0'; if (word === 'BRÉSIL' && !i) g.style.color = GRN;
        g.style.transform = `translateX(${(i ? -1 : 1) * ((t * 260) % 1400) - 1400 * (i ? 0 : 1)}px)`; }); });

    // ---- ANCHOR: the jacket card
    const A = el(stage, 'u-abs', { zIndex: 20, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,30,.4)' });
    const AJ = COL.map(([f]) => el(A, 'u-img', { inset: '5%', backgroundImage: `url(${IMG('v-' + f + '.png')})` }));
    const tileXY = i => [[60, 390, 720][i % 3], [560, 980][Math.floor(i / 3)]];
    const AK = [[0, { x: 230, y: -900, w: 620, h: 780, r: 44 }], [.1, { x: 230, y: -900, w: 620, h: 780, r: 44 }], [.45, { x: 230, y: 430, w: 620, h: 780, r: 44 }, k => 1 - Math.pow(1 - k, 2)], [T.six, { x: 230, y: 430, w: 620, h: 780, r: 44 }], [T.six + .5, { x: tileXY(5)[0], y: tileXY(5)[1], w: 300, h: 380, r: 30 }],
      [T.offerte + .25, { x: tileXY(5)[0], y: tileXY(5)[1], w: 300, h: 380, r: 30 }], [T.offerte + .75, { x: 750, y: 1290, w: 220, h: 280, r: 24 }, bk], [T.price - .1, { x: 750, y: 1290, w: 220, h: 280, r: 24 }], [T.price + .3, { x: 750, y: 1290, w: 220, h: 280, r: 24, o: 0 }]];
    const CI = t => { let c = 0; T.colors.forEach((x, i) => { if (t >= x) c = i; }); return c; };
    F.push(t => { const g = kfo(t, AK); A.style.display = (g.o ?? 1) <= .01 ? 'none' : ''; Object.assign(A.style, { left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px', borderRadius: g.r + 'px', opacity: g.o ?? 1 });
      // landing squash, card flip on every colour, gentle sway
      const land = prog(t, .45, .35), sq = t > .45 && t < .8 ? Math.sin(land * Math.PI) : 0;
      const lastC = Math.max(-9, ...T.colors.filter(c => c <= t + .18)), fk = clamp((t - (lastC - .18)) / .36), flip = t < T.six && lastC > 0 ? Math.cos(fk * Math.PI) : 1;
      A.style.transform = `perspective(1400px) rotateY(${t > .8 && t < T.six ? Math.sin(t * 1.1) * 6 : 0}deg) scaleX(${Math.abs(flip) * (1 + sq * .08)}) scaleY(${1 - sq * .1}) rotate(${(1 - clamp((t - .1) / .4)) * 12}deg)`; A.style.transformOrigin = '50% 100%';
      const shown = CI(t);
      AJ.forEach((j, i) => { j.style.opacity = i === shown ? 1 : 0; });
      if (t > T.offerte + .8 && t < T.price) A.style.boxShadow = `0 0 0 6px ${TEAL}, 0 0 50px rgba(92,225,230,.7)`; else A.style.boxShadow = '0 40px 90px rgba(0,0,30,.35)'; });
    const RING = el(stage, 'u-abs', { borderRadius: '60px', border: '6px solid #fff', zIndex: 19 });
    F.push(t => { const k = clamp((t - .5) / 1.0); RING.style.display = k > 0 && k < 1 ? '' : 'none'; const e = E.outQuint(k); Object.assign(RING.style, { left: (230 - e * 60) + 'px', top: (430 - e * 60) + 'px', width: (620 + e * 120) + 'px', height: (780 + e * 120) + 'px', opacity: 1 - k }); });
    const B1 = el(stage, 'u-badge', {}, '1');
    F.push(t => { const k = prog(t, T.premier, .3, bk), o = prog(t, T.veste, .2); B1.style.display = k > 0 && o < 1 ? '' : 'none'; B1.style.left = '815px'; B1.style.top = '400px'; B1.style.transform = `scale(${k * (1 - o)})`; });

    // ---- rain of jackets into the grid (tiles 0..4; tile 5 is the anchor)
    const TILE = COL.map(([f], i) => { const c = el(stage, 'u-abs', { width: '300px', height: '380px', borderRadius: '30px', background: '#fff', overflow: 'hidden', boxShadow: '0 24px 60px rgba(20,30,90,.22)', zIndex: 18 }); el(c, 'u-img', { inset: '6%', backgroundImage: `url(${IMG('v-' + f + '.png')})` }); return c; });
    const PICK = [0, 2, 4];
    // spotlight
    const SPOT = el(stage, 'u-abs', { inset: '0', zIndex: 30, pointerEvents: 'none' });
    const tc = i => [tileXY(i)[0] + 150, tileXY(i)[1] + 190], HOPS = [5, 1, 3, 0, 4, 2, 5];
    const BADGE = PICK.map((_, i) => el(stage, 'u-badge', {}, i + 1));
    const Q = el(stage, 'u-abs', { padding: '10px 26px', borderRadius: '30px', background: '#fff', color: INK, fontSize: '56px', fontWeight: 900, zIndex: 33 }, '?');
    // bag
    const BAG = el(stage, 'u-abs', { width: '980px', height: '520px', left: '50px', zIndex: 17 });
    const bagBody = el(BAG, 'u-abs', { left: '0', right: '0', top: '60px', bottom: '0', borderRadius: '30px 30px 46px 46px', background: '#fff', boxShadow: '0 40px 90px rgba(20,30,90,.3)' });
    el(BAG, 'u-abs', { left: '330px', width: '320px', top: '-60px', height: '160px', border: '14px solid #fff', borderBottom: 'none', borderRadius: '160px 160px 0 0' });
    const SLOTS = [0, 1, 2, 3].map(i => el(bagBody, 'u-abs', { left: (20 + i * 237) + 'px', top: '20px', width: '220px', height: '290px', borderRadius: '24px', border: '3px dashed #cfd6f2' }));
    const CNT = el(stage, 'u-badge', { width: '110px', height: '110px', fontSize: '50px', zIndex: 48 }, '0');
    F.push(t => {
      const bagY = kfo(t, [[T.trois - .4, { y: 1960 }], [T.trois, { y: 1250 }, bk], [T.price + .4, { y: 1250 }], [T.price + .9, { y: 1960 }]]).y; BAG.style.top = bagY + 'px'; BAG.style.display = t > T.trois - .4 && t < T.price + .35 ? '' : 'none'; BAG.style.opacity = 1 - prog(t, T.price, .3); BAG.style.transform = `scale(${1 - prog(t, T.price, .3) * .15})`;
      TILE.forEach((c, i) => { if (i === 5) { c.style.display = 'none'; return; }
        const a = T.six + .1 + [0, .1, .2, .3, .4][i] , k = prog(t, a, .55, E.out || (z => 1 - (1 - z) * (1 - z))); const [x, y] = tileXY(i);
        let gx = x, gy = lerp(-500, y, k), sc = 1, o = 1, bounce = t > a + .55 ? Math.sin(clamp((t - a - .55) / .35) * Math.PI) * 18 * (1 - clamp((t - a - .55) / .35)) : 0;
        const slot = PICK.indexOf(i);
        if (t > T.trois && slot >= 0) { const q = prog(t, T.trois + slot * .15, .5, io); gx = lerp(x, 50 + 20 + slot * 237, q); gy = lerp(y, bagY + 60 + 20, q) - Math.sin(q * Math.PI) * 200; sc = lerp(1, .73, q); }
        else if (t > T.trois - .2 && slot < 0) { o = 1 - prog(t, T.trois - .2, .3); }
        if (t > T.price) o = 1 - prog(t, T.price, .3);
        c.style.display = k > 0 && o > 0 ? '' : 'none'; c.style.left = gx + 'px'; c.style.top = (gy - bounce) + 'px'; c.style.opacity = o; c.style.transformOrigin = '0 0'; c.style.transform = `scale(${sc})`; c.style.zIndex = slot >= 0 && t > T.trois ? 26 : 18;
        c.style.filter = t > T.hesit && t < T.trois && !(t > T.pick && slot >= 0) ? `brightness(${t > T.pick ? .5 : 1})` : 'none'; });
      // lights down + spotlight sweep, then three light up
      const dark = Math.min(prog(t, T.hesit - .2, .3), 1 - prog(t, T.trois - .1, .3)); SPOT.style.display = dark > 0 ? '' : 'none';
      if (dark > 0) { let sx, sy; if (t < T.pick) { const dt = (T.pick - T.hesit) / HOPS.length, n = clamp((t - T.hesit) / dt, 0, HOPS.length - 1), j = Math.floor(n), f = io(n - j), P = tc(HOPS[j]), Qp = tc(HOPS[Math.min(j + 1, HOPS.length - 1)]); sx = lerp(P[0], Qp[0], f); sy = lerp(P[1], Qp[1], f);
          SPOT.style.background = `radial-gradient(circle 230px at ${sx}px ${sy}px, rgba(0,0,0,0) 0, rgba(0,0,0,0) 210px, rgba(5,8,30,${.82 * dark}) 240px)`; Q.style.display = ''; Q.style.left = (sx - 50) + 'px'; Q.style.top = (sy - 330 + Math.sin(t * 8) * 10) + 'px'; }
        else { Q.style.display = 'none'; const g = PICK.map(i => tc(i)).map(([x, y]) => `radial-gradient(circle 230px at ${x}px ${y}px, rgba(0,0,0,0) 0, rgba(0,0,0,0) 210px, rgba(0,0,0,0) 211px)`); SPOT.style.background = `rgba(5,8,30,${.55 * dark})`; } }
      else Q.style.display = 'none';
      BADGE.forEach((b, i) => { const [x, y] = tileXY(PICK[i]), k = prog(t, T.pick + .25 + i * .2, .3, bk), o = prog(t, T.trois, .2); b.style.display = k > 0 && o < 1 ? '' : 'none'; b.style.left = (x + 255) + 'px'; b.style.top = (y - 24) + 'px'; b.style.transform = `scale(${k * (1 - o)})`; b.style.zIndex = 34; });
      const n = [0, 1, 2].filter(i => t > T.trois + i * .15 + .5).length + (t > T.offerte + .75 ? 1 : 0), lastHit = [0, 1, 2].map(i => T.trois + i * .15 + .5).concat([T.offerte + .75]).filter(x => x <= t).pop() ?? -9, bb = Math.max(0, 1 - (t - lastHit) / .3);
      CNT.style.display = t > T.trois + .3 && t < T.price + .4 ? '' : 'none'; CNT.style.left = '900px'; CNT.style.top = (bagY - 10) + 'px'; CNT.textContent = n > 3 ? '3+1' : n; CNT.style.fontSize = n > 3 ? '36px' : '50px'; CNT.style.background = n > 3 ? TEAL : BLUE; CNT.style.color = n > 3 ? INK : '#fff'; CNT.style.transform = `scale(${1 + bb * .35})`;
      bagBody.style.transform = `scaleY(${1 - bb * .05})`; bagBody.style.transformOrigin = '50% 100%'; SLOTS.forEach(sl => { sl.style.opacity = 1 - prog(t, T.offerte + .8, .3); }); });

    // ---- offer: shake, giant +1 OFFERTE, confetti
    const OFF = el(stage, 'u-cap', { top: '420px', fontSize: '300px', fontWeight: 900, color: INK, zIndex: 40 }, `<span class="w" style="color:${TEAL};text-shadow:0 0 60px rgba(92,225,230,.7)">+1</span>`);
    const OFF2 = el(stage, 'u-cap', { top: '730px', fontSize: '130px', fontWeight: 900, zIndex: 40 }, `<span class="u-hl" style="background:${BLUE};color:#fff">OFFERTE</span>`);
    const CONF = Array.from({ length: 46 }, (_, i) => { const c = el(stage, 'u-conf', { background: [TEAL, BLUE, YEL, '#ff5c8a', '#fff'][i % 5] }); c._vx = Math.cos(i * 2.4) * (300 + (i * 37) % 500); c._vy = -900 - (i * 53) % 700; c._r = (i * 47) % 360; return c; });
    F.push(t => { const k = prog(t, T.offerte, .35, bk), o = prog(t, T.price - .1, .3); OFF.style.display = OFF2.style.display = k > 0 && o < 1 ? '' : 'none'; OFF.style.transform = `scale(${lerp(2.2, 1, clamp(k))}) rotate(${(1 - clamp(k)) * -10}deg)`; OFF.style.opacity = clamp(k * 2) * (1 - o);
      const k2 = prog(t, T.offerte + .3, .35, bk); OFF2.style.transform = `scale(${k2}) rotate(-4deg)`; OFF2.style.opacity = 1 - o;
      const ct = t - T.offerte - .1; CONF.forEach(c => { const vis = ct > 0 && ct < 2.4; c.style.display = vis ? '' : 'none'; if (!vis) return; c.style.left = 540 + c._vx * ct + 'px'; c.style.top = 900 + c._vy * ct + 900 * ct * ct + 'px'; c.style.transform = `rotate(${c._r + ct * 600}deg) scaleX(${Math.cos(ct * 9 + c._r)})`; c.style.opacity = 1 - clamp((ct - 1.8) / .6); });
      // screen shake on the offer and on the price
      const sh = Math.max(0, 1 - (t - T.offerte) / .35) * (t > T.offerte ? 1 : 0) + Math.max(0, 1 - (t - T.price - .4) / .3) * (t > T.price + .4 ? .6 : 0);
      stage.style.transform = sh > 0 ? `translate(${Math.sin(t * 95) * 18 * sh}px, ${Math.cos(t * 80) * 14 * sh}px)` : ''; });

    // ---- price: slot-machine digits
    const reel = (txt, size) => { const wrap = el(stage, 'u-cap', { fontSize: size + 'px', zIndex: 42 }); const R2 = [...txt].map(ch => { if (!/\d/.test(ch)) return h('span', 'w', wrap, ch) && null; const d = h('span', 'u-digit', wrap); d.innerHTML = '<span class="st">' + Array.from({ length: 30 }, (_, i) => i % 10).concat([+ch]).map(n => `<b>${n}</b>`).join('') + '</span>'; return d; }); wrap._r = R2.filter(Boolean); return wrap; };
    const P1 = reel('39,99 €', 220), P1s = el(stage, 'u-cap', { top: '900px', fontSize: '70px', zIndex: 42 }, 'la veste');
    const P2 = el(stage, 'u-cap', { top: '1130px', fontSize: '60px', zIndex: 42 }, '4 vestes · <b style="font-size:1.6em">119,97 €</b> <s style="opacity:.6;font-size:.8em">159,96 €</s>');
    P1.style.top = '640px';
    F.push(t => { const vis = t > T.price && t < T.end + .2; [P1, P1s, P2].forEach(x => { x.style.display = vis ? '' : 'none'; x.style.color = '#fff'; });
      P1._r.forEach((d, i) => { const k = prog(t, T.price + .1 + i * .12, .9 + i * .1, oq); const n = 30; d.firstChild.style.transform = `translateY(${-k * n}em)`; d.firstChild.style.filter = k < .95 ? `blur(${(1 - k) * 6}px)` : 'none'; });
      const pk = prog(t, T.price + .1, .35, bk); P1.style.transform = `scale(${lerp(.6, 1, clamp(pk))})`; P1s.style.opacity = prog(t, T.price + .9, .3); const k2 = prog(t, T.price + 1.5, .4, bk); P2.style.transform = `scale(${k2})`; P2.style.opacity = clamp(k2 * 2) * (1 - prog(t, T.end, .2)); P1.style.opacity = 1 - prog(t, T.end, .2); P1s.style.opacity *= 1 - prog(t, T.end, .2); });

    // ---- end
    const LG = el(stage, 'u-abs', { left: '170px', top: '480px', width: '740px', zIndex: 50, overflow: 'hidden' }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 40px rgba(92,225,230,.6))">`);
    const LS = el(LG, 'u-abs', { top: '-20%', bottom: '-20%', width: '30%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.8), transparent)', mixBlendMode: 'overlay', filter: 'blur(6px)' });
    const URL = el(stage, 'u-abs', { left: '50%', top: '1440px', padding: '24px 48px', borderRadius: '60px', background: YEL, color: INK, fontSize: '50px', fontWeight: 800, zIndex: 50, whiteSpace: 'nowrap' }, 'elite-maillot.fr');
    F.push(t => { const k = prog(t, T.end + .3, .5, bk); LG.style.display = k > 0 ? '' : 'none'; LG.style.transform = `scale(${lerp(1.6, 1, clamp(k))})`; LG.style.opacity = clamp(k * 2); LS.style.left = lerp(-40, 130, prog(t, T.end + .9, .9, io)) + '%';
      const u = prog(t, T.prix + .6, .4, bk); URL.style.display = u > 0 ? '' : 'none'; URL.style.transform = `translateX(-50%) scale(${u}) rotate(${(1 - clamp(u)) * -6}deg)`; });

    const CAPS = [cap(["Tu", "l'as", 'remarquée'], 170, 92, [T.c1, T.c1 + .15, T.c1 + .3], T.veste, fg), cap(['*en', '*premier.'], 280, 120, [T.premier, T.premier + .12], T.veste, fg, YEL),
      cap(['La', 'veste', 'du', '*Brésil.'], 190, 110, [T.veste, T.veste + .15, T.veste + .3, T.veste + .45], T.colors[0], INK, GRN)];
    CAPS.push(cap(['Six', '*couleurs.'], 190, 120, [T.six + .1, T.six + .3], T.hesit, INK, BLUE), cap(['Et', 'tu', "n'arrives", 'pas', 'à', '*choisir.'], 200, 80, T.hesit, T.pick, '#fff', YEL),
      cap(['Alors', 'ne', 'choisis', '*pas.'], 200, 100, [T.pick, T.pick + .15, T.pick + .3, T.pick + .45], T.trois, '#fff', YEL), cap(['Prends-en', '*trois,'], 200, 116, [T.trois, T.trois + .3], T.offerte, INK, BLUE),
      cap(['la', '4ème', 'est'], 200, 100, [T.offerte - .1, T.offerte, T.offerte + .1], T.price, INK),
      cap(['Le', 'foot,'], 1060, 120, [T.foot, T.foot + .15], D + 1, '#fff'), cap(['à', 'ton', '*prix.'], 1200, 120, [T.prix, T.prix + .12, T.prix + .24], D + 1, '#fff', YEL));

    return t => { F.forEach(f => f(t)); CAPS.forEach(f => f(t)); };
  };
})();
