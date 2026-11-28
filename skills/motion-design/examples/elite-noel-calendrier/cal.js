// Élite Maillot — Christmas, "le calendrier de l'Avent du foot". Trois Coups look, one continuous camera, a new
// mechanic (not the jackets' one): one numbered door multiplies into a 24-door calendar while the camera pulls out →
// the camera dives on door 7, it swings open in 3D on a jersey → the camera glides door to door, each one opens on a
// club (Real, Barça, Paris, City) → pull back, door 24 glows ("la case de Noël ?") → the calendar recedes, a 4-step
// progress line appears, the three jerseys fly onto steps 1-3 → door 24 lands on step 4 and opens: OFFERT → the step-4
// card becomes the price capsule → it grows to fill the screen → logo, "Joyeux Noël", url.
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back, sm = k => k * k * (3 - 2 * k);
  const BLUE = '#2347e0', INK = '#0d1a4a', TEAL = '#5ce1e6';
  const CSS = `
  .ca { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; }
  .ca .c-bg, .ca .c-glow { position:absolute; inset:0; }
  .ca .c-silk { position:absolute; inset:-20%; }
  .ca .c-cam { position:absolute; left:0; top:0; width:1080px; height:1920px; transform-origin: 0 0; }
  .ca .c-abs { position:absolute; box-sizing:border-box; }
  .ca .c-img { position:absolute; background: center/contain no-repeat; }
  .ca .c-door { position:absolute; width: 200px; height: 200px; perspective: 900px; }
  .ca .c-back { position:absolute; inset:0; border-radius: 26px; background:#fff; box-shadow: 0 18px 40px rgba(0,0,40,.3); overflow:hidden; }
  .ca .c-front { position:absolute; inset:0; border-radius: 26px; transform-origin: 0 50%; backface-visibility: hidden; display:grid; place-items:center; color:#fff; font-weight: 800; font-size: 86px; letter-spacing: -.04em;
    background: linear-gradient(160deg, #6f8cff, #3d5df0 60%, #2c49d8); box-shadow: inset 0 0 0 2px rgba(255,255,255,.5), inset 0 2px 0 rgba(255,255,255,.6), 0 16px 40px rgba(0,0,40,.35); }
  .ca .c-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 700; letter-spacing: -.035em; line-height: 1.06; white-space: nowrap; z-index: 60; }
  .ca .c-cap .w { display:inline-block; margin: 0 .11em; }
  .ca .c-pill { display:inline-block; padding: .04em .42em .1em; border-radius: 1em; border: 6px solid currentColor; }
  .ca .c-u { position:relative; display:inline-block; } .ca .c-u > i { position:absolute; left:1%; right:1%; bottom:-.1em; height:.07em; border-radius:.04em; background: currentColor; transform-origin: 0 50%; }
  .ca .c-chip { position:absolute; padding: 12px 24px; border-radius: 30px; background:#fff; color:${INK}; font-size: 32px; font-weight: 700; white-space: nowrap; box-shadow: 0 10px 30px rgba(0,0,40,.25); }
  .ca .c-badge { position:absolute; width: 56px; height: 56px; border-radius: 50%; background: ${BLUE}; color:#fff; font-size: 28px; font-weight: 800; display:grid; place-items:center; box-shadow: 0 0 0 6px #fff; }
  `;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };

  SCENES.cal = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'ca', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const cap = (words, y, size, a, b, color) => {
      const c = el(R, 'c-cap', { top: y + 'px', fontSize: size + 'px' });
      const W = words.map(w => { const p = w.startsWith('*'), u = w.startsWith('_'), x = w.replace(/^[*_]/, ''); const sp = h('span', 'w', c, p ? `<span class="c-pill">${x}</span>` : u ? `<span class="c-u">${x}<i></i></span>` : x); sp._p = p ? sp.firstChild : null; sp._u = u ? sp.querySelector('i') : null; return sp; });
      const at = i => Array.isArray(a) ? a[i] : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : ''; c.style.color = typeof color === 'function' ? color(t) : color;
        W.forEach((sp, i) => { const k = prog(t, at(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 30 - out * 20}px)`;
          if (sp._p) { const q = prog(t, at(i) + .1, .45, bk); sp._p.style.boxShadow = `0 0 ${30 * q}px rgba(255,255,255,${.7 * q})`; } if (sp._u) sp._u.style.transform = `scaleX(${prog(t, at(i) + .2, .4, oq)})`; }); };
    };
    const bg = el(R, 'c-bg'), silk = el(R, 'c-silk'), glow = el(R, 'c-glow');
    silk.innerHTML = `<svg viewBox="0 0 1400 2400" width="100%" height="100%" preserveAspectRatio="none"><defs><linearGradient id="csg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#dfe5ff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="csb"><feGaussianBlur stdDeviation="16"/></filter></defs>${Array.from({ length: 7 }, (_, i) => `<path d="M-100 ${300 + i * 300} C 400 ${100 + i * 300}, 900 ${600 + i * 300}, 1500 ${250 + i * 300}" stroke="url(#csg)" stroke-width="${80 - i * 7}" fill="none" filter="url(#csb)" opacity="${.45 - i * .04}"/>`).join('')}</svg>`;
    const F = [];
    const SNOW = Array.from({ length: 36 }, (_, i) => { const f = el(R, 'c-abs', { width: (4 + (i % 4) * 3) + 'px', height: (4 + (i % 4) * 3) + 'px', borderRadius: '50%', background: '#fff', zIndex: 4 }); f._x = (i * 157) % 1080; f._y = (i * 263) % 1920; f._v = 30 + (i % 5) * 16; return f; });

    // ---- the calendar (in camera space): 4 × 6 doors, shuffled numbers
    const cam = el(R, 'c-cam');
    const NUM = [7, 15, 2, 19, 11, 4, 22, 12, 9, 17, 1, 14, 20, 6, 18, 3, 13, 23, 8, 21, 5, 16, 10, 24];
    const dXY = i => [95 + (i % 4) * 230, 470 + Math.floor(i / 4) * 230];
    const OPEN = { 7: ['real', 'Real'], 12: ['barca', 'Barça'], 18: ['psg', 'Paris'], 21: ['city', 'City'], 24: ['milan', 'Milan'] };
    const DOORS = NUM.map((n, i) => { const d = el(cam, 'c-door', { left: dXY(i)[0] + 'px', top: dXY(i)[1] + 'px' }); const back = el(d, 'c-back'); if (OPEN[n]) el(back, 'c-img', { inset: '12px', backgroundImage: `url(${IMG(OPEN[n][0] + '.png')})` }); const front = el(d, 'c-front', {}, n); d._f = front; d._b = back; d._n = n; d._i = i; return d; });
    const byN = n => DOORS.find(d => d._n === n), center = n => { const d = byN(n); return [dXY(d._i)[0] + 100, dXY(d._i)[1] + 100]; };
    const first = byN(1), fc = center(1);
    const LABELS = [7, 12, 18, 21].map(n => el(cam, 'c-chip', {}, OPEN[n][1]));
    const QM = el(cam, 'c-chip', { fontSize: '48px', fontWeight: 900 }, '?');
    // camera keys: [t, {s, fx, fy}] in calendar space
    const C7 = center(7), C12 = center(12), C18 = center(18), C21 = center(21), C24 = center(24);
    const CK = [[0, { s: 3.0, fx: fc[0], fy: fc[1] }], [T.c1 + .5, { s: 3.0, fx: fc[0], fy: fc[1] }], [T.plus + 1.3, { s: 1.0, fx: 540, fy: 1060 }], [T.cas - .1, { s: 1.0, fx: 540, fy: 1060 }],
      [T.cas + .7, { s: 2.3, fx: C7[0], fy: C7[1] }], [T.clubs[1] - .4, { s: 2.3, fx: C7[0], fy: C7[1] }], [T.clubs[1], { s: 2.3, fx: C12[0], fy: C12[1] }], [T.clubs[2] - .4, { s: 2.3, fx: C12[0], fy: C12[1] }],
      [T.clubs[2], { s: 2.3, fx: C18[0], fy: C18[1] }], [T.clubs[3] - .4, { s: 2.3, fx: C18[0], fy: C18[1] }], [T.clubs[3], { s: 2.3, fx: C21[0], fy: C21[1] }], [T.noel - .2, { s: 2.3, fx: C21[0], fy: C21[1] }],
      [T.noel + .5, { s: 1.0, fx: 540, fy: 1060 }], [T.trois - .2, { s: 1.0, fx: 540, fy: 1060 }], [T.trois + .5, { s: .8, fx: 540, fy: 1060 }], [D, { s: .8, fx: 540, fy: 1060 }]];
    const camAt = t => kfo(t, CK), toScreen = (t, x, y) => { const c = camAt(t); return [540 + (x - c.fx) * c.s, 960 + (y - c.fy) * c.s, c.s]; };
    const openAt = { 7: T.maillot, 12: T.clubs[1] + .05, 18: T.clubs[2] + .05, 21: T.clubs[3] + .05 };
    F.push(t => { const c = camAt(t); cam.style.transform = `translate(${540 - c.fx * c.s}px, ${960 - c.fy * c.s}px) scale(${c.s})`;
      const recede = prog(t, T.trois - .2, .6, io); cam.style.filter = recede > .02 ? `blur(${recede * 10}px)` : 'none'; cam.style.opacity = 1 - recede * .8;
      DOORS.forEach((d, i) => { const dist = Math.hypot(dXY(i)[0] - dXY(first._i)[0], dXY(i)[1] - dXY(first._i)[1]) / 230; const a = d === first ? .15 : T.plus + .1 + dist * .12; const k = prog(t, a, .45, bk);
        d.style.opacity = clamp(k * 2); d.style.transform = `scale(${lerp(.4, 1, clamp(k))})`;
        const o = openAt[d._n] != null ? prog(t, openAt[d._n], .6, io) : 0; d._f.style.transform = `rotateY(${-o * 115}deg)`; d._b.style.visibility = o > 0 ? 'visible' : 'hidden'; d._f.style.opacity = 1 - prog(t, (openAt[d._n] ?? 99) + .3, .3);
        if (d._n === 24) { d._f.style.boxShadow = t > T.noel ? `inset 0 0 0 3px #fff, 0 0 ${30 + 25 * Math.sin(t * 6)}px rgba(255,255,255,.75)` : ''; d.style.opacity = t > T.offert - .3 ? 0 : d.style.opacity; } });
      LABELS.forEach((l, i) => { const n = [7, 12, 18, 21][i], [x, y] = center(n), k = prog(t, openAt[n] + .4, .35, bk); l.style.display = k > 0 ? '' : 'none'; l.style.left = (x - 60) + 'px'; l.style.top = (y + 95) + 'px'; l.style.transform = `scale(${k})`; });
      const qk = prog(t, T.noel + .5, .35, bk), qo = prog(t, T.trois - .2, .2); QM.style.display = qk > 0 && qo < 1 ? '' : 'none'; QM.style.left = (C24[0] + 30) + 'px'; QM.style.top = (C24[1] - 150 + Math.sin(t * 6) * 8) + 'px'; QM.style.zIndex = 5; QM.style.transform = `scale(${qk * (1 - qo)})`; });

    // ---- the 4-step progress line (screen space)
    const NX = i => 180 + i * 240, NY = 1000;
    const LINE = el(R, 'c-abs', { left: '180px', top: (NY - 4) + 'px', width: '720px', height: '8px', borderRadius: '4px', background: 'rgba(255,255,255,.3)', zIndex: 30 }), LF = el(LINE, 'c-abs', { left: '0', top: '0', height: '100%', borderRadius: '4px', background: '#fff' });
    const NODES = [0, 1, 2, 3].map(i => el(R, 'c-badge', { zIndex: 31 }, i < 3 ? i + 1 : '+1')); NODES[3].style.background = TEAL; NODES[3].style.color = INK;
    const FLY = [7, 12, 18].map(n => el(R, 'c-abs', { borderRadius: '24px', background: '#fff', overflow: 'hidden', zIndex: 32, boxShadow: '0 18px 40px rgba(0,0,40,.3)' }, `<div class="c-img" style="inset:10px;background-image:url(${IMG(OPEN[n][0] + '.png')})"></div>`));
    // door 24 becomes the anchor: lands on step 4 and opens
    const D24 = el(R, 'c-abs', { zIndex: 33, perspective: '900px' }); const d24b = el(D24, 'c-back'); el(d24b, 'c-img', { inset: '12px', backgroundImage: `url(${IMG('milan.png')})` }); const d24f = el(D24, 'c-front', { fontSize: '86px' }, '24');
    const OFF = el(R, 'c-abs', { padding: '10px 22px', borderRadius: '16px', background: TEAL, color: INK, fontSize: '34px', fontWeight: 800, zIndex: 34, whiteSpace: 'nowrap' }, 'OFFERT');
    const PRICE = el(R, 'c-abs', { background: BLUE, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: '120px', zIndex: 35, overflow: 'hidden', boxShadow: '0 0 0 5px #fff, 0 0 40px rgba(255,255,255,.6)' }, '<span>19,99 € <small style="font-size:.4em;font-weight:600;opacity:.85">le maillot</small></span>'); const prT = PRICE.firstChild;
    const TOT = el(R, 'c-abs', { left: '190px', width: '700px', top: '1080px', height: '140px', borderRadius: '70px', background: '#fff', color: INK, display: 'grid', placeItems: 'center', fontWeight: 800, zIndex: 35, whiteSpace: 'nowrap' }, '<span style="font-size:34px;color:#6b7397;font-weight:600;margin-right:14px">4 maillots</span><span style="font-size:60px">59,97 €</span><s style="font-size:30px;color:#9aa2c4;margin-left:14px">79,96 €</s>');
    const LG = el(R, 'c-abs', { left: '190px', top: '480px', width: '700px', zIndex: 50 }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 30px rgba(92,225,230,.55))">`);
    const URL = el(R, 'c-abs', { left: '50%', top: '1460px', padding: '22px 46px', borderRadius: '60px', background: '#fff', color: INK, fontSize: '46px', fontWeight: 700, zIndex: 52, whiteSpace: 'nowrap' }, 'elite-maillot.fr');
    F.push(t => {
      const lv = Math.min(prog(t, T.trois, .4), 1 - prog(t, T.price, .3)); LINE.style.display = lv > 0 ? '' : 'none'; LINE.style.opacity = lv; LF.style.width = clamp((t - T.trois - .3) / (T.offert + .6 - T.trois - .3)) * 100 + '%';
      NODES.forEach((n, i) => { const k = prog(t, T.trois + .1 + i * .1, .35, bk), o = prog(t, T.price, .3); n.style.display = k > 0 && o < 1 ? '' : 'none'; n.style.left = (NX(i) - 28) + 'px'; n.style.top = (NY - 28) + 'px'; n.style.transform = `scale(${k * (1 - o)})`; });
      FLY.forEach((f, i) => { const n = [7, 12, 18][i], a = T.trois + .2 + i * .25, k = prog(t, a, .7, io), o = prog(t, T.price, .3); if (k <= 0 || o >= 1) { f.style.display = 'none'; return; } f.style.display = '';
        const [sx, sy, ss] = toScreen(a, ...center(n)); const w = lerp(200 * ss, 180, k), x = lerp(sx, NX(i), k), y = lerp(sy, NY - 160, k) - Math.sin(k * Math.PI) * 220; Object.assign(f.style, { left: (x - w / 2) + 'px', top: (y - w / 2) + 'px', width: w + 'px', height: w + 'px', opacity: 1 - o }); });
      // door 24
      const [sx, sy, ss] = toScreen(T.offert - .3, ...C24); const k24 = prog(t, T.offert - .3, .7, bk), op = prog(t, T.offert + .4, .5, io), pr = prog(t, T.price, .6, io), fill = prog(t, T.end, .6, sm);
      const vis = t > T.offert - .3; D24.style.display = vis && pr < 1 ? '' : 'none';
      if (vis) { const w = lerp(200 * ss, 180, clamp(k24)), x = lerp(sx, NX(3), clamp(k24)), y = lerp(sy, NY - 160, clamp(k24)) - Math.sin(clamp(k24) * Math.PI) * 260; Object.assign(D24.style, { left: (x - w / 2) + 'px', top: (y - w / 2) + 'px', width: w + 'px', height: w + 'px', opacity: 1 - pr }); d24f.style.transform = `rotateY(${-op * 115}deg)`; d24f.style.opacity = 1 - prog(t, T.offert + .7, .3); d24f.style.fontSize = (w * .4) + 'px'; D24.style.boxShadow = op > .5 ? `0 0 0 5px ${TEAL}, 0 0 40px rgba(92,225,230,.6)` : ''; D24.style.borderRadius = '26px'; }
      const ok = prog(t, T.offert + .8, .35, bk), oo = prog(t, T.price, .2); OFF.style.display = ok > 0 && oo < 1 ? '' : 'none'; OFF.style.left = (NX(3) - 70) + 'px'; OFF.style.top = (NY + 60) + 'px'; OFF.style.transform = `rotate(-6deg) scale(${ok * (1 - oo)})`;
      // the step-4 card turns into the price capsule, then fills the screen
      const pg = kfo(t, [[T.price, { x: NX(3) - 90, y: NY - 250, w: 180, h: 180, r: 26 }], [T.price + .6, { x: 190, y: 760, w: 700, h: 220, r: 110 }, bk], [T.end, { x: 190, y: 760, w: 700, h: 220, r: 110 }], [T.end + .6, { x: -300, y: -300, w: 1680, h: 2520, r: 0 }]]);
      PRICE.style.display = t > T.price ? 'grid' : 'none'; Object.assign(PRICE.style, { left: pg.x + 'px', top: pg.y + 'px', width: pg.w + 'px', height: pg.h + 'px', borderRadius: pg.r + 'px' }); prT.style.opacity = prog(t, T.price + .4, .3) * (1 - prog(t, T.end, .2));
      const tk = prog(t, T.price + 1.1, .4, bk), to = prog(t, T.end, .25); TOT.style.display = tk > 0 && to < 1 ? 'flex' : 'none'; TOT.style.alignItems = 'center'; TOT.style.justifyContent = 'center'; TOT.style.transform = `scale(${tk})`; TOT.style.opacity = 1 - to;
      const lk = prog(t, T.end + .5, .9, io); LG.style.display = t > T.end + .5 ? '' : 'none'; LG.style.clipPath = `inset(0 ${(1 - lk) * 100}% 0 0)`;
      const uk = prog(t, T.joyeux + .9, .45, bk); URL.style.display = uk > 0 ? '' : 'none'; URL.style.transform = `translateX(-50%) scale(${uk})`;
      SNOW.forEach((f, i) => { f.style.left = (f._x + Math.sin(t * .8 + i) * 25) + 'px'; f.style.top = (((f._y + t * f._v) % 1960) - 20) + 'px'; f.style.opacity = .45; }); });

    const BAND = el(R, 'c-abs', { left: '0', right: '0', top: '0', height: '470px', zIndex: 55, background: 'linear-gradient(180deg, rgba(35,71,224,.95) 40%, rgba(35,71,224,0))' });
    F.push(t => { BAND.style.opacity = Math.min(prog(t, 2.2, .5), 1 - prog(t, T.trois - .3, .4)); BAND.style.display = +BAND.style.opacity > 0 ? '' : 'none'; });
    const CAPS = [cap(['Le', '_calendrier…'], 200, 110, [T.c1, T.c1 + .2], T.cas, '#fff'), cap(['le', 'plus', '*foot', 'de', "l'année."], 330, 84, T.plus, T.cas, '#fff'),
      cap(['Chaque', '_case…'], 200, 110, [T.cas, T.cas + .25], T.clubs[0], '#fff'), cap(['un', '*maillot.'], 330, 100, [T.maillot, T.maillot + .15], T.clubs[0], '#fff'),
      cap(['Le', '*Real.'], 200, 120, [T.clubs[0], T.clubs[0] + .15], T.clubs[1], '#fff'), cap(['Le', '*Barça.'], 200, 120, [T.clubs[1], T.clubs[1] + .15], T.clubs[2], '#fff'),
      cap(['*Paris.'], 200, 120, [T.clubs[2]], T.clubs[3], '#fff'), cap(['*City.'], 200, 120, [T.clubs[3]], T.noel, '#fff'),
      cap(['Et', 'la', 'case', 'de', '*Noël', '?'], 200, 96, T.noel, T.trois, '#fff'), cap(['3', '_achetés…'], 220, 110, [T.trois, T.trois + .2], T.offert, '#fff'),
      cap(['le', '4ème', '*offert.'], 220, 110, [T.offert, T.offert + .2, T.offert + .4], T.price + .2, '#fff'),
      cap(['Élite', 'Maillot.'], 1040, 96, [T.end + .6, T.end + .8], D + 1, '#fff'), cap(['*Joyeux', '*Noël'], 1180, 120, [T.joyeux, T.joyeux + .25], D + 1, '#fff')];

    return t => {
      let col = s.bg[0][1]; for (let i = 1; i < s.bg.length; i++) { const [t0, c0] = s.bg[i - 1], [t1, c1] = s.bg[i]; if (t <= t0) { col = c0; break; } if (t <= t1) { col = mix(c0, c1, sm((t - t0) / (t1 - t0))); break; } col = c1; }
      bg.style.background = col; glow.style.background = 'radial-gradient(90% 60% at 50% 40%, rgba(255,255,255,.2), rgba(255,255,255,0) 60%), radial-gradient(120% 80% at 50% 100%, rgba(0,0,30,.25), transparent 60%)';
      silk.style.transform = `translate(${Math.sin(t * .3) * 40}px, ${-t * 14}px) rotate(-8deg)`; silk.style.opacity = .85;
      F.forEach(f => f(t)); CAPS.forEach(f => f(t));
    };
  };
})();
