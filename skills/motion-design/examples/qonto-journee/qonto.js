// Qonto — spec ad, Trois Coups language, one continuous shot. Mechanic: "a pro's day". The TIME PILL is the anchor:
// it rolls 09:00 → 11:00 → 14:00 → 18:00 while the sky glides from morning lavender to evening navy along a sun arc.
// A floating 3D phone changes role each hour: 9h an invoice card is sent (it folds into a "Envoyée ✓" pill that flies
// off) · 11h a payment notification drops in, the balance counter rolls up · 14h the card slides out and pays the
// lunch, a paper receipt appears, is snapped (flash square) and tucks itself into the transaction row (paperclip ✓)
// · 18h every row gets its check, "Tout est à jour" · end: the phone folds into the time pill, the pill becomes the
// Qonto wordmark, tagline. No figures beyond the illustrative amounts on screen.
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const oq = E.outQuint, io = E.inOut, bk = E.back, sm = k => k * k * (3 - 2 * k);
  const INK = '#1D1D1B', BLUE = '#1D1D1B', GREEN = '#1f9d55'; const LOGO = rel('assets/qonto-logo.svg');
  const CSS = `
  .qo { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; }
  .qo .q-abs { position:absolute; box-sizing:border-box; }
  .qo .q-cap { position:absolute; left:80px; right:80px; text-align:left; font-weight: 600; letter-spacing: -.03em; line-height: 1.06; white-space: nowrap; z-index: 60; }
  .qo .q-cap .w { display:inline-block; margin: 0 .2em 0 0; }
  .qo .q-pill { display:inline-block; padding: .02em .3em .08em; border-radius: .22em; background: currentColor; } .qo .q-pill > span { color: #fff; }
  .qo .q-u { position:relative; display:inline-block; } .qo .q-u > i { position:absolute; left:1%; right:1%; bottom:-.1em; height:.07em; border-radius:.04em; background: currentColor; transform-origin: 0 50%; }
  .qo .q-phone { position:absolute; width: 560px; height: 1080px; border-radius: 80px; background: linear-gradient(160deg, #2a2d38, #0d0e14); box-shadow: 0 0 0 3px #3a3d48, 0 60px 120px rgba(10,20,60,.35); }
  .qo .q-screen { position:absolute; inset: 16px; border-radius: 66px; overflow:hidden; background: #f7f7f5; }
  .qo .q-card { position:absolute; border-radius: 28px; background:#fff; box-shadow: 0 14px 40px rgba(20,30,80,.12); }
  .qo .q-row { position:absolute; left: 24px; right: 24px; height: 110px; border-radius: 24px; background:#fff; display:flex; align-items:center; gap: 18px; padding: 0 22px; box-shadow: 0 6px 20px rgba(20,30,80,.06); }
  .qo .q-row .ic { width: 64px; height: 64px; border-radius: 18px; display:grid; place-items:center; flex:none; font-size: 30px; }
  .qo .q-row b { display:block; font-size: 27px; color:${INK}; white-space: nowrap; } .qo .q-row small { font-size: 21px; color: #8a90a8; white-space: nowrap; }
  .qo .q-row .p { margin-left:auto; font-size: 28px; font-weight: 800; white-space: nowrap; }
  .qo .q-digit { display:inline-block; height: 1em; line-height: 1em; overflow:hidden; vertical-align: top; } .qo .q-digit .st { display:block; } .qo .q-digit b { display:block; height: 1em; line-height: 1em; font-weight: inherit; }
  `;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
  const CHECK = c => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
  const CLIP = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#2347e0" stroke-width="2.2" stroke-linecap="round"><path d="M21 11.5 12.5 20a5 5 0 0 1-7-7L14 4.5a3.3 3.3 0 0 1 4.7 4.7L10.2 17.7a1.7 1.7 0 0 1-2.4-2.4L15.5 7.6"/></svg>';

  SCENES.qonto = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'qo', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const cap = (words, y, size, a, b, color) => {
      const c = el(R, 'q-cap', { top: y + 'px', fontSize: size + 'px' });
      const W = words.map(w => { const p = w.startsWith('*'), u = w.startsWith('_'), x = w.replace(/^[*_]/, ''); const sp = h('span', 'w', c, p ? `<span class="q-pill"><span>${x}</span></span>` : u ? `<span class="q-u">${x}<i></i></span>` : x); sp._p = p ? sp.firstChild : null; sp._u = u ? sp.querySelector('i') : null; return sp; });
      const at = i => Array.isArray(a) ? a[i] : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : ''; c.style.color = typeof color === 'function' ? color(t) : color;
        W.forEach((sp, i) => { const k = prog(t, at(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 30 - out * 20}px)`;
          if (sp._p) { const col = typeof color === 'function' ? color(t) : color; sp._p.firstChild.style.color = col === '#fff' ? INK : '#fff'; } if (sp._u) sp._u.style.transform = `scaleX(${prog(t, at(i) + .2, .4, oq)})`; }); };
    };
    const F = [];
    // ---- sky: colour follows the hour, the sun travels an arc then becomes the moon
    const SKY = el(R, 'q-abs', { inset: '0' }), GL = el(R, 'q-abs', { inset: '0' });
    const ARC = el(R, 'q-abs', { left: '0', top: '0', width: '1080px', height: '700px' }, '<svg viewBox="0 0 1080 700" width="1080" height="700"><path d="M60 620 Q 540 40 1020 620" stroke="rgba(120,120,115,.35)" stroke-width="4" stroke-dasharray="10 14" fill="none"/></svg>');
    const SUN = el(R, 'q-abs', { width: '110px', height: '110px', margin: '-55px', borderRadius: '50%' });
    const skyK = [[0, '#ffffff'], [T.h11 - .3, '#ffffff'], [T.h11 + .4, '#f4f4f2'], [T.h14 - .3, '#f4f4f2'], [T.h14 + .4, '#e8e8e5'], [T.h18 - .3, '#e8e8e5'], [T.h18 + .6, '#050505'], [D, '#050505']];
    const skyAt = t => { let c = skyK[0][1]; for (let i = 1; i < skyK.length; i++) { const [t0, c0] = skyK[i - 1], [t1, c1] = skyK[i]; if (t <= t0) { c = c0; break; } if (t <= t1) { c = mix(c0, c1, sm((t - t0) / (t1 - t0))); break; } c = c1; } return c; };
    const night = t => prog(t, T.h18 - .2, .7, io);
    F.push(t => { SKY.style.background = skyAt(t); const p = kfo(t, [[0, { k: .08 }], [T.h9, { k: .12 }], [T.h11, { k: .32 }], [T.h14, { k: .55 }], [T.h18, { k: .86 }], [D, { k: .92 }]]).k;
      const x = lerp(60, 1020, p), y = (1 - p) * (1 - p) * 620 + 2 * (1 - p) * p * 40 + p * p * 620; const n = night(t);
      SUN.style.left = x + 'px'; SUN.style.top = y + 'px'; SUN.style.background = n > .5 ? 'radial-gradient(circle at 35% 35%, #ffffff, #d9d9d9 70%)' : 'radial-gradient(circle at 35% 35%, #ffffff, #e7e7e4 55%, #cfcfca)'; SUN.style.boxShadow = n > .5 ? '0 0 60px 10px rgba(255,255,255,.35)' : '0 10px 40px rgba(0,0,0,.12)';
      SUN.style.transform = `scale(${prog(t, .2, .5, bk)})`; ARC.style.opacity = prog(t, .3, .6) * .9; });

    // ---- TIME PILL (anchor)
    const TP = el(R, 'q-abs', { zIndex: 50, background: INK, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, overflow: 'hidden', boxShadow: '0 20px 50px rgba(10,20,60,.35)' });
    const tpIn = el(TP, 'q-abs', { inset: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '18px', fontSize: '64px', letterSpacing: '-.02em', fontVariantNumeric: 'tabular-nums' });
    const dot = el(tpIn, '', { width: '20px', height: '20px', borderRadius: '50%', background: '#7cf0b0', boxShadow: '0 0 16px #7cf0b0' });
    const clock = el(tpIn, ''), word = el(TP, 'q-abs', { inset: '0', display: 'grid', placeItems: 'center' }, `<img src="${LOGO}" style="width:72%;filter:brightness(0) invert(1)">`);
    const reels = [0, 1, 3, 4].map(() => { const d = document.createElement('span'); d.className = 'q-digit'; return d; }); clock.append(reels[0], reels[1], Object.assign(document.createElement('span'), { textContent: ':' }), reels[2], reels[3]);
    const HOURS = [[T.h9, '0900'], [T.h11, '1100'], [T.h14, '1400'], [T.h18, '1800']];
    reels.forEach((d, i) => { d.innerHTML = '<span class="st">' + Array.from({ length: 20 }, (_, k) => `<b>${k % 10}</b>`).join('') + '</span>'; });
    const TPK = [[0, { x: 490, y: 300, w: 100, h: 100, r: 50, o: 0 }], [.2, { x: 490, y: 300, w: 100, h: 100, r: 50, o: 1 }, bk], [.6, { x: 330, y: 250, w: 420, h: 130, r: 22 }], [T.end, { x: 330, y: 250, w: 420, h: 130, r: 22 }], [T.end + .7, { x: 80, y: 700, w: 620, h: 220, r: 26 }, bk], [D, { x: 80, y: 700, w: 620, h: 220, r: 26 }]];
    F.push(t => { const g = kfo(t, TPK); Object.assign(TP.style, { left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px', borderRadius: g.r + 'px', opacity: g.o ?? 1 }); TP.style.display = (g.o ?? 1) <= .01 ? 'none' : 'grid';
      let hi = 0; HOURS.forEach(([tt], i) => { if (t >= tt - .2) hi = i; }); const tgt = HOURS[hi][1], prev = HOURS[Math.max(0, hi - 1)][1], k = prog(t, HOURS[hi][0] - .2, .5, oq);
      reels.forEach((d, i) => { const a = +prev[i], b = +tgt[i]; const v = hi === 0 ? b : lerp(a, b + (b < a ? 10 : 0), k); d.firstChild.style.transform = `translateY(${-v}em)`; d.firstChild.style.filter = k < .9 && a !== b ? `blur(${(1 - k) * 4}px)` : 'none'; });
      const wk = prog(t, T.end + .3, .4); tpIn.style.opacity = prog(t, .45, .2) * (1 - wk); word.style.opacity = wk; word.style.transform = `scale(${lerp(.7, 1, wk)})`; TP.style.background = t > T.end + .3 ? 'transparent' : INK; TP.style.boxShadow = t > T.end + .3 ? 'none' : '0 20px 50px rgba(0,0,0,.25)'; dot.style.opacity = .6 + .4 * Math.sin(t * 4); });

    // ---- the phone
    const SHADOW = el(R, 'q-abs', { width: '520px', height: '90px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,.28), rgba(0,0,0,0))', filter: 'blur(8px)', zIndex: 19 });
    const PH = el(R, 'q-phone', { left: '260px', top: '520px', zIndex: 20 }), SC = el(PH, 'q-screen');
    el(SC, 'q-abs', { left: '50%', top: '18px', width: '150px', height: '40px', marginLeft: '-75px', borderRadius: '20px', background: '#000', zIndex: 5 });
    el(SC, 'q-abs', { left: '32px', top: '88px', fontSize: '26px', color: '#8a90a8', fontWeight: 600 }, 'Compte pro');
    const BAL = el(SC, 'q-abs', { left: '32px', top: '124px', fontSize: '74px', fontWeight: 800, color: INK, letterSpacing: '-.03em', fontVariantNumeric: 'tabular-nums' });
    // invoice card (9h)
    const INV = el(SC, 'q-card', { left: '24px', right: '24px', top: '250px', height: '420px', overflow: 'hidden' }, `<div style="position:absolute;left:30px;top:28px;font-size:24px;color:#8a90a8;font-weight:600">FACTURE N° 042</div><div style="position:absolute;left:30px;top:66px;font-size:34px;font-weight:800;color:${INK}">Studio Lumen</div><div style="position:absolute;left:30px;right:30px;top:130px;height:14px;border-radius:7px;background:#eef0f7"></div><div style="position:absolute;left:30px;width:60%;top:160px;height:14px;border-radius:7px;background:#eef0f7"></div><div style="position:absolute;left:30px;top:210px;font-size:24px;color:#8a90a8">Montant</div><div style="position:absolute;left:30px;top:244px;font-size:56px;font-weight:800;color:${INK}">1 200,00 €</div>`);
    const SEND = el(INV, 'q-abs', { left: '30px', right: '30px', bottom: '28px', height: '76px', borderRadius: '22px', background: BLUE, color: '#fff', display: 'grid', placeItems: 'center', fontSize: '30px', fontWeight: 700 }, 'Envoyer');
    const FLY = el(R, 'q-abs', { zIndex: 40, borderRadius: '40px', background: GREEN, color: '#fff', fontSize: '34px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', whiteSpace: 'nowrap', overflow: 'hidden' }, `${CHECK('#fff')}Envoyée`);
    // notification (11h)
    const NOTI = el(SC, 'q-card', { left: '24px', right: '24px', top: '70px', height: '120px', display: 'flex', alignItems: 'center', gap: '18px', padding: '0 22px', zIndex: 6, background: INK, color: '#fff' }, `<div style="width:64px;height:64px;border-radius:18px;background:${GREEN};display:grid;place-items:center">${CHECK('#fff')}</div><div><div style="font-size:26px;font-weight:700">Paiement reçu</div><div style="font-size:22px;opacity:.7">Studio Lumen</div></div><div style="margin-left:auto;font-size:30px;font-weight:800;color:#7cf0b0">+1 200 €</div>`);
    // rows (transactions)
    const ROWS = [['↓', '#e8f8f0', GREEN, 'Studio Lumen', 'Virement reçu', '+1 200,00 €'], ['🍽', '#fff1e6', '#d97706', 'Déjeuner client', 'Carte · 14:02', '−38,50 €'], ['☁', '#eef2ff', BLUE, 'Abonnement logiciel', 'Prélèvement', '−29,00 €']].map(([ic, bg2, c, n, sub, p], i) => { const r = el(SC, 'q-row', { top: (300 + i * 130) + 'px' }, `<div class="ic" style="background:${bg2};color:${c}">${ic}</div><div><b>${n}</b><small>${sub}</small></div><div class="p" style="color:${p.startsWith('+') ? GREEN : INK}">${p}</div>`); r._st = el(r, 'q-abs', { right: '-8px', top: '-10px', width: '40px', height: '40px', borderRadius: '50%', background: GREEN, display: 'grid', placeItems: 'center' }, CHECK('#fff')); return r; });
    const CLIPI = el(ROWS[1], 'q-abs', { right: '160px', top: '38px' }, CLIP);
    const CH = el(SC, 'q-card', { left: '24px', right: '24px', top: '850px', height: '170px', overflow: 'hidden' }, `<div style="position:absolute;left:24px;top:18px;font-size:22px;color:#8a90a8;font-weight:600">Ce mois-ci</div>`);
    const BARS = Array.from({ length: 12 }, (_, i) => el(CH, 'q-abs', { left: (24 + i * 38) + 'px', bottom: '20px', width: '24px', borderRadius: '8px', background: i === 11 ? INK : '#e4e4e0' }));
    F.push(t => { CH.style.opacity = prog(t, 1.0, .5); BARS.forEach((b, i) => { const base = 30 + 70 * Math.abs(Math.sin(i * 1.7)); const grow = i === 11 ? (t > T.paie + .3 ? 40 * prog(t, T.paie + .3, .8, oq) : 0) : 0; b.style.height = (base * prog(t, 1.0 + i * .04, .5, oq) + grow) + 'px'; }); });
    const DONE = el(SC, 'q-abs', { left: '24px', right: '24px', top: '720px', height: '110px', borderRadius: '30px', background: '#e8f8f0', color: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontSize: '34px', fontWeight: 800 }, `${CHECK(GREEN)}Tout est à jour`);
    // card + terminal + receipt (14h)
    const CARD = el(R, 'q-abs', { width: '440px', height: '280px', borderRadius: '30px', zIndex: 30, background: 'linear-gradient(135deg, #2d2f3a, #0e0f15)', boxShadow: '0 30px 70px rgba(0,0,30,.45), inset 0 1px 0 rgba(255,255,255,.2)', overflow: 'hidden' }, `<img src="${LOGO}" style="position:absolute;left:34px;top:34px;width:150px;filter:brightness(0) invert(1)">` + '<div style="position:absolute;left:34px;top:110px;width:70px;height:54px;border-radius:12px;background:linear-gradient(135deg,#e9d7a0,#b8954a)"></div><div style="position:absolute;left:34px;bottom:30px;font-size:26px;color:rgba(255,255,255,.7);letter-spacing:.2em">•••• 4821</div>');
    const POS = el(R, 'q-abs', { zIndex: 29, padding: '22px 34px', borderRadius: '30px', background: '#fff', color: INK, fontSize: '40px', fontWeight: 800, boxShadow: '0 20px 50px rgba(20,30,80,.18)', whiteSpace: 'nowrap' }, '🍽 −38,50 €');
    const RC = el(R, 'q-abs', { width: '300px', height: '400px', zIndex: 31, background: '#fff', boxShadow: '0 20px 50px rgba(20,30,80,.2)', clipPath: 'polygon(0 0,100% 0,100% 94%,92% 100%,84% 94%,76% 100%,68% 94%,60% 100%,52% 94%,44% 100%,36% 94%,28% 100%,20% 94%,12% 100%,4% 94%,0 100%)' },
      `<div style="position:absolute;left:28px;top:30px;font-size:26px;font-weight:800;color:${INK}">Le Comptoir</div>${[0, 1, 2, 3].map(k => `<div style="position:absolute;left:28px;right:${60 + (k % 2) * 40}px;top:${90 + k * 46}px;height:12px;border-radius:6px;background:#eef0f7"></div>`).join('')}<div style="position:absolute;left:28px;bottom:60px;font-size:36px;font-weight:800;color:${INK}">38,50 €</div>`);
    const FLASH = el(R, 'q-abs', { zIndex: 32, border: '6px solid #fff', borderRadius: '24px' }), WH = el(R, 'q-abs', { inset: '0', background: '#fff', zIndex: 70, pointerEvents: 'none' });
    const PK = [[0, { y: 1950, rx: 20, ry: 14, s: .9, o: 0 }], [.5, { y: 1950, rx: 20, ry: 14, s: .9, o: 1 }], [1.2, { y: 470, rx: 6, ry: -10, s: 1, o: 1 }, oq], [T.end - .2, { y: 470, rx: 4, ry: 8, s: 1, o: 1 }], [T.end + .5, { y: 300, rx: 0, ry: 0, s: .25, o: 0 }]];
    F.push(t => { const g = kfo(t, PK); PH.style.display = g.o > .01 ? '' : 'none'; PH.style.top = (g.y + Math.sin(t * 1.2) * 8) + 'px'; PH.style.opacity = g.o; PH.style.transform = `perspective(1600px) rotateX(${g.rx}deg) rotateY(${g.ry + Math.sin(t * .6) * 3}deg) scale(${g.s})`; PH.style.transformOrigin = '50% 0';
      const bal = t < T.paie + .3 ? 3450 : lerp(3450, 4650, prog(t, T.paie + .3, 1.0, oq)); const b2 = t > T.dej + .5 ? bal - 38.5 * prog(t, T.dej + .5, .5) : bal; BAL.textContent = b2.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
      // 9h invoice: appears, Envoyer tap, folds into a pill that flies off
      const ik = prog(t, T.h9 + .2, .5, oq), send = prog(t, T.facture + .6, .45, io); INV.style.display = send < 1 ? '' : 'none'; INV.style.opacity = ik * (1 - send); INV.style.transform = `translateY(${(1 - ik) * 80}px) scale(${1 - send * .6})`; SEND.style.transform = `scale(${1 - .06 * clamp(1 - Math.abs(t - T.facture - .4) / .12)})`;
      const fk = prog(t, T.facture + .7, .8, io); FLY.style.display = fk > 0 && fk < 1 ? 'flex' : 'none'; Object.assign(FLY.style, { left: lerp(330, 1100, fk * fk) + 'px', top: lerp(900, 640, fk) + 'px', width: '260px', height: '80px', opacity: 1 - prog(t, T.facture + 1.3, .2) });
      // 11h notification
      const nk = prog(t, T.paie, .5, bk), no = prog(t, T.h14 - .3, .3); NOTI.style.display = nk > 0 && no < 1 ? 'flex' : 'none'; NOTI.style.transform = `translateY(${(1 - clamp(nk)) * -160}px)`; NOTI.style.opacity = 1 - no;
      // rows appear progressively
      ROWS.forEach((r, i) => { const a = [T.paie + .4, T.dej + .5, T.h18 - .2][i], k = prog(t, a, .45, oq); r.style.display = k > 0 ? 'flex' : 'none'; r.style.opacity = k; r.style.transform = `translateX(${(1 - k) * 120}px)`; r.style.top = (300 + [0, 1, 2].filter(j => j < i).length * 130) + 'px';
        const ck = prog(t, T.tout + .2 + i * .15, .35, bk); r._st.style.transform = `scale(${ck})`; r._st.style.display = ck > 0 ? 'grid' : 'none'; });
      CLIPI.style.opacity = prog(t, T.recu + 1.2, .3); CLIPI.style.transform = `scale(${prog(t, T.recu + 1.2, .35, bk)})`;
      const dk = prog(t, T.tout + .7, .45, bk); DONE.style.display = dk > 0 ? 'flex' : 'none'; DONE.style.transform = `scale(${dk})`;
      // 14h: card slides out of the phone, taps the terminal pill
      const ck = prog(t, T.dej - .2, .6, oq), co = prog(t, T.dej + .9, .4, io); CARD.style.display = ck > 0 && co < 1 ? '' : 'none'; CARD.style.left = lerp(320, 560, ck) + 'px'; CARD.style.top = lerp(900, 1080, ck) + 'px'; CARD.style.transform = `rotate(${lerp(0, -12, ck)}deg) translateX(${co * 600}px)`; CARD.style.opacity = 1 - co;
      const pk = prog(t, T.dej + .3, .4, bk), po = prog(t, T.recu + .3, .3); POS.style.display = pk > 0 && po < 1 ? '' : 'none'; POS.style.left = '600px'; POS.style.top = '1420px'; POS.style.transform = `scale(${clamp(pk)})`; POS.style.opacity = 1 - po;
      // the receipt: appears, gets snapped, tucks itself into the row
      const rk = prog(t, T.recu, .45, bk), snap = T.recu + .6, rt = prog(t, T.recu + .8, .6, io); const vis = rk > 0 && rt < 1; RC.style.display = vis ? '' : 'none';
      if (vis) { const x = lerp(660, 470, rt), y = lerp(1250, 1000, rt), sc = lerp(1, .12, rt); RC.style.left = x + 'px'; RC.style.top = y + 'px'; RC.style.transform = `rotate(${lerp(8, 0, rt)}deg) scale(${clamp(rk) * sc})`; }
      const fl = clamp(1 - Math.abs(t - snap) / .12); FLASH.style.display = fl > 0 ? '' : 'none'; Object.assign(FLASH.style, { left: '630px', top: '1220px', width: '360px', height: '460px', opacity: fl }); WH.style.opacity = fl * .35; WH.style.display = fl > 0 ? '' : 'none'; });

    // ===== extra polish layer =====
    const HRS = [T.h11, T.h14, T.h18];
    const PBK = el(PH, 'q-abs', { inset: '16px', borderRadius: '66px', background: 'linear-gradient(160deg, #2c2c30, #0b0b0d)', transform: 'scaleX(-1)', display: 'none' }, `<img src="${LOGO}" style="position:absolute;left:50%;top:50%;width:220px;transform:translate(-50%,-50%);filter:brightness(0) invert(1);opacity:.85"><div style="position:absolute;left:40px;top:40px;width:150px;height:150px;border-radius:40px;background:#151517;box-shadow:inset 0 0 0 3px #2c2c30"></div>`);
    // ruler under the time pill (09h → 18h)
    const RUL = el(R, 'q-abs', { left: '0', top: '400px', width: '1080px', height: '70px', zIndex: 49, overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)', webkitMaskImage: 'linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)' });
    const RIN = el(RUL, 'q-abs', { left: '0', top: '0', width: '4000px', height: '70px' });
    for (let m = 0; m <= 10 * 4; m++) { const hh = 8 + m / 4, major = m % 4 === 0; el(RIN, 'q-abs', { left: (m * 60) + 'px', top: major ? '0' : '10px', width: '3px', height: major ? '34px' : '18px', borderRadius: '2px', background: 'currentColor', opacity: major ? .7 : .35 }); if (major) el(RIN, 'q-abs', { left: (m * 60 - 30) + 'px', width: '60px', textAlign: 'center', top: '40px', fontSize: '22px', fontWeight: 600 }, hh + 'h'); }
    // paper-plane trail, contactless waves, scan bar, big check, sparkles
    const SV = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); SV.setAttribute('viewBox', '0 0 1080 1920'); Object.assign(SV.style, { position: 'absolute', inset: '0', width: '1080px', height: '1920px', zIndex: 39, pointerEvents: 'none' }); R.appendChild(SV);
    SV.innerHTML = `<path id="pl" d="M470 940 C 650 820, 820 1000, 1150 660" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="10 12" pathLength="1000"/>
      ${[0, 1, 2].map(i => `<path class="wv" d="M ${880 + i * 40} ${1190 - i * 30} q 40 60 0 120" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`).join('')}
      <g id="bc"><circle cx="540" cy="1010" r="150" fill="none" stroke="${GREEN}" stroke-width="14" pathLength="1000" stroke-dasharray="1000" transform="rotate(-90 540 1010)"/><path d="M470 1012 l48 48 l96 -100" fill="none" stroke="${GREEN}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100"/></g>`;
    const PL = SV.querySelector('#pl'), WV = [...SV.querySelectorAll('.wv')], BC = SV.querySelector('#bc'), BCc = BC.querySelector('circle'), BCp = BC.querySelector('path');
    const BCBG = el(R, 'q-abs', { left: '370px', top: '840px', width: '340px', height: '340px', borderRadius: '50%', background: 'rgba(255,255,255,.92)', zIndex: 38, boxShadow: '0 20px 60px rgba(0,0,0,.3)' });
    const SCAN = el(R, 'q-abs', { height: '10px', borderRadius: '5px', background: 'linear-gradient(90deg, transparent, rgba(31,157,85,.9), transparent)', boxShadow: '0 0 24px rgba(31,157,85,.8)', zIndex: 33 });
    const AMT = el(R, 'q-abs', { zIndex: 41, padding: '14px 26px', borderRadius: '18px', background: GREEN, color: '#fff', fontSize: '40px', fontWeight: 800, whiteSpace: 'nowrap' }, '+1 200 €');
    const SPK = Array.from({ length: 12 }, () => el(R, 'q-abs', { width: '12px', height: '12px', margin: '-6px', borderRadius: '50%', background: GREEN, zIndex: 41 }));
    const CTA = el(R, 'q-abs', { left: '80px', top: '1240px', padding: '26px 44px', borderRadius: '18px', background: '#fff', color: INK, fontSize: '40px', fontWeight: 600, zIndex: 52, whiteSpace: 'nowrap' }, 'Ouvrir un compte');
    const LSH = el(TP, 'q-abs', { top: '-30%', bottom: '-30%', width: '28%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)', filter: 'blur(6px)', zIndex: 3 });
    F.push(t => {
      // phone: full 3D turn on every hour change + shadow that follows the sun
      const spin = HRS.reduce((acc, hh) => acc + 360 * io(prog(t, hh - .35, .7)), 0); if (t < T.end) PH.style.transform += ` rotateY(${spin}deg)`; const ang = ((spin % 360) + 360) % 360, back = ang > 90 && ang < 270; SC.style.visibility = back ? 'hidden' : 'visible'; PBK.style.display = back ? '' : 'none';
      const p = kfo(t, [[0, { k: .08 }], [T.h9, { k: .12 }], [T.h11, { k: .32 }], [T.h14, { k: .55 }], [T.h18, { k: .86 }], [D, { k: .92 }]]).k, ph = PH.style.display !== 'none';
      SHADOW.style.display = ph ? '' : 'none'; SHADOW.style.left = (280 - (p - .5) * 220) + 'px'; SHADOW.style.top = '1585px'; SHADOW.style.opacity = (+PH.style.opacity) * (1 - prog(t, T.h18 - .2, .6) * .6); SHADOW.style.transform = `scaleX(${1 + Math.abs(p - .5) * .5}) skewX(${(p - .5) * -40}deg)`;
      // time pill bump + ruler
      const bump = HRS.reduce((m, hh) => Math.max(m, clamp(1 - Math.abs(t - hh + .1) / .25)), 0); TP.style.transform = `scale(${1 + bump * .08})`;
      const hr = kfo(t, [[0, { v: 9 }], [T.h11 - .3, { v: 9 }], [T.h11 + .3, { v: 11 }], [T.h14 - .3, { v: 11 }], [T.h14 + .3, { v: 14 }], [T.h18 - .3, { v: 14 }], [T.h18 + .3, { v: 18 }]]).v;
      RIN.style.transform = `translateX(${540 - (hr - 8) * 4 * 60}px)`; RUL.style.color = prog(t, T.h18 - .2, .6) > .5 ? '#fff' : INK; RUL.style.opacity = Math.min(prog(t, .6, .4), 1 - prog(t, T.end - .2, .3)); RUL.style.display = +RUL.style.opacity > 0 ? '' : 'none';
      // paper-plane trail
      const pk = prog(t, T.facture + .7, .8, io); PL.setAttribute('stroke-dashoffset', 1000 - pk * 1000); PL.style.opacity = pk > 0 ? 1 - prog(t, T.facture + 1.4, .4) : 0;
      // amount flies into the balance + sparkles
      const ak = prog(t, T.paie + .35, .6, io); AMT.style.display = ak > 0 && ak < 1 ? '' : 'none'; AMT.style.left = lerp(700, 330, ak) + 'px'; AMT.style.top = lerp(620, 650, ak) - Math.sin(ak * Math.PI) * 120 + 'px'; AMT.style.transform = `scale(${lerp(1, .6, ak)})`; AMT.style.opacity = 1 - prog(t, T.paie + .85, .1);
      SPK.forEach((sp, i) => { const k = clamp((t - T.paie - .95) / .8), a = i / 12 * Math.PI * 2, r = 40 + k * 140; sp.style.display = k > 0 && k < 1 ? '' : 'none'; sp.style.left = 470 + Math.cos(a) * r * 1.6 + 'px'; sp.style.top = 660 + Math.sin(a) * r * .6 + 'px'; sp.style.opacity = Math.sin(k * Math.PI); });
      // contactless waves card → terminal
      WV.forEach((w, i) => { const k = clamp((t - T.dej - .1 - i * .12) / .5); w.style.opacity = k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; w.setAttribute('transform', `translate(${k * 30} ${k * 60})`); });
      // receipt scan bar
      const sk = prog(t, T.recu + .25, .4, io); const rcL = parseFloat(RC.style.left || 0), rcT = parseFloat(RC.style.top || 0); SCAN.style.display = sk > 0 && sk < 1 && RC.style.display !== 'none' ? '' : 'none'; Object.assign(SCAN.style, { left: (rcL - 20) + 'px', width: '340px', top: (rcT + sk * 380) + 'px' });
      // 18h big check draws itself over the phone
      const ck2 = prog(t, T.tout + .9, .6, io), co2 = prog(t, T.tout + 1.9, .35); const bv = ck2 > 0 && co2 < 1; BC.style.display = bv ? '' : 'none'; BCBG.style.display = bv ? '' : 'none'; BCBG.style.transform = `scale(${E.back(clamp(ck2 * 2)) * (1 - co2)})`; BC.style.opacity = 1 - co2;
      BCc.setAttribute('stroke-dashoffset', 1000 - ck2 * 1000); BCp.setAttribute('stroke-dashoffset', 100 - prog(t, T.tout + 1.3, .35, io) * 100);
      // camera: small pushes on each beat
      const push = Math.max(...[T.facture, T.paie, T.dej, T.recu + .5, T.tout].map(b => Math.sin(clamp((t - b) / 1.2) * Math.PI) * .035)); R.style.transform = t < T.end ? `scale(${1 + push})` : ''; R.style.transformOrigin = '50% 55%';
      // end: light sweep on the logo pill + CTA
      LSH.style.left = lerp(-40, 130, prog(t, T.end + .9, .9, io)) + '%'; LSH.style.display = t > T.end + .8 ? '' : 'none';
      const uk = prog(t, T.tag + 1.4, .45, bk); CTA.style.display = uk > 0 ? '' : 'none'; CTA.style.transform = `scale(${uk})`; CTA.style.transformOrigin = '0 50%';
    });
    const CAPS = [cap(['Ta', 'facture', '_part.'], 1640, 96, T.facture, T.h11, INK), cap(['Ton', 'client', '_paie.'], 1640, 96, T.paie, T.h14, INK),
      cap(['Tu', 'paies', 'le', '_déjeuner…'], 1640, 84, T.dej, T.recu, INK), cap(['le', 'reçu', 'se', 'range', '_tout', '_seul.'], 1640, 76, T.recu, T.h18, INK),
      cap(['Tout', 'est', 'à', '*jour.'], 1640, 104, [T.tout, T.tout + .15, T.tout + .3, T.tout + .45], T.end, '#fff'),
      cap(['Le', 'compte', 'pro'], 980, 84, [T.tag, T.tag + .15, T.tag + .3], D + 1, '#fff'), cap(['qui', 'suit', 'ton', '_rythme.'], 1080, 84, [T.tag + .5, T.tag + .65, T.tag + .8, T.tag + .95], D + 1, '#fff')];
    return t => { F.forEach(f => f(t)); CAPS.forEach(f => f(t)); };
  };
})();
