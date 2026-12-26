/* Capas fijas y registro de la línea de tiempo */
tl.fromTo('#hud .p', { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: 'none' }, 0);
// grano de fotocopia: salta de posición doce veces por segundo
{
  const g = $('#grain'), n = Math.floor(DUR * 12);
  let a = 7;
  const r = () => ((a = (a * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) tl.set(g, { x: Math.round(r() * 250), y: Math.round(r() * 250) }, i / 12);
}
tl.set({}, {}, DUR);
{
  const j = document.createElement('script');
  j.type = 'application/json'; j.id = 'sfx';
  j.textContent = JSON.stringify(SFX.sort((x, y) => x.t - y.t));
  document.body.appendChild(j);
}
window.__timelines = window.__timelines || {};
window.__timelines['root'] = tl;
