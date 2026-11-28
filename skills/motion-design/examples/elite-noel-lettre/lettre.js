// Élite Maillot — Christmas, "la lettre au Père Noël". Trois Coups look, one continuous shot, its own mechanic:
// the LETTER card is the anchor. It types "Cher Père Noël… / Cette année, j'ai été sage." → "Je voudrais…" → each wish
// line types, its checkbox ticks and the jersey pops out of the line into a row of slots under the letter (Real,
// Barça, Paris) → "Trois maillots… et le quatrième ?" a 4th line types "le 4ème ?" and its slot pulses → "Offert.":
// a teal OFFERT stamp slams onto the letter (shake), the 4th jersey drops into its slot → the letter folds down into
// the price capsule, the totals capsule splits off → the capsule fills the screen → logo, "Joyeux Noël", url.
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back, sm = k => k * k * (3 - 2 * k);
  const BLUE = '#2347e0', INK = '#0d1a4a', TEAL = '#5ce1e6';
  const CSS = `
  .lt { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; }
  .lt .l-bg, .lt .l-glow { position:absolute; inset:0; }
  .lt .l-silk { position:absolute; inset:-20%; }
  .lt .l-abs { position:absolute; box-sizing:border-box; }
  .lt .l-img { position:absolute; background: center/contain no-repeat; }
  .lt .l-line { position:absolute; left: 70px; white-space: nowrap; font-weight: 600; color: ${INK}; display:flex; align-items:center; gap: 22px; }
  .lt .l-box { width: 46px; height: 46px; border-radius: 12px; border: 4px solid #c6cff0; display:grid; place-items:center; flex:none; }
  .lt .l-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 700; letter-spacing: -.035em; line-height: 1.06; white-space: nowrap; z-index: 60; color:#fff; }
  .lt .l-cap .w { display:inline-block; margin: 0 .11em; }
  .lt .l-pill { display:inline-block; padding: .04em .42em .1em; border-radius: 1em; border: 6px solid currentColor; }
  .lt .l-u { position:relative; display:inline-block; } .lt .l-u > i { position:absolute; left:1%; right:1%; bottom:-.1em; height:.07em; border-radius:.04em; background: currentColor; transform-origin: 0 50%; }
  .lt .l-badge { position:absolute; width: 52px; height: 52px; border-radius: 50%; background: ${BLUE}; color:#fff; font-size: 26px; font-weight: 800; display:grid; place-items:center; box-shadow: 0 0 0 6px #fff; z-index: 40; }
  `;
  const CHECK = c => `<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };

  SCENES.lettre = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'lt', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const cap = (words, y, size, a, b) => {
      const c = el(R, 'l-cap', { top: y + 'px', fontSize: size + 'px' });
      const W = words.map(w => { const p = w.startsWith('*'), u = w.startsWith('_'), x = w.replace(/^[*_]/, ''); const sp = h('span', 'w', c, p ? `<span class="l-pill">${x}</span>` : u ? `<span class="l-u">${x}<i></i></span>` : x); sp._p = p ? sp.firstChild : null; sp._u = u ? sp.querySelector('i') : null; return sp; });
      const at = i => Array.isArray(a) ? a[i] : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : '';
        W.forEach((sp, i) => { const k = prog(t, at(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 30 - out * 20}px)`;
          if (sp._p) { const q = prog(t, at(i) + .1, .45, bk); sp._p.style.boxShadow = `0 0 ${30 * q}px rgba(255,255,255,${.7 * q})`; } if (sp._u) sp._u.style.transform = `scaleX(${prog(t, at(i) + .2, .4, oq)})`; }); };
    };
    const bg = el(R, 'l-bg'), silk = el(R, 'l-silk'), glow = el(R, 'l-glow');
    silk.innerHTML = `<svg viewBox="0 0 1400 2400" width="100%" height="100%" preserveAspectRatio="none"><defs><linearGradient id="lsg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#dfe5ff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="lsb"><feGaussianBlur stdDeviation="16"/></filter></defs>${Array.from({ length: 7 }, (_, i) => `<path d="M-100 ${300 + i * 300} C 400 ${100 + i * 300}, 900 ${600 + i * 300}, 1500 ${250 + i * 300}" stroke="url(#lsg)" stroke-width="${80 - i * 7}" fill="none" filter="url(#lsb)" opacity="${.45 - i * .04}"/>`).join('')}</svg>`;
    const F = [];
    const SNOW = Array.from({ length: 36 }, (_, i) => { const f = el(R, 'l-abs', { width: (4 + (i % 4) * 3) + 'px', height: (4 + (i % 4) * 3) + 'px', borderRadius: '50%', background: '#fff', zIndex: 4 }); f._x = (i * 157) % 1080; f._y = (i * 263) % 1920; f._v = 30 + (i % 5) * 16; return f; });
    const ORB = el(R, 'l-abs', { width: '90px', height: '90px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff, #9fb4ff 30%, #3d5cf0 65%, #1a2fa8)', boxShadow: '0 16px 40px rgba(20,40,160,.5)', zIndex: 44 });
    const CUBE = el(R, 'l-abs', { width: '80px', height: '80px', borderRadius: '22px', background: 'linear-gradient(145deg, #c9b8ff, #7b61ff 55%, #4b32d6)', boxShadow: '0 16px 40px rgba(60,30,160,.45), inset 0 2px 0 rgba(255,255,255,.5)', zIndex: 44 });
    F.push(t => { ORB.style.left = '60px'; ORB.style.top = (190 + Math.sin(t * 1.5) * 10) + 'px'; ORB.style.transform = `scale(${prog(t, .3, .4, bk)})`; CUBE.style.left = '920px'; CUBE.style.top = (210 + Math.cos(t * 1.3) * 10) + 'px'; CUBE.style.transform = `rotate(${t * 20}deg) scale(${prog(t, .45, .4, bk)})`;
      SNOW.forEach((f, i) => { f.style.left = (f._x + Math.sin(t * .8 + i) * 25) + 'px'; f.style.top = (((f._y + t * f._v) % 1960) - 20) + 'px'; f.style.opacity = .45; }); });

    // ---- the LETTER (anchor)
    const L = el(R, 'l-abs', { zIndex: 20, background: '#fff', overflow: 'hidden' });
    const ruled = el(L, 'l-abs', { inset: '0', background: 'repeating-linear-gradient(180deg, transparent 0 99px, rgba(35,71,224,.08) 99px 101px)', backgroundPosition: '0 70px' });
    const LINES = [['Cher Père Noël,', T.c1, false, 56, 700], ["Cette année, j'ai été sage.", T.sage, false, 42, 500], ['Je voudrais…', T.voudrais, false, 42, 500],
      ['le maillot du Real', T.wish[0], true, 42, 600], ['celui du Barça', T.wish[1], true, 42, 600], ['et celui de Paris', T.wish[2], true, 42, 600], ['le 4ème ?', T.quat, true, 42, 600]];
    const LE = LINES.map(([txt, a, box, size, wt], i) => { const ln = el(L, 'l-line', { top: (70 + i * 100) + 'px', fontSize: size + 'px', fontWeight: wt }); const bx = box ? el(ln, 'l-box') : null; const tx = el(ln, ''); const car = el(ln, 'l-abs', { position: 'relative', width: '4px', height: (size + 8) + 'px', background: BLUE }); ln._t = txt; ln._a = a; ln._bx = bx; ln._tx = tx; ln._car = car; return ln; });
    const STAMP = el(L, 'l-abs', { left: '450px', top: '590px', padding: '14px 30px', borderRadius: '18px', border: `7px solid ${TEAL}`, color: TEAL, fontSize: '70px', fontWeight: 900, letterSpacing: '.04em', transform: 'rotate(-12deg)', background: 'rgba(92,225,230,.08)' }, 'OFFERT');
    const LK = [[0, { x: 440, y: 860, w: 200, h: 140, r: 24, o: 0 }], [.25, { x: 440, y: 860, w: 200, h: 140, r: 24, o: 1 }, bk], [.8, { x: 90, y: 330, w: 900, h: 830, r: 40 }], [T.price - .05, { x: 90, y: 330, w: 900, h: 830, r: 40 }], [T.price + .55, { x: 190, y: 760, w: 700, h: 220, r: 110 }], [T.end, { x: 190, y: 760, w: 700, h: 220, r: 110 }], [T.end + .6, { x: -300, y: -300, w: 1680, h: 2520, r: 0 }]];
    const PT = el(L, 'l-abs', { inset: '0', display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800, fontSize: '120px', whiteSpace: 'nowrap' }, '<span>19,99 € <small style="font-size:.4em;font-weight:600;opacity:.85">le maillot</small></span>');
    F.push(t => { const g = kfo(t, LK); Object.assign(L.style, { left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px', borderRadius: g.r + 'px', opacity: g.o ?? 1 }); L.style.display = (g.o ?? 1) <= .01 ? 'none' : '';
      const fold = prog(t, T.price - .05, .6, io); L.style.background = mix('#ffffff', BLUE, fold); L.style.boxShadow = fold > .5 ? '0 0 0 5px #fff, 0 0 40px rgba(255,255,255,.6)' : '0 40px 90px rgba(0,0,40,.35)';
      L.style.transform = `perspective(1400px) rotateX(${Math.sin(fold * Math.PI) * 35}deg) rotate(${t < T.price ? -1.5 + Math.sin(t * .7) * .8 : 0}deg)`;
      ruled.style.opacity = 1 - fold; PT.style.opacity = prog(t, T.price + .45, .3) * (1 - prog(t, T.end, .2));
      // typing lines
      LE.forEach((ln, i) => { const n = Math.floor(clamp((t - ln._a) / .035, 0, ln._t.length)); ln._tx.textContent = ln._t.slice(0, n); ln.style.opacity = (n > 0 ? 1 : 0) * (1 - fold * 2);
        const typing = n > 0 && n < ln._t.length; const next = LE[i + 1]; ln._car.style.display = n > 0 && (!next || t < next._a) && t < T.offert ? '' : 'none'; ln._car.style.opacity = typing || Math.floor(t * 3) % 2 ? 1 : 0;
        if (ln._bx) { const done = t > ln._a + ln._t.length * .035 + .1 && i < 6; const ck = prog(t, ln._a + ln._t.length * .035 + .1, .3, bk); ln._bx.innerHTML = done ? CHECK('#fff') : ''; ln._bx.style.background = done ? BLUE : 'transparent'; ln._bx.style.borderColor = done ? BLUE : '#c6cff0'; ln._bx.style.transform = `scale(${done ? lerp(1.3, 1, clamp(ck)) : 1})`;
          if (i === 6) { const off = t > T.offert + .1; ln._bx.innerHTML = off ? CHECK(INK) : ''; ln._bx.style.background = off ? TEAL : 'transparent'; ln._bx.style.borderColor = off ? TEAL : (t > T.quat ? `rgba(35,71,224,${.5 + .5 * Math.sin(t * 8)})` : '#c6cff0'); } } });
      const sk = prog(t, T.offert, .3, bk); STAMP.style.display = sk > 0 ? '' : 'none'; STAMP.style.transform = `rotate(-12deg) scale(${lerp(2.6, 1, clamp(sk))})`; STAMP.style.opacity = clamp(sk * 2) * (1 - fold * 2);
      const sh = t > T.offert + .25 ? Math.max(0, 1 - (t - T.offert - .25) / .3) : 0; R.style.transform = sh > 0 ? `translate(${Math.sin(t * 95) * 14 * sh}px, ${Math.cos(t * 80) * 10 * sh}px)` : ''; });

    // ---- slots under the letter, jerseys pop out of their wish line
    const SX = i => 75 + i * 240, SY = 1260;
    const SLOT = [0, 1, 2, 3].map(i => el(R, 'l-abs', { left: SX(i) + 'px', top: SY + 'px', width: '210px', height: '250px', borderRadius: '26px', border: '4px dashed rgba(255,255,255,.55)', zIndex: 18 }));
    const JS = ['real', 'barca', 'psg', 'milan'].map(f => el(R, 'l-abs', { width: '210px', height: '250px', borderRadius: '26px', background: '#fff', overflow: 'hidden', zIndex: 22, boxShadow: '0 20px 50px rgba(0,0,40,.35)' }, `<div class="l-img" style="inset:12px;background-image:url(${IMG(f + '.png')})"></div>`));
    const BD = [0, 1, 2, 3].map(i => el(R, 'l-badge', {}, i < 3 ? i + 1 : '+1')); BD[3].style.background = TEAL; BD[3].style.color = INK;
    F.push(t => { const fold = prog(t, T.price - .05, .5, io);
      SLOT.forEach((sl, i) => { const k = prog(t, T.voudrais + .2 + i * .08, .4, bk); sl.style.display = k > 0 && fold < 1 ? '' : 'none'; sl.style.transform = `scale(${k})`; sl.style.opacity = 1 - fold; sl.style.borderColor = i === 3 && t > T.quat && t < T.offert ? `rgba(255,255,255,${.5 + .5 * Math.sin(t * 8)})` : 'rgba(255,255,255,.55)'; });
      JS.forEach((j, i) => { const a = i < 3 ? T.wish[i] + LINES[3 + i][0].length * .035 + .15 : T.offert + .15, k = prog(t, a, .6, i < 3 ? io : bk); if (k <= 0 || fold >= 1) { j.style.display = 'none'; return; } j.style.display = '';
        const lx = 90 + 140, ly = 330 + 70 + (3 + Math.min(i, 3)) * 100; const fromX = i < 3 ? lx : SX(i), fromY = i < 3 ? ly : -300; const x = lerp(fromX, SX(i), k), y = lerp(fromY, SY, k) - (i < 3 ? Math.sin(k * Math.PI) * 120 : 0), sc = i < 3 ? lerp(.3, 1, k) : 1;
        Object.assign(j.style, { left: x + 'px', top: y + 'px', transform: `scale(${sc}) rotate(${i === 3 ? (1 - clamp(k)) * 14 : 0}deg)`, transformOrigin: '0 0', opacity: 1 - fold }); j.style.boxShadow = i === 3 && k >= 1 ? `0 0 0 5px ${TEAL}, 0 0 40px rgba(92,225,230,.6)` : '0 20px 50px rgba(0,0,40,.35)'; });
      BD.forEach((b, i) => { const a = i < 3 ? T.wish[i] + LINES[3 + i][0].length * .035 + .7 : T.offert + .6, k = prog(t, a, .3, bk); b.style.display = k > 0 && fold < 1 ? '' : 'none'; b.style.left = (SX(i) + 175) + 'px'; b.style.top = (SY - 18) + 'px'; b.style.transform = `scale(${k * (1 - fold)})`; }); });

    // ---- totals + end
    const TOT = el(R, 'l-abs', { left: '190px', width: '700px', top: '1060px', height: '140px', borderRadius: '70px', background: '#fff', color: INK, fontWeight: 800, zIndex: 35, whiteSpace: 'nowrap', alignItems: 'center', justifyContent: 'center' }, '<span style="font-size:34px;color:#6b7397;font-weight:600;margin-right:14px">4 maillots</span><span style="font-size:60px">59,97 €</span><s style="font-size:30px;color:#9aa2c4;margin-left:14px">79,96 €</s>');
    const LG = el(R, 'l-abs', { left: '190px', top: '480px', width: '700px', zIndex: 50 }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 30px rgba(92,225,230,.55))">`);
    const URL = el(R, 'l-abs', { left: '50%', top: '1460px', padding: '22px 46px', borderRadius: '60px', background: '#fff', color: INK, fontSize: '46px', fontWeight: 700, zIndex: 52, whiteSpace: 'nowrap' }, 'elite-maillot.fr');
    F.push(t => { const tk = prog(t, T.price + 1.0, .4, bk), to = prog(t, T.end, .25); TOT.style.display = tk > 0 && to < 1 ? 'flex' : 'none'; TOT.style.transform = `scale(${tk})`; TOT.style.opacity = 1 - to;
      const lk = prog(t, T.end + .5, .9, io); LG.style.display = t > T.end + .5 ? '' : 'none'; LG.style.clipPath = `inset(0 ${(1 - lk) * 100}% 0 0)`; const uk = prog(t, T.joyeux + .9, .45, bk); URL.style.display = uk > 0 ? '' : 'none'; URL.style.transform = `translateX(-50%) scale(${uk})`; });

    const CAPS = [cap(['Trois', '*maillots…'], 160, 96, [T.trois, T.trois + .25], T.quat), cap(['et', 'le', '4ème', '?'], 160, 96, T.quat, T.offert), cap(['*Offert.'], 150, 120, [T.offert], T.price),
      cap(['Élite', 'Maillot.'], 1040, 96, [T.end + .6, T.end + .8], D + 1), cap(['*Joyeux', '*Noël'], 1180, 120, [T.joyeux, T.joyeux + .25], D + 1)];
    return t => {
      let col = s.bg[0][1]; for (let i = 1; i < s.bg.length; i++) { const [t0, c0] = s.bg[i - 1], [t1, c1] = s.bg[i]; if (t <= t0) { col = c0; break; } if (t <= t1) { col = mix(c0, c1, sm((t - t0) / (t1 - t0))); break; } col = c1; }
      bg.style.background = col; glow.style.background = 'radial-gradient(90% 60% at 50% 40%, rgba(255,255,255,.2), rgba(255,255,255,0) 60%), radial-gradient(120% 80% at 50% 100%, rgba(0,0,30,.25), transparent 60%)';
      silk.style.transform = `translate(${Math.sin(t * .3) * 40}px, ${-t * 14}px) rotate(-8deg)`; silk.style.opacity = .85;
      F.forEach(f => f(t)); CAPS.forEach(f => f(t));
    };
  };
})();
