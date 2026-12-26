/* 9 · CONTRATO DE 2025 -------------------------------------------------- */
{
  const s = scene(9, 'var(--ink)'), T = S[9], E = S[10];
  markerWipe(T, 'var(--ink)', -1);
  dots(s, '#ffffff', T, E, .06);
  // rebobinado 2026 → 2025
  const A = el(s, 'fill'), yr = el(A, 'a', null, { left: 0, top: 420, width: 1080, height: 620, overflow: 'hidden' });
  const base = el(yr, 'big wht', '202', { left: 34, top: 0, fontSize: 520, lineHeight: '620px' });
  const col = el(yr, 'a', null, { left: 786, top: 0, width: 290, height: 1240 });
  el(col, 'big wht', '6', { left: 0, top: 620, fontSize: 520, lineHeight: '620px' }); el(col, 'big yel', '5', { left: 0, top: 0, fontSize: 520, lineHeight: '620px' });
  tl.fromTo(col, { y: -620 }, { y: 0, duration: .42, ease: 'back.out(1.5)' }, w(9, 1) - .02);
  tl.fromTo(yr, { scale: 1.25 }, { scale: 1, duration: 1, ease: 'expo.out' }, T);
  snd('tick', w(9, 1), 1.4); snd('hit', w(9, 1) + .22, .9); shake(w(9, 1) + .22, 14);
  const rw = el(A, 'a yel', '<svg viewBox="0 0 200 110" width="100%" height="100%"><path fill="currentColor" d="M100 0V110L4 55ZM196 0V110L100 55Z"/></svg>', { left: 50, top: 250, width: 200, height: 110 });
  tl.fromTo(rw, { x: 260, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .5, ease: 'expo.out' }, T + .05);
  // resolución
  const tc = w(9, 4) - .05;
  tl.to(A, { y: -1500, duration: .4, ease: 'expo.inOut' }, tc - .28);
  const h = el(s, 'big wht', 'Otro contrato', { left: 40, top: 212, fontSize: 178 }); slam(h, tc + .06, { from: 1.5, amp: 12 });
  const h2 = el(s, 'strip bYel ink', 'de ayudas técnicas', { left: 40, top: 414, fontSize: 116 }); strip(h2, w(9, 7) - .05);
  const d = paper(s, '11', { w: 1060, x: 10, y: 660, ink: true });
  tl.fromTo(d.wrap, { y: 1800, rotation: -7 }, { y: 0, rotation: 1.4, duration: .5, ease: 'expo.out' }, tc + .1);
  const ct = cite(s, 'Resolución 1231-A de 2025, p. 3', tc + .35, { left: 50, top: 592 });
  ct.style.background = '#fff'; ct.style.color = '#0b0b0d';
  mark(d, 0, w(9, 7), .5);
  const [u, v] = hl(d, 1), tp = w(9, 10);
  tl.to([h, h2], { y: -620, duration: .4, ease: 'power3.in', stagger: .03 }, tp - .42);
  tl.to(ct, { y: -390, duration: .4, ease: 'expo.inOut' }, tp - .3);
  tl.to(d.wrap, { ...at(d, u + .1, v, 1.72, 540, 740, -2), duration: .5, ease: 'expo.inOut' }, tp - .32);
  mark(d, 1, tp + .1, .55);
  const mp = el(s, 'strip bRed wht', 'Mismo proveedor', { left: 0, top: 930, fontSize: 138, width: 1080, textAlign: 'center' });
  slam(mp, w(9, 11) + .1, { from: 1.8, rot: -4, amp: 26, s: 'stamp' });
  // 149.044.500
  const t1 = PH[9][1], B = el(s, 'fill bRed');
  tl.fromTo(B, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .34, ease: 'expo.inOut' }, t1 - .18); snd('whoosh', t1 - .2);
  dots(B, '#0b0b0d', t1, E, .13);
  const f = fig(B, ['$149', '.044', '.500'], { left: 34, top: 200, width: 1012, fontSize: 400, lineHeight: '.98', whiteSpace: 'normal' }, 'wht');
  f.g.forEach((g, i) => { g.style.display = 'block'; g.style.textAlign = i === 1 ? 'right' : 'left'; g.style.transformOrigin = i === 1 ? '80% 50%' : '30% 50%'; });
  sayFig(f, t1, t1 + 3.95, [.01, .45, .77], { from: 2.4, amp: 26 });
  const q = paper(B, '12', { w: 1200, x: -20, y: 1560, ink: true });
  tl.fromTo(q.wrap, { x: 1400, rotation: -3 }, { x: 0, rotation: -3, duration: .5, ease: 'expo.out' }, t1 + .35);
  tl.fromTo(q.marks[0], { scaleX: 0 }, { scaleX: 1, duration: .5 }, t1 + 1.1);
}

