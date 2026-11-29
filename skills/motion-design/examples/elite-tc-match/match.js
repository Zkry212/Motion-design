// Élite Maillot — Trois Coups style, "le soir du match". Light grey stage, white & black widget slabs, one camera
// travelling from widget to widget (no cut), short narrated captions with one accent word in blue.
// Clock (hands run to 20:45) "Samedi, 20 h 45." → match widget "PSG – OM · dans 15 min" "Le match commence." →
// group chat "Ce soir, tout le monde en maillot." / "J'en ai même pas…" "Et lui… pas de maillot." → the iPhone:
// search, types "elite maillot" "Il tape Élite Maillot." → the site opens (26/27 grid) "Le site s'ouvre." → PSG page,
// size M, add "Il choisit." → cart sheet, 4 jerseys, the 4th turns OFFERT, total 79,96 → 59,97 "3 achetés, le 4ème
// offert." → payment sheet, Face ID → check "Il paie. C'est fait." → pull back, shipping notification slab drops
// "Livré avant le prochain match." → the phone's dark slab fills the screen → logo, url, "Lien en bio."
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back, inC = k => k * k * k;
  const ACC = '#5a5ce6', INK = '#1b1c21', TEAL = '#5ce1e6', NAVY = '#0b1630';
  const CSS = `
  .tm { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; color:${INK}; background: radial-gradient(85% 60% at 50% 40%, #f7f7f9 0%, #e7e8ec 55%, #d6d8de 100%); }
  .tm .m-abs { position:absolute; box-sizing:border-box; }
  .tm .m-world { position:absolute; left:0; top:0; transform-origin: 0 0; }
  .tm .m-sl { position:absolute; border-radius:64px; overflow:hidden; }
  .tm .m-w { background: linear-gradient(170deg, #ffffff, #f1f2f5); box-shadow: 0 14px 0 #c8cad1, 0 34px 60px rgba(30,32,45,.22); }
  .tm .m-b { background: linear-gradient(170deg, #1d1e23, #0e0f12); box-shadow: 0 14px 0 #000, 0 34px 60px rgba(10,12,20,.35); color:#fff; }
  .tm .m-phone { position:absolute; width:600px; height:1240px; border-radius:96px; background:#0d0d10; box-shadow: 0 0 0 10px #dcdde2, 0 0 0 12px #b9bbc2, 0 40px 80px rgba(20,22,35,.3); }
  .tm .m-scr { position:absolute; inset:18px; border-radius:80px; overflow:hidden; background:#fff; }
  .tm .m-lay { position:absolute; inset:0; }
  .tm .m-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 700; letter-spacing: -.035em; line-height: 1.08; white-space: nowrap; z-index: 60; }
  .tm .m-cap .w { display:inline-block; margin: 0 .11em; }
  .tm .key { position:absolute; height:74px; border-radius:12px; background:#fff; box-shadow: 0 2px 0 #9ea1a8; display:grid; place-items:center; font-size:32px; color:#111; }
  .tm .card { position:absolute; width:248px; height:330px; border-radius:26px; background:#f3f4f7; overflow:hidden; }
  .tm .card .im { position:absolute; left:14px; right:14px; top:14px; height:220px; background: center/contain no-repeat; }
  .tm .card b { position:absolute; left:18px; top:242px; font-size:21px; white-space:nowrap; } .tm .card i { position:absolute; left:18px; top:276px; font-style:normal; font-size:24px; font-weight:800; color:${NAVY}; }
  .tm .row { position:absolute; left:28px; right:28px; height:118px; display:flex; align-items:center; gap:18px; border-bottom: 2px solid #eef0f3; }
  .tm .row .th { width:96px; height:96px; border-radius:18px; background:#f3f4f7 center/80% no-repeat; flex:none; }
  .tm .row b { font-size:24px; display:block; white-space:nowrap; } .tm .row small { font-size:19px; color:#8a8f99; }
  .tm .row .pr { margin-left:auto; font-size:25px; font-weight:800; white-space:nowrap; position:relative; }
  `;
  SCENES.tcmatch = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'tm', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const eur = v => v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
    const F = [];
    const W = el(R, 'm-world', { zIndex: 5 });
    const slab = (x, y, w, hh, dark, css = {}, html = '') => el(W, 'm-sl ' + (dark ? 'm-b' : 'm-w'), Object.assign({ left: x + 'px', top: y + 'px', width: w + 'px', height: hh + 'px' }, css), html);

    // ---- decorative slabs (texture around the stage, like the reference)
    [[-130, 300, 340, 340, 0], [-130, 690, 340, 340, 1], [-130, 1080, 340, 420, 0], [-130, 1550, 340, 340, 1], [300, 1550, 340, 340, 0], [690, 1550, 340, 340, 1], [300, -110, 340, 340, 1], [690, -110, 340, 340, 0], [1120, -110, 600, 340, 0], [1770, 300, 340, 520, 1], [1770, 870, 340, 340, 0], [1770, 1260, 340, 600, 1], [1120, 1870, 600, 300, 1], [-130, -110, 340, 340, 0]]
      .forEach(([x, y, w, hh, d]) => slab(x, y, w, hh, d));

    // ---- clock widget
    const CLK = slab(300, 300, 340, 340, 0);
    CLK.innerHTML = `<svg viewBox="-170 -170 340 340" width="340" height="340">${Array.from({ length: 60 }, (_, i) => { const a = i / 60 * Math.PI * 2, r0 = i % 5 ? 136 : 128; return `<line x1="${Math.sin(a) * r0}" y1="${-Math.cos(a) * r0}" x2="${Math.sin(a) * 142}" y2="${-Math.cos(a) * 142}" stroke="#222" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }).join('')}
      ${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) / 12 * Math.PI * 2; return `<text x="${Math.sin(a) * 106}" y="${-Math.cos(a) * 106 + 12}" text-anchor="middle" font-size="34" font-family="Inter" fill="#111">${i + 1}</text>`; }).join('')}
      <line id="hh" x1="0" y1="10" x2="0" y2="-66" stroke="#111" stroke-width="9" stroke-linecap="round"/><line id="mh" x1="0" y1="14" x2="0" y2="-112" stroke="#111" stroke-width="6" stroke-linecap="round"/>
      <line id="sh" x1="0" y1="22" x2="0" y2="-128" stroke="#f39a1e" stroke-width="2.5"/><circle r="7" fill="#f39a1e"/></svg>`;
    const HH = CLK.querySelector('#hh'), MH = CLK.querySelector('#mh'), SH = CLK.querySelector('#sh');
    F.push(t => { const k = prog(t, .2, 1.6, oq), m = lerp(20 * 60 + 30, 20 * 60 + 45, k); HH.setAttribute('transform', `rotate(${(m / 60 % 12) * 30})`); MH.setAttribute('transform', `rotate(${(m % 60) * 6})`); SH.setAttribute('transform', `rotate(${t * 36})`); });
    // calendar widget
    slab(690, 300, 340, 340, 1, {}, `<div style="position:absolute;left:38px;top:40px;font-size:28px;font-weight:700;color:#ff4d3d;letter-spacing:.04em">SAMEDI</div><div style="position:absolute;left:34px;top:70px;font-size:150px;font-weight:300;letter-spacing:-.04em">14</div><div style="position:absolute;left:38px;top:270px;font-size:24px;color:#9a9ca4">novembre</div>`);
    // match widget
    const MATCH = slab(300, 690, 730, 340, 1, { background: 'linear-gradient(150deg, #10204d, #0a0f22 70%)' },
      `<div style="position:absolute;left:44px;top:36px;font-size:24px;font-weight:600;color:#9fb0d8;letter-spacing:.04em">LIGUE 1 · CE SOIR</div>
       <div style="position:absolute;left:44px;top:96px;display:flex;align-items:center;gap:22px"><div style="width:86px;height:86px;border-radius:50%;background:linear-gradient(90deg,#1b3a8f 0 38%,#d8232a 38% 62%,#1b3a8f 62%);box-shadow:0 0 0 4px #fff"></div><b style="font-size:58px">PSG</b></div>
       <div style="position:absolute;right:44px;top:96px;display:flex;align-items:center;gap:22px"><b style="font-size:58px">OM</b><div style="width:86px;height:86px;border-radius:50%;background:linear-gradient(#fff 0 50%,#2faee6 50%);box-shadow:0 0 0 4px #fff"></div></div>
       <div style="position:absolute;left:0;right:0;top:112px;text-align:center;font-size:52px;font-weight:300;color:#cfd8f0">21:00</div>
       <div style="position:absolute;left:44px;top:236px;font-size:24px;color:#9fb0d8">Parc des Princes</div>`);
    const CD = el(MATCH, 'm-abs', { right: '44px', top: '222px', padding: '12px 26px', borderRadius: '30px', background: '#fff', color: INK, fontSize: '28px', fontWeight: 800, whiteSpace: 'nowrap' });
    F.push(t => { const left = Math.max(1, Math.round(lerp(16, 15, prog(t, T.match + .4, .6)))); CD.textContent = `dans ${left} min`; });
    // group chat widget
    const CHAT = slab(300, 1080, 730, 420, 1, {}, `<div style="position:absolute;left:40px;top:34px;display:flex;align-items:center;gap:14px"><div style="display:flex">${['#ffb02e', '#5a5ce6', '#2fbf71'].map((c, i) => `<div style="width:48px;height:48px;border-radius:50%;background:${c};margin-left:${i ? -14 : 0}px;box-shadow:0 0 0 3px #15161a"></div>`).join('')}</div><b style="font-size:28px">Les gars</b><span style="font-size:22px;color:#8d9099;margin-left:auto">20:45</span></div>`);
    const BUB = (txt, me) => el(CHAT, 'm-abs', Object.assign({ top: '0', maxWidth: '520px', padding: '18px 26px', borderRadius: '30px', fontSize: '28px', fontWeight: 500, whiteSpace: 'nowrap' }, me ? { right: '36px', background: ACC, color: '#fff' } : { left: '36px', background: '#2b2c33', color: '#fff' }), txt);
    const B1 = BUB('Ce soir, tout le monde en maillot.', 0), B2 = BUB('<span style="letter-spacing:6px">•••</span>', 1), B3 = BUB('J’en ai même pas…', 1);
    F.push(t => { [[B1, T.chat + .1, 120, 99], [B2, T.chat + .7, 230, T.chat + 1.2], [B3, T.chat + 1.2, 230, 99]].forEach(([b, t0, y, t1]) => { const k = prog(t, t0, .4, bk), on = k > 0 && t < t1; b.style.display = on ? '' : 'none'; b.style.top = y + 'px'; b.style.transform = `scale(${clamp(k, 0, 1.1)})`; b.style.transformOrigin = b === B1 ? '0 100%' : '100% 100%'; }); });

    // ---- the iPhone
    const PH = el(W, 'm-phone', { left: '1120px', top: '300px' }), SCR = el(PH, 'm-scr');
    const LS = el(SCR, 'm-lay'), LW = el(SCR, 'm-lay'), LP = el(SCR, 'm-lay');
    el(SCR, 'm-abs', { left: '50%', top: '22px', width: '170px', height: '48px', marginLeft: '-85px', borderRadius: '24px', background: '#000', zIndex: 20 });
    const STAT = el(SCR, 'm-abs', { left: '64px', top: '30px', fontSize: '26px', fontWeight: 700, zIndex: 21 }, '20:46');
    // search layer
    el(LS, 'm-abs', { left: '40px', top: '120px', fontSize: '50px', fontWeight: 800 }, 'Rechercher');
    const FIELD = el(LS, 'm-abs', { left: '36px', right: '36px', top: '200px', height: '72px', borderRadius: '20px', background: '#eef0f3', fontSize: '30px', lineHeight: '72px', paddingLeft: '62px', color: '#111', whiteSpace: 'nowrap', overflow: 'hidden' });
    el(LS, 'm-abs', { left: '58px', top: '222px', width: '26px', height: '26px', borderRadius: '50%', border: '3px solid #8a8f99' });
    const SUG = el(LS, 'm-abs', { left: '36px', right: '36px', top: '300px', height: '130px', borderRadius: '24px', background: '#f3f4f7', display: 'flex', alignItems: 'center', gap: '20px', padding: '0 22px' },
      `<div style="width:92px;height:92px;border-radius:20px;background:${NAVY};display:grid;place-items:center"><img src="${IMG('logo-light.svg')}" style="width:76px"></div><div><b style="font-size:30px;display:block">Élite Maillot</b><span style="font-size:22px;color:#8a8f99">elite-maillot.fr</span><div style="font-size:21px;color:#2fbf71;font-weight:600">Saison 26/27 · 19,99 €</div></div>`);
    const KB = el(LS, 'm-abs', { left: '0', right: '0', bottom: '0', height: '440px', background: '#d3d6dc', paddingTop: '20px' });
    ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'].forEach((r, ri) => [...r].forEach((c, ci) => el(KB, 'key', { left: (12 + ri * 26 + (ri === 2 ? 60 : 0) + ci * 56) + 'px', top: (20 + ri * 92) + 'px', width: '48px' }, c)));
    el(KB, 'key', { left: '12px', top: '296px', width: '110px', fontSize: '24px', background: '#adb1ba' }, '123'); el(KB, 'key', { left: '134px', top: '296px', width: '300px', fontSize: '24px' }, 'espace'); el(KB, 'key', { left: '446px', top: '296px', width: '106px', fontSize: '22px', background: '#1a7cff', color: '#fff' }, 'OK');
    const TAP = el(SCR, 'm-abs', { width: '90px', height: '90px', borderRadius: '50%', background: 'rgba(120,124,135,.35)', zIndex: 30 });
    // site layer
    el(LW, 'm-abs', { left: '0', right: '0', top: '0', height: '210px', background: NAVY });
    el(LW, 'm-abs', { left: '40px', top: '96px', width: '210px' }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block">`);
    el(LW, 'm-abs', { right: '40px', top: '118px', width: '56px', height: '56px', borderRadius: '16px', border: '3px solid #fff' });
    const CNT = el(LW, 'm-abs', { right: '26px', top: '100px', width: '40px', height: '40px', borderRadius: '50%', background: TEAL, color: NAVY, fontSize: '22px', fontWeight: 800, display: 'grid', placeItems: 'center' }, '0');
    el(LW, 'm-abs', { left: '28px', right: '28px', top: '236px', height: '150px', borderRadius: '28px', background: `linear-gradient(120deg, ${TEAL}, #8fb6ff)`, padding: '26px 30px', color: NAVY },
      `<div style="font-size:24px;font-weight:700;opacity:.75">SAISON 26/27</div><div style="font-size:44px;font-weight:800;letter-spacing:-.02em">3 achetés = 1 offert</div>`);
    const GRID = [['psg.png', 'Paris SG'], ['real.png', 'Real Madrid'], ['barca.png', 'FC Barcelone'], ['om.png', 'Marseille']].map(([im, n], i) => { const c = el(LW, 'card', { left: (28 + (i % 2) * 268) + 'px', top: (410 + Math.floor(i / 2) * 350) + 'px' }); el(c, 'im', { backgroundImage: `url(${IMG(im)})` }); el(c, 'b', {}, n); h('i', '', c, '19,99 €'); return c; });
    // product layer
    el(LP, 'm-abs', { left: '0', right: '0', top: '0', height: '640px', background: '#f1f2f6' });
    el(LP, 'm-abs', { left: '60px', right: '60px', top: '110px', height: '500px', background: `center/contain no-repeat url(${IMG('psg.png')})` });
    el(LP, 'm-abs', { left: '40px', top: '670px', fontSize: '36px', fontWeight: 800 }, 'Maillot Paris SG');
    el(LP, 'm-abs', { left: '40px', top: '718px', fontSize: '24px', color: '#8a8f99' }, 'Domicile 26/27');
    el(LP, 'm-abs', { left: '40px', top: '760px', fontSize: '44px', fontWeight: 800, color: NAVY }, '19,99 €');
    const SZ = ['S', 'M', 'L', 'XL'].map((z, i) => el(LP, 'm-abs', { left: (40 + i * 124) + 'px', top: '850px', width: '108px', height: '76px', borderRadius: '18px', border: '3px solid #dfe2e8', display: 'grid', placeItems: 'center', fontSize: '28px', fontWeight: 700 }, z));
    const ADD = el(LP, 'm-abs', { left: '40px', right: '40px', top: '960px', height: '100px', borderRadius: '26px', background: '#111', color: '#fff', display: 'grid', placeItems: 'center', fontSize: '32px', fontWeight: 700 }, 'Ajouter au panier');
    // cart sheet
    const CART = el(SCR, 'm-abs', { left: '0', right: '0', bottom: '0', height: '900px', borderRadius: '44px 44px 0 0', background: '#fff', boxShadow: '0 -20px 60px rgba(0,0,0,.25)', zIndex: 10 });
    el(CART, 'm-abs', { left: '50%', top: '14px', width: '80px', height: '8px', marginLeft: '-40px', borderRadius: '4px', background: '#d5d8de' });
    el(CART, 'm-abs', { left: '32px', top: '44px', fontSize: '40px', fontWeight: 800 }, 'Panier (4)');
    const CR = [['psg.png', 'Paris SG'], ['real.png', 'Real Madrid'], ['barca.png', 'FC Barcelone'], ['om.png', 'Marseille']].map(([im, n], i) => { const r = el(CART, 'row', { top: (120 + i * 124) + 'px' }); el(r, 'th', { backgroundImage: `url(${IMG(im)})` }); el(r, '', {}, `<b>${n}</b><small>Domicile 26/27 · M</small>`); const p = el(r, 'pr', {}, '19,99 €'); return { r, p }; });
    const OFF = el(CR[3].r, 'm-abs', { right: '0', top: '34px', padding: '8px 18px', borderRadius: '22px', background: TEAL, color: NAVY, fontSize: '24px', fontWeight: 800 }, 'OFFERT');
    const STRK = el(CR[3].p, 'm-abs', { left: '-4px', right: '-4px', top: '50%', height: '3px', background: '#e5484d', transformOrigin: '0 50%' });
    el(CART, 'm-abs', { left: '32px', top: '640px', fontSize: '30px', color: '#8a8f99' }, 'Total');
    const TOT = el(CART, 'm-abs', { right: '32px', top: '632px', fontSize: '40px', fontWeight: 800, fontVariantNumeric: 'tabular-nums' });
    const PAYB = el(CART, 'm-abs', { left: '32px', right: '32px', top: '720px', height: '104px', borderRadius: '28px', background: '#111', color: '#fff', display: 'grid', placeItems: 'center', fontSize: '32px', fontWeight: 700 });
    // payment sheet
    const PAY = el(SCR, 'm-abs', { left: '14px', right: '14px', bottom: '14px', height: '620px', borderRadius: '56px', background: '#fff', boxShadow: '0 -10px 50px rgba(0,0,0,.3)', zIndex: 12 },
      `<div style="position:absolute;left:40px;top:40px;display:flex;align-items:center;gap:16px"><div style="width:56px;height:56px;border-radius:14px;background:${NAVY};display:grid;place-items:center"><img src="${IMG('logo-light.svg')}" style="width:46px"></div><b style="font-size:30px">Élite Maillot</b></div>
       <div style="position:absolute;left:40px;right:40px;top:130px;height:96px;border-radius:20px;background:#f3f4f7;display:flex;align-items:center;gap:18px;padding:0 22px"><div style="width:72px;height:48px;border-radius:8px;background:linear-gradient(135deg,#2b2d36,#555867)"></div><div><b style="font-size:24px;display:block">Carte bancaire</b><span style="font-size:20px;color:#8a8f99">•••• 4821</span></div></div>
       <div style="position:absolute;left:40px;top:262px;font-size:22px;color:#8a8f99">TOTAL</div><div style="position:absolute;left:40px;top:292px;font-size:44px;font-weight:800">59,97 €</div>`);
    const FID = el(PAY, 'm-abs', { left: '50%', top: '390px', width: '150px', height: '150px', marginLeft: '-75px' });
    FID.innerHTML = `<svg viewBox="0 0 100 100" width="150" height="150" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"><g id="fb"><path d="M8 28V16a8 8 0 0 1 8-8h12M72 8h12a8 8 0 0 1 8 8v12M92 72v12a8 8 0 0 1-8 8H72M28 92H16a8 8 0 0 1-8-8V72"/><path d="M34 36v6M66 36v6M50 38v16h-5M38 66c7 6 17 6 24 0"/></g><g id="fc" opacity="0"><circle cx="50" cy="50" r="40"/><path d="M32 51l12 12 24-26" id="fk"/></g></svg>`;
    const FB = FID.querySelector('#fb'), FC = FID.querySelector('#fc'), FK = FID.querySelector('#fk'); FK.style.strokeDasharray = 70;
    const FTX = el(PAY, 'm-abs', { left: '0', right: '0', top: '548px', textAlign: 'center', fontSize: '24px', color: '#8a8f99' });
    // shipping notification slab
    const DLV = slab(1120, 1580, 600, 220, 0, {}, `<div style="position:absolute;left:34px;top:40px;width:96px;height:96px;border-radius:24px;background:${NAVY};display:grid;place-items:center"><img src="${IMG('logo-light.svg')}" style="width:80px"></div><div style="position:absolute;left:156px;top:42px"><b style="font-size:30px;display:block">Commande expédiée</b><span style="font-size:24px;color:#8a8f99">Livraison sous 48 h</span></div><div style="position:absolute;left:156px;top:140px;width:390px;height:12px;border-radius:6px;background:#eceef2"><div class="pb" style="height:100%;width:0;border-radius:6px;background:${ACC}"></div></div>`);
    const PB = DLV.querySelector('.pb');

    // phone screen states
    const TXT = 'elite maillot';
    F.push(t => {
      const n = Math.round(clamp((t - T.tape - .15) / 1.1) * TXT.length); FIELD.innerHTML = TXT.slice(0, n) + (t > T.tape && t < T.site ? '<span style="display:inline-block;width:3px;height:36px;background:#1a7cff;vertical-align:middle;margin-left:2px"></span>' : '');
      const sg = prog(t, T.tape + .7, .4, oq); SUG.style.opacity = sg; SUG.style.transform = `translateY(${(1 - sg) * 20}px)`;
      const ws = prog(t, T.site - .15, .5, io), wp = prog(t, T.choisit - .15, .5, io);
      LS.style.transform = `translateX(${-ws * 30}%)`; LS.style.display = ws < 1 ? '' : 'none'; LS.style.filter = `brightness(${1 - ws * .3})`;
      LW.style.transform = `translateX(${(1 - ws) * 100 - wp * 30}%)`; LW.style.display = ws > 0 && wp < 1 ? '' : 'none';
      LP.style.transform = `translateX(${(1 - wp) * 100}%)`; LP.style.display = wp > 0 ? '' : 'none';
      GRID.forEach((c, i) => { const k = prog(t, T.site + .15 + i * .08, .45, oq); c.style.opacity = k; c.style.transform = `translateY(${(1 - k) * 40}px)`; });
      GRID[0].style.boxShadow = t > T.choisit - .45 && t < T.choisit ? `0 0 0 4px ${ACC}` : '';
      const mSel = t > T.choisit + .6; SZ.forEach((z, i) => { const on = mSel && i === 1; z.style.background = on ? '#111' : ''; z.style.color = on ? '#fff' : ''; z.style.borderColor = on ? '#111' : '#dfe2e8'; });
      ADD.style.transform = `scale(${1 - .05 * Math.sin(Math.PI * prog(t, T.choisit + 1.1, .25))})`;
      // taps
      const taps = [[T.site - .35, 300, 365], [T.choisit - .4, 150, 560], [T.choisit + .5, 220, 888], [T.choisit + 1.05, 282, 1010], [T.paie - .35, 282, 1076]];
      let tp = null; for (const [t0, x, y] of taps) if (t > t0 && t < t0 + .35) tp = [prog(t, t0, .35), x, y];
      TAP.style.display = tp ? '' : 'none'; if (tp) { TAP.style.left = (tp[1] - 45) + 'px'; TAP.style.top = (tp[2] - 45) + 'px'; TAP.style.transform = `scale(${.5 + tp[0] * .8})`; TAP.style.opacity = 1 - tp[0]; }
      // cart
      const ck = prog(t, T.offert - .3, .55, oq), co = prog(t, T.paie - .1, .4, io);
      CART.style.display = ck > 0 ? '' : 'none'; CART.style.transform = `translateY(${(1 - ck) * 100 + co * 4}%)`; CART.style.filter = co > 0 ? `brightness(${1 - co * .35})` : 'none';
      CR.forEach((c, i) => { const k = prog(t, T.offert - .1 + i * .12, .4, oq); c.r.style.opacity = k; c.r.style.transform = `translateX(${(1 - k) * 40}px)`; });
      CNT.textContent = String(Math.min(4, Math.max(0, Math.floor((t - T.choisit - 1.15) / .12) + 1)));
      const of = prog(t, T.offert + .9, .35, bk); OFF.style.display = of > 0 ? '' : 'none'; OFF.style.transform = `scale(${clamp(of, 0, 1.2)})`; STRK.style.transform = `scaleX(${prog(t, T.offert + .7, .25, oq)})`;
      CR[3].p.style.opacity = of > 0 ? 0 : 1;
      const tv = lerp(79.96, 59.97, prog(t, T.offert + .9, .6, io)); TOT.textContent = eur(tv); PAYB.textContent = 'Payer ' + eur(tv);
      // pay
      const pk = prog(t, T.paie - .1, .5, oq), po = prog(t, T.prochain + .2, .4, io);
      PAY.style.display = pk > 0 && po < 1 ? '' : 'none'; PAY.style.transform = `translateY(${(1 - pk) * 110 + po * 110}%)`;
      const sc = prog(t, T.paie + .3, .5, io), ok = prog(t, T.paie + .85, .4, oq);
      FB.style.opacity = 1 - ok; FB.setAttribute('transform', `translate(50 50) scale(${1 - .08 * Math.sin(sc * Math.PI)}) translate(-50 -50)`);
      FC.style.opacity = ok; FK.style.strokeDashoffset = 70 * (1 - prog(t, T.paie + .95, .35, oq)); FTX.textContent = ok > .5 ? 'Terminé' : 'Face ID';
      // after pay: back to the site, cart closed
      if (t > T.prochain) { CART.style.display = 'none'; LP.style.display = 'none'; LW.style.display = ''; LW.style.transform = 'none'; }
      const dk = prog(t, T.prochain + .5, .55, bk); DLV.style.opacity = clamp(dk * 2); DLV.style.transform = `translateY(${(1 - clamp(dk, 0, 1.2)) * -160}px) scale(${lerp(.9, 1, clamp(dk))})`; PB.style.width = (prog(t, T.prochain + .9, 1.2, io) * 100) + '%';
    });

    // ---- camera
    const C = (x, y, s) => ({ x, y, s });
    const CK = [[0, C(470, 470, 2.25)], [T.match - .6, C(560, 470, 1.85)], [T.match + .1, C(665, 860, 1.3)], [T.chat - .4, C(665, 900, 1.3)], [T.chat + .2, C(665, 1290, 1.3)],
      [T.tape - .6, C(665, 1290, 1.3)], [T.tape + .1, C(1420, 930, 1.17)], [T.prochain, C(1420, 930, 1.17)], [T.prochain + .9, C(1010, 1050, .62)], [T.end, C(1010, 1050, .62)], [T.end + .9, C(1420, 920, 2.4), inC]];
    F.push(t => { const c = kfo(t, CK), dx = Math.sin(t * .45) * 6, dy = Math.cos(t * .38) * 6;
      W.style.transform = `translate(${540 + dx}px, ${1135 + dy}px) perspective(2600px) rotateX(5deg) scale(${c.s}) translate(${-c.x}px, ${-c.y}px)`; });

    // ---- captions (dark, one accent word)
    const cap = (words, y, size, a, b, light) => {
      const c = el(R, 'm-cap', { top: y + 'px', fontSize: size + 'px', color: light ? '#fff' : INK });
      const W2 = words.map(w => { const ac = w.startsWith('^'), x = w.replace(/^\^/, ''); const sp = h('span', 'w', c, x); if (ac) sp.style.color = light ? TEAL : ACC; return sp; });
      const at = i => Array.isArray(a) ? a[Math.min(i, a.length - 1)] + (i >= a.length ? (i - a.length + 1) * .09 : 0) : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : ''; if (c.style.display) return;
        W2.forEach((sp, i) => { const k = prog(t, at(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 26 - out * 18}px)`; }); };
    };
    const CY = 150;
    const CAPS = [
      cap(['Samedi,', '^20 h 45.'], CY, 96, [T.clock, T.clock + .35], T.match - .1),
      cap(['Le', 'match', '^commence.'], CY, 96, T.match + .1, T.chat - .1),
      cap(['Et', 'lui…'], CY, 96, T.chat + .1, T.tape - .1), cap(['^pas', '^de', '^maillot.'], CY + 116, 96, T.chat + 1.1, T.tape - .1),
      cap(['Il', 'tape', '^Élite', '^Maillot.'], CY, 92, T.tape + .1, T.site),
      cap(['Le', 'site', '^s’ouvre.'], CY, 96, T.site + .1, T.choisit),
      cap(['Il', '^choisit.'], CY, 96, T.choisit + .1, T.offert - .2),
      cap(['^3', '^achetés,'], CY, 96, T.offert, T.paie - .1), cap(['le', '4ème', '^offert.'], CY + 116, 96, T.offert + .8, T.paie - .1),
      cap(['Il', 'paie.'], CY, 96, T.paie + .1, T.prochain), cap(['^C’est', '^fait.'], CY + 116, 96, T.paie + .9, T.prochain),
      cap(['Livré', 'avant', 'le'], CY, 92, T.prochain + .3, T.end), cap(['^prochain', '^match.'], CY + 112, 92, T.prochain + .6, T.end),
      cap(['Lien', 'en', '^bio.'], 1330, 92, T.bio, D + 5, true),
    ];

    const BAND = el(R, 'm-abs', { left: '0', right: '0', top: '0', height: '500px', background: 'linear-gradient(180deg, #f3f3f6 0%, rgba(243,243,246,.94) 52%, rgba(243,243,246,0))', zIndex: 50 });
    // ---- end: the phone's dark glass fills the screen → logo + url
    const FILL = el(R, 'm-abs', { left: '50%', top: '50%', width: '200px', height: '200px', marginLeft: '-100px', marginTop: '-100px', borderRadius: '50%', background: NAVY, zIndex: 40 });
    const LG = el(R, 'm-abs', { left: '170px', top: '620px', width: '740px', zIndex: 45 }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 30px rgba(92,225,230,.45))">`);
    const URL = el(R, 'm-abs', { left: '50%', top: '1110px', padding: '0 46px', height: '108px', lineHeight: '108px', borderRadius: '54px', background: '#fff', color: NAVY, fontSize: '54px', fontWeight: 800, whiteSpace: 'nowrap', zIndex: 45 }, 'elite-maillot.fr');
    F.push(t => {
      const f = prog(t, T.end + .55, .6, k => k * k); FILL.style.display = f > 0 ? '' : 'none'; FILL.style.transform = `scale(${f * 14})`; BAND.style.opacity = 1 - prog(t, T.end + .4, .4);
      const lk = prog(t, T.end + 1.1, .7, oq); LG.style.display = lk > 0 ? '' : 'none'; LG.style.opacity = lk; LG.style.transform = `translateY(${(1 - lk) * 40}px) scale(${lerp(.9, 1, lk)})`; LG.style.filter = lk < 1 ? `blur(${(1 - lk) * 14}px)` : 'none';
      const uk = prog(t, T.end + 1.5, .5, bk); URL.style.display = uk > 0 ? '' : 'none'; URL.style.transform = `translateX(-50%) scale(${clamp(uk, 0, 1.2)})`;
    });

    return t => { F.forEach(f => f(t)); CAPS.forEach(f => f(t)); };
  };
})();
