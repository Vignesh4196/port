(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const scenes = [
    ...document.querySelectorAll('.about, .work-item, .stack-section, .experience-section, .contact'),
  ];
  if (!scenes.length) return;
  const clamp = value => Math.max(0, Math.min(1, value));
  const measure = element => {
    const box = element.getBoundingClientRect();
    return clamp((innerHeight - box.top) / (innerHeight + box.height));
  };
  let queued = false;
  const paint = () => {
    queued = false;
    if (!motion.matches) {
      scenes.forEach(scene => scene.removeAttribute('style'));
      document.documentElement.classList.remove('site-motion-ready');
      return;
    }
    document.documentElement.classList.add('site-motion-ready');
    for (const scene of scenes) {
      const progress = measure(scene);
      const signed = (progress - .5) * 2;
      const focus = 1 - Math.abs(signed);
      scene.style.setProperty('--scene-scroll', progress.toFixed(3));
      scene.style.setProperty('--scene-tilt', `${(-signed * 23).toFixed(1)}deg`);
      scene.style.setProperty('--scene-lift', `${(signed * -42).toFixed(1)}px`);
      scene.style.setProperty('--scene-scale', (.87 + focus * .17).toFixed(3));
      scene.style.setProperty('--scene-depth', `${(focus * 100).toFixed(1)}px`);
      scene.style.setProperty('--scene-fade', (.7 + focus * .3).toFixed(3));
      if (scene.classList.contains('stack-section')) {
        scene.querySelectorAll('.stack-card').forEach((card, index) => {
          const offset = index - 1.5;
          card.style.setProperty('--card-tilt', `${(-signed * 18 + offset * 5).toFixed(1)}deg`);
          card.style.setProperty('--card-rise', `${(-focus * 36 + Math.abs(offset) * 8).toFixed(1)}px`);
        });
      }
    }
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(paint);
    }
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  motion.addEventListener?.('change', queue);
  paint();
})();