/* 10 · LA EMPRESA DE MEDELLÍN ------------------------------------------- */
{
  const s = scene(10, 'var(--paper)', { pre: .3 }), T = S[10], E = S[11];
  push(10, T, 'y', 1);
  dots(s, '#0b0b0d', T, E, .08);
  const d = paper(s, '13', { w: 1060, x: 10, y: 250 });
  const ct = cite(s, 'Resolución 1231-A de 2025, p. 2', T + .3, { left: 50, top: 196 });
  tl.fromTo(d.wrap, { rotation: 4 }, { rotation: -1.4, duration: .8, ease: 'expo.out' }, T);
  const ds = stamp(s, 'Descartada', 178, '#e11d17', { left: 90, top: 640, background: '#fff' });
  stampIn(ds, w(10, 5) + .12, -6, 26);
  const tm = w(10, 9) - .1, [u, v] = hl(d, 0);
  tl.to(ds, { y: 1800, rotation: 14, duration: .36, ease: 'power3.in' }, tm - .22);
  tl.to(d.wrap, { ...at(d, .37, .62, 1.55, 540, 420, -2), duration: .5, ease: 'expo.inOut' }, tm - .2);
  mark(d, 0, w(10, 9), .6);
  // letrero de Medellín, tachado
  const tM = w(10, 11), sg = el(s, 'a', null, { left: 60, top: 740, width: 960, height: 400 });
  el(sg, 'a bInk', null, { left: 110, top: 360, width: 34, height: 700 }); el(sg, 'a bInk', null, { left: 816, top: 360, width: 34, height: 700 });
  el(sg, 'a bYel', null, { left: 0, top: 0, width: 960, height: 390, outline: '16px solid #0b0b0d', outlineOffset: '-34px' });
  el(sg, 'big ink', 'Medellín', { left: 0, top: 62, width: 960, textAlign: 'center', fontSize: 232 });
  tl.fromTo(sg, { y: 1500 }, { y: 0, duration: .42, ease: 'back.out(1.3)' }, tM - .22); snd('hit', tM + .05, .9);
  const x = el(sg, 'a', '<svg viewBox="0 0 960 390" width="100%" height="100%" preserveAspectRatio="none"><path class="ln" style="stroke:#e11d17;stroke-width:46;stroke-linecap:butt" d="M-20 380L980 10"/></svg>', { left: 0, top: 0, width: 960, height: 390 });
  tl.fromTo(x.querySelector('path'), { drawSVG: '0%' }, { drawSVG: '100%', duration: .22, ease: 'power3.in' }, w(10, 14) - .1);
  mark(d, 1, w(10, 13), .35);
  const nc = stamp(s, 'No cumplió', 168, '#e11d17', { left: 130, top: 1000, background: '#fff' }); stampIn(nc, w(10, 15) + .05, -8, 30);
}

