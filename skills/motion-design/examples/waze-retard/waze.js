// Waze — unofficial ad, Trois Coups style (light stage, slabs, blur-in captions with one accent word, one continuous
// camera). The NAVIGATION ARROW is the anchor: a blue dot grows into the arrow, the camera pulls out of it and reveals
// the phone with a Waze-style map (hand-built Paris-like streets, river, parks). "Lundi, 8 h 12." "Tu es en retard."
// → the route ahead turns red, an accident alert pops "Un accident devant." → a faster-route card slides up, tap
// "Y aller" "Waze le voit avant toi." → the new route draws, the arrival rolls 8:41 → 8:29, the arrow drives it while the
// map turns heading-up "12 minutes gagnées." → pull back among widget slabs (speed, alerts, arrival) "Bouchons,
// accidents, travaux… en temps réel." → arrival flag "À l'heure." → the arrow's circle floods the screen in Waze cyan →
// the official app icon, "Waze", "Conduis malin." Real UI icons cropped from the user's own app screenshot (no mascot); end card = original arrow mark + name (no mascot).
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const oq = E.outQuint, io = E.inOut, bk = E.back, inC = k => k * k * k;
  const CY = '#33ccff', BLUE = '#1f7cf0', INK = '#17181d', ACC = '#1a9be0', RED = '#e8463c';
  const CSS = `
  .wz { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; color:${INK}; background: radial-gradient(85% 60% at 50% 42%, #fbfcfe 0%, #eceff4 55%, #dde1e9 100%); }
  .wz .z-abs { position:absolute; box-sizing:border-box; }
  .wz .z-world { position:absolute; left:0; top:0; transform-origin:0 0; }
  .wz .z-w { position:absolute; border-radius:56px; background: linear-gradient(170deg,#fff,#f0f2f6); box-shadow: 0 14px 0 #c8ccd5, 0 34px 60px rgba(30,34,55,.2); overflow:hidden; }
  .wz .z-b { position:absolute; border-radius:56px; background: linear-gradient(170deg,#1f2026,#0d0e11); box-shadow: 0 14px 0 #000, 0 34px 60px rgba(10,12,22,.35); color:#fff; overflow:hidden; }
  .wz .z-phone { position:absolute; width:600px; height:1240px; border-radius:96px; background:#0d0d10; box-shadow: 0 0 0 10px #dcdee3, 0 0 0 12px #b8bbc3, 0 40px 80px rgba(20,22,35,.3); }
  .wz .z-scr { position:absolute; inset:18px; border-radius:80px; overflow:hidden; background:#f2f3f0; }
  .wz .z-cap { position:absolute; left:0; right:0; text-align:center; font-weight:700; letter-spacing:-.035em; line-height:1.08; white-space:nowrap; z-index:60; }
  .wz .z-cap .w { display:inline-block; margin:0 .11em; }
  `;
  // ---- original alert icons (not Waze artwork)
  const ICON = {
    acc: c => `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="2" y="2" width="60" height="60" rx="18" fill="${c || '#ff8a1f'}"/><path d="M32 13 54 50H10Z" fill="#fff"/><rect x="29.5" y="25" width="5" height="14" rx="2.5" fill="${c || '#ff8a1f'}"/><circle cx="32" cy="44" r="3" fill="${c || '#ff8a1f'}"/></svg>`,
    jam: () => `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="2" y="2" width="60" height="60" rx="18" fill="${RED}"/><rect x="14" y="26" width="36" height="16" rx="6" fill="#fff"/><path d="M19 26l5-9h16l5 9" fill="#fff"/><circle cx="22" cy="44" r="4" fill="${RED}"/><circle cx="42" cy="44" r="4" fill="${RED}"/></svg>`,
    work: () => `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="2" y="2" width="60" height="60" rx="18" fill="#ffc21a"/><path d="M32 12 44 50H20Z" fill="#fff"/><path d="M24.5 36h15M27 28h10" stroke="#ffc21a" stroke-width="4"/></svg>`,
    cop: () => `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="2" y="2" width="60" height="60" rx="18" fill="#3a6df0"/><path d="M32 12l17 6v12c0 11-7 18-17 22-10-4-17-11-17-22V18Z" fill="#fff"/><path d="M32 22l3 6.5 7 .8-5.2 4.7 1.5 7L32 37.5 25.7 41l1.5-7-5.2-4.7 7-.8Z" fill="#3a6df0"/></svg>`,
  };

  SCENES.waze = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'wz', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const F = [];
    const W = el(R, 'z-world', { zIndex: 5 });
    const slab = (x, y, w, hh, dark, html = '') => el(W, dark ? 'z-b' : 'z-w', { left: x + 'px', top: y + 'px', width: w + 'px', height: hh + 'px' }, html);

    // ---- stage slabs around the phone (fade in on the pull back)
    const DEC = [[-160, 300, 340, 340, 0], [-160, 690, 340, 520, 1], [-160, 1260, 340, 340, 0], [890, 300, 340, 340, 1], [890, 1430, 340, 340, 0], [240, -120, 600, 380, 0], [240, 1640, 600, 300, 1], [-160, -120, 340, 340, 1], [890, -120, 340, 340, 0]].map(([x, y, w, hh, d]) => slab(x, y, w, hh, d));
    const SPD = slab(890, 690, 340, 340, 0, `<div style="position:absolute;left:34px;top:30px;font-size:24px;font-weight:700;color:#8a8f99">VITESSE</div><div class="v" style="position:absolute;left:30px;top:66px;font-size:130px;font-weight:800;letter-spacing:-.04em">0</div><div style="position:absolute;left:36px;top:230px;font-size:26px;color:#8a8f99">km/h</div><div style="position:absolute;right:30px;bottom:30px;width:110px;height:110px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 12px ${RED};display:grid;place-items:center;font-size:44px;font-weight:800">50</div>`);
    const SPV = SPD.querySelector('.v');
    const ALR = slab(890, 1080, 340, 300, 1, `<div style="position:absolute;left:34px;top:32px;font-size:24px;font-weight:700;color:#8d9099">ALERTES</div><div style="position:absolute;left:30px;top:84px;display:flex;gap:14px"><img src="${rel('assets/real/bump.png')}" style="width:84px;height:84px"><img src="${rel('assets/real/report.png')}" style="width:96px;height:96px;margin-top:-6px"></div><div style="position:absolute;left:34px;top:196px;font-size:28px;font-weight:600">Signalés en direct</div>`);
    const ARV = slab(-160, 1260, 340, 340, 1, `<div style="position:absolute;left:34px;top:32px;font-size:24px;font-weight:700;color:#8d9099">ARRIVÉE</div><div class="a" style="position:absolute;left:30px;top:72px;font-size:100px;font-weight:800;letter-spacing:-.03em">13:53</div><div style="position:absolute;left:34px;top:200px;font-size:30px;font-weight:700;color:#3ddc84">−12 min</div>`);
    DEC[2].style.display = 'none';

    // ---- the phone + map
    const PX = 240, PY = 340;
    const PH = el(W, 'z-phone', { left: PX + 'px', top: PY + 'px' }), SCR = el(PH, 'z-scr');
    const SW = 564, SH = 1204, AX = 282, AY = 820;
    const NS = 'http://www.w3.org/2000/svg', MAP = document.createElementNS(NS, 'svg'); MAP.setAttribute('width', SW); MAP.setAttribute('height', SH); MAP.style.position = 'absolute'; SCR.appendChild(MAP);
    // street network (hand-built, Paris-like): rotated grid + diagonal avenue + boulevards + river + parks
    const a = 12 * Math.PI / 180, U = [Math.cos(a) * 170, Math.sin(a) * 170], V = [-Math.sin(a) * 170, Math.cos(a) * 170];
    const g = (i, j) => [600 + i * U[0] + j * V[0], 100 + i * U[1] + j * V[1]];
    const P = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
    let rnd = 7; const rand = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
    let streets = '', blocks = '';
    for (let j = -4; j < 24; j++) for (let i = -6; i < 12; i++) { if (rand() > .18) streets += P([g(i, j), g(i + 1, j)]); if (rand() > .18) streets += P([g(i, j), g(i, j + 1)]); }
    for (let j = -4; j < 24; j += 1) for (let i = -6; i < 12; i++) if (rand() > .55) { const c = g(i + .5, j + .5); blocks += `<circle cx="${c[0]}" cy="${c[1]}" r="${30 + rand() * 30}" fill="#e3dfd6"/>`; }
    const S0 = g(3, 16), D0 = g(9, 3);
    const ext = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
    const AVE = P([ext(S0, D0, -1.2), ext(S0, D0, 2.2)]), BLV = P([g(-6, 9), g(14, 9)]), BLV2 = P([g(5, -4), g(5, 26)]);
    const RIV = `M-1200 ${g(0, 19)[1] + 400} C 0 ${g(0, 19)[1] + 150}, 800 ${g(0, 20)[1] + 520}, 2600 ${g(0, 19)[1] - 60}`;
    const PARKS = [[g(6.15, 13.15), g(7.85, 13.15), g(7.85, 14.85), g(6.15, 14.85)], [g(-1.85, 4.15), g(0.85, 4.15), g(0.85, 6.85), g(-1.85, 6.85)], [g(7.15, 5.15), g(8.85, 5.15), g(8.85, 6.85), g(7.15, 6.85)]];
    const RA = [S0, D0], RB = [S0, g(3, 11), g(7, 11), g(7, 6), g(9, 6), D0];
    const MG = document.createElementNS(NS, 'g'); MAP.appendChild(MG);
    MG.innerHTML = `<rect x="-3000" y="-3000" width="8000" height="9000" fill="#f2f3f0"/>
      ${PARKS.map(p => `<path d="${P(p)}Z" fill="#c8eec6"/>`).join('')}
      <path d="${RIV}" stroke="#a9d3f3" stroke-width="150" fill="none"/>
      <path d="${streets}" stroke="#cbcdcc" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${streets}" stroke="#d9dbd9" stroke-width="23" fill="none" stroke-linecap="round"/>
      ${[BLV, BLV2].map(d => `<path d="${d}" stroke="#e6cf87" stroke-width="40" fill="none"/><path d="${d}" stroke="#fde9a5" stroke-width="32" fill="none"/>`).join('')}
      <path d="${AVE}" stroke="#e8b85f" stroke-width="48" fill="none"/><path d="${AVE}" stroke="#ffd36e" stroke-width="40" fill="none"/>
      <text x="${g(5.3, 7.5)[0]}" y="${g(5.3, 7.5)[1]}" font-size="22" font-family="Inter" font-weight="600" fill="#7b7e80" transform="rotate(${102} ${g(5.3, 7.5)[0]} ${g(5.3, 7.5)[1]})">Bd de Sébastopol</text>
      <text x="${g(0, 8.75)[0]}" y="${g(0, 8.75)[1]}" font-size="22" font-family="Inter" font-weight="600" fill="#7b7e80" transform="rotate(12 ${g(0, 8.75)[0]} ${g(0, 8.75)[1]})">Rue de Rivoli</text>
      <path id="ra0" d="${P(RA)}" stroke="#1557b8" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="ra1" d="${P(RA)}" stroke="${BLUE}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path id="rj0" d="${P([ext(S0, D0, .3), ext(S0, D0, .72)])}" stroke="#9e1d16" stroke-width="34" fill="none" stroke-linecap="round"/><path id="rj1" d="${P([ext(S0, D0, .3), ext(S0, D0, .72)])}" stroke="${RED}" stroke-width="24" fill="none" stroke-linecap="round"/>
      <path id="rb0" d="${P(RB)}" stroke="#1557b8" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="rb1" d="${P(RB)}" stroke="${BLUE}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g id="fl" transform="translate(${D0[0]} ${D0[1]})"><circle r="26" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-6 12V-16l18 7-18 7" fill="${INK}"/></g>
      <g id="al" transform="translate(${ext(S0, D0, .52)[0]} ${ext(S0, D0, .52)[1]})"><g id="ali"><path d="M0 0l-16-22h32Z" fill="#ff8a1f"/><g transform="translate(-40 -104)"><svg width="80" height="80">${ICON.acc()}</svg></g></g></g>`;
    const $ = id => MG.querySelector('#' + id);
    const RA0 = $('ra0'), RA1 = $('ra1'), RJ0 = $('rj0'), RJ1 = $('rj1'), RB0 = $('rb0'), RB1 = $('rb1'), ALI = $('ali'), FLG = $('fl');
    const LA = RA1.getTotalLength(), LJ = RJ1.getTotalLength(), LB = RB1.getTotalLength();
    [[RA0, RA1, LA], [RJ0, RJ1, LJ], [RB0, RB1, LB]].forEach(([p, q, L]) => { p.style.strokeDasharray = q.style.strokeDasharray = L; });
    // route B geometry for driving
    const segs = []; let acc = 0; for (let i = 0; i < RB.length - 1; i++) { const p = RB[i], q = RB[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]); segs.push({ p, q, L, a: acc }); acc += L; }
    const at = d => { d = clamp(d, 0, acc - .01); const sg = segs.find(z => d < z.a + z.L) || segs[segs.length - 1], k = (d - sg.a) / sg.L; return [lerp(sg.p[0], sg.q[0], k), lerp(sg.p[1], sg.q[1], k)]; };
    const head = d => { const p = at(d - 40), q = at(d + 90); return Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; };
    const hA = Math.atan2(D0[1] - S0[1], D0[0] - S0[0]) * 180 / Math.PI;
    // arrow (original design: white chevron in a blue disc)
    const ARW = el(SCR, 'z-abs', { left: (AX - 48) + 'px', top: (AY - 48) + 'px', width: '96px', height: '96px', borderRadius: '50%', background: 'rgba(160,166,172,.35)', zIndex: 5, display: 'grid', placeItems: 'center' },
      `<img src="${rel('assets/real/arrow.png')}" style="width:84px;display:block;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))">`);
    // screen UI (original, Waze-like layout)
    const TOP = el(SCR, 'z-abs', { left: '22px', right: '22px', top: '80px', height: '150px', borderRadius: '36px', background: '#1d2f45', color: '#fff', display: 'flex', alignItems: 'center', gap: '22px', padding: '0 28px', zIndex: 6 });
    const TOPI = el(TOP, 'z-abs', { position: 'relative', width: '74px', height: '74px', flex: 'none' }), TOPT = el(TOP, 'z-abs', { position: 'relative' });
    const BOT = el(SCR, 'z-abs', { left: '0', right: '0', bottom: '0', height: '210px', borderRadius: '44px 44px 0 0', background: '#fff', boxShadow: '0 -10px 30px rgba(0,0,0,.12)', zIndex: 6 });
    const ETA = el(BOT, 'z-abs', { left: '40px', top: '40px', fontSize: '64px', fontWeight: 800, letterSpacing: '-.03em', fontVariantNumeric: 'tabular-nums' });
    const ETS = el(BOT, 'z-abs', { left: '42px', top: '122px', fontSize: '26px', color: '#7a808b', fontWeight: 600 });
    el(BOT, 'z-abs', { right: '40px', top: '58px', width: '96px', height: '96px', borderRadius: '50%', background: '#f1f3f6', display: 'grid', placeItems: 'center', fontSize: '40px', color: '#7a808b' }, '×');
    const ALC = el(SCR, 'z-abs', { left: '22px', right: '22px', top: '250px', height: '120px', borderRadius: '30px', background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.15)', display: 'flex', alignItems: 'center', gap: '20px', padding: '0 22px', zIndex: 7 },
      `<div style="width:26px;height:26px;border-radius:50%;background:${RED};flex:none;margin:0 14px 0 10px;box-shadow:0 0 0 8px rgba(232,70,60,.2)"></div><div><b style="font-size:30px;display:block">Gros bouchon</b><span style="font-size:23px;color:#7a808b">à 1,2 km · +12 min</span></div>`);
    const RRC = el(SCR, 'z-abs', { left: '22px', right: '22px', bottom: '230px', height: '300px', borderRadius: '40px', background: '#fff', boxShadow: '0 16px 40px rgba(0,0,0,.2)', zIndex: 7, padding: '30px 32px' },
      `<div style="font-size:24px;font-weight:700;color:#7a808b">ITINÉRAIRE PLUS RAPIDE</div><b style="display:block;font-size:60px;letter-spacing:-.03em;color:#16a34a;margin-top:4px;white-space:nowrap">−12 min</b><div style="font-size:25px;color:#7a808b;white-space:nowrap">par le Bd de Sébastopol</div>`);
    const GO = el(RRC, 'z-abs', { left: '32px', right: '32px', bottom: '28px', height: '76px', borderRadius: '38px', background: CY, color: '#05324a', display: 'grid', placeItems: 'center', fontSize: '30px', fontWeight: 800 }, 'Y aller');
    const ARR = el(SCR, 'z-abs', { left: '22px', right: '22px', top: '80px', height: '150px', borderRadius: '36px', background: '#16a34a', color: '#fff', display: 'flex', alignItems: 'center', gap: '20px', padding: '0 30px', zIndex: 8, fontSize: '38px', fontWeight: 800 }, `<svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Tu es arrivé · 13:53`);
    const TAPC = el(SCR, 'z-abs', { width: '90px', height: '90px', borderRadius: '50%', background: 'rgba(0,0,0,.18)', zIndex: 9 });
    const REAL = el(SCR, 'z-abs', { left: '0', top: '0', width: SW + 'px', zIndex: 10 }, `<img src="${rel('assets/real/screen.jpg')}" style="width:100%;display:block">`);
    const RPT = el(SCR, 'z-abs', { right: '10px', top: '600px', width: '128px', zIndex: 6 }, `<img src="${rel('assets/real/report.png')}" style="width:100%;display:block">`);
    const BAN = el(SCR, 'z-abs', { left: '10px', right: '10px', top: '640px', zIndex: 7 }, `<img src="${rel('assets/real/banner.png')}" style="width:100%;display:block">`);
    const RA_Y = 546;
    const hm = m => `${Math.floor(m / 60)}:${String(Math.round(m % 60)).padStart(2, '0')}`;

    F.push(t => {
      // map camera: before reroute heading along A, zoom out to show the jam; after: drive route B
      const dr = prog(t, T.go + .3, T.arrive - T.go - .3, io), d = dr * acc, pos = t < T.go + .3 ? S0 : at(d);
      let hd = t < T.go + .3 ? hA : head(d);
      const z = t < T.jam ? lerp(1.15, .9, prog(t, .6, 2, oq)) : t < T.go + .3 ? lerp(.9, .55, prog(t, T.jam, .9, io)) : lerp(.55, .85, prog(t, T.go + .3, 1, io));
      const ahead = t < T.go + .3 ? prog(t, T.jam, .9, io) * 0 : 0;
      MG.setAttribute('transform', `translate(${AX} ${AY - lerp(0, 260, prog(t, T.jam, .9, io) * (1 - prog(t, T.go + .3, .8, io)))}) rotate(${-90 - hd}) scale(${z}) translate(${-pos[0]} ${-pos[1]})`);
      ALI.style.display = 'none';
      FLG.setAttribute('transform', `translate(${D0[0]} ${D0[1]}) rotate(${90 + hd}) scale(${1 / z})`);
      // routes
      const ra = prog(t, T.late + 1.3, .9, io), rbOut = prog(t, T.go + .1, .5);
      [RA0, RA1].forEach(p => { p.style.strokeDashoffset = LA * (1 - ra); p.style.opacity = 1 - rbOut * .75; }); RA1.style.stroke = rbOut > .5 ? '#9aa3b0' : BLUE; RA0.style.stroke = rbOut > .5 ? '#7d8693' : '#1557b8';
      const rj = prog(t, T.jam, .8, io); [RJ0, RJ1].forEach(p => { p.style.strokeDashoffset = LJ * (1 - rj); p.style.opacity = 1 - rbOut * .6; });
      const rb = prog(t, T.go, .9, io); [RB0, RB1].forEach(p => { p.style.strokeDashoffset = LB * (1 - rb); });
      // arrow
      const ak = prog(t, .1, .5, bk); ARW.style.transform = `scale(${clamp(ak, 0, 1.2)})`;
      // top instruction
      TOP.style.opacity = prog(t, T.late + 1.3, .4); const turn = t < T.go + .3 ? ['↑', '1,2 km', 'Bd de Sébastopol'] : d < segs[1].a ? ['↑', Math.max(50, Math.round((segs[1].a - d) / 2.4 / 10) * 10) + ' m', 'puis à droite'] : d < segs[2].a ? ['→', Math.max(50, Math.round((segs[2].a - d) / 2.4 / 10) * 10) + ' m', 'Rue Réaumur'] : ['↑', '300 m', 'Destination'];
      TOPI.innerHTML = `<div style="width:74px;height:74px;border-radius:20px;background:rgba(255,255,255,.12);display:grid;place-items:center;font-size:48px;font-weight:800">${turn[0]}</div>`;
      TOPT.innerHTML = `<b style="font-size:46px;display:block;letter-spacing:-.02em">${turn[1]}</b><span style="font-size:24px;opacity:.75">${turn[2]}</span>`;
      ARR.style.display = t > T.arrive ? 'flex' : 'none'; ARR.style.transform = `translateY(${(1 - prog(t, T.arrive, .45, bk)) * -40}px)`;
      // real home screen → tap "Travail" → navigation
      const rf = prog(t, T.late + 1.1, .45, io); REAL.style.display = rf < 1 ? '' : 'none'; REAL.style.opacity = 1 - rf; REAL.style.transform = `scale(${1 + rf * .04})`;
      ARW.style.top = (lerp(RA_Y, AY, prog(t, T.late + 1.1, .6, io)) - 48) + 'px'; ARW.style.zIndex = rf > 0 ? 5 : 11; ARW.style.opacity = t < .1 ? 0 : 1;
      RPT.style.opacity = prog(t, T.late + 1.5, .4); RPT.style.transform = `scale(${clamp(prog(t, T.late + 1.5, .45, bk), 0, 1.2)})`;
      const bn = prog(t, T.go + 1.6, .45, bk), bo = prog(t, T.wide + .9, .3); BAN.style.display = bn > 0 && bo < 1 ? '' : 'none'; BAN.style.transform = `scale(${clamp(bn, 0, 1.15)})`; BAN.style.opacity = 1 - bo;
      // ETA
      BOT.style.transform = `translateY(${(1 - prog(t, T.late + 1.4, .5, oq)) * 100}%)`;
      const eta = lerp(14 * 60 + 5, 13 * 60 + 53, prog(t, T.go + .3, .8, io)); ETA.textContent = hm(eta); ETA.style.color = t > T.go + .4 ? '#16a34a' : INK;
      ETS.textContent = t < T.go + .4 ? '29 min · 14 km' : '17 min · 12 km';
      // alert card + reroute card
      const ac = prog(t, T.jam + .7, .45, bk), ao = prog(t, T.found - .2, .3); ALC.style.display = ac > 0 && ao < 1 ? 'flex' : 'none'; ALC.style.transform = `translateY(${(1 - clamp(ac, 0, 1)) * -30}px) scale(${lerp(.9, 1, clamp(ac, 0, 1))})`; ALC.style.opacity = clamp(ac * 2) * (1 - ao);
      const rc = prog(t, T.found, .5, oq), ro = prog(t, T.go + .2, .4, io); RRC.style.display = rc > 0 && ro < 1 ? '' : 'none'; RRC.style.transform = `translateY(${(1 - rc) * 120 + ro * 140}%)`;
      GO.style.transform = `scale(${1 - .06 * Math.sin(Math.PI * prog(t, T.go - .15, .25))})`;
      const tp0 = prog(t, T.late + .8, .35); const tp = tp0 > 0 && tp0 < 1 ? tp0 : prog(t, T.go - .2, .35); const tx = tp0 > 0 && tp0 < 1 ? [314, 920] : [282, SH - 296]; TAPC.style.display = tp > 0 && tp < 1 ? '' : 'none'; TAPC.style.left = (tx[0] - 45) + 'px'; TAPC.style.top = (tx[1] - 45) + 'px'; TAPC.style.transform = `scale(${.5 + tp * .8})`; TAPC.style.opacity = 1 - tp;
      // speed widget
      const sp = t < T.go + .3 ? 0 : t > T.arrive ? Math.max(0, 47 * (1 - prog(t, T.arrive - .2, .6))) : 38 + Math.sin(t * 1.7) * 6; SPV.textContent = Math.round(sp);
    });

    // ---- camera: starts inside the arrow, pulls out to the phone, pulls back among the slabs, dives into the arrow
    const AWX = PX + 18 + AX, AWY = PY + 18 + AY;
    const C = (x, y, s) => ({ x, y, s });
    const CK = [[0, C(AWX, PY + 18 + RA_Y, 4.2)], [1.5, C(540, 960, 1.18), oq], [T.wide, C(540, 960, 1.18)], [T.wide + 1, C(540, 1000, .7)], [T.arrive - .3, C(540, 1000, .7)], [T.arrive + .5, C(540, 960, 1.18)], [T.end, C(540, 960, 1.18)], [T.end + .8, C(AWX, AWY, 3.4), inC]];
    F.push(t => { const c = kfo(t, CK), dx = Math.sin(t * .45) * 5, dy = Math.cos(t * .38) * 5;
      W.style.transform = `translate(${540 + dx}px, ${1090 + dy}px) perspective(2600px) rotateX(4deg) scale(${c.s}) translate(${-c.x}px, ${-c.y}px)`;
      const sk = prog(t, T.wide, .8, oq) * (1 - prog(t, T.arrive - .3, .6)); [...DEC, SPD, ALR, ARV].forEach((d, i) => { d.style.opacity = .25 + .75 * sk; });
      ALR.style.transform = SPD.style.transform = ARV.style.transform = `translateY(${(1 - sk) * 30}px)`; });

    const BAND = el(R, 'z-abs', { left: '0', right: '0', top: '0', height: '480px', background: 'linear-gradient(180deg, #f4f6f9 0%, rgba(244,246,249,.94) 52%, rgba(244,246,249,0))', zIndex: 50 });

    // ---- end: the arrow disc floods the screen in Waze cyan → official icon + name
    const FILL = el(R, 'z-abs', { left: '440px', top: '980px', width: '200px', height: '200px', borderRadius: '50%', background: CY, zIndex: 52 });
    const ICO = el(R, 'z-abs', { left: '390px', top: '560px', width: '300px', height: '300px', borderRadius: '70px', background: CY, boxShadow: '0 30px 60px rgba(0,60,90,.35), inset 0 0 0 4px rgba(255,255,255,.35)', zIndex: 53, display: 'grid', placeItems: 'center' }, `<svg viewBox="0 0 40 40" width="170" height="170"><path d="M20 4 33 34 20 27 7 34Z" fill="#fff"/></svg>`);
    const NAME = el(R, 'z-abs', { left: '0', right: '0', top: '910px', textAlign: 'center', fontSize: '120px', fontWeight: 800, letterSpacing: '-.04em', color: '#fff', zIndex: 53 }, 'Waze');
    const PILL = el(R, 'z-abs', { left: '50%', top: '1330px', padding: '0 40px', height: '96px', lineHeight: '96px', borderRadius: '48px', background: '#fff', color: '#05324a', fontSize: '38px', fontWeight: 800, whiteSpace: 'nowrap', zIndex: 53 }, 'Gratuit sur iPhone et Android');
    const NOTE = el(R, 'z-abs', { left: '0', right: '0', bottom: '60px', textAlign: 'center', fontSize: '22px', color: 'rgba(255,255,255,.7)', zIndex: 53 }, 'Création non officielle');
    F.push(t => {
      const f = prog(t, T.end + .5, .55, k => k * k); FILL.style.display = f > 0 ? '' : 'none'; FILL.style.transform = `scale(${f * 13})`; BAND.style.opacity = 1 - prog(t, T.end + .4, .3);
      const ik = prog(t, T.end + 1.0, .6, bk); ICO.style.display = ik > 0 ? 'grid' : 'none'; ICO.style.transform = `scale(${clamp(ik, 0, 1.15)})`;
      const nk = prog(t, T.end + 1.3, .5, oq); NAME.style.opacity = nk; NAME.style.transform = `translateY(${(1 - nk) * 30}px)`; NAME.style.filter = nk < 1 ? `blur(${(1 - nk) * 12}px)` : 'none';
      const pk = prog(t, T.end + 2.3, .45, bk); PILL.style.display = pk > 0 ? '' : 'none'; PILL.style.transform = `translateX(-50%) scale(${clamp(pk, 0, 1.2)})`; NOTE.style.opacity = prog(t, T.end + 1.5, .5);
    });

    // ---- captions
    const cap = (words, y, size, a, b, light) => {
      const c = el(R, 'z-cap', { top: y + 'px', fontSize: size + 'px', color: light ? '#fff' : INK });
      const W2 = words.map(w => { const ac = w.startsWith('^'), x = w.replace(/^\^/, ''); const sp = h('span', 'w', c, x); if (ac) sp.style.color = light ? '#05324a' : ACC; return sp; });
      const at2 = i => Array.isArray(a) ? a[Math.min(i, a.length - 1)] + (i >= a.length ? (i - a.length + 1) * .09 : 0) : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at2(0) - .05 || out >= 1 ? 'none' : ''; if (c.style.display) return;
        W2.forEach((sp, i) => { const k = prog(t, at2(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 26 - out * 18}px)`; }); };
    };
    const Y1 = 150, Y2 = 262;
    const CAPS = [
      cap(['Lundi,', '^13 h 36.'], Y1, 96, [T.open, T.open + .35], T.late - .1),
      cap(['Tu', 'es', '^en', '^retard.'], Y1, 96, T.late, T.jam - .1),
      cap(['Un', '^bouchon'], Y1, 96, T.jam + .5, T.found - .1), cap(['devant', 'toi.'], Y2, 96, T.jam + .8, T.found - .1),
      cap(['Waze', '^le', '^voit'], Y1, 96, T.found + .1, T.go + .4), cap(['avant', 'toi.'], Y2, 96, T.found + .4, T.go + .4),
      cap(['^12', '^minutes'], Y1, 96, T.go + .6, T.wide), cap(['gagnées.'], Y2, 96, T.go + .9, T.wide),
      cap(['Ralentisseurs,', 'bouchons…'], Y1, 86, T.wide + .2, T.arrive - .2), cap(['^en', '^temps', '^réel.'], Y2 - 6, 86, T.wide + .7, T.arrive - .2),
      cap(['À', 'l’heure.'], Y1, 96, T.arrive + .2, T.end + .4), cap(['^Pour', '^une', '^fois.'], Y2, 96, T.arrive + .6, T.end + .4),
      cap(['Conduis', '^malin.'], 1140, 80, T.end + 1.7, D + 5, true),
    ];
    return t => { F.forEach(f => f(t)); CAPS.forEach(f => f(t)); };
  };
})();
