/* Motor: utilidades de animación. Todo vive en una sola línea de tiempo de GSAP en pausa. */
gsap.registerPlugin(DrawSVGPlugin);
const { S, DUR, V, WT, PH, CAPS, DOCS } = window.DATA;
const tl = gsap.timeline({ paused: true });
const SFX = [];                       // efectos de sonido que se mezclan después
const $ = (q) => document.querySelector(q);
const cam = $('#cam'), stage = $('#stage');
const w = (i, k) => WT[i][k];         // instante en que se dice la palabra k de la escena i
const snd = (type, t, g = 1) => SFX.push({ type, t: +t.toFixed(3), g });

function el(p, cls, html, css) {
  const e = document.createElement('div');
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  if (css) for (const k in css) e.style[k] = typeof css[k] === 'number' && !['opacity', 'zIndex', 'fontWeight'].includes(k) ? css[k] + 'px' : css[k];
  p.appendChild(e);
  return e;
}
const scenes = S.map((t, i) => el(stage, 'scene', null, { zIndex: i + 1 }));
/* pre/post: cuánto se solapa con las escenas vecinas para las transiciones */
function scene(i, bg, { pre = 0, post = 0.02 } = {}) {
  const s = scenes[i], a = S[i] - pre, b = (S[i + 1] ?? DUR + 1) + post;
  s.style.background = bg;
  if (i === 0) s.style.visibility = 'visible'; else tl.set(s, { visibility: 'visible' }, a);
  tl.set(s, { visibility: 'hidden' }, b);
  return s;
}
/* temblor de cámara determinista */
let lastShake = -9;
function shake(t, amp = 16) {
  if (t - lastShake < 0.3) return;
  lastShake = t;
  const k = [[1, -.7, .5], [-.8, .6, -.4], [.55, .45, .28], [-.35, -.3, -.16], [.15, .12, .06], [0, 0, 0]];
  tl.to(cam, { keyframes: k.map(([x, y, r], n) => ({ x: x * amp, y: y * amp, rotation: r * amp / 16, scale: n === 5 ? 1 : 1.03 - n * .004, duration: .045, ease: 'none' })) }, t);
}
function flash(t, color = '#fff', o = .85, d = .22) {
  tl.set('#flash', { backgroundColor: color, opacity: o }, t).to('#flash', { opacity: 0, duration: d, ease: 'power2.out' }, t + .034);
}
/* golpe: el elemento cae desde grande y aterriza justo en t */
function slam(e, t, { from = 2.3, rot = 0, r0 = rot, amp = 14, d = .15, s = 'hit', g = 1 } = {}) {
  tl.fromTo(e, { scale: from, autoAlpha: 0, rotation: r0 }, { scale: 1, autoAlpha: 1, rotation: rot, duration: d, ease: 'power3.in' }, Math.max(0, t - d));
  tl.to(e, { keyframes: [{ scale: .955, duration: .05 }, { scale: 1, duration: .14, ease: 'power2.out' }] }, t);
  if (amp) shake(t, amp);
  if (s) snd(s, t, g);
}
const pop = (e, t, o = {}) => tl.fromTo(e, { scale: .4, autoAlpha: 0, ...o.f }, { scale: 1, autoAlpha: 1, duration: .38, ease: 'back.out(2.2)', ...o.t }, t);
const out = (e, t, o = {}) => tl.to(e, { autoAlpha: 0, duration: .18, ease: 'power2.in', ...o }, t);
/* tira de texto que se descubre de izquierda a derecha */
function strip(e, t, d = .26) {
  tl.fromTo(e, { clipPath: 'inset(-5% 102% -5% -2%)' }, { clipPath: 'inset(-5% -2% -5% -2%)', duration: d, ease: 'power3.out' }, t);
}
function slide(e, t, { x = 0, y = 0, d = .42, ease = 'expo.out', r = 0 } = {}) {
  tl.fromTo(e, { x, y, rotation: r, autoAlpha: 0 }, { x: 0, y: 0, rotation: 0, autoAlpha: 1, duration: d, ease }, t);
}
/* bloque de color que inunda la escena */
function flood(s, color, t, dir = 'up', d = .3) {
  const f = el(s, 'fill', null, { background: color });
  const o = { up: '50% 100%', down: '50% 0%', left: '100% 50%', right: '0% 50%' }[dir], ax = dir === 'up' || dir === 'down' ? 'scaleY' : 'scaleX';
  f.style.transformOrigin = o;
  tl.fromTo(f, { [ax]: 0 }, { [ax]: 1, duration: d, ease: 'expo.inOut' }, t - d * .55);
  snd('whoosh', t - d * .5, .7);
  return f;
}
const drift = (e, t0, t1, v) => tl.fromTo(e, v.from || {}, { ...v.to, duration: t1 - t0, ease: 'none' }, t0);
function dots(s, color, t0, t1, op = .1) {
  const o = el(s, 'dots', '<i></i>', { color, opacity: Math.min(1, op * 2.4) }), d = o.firstChild;
  tl.fromTo(d, { x: 0, y: 0 }, { x: 90, y: -90, duration: t1 - t0, ease: 'none' }, t0);
  return o;
}

