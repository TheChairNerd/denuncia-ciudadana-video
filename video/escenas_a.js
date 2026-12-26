/* 0 · GANCHO ------------------------------------------------------------ */
{
  const s = scene(0, 'var(--mark)'), t2 = PH[0][1];
  dots(s, '#0b0b0d', 0, 6, .09);
  const d = paper(s, '02', { w: 1500, x: 0, y: 0 });
  const [u, v] = hl(d, 0);
  tl.fromTo(d.wrap, at(d, u - .02, v - .1, 1.32, 540, 480, -5), { ...at(d, u - .02, v - .1, 1.5, 540, 480, -3), duration: 1.4, ease: 'power1.out' }, 0);
  tl.fromTo(d.marks[0], { scaleX: .15 }, { scaleX: 1, duration: .35, ease: 'power2.out' }, 0);
  const tag = el(s, 'strip bInk wht', 'Esta oferta', { left: 40, top: 716, fontSize: 104 });
  const f = fig(s, ['$33', '.443', '.900'], { left: 34, top: 852, fontSize: 212, transformOrigin: '0% 0%' }, 'ink');
  const wh = icon(s, 'silla', { left: 56, top: 1096, width: 250, height: 250, color: '#e11d17' });
  const wt0 = el(s, 'big ink', 'Ayudas técnicas para<br>personas con discapacidad', { left: 326, top: 1127, fontSize: 66, lineHeight: '1.25' });
  tl.fromTo(wh, { x: -30 }, { x: 14, duration: 1.4, ease: 'none' }, 0).fromTo(wh.querySelector('.rueda'), { rotation: -40, svgOrigin: '165 265' }, { rotation: 20, duration: 1.4, ease: 'none' }, 0);
  tl.fromTo(f.e, { scale: .96 }, { scale: 1, duration: 1.1, ease: 'power2.out' }, 0);
  snd('boom', 0, 1); snd('mark', 0, .8);
  const tq = w(0, 3);
  tl.to(d.wrap, { y: '-=1100', rotation: -12, duration: .3, ease: 'power3.in' }, tq - .26);
  tl.to([tag, f.e, wh, wt0], { y: 1300, duration: .28, ease: 'power3.in' }, tq - .24);
  const n = el(s, 'big ink', '15', { left: 0, top: 196, width: 1080, textAlign: 'center', fontSize: 880, letterSpacing: '-.03em' });
  slam(n, tq + .06, { from: 3, amp: 30, s: 'boom' });
  const m = el(s, 'big ink', 'Millones', { left: 0, top: 1010, width: 1080, textAlign: 'center', fontSize: 252 });
  slam(m, w(0, 4) + .05, { from: 1.7, amp: 14 });
  tl.to(n, { scale: 1.05, duration: 1.4, ease: 'none' }, tq + .3);
  const b = el(s, 'strip bRed wht', 'Más barata', { left: 0, top: 800, fontSize: 206, transformOrigin: '50% 50%' });
  b.style.left = '-6px'; b.style.paddingLeft = '60px'; b.style.paddingRight = '90px';
  slam(b, w(0, 7) + .06, { from: 1.8, rot: -7, amp: 24 });
  // y ni siquiera la evaluaron
  const k = el(s, 'fill bInk');
  tl.set(k, { visibility: 'visible' }, t2).fromTo(k, { visibility: 'hidden' }, { visibility: 'visible', duration: .001 }, t2 - .02);
  const q = paper(k, '07', { w: 1700, x: 0, y: 0, ink: true });
  const [a, c] = hl(q, 3);
  tl.fromTo(q.wrap, at(q, .5, .55, .66, 540, 690, 0), { ...at(q, a, c, 1.5, 540, 560, -3), duration: .95, ease: 'expo.out' }, t2);
  tl.to(q.wrap, { ...at(q, a, c, 1.66, 540, 560, -4), duration: 1.4, ease: 'none' }, t2 + .95);
  mark(q, 3, t2 + .3, .4);
  flash(t2, '#e11d17', .9, .3); snd('boom', t2, .8);
  const st = stamp(k, 'No habilitado', 170, '#e11d17', { left: 38, top: 880, background: '#fff' });
  stampIn(st, w(0, 13) + .1, -8, 34);
  const sr = el(k, 'src y', 'Informe de evaluación, p. 2', { left: 50, top: 1262 });
  strip(sr, t2 + .15);
}

