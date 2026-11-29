// Qonto — shot-for-shot on the "Revolut, made by Claude" reference, in Qonto's black / silver identity. One take:
//  light streak + starburst rays open on the Qonto logo → the rays fold to a point, a dark 3D phone rises, a payment
//  notification drops, "Encaisse." + glowing "+ 2 000,00 €" pill, balance rolls → the screen turns into an invoice,
//  "Facture." + amount pill rolling to 2 340,12 € → the phone turns away, a light dot draws the card in the air,
//  "Paie partout.", the black Qonto card fills, sheen + sparkle ring → the card slides into the phone: balance climbs
//  3 819 → 5 244,99 € while transactions slide in, "Pilote tout." → the phone dissolves into light, rays burst, logo,
//  "La banque pro qui connecte tous vos chiffres.", CTA.
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const LOGO = rel('assets/qonto-logo.svg');
  const oq = E.outQuint, io = E.inOut, bk = E.back;
  const CSS = `
  .qr { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; color:#fff; background: radial-gradient(70% 45% at 50% 45%, #22232b 0%, #0b0b0e 55%, #030304 100%); }
  .qr .r-abs { position:absolute; box-sizing:border-box; }
  .qr .r-word { position:absolute; left:0; right:0; text-align:center; font-weight: 700; letter-spacing: -.035em; white-space: nowrap; z-index: 60; text-shadow: 0 0 40px rgba(255,255,255,.35); }
  .qr .r-pill { position:absolute; padding: 18px 36px; border-radius: 60px; font-weight: 700; white-space: nowrap; color:#fff; background: rgba(14,14,16,.92); backdrop-filter: blur(14px); box-shadow: inset 0 0 0 2px rgba(255,255,255,.75), 0 0 40px rgba(255,255,255,.35); font-variant-numeric: tabular-nums; }
  .qr .r-phone { position:absolute; width: 520px; height: 1060px; border-radius: 76px; background: linear-gradient(160deg, #2e2e33, #0c0c0f); box-shadow: 0 0 0 3px #3b3b42, 0 60px 120px rgba(0,0,0,.75), 0 0 120px rgba(255,255,255,.08); }
  .qr .r-screen { position:absolute; inset: 16px; border-radius: 62px; overflow:hidden; background: linear-gradient(180deg, #141417, #0a0a0c); }
  .qr .r-row { position:absolute; left: 26px; right: 26px; height: 108px; border-radius: 24px; background: rgba(255,255,255,.05); display:flex; align-items:center; gap: 18px; padding: 0 20px; }
  .qr .r-row .ic { width: 62px; height: 62px; border-radius: 18px; background: rgba(255,255,255,.08); display:grid; place-items:center; font-size: 28px; flex:none; }
  .qr .r-row b { font-size: 26px; display:block; white-space: nowrap; } .qr .r-row small { font-size: 20px; color: rgba(255,255,255,.5); white-space: nowrap; }
  .qr .r-row .p { margin-left:auto; font-size: 26px; font-weight: 700; white-space: nowrap; }
  `;
  SCENES.qrev = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'qr', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const eur = v => v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
    const F = [];
    // dust + soft glow
    const DUST = Array.from({ length: 60 }, (_, i) => { const d = el(R, 'r-abs', { width: (2 + (i % 3) * 2) + 'px', height: (2 + (i % 3) * 2) + 'px', borderRadius: '50%', background: '#fff' }); d._x = (i * 157) % 1080; d._y = (i * 263) % 1920; d._v = 8 + (i % 5) * 6; return d; });
    const GLOW = el(R, 'r-abs', { left: '-200px', right: '-200px', top: '500px', height: '1000px', background: 'radial-gradient(closest-side, rgba(200,210,235,.16), transparent)', filter: 'blur(30px)' });
    F.push(t => { DUST.forEach((d, i) => { d.style.left = (d._x + Math.sin(t * .4 + i) * 12) + 'px'; d.style.top = (((d._y - t * d._v) % 1920) + 1920) % 1920 + 'px'; d.style.opacity = .2 + .5 * Math.abs(Math.sin(t * 1.3 + i)); }); GLOW.style.opacity = .7 + .3 * Math.sin(t * .8); });
    // streak + rays + logo (open & end)
    const STREAK = el(R, 'r-abs', { left: '-200px', width: '1500px', height: '4px', background: 'linear-gradient(90deg, transparent, #fff, transparent)', boxShadow: '0 0 20px #fff' });
    const RAYS = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); RAYS.setAttribute('viewBox', '-540 -540 1080 1080'); Object.assign(RAYS.style, { position: 'absolute', left: '0', top: '420px', width: '1080px', height: '1080px', zIndex: 10 }); R.appendChild(RAYS);
    RAYS.innerHTML = '<defs><linearGradient id="qg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".25" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#b9c0d6" stop-opacity="0"/></linearGradient></defs>' + Array.from({ length: 96 }, (_, i) => { const a = i / 96 * Math.PI * 2, r0 = 70 + (i * 37) % 60, r1 = 260 + (i * 53) % 260; return `<line x1="${Math.cos(a) * r0}" y1="${Math.sin(a) * r0}" x2="${Math.cos(a) * r1}" y2="${Math.sin(a) * r1}" stroke="url(#qg)" stroke-width="${1 + (i % 3)}" opacity="${.35 + (i % 4) * .15}"/>`; }).join('');
    const LOGO_E = el(R, 'r-abs', { left: '290px', top: '905px', width: '500px', zIndex: 12 }, `<img src="${LOGO}" style="width:100%;display:block;filter:brightness(0) invert(1) drop-shadow(0 0 24px rgba(255,255,255,.5))">`);
    const TAG = el(R, 'r-word', { top: '1150px', fontSize: '44px', fontWeight: 500, letterSpacing: '-.01em', lineHeight: '1.25', whiteSpace: 'normal', padding: '0 120px' });
    const CTA = el(R, 'r-abs', { left: '50%', top: '1440px', padding: '24px 46px', borderRadius: '18px', background: '#fff', color: '#1D1D1B', fontSize: '40px', fontWeight: 600, zIndex: 52, whiteSpace: 'nowrap' }, 'Ouvrir un compte');
    F.push(t => {
      const sk = prog(t, .05, .7, io); STREAK.style.display = sk > 0 && sk < 1 ? '' : 'none'; STREAK.style.top = '1180px'; STREAK.style.transform = `translateX(${lerp(-900, 900, sk)}px) rotate(-14deg)`; STREAK.style.opacity = Math.sin(sk * Math.PI);
      const open = prog(t, .3, .9, oq), col = prog(t, T.map - .45, .45, k => k * k), endR = prog(t, T.end, .9, oq);
      const rv = t < T.map ? open * (1 - col) : endR; RAYS.style.display = rv > .01 ? '' : 'none'; RAYS.style.opacity = rv; RAYS.style.transform = `scale(${t < T.map ? lerp(.3, 1.15, open) * (1 - col * .95) : lerp(.3, 1.15, endR)}) rotate(${t * 6}deg)`;
      const lk = t < T.map ? Math.min(prog(t, .45, .6, oq), 1 - col) : prog(t, T.end + .3, .7, oq); LOGO_E.style.display = lk > .01 ? '' : 'none'; LOGO_E.style.opacity = lk; LOGO_E.style.transform = `scale(${lerp(.85, 1, lk)})`; LOGO_E.style.filter = lk < 1 ? `blur(${(1 - lk) * 10}px)` : 'none';
      const tg = prog(t, T.tag, .6, oq); TAG.textContent = 'La banque pro qui connecte tous vos chiffres.'; TAG.style.display = tg > .01 ? '' : 'none'; TAG.style.opacity = tg; TAG.style.transform = `translateY(${(1 - tg) * 20}px)`;
      const uk = prog(t, T.tag + 1.1, .45, bk); CTA.style.display = uk > 0 ? '' : 'none'; CTA.style.transform = `translateX(-50%) scale(${uk})`; });

    // ---- dotted Europe map: the collapsing light point becomes Berlin, a payment flies along an arc to Paris
    const MW = 1400, MH = 1600, BER = [1035, 502], PAR = [566, 743], CTL = [860, 470];
    const MAP = el(R, 'r-abs', { left: '0', top: '0', width: MW + 'px', height: MH + 'px', zIndex: 15 });
    const CV = document.createElement('canvas'); CV.width = MW; CV.height = MH; MAP.appendChild(CV);
    { const g = CV.getContext('2d'), d = window.QEU; for (let i = 0; i < d.length; i += 2) { const x = d[i], y = d[i + 1], r = Math.hypot(x - 800, y - 620), a = Math.max(0, 1 - r / 640);
        g.fillStyle = `rgba(${200 + 40 * a | 0},${205 + 40 * a | 0},${225 + 30 * a | 0},${(.04 + .72 * a).toFixed(3)})`; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); } }
    const SVGNS = 'http://www.w3.org/2000/svg', ARC = document.createElementNS(SVGNS, 'svg'); ARC.setAttribute('viewBox', `0 0 ${MW} ${MH}`); Object.assign(ARC.style, { position: 'absolute', inset: '0', width: MW + 'px', height: MH + 'px', overflow: 'visible' }); MAP.appendChild(ARC);
    const AD = `M${BER} Q${CTL} ${PAR}`;
    ARC.innerHTML = `<path d="${AD}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="8" filter="blur(6px)" id="qa0"/><path d="${AD}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" id="qa1"/>`;
    const A0 = ARC.querySelector('#qa0'), A1 = ARC.querySelector('#qa1'), AL = A1.getTotalLength(); [A0, A1].forEach(a => { a.style.strokeDasharray = AL; });
    const city = (xy, name, sub) => { const c = el(MAP, 'r-abs', { left: xy[0] + 'px', top: xy[1] + 'px' });
      c.innerHTML = `<div class="dt" style="position:absolute;left:-11px;top:-11px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 0 18px #fff,0 0 50px rgba(255,255,255,.6)"></div><div class="rg" style="position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.7)"></div><div class="lb" style="position:absolute;left:-70px;top:-112px;white-space:nowrap;font-size:40px;font-weight:700">${name}<div style="font-size:28px;font-weight:500;opacity:.7">${sub}</div></div>`;
      return { c, dt: c.querySelector('.dt'), rg: c.querySelector('.rg'), lb: c.querySelector('.lb') }; };
    const CB = city(BER, 'Studio Lumen', 'Berlin'), CP = city(PAR, 'Vous', 'Paris'); CB.lb.style.left = '-230px';
    const MP = el(MAP, 'r-pill', { fontSize: '40px', padding: '14px 28px' }, '2 000,00 €');
    const qpt = k => [(1 - k) ** 2 * BER[0] + 2 * (1 - k) * k * CTL[0] + k * k * PAR[0], (1 - k) ** 2 * BER[1] + 2 * (1 - k) * k * CTL[1] + k * k * PAR[1]];
    F.push(t => { const M = T.map, P = T.phone;
      const vis = t > M - .25 && t < P + .2; MAP.style.display = vis ? '' : 'none'; if (!vis) return;
      const fin = prog(t, M - .25, .5, oq), fly = prog(t, M + .4, .9, io), out = prog(t, P - .42, .5, io);
      const f = qpt(fly * .7); const fx = lerp(BER[0], f[0], 1), fy = lerp(BER[1], f[1], 1);
      const sc = lerp(1.35, 1.0, fin) * lerp(1, 1.12, fly) * lerp(1, .55, out), tilt = lerp(38, 24, fin) + out * 46, rz = lerp(-8, -3, fin) + fly * 4;
      MAP.style.transformOrigin = `${fx}px ${fy}px`;
      MAP.style.transform = `translate(${540 - fx}px, ${(lerp(960, 900, fin) + out * 140) - fy}px) perspective(1700px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${sc})`;
      MAP.style.opacity = fin * (1 - out); MAP.style.filter = out > 0 ? `blur(${out * 8}px)` : 'none';
      CV.style.opacity = .35 + .65 * prog(t, M - .1, .7, oq);
      const bl = prog(t, M + .15, .4, oq); CB.lb.style.opacity = bl; CB.lb.style.transform = `translateY(${(1 - bl) * 14}px)`;
      [[CB, M - .05], [CP, M + 1.2]].forEach(([c, t0]) => { const k = prog(t, t0, .4, bk), r = ((t - t0) % 1.1) / 1.1; c.dt.style.transform = `scale(${clamp(k)})`; c.rg.style.opacity = t > t0 ? (1 - r) * .8 : 0; c.rg.style.transform = `scale(${.3 + r * 1.2})`; });
      const pl = prog(t, M + 1.2, .35, oq); CP.lb.style.opacity = pl; CP.lb.style.transform = `translateY(${(1 - pl) * 14}px)`;
      const dk = prog(t, M + .4, .9, io); [A0, A1].forEach(a => { a.style.strokeDashoffset = AL * (1 - dk); }); ARC.style.opacity = 1 - prog(t, M + 1.65, .3);
      const pk = prog(t, M + .3, .35, bk), pp = qpt(dk); MP.style.display = pk > 0 ? '' : 'none'; MP.style.left = (pp[0] + 26) + 'px'; MP.style.top = (pp[1] - 30) + 'px';
      MP.style.transform = `scale(${clamp(pk) * (1 + .15 * prog(t, M + 1.25, .25, bk) - .15 * prog(t, M + 1.5, .3))})`; });

    // ---- the phone
    const PH = el(R, 'r-phone', { left: '280px', top: '520px', zIndex: 20 }), SCR = el(PH, 'r-screen');
    el(SCR, 'r-abs', { left: '50%', top: '18px', width: '150px', height: '40px', marginLeft: '-75px', borderRadius: '20px', background: '#000', zIndex: 5 });
    el(SCR, 'r-abs', { left: '30px', top: '92px', width: '120px' }, `<img src="${LOGO}" style="width:100%;filter:brightness(0) invert(1);opacity:.75">`);
    const LBL = el(SCR, 'r-abs', { left: '30px', top: '150px', fontSize: '24px', color: 'rgba(255,255,255,.5)', fontWeight: 600 });
    const BIG = el(SCR, 'r-abs', { left: '30px', top: '186px', fontSize: '76px', fontWeight: 700, letterSpacing: '-.03em', fontVariantNumeric: 'tabular-nums' });
    // home screen widgets (Encaisse)
    const HOME = el(SCR, 'r-abs', { left: '0', right: '0', top: '300px', bottom: '0' });
    const ACT = ['Virement', 'Facturer', 'Carte', 'Plus'].map((x, i) => el(HOME, 'r-abs', { left: (30 + i * 112) + 'px', top: '0', width: '92px', textAlign: 'center', fontSize: '18px', color: 'rgba(255,255,255,.6)' }, `<div style="width:76px;height:76px;margin:0 auto 10px;border-radius:38px;background:rgba(255,255,255,.08);display:grid;place-items:center;font-size:30px">${['↗', '＋', '▭', '⋯'][i]}</div>${x}`));
    const HROWS = [['↓', 'Studio Lumen', 'Paiement reçu', '+2 000,00 €'], ['▭', 'Le Comptoir', 'Carte · 12:40', '−38,50 €'], ['↗', 'Loyer bureau', 'Virement', '−950,00 €']].map(([ic, n, sb, p], i) => el(HOME, 'r-row', { top: (150 + i * 124) + 'px' }, `<div class="ic">${ic}</div><div><b>${n}</b><small>${sb}</small></div><div class="p" style="${p.startsWith('+') ? 'color:#7cf0b0' : ''}">${p}</div>`));
    // invoice screen (Facture)
    const INV = el(SCR, 'r-abs', { left: '0', right: '0', top: '300px', bottom: '0' });
    const INVL = [['Client', 'Studio Lumen'], ['Prestation', 'Refonte site web'], ['Échéance', '30 jours'], ['TVA', '20 %']].map(([a, b], i) => el(INV, 'r-row', { top: (i * 124) + 'px' }, `<div><small>${a}</small><b>${b}</b></div>`));
    const SENDB = el(INV, 'r-abs', { left: '26px', right: '26px', top: '520px', height: '96px', borderRadius: '24px', background: '#fff', color: '#1D1D1B', display: 'grid', placeItems: 'center', fontSize: '30px', fontWeight: 700 }, 'Envoyer la facture');
    // dashboard (Pilote)
    const DASH = el(SCR, 'r-abs', { left: '0', right: '0', top: '300px', bottom: '0' });
    const DROWS = [['↓', 'Atelier Nord', 'Paiement reçu', '+1 250,00 €'], ['▭', 'Billet de train', 'Carte · Paris', '−84,20 €'], ['↓', 'Studio Lumen', 'Facture payée', '+2 340,12 €'], ['▭', 'Logiciel', 'Prélèvement', '−29,00 €'], ['↓', 'Maison Vega', 'Paiement reçu', '+700,00 €']].map(([ic, n, sb, p], i) => el(DASH, 'r-row', { top: (i * 124) + 'px' }, `<div class="ic">${ic}</div><div><b>${n}</b><small>${sb}</small></div><div class="p" style="${p.startsWith('+') ? 'color:#7cf0b0' : ''}">${p}</div>`));
    const NOTI = el(SCR, 'r-abs', { left: '20px', right: '20px', top: '70px', height: '112px', borderRadius: '30px', background: 'rgba(40,40,46,.95)', boxShadow: '0 20px 40px rgba(0,0,0,.5), inset 0 0 0 1px rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', gap: '16px', padding: '0 20px', zIndex: 6 }, `<div style="width:62px;height:62px;border-radius:16px;background:#fff;display:grid;place-items:center"><img src="${LOGO}" style="width:46px"></div><div><div style="font-size:24px;font-weight:700;white-space:nowrap">Paiement reçu</div><div style="font-size:20px;opacity:.6">Studio Lumen</div></div><div style="margin-left:auto;white-space:nowrap;font-size:24px;font-weight:700;color:#7cf0b0">+2 000,00 €</div>`);
    const PK = [[T.phone - .4, { y: 1950, rx: 30, ry: -20, s: .9, o: 0 }], [T.phone + .3, { y: 470, rx: 8, ry: -16, s: 1, o: 1 }, oq], [T.card - .1, { y: 470, rx: 6, ry: 14, s: 1, o: 1 }], [T.card + .5, { y: 520, rx: 6, ry: 60, s: .85, o: .22 }], [T.pilote - .6, { y: 520, rx: 6, ry: 60, s: .85, o: .22 }], [T.pilote, { y: 470, rx: 4, ry: -12, s: 1, o: 1 }], [T.end - .2, { y: 470, rx: 4, ry: -8, s: 1, o: 1 }], [T.end + .4, { y: 470, rx: 0, ry: 0, s: .6, o: 0 }]];
    F.push(t => { const g = kfo(t, PK); PH.style.display = g.o > .01 ? '' : 'none'; PH.style.top = (g.y + Math.sin(t * 1.2) * 10) + 'px'; PH.style.opacity = g.o; PH.style.transform = `perspective(1600px) rotateX(${g.rx}deg) rotateY(${g.ry}deg) scale(${g.s})`; PH.style.filter = t > T.end - .2 ? `blur(${prog(t, T.end - .2, .6) * 20}px) brightness(${1 + prog(t, T.end - .2, .6) * 2})` : g.o < .9 ? 'blur(3px)' : 'none';
      const mode = t < T.facture - .1 ? 0 : t < T.pilote - .3 ? 1 : 2; const mk = mode === 0 ? 1 : prog(t, mode === 1 ? T.facture - .1 : T.pilote - .3, .4, oq);
      [HOME, INV, DASH].forEach((v, i) => { v.style.display = i === mode ? '' : 'none'; v.style.opacity = i === mode ? mk : 0; v.style.transform = `translateX(${(1 - mk) * 80}px)`; });
      if (mode === 0) { LBL.textContent = 'Solde'; BIG.textContent = eur(t < T.encaisse + .2 ? 1480.15 : lerp(1480.15, 3480.15, prog(t, T.encaisse + .2, 1.0, oq))); }
      if (mode === 1) { LBL.textContent = 'Nouvelle facture'; BIG.textContent = eur(lerp(0, 2340.12, prog(t, T.facture + .2, 1.2, oq))); }
      if (mode === 2) { LBL.textContent = 'Solde'; BIG.textContent = eur(lerp(3819.55, 5244.99, prog(t, T.pilote, 2.4, oq))); }
      ACT.forEach((a, i) => { const k = prog(t, T.phone + .3 + i * .06, .4, oq); a.style.opacity = k; a.style.transform = `translateY(${(1 - k) * 30}px)`; });
      HROWS.forEach((r, i) => { const k = prog(t, T.phone + .5 + i * .1, .4, oq); r.style.opacity = k; r.style.transform = `translateY(${(1 - k) * 40}px)`; });
      INVL.forEach((r, i) => { const k = prog(t, T.facture + i * .1, .4, oq); r.style.opacity = k; r.style.transform = `translateX(${(1 - k) * 80}px)`; }); SENDB.style.transform = `scale(${prog(t, T.facture + .6, .35, bk)})`;
      DROWS.forEach((r, i) => { const k = prog(t, T.pilote + .2 + i * .35, .45, oq); r.style.opacity = k; r.style.transform = `translateY(${(1 - k) * -60}px)`; r.style.top = (i * 124) + 'px'; });
      const nk = prog(t, T.encaisse - .2, .5, bk), no = prog(t, T.facture - .4, .3); NOTI.style.display = nk > 0 && no < 1 ? 'flex' : 'none'; NOTI.style.transform = `translateY(${(1 - clamp(nk)) * -160}px)`; NOTI.style.opacity = 1 - no; });

    // ---- one-word captions
    const WORD = el(R, 'r-word', { top: '250px', fontSize: '120px' });
    F.push(t => { let w = '', a = -9; [[T.encaisse, 'Encaisse.'], [T.facture, 'Facture.'], [T.card + .6, 'Paie partout.'], [T.pilote, 'Pilote tout.']].forEach(([tt, x]) => { if (t >= tt) { w = x; a = tt; } }); if (t > T.end - .3 || t < T.encaisse) w = '';
      WORD.textContent = w; const k = prog(t, a, .35, oq); WORD.style.display = w ? '' : 'none'; WORD.style.opacity = k; WORD.style.transform = `translateY(${(1 - k) * 30}px) scale(${lerp(.9, 1, k)})`; WORD.style.filter = k < 1 ? `blur(${(1 - k) * 12}px)` : 'none'; });
    // ---- glowing amount pills beside the phone
    const P1 = el(R, 'r-pill', { fontSize: '50px', zIndex: 30 }, '+ 2 000,00 €'), P2 = el(R, 'r-pill', { fontSize: '54px', zIndex: 30 });
    F.push(t => { const k1 = prog(t, T.encaisse + .2, .4, bk), o1 = prog(t, T.facture - .3, .3); P1.style.display = k1 > 0 && o1 < 1 ? '' : 'none'; P1.style.left = '50%'; P1.style.top = '1180px'; P1.style.transform = `translateX(-50%) scale(${clamp(k1)})`; P1.style.opacity = 1 - o1;
      const k2 = prog(t, T.facture + .3, .4, bk), o2 = prog(t, T.card, .3); P2.style.display = k2 > 0 && o2 < 1 ? '' : 'none'; P2.style.left = '50%'; P2.style.top = '1180px'; P2.style.transform = `translateX(-50%) scale(${clamp(k2)})`; P2.style.opacity = 1 - o2; P2.textContent = eur(lerp(0, 2340.12, prog(t, T.facture + .3, 1.3, oq))); });
    // ---- light trace → the black Qonto card
    const CS = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); CS.setAttribute('viewBox', '0 0 1080 1920'); Object.assign(CS.style, { position: 'absolute', inset: '0', width: '1080px', height: '1920px', zIndex: 40 }); R.appendChild(CS);
    CS.innerHTML = `<rect x="190" y="760" width="700" height="440" rx="40" fill="none" stroke="#fff" stroke-width="5" pathLength="1000" stroke-dasharray="1000" style="filter:drop-shadow(0 0 12px #fff)"/>`; const CR = CS.firstChild;
    const CDOT = el(R, 'r-abs', { width: '26px', height: '26px', margin: '-13px', borderRadius: '50%', background: '#fff', boxShadow: '0 0 30px 10px rgba(255,255,255,.8)', zIndex: 41 });
    const CARD = el(R, 'r-abs', { left: '190px', top: '760px', width: '700px', height: '440px', borderRadius: '40px', zIndex: 39, overflow: 'hidden', background: 'linear-gradient(135deg, #3a3b42, #121216 55%, #050506)', boxShadow: '0 40px 100px rgba(0,0,0,.7), inset 0 0 0 1.5px rgba(255,255,255,.18)' },
      `<img src="${LOGO}" style="position:absolute;left:44px;top:44px;width:200px;filter:brightness(0) invert(1)"><div style="position:absolute;left:44px;top:170px;width:96px;height:72px;border-radius:14px;background:linear-gradient(135deg,#e9e3cf,#a9a28a)"></div><div style="position:absolute;left:44px;bottom:44px;font-size:30px;letter-spacing:.25em;opacity:.75">•••• 4821</div><div style="position:absolute;right:44px;bottom:40px;font-size:28px;font-weight:700;opacity:.85">Business</div>`);
    const CSH = el(CARD, 'r-abs', { top: '-20%', bottom: '-20%', width: '30%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.35), transparent)', filter: 'blur(6px)' });
    const RING = el(R, 'r-abs', { borderRadius: '50%', border: '3px solid rgba(255,255,255,.8)', zIndex: 38 });
    const SPK = Array.from({ length: 14 }, () => el(R, 'r-abs', { width: '10px', height: '10px', margin: '-5px', borderRadius: '50%', background: '#fff', zIndex: 42 }));
    F.push(t => { const dk = prog(t, T.card, 1.0, io), fk = prog(t, T.card + .8, .5, oq), sl = prog(t, T.pilote - .6, .6, io);
      const vis = t > T.card && sl < 1; CS.style.display = vis && fk < 1 ? '' : 'none'; CR.setAttribute('stroke-dashoffset', 1000 - dk * 1000); CS.style.opacity = 1 - fk;
      const d = dk * 2 * (700 + 440); let px, py; if (d < 700) { px = 190 + d; py = 760; } else if (d < 1140) { px = 890; py = 760 + d - 700; } else if (d < 1840) { px = 890 - (d - 1140); py = 1200; } else { px = 190; py = 1200 - (d - 1840); }
      CDOT.style.display = vis && dk > 0 && fk < .5 ? '' : 'none'; CDOT.style.left = px + 'px'; CDOT.style.top = py + 'px';
      CARD.style.display = fk > 0 && sl < 1 ? '' : 'none'; CARD.style.opacity = fk * (1 - sl); CARD.style.transform = `perspective(1400px) rotateX(${lerp(20, 0, fk) + Math.sin(t * .9) * 3}deg) rotateY(${Math.sin(t * .7) * 6}deg) translateY(${sl * 300}px) scale(${lerp(.92, 1, fk) * (1 - sl * .5)})`; CSH.style.left = lerp(-40, 130, prog(t, T.card + 1.1, .9, io)) + '%';
      const rk = clamp((t - T.card - .9) / 1.0); RING.style.display = rk > 0 && rk < 1 ? '' : 'none'; const r = 300 + rk * 300; Object.assign(RING.style, { left: (540 - r) + 'px', top: (980 - r) + 'px', width: r * 2 + 'px', height: r * 2 + 'px', opacity: 1 - rk });
      SPK.forEach((p, i) => { const k = clamp((t - T.card - 1.0 - (i % 3) * .1) / 1.0), a = i / 14 * Math.PI * 2, rr = 380 + k * 160; p.style.display = k > 0 && k < 1 ? '' : 'none'; p.style.left = 540 + Math.cos(a) * rr + 'px'; p.style.top = 980 + Math.sin(a) * rr * .7 + 'px'; p.style.opacity = Math.sin(k * Math.PI); }); });
    return t => F.forEach(f => f(t));
  };
})();
