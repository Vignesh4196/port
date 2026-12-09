(() => {
  const main = document.querySelector('main');
  const about = main?.querySelector(':scope > .about');
  const story = main?.querySelector(':scope > .story');
  const work = main?.querySelector(':scope > .work');
  const stack = main?.querySelector(':scope > .stack-section');
  const experience = main?.querySelector(':scope > .experience-section');
  const contact = main?.querySelector(':scope > .contact');
  if (!about || !story || !work || !stack || !experience || !contact) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  reduced.addEventListener?.('change', () => location.reload());

  const projects = [...work.querySelectorAll('.work-item')];
  const projectNames = projects.map(project => project.querySelector('h3')?.textContent.trim() || 'Project');
  projects.forEach(project => project.remove());
  const projectIndex = document.createElement('div');
  projectIndex.className = 'journey-project-index';
  projectNames.forEach((name, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `<span>${String(index + 1).padStart(2, '0')}</span><b>${name}</b><i>&nearr;</i>`;
    button.addEventListener('click', () => seek(6.5 + index));
    projectIndex.append(button);
  });
  work.append(projectIndex);

  const journey = document.createElement('div');
  journey.className = 'journey';
  const stage = document.createElement('div');
  stage.className = 'journey-stage';
  const backdrop = document.createElement('div');
  backdrop.className = 'journey-backdrop';
  stage.append(backdrop);
  const scenes = [];
  const add = (element, start, end, label, side = 1) => {
    const scene = document.createElement('div');
    scene.className = 'journey-scene';
    if (element === story) scene.classList.add('journey-scene-story');
    if (element === contact) scene.classList.add('journey-scene-contact');
    scene.dataset.start = start;
    scene.dataset.end = end;
    scene.dataset.label = label;
    scene.dataset.side = side;
    scene.append(element);
    stage.append(scene);
    scenes.push({ scene, start, end, label, side });
  };
  add(about, 0, 1, '01 / PROFILE', -1);
  add(story, 1, 5, '02 / CODE TO PRODUCT', 1);
  add(work, 5, 6, '03 / PROJECTS', -1);
  projects.forEach((project, index) => add(project, 6 + index, 7 + index, `0${index + 4} / ${projectNames[index].toUpperCase()}`, index % 2 ? -1 : 1));
  add(stack, 11, 12, '09 / TOOLKIT', -1);
  add(experience, 12, 13, '10 / EXPERIENCE', 1);
  add(contact, 13, 14, '11 / CONTACT', -1);
  const rail = document.createElement('div');
  rail.className = 'journey-rail';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = '<span class="journey-rail-label">01 / PROFILE</span><i><b></b></i><span>SCROLL TO PLAY</span>';
  stage.append(rail);
  journey.append(stage);
  main.replaceChildren(journey);
  document.body.classList.add('journey-on');
  document.querySelector('.reading-progress')?.remove();
  const label = rail.querySelector('.journey-rail-label');
  const bar = rail.querySelector('i b');
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const top = () => journey.getBoundingClientRect().top + scrollY;
  const seek = unit => scrollTo({ top: top() + unit * innerHeight, behavior: reduced.matches ? 'instant' : 'smooth' });
  const fit = () => { journey.style.height = `${15 * innerHeight}px`; update(); };
  let queued = false;
  function update() {
    queued = false;
    const time = Math.max(0, Math.min(14, (scrollY - top()) / innerHeight));
    const nextIndex = scenes.findIndex(item => time < item.end);
    const activeIndex = nextIndex < 0 ? scenes.length - 1 : nextIndex;
    const boundaryIndex = scenes.findIndex((item, index) => index < scenes.length - 1 && Math.abs(time - item.end) <= .18);
    const wipe = boundaryIndex >= 0 ? smooth(scenes[boundaryIndex].end - .18, scenes[boundaryIndex].end + .18, time) : 0;
    const strongest = boundaryIndex >= 0 ? scenes[boundaryIndex + (wipe >= .5 ? 1 : 0)] : scenes[activeIndex];
    for (const [index, item] of scenes.entries()) {
      const scene = item.scene;
      const outgoing = index === boundaryIndex;
      const incoming = index === boundaryIndex + 1 && boundaryIndex >= 0;
      const visible = boundaryIndex >= 0 ? outgoing || incoming : index === activeIndex;
      const interactive = boundaryIndex >= 0 ? (wipe >= .65 ? incoming : outgoing) : index === activeIndex;
      scene.style.opacity = visible ? '1' : '0';
      scene.style.visibility = visible ? 'visible' : 'hidden';
      scene.style.zIndex = incoming ? '3' : '2';
      scene.style.clipPath = incoming ? `inset(0 ${((1 - wipe) * 100).toFixed(2)}% 0 0)` : 'none';
      scene.style.pointerEvents = interactive ? 'auto' : 'none';
      scene.inert = !interactive;
      const local = clamp((time - item.start) / (item.end - item.start));
      scene.style.setProperty('--object-x', `${((.5 - local) * 85).toFixed(1)}px`);
      scene.style.setProperty('--object-turn', `${((.5 - local) * 25).toFixed(1)}deg`);
      scene.style.setProperty('--object-scale', (.94 + Math.sin(local * Math.PI) * .07).toFixed(3));
    }
    label.textContent = strongest.label;
    bar.style.transform = `scaleX(${(time / 14).toFixed(4)})`;
    stage.classList.toggle('is-light', strongest.scene.contains(story) && time < 3.9);
    dispatchEvent(new CustomEvent('portfolio:story-progress', { detail: clamp((time - 1) / 4) }));
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', fit);
  fit();

  const destinations = { '#top': 0, '#about': .5, '#story': 1.5, '#work': 5.5, '#stack': 11.5, '#experience': 12.5 };
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    const unit = destinations[anchor.getAttribute('href')];
    if (unit === undefined) return;
    anchor.addEventListener('click', event => {
      event.preventDefault();
      history.pushState(null, '', anchor.getAttribute('href'));
      seek(unit);
    });
  });
  if (location.hash in destinations) seek(destinations[location.hash]);
})();
