(() => {
  const section = document.querySelector('.build-sequence');
  if (!section) return;
  const stage = section.querySelector('.build-stage');
  const blocks = [
    section.querySelector('.build-block-react'),
    section.querySelector('.build-block-api'),
    section.querySelector('.build-block-data'),
  ];
  const enabled = matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => { const x = clamp(value); return x * x * (3 - 2 * x); };
  let queued = false;

  const update = () => {
    queued = false;
    if (!enabled.matches) {
      stage.removeAttribute('style');
      stage.classList.remove('is-dark');
      blocks.forEach(block => block.removeAttribute('style'));
      return;
    }
    const bounds = section.getBoundingClientRect();
    const distance = Math.max(1, bounds.height - innerHeight);
    const progress = clamp(-bounds.top / distance);
    const assemble = ease((progress - .05) / .5);
    const reveal = ease((progress - .42) / .3);
    const ship = ease((progress - .7) / .25);

    stage.style.setProperty('--sequence-progress', progress.toFixed(3));
    stage.style.setProperty('--block-opacity', (1 - reveal).toFixed(3));
    stage.style.setProperty('--phone-opacity', reveal.toFixed(3));
    stage.style.setProperty('--phone-scale', (.72 + reveal * .28).toFixed(3));
    stage.style.setProperty('--phone-turn', `${(-28 + reveal * 16).toFixed(1)}deg`);
    stage.style.setProperty('--phone-y', `${((1 - reveal) * 80 - ship * 12).toFixed(1)}px`);
    stage.style.setProperty('--dark-opacity', ship.toFixed(3));
    stage.style.setProperty('--ship-opacity', ship.toFixed(3));
    stage.style.setProperty('--stamp-scale', (.7 + ship * .3).toFixed(3));
    stage.classList.toggle('is-dark', ship > .55);

    const starts = [
      { x: -210, y: -165, turn: -34, spin: -15 },
      { x: 225, y: -115, turn: 31, spin: 12 },
      { x: 45, y: 200, turn: 38, spin: -10 },
    ];
    const destinations = [
      { x: -135, y: -125, turn: -18, spin: -5 },
      { x: 150, y: -75, turn: 15, spin: 6 },
      { x: 35, y: 155, turn: 20, spin: -4 },
    ];
    blocks.forEach((block, index) => {
      const start = starts[index];
      const end = destinations[index];
      block.style.setProperty('--x', `${(start.x * (1 - assemble) + end.x * assemble).toFixed(1)}px`);
      block.style.setProperty('--y', `${(start.y * (1 - assemble) + end.y * assemble).toFixed(1)}px`);
      block.style.setProperty('--z', `${(-80 * (1 - assemble)).toFixed(1)}px`);
      block.style.setProperty('--turn', `${(start.turn * (1 - assemble) + end.turn * assemble).toFixed(1)}deg`);
      block.style.setProperty('--spin', `${(start.spin * (1 - assemble) + end.spin * assemble).toFixed(1)}deg`);
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  enabled.addEventListener?.('change', queue);
  update();
})();