/* 1 · APERTURA ---------------------------------------------------------- */
{
  const s = scene(1, 'var(--ink)'), T = S[1], E = S[2];
  markerWipe(T);
  dots(s, '#ffffff', T, E, .06);
  const A = el(s, 'fill');
  // filas de texto en movimiento detrás del título
  const rows = [0, 1, 2, 4, 5, 6].map((r) => {
    const e = el(A, 'big', 'Segovia Segovia Segovia', { left: r % 2 ? -900 : -120, top: 96 + r * 262, fontSize: 262, color: 'transparent' });
    e.style.webkitTextStroke = '3px rgba(255,255,255,.3)';
    tl.fromTo(e, { x: r % 2 ? -140 : 0 }, { x: r % 2 ? 260 : -400, duration: 2.6, ease: 'none' }, T);
    return e;
  });
  const seg = el(A, 'big wht', [...'Segovia'].map((x) => `<span class="g">${x}</span>`).join(''), { left: 34, top: 830, fontSize: 344 });
  tl.fromTo(seg.children, { y: -900, rotation: (i) => (i % 2 ? 14 : -14) }, { y: 0, rotation: 0, duration: .36, ease: 'power4.in', stagger: .035 }, T - .02);
  shake(T + .56, 18); snd('hit', T + .5);
  const ant = el(A, 'strip bYel ink', 'Antioquia', { left: 44, top: 1190, fontSize: 92 });
  strip(ant, T + .62);
  // ayudas técnicas
  const ta = w(1, 5);
  tl.to(rows, { autoAlpha: 0, duration: .2 }, ta - .35);
  tl.to(seg, { y: -606, scale: .52, transformOrigin: '0% 0%', duration: .5, ease: 'expo.inOut' }, ta - .4);
  tl.to(ant, { x: 530, y: -884, scale: .86, duration: .5, ease: 'expo.inOut' }, ta - .4);
  const tiles = [['silla', 50, 430, 560, 'bYel'], ['caminador', 634, 430, 396, 'bWht'], ['muletas', 634, 846, 396, 'bRed']].map(([k, x, y, h, c], i) => {
    const b = el(A, 'a ' + c, null, { left: x, top: y, width: i ? 396 : 560, height: i ? 396 : 812, color: c === 'bRed' ? '#fff' : '#0b0b0d' });
    const ic = icon(b, k, i ? { left: 48, top: 48, width: 300, height: 300 } : { left: 40, top: 34, width: 480, height: 480 });
    tl.fromTo(b, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .36, ease: 'expo.out' }, ta - .1 + i * .13);
    draw(ic, ta + i * .13, .8); snd('tick', ta - .1 + i * .13, 1);
    return { b, ic };
  });
  const rueda = tiles[0].ic.querySelector('.rueda');
  tl.fromTo(tiles[0].ic, { x: -40 }, { x: 24, duration: 3.6, ease: 'none' }, ta);
  tl.fromTo(rueda, { rotation: -60, svgOrigin: '165 265' }, { rotation: 60, duration: 3.6, ease: 'none' }, ta);
  const at1 = el(A, 'big ink', 'Ayudas<br>técnicas', { left: 84, top: 966, fontSize: 124, lineHeight: '1.02' });
  tl.fromTo(at1, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .3, ease: 'power3.out' }, ta + .25);
  // barras 33 vs 49 (alturas proporcionales)
  const tb = w(1, 11) - .1, K = 20.6, base = 1306;
  const F = flood(s, 'var(--paper)', tb, 'left', .4);
  const B = el(s, 'fill');
  tl.fromTo(B, { visibility: 'hidden' }, { visibility: 'visible', duration: .001 }, tb - .1);
  const mp = el(B, 'big ink', 'Mismo<br>proceso,<br>dos<br>ofertas', { left: 84, top: 226, fontSize: 90, lineHeight: '1.06' });
  tl.fromTo(mp, { autoAlpha: 0, x: -200 }, { autoAlpha: 1, x: 0, duration: .4, ease: 'expo.out' }, tb + .1);
  const h1 = 33.4439 * K, h2 = 48.9421 * K;
  const line = el(B, 'a bInk', null, { left: 50, top: base, width: 980, height: 10 });
  tl.fromTo(line, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .4, ease: 'expo.out' }, tb + .1);
  const c1 = el(B, 'a bInk', null, { left: 84, top: base - h1, width: 420, height: h1, transformOrigin: '50% 100%' });
  const c2 = el(B, 'a bRed', null, { left: 576, top: base - h2, width: 420, height: h2, transformOrigin: '50% 100%' });
  const t33 = w(1, 15), t49 = w(1, 25);
  tl.fromTo(c1, { scaleY: 0 }, { scaleY: 1, duration: t33 - tb, ease: 'power1.in' }, tb + .1);
  shake(t33 + .1, 16); snd('hit', t33 + .1);
  const n1 = el(B, 'big wht', '33', { left: 84, top: base - h1 + 40, width: 420, textAlign: 'center', fontSize: 330 });
  slam(n1, t33 + .1, { from: 1.8, amp: 0, s: null });
  const m1 = el(B, 'big wht', 'Millones', { left: 84, top: base - h1 + 390, width: 420, textAlign: 'center', fontSize: 102 });
  tl.fromTo(m1, { autoAlpha: 0 }, { autoAlpha: 1, duration: .1 }, w(1, 16));
  const t20 = w(1, 19);
  tl.fromTo(c2, { scaleY: 0 }, { scaleY: h1 / h2, duration: .5, ease: 'expo.out' }, t20);
  tl.to(c2, { scaleY: 1, duration: .34, ease: 'power4.in' }, t49 - .28);
  snd('riser', t49 - 1.3, .8); snd('boom', t49 + .06, 1); shake(t49 + .06, 30);
  const n2 = el(B, 'big wht', '49', { left: 576, top: base - h2 + 60, width: 420, textAlign: 'center', fontSize: 348 });
  slam(n2, t49 + .08, { from: 2.2, amp: 0, s: null });
  const m2 = el(B, 'big wht', 'Millones', { left: 576, top: base - h2 + 430, width: 420, textAlign: 'center', fontSize: 102 });
  tl.fromTo(m2, { autoAlpha: 0 }, { autoAlpha: 1, duration: .1 }, w(1, 26));
  const l1 = el(B, 'strip bYel ink', 'No habilitada', { left: 84, top: base - 104, fontSize: 60, width: 420, textAlign: 'center' });
  const l2 = el(B, 'strip bInk wht', 'Aceptada', { left: 576, top: base - 104, fontSize: 60, width: 420, textAlign: 'center' });
  strip(l2, w(1, 20)); strip(l1, w(1, 21));
  out(mp, t49 - .05);
  const gap = el(B, 'a', null, { left: 84, top: base - h2, width: 420, height: h2 - h1, border: '9px dashed #0b0b0d', background: 'var(--mark)' });
  tl.fromTo(gap, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .3, ease: 'expo.out' }, t49 + .22);
  const gt = el(gap, 'big ink', '+15', { left: 0, top: 28, width: 402, textAlign: 'center', fontSize: 190 });
  pop(gt, t49 + .34);
}