/* ---------- documentos ---------- */
const PAD = 26;
function paper(p, id, { w: W = 980, x = 50, y = 400, src, ink = false, ysrc = false } = {}) {
  const d = DOCS[id], h = (W - 2 * PAD) * d.h / d.w + 2 * PAD;
  const wrap = el(p, 'pw', null, { left: x, top: y, width: W, height: h });
  const card = el(wrap, 'paper' + (ink ? ' onink' : '')), pin = el(card, 'pin');
  pin.innerHTML = `<img src="assets/docs/${id}.png" alt="">`;
  const marks = d.hl.map(([a, b, c, e]) => el(pin, 'mk', null, { left: a * 100 - .4 + '%', top: b * 100 - (e * 9) + '%', width: c * 100 + .8 + '%', height: e * 118 + '%', transform: 'scaleX(0)' }));
  const tab = src ? el(wrap, 'src' + (ysrc ? ' y' : ''), src) : null;
  return { wrap, marks, tab, w: W, h, x, y, d };
}
/* transformación que lleva el punto (u,v) del documento al punto (cx,cy) de pantalla */
function at(p, u, v, s, cx, cy, rot = 0) {
  const a = PAD + u * (p.w - 2 * PAD), b = PAD + v * (p.h - 2 * PAD), q = rot * Math.PI / 180;
  return { x: cx - p.x - s * (a * Math.cos(q) - b * Math.sin(q)), y: cy - p.y - s * (a * Math.sin(q) + b * Math.cos(q)), scale: s, rotation: rot };
}
const hl = (p, i) => { const r = p.d.hl[i]; return [r[0] + r[2] / 2, r[1] + r[3] / 2]; };
/* fuente del documento en letra nítida, fija en pantalla mientras el papel se acerca */
function cite(p, txt, t, css, cls = '') {
  const e = el(p, 'src ' + cls, txt, { ...css });
  strip(e, t);
  return e;
}
function mark(p, i, t, d = .4) {
  tl.fromTo(p.marks[i], { scaleX: 0 }, { scaleX: 1, duration: d, ease: 'power1.inOut' }, t);
  snd('mark', t, Math.min(1, .5 + d));
}

/* ---------- cifras ---------- */
function fig(p, parts, css, cls = '') {
  const e = el(p, 'big ' + cls, parts.map((x) => `<span class="g">${x}</span>`).join(''), css);
  return { e, g: [...e.querySelectorAll('.g')] };
}
/* cada grupo de la cifra cae cuando la voz lo pronuncia */
function sayFig(f, t0, t1, cuts, o = {}) {
  f.g.forEach((g, i) => slam(g, t0 + (t1 - t0) * cuts[i] + .04, { from: 1.9, amp: o.amp ?? 12, g: .75 + i * .12, ...o }));
}
const stamp = (p, txt, size, color, css) => el(p, 'stamp', `<b>${txt}</b>`, { fontSize: size, color, ...css });
function stampIn(e, t, rot = -9, amp = 26) {
  slam(e, t, { from: 3.4, rot, r0: rot + 14, amp, d: .17, s: 'stamp' });
}

