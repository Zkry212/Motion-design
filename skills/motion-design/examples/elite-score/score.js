// Élite Maillot — "Le score". Trois Coups look (light stage, black slabs, blur-in captions, one accent word), one
// continuous shot, a mechanic never used before: the offer IS a football score. The SCOREBOARD is the anchor:
// a dot → a black capsule → the scoreboard (ACHETÉS 0 – 0 OFFERTS, live clock) "Coup d'envoi." → each jersey is a
// goal: it flies into the net, the net bulges, the left digit rolls 1, 2, 3 and the jersey settles in a slot under the
// board (Real, Barça, Paris) → "19,99 € pièce." → the clock rolls to 90' "90e minute…" → the fourth official's LED
// board slides in, "+1" "Temps additionnel." → the board flips into the OM jersey, OFFERT, the right digit rolls 1 →
// "Score final : 3 – 1." → the jerseys fly into the scoreboard, its black glass fills the screen → logo, url, bio.
(() => {
  const { SCENES, h, clamp, lerp, E, prog, rel } = window.MOTION;
  const IMG = f => rel('assets/img/' + f);
  const oq = E.outQuint, io = E.inOut, bk = E.back;
  const ACC = '#4f5df0', INK = '#17181d', TEAL = '#5ce1e6', NAVY = '#0b1630', LED = '#46ff7e';
  const CSS = `
  .sc { position:absolute; inset:0; overflow:hidden; font-family: Inter, system-ui, sans-serif; color:${INK}; background: radial-gradient(85% 60% at 50% 42%, #fbfbfe 0%, #eceef5 55%, #dcdfea 100%); }
  .sc .s-abs { position:absolute; box-sizing:border-box; }
  .sc .s-blk { position:absolute; left:0; top:0; background: linear-gradient(170deg, #202127, #0c0d10); border-radius:60px; box-shadow: 0 16px 0 #000, 0 40px 70px rgba(15,18,35,.35); color:#fff; }
  .sc .s-wht { position:absolute; left:0; top:0; background: linear-gradient(170deg, #ffffff, #f0f1f6); border-radius:48px; box-shadow: 0 14px 0 #c9ccd6, 0 34px 60px rgba(30,34,60,.2); }
  .sc .s-wht .im { position:absolute; inset:46px 40px 40px; background: center/contain no-repeat; }
  .sc .s-dg { position:absolute; top:70px; width:150px; height:190px; overflow:hidden; font-size:190px; line-height:190px; font-weight:800; text-align:center; letter-spacing:-.04em; }
  .sc .s-dg > div { position:absolute; left:0; right:0; top:0; }
  .sc .s-dg > div > b { display:block; height:190px; }
  .sc .s-lb { position:absolute; top:38px; font-size:24px; font-weight:700; letter-spacing:.14em; color:#8b8f9c; }
  .sc .s-pill { position:absolute; left:0; top:0; padding:0 26px; height:64px; line-height:64px; border-radius:32px; background:#fff; color:${INK}; font-size:32px; font-weight:800; white-space:nowrap; box-shadow: 0 10px 26px rgba(30,34,60,.22); }
  .sc .s-cap { position:absolute; left:0; right:0; text-align:center; font-weight: 700; letter-spacing: -.035em; line-height: 1.08; white-space: nowrap; z-index: 60; }
  .sc .s-cap .w { display:inline-block; margin: 0 .11em; }
  `;
  const GO = [['real.png', 'Real Madrid'], ['barca.png', 'FC Barcelone'], ['psg.png', 'Paris SG'], ['om.png', 'Marseille']];
  const SLX = [195, 425, 655, 885];

  SCENES.score = (s, root) => {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const R = h('div', 'sc', root), T = s.t, D = s.duration;
    const el = (par, cls, css = {}, html = '') => { const e = h('div', cls, par, html); Object.assign(e.style, css); return e; };
    const kfo = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [t0, a, e2] = K[i - 1], [t1, b] = K[i], k = (e2 || io)((t - t0) / (t1 - t0)), o = {}; for (const p in a) o[p] = lerp(a[p], b[p] ?? a[p], k); return o; } return K[K.length - 1][1]; };
    const F = [];
    const G = [T.g1, T.g2, T.g3];

    // ---- goal net (behind the flying jerseys)
    const NET = el(R, 's-abs', { left: '110px', top: '1080px', width: '860px', height: '660px', zIndex: 4 });
    NET.innerHTML = `<svg viewBox="0 0 860 660" width="860" height="660"><defs><pattern id="nt" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H44M0 0V44" stroke="#b9bdcc" stroke-width="3" fill="none"/></pattern><radialGradient id="nf"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="nm"><rect width="860" height="660" fill="url(#nf)"/></mask></defs><rect width="860" height="660" fill="url(#nt)" mask="url(#nm)"/><path d="M40 650V40H820V650" stroke="#fff" stroke-width="22" fill="none" stroke-linejoin="round" style="filter:drop-shadow(0 8px 10px rgba(30,34,60,.25))"/></svg>`;
    F.push(t => { const k = prog(t, T.g1 - .5, .5, oq), o = prog(t, T.tous - .3, .4); NET.style.display = k > 0 && o < 1 ? '' : 'none'; NET.style.opacity = k * (1 - o);
      let b = 0; G.forEach(g => { const x = t - (g + .42); if (x > 0 && x < .5) b = Math.max(b, Math.sin(x / .5 * Math.PI) * (1 - x / .5)); });
      NET.style.transform = `scale(${lerp(.92, 1, k) + b * .06}, ${lerp(.92, 1, k) + b * .04})`; });

    // ---- the jerseys (3 goals + the offered one)
    const CARD = GO.map(([im]) => { const c = el(R, 's-wht', { width: '520px', height: '620px', zIndex: 20 }); el(c, 'im', { backgroundImage: `url(${IMG(im)})` }); return c; });
    const PRICE = GO.map((_, i) => el(R, 's-pill', { zIndex: 22, background: i === 3 ? TEAL : '#fff', color: i === 3 ? NAVY : INK }, i === 3 ? 'OFFERT' : '19,99 €'));
    const slotY = () => 0;
    F.push(t => {
      for (let i = 0; i < 3; i++) {
        const g = G[i], fl = prog(t, g, .45, bk), sh = prog(t, g + 1.15, .55, io), fin = prog(t, T.final, .7, io), fly = prog(t, T.end + i * .06, .45, io);
        const on = fl > 0 && fly < 1; CARD[i].style.display = on ? '' : 'none'; if (!on) { PRICE[i].style.display = 'none'; continue; }
        const sy = lerp(905, 1330, fin), x = lerp(540, SLX[i], sh), y = lerp(lerp(2400, 1410, fl), sy, sh);
        const sc = lerp(1, .4, sh) * (1 - fly), r = lerp(22 * (i % 2 ? -1 : 1), 0, clamp(fl));
        const xx = lerp(x, 540, fly), yy = lerp(y, lerp(600, 960, fin), fly);
        CARD[i].style.transform = `translate(${xx - 260}px, ${yy - 310}px) rotate(${r}deg) scale(${sc})`;
        const pk = prog(t, T.tous + .25 + i * .12, .4, bk); PRICE[i].style.display = pk > 0 && fly < 1 ? '' : 'none';
        PRICE[i].style.transform = `translate(${xx}px, ${yy + 150}px) translate(-50%, -50%) scale(${clamp(pk, 0, 1.2) * (1 - fly)})`;
      }
      // the offered one: appears as the back of the +1 board, then settles in slot 4
      const sh = prog(t, T.offert + .85, .55, io), fin = prog(t, T.final, .7, io), fly = prog(t, T.end + .18, .45, io), on = t > T.offert + .25 && fly < 1;
      CARD[3].style.display = on ? '' : 'none';
      if (on) { const ff = prog(t, T.offert, .55, io), a = ff < .5 ? 0 : lerp(-90, 0, (ff - .5) * 2), sy = lerp(905, 1330, fin);
        const x = lerp(540, SLX[3], sh), y = lerp(1410, sy, sh), sc = lerp(1, .4, sh) * (1 - fly); const xx = lerp(x, 540, fly), yy = lerp(y, lerp(600, 960, fin), fly);
        CARD[3].style.transform = `translate(${xx - 260}px, ${yy - 310}px) perspective(1600px) rotateY(${a}deg) scale(${sc})`; CARD[3].style.boxShadow = `0 14px 0 #c9ccd6, 0 0 0 ${8 / Math.max(sc, .3)}px ${TEAL}, 0 34px 60px rgba(30,34,60,.2)`;
        const pk = prog(t, T.offert + .5, .4, bk); PRICE[3].style.display = pk > 0 && fly < 1 ? '' : 'none'; PRICE[3].style.transform = `translate(${xx}px, ${yy + lerp(330, 150, sh)}px) translate(-50%, -50%) scale(${clamp(pk, 0, 1.2) * lerp(1.4, 1, sh) * (1 - fly)})`; }
      else PRICE[3].style.display = 'none';
    });

    // ---- fourth official's LED board "+1"
    const BRD = el(R, 's-blk', { width: '560px', height: '360px', borderRadius: '40px', zIndex: 21, background: 'linear-gradient(170deg,#15161a,#050506)', boxShadow: '0 0 0 10px #2a2c33, 0 16px 0 #000, 0 40px 70px rgba(15,18,35,.35)' },
      `<div style="position:absolute;left:0;right:0;top:34px;text-align:center;font-size:26px;font-weight:700;letter-spacing:.16em;color:#ffb347">TEMPS ADDITIONNEL</div>
       <div class="pl" style="position:absolute;left:0;right:0;top:78px;text-align:center;font-size:230px;line-height:240px;font-weight:800;color:${LED};text-shadow:0 0 30px ${LED},0 0 70px rgba(70,255,126,.6);-webkit-mask:radial-gradient(circle,#000 58%,transparent 62%) 0 0/11px 11px">+1</div>`);
    el(BRD, 's-abs', { left: '50%', bottom: '-150px', width: '40px', height: '150px', marginLeft: '-20px', background: 'linear-gradient(90deg,#3a3c44,#1b1c21)', borderRadius: '0 0 12px 12px', zIndex: -1 });
    F.push(t => { const k = prog(t, T.added + .5, .6, oq), ff = prog(t, T.offert, .55, io), on = k > 0 && ff < .5; BRD.style.display = on ? '' : 'none'; if (!on) return;
      BRD.style.transform = `translate(${lerp(1300, 540, k) - 280}px, ${1410 - 180}px) perspective(1600px) rotateY(${ff * 180}deg)`; });

    // ---- the SCOREBOARD (anchor)
    const SB = el(R, 's-blk', { width: '880px', height: '300px', zIndex: 30, overflow: 'hidden' });
    const IN = el(SB, 's-abs', { inset: '0' });
    el(IN, 's-lb', { left: '74px' }, 'ACHETÉS'); el(IN, 's-lb', { right: '74px' }, 'OFFERTS');
    const digit = (left) => { const d = el(IN, 's-dg', { left: left + 'px' }), c = el(d, ''); c.innerHTML = Array.from({ length: 10 }, (_, i) => `<b>${i}</b>`).join(''); return c; };
    const DL = digit(70), DR = digit(660);
    el(IN, 's-abs', { left: '0', right: '0', top: '70px', textAlign: 'center', fontSize: '150px', fontWeight: 600, color: 'rgba(255,255,255,.35)' }, '–');
    const CLK = el(IN, 's-abs', { left: '50%', top: '200px', transform: 'translateX(-50%)', padding: '0 22px', height: '56px', lineHeight: '56px', borderRadius: '28px', background: 'rgba(255,255,255,.1)', fontSize: '30px', fontWeight: 700, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' });
    const LIVE = '<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:#ff4d4d;margin-right:12px;vertical-align:middle;box-shadow:0 0 12px #ff4d4d"></span>';
    const FLASH = el(SB, 's-abs', { inset: '0', borderRadius: '60px', boxShadow: `inset 0 0 0 6px ${ACC}, inset 0 0 80px rgba(79,93,240,.6)`, opacity: 0 });
    const SBK = [[.4, { x: 540, y: 960, w: 120, hh: 120, s: 1 }], [.95, { x: 540, y: 960, w: 880, hh: 300, s: 1 }, oq], [T.g1 - .4, { x: 540, y: 960, w: 880, hh: 300, s: 1 }], [T.g1 + .1, { x: 540, y: 600, w: 880, hh: 300, s: 1 }],
      [T.final, { x: 540, y: 600, w: 880, hh: 300, s: 1 }], [T.final + .7, { x: 540, y: 960, w: 880, hh: 300, s: 1.08 }, bk], [T.end + .45, { x: 540, y: 960, w: 880, hh: 300, s: 1.08 }]];
    const DOT = el(R, 's-abs', { left: '528px', top: '948px', width: '24px', height: '24px', borderRadius: '50%', background: INK, zIndex: 31 });
    F.push(t => {
      const dk = prog(t, .1, .3, bk); DOT.style.display = dk > 0 && t < .45 ? '' : 'none'; DOT.style.transform = `scale(${clamp(dk, 0, 1.3)})`;
      const op = prog(t, .38, .2); SB.style.display = op > 0 ? '' : 'none'; if (SB.style.display) return;
      const g = kfo(t, SBK), fill = prog(t, T.end + .45, .7, k => k * k);
      const w = lerp(g.w, 1400, fill), hh = lerp(g.hh, 2200, fill);
      SB.style.width = w + 'px'; SB.style.height = hh + 'px'; SB.style.borderRadius = lerp(g.hh / 2 > 60 ? 60 : g.hh / 2, 0, fill) + 'px';
      SB.style.transform = `translate(${g.x - w / 2}px, ${g.y - hh / 2}px) scale(${lerp(g.s, 1, fill)})`;
      IN.style.opacity = prog(t, .8, .35) * (1 - prog(t, T.end + .35, .3)); IN.style.left = (w - 880) / 2 + 'px'; IN.style.top = (hh - 300) / 2 + 'px'; IN.style.width = '880px'; IN.style.height = '300px'; IN.style.right = 'auto'; IN.style.bottom = 'auto';
      // digits
      const nl = G.reduce((n, gg, i) => n + prog(t, gg + .42, .45, bk), 0), nr = prog(t, T.offert + 1.0, .45, bk);
      DL.style.transform = `translateY(${-nl * 190}px)`; DR.style.transform = `translateY(${-nr * 190}px)`;
      // clock
      const mins = t < 1.1 ? 0 : t < T.added ? lerp(0, 78, clamp((t - 1.1) / (T.added - 1.1))) : lerp(78, 90, prog(t, T.added, .6, io));
      CLK.innerHTML = t > T.final + .2 ? 'FIN DU MATCH' : LIVE + (t > T.added + .7 && t < T.final ? "90'+1" : Math.floor(mins) + "'");
      let fl = 0; [...G.map(x => x + .42), T.offert + 1.0].forEach(x => { const d = t - x; if (d > 0 && d < .7) fl = Math.max(fl, 1 - d / .7); }); FLASH.style.opacity = fl;
    });

    // ---- end card
    const LG = el(R, 's-abs', { left: '170px', top: '620px', width: '740px', zIndex: 45 }, `<img src="${IMG('logo-light.svg')}" style="width:100%;display:block;filter:drop-shadow(0 0 30px rgba(92,225,230,.45))">`);
    const URL = el(R, 's-abs', { left: '50%', top: '1110px', padding: '0 46px', height: '108px', lineHeight: '108px', borderRadius: '54px', background: '#fff', color: NAVY, fontSize: '54px', fontWeight: 800, whiteSpace: 'nowrap', zIndex: 45 }, 'elite-maillot.fr');
    F.push(t => { const lk = prog(t, T.end + 1.1, .7, oq); LG.style.display = lk > 0 ? '' : 'none'; LG.style.opacity = lk; LG.style.transform = `translateY(${(1 - lk) * 40}px) scale(${lerp(.9, 1, lk)})`; LG.style.filter = lk < 1 ? `blur(${(1 - lk) * 14}px)` : 'none';
      const uk = prog(t, T.end + 1.5, .5, bk); URL.style.display = uk > 0 ? '' : 'none'; URL.style.transform = `translateX(-50%) scale(${clamp(uk, 0, 1.2)})`; });

    // ---- captions
    const cap = (words, y, size, a, b, light) => {
      const c = el(R, 's-cap', { top: y + 'px', fontSize: size + 'px', color: light ? '#fff' : INK });
      const W2 = words.map(w => { const ac = w.startsWith('^'), x = w.replace(/^\^/, ''); const sp = h('span', 'w', c, x); if (ac) sp.style.color = light ? TEAL : ACC; return sp; });
      const at = i => Array.isArray(a) ? a[Math.min(i, a.length - 1)] + (i >= a.length ? (i - a.length + 1) * .09 : 0) : a + i * .09;
      return t => { const out = prog(t, b - .25, .25, io); c.style.display = t < at(0) - .05 || out >= 1 ? 'none' : ''; if (c.style.display) return;
        W2.forEach((sp, i) => { const k = prog(t, at(i), .38, oq); sp.style.opacity = clamp(k * 1.8) * (1 - out); sp.style.filter = k < 1 || out > 0 ? `blur(${(1 - k) * 14 + out * 12}px)` : 'none'; sp.style.transform = `translateY(${(1 - k) * 26 - out * 18}px)`; }); };
    };
    const CY = 170, C2 = 285;
    const CAPS = [
      cap(['Coup', '^d’envoi.'], CY, 100, [T.kick, T.kick + .3], T.g1 - .1),
      cap(['Le', 'Real.'], CY, 100, T.g1 + .1, T.g2 - .1), cap(['^1 – 0.'], C2, 100, T.g1 + .5, T.g2 - .1),
      cap(['Le', 'Barça.'], CY, 100, T.g2 + .1, T.g3 - .1), cap(['^2 – 0.'], C2, 100, T.g2 + .5, T.g3 - .1),
      cap(['Paris.'], CY, 100, T.g3 + .1, T.tous - .1), cap(['^3 – 0.'], C2, 100, T.g3 + .5, T.tous - .1),
      cap(['Trois', 'maillots,'], CY, 96, T.tous, T.added - .1), cap(['^19,99 €', 'pièce.'], C2, 96, T.tous + .45, T.added - .1),
      cap(['^90e', 'minute…'], CY, 100, T.added, T.offert - .1), cap(['Temps', '^additionnel.'], C2, 96, T.added + .8, T.offert - .1),
      cap(['Le', '4ème…'], CY, 100, T.offert, T.final - .1), cap(['^offert.'], C2, 100, T.offert + .9, T.final - .1),
      cap(['Score', 'final :'], CY, 100, T.final + .1, T.end + .3), cap(['^3', 'achetés,', '^1', 'offert.'], C2, 92, T.final + .6, T.end + .3),
      cap(['Lien', 'en', '^bio.'], 1330, 92, T.bio, D + 5, true),
    ];
    return t => { F.forEach(f => f(t)); CAPS.forEach(f => f(t)); };
  };
})();
