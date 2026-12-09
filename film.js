(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) return;

  const hero = document.querySelector('.hero-visual');
  const sceneSections = [
    ['.hero', 'INTRO'],
    ['.build-sequence', 'CODE TO PRODUCT'],
    ['.work', 'SELECTED BUILDS'],
    ['.stack-section', 'TOOLKIT'],
    ['.about', 'THE DEVELOPER'],
    ['.experience-section', 'EXPERIENCE'],
    ['.contact', 'CONNECT'],
  ].map(([selector, label]) => ({ element: document.querySelector(selector), label }))
    .filter(scene => scene.element)
    .sort((a, b) => a.element.offsetTop - b.element.offsetTop)
    .map((scene, index) => ({ ...scene, label: `${String(index + 1).padStart(2, '0')} / ${scene.label}` }));

  const frame = document.createElement('div');
  frame.className = 'film-frame';
  frame.setAttribute('aria-hidden', 'true');
  const grain = document.createElement('div');
  grain.className = 'film-grain';
  grain.setAttribute('aria-hidden', 'true');
  const hud = document.createElement('div');
  hud.className = 'film-hud';
  hud.setAttribute('aria-hidden', 'true');
  hud.innerHTML = '<span class="film-hud-scene">01 / INTRO</span><span class="film-hud-track"><i></i></span><span class="film-hud-time">00:00:00</span>';
  document.body.append(frame, grain, hud);

  const sceneLabel = hud.querySelector('.film-hud-scene');
  const progress = hud.querySelector('.film-hud-track i');
  const timecode = hud.querySelector('.film-hud-time');
  let scrollQueued = false;
  const updateFilmPosition = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const position = Math.max(0, Math.min(1, scrollY / maxScroll));
    const playhead = scrollY + innerHeight * .45;
    let current = sceneSections[0];
    for (const scene of sceneSections) {
      if (scene.element.offsetTop <= playhead) current = scene;
    }
    if (current) sceneLabel.textContent = current.label;
    progress.style.transform = `scaleX(${position})`;
    const totalFrames = Math.floor(position * 60 * 24);
    const seconds = Math.floor(totalFrames / 24);
    const frames = totalFrames % 24;
    const minutes = Math.floor(seconds / 60);
    timecode.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
    scrollQueued = false;
  };
  addEventListener('scroll', () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(updateFilmPosition);
    }
  }, { passive: true });
  addEventListener('resize', updateFilmPosition);
  updateFilmPosition();

  const titles = document.querySelectorAll('.hero h1,.section-top h2,.about-copy h2,.contact h2');
  const shots = document.querySelectorAll('.work-art,.stack-card');
  const lines = document.querySelectorAll('.timeline article');
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in-view');
        reveal.unobserve(entry.target);
      }
    }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
    titles.forEach(el => { el.classList.add('film-title'); reveal.observe(el); });
    shots.forEach(el => { el.classList.add('film-shot'); reveal.observe(el); });
    lines.forEach(el => { el.classList.add('film-line'); reveal.observe(el); });
  }

  if (!hero || !window.HTMLCanvasElement) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'film-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);
  const record = document.createElement('div');
  record.className = 'film-record';
  record.setAttribute('aria-hidden', 'true');
  record.innerHTML = '<i></i><span>LIVE MOTION / LOOP</span>';
  hero.append(record);
  const context = canvas.getContext('2d');
  if (!context) return;
  let width = 0, height = 0, frameId = 0, lastPaint = 0, visible = true;
  const resizeCanvas = () => {
    const box = hero.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const paint = now => {
    frameId = 0;
    if (!visible || document.hidden) return;
    if (now - lastPaint >= 33) {
      const t = now * .00018;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'screen';
      const lights = [
        { x: .18 + Math.sin(t * 1.3) * .13, y: .32, radius: .55, color: '107,224,216' },
        { x: .79 + Math.cos(t * .8) * .12, y: .7, radius: .5, color: '162,117,255' },
        { x: .5 + Math.sin(t * .7) * .22, y: .48, radius: .35, color: '200,255,87' },
      ];
      for (const light of lights) {
        const x = light.x * width, y = light.y * height, r = light.radius * width;
        const gradient = context.createRadialGradient(x, y, 0, x, y, r);
        gradient.addColorStop(0, `rgba(${light.color},.19)`);
        gradient.addColorStop(.45, `rgba(${light.color},.07)`);
        gradient.addColorStop(1, `rgba(${light.color},0)`);
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      }
      context.save();
      context.translate(width * (.25 + Math.sin(t) * .1), height * .4);
      context.rotate(-.4);
      const beam = context.createLinearGradient(-150, 0, 150, 0);
      beam.addColorStop(0, 'rgba(200,255,87,0)');
      beam.addColorStop(.5, 'rgba(200,255,87,.08)');
      beam.addColorStop(1, 'rgba(200,255,87,0)');
      context.fillStyle = beam;
      context.fillRect(-150, -height, 300, height * 2);
      context.restore();
      context.globalCompositeOperation = 'source-over';
      lastPaint = now;
    }
    frameId = requestAnimationFrame(paint);
  };
  const queuePaint = () => { if (!frameId && visible && !document.hidden) frameId = requestAnimationFrame(paint); };
  resizeCanvas();
  queuePaint();
  if ('ResizeObserver' in window) new ResizeObserver(resizeCanvas).observe(hero);
  else addEventListener('resize', resizeCanvas);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) queuePaint();
      else if (frameId) { cancelAnimationFrame(frameId); frameId = 0; }
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', queuePaint);
})();