/* 11 · CERO PESOS PAGADOS ----------------------------------------------- */
{
  const s = scene(11, 'var(--ink)'), T = S[11], E = S[12];
  flash(T, '#ffe500', 1, .25); shake(T, 20); snd('boom', T, .8);
  dots(s, '#ffffff', T, E, .06);
  const h = el(s, 'big wht', 'Acta de<br>terminación', { left: 40, top: 200, fontSize: 210, lineHeight: '1' });
  tl.fromTo(h, { x: -900 }, { x: 0, duration: .45, ease: 'expo.out' }, T);
  const d = paper(s, '14', { w: 1500, x: -200, y: 760, ink: true });
  tl.fromTo(d.wrap, { x: 1400, rotation: 6 }, { x: 0, rotation: -2, duration: .55, ease: 'expo.out' }, T + .5);
  tl.to(d.wrap, { x: -40, duration: 4, ease: 'none' }, T + 1.05);
  cite(s, 'Acta de terminación, p. 3', T + .85, { left: 50, top: 690 }, 'y');
  mark(d, 0, w(11, 10), 1.5);
  const ok = stamp(s, 'Recibido a entera<br>satisfacción', 122, '#0b0b0d', { left: 60, top: 960, background: '#ffe500', textAlign: 'center' });
  stampIn(ok, w(11, 13) + .16, -5, 24);
  // calendario al 23
  const t2 = PH[11][1], B = el(s, 'fill bWht');
  tl.fromTo(B, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: .34, ease: 'expo.inOut' }, t2 - .2); snd('whoosh', t2 - .22);
  dots(B, '#0b0b0d', t2, E, .08);
  const p = paper(B, '15', { w: 1040, x: 20, y: 300 });
  cite(B, 'Acta de terminación, p. 3', t2 + .2, { left: 50, top: 220 });
  tl.fromTo(p.wrap, { y: 200, rotation: 4 }, { y: 0, rotation: -1, duration: .5, ease: 'expo.out' }, t2 - .05);
  const dt = el(B, 'strip bRed wht', '23 de diciembre', { left: 40, top: 700, fontSize: 136 });
  slam(dt, w(11, 16) + .06, { from: 1.6, rot: -3, amp: 16 });
  const tr = w(11, 19), [u, v] = hl(p, 1);
  tl.to(p.wrap, { ...at(p, u - .22, v, 1.72, 540, 560, -2), duration: .5, ease: 'expo.inOut' }, tr - .1);
  tl.to(dt, { y: 330, duration: .4, ease: 'expo.inOut' }, tr - .1);
  mark(p, 0, tr + .1, .45); mark(p, 1, tr + .5, .2);
  // $0 gigante
  const t0 = w(11, 20), Z = el(s, 'fill bRed');
  tl.fromTo(Z, { visibility: 'hidden' }, { visibility: 'visible', duration: .001 }, t0 - .02);
  flash(t0, '#fff', 1, .2); snd('boom', t0 + .06, 1);
  dots(Z, '#0b0b0d', t0, E, .13);
  const zero = el(Z, 'a', null, { left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '745px 637px' });
  const z1 = el(zero, 'big wht', '$', { left: 24, top: 190, fontSize: 820 }), z2 = el(zero, 'big wht', '0', { left: 474, top: 100, fontSize: 1100 });
  slam(z1, t0 + .05, { from: 1.5, amp: 0, s: null }); slam(z2, t0 + .06, { from: 1.9, amp: 36, s: null });
  const pg = el(Z, 'strip bInk yel', 'Pagados', { left: 40, top: 1080, fontSize: 210 }); slam(pg, w(11, 22) + .05, { from: 1.7, rot: -3, amp: 20 });
  // la cámara atraviesa el cero y aparece lo que falta por pagar
  const t3 = PH[11][2];
  tl.to(zero, { scale: 1.05, duration: t3 - t0 - .5, ease: 'none' }, t0 + .25);
  tl.to(zero, { scale: 26, duration: .62, ease: 'power3.in' }, t3 - .52);
  tl.to(pg, { y: 900, duration: .3, ease: 'power3.in' }, t3 - .5); snd('riser', t3 - 1.15, .9);
  const Y = el(s, 'fill bYel');
  tl.fromTo(Y, { clipPath: 'ellipse(0px 0px at 745px 637px)' }, { clipPath: 'ellipse(1500px 1900px at 745px 637px)', duration: .44, ease: 'power3.in' }, t3 - .38);
  dots(Y, '#0b0b0d', t3, E, .1);
  const a = el(Y, 'big ink', 'El valor', { left: 40, top: 200, fontSize: 190 }), b = el(Y, 'big ink', 'completo', { left: 40, top: 398, fontSize: 250 });
  slam(a, w(11, 25) + .05, { from: 1.4, amp: 10 }); slam(b, w(11, 26) + .08, { from: 1.7, amp: 20 });
  const f = fig(Y, ['$48', '.942', '.102'], { left: 0, top: 740, width: 1080, textAlign: 'center', fontSize: 222 }, 'wht');
  const fb = el(Y, 'a bInk', null, { left: 0, top: 730, width: 1080, height: 258 }); Y.insertBefore(fb, f.e);
  tl.fromTo(fb, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .26, ease: 'expo.out' }, w(11, 26) + .12);
  f.g.forEach((g, i) => slam(g, w(11, 26) + .3 + i * .1, { from: 1.6, amp: 0, s: 'tick', g: 1.3 }));
  const pp = el(Y, 'strip bRed wht', 'Por pagar', { left: 0, top: 1040, width: 1080, textAlign: 'center', fontSize: 226 });
  slam(pp, w(11, 28) + .1, { from: 2, rot: -3, amp: 34, s: 'boom' });
}

