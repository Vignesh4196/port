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
    scenes.push({ scene, element, start, end, label, side });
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
  let unitPixels = innerHeight * 1.9;
  const seek = unit => scrollTo(0, top() + unit * unitPixels);
  const fit = () => { unitPixels = innerHeight * 1.9; journey.style.height = `${14 * unitPixels + innerHeight}px`; render(playhead); onScroll(); };
  let targetTime = 0;
  let playhead = 0;
  let frame = 0;
  function render(time) {
    let strongest = scenes[0];
    let highest = -1;
    for (const [index, item] of scenes.entries()) {
      const scene = item.scene;
      const entered = item.start === 0 ? 1 : smooth(item.start - .03, item.start + .12, time);
      const remaining = item.end === 14 ? 1 : 1 - smooth(item.end - .12, item.end + .03, time);
      const opacity = Math.min(entered, remaining);
      scene.style.opacity = opacity.toFixed(3);
      scene.style.visibility = opacity < .004 ? 'hidden' : 'visible';
      scene.style.zIndex = index + 2;
      scene.style.pointerEvents = opacity > .75 ? 'auto' : 'none';
      scene.inert = opacity <= .75;
      scene.style.transform = `scale(${(.86 + entered * .14 + (1 - remaining) * .09).toFixed(3)})`;
      scene.style.filter = `blur(${((1 - opacity) * 6).toFixed(2)}px)`;
      const local = clamp((time - item.start) / (item.end - item.start));
      scene.style.setProperty('--object-tilt', `${((.5 - local) * 12).toFixed(1)}deg`);
      scene.style.setProperty('--object-scale', (.91 + Math.sin(local * Math.PI) * .12).toFixed(3));
      const revealItems = item.element === work ? [...projectIndex.children] :
        item.element === stack ? [...stack.querySelectorAll('.stack-card')] :
        item.element === experience ? [...experience.querySelectorAll('.timeline article')] : [];
      revealItems.forEach((child, childIndex) => {
        const reveal = smooth(childIndex * .04, childIndex * .04 + .27, local);
        child.style.opacity = (.22 + reveal * .78).toFixed(3);
        child.style.transform = `perspective(900px) rotateX(${((1 - reveal) * 18).toFixed(1)}deg) scale(${(.94 + reveal * .06).toFixed(3)})`;
      });
      if (opacity > highest) { highest = opacity; strongest = item; }
    }
    label.textContent = strongest.label;
    bar.style.transform = `scaleX(${(time / 14).toFixed(4)})`;
    stage.classList.toggle('is-light', strongest.scene.contains(story) && time < 3.9);
    dispatchEvent(new CustomEvent('portfolio:story-progress', { detail: clamp((time - 1) / 4) }));
  }
  const tick = () => {
    frame = 0;
    playhead += (targetTime - playhead) * .09;
    if (Math.abs(targetTime - playhead) < .001) playhead = targetTime;
    render(playhead);
    if (playhead !== targetTime) frame = requestAnimationFrame(tick);
  };
  function onScroll() {
    targetTime = Math.max(0, Math.min(14, (scrollY - top()) / unitPixels));
    if (!frame) frame = requestAnimationFrame(tick);
  }
  addEventListener('scroll', onScroll, { passive: true });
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
