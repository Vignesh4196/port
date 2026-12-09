(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const selectors = [
    '.about', '.hero', '.ticker', '.build-stage-inner',
    '.work .section-top', '.project-filters', '.work-item',
    '.stack-section > .wrap', '.experience-section > .wrap',
    '.contact-inner', '.footer',
  ];
  const panels = selectors.flatMap(selector => [...document.querySelectorAll(selector)]);
  panels.forEach((panel, index) => {
    panel.classList.add('page-scene');
    panel.dataset.sceneSide = index % 2 ? 'right' : 'left';
  });
  const clamp = value => Math.max(0, Math.min(1, value));
  const documentTop = element => {
    let top = 0;
    for (let node = element; node; node = node.offsetParent) top += node.offsetTop;
    return top;
  };
  let queued = false;
  const update = () => {
    queued = false;
    if (preference.matches) {
      panels.forEach(panel => panel.removeAttribute('style'));
      document.documentElement.classList.remove('page-motion-active');
      return;
    }
    document.documentElement.classList.add('page-motion-active');
    const compact = innerWidth < 761;
    for (const panel of panels) {
      const top = documentTop(panel) - scrollY;
      const progress = clamp((innerHeight - top) / (innerHeight + panel.offsetHeight));
      const passage = progress * 2 - 1;
      const distance = Math.abs(passage);
      const side = panel.dataset.sceneSide === 'right' ? 1 : -1;
      const depth = compact ? 170 : 420;
      const tilt = compact ? 15 : 27;
      const slide = compact ? 24 : 90;
      const rise = compact ? 55 : 125;
      panel.style.setProperty('--page-x', `${(side * distance * slide).toFixed(1)}px`);
      panel.style.setProperty('--page-y', `${(-passage * rise).toFixed(1)}px`);
      panel.style.setProperty('--page-z', `${(-distance * depth).toFixed(1)}px`);
      panel.style.setProperty('--page-rx', `${(-passage * tilt).toFixed(1)}deg`);
      panel.style.setProperty('--page-ry', `${(side * distance * (compact ? 7 : 13)).toFixed(1)}deg`);
      panel.style.setProperty('--page-opacity', (.65 + (1 - distance) * .35).toFixed(3));
    }
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  preference.addEventListener?.('change', queue);
  update();
})();
