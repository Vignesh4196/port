(() => {
  const section = document.querySelector('.story');
  if (!section) return;
  const stage = section.querySelector('.story-stage');
  const layers = [...section.querySelectorAll('.story-layer')];
  const productCopy = section.querySelector('.story-copy-product');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  let forcedProgress = null;
  let queued = false;
  const paint = () => {
    queued = false;
    if (reduced.matches) {
      section.classList.remove('is-interactive');
      stage.removeAttribute('style');
      stage.classList.add('is-dark');
      productCopy.classList.add('is-active');
      return;
    }
    section.classList.add('is-interactive');
    const bounds = section.getBoundingClientRect();
    const progress = forcedProgress === null ? clamp(-bounds.top / Math.max(1, bounds.height - innerHeight)) : forcedProgress;
    const emerge = smooth(.14, .38, progress);
    const converge = smooth(.46, .72, progress);
    const dark = smooth(.70, .86, progress);
    const phone = smooth(.55, .66, progress);
    const compact = innerWidth < 761;
    const set = (key, value) => stage.style.setProperty(key, value);
    set('--story-progress', progress.toFixed(3));
    set('--code-opacity', (1 - smooth(.12, .29, progress)).toFixed(3));
    set('--layers-copy-opacity', (smooth(.24, .39, progress) * (1 - smooth(.56, .73, progress))).toFixed(3));
    set('--product-opacity', smooth(.72, .86, progress).toFixed(3));
    set('--laptop-opacity', (1 - smooth(.35, .62, progress)).toFixed(3));
    set('--laptop-scale', (1 - emerge * .19).toFixed(3));
    set('--laptop-x', `${(-emerge * (compact ? 60 : 180)).toFixed(1)}px`);
    set('--laptop-y', `${(emerge * 80).toFixed(1)}px`);
    set('--laptop-turn', `${(-emerge * 12).toFixed(1)}deg`);
    set('--layer-opacity', (smooth(.17, .31, progress) * (1 - smooth(.64, .77, progress))).toFixed(3));
    set('--layer-scale', (.65 + emerge * .35 - converge * .25).toFixed(3));
    set('--phone-opacity', phone.toFixed(3));
    set('--phone-scale', (.55 + phone * .45).toFixed(3));
    set('--phone-turn', `${((1 - phone) * 30 - 8).toFixed(1)}deg`);
    set('--phone-y', `${((1 - phone) * 90).toFixed(1)}px`);
    set('--dark-opacity', dark.toFixed(3));
    stage.classList.toggle('is-dark', dark > .55);
    productCopy.classList.toggle('is-active', progress > .73);
    const spread = compact ? [
      { x: 0, y: -135, z: 90 },
      { x: 25, y: 0, z: 45 },
      { x: 10, y: 135, z: 0 },
    ] : [
      { x: -95, y: -180, z: 135 },
      { x: 85, y: -10, z: 75 },
      { x: -10, y: 160, z: 15 },
    ];
    layers.forEach((layer, index) => {
      const target = spread[index];
      const x = (compact ? 0 : -155) * (1 - emerge) + target.x * emerge * (1 - converge) + (compact ? 0 : 20) * converge;
      const y = 40 * (1 - emerge) + target.y * emerge * (1 - converge);
      const z = target.z * emerge * (1 - converge);
      layer.style.setProperty('--x', `${x.toFixed(1)}px`);
      layer.style.setProperty('--y', `${y.toFixed(1)}px`);
      layer.style.setProperty('--z', `${z.toFixed(1)}px`);
    });
  };
  const queue = () => { if (document.body.classList.contains('world-on')) return; if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('portfolio:story-progress', event => { forcedProgress = clamp(event.detail); queue(); });
  reduced.addEventListener?.('change', queue);
  paint();
})();
