// Élite Maillot — Brésil jackets, "one anchor card that never leaves" (learned from Trois Coups "Rien n'a été filmé").
// The ANCHOR card is on screen from first to last frame and changes role:
//  small dark card on dark silk → it types "Tu l'as remarquée / en premier." → the text blurs away, the card turns white
//  and the jacket appears in it ("La veste du Brésil.", the silk turns blue) → on every colour word the jacket swaps
//  and a colour dot pops out of the card into a row → "Six couleurs.": the dots grow into tiles, the anchor shrinks into
//  the 6th tile (lavender) → the orb prop leaves its corner and hops tile to tile ("tu n'arrives pas à choisir") →
//  it splits into three dots that become badges ①②③ → a "Panier" capsule stretches into the basket, the picks slide
//  in → the ANCHOR itself flies into slot 4, OFFERTE → the basket folds into a blue price capsule "39,99 €", a totals
//  capsule splits off → the blue capsule grows to fill the screen → logo, the totals capsule becomes the url pill.
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back, sm = k => k * k * (3 - 2 * k);
  const BLUE = '#2347e0', INK = '#0d1a4a', TEAL = '#5ce1e6';
  const COL = [['real', 'Le Real.', '#e9e9ee'], ['barca', 'Le Barça.', '#a50044'], ['psg', 'Paris.', '#004170'], ['city', 'City.', '#6cabdd'], ['arsenal', 'Arsenal.', '#ef0107'], ['milan', 'Milan.', '#fb090b']];
  const CSS = `
  .mo { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; }
  .mo .m-bg, .mo .m-glow { position:absolute; inset:0; }
  .mo .m-silk { position:absolute; inset:-20%; }
  .mo .m-abs { position:absolute; box-sizing:border-box; }
  .mo .m-img { position:absolute; background: center/contain no-repeat; }
  .mo .m-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 700; letter-spacing: -.035em; line-height: 1.06; white-space: nowrap; z-index: 60; }
  .mo .m-cap .w { display:inline-block; margin: 0 .11em; }
  .mo .m-pill { display:inline-block; padding: .04em .42em .1em; border-radius: 1em; border: 6px solid currentColor; }
  .mo .m-u { position:relative; display:inline-block; } .mo .m-u > i { position:absolute; left:1%; right:1%; bottom:-.1em; height:.07em; border-radius:.04em; background: currentColor; transform-origin: 0 50%; }
  .mo .m-badge { position:absolute; width: 60px; height: 60px; border-radius: 50%; background: ${BLUE}; color:#fff; font-size: 30px; font-weight: 800; display:grid; place-items:center; box-shadow: 0 0 0 6px #fff, 0 8px 20px rgba(35,71,224,.4); z-index: 45; }
  .mo .m-txt { position:absolute; white-space: nowrap; font-weight: 700; }
  .mo svg.m-svg { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
  `;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };

  SCENES.noeltc = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'mo', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const place = (e, g) => { if (e._d0 == null) e._d0 = e.style.display === 'none' ? '' : e.style.display; e.style.display = (g.o ?? 1) <= .003 ? 'none' : e._d0; Object.assign(e.style, { left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px', borderRadius: (g.r ?? 30) + 'px', opacity: g.o ?? 1 }); };
    const cap = (words, y, size, a, b, color) => {
      const c = el(R, 'm-cap', { top: y + 'px', fontSize: size + 'px' });
      const W = words.map(w => { const p = w.startsWith('*'), u = w.startsWith('_'), x = w.replace(/^[*_]/, ''); const sp = h('span', 'w', c, p ? `<span class="m-pill">${x}</span>` : u ? `<span class="m-u">${x}<i></i></span>` : x); sp._p = p ? sp.firstChild : null; sp._u = u ? sp.querySelector('i') : null; return sp; });
      const at = i => Array.isArray(a) ? a[i] : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : ''; c.style.color = color;
        W.forEach((sp, i) => { const k = prog(t, at(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 30 - out * 20}px)`;
          if (sp._p) { const q = prog(t, at(i) + .1, .45, bk); sp._p.style.boxShadow = `0 0 ${30 * q}px rgba(255,255,255,${.7 * q})`; }
          if (sp._u) sp._u.style.transform = `scaleX(${prog(t, at(i) + .2, .4, oq)})`; }); };
    };
    const bg = el(R, 'm-bg'), silk = el(R, 'm-silk'), glow = el(R, 'm-glow');
    silk.innerHTML = `<svg viewBox="0 0 1400 2400" width="100%" height="100%" preserveAspectRatio="none"><defs><linearGradient id="msg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#dfe5ff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="msb"><feGaussianBlur stdDeviation="16"/></filter></defs>${Array.from({ length: 7 }, (_, i) => `<path d="M-100 ${300 + i * 300} C 400 ${100 + i * 300}, 900 ${600 + i * 300}, 1500 ${250 + i * 300}" stroke="url(#msg)" stroke-width="${80 - i * 7}" fill="none" filter="url(#msb)" opacity="${.45 - i * .04}"/>`).join('')}</svg>`;
    const F = [];
    // ---- props that stay parked in the corners (the orb later becomes the gaze)
    const ORB = el(R, 'm-abs', { width: '96px', height: '96px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #ffffff, #9fb4ff 30%, #3d5cf0 65%, #1a2fa8)', boxShadow: '0 16px 40px rgba(20,40,160,.5)', zIndex: 44 });
    const CUBE = el(R, 'm-abs', { width: '86px', height: '86px', borderRadius: '24px', background: 'linear-gradient(145deg, #c9b8ff, #7b61ff 55%, #4b32d6)', boxShadow: '0 16px 40px rgba(60,30,160,.45), inset 0 2px 0 rgba(255,255,255,.5)', zIndex: 44 });
    const MINI = el(R, 'm-abs', { width: '150px', height: '96px', borderRadius: '22px', background: 'rgba(255,255,255,.14)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.4)', zIndex: 44 }, '<svg viewBox="0 0 150 96" width="150" height="96"><path d="M20 60 C 45 20, 70 80, 95 40 S 130 50, 135 30" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>');

    // ---- ANCHOR
    const A = el(R, 'm-abs', { zIndex: 20, overflow: 'hidden' });
    const aT1 = el(A, 'm-txt', { left: '60px', top: '70px', fontSize: '74px', color: '#fff' }), aT2 = el(A, 'm-txt', { left: '60px', top: '170px', fontSize: '74px', color: '#fff' }, 'offre-lui son <span class="m-u">maillot.<i></i></span>');
    const aCar = el(A, 'm-abs', { width: '5px', height: '76px', background: '#fff', borderRadius: '3px' });
    const aUI = [el(A, 'm-abs', { left: '60px', top: '300px', width: '260px', height: '16px', borderRadius: '8px', background: 'rgba(255,255,255,.25)' }), el(A, 'm-abs', { left: '60px', top: '336px', width: '170px', height: '16px', borderRadius: '8px', background: 'rgba(255,255,255,.18)' })];
    const AJ = COL.map(([f]) => el(A, 'm-img', { inset: '6%', backgroundImage: `url(${IMG(f + '.png')})` }));
    const TW = 230, TH = 290; const tileXY = i => [[425, 295, 555, 165, 425, 685][i], [380, 700, 700, 1020, 1020, 1020][i]];
    const PICK = [0, 2, 4];
    const AK = [[0, { x: 470, y: 900, w: 140, h: 100, r: 28, o: 0 }], [.25, { x: 470, y: 900, w: 140, h: 100, r: 28, o: 1 }, bk], [.75, { x: 120, y: 720, w: 840, h: 420, r: 44 }], [T.veste, { x: 120, y: 720, w: 840, h: 420, r: 44 }],
      [T.veste + .7, { x: 230, y: 400, w: 620, h: 760, r: 44 }], [T.six, { x: 230, y: 400, w: 620, h: 760, r: 44 }], [T.six + .7, { x: tileXY(5)[0], y: tileXY(5)[1], w: TW, h: TH, r: 30 }],
      [T.offerte + .05, { x: tileXY(5)[0], y: tileXY(5)[1], w: TW, h: TH, r: 30 }], [T.offerte + .65, { x: 60 + 30 + 3 * 230, y: 1300 + 30, w: 210, h: 270, r: 24 }, bk], [T.price - .05, { x: 60 + 30 + 3 * 230, y: 1330, w: 210, h: 270, r: 24, o: 1 }], [T.price + .3, { x: 60 + 30 + 3 * 230, y: 1330, w: 210, h: 270, r: 24, o: 0 }]];
    const CI = t => { let c = 0; T.colors.forEach((x, i) => { if (t >= x) c = i; }); return c; };
    F.push(t => { const g = kfo(t, AK); place(A, g);
      const wk = prog(t, T.veste, .6, io); A.style.background = mix('#141831', '#ffffff', wk); A.style.boxShadow = `0 30px 80px rgba(0,0,40,${.45 - wk * .15}), inset 0 0 0 1.5px rgba(255,255,255,${.18 * (1 - wk)})`;
      // typing inside the anchor
      const q1 = 'Cette année…', n1 = Math.floor(clamp((t - T.c1 - .1) / .032, 0, q1.length)); aT1.textContent = q1.slice(0, n1);
      const t2 = prog(t, T.premier, .35, oq); aT2.style.opacity = t2; aT2.style.transform = `translateY(${(1 - t2) * 20}px)`; aT2.querySelector('i').style.transform = `scaleX(${prog(t, T.premier + .25, .4, oq)})`;
      const tOut = prog(t, T.veste, .3); [aT1, aT2, ...aUI].forEach(x => { x.style.filter = tOut > 0 ? `blur(${tOut * 14}px)` : 'none'; x.style.opacity = (x === aT2 ? t2 : 1) * (1 - tOut); });
      aUI.forEach((u, i) => { u.style.transform = `scaleX(${prog(t, T.premier + .4 + i * .1, .4, oq)})`; u.style.transformOrigin = '0 50%'; });
      const typing = n1 < q1.length; aCar.style.display = t < T.premier + .1 ? '' : 'none'; aCar.style.left = (60 + aT1.offsetWidth + 6) + 'px'; aCar.style.top = '78px'; aCar.style.opacity = typing || Math.floor(t * 3) % 2 ? 1 : 0;
      const ci = CI(t); AJ.forEach((j, i) => { const on = t > T.veste + .3 && i === ci; const since = t - (i ? T.colors[i] : T.veste + .3); j.style.opacity = on ? clamp(since / .25) : 0; j.style.transform = on ? `scale(${lerp(.86, 1, E.outQuint(clamp(since / .4)))})` : ''; });
      const lastC = Math.max(-9, ...T.colors.filter(c => c <= t)), sq = clamp((t - lastC) / .35); A.style.transform = t < T.six && t > T.colors[0] ? `scale(${1 - Math.sin(sq * Math.PI) * .04})` : '';
      if (t > T.offerte + .7 && t < T.price) A.style.boxShadow = `0 0 0 5px ${TEAL}, 0 0 40px rgba(92,225,230,.6)`; });

    // ---- colour dots pop out of the anchor → tiles
    const DOT = COL.map(([f, , c], i) => { const d = el(R, 'm-abs', { zIndex: 21, overflow: 'hidden', background: c }); const im = el(d, 'm-img', { inset: '8%', backgroundImage: `url(${IMG(f + '.png')})` }); d._im = im; d._c = c; return d; });
    const dotXY = i => [205 + i * 120, 1330];
    F.push(t => DOT.forEach((d, i) => { if (t >= T.pick) return; const a = T.colors[i];
      const g = kfo(t, [[a - .01, { x: 515, y: 1100, w: 50, h: 50, r: 25, o: 0 }], [a, { x: 515, y: 1100, w: 50, h: 50, r: 25, o: 1 }], [a + .45, { x: dotXY(i)[0], y: dotXY(i)[1], w: 70, h: 70, r: 35 }, bk], [T.six, { x: dotXY(i)[0], y: dotXY(i)[1], w: 70, h: 70, r: 35 }], [T.six + .7, { x: tileXY(i)[0], y: tileXY(i)[1], w: TW, h: TH, r: 30 }]]);
      place(d, g); const gk = prog(t, T.six + .1, .5, io); d.style.background = mix(d._c, '#ffffff', gk); d._im.style.opacity = gk; d.style.boxShadow = gk > .3 ? '0 30px 70px rgba(30,50,150,.2)' : '0 8px 20px rgba(0,0,40,.25)';
      if (t > T.six + .7 && t < T.pick) d.style.transform = `translateY(${Math.sin(t * 2.2 + i) * 9}px)`; else d.style.transform = ''; }));

    // ---- the orb leaves its corner: hops tile to tile, then splits into three dots → badges
    const HOPS = [5, 1, 3, 0, 4, 2, 5, 1], tc = i => [tileXY(i)[0] + TW / 2, tileXY(i)[1] + TH / 2];
    const SV = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); SV.setAttribute('class', 'm-svg'); SV.setAttribute('viewBox', '0 0 1080 1920'); SV.style.zIndex = 43; R.appendChild(SV); SV.innerHTML = `<polyline fill="none" stroke="${BLUE}" stroke-width="5" stroke-dasharray="14 12" stroke-linecap="round"/>`; const PL = SV.firstChild;
    const D3 = PICK.map(() => el(R, 'm-abs', { display: 'none', borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff, #9fb4ff 30%, #3d5cf0 65%, #1a2fa8)', zIndex: 45, color: '#fff', fontWeight: 800, fontSize: '30px', display: 'grid', placeItems: 'center' }));
    F.push(t => {
      // orb: corner → hops → split → back to the corner at the end
      let ox = 60, oy = 200, os = 1, ov = 1;
      if (t > T.hesit - .3 && t < T.pick + .1) { const a = T.hesit, dt = (T.pick - .1 - a) / HOPS.length; if (t < a) { const k = io(prog(t, a - .3, .3)); ox = lerp(60, tc(HOPS[0])[0] - 48, k); oy = lerp(200, tc(HOPS[0])[1] - 48, k); }
        else { const n = clamp((t - a) / dt, 0, HOPS.length - 1), j = Math.floor(n), f = io(n - j), P = tc(HOPS[j]), Q = tc(HOPS[Math.min(j + 1, HOPS.length - 1)]); ox = lerp(P[0], Q[0], f) - 48; oy = lerp(P[1], Q[1], f) - 48; PL.setAttribute('points', HOPS.slice(0, j + 1).map(tc).concat([[ox + 48, oy + 48]]).slice(-4).map(p => p.join(',')).join(' ')); } }
      if (t >= T.pick + .1 && t < T.end) { ov = 0; }
      if (t >= T.end) { const k = prog(t, T.end + .4, .6, bk); ox = 60; oy = 200; os = k; ov = 1; }
      SV.style.display = t > T.hesit && t < T.pick + .1 ? '' : 'none';
      ORB.style.display = ov ? '' : 'none'; ORB.style.left = ox + 'px'; ORB.style.top = (oy + (t < T.hesit - .3 || t > T.end ? Math.sin(t * 1.5) * 10 : 0)) + 'px'; ORB.style.transform = `scale(${os * (t < .5 ? prog(t, .2, .4, bk) : 1)})`;
      CUBE.style.left = '900px'; CUBE.style.top = (220 + Math.cos(t * 1.3) * 10) + 'px'; CUBE.style.transform = `rotate(${t * 20}deg) scale(${prog(t, .35, .4, bk) * (1 - prog(t, T.six, .3) * 0) })`;
      MINI.style.left = '70px'; MINI.style.top = (1700 + Math.sin(t * 1.1) * 8) + 'px'; MINI.style.transform = `scale(${prog(t, .5, .4, bk)})`; const light = t > T.six + .3 && t < T.price - .2; MINI.style.background = light ? 'rgba(35,71,224,.08)' : 'rgba(255,255,255,.14)'; MINI.firstChild.firstChild.setAttribute('stroke', light ? BLUE : '#fff');
      // split into three → badges
      D3.forEach((d, i) => { const [x, y] = tileXY(PICK[i]), k = prog(t, T.pick + .1, .5 + i * .1, bk), out = prog(t, T.trois, .3); const sx = tc(HOPS[HOPS.length - 1])[0], sy = tc(HOPS[HOPS.length - 1])[1];
        const sz = lerp(96, 60, clamp(k)); place(d, { x: lerp(sx, x + TW - 40, clamp(k)) - sz / 2 + 30, y: lerp(sy, y - 22, clamp(k)) - sz / 2 + 30, w: sz, h: sz, r: sz / 2, o: 1 - out }); if (!(t > T.pick + .1 && out < 1)) d.style.display = 'none'; d.textContent = k > .85 ? i + 1 : ''; d.style.background = k > .85 ? BLUE : 'radial-gradient(circle at 35% 30%, #fff, #9fb4ff 30%, #3d5cf0 65%, #1a2fa8)'; d.style.boxShadow = k > .85 ? '0 0 0 6px #fff' : ''; }); });

    // ---- basket: a "Panier" capsule stretches into it; picks slide in
    const BK = el(R, 'm-abs', { background: '#fff', zIndex: 19, overflow: 'hidden', boxShadow: '0 30px 80px rgba(30,50,150,.2)' });
    const bkLab = el(BK, 'm-txt', { left: '0', right: '0', top: '18px', textAlign: 'center', fontSize: '44px', color: INK }, 'Panier');
    const SLOTS = [0, 1, 2, 3].map(i => el(BK, 'm-abs', { left: (30 + i * 230) + 'px', top: '30px', width: '210px', height: '270px', borderRadius: '24px', border: '3px dashed #cfd6f2' }));
    const TL = el(BK, 'm-txt', { left: '40px', top: '345px', fontSize: '40px', color: '#6b7397', fontWeight: 600 }, '4 vestes'), OLD = el(BK, 'm-txt', { right: '40px', top: '330px', fontSize: '40px', color: '#9aa2c4', textDecoration: 'line-through' }, '79,96 €'), TOT = el(BK, 'm-txt', { right: '40px', top: '380px', fontSize: '96px', fontWeight: 800, letterSpacing: '-.03em', color: INK }, '59,97 €');
    const SN = [0, 1, 2, 3].map(i => el(R, 'm-badge', { width: '52px', height: '52px', fontSize: '24px', zIndex: 47 }, i < 3 ? i + 1 : '+1')); SN[3].style.background = TEAL; SN[3].style.color = INK;
    const RIB = el(R, 'm-abs', { padding: '10px 22px', borderRadius: '14px', background: TEAL, color: INK, fontSize: '34px', fontWeight: 800, zIndex: 46, whiteSpace: 'nowrap' }, 'OFFERT');
    const BIG = el(R, 'm-cap', { top: '520px', fontSize: '330px', fontWeight: 900, letterSpacing: '-.05em', color: INK, zIndex: 35 }, `<span class="w">3</span><span class="w" style="color:${BLUE}">+</span><span class="w" style="color:${TEAL};text-shadow:0 0 50px rgba(92,225,230,.6)">1</span>`); const BW = [...BIG.querySelectorAll('.w')];
    // price capsule (the basket folds into it) and the totals capsule that splits off; then the price capsule fills the screen
    const PC = el(R, 'm-abs', { background: BLUE, color: '#fff', zIndex: 40, display: 'grid', placeItems: 'center', fontWeight: 800, overflow: 'hidden', boxShadow: '0 0 0 5px #fff, 0 0 40px rgba(255,255,255,.6), 0 20px 60px rgba(0,0,60,.4)' }, '<span class="pt">19,99 € <small style="font-weight:600;font-size:.42em;opacity:.85">le maillot</small></span>'); const pcT = PC.firstChild;
    const TC = el(R, 'm-abs', { background: '#fff', color: INK, zIndex: 41, display: 'grid', placeItems: 'center', fontWeight: 800, overflow: 'hidden', whiteSpace: 'nowrap' }, '<span class="tt"></span>'); const tcT = TC.firstChild;
    PC._d0 = 'grid'; TC._d0 = 'grid';
    const LG = el(R, 'm-abs', { left: '190px', top: '500px', width: '700px', zIndex: 50 }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 30px rgba(92,225,230,.55))">`);
    F.push(t => {
      const bg2 = kfo(t, [[T.trois - .45, { x: 390, y: 1700, w: 300, h: 90, r: 45, o: 0 }], [T.trois - .3, { x: 390, y: 1700, w: 300, h: 90, r: 45, o: 1 }, bk], [T.trois, { x: 60, y: 1300, w: 960, h: 520, r: 40 }], [T.price, { x: 60, y: 1300, w: 960, h: 520, r: 40, o: 1 }], [T.price + .5, { x: 240, y: 1180, w: 600, h: 170, r: 85, o: 0 }]]);
      if (t > T.trois - .45) place(BK, bg2); else BK.style.display = 'none';
      bkLab.style.opacity = 1 - prog(t, T.trois - .15, .15); SLOTS.forEach(x => { x.style.opacity = prog(t, T.trois - .1, .2) * (1 - prog(t, T.price, .25)); });
      [TL, OLD, TOT].forEach(x => { x.style.opacity = 0; });
      SN.forEach((n, i) => { const k = i < 3 ? prog(t, T.trois + .45 + i * .15, .3, bk) : prog(t, T.offerte + .65, .35, bk), out = prog(t, T.price, .25); n.style.display = k > 0 && out < 1 ? '' : 'none'; n.style.left = (60 + 30 + i * 230 + 175) + 'px'; n.style.top = (bg2.y + 8) + 'px'; n.style.transform = `scale(${k * (1 - out)})`; });
      // tiles: picks slide into slots, others fade
      DOT.forEach((d, i) => { if (t < T.pick) return; const [tx, ty] = tileXY(i), slot = PICK.indexOf(i);
        if (slot >= 0) { const k = prog(t, T.trois + slot * .15, .55, io), out = prog(t, T.price, .3); place(d, { x: lerp(tx, 90 + slot * 230, k), y: lerp(ty, bg2.y + 30, k), w: lerp(TW, 210, k), h: lerp(TH, 270, k), r: lerp(30, 24, k), o: 1 - out }); d.style.zIndex = 30; d.style.background = '#fff'; d._im.style.opacity = 1;
          const land = T.trois + slot * .15 + .55; d.style.transform = t > land && t < land + .4 ? `scaleY(${1 - Math.sin((t - land) / .4 * Math.PI) * .12})` : ''; d.style.transformOrigin = '50% 100%'; }
        else if (i !== 5) { const k = prog(t, T.pick + .2, .4); place(d, { x: tx, y: ty, w: TW, h: TH, r: 30, o: (1 - k * .65) * (1 - prog(t, T.trois, .4)) }); d.style.transform = ''; d.style.background = '#fff'; d._im.style.opacity = 1; }
        else d.style.display = 'none'; });
      const rk = prog(t, T.offerte + .75, .35, bk), ro = prog(t, T.price, .25); RIB.style.display = rk > 0 && ro < 1 ? '' : 'none'; RIB.style.left = '800px'; RIB.style.top = (bg2.y + 250) + 'px'; RIB.style.transform = `rotate(-8deg) scale(${rk})`; RIB.style.opacity = 1 - ro;
      const bo = prog(t, T.price + .2, .4, io); BIG.style.display = t > T.trois + .2 && bo < 1 ? '' : 'none'; [T.trois + .3, T.offerte - .1, T.offerte + .25].forEach((a, i) => { const k = prog(t, a, .35, bk); BW[i].style.opacity = clamp(k * 2) * (1 - bo); BW[i].style.transform = `scale(${lerp(1.8, 1, clamp(k))})`; BW[i].style.filter = k < 1 ? `blur(${(1 - clamp(k)) * 14}px)` : 'none'; });
      // price capsule: born from the folding basket, then grows to fill the screen at the end
      const pg = kfo(t, [[T.price + .3, { x: 240, y: 1180, w: 600, h: 170, r: 85, o: 0 }], [T.price + .5, { x: 240, y: 1180, w: 600, h: 170, r: 85, o: 1 }], [T.price + .8, { x: 190, y: 760, w: 700, h: 220, r: 110, o: 1 }, bk], [T.end - .05, { x: 190, y: 760, w: 700, h: 220, r: 110, o: 1 }], [T.end + .55, { x: -300, y: -300, w: 1680, h: 2520, r: 0, o: 1 }]]);
      if (t > T.price + .3) place(PC, pg); else PC.style.display = 'none'; PC.style.fontSize = '120px'; pcT.style.opacity = 1 - prog(t, T.end, .2);
      // totals capsule splits from the price capsule, then becomes the url pill
      const tg = kfo(t, [[T.price + 1.0, { x: 290, y: 800, w: 500, h: 140, r: 70, o: 0 }], [T.price + 1.4, { x: 190, y: 1060, w: 700, h: 150, r: 75, o: 1 }, bk], [T.end, { x: 190, y: 1060, w: 700, h: 150, r: 75 }], [T.end + .7, { x: 160, y: 1440, w: 760, h: 120, r: 60 }]]);
      if (t > T.price + 1.0) place(TC, tg); else TC.style.display = 'none'; const ck = prog(t, T.price + 1.6, 1.0, io);
      tcT.innerHTML = t < T.end + .3 ? `<span style="font-size:32px;color:#6b7397;font-weight:600;margin-right:14px">4 maillots</span><span style="font-size:56px">${lerp(79.96, 59.97, ck).toFixed(2).replace('.', ',')} €</span>${ck >= 1 ? '<s style="font-size:28px;color:#9aa2c4;margin-left:14px">79,96 €</s>' : ''}` : '<span style="font-size:46px">elite-maillot.fr</span>';
      TC.style.zIndex = t > T.end ? 52 : 41;
      const lk = prog(t, T.end + .5, .9, io); LG.style.display = t > T.end + .5 ? '' : 'none'; LG.style.clipPath = `inset(0 ${(1 - lk) * 100}% 0 0)`; });

    const STAR = el(R, 'm-abs', { width: '90px', height: '90px', zIndex: 46 }, '<svg viewBox="0 0 24 24" width="90" height="90"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="#fff" stroke="#c9d4ff" stroke-width=".6"/></svg>');
    const TREEL = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); TREEL.setAttribute('class', 'm-svg'); TREEL.setAttribute('viewBox', '0 0 1080 1920'); TREEL.style.zIndex = 17; R.appendChild(TREEL);
    TREEL.innerHTML = `<path d="M540 300 L 120 1360 L 960 1360 Z" fill="none" stroke="${BLUE}" stroke-width="5" stroke-dasharray="14 12" stroke-linejoin="round" pathLength="1000"/>`; const TP = TREEL.firstChild;
    const SNOW = Array.from({ length: 40 }, (_, i) => { const f = el(R, 'm-abs', { width: (5 + (i % 4) * 3) + 'px', height: (5 + (i % 4) * 3) + 'px', borderRadius: '50%', background: '#fff', zIndex: 5 }); f._x = (i * 157) % 1080; f._y = (i * 263) % 1920; f._v = 30 + (i % 5) * 18; return f; });
    F.push(t => { const tv = Math.min(prog(t, T.six + .6, .5, io), 1 - prog(t, T.pick, .3)); TP.setAttribute('stroke-dasharray', `${tv * 1000} 1000`); TREEL.style.display = tv > 0 ? '' : 'none';
      const sk = prog(t, T.six + .9, .45, bk), so = prog(t, T.pick, .3); STAR.style.display = sk > 0 && so < 1 ? '' : 'none'; STAR.style.left = '495px'; STAR.style.top = '270px'; STAR.style.transform = `scale(${sk * (1 - so) * (1 + .06 * Math.sin(t * 5))}) rotate(${(1 - clamp(sk)) * 90}deg)`; STAR.style.filter = `drop-shadow(0 0 ${18 + 12 * Math.sin(t * 5)}px rgba(120,150,255,.9))`;
      const light = t > T.six + .3 && t < T.price - .2; SNOW.forEach((f, i) => { f.style.left = (f._x + Math.sin(t * .8 + i) * 25) + 'px'; f.style.top = (((f._y + t * f._v) % 1960) - 20) + 'px'; f.style.opacity = light ? .0 : .45; }); });
    const CAPS = [];
    COL.forEach(([, n], i) => CAPS.push(cap([n], 1480, 96, T.colors[i], T.colors[i + 1] ?? T.six, '#fff')));
    CAPS.push(cap(['Tout', 'le', 'foot,'], 150, 100, [T.six, T.six + .15, T.six + .3], T.pick, INK), cap(['sous', 'le', '*sapin.'], 1380, 110, [T.six + .6, T.six + .75, T.six + .9], T.pick, INK),
      cap(['Et', 'pour', '*Noël…'], 200, 110, [T.pick, T.pick + .15, T.pick + .3], T.trois, INK), cap(['3', '_achetés,'], 200, 110, [T.trois, T.trois + .2], T.offerte, INK),
      cap(['le', '4ème', '_offert.'], 200, 110, [T.offerte, T.offerte + .2, T.offerte + .4], T.price + .2, INK),
      cap(['Élite', 'Maillot.'], 1040, 96, [T.end + .6, T.end + .8], D + 1, '#fff'), cap(['*Joyeux', '*Noël'], 1170, 120, [T.foot, T.foot + .25], D + 1, '#fff'));
    return t => {
      let col = s.bg[0][1]; for (let i = 1; i < s.bg.length; i++) { const [t0, c0] = s.bg[i - 1], [t1, c1] = s.bg[i]; if (t <= t0) { col = c0; break; } if (t <= t1) { col = mix(c0, c1, sm((t - t0) / (t1 - t0))); break; } col = c1; }
      bg.style.background = col; glow.style.background = 'radial-gradient(90% 60% at 50% 40%, rgba(255,255,255,.2), rgba(255,255,255,0) 60%), radial-gradient(120% 80% at 50% 100%, rgba(0,0,30,.25), transparent 60%)';
      const lightK = Math.min(prog(t, T.six, .6), 1 - prog(t, T.price - .3, .5)); silk.style.opacity = .9 * (1 - lightK); silk.style.transform = `translate(${Math.sin(t * .3) * 40}px, ${-t * 14}px) rotate(-8deg)`;
      F.forEach(f => f(t)); CAPS.forEach(f => f(t));
    };
  };
})();