/* 2 · DOS OFERTAS Y LA DIFERENCIA --------------------------------------- */
{
  const s = scene(2, 'var(--red)', { pre: .3 }), T = S[2], E = S[3];
  push(2, T, 'x', 1);
  // aceptada
  const A = el(s, 'fill'); dots(A, '#0b0b0d', T, T + 6, .12);
  const h = el(A, 'big wht', 'Oferta<br>aceptada', { left: 40, top: 196, fontSize: 226, lineHeight: '.98' });
  slide(h, T - .05, { x: 500 });
  const d = paper(A, '01', { w: 1300, x: -40, y: 800 });
  cite(A, 'Propuesta económica aceptada, p. 2', T + .5, { left: 50, top: 688 }, 'y');
  tl.fromTo(d.wrap, { x: 1200, y: 60, rotation: 9 }, { x: 0, y: 0, rotation: -2.5, duration: .5, ease: 'expo.out' }, T + .25);
  const [u, v] = hl(d, 0), t48 = PH[2][1], t48e = w(2, 4);
  tl.to(d.wrap, { ...at(d, u, v, 1.5, 540, 850, -2.5), duration: .55, ease: 'expo.inOut' }, t48 - .35);
    mark(d, 0, t48, 1.1);
  tl.to(d.wrap, { scale: 1.6, duration: 4, ease: 'none' }, t48 + .2);
  const f = fig(A, ['$48', '.942', '.102'], { left: 0, top: 1062, width: 1080, textAlign: 'center', fontSize: 226 }, 'wht');
  const fb = el(A, 'a bInk', null, { left: 0, top: 1052, width: 1080, height: 262 }); A.insertBefore(fb, f.e);
  tl.fromTo(fb, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .28, ease: 'expo.out' }, t48 - .12);
  sayFig(f, t48, t48e, [0, .36, .76]);
  // Hospimédicos
  const t5 = PH[2][2], t33 = PH[2][3], t33e = w(2, 10);
  const B = el(s, 'fill bInk'); snd('whoosh', t5 - .25);
  tl.fromTo(B, { clipPath: 'polygon(0% 100%,100% 118%,100% 118%,0% 100%)' }, { clipPath: 'polygon(0% -18%,100% 0%,100% 118%,0% 118%)', duration: .4, ease: 'expo.inOut' }, t5 - .22);
  dots(B, '#ffffff', t5, t5 + 6, .06);
  const h2 = el(B, 'big yel', 'Hospimédicos', { left: 40, top: 206, fontSize: 188 });
  slide(h2, w(2, 7) - .1, { x: -600 });
  const h3 = el(B, 'big wht', 'Medellín', { left: 40, top: 412, fontSize: 188 }); slide(h3, w(2, 8) - .05, { x: -500 });
  const p = paper(B, '02', { w: 1040, x: 20, y: 700, ink: true });
  const ct2 = cite(B, 'Oferta de Hospimédicos, p. 1', t5 + .55, { left: 50, top: 628 }, 'y');
  tl.fromTo(p.wrap, { x: -1200, rotation: -9 }, { x: 0, rotation: 2, duration: .5, ease: 'expo.out' }, t5 + .3);
  const [u2, v2] = hl(p, 0);
  tl.to(h3, { y: -150, autoAlpha: 0, duration: .3, ease: 'power2.in' }, t33 - .3);
  tl.to(ct2, { y: -196, duration: .5, ease: 'expo.inOut' }, t33 - .3);
  tl.to(p.wrap, { ...at(p, u2 - .04, v2 - .06, 1.75, 540, 850, 2), duration: .55, ease: 'expo.inOut' }, t33 - .3);
  mark(p, 0, t33 + .05, 1);
  tl.to(p.wrap, { scale: 1.86, duration: 3.6, ease: 'none' }, t33 + .26);
  const fb2 = el(B, 'a bYel', null, { left: 0, top: 1052, width: 1080, height: 262 });
  tl.fromTo(fb2, { scaleX: 0, transformOrigin: '100% 50%' }, { scaleX: 1, duration: .28, ease: 'expo.out' }, t33 - .12);
  const f2 = fig(B, ['$33', '.443', '.900'], { left: 0, top: 1062, width: 1080, textAlign: 'center', fontSize: 220 }, 'ink');
  sayFig(f2, t33, t33e, [0, .27, .73]);
  // la diferencia
  const t7 = PH[2][4], t15 = PH[2][5], t15e = w(2, 14);
  const D = el(s, 'fill bYel'); tl.fromTo(D, { visibility: 'hidden' }, { visibility: 'visible', duration: .001 }, t7);
  flash(t7, '#fff', 1, .25); shake(t7, 24); snd('boom', t7, 1);
  dots(D, '#0b0b0d', t7, E, .1);
  const hd = el(D, 'big ink', 'La diferencia', { left: 40, top: 196, fontSize: 196 });
  tl.fromTo(hd, { scale: 1.4, transformOrigin: '0 0' }, { scale: 1, duration: .4, ease: 'expo.out' }, t7);
  // la resta, antes de decir el resultado
  const r1 = el(D, 'big red', '$48.942.102', { left: 40, top: 470, width: 1000, textAlign: 'right', fontSize: 212 });
  const r2 = el(D, 'big ink', '−$33.443.900', { left: 40, top: 716, width: 1000, textAlign: 'right', fontSize: 192 });
  const rl = el(D, 'a bInk', null, { left: 40, top: 960, width: 1000, height: 22, transformOrigin: '0 50%' });
  slide(r1, t7 + .05, { x: 900, d: .35 }); slide(r2, t7 + .24, { x: 900, d: .35 });
  tl.fromTo(rl, { scaleX: 0 }, { scaleX: 1, duration: .3, ease: 'expo.out' }, t7 + .5); snd('tick', t7 + .24); snd('tick', t7 + .5);
  tl.to([r1, r2, rl], { y: -1500, duration: .26, ease: 'power3.in', stagger: .02 }, t15 - .22);
  const f3 = fig(D, ['$15', '.498', '.202'], { left: 40, top: 398, width: 1000, fontSize: 330, lineHeight: '.98', whiteSpace: 'normal', height: 960 }, 'ink');
  f3.g.forEach((g, i) => { g.style.display = 'block'; g.style.textAlign = i === 1 ? 'right' : 'left'; g.style.transformOrigin = i === 1 ? '80% 50%' : '30% 50%'; });
  sayFig(f3, t15, t15e, [0, .23, .73], { from: 2.6, amp: 24 });
  // equivalencia: 2 sillas eléctricas del mismo contrato
  const te = t15 + 1.75;
  const c1 = icon(D, 'silla', { left: 640, top: 396, width: 330, height: 330, color: '#e11d17' }), c2 = icon(D, 'silla', { left: 80, top: 716, width: 330, height: 330, color: '#e11d17' });
  [c1, c2].forEach((c, i) => {
    tl.fromTo(c, { x: i ? -500 : 500 }, { x: 0, duration: .8, ease: 'power3.out' }, te + i * .14);
    tl.fromTo(c.querySelector('.rueda'), { rotation: i ? -300 : 300, svgOrigin: '165 265' }, { rotation: 0, duration: .8, ease: 'power3.out' }, te + i * .14);
  });
  const eq = el(D, 'strip bRed wht', '<span style="font-size:.62em;line-height:1.05;display:block">Alcanza para</span>2 sillas<br>eléctricas<br><span style="font:750 25px/1.2 Archivo;text-transform:none;display:block;padding-top:4px">$15.003.334 las dos,<br>según el presupuesto oficial</span>', { left: 620, top: 1054, width: 460, fontSize: 78, lineHeight: '1.24', paddingTop: '12px', paddingBottom: '12px' });
  strip(eq, te + .3); snd('hit', te + .3, .7);
}