/* 12 · DOS NÚMEROS, UNA MISMA ACTA -------------------------------------- */
{
  const s = scene(12, 'var(--ink)'), T = S[12], E = S[13];
  flash(T, '#fff', 1, .25); shake(T, 24); snd('boom', T, .9);
  // mitad superior: cláusula segunda
  const top = el(s, 'fill', null, { height: 800, overflow: 'hidden', background: 'var(--paper)' }), bot = el(s, 'fill', null, { top: 800, height: 1120, overflow: 'hidden', background: 'var(--ink)' });
  dots(top, '#0b0b0d', T, E, .06);
  tl.fromTo(top, { y: -800 }, { y: 0, duration: .38, ease: 'expo.out' }, T).fromTo(bot, { y: 1120 }, { y: 0, duration: .38, ease: 'expo.out' }, T);
  // los dos números corren en filas mientras se presenta la cláusula
  const filas = [0, 1, 2, 3].map((r) => {
    const q = el(bot, 'big', '0041 0008 0041 0008 0041', { left: r % 2 ? -700 : -60, top: 96 + r * 236, fontSize: 236, color: 'transparent' });
    q.style.webkitTextStroke = '4px ' + (r % 2 ? '#ffe500' : 'rgba(255,255,255,.55)');
    tl.fromTo(q, { x: r % 2 ? -260 : 40 }, { x: r % 2 ? 420 : -640, duration: 6, ease: 'none' }, T);
    return q;
  });
  tl.to(filas, { autoAlpha: 0, duration: .2 }, w(12, 11) - .05);
  const ma = el(s, 'strip bRed wht', 'La misma acta', { left: 0, top: 712, width: 1080, textAlign: 'center', fontSize: 150 });
  slam(ma, w(12, 5) + .08, { from: 1.7, rot: -3, amp: 20 });
  const d = paper(top, '17', { w: 2150, x: 10, y: 300 });
  tl.fromTo(d.wrap, { x: -2200 }, { x: 0, rotation: -1, duration: .5, ease: 'expo.out' }, T + .3);
  tl.to(d.wrap, { x: -30, duration: 6, ease: 'none' }, T + .8);
  cite(top, 'Acta de terminación, cláusula segunda, p. 3', T + .6, { left: 50, top: 220 });
  const t8 = w(12, 10) - .5;                      // «cero cero cero ocho», cifra por cifra
  mark(d, 0, w(12, 7), .6);
  const flap = (p, str, x, y, fs, col, t0, dt) => [...str].map((c, i) => {
    const b = el(p, 'a', null, { left: x + i * fs * .53, top: y, width: fs * .5, height: fs * 1.02, background: col[0], color: col[1], fontFamily: 'Anton', fontSize: fs, lineHeight: fs * .98 + 'px', textAlign: 'center' }); b.textContent = c;
    tl.fromTo(b, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: .13, ease: 'power2.in' }, t0 + i * dt - .08);
    snd(i === str.length - 1 ? 'hit' : 'tick', t0 + i * dt + .05, 1.3);
    return b;
  });
  const fs = 470, x0 = 42;
  const L8 = el(s, 'fill'), L41 = el(s, 'fill'); s.appendChild(ma);
  const k8 = el(L8, 'a bYel', null, { left: 0, top: 176, width: 1080, height: 540 });
  tl.fromTo(k8, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .24, ease: 'expo.out' }, t8 + .22);
  flap(L8, '0008', x0, 206, fs, ['#0b0b0d', '#ffe500'], t8 + .34, .27);
  // mitad inferior: encabezado
  const e = paper(bot, '16', { w: 1900, x: -450, y: 220, ink: true });
  tl.fromTo(e.wrap, { x: 1900 }, { x: 0, rotation: 1, duration: .5, ease: 'expo.out' }, w(12, 11));
  cite(bot, 'Acta de terminación, encabezado, p. 1', w(12, 12), { left: 50, top: 146 }, 'y');
  const t4 = w(12, 16) - .35;
  mark(e, 0, w(12, 13) + .25, .45);
  const k4 = el(L41, 'a bWht', null, { left: 0, top: 866, width: 1080, height: 482 });
  tl.fromTo(k4, { scaleX: 0, transformOrigin: '100% 50%' }, { scaleX: 1, duration: .24, ease: 'expo.out' }, t4 - .1);
  out(e.wrap, t4 + .1, { duration: .1 });
  flap(L41, '0041', x0 + 14, 880, 456, ['#0b0b0d', '#fff'], t4 + .04, .25);
  // signo distinto
  const ne = el(s, 'a bRed', '<svg viewBox="0 0 200 200" width="100%" height="100%"><path class="ln" style="stroke:#fff;stroke-width:26;stroke-linecap:butt" d="M36 76H164M36 128H164M138 30L62 174"/></svg>', { left: 420, top: 676, width: 240, height: 240 });
  const tn = Math.min(E - .75, t4 + 1.05);
  out(ma, tn - .12, { duration: .08 });
  slam(ne, tn, { from: 3, rot: -8, amp: 34, s: 'boom' });
}

