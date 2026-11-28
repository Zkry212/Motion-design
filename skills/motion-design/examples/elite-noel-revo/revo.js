// Élite Maillot — Christmas, cinematic fintech-ad finish (learned from the "Revolut, made by Claude" reference):
// black-violet stage, starburst light rays, star dust, a floating 3D phone with a dark app UI, one-word captions,
// glowing amount pills and rolling counters, a light trace drawing a card that fills and glows. One continuous shot:
//  a light streak + rays burst open on the logo ("Noël approche.") → the rays collapse to a point, the phone rises →
//  "Choisis.": jersey rows scroll, the selection glow jumps Real / Barça / Paris → "Ajoute.": three "+ 19,99 €" pills
//  pop beside the phone, the cart counter climbs → "Le quatrième ?": the phone turns away, a light dot draws a card
//  outline in the air → "Offert.": the outline fills into a glowing gift card "4ème maillot · OFFERT", sparkle ring
//  → the card slides into the phone: total counter, rows, 59,97 € (79,96 € struck), "19,99 € le maillot" pill →
//  the phone dissolves into light, rays burst, logo, "Joyeux Noël.", url.
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back;
  const VIO = '#7b61ff', TEAL = '#5ce1e6';
  const CSS = `
  .rv { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; color:#fff; background: radial-gradient(70% 45% at 50% 45%, #241a5c 0%, #0d0a26 55%, #04030c 100%); }
  .rv .r-abs { position:absolute; box-sizing:border-box; }
  .rv .r-img { position:absolute; background: center/contain no-repeat; }
  .rv .r-word { position:absolute; left:0; right:0; text-align:center; font-weight: 800; letter-spacing: -.04em; white-space: nowrap; z-index: 60; text-shadow: 0 0 40px rgba(123,97,255,.6); }
  .rv .r-pill { position:absolute; padding: 18px 36px; border-radius: 60px; font-weight: 800; white-space: nowrap; color:#fff; background: rgba(123,97,255,.18); box-shadow: inset 0 0 0 2px rgba(180,165,255,.8), 0 0 40px rgba(123,97,255,.65); font-variant-numeric: tabular-nums; }
  .rv .r-phone { position:absolute; width: 520px; height: 1060px; border-radius: 76px; background: linear-gradient(160deg, #2b2b33, #0c0c10); box-shadow: 0 0 0 3px #3a3a44, 0 60px 120px rgba(0,0,0,.7), 0 0 120px rgba(123,97,255,.25); }
  .rv .r-screen { position:absolute; inset: 16px; border-radius: 62px; overflow:hidden; background: linear-gradient(180deg, #121222, #0a0a12); }
  .rv .r-row { position:absolute; left: 26px; right: 26px; height: 120px; border-radius: 26px; background: rgba(255,255,255,.05); display:flex; align-items:center; gap: 20px; padding: 0 18px; }
  .rv .r-row .th { width: 86px; height: 86px; border-radius: 20px; background: #fff center/80% no-repeat; flex:none; }
  .rv .r-row b { font-size: 26px; display:block; white-space: nowrap; } .rv .r-row small { font-size: 20px; color: rgba(255,255,255,.5); white-space: nowrap; }
  .rv .r-row .p { margin-left:auto; font-size: 28px; font-weight: 800; white-space: nowrap; }
  .rv .r-digit { display:inline-block; height: 1em; line-height: 1em; overflow:hidden; vertical-align: top; } .rv .r-digit .st { display:block; } .rv .r-digit b { display:block; height: 1em; line-height: 1em; font-weight: inherit; }
  `;
  SCENES.revo = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'rv', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const F = [];
    // ---- star dust + violet glow
    const DUST = Array.from({ length: 60 }, (_, i) => { const d = el(R, 'r-abs', { width: (2 + (i % 3) * 2) + 'px', height: (2 + (i % 3) * 2) + 'px', borderRadius: '50%', background: '#fff' }); d._x = (i * 157) % 1080; d._y = (i * 263) % 1920; d._v = 8 + (i % 5) * 6; return d; });
    const GLOW = el(R, 'r-abs', { left: '-200px', right: '-200px', top: '500px', height: '1000px', background: 'radial-gradient(closest-side, rgba(123,97,255,.35), transparent)', filter: 'blur(30px)' });
    F.push(t => { DUST.forEach((d, i) => { d.style.left = (d._x + Math.sin(t * .4 + i) * 12) + 'px'; d.style.top = (((d._y - t * d._v) % 1920) + 1920) % 1920 + 'px'; d.style.opacity = .25 + .6 * Math.abs(Math.sin(t * 1.3 + i)); }); GLOW.style.opacity = .7 + .3 * Math.sin(t * .8); });
    // ---- light streak + starburst rays (open and end)
    const STREAK = el(R, 'r-abs', { left: '-200px', width: '1500px', height: '4px', background: 'linear-gradient(90deg, transparent, #fff, transparent)', boxShadow: '0 0 20px #fff', transformOrigin: '50% 50%' });
    const RAYS = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); RAYS.setAttribute('viewBox', '-540 -540 1080 1080'); RAYS.setAttribute('class', 'r-abs'); Object.assign(RAYS.style, { left: '0', top: '420px', width: '1080px', height: '1080px', zIndex: 10 }); R.appendChild(RAYS);
    RAYS.innerHTML = '<defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".25" stop-color="#cfc6ff" stop-opacity=".9"/><stop offset="1" stop-color="#7b61ff" stop-opacity="0"/></linearGradient></defs>' + Array.from({ length: 90 }, (_, i) => { const a = i / 90 * Math.PI * 2, r0 = 60 + (i * 37) % 60, r1 = 260 + (i * 53) % 260; return `<line x1="${Math.cos(a) * r0}" y1="${Math.sin(a) * r0}" x2="${Math.cos(a) * r1}" y2="${Math.sin(a) * r1}" stroke="url(#rg)" stroke-width="${1 + (i % 3)}" opacity="${.4 + (i % 4) * .15}"/>`; }).join('');
    const LOGO = el(R, 'r-abs', { left: '240px', top: '830px', width: '600px', zIndex: 12 }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 30px rgba(92,225,230,.6))">`);
    const TAG = el(R, 'r-word', { top: '1220px', fontSize: '50px', fontWeight: 600, letterSpacing: '0' });
    const URL = el(R, 'r-pill', { left: '50%', top: '1420px', fontSize: '42px' }, 'elite-maillot.fr');
    F.push(t => {
      const sk = prog(t, .05, .7, io); STREAK.style.display = sk > 0 && sk < 1 ? '' : 'none'; STREAK.style.top = '1100px'; STREAK.style.transform = `translateX(${lerp(-900, 900, sk)}px) rotate(-14deg)`; STREAK.style.opacity = Math.sin(sk * Math.PI);
      const open = prog(t, .35, .9, oq), collapse = prog(t, T.choisis - .5, .45, k => k * k), endR = prog(t, T.end, .9, oq);
      const rv = t < T.choisis ? open * (1 - collapse) : endR; RAYS.style.display = rv > .01 ? '' : 'none'; RAYS.style.opacity = rv; RAYS.style.transform = `scale(${t < T.choisis ? lerp(.3, 1.15, open) * (1 - collapse * .95) : lerp(.3, 1.15, endR)}) rotate(${t * 6}deg)`;
      const lk = t < T.choisis ? Math.min(prog(t, .5, .6, oq), 1 - collapse) : prog(t, T.end + .3, .7, oq); LOGO.style.display = lk > .01 ? '' : 'none'; LOGO.style.opacity = lk; LOGO.style.transform = `scale(${lerp(.85, 1, lk)})`; LOGO.style.filter = lk < 1 ? `blur(${(1 - lk) * 10}px)` : 'none';
      const tg = t < T.choisis ? Math.min(prog(t, T.noel, .5, oq), 1 - collapse) : prog(t, T.joyeux, .6, oq); TAG.textContent = t < T.choisis ? 'Noël approche.' : 'Joyeux Noël.'; TAG.style.display = tg > .01 ? '' : 'none'; TAG.style.opacity = tg; TAG.style.transform = `translateY(${(1 - tg) * 20}px)`;
      const uk = prog(t, T.joyeux + .9, .45, bk); URL.style.display = uk > 0 ? '' : 'none'; URL.style.transform = `translateX(-50%) scale(${uk})`; });

    // ---- the phone
    const PH = el(R, 'r-phone', { left: '280px', top: '520px', zIndex: 20 }), SCR = el(PH, 'r-screen');
    el(SCR, 'r-abs', { left: '50%', top: '18px', width: '150px', height: '40px', marginLeft: '-75px', borderRadius: '20px', background: '#000' });
    el(SCR, 'r-abs', { left: '30px', top: '90px', fontSize: '26px', color: 'rgba(255,255,255,.55)', fontWeight: 600 }, 'Élite Maillot');
    const HEAD = el(SCR, 'r-abs', { left: '30px', top: '130px', fontSize: '60px', fontWeight: 800, letterSpacing: '-.03em' }, 'Ta sélection');
    const CART = el(SCR, 'r-abs', { right: '30px', top: '92px', minWidth: '64px', height: '44px', padding: '0 14px', borderRadius: '22px', background: VIO, fontSize: '24px', fontWeight: 800, display: 'grid', placeItems: 'center' }, '0');
    const LIST = el(SCR, 'r-abs', { left: '0', right: '0', top: '240px', height: '1200px' });
    const JR = [['real', 'Real Madrid'], ['barca', 'FC Barcelone'], ['psg', 'Paris'], ['city', 'Manchester City'], ['arsenal', 'Arsenal'], ['milan', 'AC Milan']];
    const ROWS = JR.map(([f, n], i) => { const r = el(LIST, 'r-row', { top: (i * 140) + 'px' }, `<div class="th" style="background-image:url(${IMG(f + '.png')})"></div><div><b>${n}</b><small>Domicile 26/27</small></div><div class="p">19,99 €</div>`); return r; });
    const SEL = el(LIST, 'r-abs', { left: '20px', right: '20px', height: '132px', borderRadius: '30px', boxShadow: `inset 0 0 0 3px ${VIO}, 0 0 40px rgba(123,97,255,.7)` });
    // total view inside the phone (after the card)
    const TOTV = el(SCR, 'r-abs', { left: '0', right: '0', top: '230px', bottom: '0' });
    el(TOTV, 'r-abs', { left: '30px', top: '0', fontSize: '26px', color: 'rgba(255,255,255,.55)', fontWeight: 600 }, 'Total · 4 maillots');
    const TOTN = el(TOTV, 'r-abs', { left: '30px', top: '40px', fontSize: '96px', fontWeight: 800, letterSpacing: '-.03em', fontVariantNumeric: 'tabular-nums' });
    el(TOTV, 'r-abs', { left: '34px', top: '160px', fontSize: '32px', color: 'rgba(255,255,255,.45)', textDecoration: 'line-through' }, '79,96 €');
    const TR = [['real', 'Real Madrid', '19,99 €'], ['barca', 'FC Barcelone', '19,99 €'], ['psg', 'Paris', '19,99 €'], ['milan', 'AC Milan', 'OFFERT']].map(([f, n, p], i) => el(TOTV, 'r-row', { top: (240 + i * 140) + 'px' }, `<div class="th" style="background-image:url(${IMG(f + '.png')})"></div><div><b>${n}</b><small>Taille M</small></div><div class="p" style="${p === 'OFFERT' ? `color:${TEAL}` : ''}">${p}</div>`));
    const PK = [[T.choisis - .4, { y: 1950, rx: 30, ry: -20, s: .9, o: 0 }], [T.choisis + .2, { y: 470, rx: 8, ry: -16, s: 1, o: 1 }, oq], [T.quat - .1, { y: 470, rx: 6, ry: -12, s: 1, o: 1 }], [T.quat + .5, { y: 520, rx: 6, ry: -60, s: .85, o: .25 }], [T.slide, { y: 520, rx: 6, ry: -60, s: .85, o: .25 }], [T.slide + .6, { y: 470, rx: 4, ry: 14, s: 1, o: 1 }], [T.end - .2, { y: 470, rx: 4, ry: 10, s: 1, o: 1 }], [T.end + .4, { y: 470, rx: 0, ry: 0, s: .6, o: 0 }]];
    F.push(t => { const g = kfo(t, PK); PH.style.display = g.o > .01 ? '' : 'none'; PH.style.top = (g.y + Math.sin(t * 1.2) * 10) + 'px'; PH.style.opacity = g.o; PH.style.transform = `perspective(1600px) rotateX(${g.rx}deg) rotateY(${g.ry}deg) scale(${g.s})`; PH.style.filter = t > T.end - .2 ? `blur(${prog(t, T.end - .2, .6) * 20}px) brightness(${1 + prog(t, T.end - .2, .6) * 2})` : g.o < .9 ? 'blur(3px)' : 'none';
      // selection jumps on each club, list scrolls a little
      let si = 0; T.clubs.forEach((c, i) => { if (t >= c) si = i; }); const sy = kfo(t, T.clubs.map((c, i) => [c, { y: i * 140 - 6 }])).y; SEL.style.top = sy + 'px'; SEL.style.opacity = prog(t, T.clubs[0] - .1, .2) * (1 - prog(t, T.slide, .3));
      LIST.style.transform = `translateY(${-kfo(t, [[T.clubs[0], { y: 0 }], [T.clubs[2], { y: 60 }], [T.ajoute, { y: 60 }]]).y}px)`;
      ROWS.forEach((r, i) => { const k = prog(t, T.choisis + .2 + i * .08, .4, oq); r.style.opacity = k * (1 - prog(t, T.slide, .3)); r.style.transform = `translateY(${(1 - k) * 60}px)`; r.style.background = i === si && t > T.clubs[0] ? 'rgba(123,97,255,.16)' : 'rgba(255,255,255,.05)'; });
      HEAD.textContent = t < T.slide ? 'Ta sélection' : 'Panier'; const n = T.adds.filter(a => t > a).length + (t > T.offert + .2 ? 1 : 0); CART.textContent = n > 3 ? '3 + 1' : n; CART.style.background = n > 3 ? TEAL : VIO; CART.style.color = n > 3 ? '#08142a' : '#fff'; const lh = Math.max(-9, ...T.adds.filter(a => t > a)); CART.style.transform = `scale(${1 + Math.max(0, 1 - (t - lh) / .3) * .4})`;
      const tv = prog(t, T.slide + .3, .4); TOTV.style.opacity = tv; TOTV.style.display = tv > 0 ? '' : 'none';
      TR.forEach((r, i) => { const k = prog(t, T.slide + .5 + i * .12, .4, oq); r.style.opacity = k; r.style.transform = `translateX(${(1 - k) * 80}px)`; });
      const ck = prog(t, T.slide + .4, 1.4, oq); TOTN.textContent = lerp(0, 59.97, ck).toFixed(2).replace('.', ',') + ' €'; TOTN.style.textShadow = ck >= 1 ? '0 0 30px rgba(92,225,230,.7)' : 'none'; });

    // ---- one-word captions
    const WORD = el(R, 'r-word', { top: '250px', fontSize: '120px' });
    F.push(t => { let w = '', a = -9; [[T.choisis, 'Choisis.'], [T.ajoute, 'Ajoute.'], [T.quat, 'Le 4ème ?'], [T.offert, 'Offert.'], [T.slide + .2, 'Ton Noël.']].forEach(([tt, x]) => { if (t >= tt) { w = x; a = tt; } }); if (t > T.end - .3) w = '';
      WORD.textContent = w; const k = prog(t, a, .35, oq); WORD.style.display = w ? '' : 'none'; WORD.style.opacity = k; WORD.style.transform = `translateY(${(1 - k) * 30}px) scale(${lerp(.9, 1, k)})`; WORD.style.filter = k < 1 ? `blur(${(1 - k) * 12}px)` : 'none'; WORD.style.color = w === 'Offert.' ? TEAL : '#fff'; });
    // ---- "+ 19,99 €" pills beside the phone
    const PILLS = T.adds.map((a, i) => el(R, 'r-pill', { fontSize: '44px', zIndex: 30 }, '+ 19,99 €'));
    F.push(t => PILLS.forEach((p, i) => { const a = T.adds[i], k = prog(t, a, .4, bk), o = prog(t, T.quat, .3); p.style.display = k > 0 && o < 1 ? '' : 'none'; const side = i % 2 ? 1 : -1; p.style.left = (i === 1 ? 770 : 20) + 'px'; p.style.top = (720 + i * 260) + 'px'; p.style.transform = `scale(${clamp(k)}) translateY(${Math.sin(t * 1.5 + i) * 8}px)`; p.style.opacity = 1 - o; }));
    // ---- the light trace drawing the gift card, which fills and glows
    const CS = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); CS.setAttribute('viewBox', '0 0 1080 1920'); CS.setAttribute('class', 'r-abs'); Object.assign(CS.style, { left: '0', top: '0', width: '1080px', height: '1920px', zIndex: 40 }); R.appendChild(CS);
    CS.innerHTML = `<rect x="190" y="760" width="700" height="440" rx="44" fill="none" stroke="#fff" stroke-width="5" pathLength="1000" stroke-dasharray="1000" style="filter:drop-shadow(0 0 12px #fff)"/>`; const CR = CS.firstChild;
    const CDOT = el(R, 'r-abs', { width: '26px', height: '26px', margin: '-13px', borderRadius: '50%', background: '#fff', boxShadow: '0 0 30px 10px rgba(255,255,255,.8)', zIndex: 41 });
    const CARD = el(R, 'r-abs', { left: '190px', top: '760px', width: '700px', height: '440px', borderRadius: '44px', zIndex: 39, overflow: 'hidden', background: `linear-gradient(135deg, #8f7bff, ${VIO} 45%, #3a2bd6)`, boxShadow: '0 40px 100px rgba(60,40,200,.6), inset 0 2px 0 rgba(255,255,255,.4)' },
      `<img src="${IMG('logo-light.svg')}" style="position:absolute;left:40px;top:36px;width:200px;filter:brightness(0) invert(1)"><div style="position:absolute;left:40px;bottom:110px;font-size:34px;font-weight:600;opacity:.85">4ème maillot</div><div style="position:absolute;left:40px;bottom:40px;font-size:66px;font-weight:900;letter-spacing:-.02em">OFFERT</div><div style="position:absolute;right:40px;top:40px;width:90px;height:70px;border-radius:14px;background:linear-gradient(135deg,#ffe38a,#d9a93a)"></div>`);
    const CSH = el(CARD, 'r-abs', { top: '-20%', bottom: '-20%', width: '30%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.6), transparent)', filter: 'blur(6px)' });
    const RING = el(R, 'r-abs', { borderRadius: '50%', border: '3px solid rgba(255,255,255,.8)', zIndex: 38 });
    const SPK = Array.from({ length: 14 }, () => el(R, 'r-abs', { width: '10px', height: '10px', margin: '-5px', borderRadius: '50%', background: '#fff', zIndex: 42 }));
    F.push(t => { const dk = prog(t, T.quat + .3, 1.0, io), fk = prog(t, T.offert, .5, oq), sl = prog(t, T.slide, .6, io);
      const vis = t > T.quat + .3 && sl < 1; CS.style.display = vis && fk < 1 ? '' : 'none'; CR.setAttribute('stroke-dashoffset', 1000 - dk * 1000); CS.style.opacity = 1 - fk;
      const per = 2 * (700 + 440), d = dk * per; let px, py; if (d < 700) { px = 190 + d; py = 760; } else if (d < 1140) { px = 890; py = 760 + d - 700; } else if (d < 1840) { px = 890 - (d - 1140); py = 1200; } else { px = 190; py = 1200 - (d - 1840); }
      CDOT.style.display = vis && dk > 0 && fk < .5 ? '' : 'none'; CDOT.style.left = px + 'px'; CDOT.style.top = py + 'px';
      CARD.style.display = fk > 0 && sl < 1 ? '' : 'none'; CARD.style.opacity = fk * (1 - sl); CARD.style.transform = `perspective(1400px) rotateX(${lerp(20, 0, fk) + Math.sin(t * .9) * 3}deg) rotateY(${Math.sin(t * .7) * 6}deg) translateY(${sl * 300}px) scale(${lerp(.92, 1, fk) * (1 - sl * .5)})`; CSH.style.left = lerp(-40, 130, prog(t, T.offert + .3, .9, io)) + '%';
      const rk = clamp((t - T.offert - .1) / 1.0); RING.style.display = rk > 0 && rk < 1 ? '' : 'none'; const r = 300 + rk * 300; Object.assign(RING.style, { left: (540 - r) + 'px', top: (980 - r) + 'px', width: r * 2 + 'px', height: r * 2 + 'px', opacity: 1 - rk });
      SPK.forEach((p, i) => { const k = clamp((t - T.offert - .2 - (i % 3) * .1) / 1.0), a = i / 14 * Math.PI * 2, rr = 380 + k * 160; p.style.display = k > 0 && k < 1 ? '' : 'none'; p.style.left = 540 + Math.cos(a) * rr + 'px'; p.style.top = 980 + Math.sin(a) * rr * .7 + 'px'; p.style.opacity = Math.sin(k * Math.PI); }); });
    // ---- price pill (unit price) during the total
    const UNIT = el(R, 'r-pill', { left: '50%', top: '1620px', fontSize: '48px', zIndex: 30 }, '19,99 € <span style="font-weight:600;font-size:.7em;opacity:.8">le maillot</span>');
    F.push(t => { const k = prog(t, T.price, .45, bk), o = prog(t, T.end - .3, .3); UNIT.style.display = k > 0 && o < 1 ? '' : 'none'; UNIT.style.transform = `translateX(-50%) scale(${clamp(k)})`; UNIT.style.opacity = 1 - o; });
    return t => F.forEach(f => f(t));
  };
})();
