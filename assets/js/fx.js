/* Mouse effects: soft teal spotlight, glowing card edges, click ripple.
   Only for a real mouse, and off when the system asks for reduced motion. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.classList.add('fx');

  const spot = document.createElement('div');
  spot.className = 'fx-spot';
  spot.setAttribute('aria-hidden', 'true');
  document.body.append(spot);

  const glowing = '.card, .job, .profile';
  let mx = innerWidth / 2, my = innerHeight / 2, sx = mx, sy = my, busy = false, seen = false;

  function frame() {
    sx += (mx - sx) * .08; sy += (my - sy) * .08;
    spot.style.setProperty('--x', sx.toFixed(1) + 'px');
    spot.style.setProperty('--y', sy.toFixed(1) + 'px');
    for (const c of document.querySelectorAll(glowing)) {
      const q = c.getBoundingClientRect();
      if (q.bottom < -300 || q.top > innerHeight + 300) continue;
      c.style.setProperty('--gx', (mx - q.left).toFixed(0) + 'px');
      c.style.setProperty('--gy', (my - q.top).toFixed(0) + 'px');
    }
    busy = Math.abs(mx - sx) > .5 || Math.abs(my - sy) > .5;
    if (busy) requestAnimationFrame(frame);
  }
  const kick = () => { if (!busy) { busy = true; requestAnimationFrame(frame); } };
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    if (!seen) { seen = true; sx = mx; sy = my; spot.classList.add('on'); }
    kick();
  }, { passive: true });
  addEventListener('scroll', kick, { passive: true });
  document.addEventListener('pointerleave', () => spot.classList.remove('on'));
  document.addEventListener('pointerenter', () => seen && spot.classList.add('on'));

  addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const r = document.createElement('span');
    r.className = 'fx-ripple';
    r.setAttribute('aria-hidden', 'true');
    r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    r.addEventListener('animationend', () => r.remove());
    document.body.append(r);
  });
})();