/* 13 · CIERRE ----------------------------------------------------------- */
{
  const s = scene(13, 'var(--ink)'), T = S[13], E = DUR;
  const g = el(s, 'fill');
  dots(g, '#ffffff', T, E, .05);
  // la silla cruza despacio, dibujándose
  const c = icon(g, 'silla', { left: 200, top: 250, width: 680, height: 680, color: '#f3f3f0' });
  draw(c, T + .05, 1.5);
  tl.fromTo(c, { x: -90 }, { x: 60, duration: 4.4, ease: 'none' }, T);
  tl.fromTo(c.querySelector('.rueda'), { rotation: -40, svgOrigin: '165 265' }, { rotation: 45, duration: 4.4, ease: 'none' }, T);
  const l0 = el(g, 'big wht', 'Las personas<br>con discapacidad<br>merecen', { left: 0, top: 1010, width: 1080, textAlign: 'center', fontSize: 142, lineHeight: '1.08' });
  const ws = l0.innerHTML.split('<br>'); l0.innerHTML = ws.map((x) => `<span class="g" style="display:block">${x}</span>`).join('');
  [w(13, 0), w(13, 2), w(13, 6)].forEach((t, i) => tl.fromTo(l0.children[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .45, ease: 'power3.out' }, t));
  const t1 = w(13, 7) - .05;
  tl.to(l0, { autoAlpha: 0, y: -60, duration: .22, ease: 'power2.in' }, t1 - .14);
  tl.to(c, { y: -130, scale: .62, duration: .6, ease: 'expo.inOut' }, t1 - .2);
  const L = [['Ayudas', 'adecuadas', 7, 8], ['Entregas', 'verificables', 9, 10], ['Cuentas', 'claras', 12, 13]].map(([a, b, i, j], n) => {
    const r = el(g, 'a', null, { left: 0, top: 720 + n * 214, width: 1080, height: 200 });
    const hi = el(r, 'a bYel', null, { left: 40, top: 12, width: 1000, height: 176, transformOrigin: '0 50%' });
    const tx = el(r, 'big', `${a} ${b}`, { left: 0, top: 12, width: 1080, textAlign: 'center', fontSize: [130, 111, 142][n], lineHeight: '168px', color: '#f3f3f0' });
    tl.fromTo(tx, { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: .36, ease: 'power3.out' }, w(13, i) - .06);
    tl.fromTo(hi, { scaleX: 0 }, { scaleX: 1, duration: .42, ease: 'power2.inOut' }, w(13, j) - .08).to(tx, { color: '#0b0b0d', duration: .2 }, w(13, j) + .06);
    snd('mark', w(13, j) - .08, 1.2);
    return r;
  });
  // firma y llamado
  const t9 = PH[13][2], F = el(s, 'fill bYel');
  tl.fromTo(F, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .5, ease: 'expo.inOut' }, t9 - .3); snd('whoosh', t9 - .32, .8);
  dots(F, '#0b0b0d', t9, E, .1);
  const n1 = el(F, 'big ink', 'Juan', { left: 34, top: 214, fontSize: 470 }), n2 = el(F, 'big ink', 'Mira', { left: 34, top: 640, fontSize: 470 });
  slam(n1, w(13, 14) + .06, { from: 1.4, amp: 10, s: 'hit' }); slam(n2, w(13, 15) + .08, { from: 1.4, amp: 16, s: 'hit' });
  const cm = el(F, 'strip bRed wht', 'Comparte este video', { left: 0, top: 1170, width: 1080, textAlign: 'center', fontSize: 116 });
  slam(cm, t9 + 1.5, { from: 1.5, rot: -3, amp: 18, s: 'stamp' });
  tl.to(cm, { scale: 1.045, duration: .375, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t9 + 1.75);
  const cr = el(F, 'lbl ink', 'Proceso SSBS-MINIMA-0041-2026, Segovia, Antioquia.<br>Fuentes: documentos de los procesos de contratación citados.<br>Música: «Emergent», Scott Buckley, CC BY 4.0', { left: 50, top: 1396, width: 980, fontSize: 28, lineHeight: '1.5' });
  tl.fromTo(cr, { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, t9 + 1.8);
}