/* ---------- transiciones ---------- */
function markerWipe(t, color = 'var(--mark)', dir = 1) {
  const g = el($('#wipe'), '');
  for (let i = 0; i < 6; i++) {
    const s = el(g, 'ws', null, { top: i * 322 - 8, background: color });
    const o1 = dir > 0 ? '0% 50%' : '100% 50%', o2 = dir > 0 ? '100% 50%' : '0% 50%';
    tl.fromTo(s, { scaleX: 0, skewY: -2.2, transformOrigin: o1 }, { scaleX: 1, duration: .22, ease: 'power3.inOut' }, t - .34 + i * .022);
    tl.set(s, { transformOrigin: o2 }, t + .01);
    tl.to(s, { scaleX: 0, duration: .26, ease: 'power3.inOut' }, t + .02 + i * .024);
  }
  snd('whoosh', t - .3, 1);
}
/* la escena nueva empuja a la anterior */
function push(i, t, axis = 'y', sign = 1) {
  const n = axis === 'y' ? 1920 : 1080, A = scenes[i - 1], B = scenes[i];
  tl.fromTo(B, { [axis]: n * sign }, { [axis]: 0, duration: .42, ease: 'expo.inOut' }, t - .25);
  tl.to(A, { [axis]: -n * .5 * sign, duration: .42, ease: 'expo.inOut' }, t - .25);
  snd('whoosh', t - .26, 1);
}

/* ---------- dibujos ---------- */
const ICON = {
  silla: `<svg viewBox="0 0 400 400" width="100%" height="100%"><g class="rueda"><circle class="ln" cx="165" cy="265" r="98"/><path class="ln" style="stroke-width:7" d="M165 167V363M67 265H263M96 196L234 334M234 196L96 334"/></g><circle class="ln" cx="165" cy="265" r="14"/><path class="ln" d="M72 58H122L138 218H272L306 322H356"/><path class="ln" d="M130 142H238V214"/><circle class="ln" cx="318" cy="352" r="0"/><circle class="ln" cx="292" cy="342" r="24"/></svg>`,
  caminador: `<svg viewBox="0 0 400 400" width="100%" height="100%"><path class="ln" d="M96 362L138 82H188M304 362L262 82H212M118 214H282M108 288H292"/><path class="ln" style="stroke-width:28" d="M128 82H172M228 82H272"/></svg>`,
  muletas: `<svg viewBox="0 0 400 400" width="100%" height="100%"><path class="ln" d="M118 60C118 32 176 32 176 60M124 60L142 366M170 60L152 366M132 190H164"/><path class="ln" d="M224 60C224 32 282 32 282 60M230 60L248 366M276 60L258 366M238 190H270"/></svg>`,
};
function icon(p, k, css) { return el(p, 'a', ICON[k], css); }
function draw(e, t, d = .7) { tl.fromTo(e.querySelectorAll('.ln'), { drawSVG: '0%' }, { drawSVG: '100%', duration: d, stagger: .05, ease: 'power2.inOut' }, t); }

/* ---------- subtítulos ---------- */
CAPS.forEach((c) => {
  const b = el($('#caps'), 'cap'), q = el(b);
  const sp = c.w.map(([t]) => { const x = document.createElement('span'); x.textContent = t; q.appendChild(x); return x; });
  tl.fromTo(b, { y: 34, scale: .9, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: .13, ease: 'back.out(2.4)' }, Math.max(0, c.t - .05));
  tl.set(b, { autoAlpha: 0 }, c.e);
  c.w.forEach(([, t, em], i) => {
    if (i) tl.fromTo(sp[i], { color: '#77777d' }, { color: '#ffffff', duration: .06 }, t - .04);
    if (em) tl.to(sp[i], { backgroundColor: '#ffe500', color: '#0b0b0d', duration: .05 }, t - .03)
      .fromTo(sp[i], { scale: 1 }, { keyframes: [{ scale: 1.13, duration: .07 }, { scale: 1, duration: .16 }] }, t - .03);
  });
});
