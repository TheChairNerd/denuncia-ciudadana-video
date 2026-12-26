/* Red de proveedores compartida por las escenas 4 y 5 (ilustrativa, no es un mapa) */
const RED = (() => {
  const p = []; let a = 11;
  const r = () => ((a = (a * 16807) % 2147483647) / 2147483647);
  for (let ring = 1; ring <= 9; ring++) {
    const n = 6 + ring * 5;
    for (let i = 0; i < n; i++) {
      const th = (i / n) * 6.2832 + ring * .37 + r() * .12, R = ring * 84 + r() * 26;
      p.push({ x: 540 + R * Math.cos(th), y: 800 + R * Math.sin(th) * 1.02, R, ring, big: r() > .82 });
    }
  }
  return p.filter((q) => q.x > 10 && q.x < 1070 && q.y > 170 && q.y < 1700);
})();
function net(parent, col, col2) {
  return RED.map((q) => {
    const z = q.big ? 40 : 24;
    return { q, e: el(parent, 'a', null, { left: q.x - z / 2, top: q.y - z / 2, width: z, height: z, background: q.big ? col2 : col }) };
  });
}

/* 4 · MERCADO REGIONAL Y NACIONAL --------------------------------------- */
{
  const s = scene(4, 'var(--ink)'), T = S[4], E = S[5];
  flash(T, '#fff', 1, .25); shake(T, 26); snd('boom', T, .95);
  dots(s, '#ffffff', T, E, .06);
  // calendario
  const A = el(s, 'fill');
  const cal = el(A, 'a bWht', null, { left: 160, top: 300, width: 760, height: 900, boxShadow: '26px 26px 0 #e11d17' });
  el(cal, 'a bRed', null, { left: 0, top: 0, width: 760, height: 200 });
  el(cal, 'big wht', 'Noviembre', { left: 0, top: 26, width: 760, textAlign: 'center', fontSize: 138 });
  const n6 = el(cal, 'big ink', '6', { left: 0, top: 196, width: 760, textAlign: 'center', fontSize: 640 });
  tl.fromTo(cal, { scale: 1.6, rotation: 10, autoAlpha: 0 }, { scale: 1, rotation: -3, autoAlpha: 1, duration: .3, ease: 'expo.out' }, T);
  slam(n6, w(4, 1) + .04, { from: 1.8, amp: 14 });
  // documento con las tres líneas resaltadas
  const te = w(4, 5) - .1, d = paper(s, '05', { w: 1040, x: 20, y: 470, ink: true });
  tl.to(cal, { y: -1500, rotation: -14, duration: .4, ease: 'power3.in' }, te - .3);
  tl.fromTo(d.wrap, { y: 1500, rotation: 8 }, { y: 0, rotation: -1.5, duration: .55, ease: 'expo.out' }, te - .1);
  const hd = el(s, 'big yel', 'Lo dijo<br>la Alcaldía', { left: 40, top: 200, fontSize: 124, lineHeight: '1.02' });
  tl.fromTo(hd, { autoAlpha: 0, x: -400 }, { autoAlpha: 1, x: 0, duration: .4, ease: 'expo.out' }, w(4, 8) - .1);
  const ct = cite(s, 'Análisis del sector, p. 25', te + .3, { left: 50, top: 1070 }, 'y');
  const tm = w(4, 10);
  tl.to(d.wrap, { ...at(d, .56, .54, 1.42, 540, 890, -1.5), duration: .6, ease: 'expo.inOut' }, tm - .3);
  tl.to(ct, { y: 212, duration: .5, ease: 'expo.inOut' }, tm - .3);
  mark(d, 0, tm + .1, .62); mark(d, 1, tm + .72, .55); mark(d, 2, tm + 1.27, .5);
  tl.to(hd, { y: -500, autoAlpha: 0, duration: .3, ease: 'power2.in' }, w(4, 12) - .4);
  const st1 = el(s, 'strip bYel ink', 'Mercado activo', { left: 40, top: 216, fontSize: 130 });
  const st2 = el(s, 'strip bRed wht', 'y competitivo', { left: 40, top: 392, fontSize: 130 });
  slam(st1, w(4, 12) + .1, { from: 1.5, rot: -2, amp: 12 }); slam(st2, w(4, 15) + .08, { from: 1.5, rot: -2, amp: 16 });
  // red de proveedores que se expande
  const tr = PH[4][1], B = el(s, 'fill bInk');
  tl.fromTo(B, { clipPath: 'circle(0px at 540px 800px)' }, { clipPath: 'circle(1500px at 540px 800px)', duration: .55, ease: 'power3.inOut' }, tr - .2);
  snd('whoosh', tr - .2, 1);
  const N = net(B, '#f3f3f0', '#ffe500');
  const tR = w(4, 21), tN = w(4, 23);
  N.forEach(({ q, e }) => {
    const t = q.ring <= 3 ? tr + .1 + q.ring * .14 : q.ring <= 6 ? tR - .12 + (q.ring - 4) * .07 : tN - .12 + (q.ring - 7) * .07;
    tl.fromTo(e, { scale: 0, rotation: 45 }, { scale: 1, rotation: 0, duration: .34, ease: 'back.out(3)' }, t);
  });
  [[300, tR], [640, tN]].forEach(([R, t], i) => {
    const o = el(B, 'a', null, { left: 540 - R, top: 800 - R, width: 2 * R, height: 2 * R, borderRadius: '50%', border: '7px solid #ffe500' });
    tl.fromTo(o, { scale: .2, autoAlpha: 0 }, { scale: 1, autoAlpha: .9, duration: .45, ease: 'expo.out' }, t - .1);
  });
  const c0 = el(B, 'strip bRed wht', 'Segovia', { left: 402, top: 744, fontSize: 82, width: 276, textAlign: 'center' }); pop(c0, tr + .1);
  const g1 = el(B, 'strip bYel ink', 'Regional', { left: 40, top: 470, fontSize: 176 }), g2 = el(B, 'strip bWht ink', 'Nacional', { left: 290, top: 1016, fontSize: 190 });
  slam(g1, tR + .06, { from: 1.8, rot: -5, amp: 16 }); slam(g2, tN + .06, { from: 1.8, rot: 4, amp: 24, s: 'boom', g: .8 });
}