/* 3 · TERCERA OFERTA ---------------------------------------------------- */
{
  const s = scene(3, 'var(--paper)', { pre: .3 }), T = S[3], E = S[4];
  push(3, T, 'y', 1);
  dots(s, '#0b0b0d', T, E, .08);
  const n = el(s, 'big red', '3.ª', { left: 30, top: 236, fontSize: 540, letterSpacing: '-.03em' });
  slam(n, w(3, 2) + .02, { from: 2.4, amp: 22, s: 'boom' });
  const o = el(s, 'big ink', 'Oferta', { left: 596, top: 556, fontSize: 162 });
  slide(o, w(3, 3) - .05, { x: 600 });
  const tf = PH[3][1], t43 = w(3, 9);
  const d = paper(s, '03', { w: 1180, x: -50, y: 920 });
  const ct3 = cite(s, 'Informe de evaluación, p. 1', tf - .1, { left: 50, top: 846 });
  out(ct3, w(3, 8) - .25, { duration: .12 });
  tl.fromTo(d.wrap, { y: 1300, rotation: -8 }, { y: 0, rotation: 1.5, duration: .55, ease: 'expo.out' }, tf - .3);
  mark(d, 0, w(3, 5), .5);
  const [u, v] = hl(d, 1);
  tl.to([n, o], { y: -900, duration: .45, ease: 'expo.inOut' }, w(3, 8) - .25);
  tl.to(d.wrap, { ...at(d, u - .1, v, 1.45, 540, 440, -2), duration: .6, ease: 'expo.inOut' }, w(3, 8) - .25);
  mark(d, 1, t43 - .05, .5);
  // comparación de las tres ofertas, longitudes proporcionales
  const G = el(s, 'fill'); const tb = w(3, 8) + .05, X = 980 / 48.9421;
  const cover = el(G, 'a bInk', null, { left: 0, top: 640, width: 1080, height: 1280 });
  tl.fromTo(cover, { y: 1300 }, { y: 0, duration: .45, ease: 'expo.inOut' }, w(3, 8) - .22);
  const f = fig(G, ['$43', '.900', '.000'], { left: 0, top: 656, width: 1080, textAlign: 'center', fontSize: 222 }, 'yel');
  slam(f.g[0], t43 + .03, { from: 2, amp: 14 }); slam(f.g[1], w(3, 11) + .03, { from: 2, amp: 14 }); slam(f.g[2], w(3, 12) + .05, { from: 2, amp: 18 });
  [['Aceptada', 48.9421, '$48,9 M', 'bRed', '#fff'], ['Fundación', 43.9, '$43,9 M', 'bYel', '#0b0b0d'], ['Hospimédicos', 33.4439, '$33,4 M', 'bWht', '#0b0b0d']].forEach(([a, m, b, c, k], i) => {
    const r = el(G, 'a ' + c, null, { left: 50, top: 946 + i * 124, width: m * X, height: 106, color: k, transformOrigin: '0 50%' });
    tl.fromTo(r, { scaleX: 0 }, { scaleX: 1, duration: .5, ease: 'expo.out' }, tb + .35 + i * .16); snd('tick', tb + .35 + i * .16);
    const q = el(G, 'a', `<span>${a}</span><span>${b}</span>`, { left: 50, top: 946 + i * 124, width: m * X, height: 106, color: k, fontFamily: 'Anton', fontSize: 64, lineHeight: '100px', padding: '0 24px', display: 'flex', justifyContent: 'space-between' });
    tl.fromTo(q, { autoAlpha: 0 }, { autoAlpha: 1, duration: .15 }, tb + .55 + i * .16);
  });
}
