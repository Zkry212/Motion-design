// Élite Maillot — "Le prix ne bouge pas". Trois Coups look, one continuous shot, its own mechanic:
// the PRICE TAG is the anchor and never leaves the screen. A dot grows into the tag ("26/27", new season), a jersey
// card rises behind it and the tag rolls to "19,99 €". The single card flips in 3D from club to club (Real → Barça →
// Paris → Arsenal, Inter, Juve, OM in quick fire) while the tag stays put: "Pareil." → "Le maillot change. Le prix,
// jamais." → the card shrinks into the 4th of four slots, three more jerseys drop in with their own tags, the anchor
// tag rolls 19,99 → 0,00 and turns into "OFFERT" → every card flies into the tag, which becomes the url capsule
// under the logo. "Lien en bio."
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back;
  const BLUE = '#2347e0', INK = '#0d1a4a', TEAL = '#5ce1e6';
  const CSS = `
  .px { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; background: radial-gradient(80% 55% at 50% 45%, #3c5ff4 0%, #2347e0 50%, #1730b4 100%); }
  .px .p-abs { position:absolute; box-sizing:border-box; }
  .px .p-silk { position:absolute; inset:-20%; }
  .px .p-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 700; letter-spacing: -.035em; line-height: 1.06; white-space: nowrap; z-index: 60; color:#fff; }
  .px .p-cap .w { display:inline-block; margin: 0 .11em; }
  .px .p-pill { display:inline-block; padding: .04em .42em .1em; border-radius: 1em; border: 6px solid currentColor; }
  .px .p-u { position:relative; display:inline-block; } .px .p-u > i { position:absolute; left:1%; right:1%; bottom:-.1em; height:.07em; border-radius:.04em; background: currentColor; transform-origin: 0 50%; }
  .px .p-card { position:absolute; left:0; top:0; width:640px; height:800px; border-radius:56px; background: linear-gradient(170deg, #ffffff, #e9edff); box-shadow: 0 40px 90px rgba(8,20,110,.45), inset 0 0 0 2px rgba(255,255,255,.8); overflow:hidden; }
  .px .p-card .im { position:absolute; left:50px; right:50px; top:150px; bottom:40px; background: center/contain no-repeat; }
  .px .p-card .nm { position:absolute; left:48px; top:44px; font-size:40px; font-weight:800; color:${INK}; letter-spacing:-.02em; white-space:nowrap; }
  .px .p-card .sb { position:absolute; left:48px; top:94px; font-size:26px; font-weight:600; color:#7d88b8; white-space:nowrap; }
  .px .p-card .sh { position:absolute; top:-20%; bottom:-20%; width:180px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.85), transparent); transform: skewX(-18deg); }
  .px .p-tag { position:absolute; left:0; top:0; height:132px; border-radius:66px; background:#fff; color:${BLUE}; font-size:88px; font-weight:800; letter-spacing:-.03em; box-shadow: 0 24px 60px rgba(8,20,110,.45); z-index:50; overflow:hidden; font-variant-numeric: tabular-nums; }
  .px .p-tag span { position:absolute; left:0; right:0; top:0; height:132px; line-height:132px; text-align:center; white-space:nowrap; }
  .px .p-mini { position:absolute; left:0; top:0; width:380px; height:470px; border-radius:44px; background: linear-gradient(170deg, #ffffff, #e9edff); box-shadow: 0 20px 44px rgba(8,20,110,.4); z-index:20; }
  .px .p-mini .im { position:absolute; inset:40px 26px 40px; background: center/contain no-repeat; }
  .px .p-mt { position:absolute; left:0; top:0; padding:0 30px; height:80px; line-height:80px; border-radius:40px; background:#fff; color:${BLUE}; font-size:52px; font-weight:800; white-space:nowrap; box-shadow: 0 12px 30px rgba(8,20,110,.4); z-index:30; }
  `;
  const CLUBS = [['real.png', 'Real Madrid'], ['barca.png', 'FC Barcelone'], ['psg.png', 'Paris SG'], ['ars.png', 'Arsenal'], ['inter.png', 'Inter'], ['juv.png', 'Juventus'], ['om.png', 'Marseille']];
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
  const eur = v => v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

  SCENES.prix = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'px', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const F = [];

    // background silk + slow particles (no beat motion)
    const silk = el(R, 'p-silk');
    silk.innerHTML = `<svg viewBox="0 0 1400 2400" width="100%" height="100%" preserveAspectRatio="none"><defs><linearGradient id="psg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#dfe5ff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="psb"><feGaussianBlur stdDeviation="16"/></filter></defs>${Array.from({ length: 7 }, (_, i) => `<path d="M-100 ${300 + i * 300} C 400 ${100 + i * 300}, 900 ${600 + i * 300}, 1500 ${250 + i * 300}" stroke="url(#psg)" stroke-width="${80 - i * 7}" fill="none" filter="url(#psb)" opacity="${.4 - i * .04}"/>`).join('')}</svg>`;
    const DOTS = Array.from({ length: 30 }, (_, i) => { const d = el(R, 'p-abs', { width: (3 + (i % 3) * 3) + 'px', height: (3 + (i % 3) * 3) + 'px', borderRadius: '50%', background: '#fff', opacity: .25 }); d._x = (i * 157) % 1080; d._y = (i * 263) % 1920; d._v = 10 + (i % 5) * 8; return d; });
    F.push(t => { silk.style.transform = `translateY(${-t * 14}px)`; DOTS.forEach(d => { d.style.left = d._x + 'px'; d.style.top = ((((d._y - t * d._v) % 1920) + 1920) % 1920) + 'px'; }); });

    // captions
    const cap = (words, y, size, a, b) => {
      const c = el(R, 'p-cap', { top: y + 'px', fontSize: size + 'px' });
      const W = words.map(w => { const p = w.startsWith('*'), u = w.startsWith('_'), x = w.replace(/^[*_]/, ''); const sp = h('span', 'w', c, p ? `<span class="p-pill">${x}</span>` : u ? `<span class="p-u">${x}<i></i></span>` : x); sp._p = p ? sp.firstChild : null; sp._u = u ? sp.querySelector('i') : null; return sp; });
      const at = i => Array.isArray(a) ? a[Math.min(i, a.length - 1)] + (i >= a.length ? (i - a.length + 1) * .09 : 0) : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : '';
        if (c.style.display) return;
        W.forEach((sp, i) => { const k = prog(t, at(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 30 - out * 20}px)`;
          if (sp._p) { const q = prog(t, at(i) + .1, .45, bk); sp._p.style.boxShadow = `0 0 ${30 * q}px rgba(255,255,255,${.7 * q})`; } if (sp._u) sp._u.style.transform = `scaleX(${prog(t, at(i) + .2, .4, oq)})`; }); };
    };
    const CY = 230;
    const CAPS = [
      cap(['Nouvelle', '*saison.'], CY, 104, [T.season, T.season + .3], T.real), cap(['Nouveaux', '_maillots.'], CY + 140, 104, [T.season + 1.0, T.season + 1.25], T.real),
      cap(['Le', '_Real', '?'], CY, 116, T.real, T.barca),
      cap(['Le', '_Barça', '?'], CY, 116, T.barca, T.paris), cap(['*Pareil.'], 1470, 84, T.pareil1, T.paris),
      cap(['_Paris', '?'], CY, 116, T.paris, T.r0), cap(['*Pareil.'], 1470, 84, T.pareil2, T.r0),
      cap(['Arsenal.'], CY, 116, T.r0, T.r1), cap(["L'Inter."], CY, 116, T.r1, T.r2), cap(['La', 'Juve.'], CY, 116, T.r2, T.r3), cap(["L'OM."], CY, 116, T.r3, T.change),
      cap(['Le', 'maillot', '_change.'], CY, 100, T.change, T.trois), cap(['Le', 'prix,', '*jamais.'], 1440, 104, [T.jamais, T.jamais + .2, T.jamais + .45], T.trois),
      cap(['*3', 'achetés…'], CY, 112, [T.trois, T.trois + .25], T.end), cap(['le', '4ème', '_offert.'], CY + 150, 112, T.offert, T.end),
      cap(['Lien', 'en', '_bio.'], 1240, 96, T.bio, D + 5),
    ];

    // ---- the jersey card (single element, flips from club to club)
    const CARD = el(R, 'p-card', { zIndex: 10 }), CIM = el(CARD, 'im'), CNM = el(CARD, 'nm'), CSB = el(CARD, 'sb', {}, 'Domicile 26/27'), CSH = el(CARD, 'sh');
    const FL = [[T.barca, 1, .6], [T.paris, 2, .6], [T.r0, 3, .44], [T.r1, 4, .44], [T.r2, 5, .44], [T.r3, 6, .44], [T.change + .15, 0, .6]];
    let shown = -1;
    const CK = [[T.real - .45, { x: 540, y: 1560, s: .7, o: 0, rx: 34 }], [T.real + .3, { x: 540, y: 880, s: 1, o: 1, rx: 0 }, oq], [T.jamais, { x: 540, y: 880, s: 1, o: 1, rx: 0 }], [T.jamais + .55, { x: 540, y: 800, s: .8, o: 1, rx: 0 }],
      [T.trois, { x: 540, y: 800, s: .8, o: 1, rx: 0 }], [T.trois + .6, { x: 745, y: 1330, s: .594, o: 1, rx: 0 }], [T.end, { x: 745, y: 1330, s: .594, o: 1, rx: 0 }], [T.end + .45, { x: 540, y: 1000, s: 0, o: 0, rx: 0 }]];
    F.push(t => {
      const g = kfo(t, CK); CARD.style.display = g.o > .01 && g.s > .01 ? '' : 'none'; if (CARD.style.display) return;
      let idx = 0, a = 0, fk = 0;
      for (const [t0, n, d] of FL) { const k = prog(t, t0, d, io); if (k >= 1) { idx = n; continue; } if (k > 0) { fk = k; if (k < .5) a = k * 180; else { idx = n; a = k * 180 - 180; } } break; }
      if (idx !== shown) { shown = idx; CIM.style.backgroundImage = `url(${IMG(CLUBS[idx][0])})`; CNM.textContent = CLUBS[idx][1]; }
      const fl = t < T.trois ? Math.sin(t * 1.1) * 8 : 0;
      CARD.style.opacity = g.o;
      CARD.style.transform = `translate(${g.x - 320}px, ${g.y - 400 + fl}px) perspective(2000px) rotateX(${g.rx}deg) rotateY(${a}deg) scale(${g.s})`;
      CSH.style.left = (fk > 0 ? lerp(-260, 760, fk) : -400) + 'px';
      const lab = 1 - prog(t, T.trois, .3); CNM.style.opacity = CSB.style.opacity = lab;
      CARD.style.boxShadow = t > T.offert + .6 && t < T.end + .5 ? `0 0 0 ${6 * prog(t, T.offert + .6, .3, oq) / .594}px ${TEAL}, 0 30px 70px rgba(8,20,110,.45)` : '';
    });

    // ---- three more jerseys for the offer
    const MP = [[335, 800], [745, 800], [335, 1330]], MI = [1, 2, 6];
    const MINI = MI.map(n => { const m = el(R, 'p-mini'); el(m, 'im', { backgroundImage: `url(${IMG(CLUBS[n][0])})` }); return m; });
    const MTAG = MI.map(() => el(R, 'p-mt', {}, '19,99 €'));
    F.push(t => MINI.forEach((m, i) => {
      const k = prog(t, T.trois + .3 + i * .14, .5, bk), q = prog(t, T.end + i * .06, .45, io), on = k > 0 && q < 1;
      m.style.display = MTAG[i].style.display = on ? '' : 'none'; if (!on) return;
      const x = lerp(MP[i][0], 540, q), y = lerp(MP[i][1] - (1 - clamp(k)) * 260, 1000, q), sc = clamp(k, 0, 1.2) * (1 - q);
      m.style.opacity = clamp(k * 2); m.style.transform = `translate(${x - 190}px, ${y - 235}px) scale(${sc})`;
      const tk = prog(t, T.trois + .5 + i * .14, .4, bk); MTAG[i].style.opacity = clamp(tk * 2) * (1 - q);
      MTAG[i].style.transform = `translate(${x}px, ${lerp(MP[i][1] + 235, 1000, q)}px) translate(-50%, -50%) scale(${clamp(tk, 0, 1.2) * (1 - q)})`;
    }));

    // ---- sparkles when the 4th becomes free
    const SP = Array.from({ length: 16 }, (_, i) => el(R, 'p-abs', { width: '14px', height: '14px', borderRadius: '50%', background: i % 3 ? '#fff' : TEAL, zIndex: 55 }));
    F.push(t => { const k = prog(t, T.offert + .7, .9, oq); SP.forEach((p, i) => { const on = k > 0 && k < 1; p.style.display = on ? '' : 'none'; if (!on) return; const a = i / SP.length * Math.PI * 2, r = 40 + k * (150 + (i % 3) * 40);
      p.style.transform = `translate(${745 + Math.cos(a) * r * 1.6 - 7}px, ${1330 + Math.sin(a) * r * 1.6 - 7}px) scale(${1 - k})`; }); });

    // ---- the anchor: dot → tag (26/27 → 19,99 € → 0,00 → OFFERT → elite-maillot.fr)
    const DOT = el(R, 'p-abs', { left: '528px', top: '948px', width: '24px', height: '24px', borderRadius: '50%', background: '#fff', boxShadow: '0 0 30px #fff', zIndex: 51 });
    const TAG = el(R, 'p-tag'), TA = h('span', '', TAG), TB = h('span', '', TAG);
    const MS = h('span', '', TAG); MS.style.cssText = 'position:absolute;visibility:hidden;width:auto;right:auto;padding:0';
    const WC = {}; const wOf = x => WC[x] ?? (MS.textContent = x, WC[x] = MS.offsetWidth + 120);
    const SW = [[T.real + .95, '26/27', '19,99 €'], [T.offert + .62, '0,00 €', 'OFFERT'], [T.end + .2, 'OFFERT', 'elite-maillot.fr']];
    const TK = [[.45, { x: 540, y: 960, s: 1.3 }], [T.real, { x: 540, y: 960, s: 1.3 }], [T.real + .45, { x: 540, y: 1320, s: 1 }, oq], [T.jamais, { x: 540, y: 1320, s: 1 }], [T.jamais + .55, { x: 540, y: 1255, s: 1.4 }, bk],
      [T.trois, { x: 540, y: 1255, s: 1.4 }], [T.trois + .6, { x: 745, y: 1565, s: .6 }], [T.end, { x: 745, y: 1565, s: .6 }], [T.end + .55, { x: 540, y: 1000, s: 1 }, oq]];
    F.push(t => {
      const dk = prog(t, .12, .35, bk), dOut = prog(t, .5, .2); DOT.style.display = dk > 0 && dOut < 1 ? '' : 'none'; DOT.style.transform = `scale(${clamp(dk, 0, 1.3) * (1 + dOut * 2)})`; DOT.style.opacity = 1 - dOut;
      const open = prog(t, .45, .45, bk); TAG.style.display = open > 0 ? '' : 'none'; if (TAG.style.display) return;
      // text state
      let a = SW[0][1], b = null, k = 0;
      for (const [t0, x0, x1] of SW) { if (t >= t0 + .45) { a = x1; continue; } if (t >= t0) { a = x0; b = x1; k = io((t - t0) / .45); } break; }
      if (!b && t >= T.offert && t < SW[1][0]) { const r = prog(t, T.offert, .6, io); a = eur(lerp(19.99, 0, r)); }
      TA.textContent = a; TB.textContent = b || '';
      TA.style.transform = `translateY(${-k * 100}%)`; TA.style.opacity = 1 - k; TB.style.transform = `translateY(${(1 - k) * 100}%)`; TB.style.opacity = k;
      const w = b ? lerp(wOf(a), wOf(b), k) : wOf(a.includes('€') && t > T.offert && t < SW[1][0] ? '19,99 €' : a);
      const g = kfo(t, TK);
      TAG.style.width = w + 'px';
      TAG.style.transform = `translate(${g.x - w / 2}px, ${g.y - 66}px) scale(${g.s * clamp(open, 0, 1.15)}, ${g.s * clamp(open, 0, 1.15)})`;
      TAG.style.clipPath = open < 1 ? `inset(0 ${(1 - clamp(open)) * 45}% round 66px)` : 'none';
      const tl = prog(t, SW[1][0], .45) * (1 - prog(t, SW[2][0], .45));
      TAG.style.background = mix('#ffffff', TEAL, tl); TAG.style.color = tl > .5 ? INK : BLUE;
    });

    // ---- end: logo above the url capsule
    const LG = el(R, 'p-abs', { left: '190px', top: '470px', width: '700px', zIndex: 50 }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 30px rgba(92,225,230,.55))">`);
    F.push(t => { const k = prog(t, T.end + .35, .6, oq); LG.style.display = k > 0 ? '' : 'none'; LG.style.opacity = k; LG.style.transform = `translateY(${(1 - k) * 40}px) scale(${lerp(.9, 1, k)})`; LG.style.filter = k < 1 ? `blur(${(1 - k) * 12}px)` : 'none'; });

    return t => { F.forEach(f => f(t)); CAPS.forEach(f => f(t)); };
  };
})();