/* 5 · LA CONVOCATORIA SE CIERRA ----------------------------------------- */
{
  const s = scene(5, 'var(--ink)'), T = S[5], E = S[6];
  // la misma red se apaga hasta quedar solo Segovia
  const N = net(s, '#f3f3f0', '#ffe500'), tl0 = w(5, 5);
  const day = el(s, 'fill');
  const box = el(day, 'a bWht', null, { left: 200, top: 420, width: 680, height: 800, boxShadow: '26px 26px 0 #e11d17', overflow: 'hidden' });
  el(box, 'a bRed', null, { left: 0, top: 0, width: 680, height: 176, zIndex: 3 });
  el(box, 'big wht', 'Noviembre', { left: 0, top: 22, width: 680, textAlign: 'center', fontSize: 122, zIndex: 4 });
  const roll = el(box, 'a', null, { left: 0, top: 176, width: 680 });
  for (let k = 6; k <= 18; k++) el(roll, 'a ink', String(k), { left: 0, top: (k - 6) * 624, width: 680, height: 624, textAlign: 'center', fontFamily: 'Anton', fontSize: 540, lineHeight: '600px' });
  tl.fromTo(box, { scale: .3, autoAlpha: 0, rotation: 8 }, { scale: 1, autoAlpha: 1, rotation: 2, duration: .3, ease: 'back.out(1.8)' }, T - .02);
  tl.fromTo(roll, { y: 0 }, { y: -12 * 624, duration: w(5, 2) - T + .12, ease: 'power2.inOut' }, T + .05);
  for (let k = 0; k < 9; k++) snd('tick', T + .22 + k * .085, .9);
  snd('hit', w(5, 2) + .15); shake(w(5, 2) + .15, 16);
  tl.to(box, { y: -1600, rotation: -12, duration: .36, ease: 'power3.in' }, w(5, 3) - .02);
  const d = paper(s, '06', { w: 1040, x: 20, y: 420, ink: true });
  tl.fromTo(d.wrap, { y: 1500, rotation: 7 }, { y: 0, rotation: -1.5, duration: .5, ease: 'expo.out' }, w(5, 3) + .1);
  const ct = cite(s, 'Aviso de limitación municipal, p. 2', w(5, 4), { left: 50, top: 336 }, 'y');
  const [u, v] = hl(d, 1);
  tl.to(d.wrap, { ...at(d, u, v - .05, 1.62, 540, 640, -2), duration: .55, ease: 'expo.inOut' }, tl0 - .2);
  tl.to(ct, { y: -110, duration: .4, ease: 'expo.inOut' }, tl0 - .2);
  mark(d, 0, tl0 + .12, .35); mark(d, 1, w(5, 7) - .05, .95);
  // cinta de precaución y letrero
  const tq = w(5, 6);
  const k1 = el(s, 'tape', null, { left: -300, top: 1010, transform: 'rotate(-7deg)' });
  const k2 = el(s, 'tape t2', 'Limitación municipal &nbsp;•&nbsp; Limitación municipal &nbsp;•&nbsp; Limitación municipal', { left: -300, top: 1100, textTransform: 'uppercase' });
  tl.fromTo(k1, { x: 1900, rotation: -7 }, { x: 0, rotation: -7, duration: .4, ease: 'expo.out' }, tq);
  tl.fromTo(k2, { x: -1900, rotation: 5 }, { x: 0, rotation: 5, duration: .4, ease: 'expo.out' }, tq + .12);
  tl.to(k1, { x: -120, duration: 3, ease: 'none' }, tq + .4); tl.to(k2, { x: 130, duration: 3, ease: 'none' }, tq + .52);
  snd('whoosh', tq - .05, 1); snd('whoosh', tq + .08, .8);
  // solo Segovia
  const ts = w(5, 12), B = el(s, 'fill bRed');
  tl.fromTo(B, { clipPath: 'circle(1600px at 540px 800px)', visibility: 'hidden' }, { visibility: 'visible', clipPath: 'circle(1600px at 540px 800px)', duration: .01 }, ts - .06);
  dots(B, '#0b0b0d', ts - .1, E, .13);
  const M = net(B, '#0b0b0d', '#0b0b0d');
  M.forEach(({ q, e }) => tl.fromTo(e, { scale: 1 }, { scale: 0, duration: .22, ease: 'power2.in' }, ts + .02 + (9 - q.ring) * .035));
  const o1 = el(B, 'big wht', 'Solo', { left: 0, top: 330, width: 1080, textAlign: 'center', fontSize: 400 });
  const o2 = el(B, 'strip bYel ink', 'Segovia', { left: 0, top: 800, width: 1080, textAlign: 'center', fontSize: 320, padding: '26px 0 40px' });
  slam(o1, ts - .02, { from: 2, amp: 0, s: null }); slam(o2, ts + .1, { from: 2.4, amp: 34, s: 'boom' });
}

/* 6 · EL COMITÉ --------------------------------------------------------- */
{
  const s = scene(6, 'var(--paper)', { pre: .3 }), T = S[6], E = S[7];
  push(6, T, 'y', -1);
  dots(s, '#0b0b0d', T, E, .08);
  const d = paper(s, '07', { w: 1060, x: 10, y: 250 });
  tl.fromTo(d.wrap, { rotation: 3, scale: 1.06 }, { rotation: -1.2, scale: 1, duration: 1.2, ease: 'power2.out' }, T);
  const ct = cite(s, 'Informe de evaluación, p. 2', T + .3, { left: 50, top: 840 });
  mark(d, 0, w(6, 2), .6);
  // las dos ofertas, selladas
  const tf = w(6, 5), th = w(6, 7), tn = w(6, 9);
  const mk = (nm, val, y, t, c, r) => {
    const b = el(s, 'a ' + c, null, { left: 50, top: y, width: 980, height: 212, boxShadow: '16px 16px 0 #0b0b0d', color: '#0b0b0d' });
    b.style.outline = '8px solid #0b0b0d';
    el(b, 'big', nm, { left: 32, top: 22, fontSize: 88 }); el(b, 'big', val, { left: 32, top: 118, fontSize: 74 });
    tl.fromTo(b, { x: r * 1200, rotation: r * 6 }, { x: 0, rotation: 0, duration: .4, ease: 'expo.out' }, t - .1); snd('whoosh', t - .2, .6);
    return b;
  };
  tl.to(d.wrap, { y: -150, scale: .94, duration: .5, ease: 'expo.inOut' }, tf - .3); out(ct, tf - .3);
  const b1 = mk('Fundación', '$43.900.000', 742, tf, 'bWht', 1), b2 = mk('Hospimédicos', '$33.443.900', 1010, th, 'bYel', -1);
  const s1 = stamp(s, 'No habilitada', 82, '#e11d17', { left: 556, top: 780, background: '#fff' }), s2 = stamp(s, 'No habilitada', 82, '#e11d17', { left: 556, top: 1048, background: '#fff' });
  stampIn(s1, tn + .08, -7, 20); stampIn(s2, w(6, 10) + .12, 6, 26);
  // por eso no verificó
  const tp = PH[6][1], D = el(s, 'fill bInk');
  tl.fromTo(D, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .36, ease: 'expo.inOut' }, tp - .22); snd('whoosh', tp - .25);
  dots(D, '#ffffff', tp, E, .06);
  const q = paper(D, '07', { w: 1500, x: 0, y: 0, ink: true }), [u, v] = hl(q, 2);
  tl.fromTo(q.wrap, at(q, u, v + .06, .8, 540, 480, 3), { ...at(q, u, v + .02, 1, 540, 500, -2), duration: .7, ease: 'expo.out' }, tp - .05);
  tl.to(q.wrap, { ...at(q, u, v + .02, 1.1, 540, 500, -2.6), duration: 5.4, ease: 'none' }, tp + .65);
  mark(q, 1, tp + .2, .5); mark(q, 2, w(6, 16), 1.2);
  cite(D, 'Informe de evaluación, p. 2', tp + .3, { left: 50, top: 196 }, 'y');
  const row = (txt, res, y, t1, t2, z = 84) => {
    const r = el(D, 'a', null, { left: 40, top: y, width: 1000, height: 250 });
    const bg = el(r, 'a bWht', null, { left: 0, top: 0, width: 1000, height: 250, transformOrigin: '0 50%' });
    const a = el(r, 'big ink', txt, { left: 262, top: 20 + (84 - z) / 2, fontSize: z }), b = el(r, 'strip bRed wht', res, { left: 262, top: 124, fontSize: 84 });
    const x = el(r, 'a', '<svg viewBox="0 0 100 100" width="100%" height="100%"><path class="ln" style="stroke:#e11d17;stroke-width:21;stroke-linecap:butt" d="M14 14L86 86"/><path class="ln" style="stroke:#e11d17;stroke-width:21;stroke-linecap:butt" d="M86 14L14 86"/></svg>', { left: 42, top: 38, width: 174, height: 174 });
    tl.fromTo(bg, { scaleX: 0 }, { scaleX: 1, duration: .32, ease: 'expo.out' }, t1 - .1).fromTo(a, { autoAlpha: 0, x: -60 }, { autoAlpha: 1, x: 0, duration: .25, ease: 'power3.out' }, t1 + .02);
    tl.fromTo(x.querySelectorAll('path'), { drawSVG: '0%' }, { drawSVG: '100%', duration: .11, stagger: .11, ease: 'power2.in' }, t2 - .02);
    slam(b, t2 + .14, { from: 1.6, amp: 20, s: 'stamp', g: .85 });
  };
  row('Demás requisitos', 'No verificados', 796, w(6, 15), w(6, 16)); row('Factores de ponderación', 'No evaluados', 1076, w(6, 21), w(6, 22), 72);
}

/* 7 · TRES COTIZACIONES ------------------------------------------------- */
{
  const s = scene(7, 'var(--mark)'), T = S[7], E = S[8];
  markerWipe(T, 'var(--red)', -1);
  dots(s, '#0b0b0d', T, E, .1);
  const three = el(s, 'big ink', '3', { left: 30, top: 196, fontSize: 560 });
  slam(three, w(7, 5) + .04, { from: 2.6, amp: 24, s: 'boom', g: .8 });
  const cz = el(s, 'big ink', 'cotizaciones', { left: 330, top: 300, fontSize: 146 }), cz2 = el(s, 'strip bInk yel', 'de referencia', { left: 336, top: 474, fontSize: 112 });
  slide(cz, w(7, 6), { x: 700 }); strip(cz2, w(7, 8) - .1);
  const d = paper(s, '08', { w: 1900, x: -850, y: 850 });
  tl.fromTo(d.wrap, { x: 1300, rotation: 5 }, { x: 60, rotation: -2, duration: .6, ease: 'expo.out' }, T + .25);
  tl.to(d.wrap, { x: -20, duration: 3.3, ease: 'none' }, T + .85);
  const ct = cite(s, 'Análisis del sector, p. 19', T + .5, { left: 50, top: 776 });
  const tc = w(7, 6);
  [1, 2, 3].forEach((i) => { mark(d, i, tc + (i - 1) * .24, .16); mark(d, i + 4, tc + .1 + (i - 1) * .24, .12); });
  // tres columnas a escala: visualmente iguales
  const tb = PH[7][1], B = el(s, 'fill bInk');
  tl.fromTo(B, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .36, ease: 'expo.inOut' }, tb - .26); snd('whoosh', tb - .28);
  dots(B, '#ffffff', tb, E, .06);
  const V3 = [48920000, 48958500, 48947800], K = 760 / 48958500, G = el(B, 'fill', null, { transformOrigin: '50% 540px' });
  V3.forEach((n, i) => {
    const h = n * K, x = 40 + i * 340, b = el(G, 'a ' + ['bWht', 'bYel', 'bWht'][i], null, { left: x, top: 1310 - h, width: 320, height: h, transformOrigin: '50% 100%' });
    tl.fromTo(b, { scaleY: 0 }, { scaleY: 1, duration: .4, ease: 'expo.out' }, tb + .02 + i * .1); snd('tick', tb + .1 + i * .1);
    const t = el(G, 'big ink', ['$48.920<br>.000', '$48.958<br>.500', '$48.947<br>.800'][i], { left: x + 18, top: 600, fontSize: 88, lineHeight: '1.08' });
    tl.fromTo(t, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .25, ease: 'power3.out' }, tb + .28 + i * .1);
    const p = el(G, 'big ink', String(i + 1), { left: x + 18, top: 1040, fontSize: 250 }); p.style.opacity = .16;
  });
  const qh = el(B, 'big wht', '¿La diferencia?', { left: 40, top: 236, fontSize: 164 });
  slam(qh, w(7, 10) + .05, { from: 1.4, amp: 8 });
  const ln = el(B, 'a bRed', null, { left: 0, top: 545, width: 1080, height: 9, transformOrigin: '0 50%' });
  tl.fromTo(ln, { scaleX: 0 }, { scaleX: 1, duration: .5, ease: 'expo.inOut' }, w(7, 13));
  tl.to(G, { scale: 1.12, duration: 2.6, ease: 'power1.in' }, tb + .5);
  snd('riser', w(7, 17) - .75, .9);
  // apenas 38.500
  const t38 = w(7, 18) + .02, D = el(s, 'fill bRed');
  tl.fromTo(D, { visibility: 'hidden' }, { visibility: 'visible', duration: .001 }, w(7, 17));
  dots(D, '#0b0b0d', w(7, 17), E, .13);
  const ap = el(D, 'big wht', 'Apenas', { left: 40, top: 216, fontSize: 240 }); slam(ap, w(7, 17) + .06, { from: 1.5, amp: 14 });
  const f = fig(D, ['$38', '.500'], { left: 0, top: 500, width: 1080, textAlign: 'center', fontSize: 336 }, 'yel');
  slam(f.g[0], t38 + .06, { from: 2.6, amp: 30, s: 'boom' }); slam(f.g[1], t38 + 1.0, { from: 2.2, amp: 24 });
  const pc = el(D, 'strip bInk wht', 'Menos del 0,1 % del total', { left: 0, top: 920, width: 1080, textAlign: 'center', fontSize: 90 });
  strip(pc, t38 + 1.35); snd('tick', t38 + 1.35);
  const nn = el(D, 'lbl wht', 'entre la cotización más alta<br>y la más baja', { left: 0, top: 1096, width: 1080, textAlign: 'center', fontSize: 50 });
  tl.fromTo(nn, { autoAlpha: 0 }, { autoAlpha: 1, duration: .2 }, t38 + 1.5);
}

/* 8 · QUINCE DE QUINCE -------------------------------------------------- */
{
  const s = scene(8, 'var(--ink)', { pre: .3 }), T = S[8], E = S[9];
  push(8, T, 'x', -1);
  dots(s, '#ffffff', T, E, .06);
  const m = el(s, 'big yel', 'Y hay<br>más', { left: 40, top: 330, fontSize: 420, lineHeight: '1' });
  slam(m, w(8, 0) + .06, { from: 1.7, amp: 20, s: 'boom', g: .7 });
  const t1 = PH[8][1]; tl.to(m, { x: -1200, duration: .3, ease: 'power3.in' }, t1 - .12);
  // cuadrícula de 15 precios
  const gx = 40, gy = 214, cw = 192, ch = 190, tC = w(8, 11), cells = [];
  for (let i = 0; i < 15; i++) {
    const c = el(s, 'a bWht', null, { left: gx + (i % 5) * 202, top: gy + Math.floor(i / 5) * 200, width: cw, height: ch });
    const n = el(c, 'big ink', String(i + 1), { left: 0, top: 26, width: cw, textAlign: 'center', fontSize: 122 });
    pop(c, t1 + .04 + i * .045);
    if (i % 3 === 0) snd('tick', t1 + .04 + i * .045);
    const o = el(c, 'a bYel', null, { left: 0, top: 0, width: cw, height: ch, transformOrigin: '50% 100%' });
    el(o, 'a bInk', null, { left: 42, top: 56, width: 108, height: 26 }); el(o, 'a bInk', null, { left: 42, top: 106, width: 108, height: 26 });
    tl.fromTo(o, { scaleY: 0 }, { scaleY: 1, duration: .16, ease: 'power3.out' }, tC + i * .125);
    snd('tick', tC + i * .125, 1.5);
    cells.push(c);
  }
  // presupuesto y oferta, uno sobre otro
  const p1 = paper(s, '09', { w: 1500, x: -390, y: 908, ink: true }), p2 = paper(s, '10', { w: 1500, x: -390, y: 1142, ink: true });
  tl.fromTo(p1.wrap, { x: 1500 }, { x: -20, duration: .5, ease: 'expo.out' }, w(8, 4)).to(p1.wrap, { x: -60, duration: 5, ease: 'none' }, w(8, 4) + .5);
  tl.fromTo(p2.wrap, { x: -1700 }, { x: -20, duration: .5, ease: 'expo.out' }, w(8, 9) - .1).to(p2.wrap, { x: -60, duration: 4, ease: 'none' }, w(8, 9) + .4);
  mark(p2, 1, w(8, 11), .35); mark(p1, 0, w(8, 15), .35);
  cite(s, 'Presupuesto oficial, estudios previos p. 11', w(8, 4) + .3, { left: 50, top: 862 }, 'y'); cite(s, 'Oferta aceptada, p. 1', w(8, 9) + .2, { left: 50, top: 1100 }, 'y');
  // 15 de 15
  const t15 = PH[8][2], D = el(s, 'fill bYel');
  tl.fromTo(D, { visibility: 'hidden' }, { visibility: 'visible', duration: .001 }, t15 - .02);
  flash(t15, '#fff', 1, .2); dots(D, '#0b0b0d', t15, E, .1);
  const a = el(D, 'big ink', '15', { left: 40, top: 178, fontSize: 620, letterSpacing: '-.03em' }), b = el(D, 'strip bRed wht', 'de', { left: 640, top: 560, fontSize: 200 }), c = el(D, 'big ink', '15', { left: 500, top: 760, fontSize: 620, letterSpacing: '-.03em' });
  slam(a, t15 + .06, { from: 2, amp: 26, s: 'boom' }); slam(b, w(8, 18) + .04, { from: 2, rot: -6, amp: 0 }); slam(c, w(8, 19) + .04, { from: 2, amp: 34, s: 'boom' });
  const cc = el(D, 'strip bInk yel', 'Precios<br>idénticos', { left: 40, top: 1000, fontSize: 104, lineHeight: '1.08' }); strip(cc, w(8, 19) + .3);
}
