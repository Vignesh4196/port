import * as THREE from './vendor/three.module.js';
import portraitImageUrl from './assets/vignesh-cutout.png';
import phoneImageUrl from './assets/story-phone.png';
import resumeDataUrl from './resume.pdf';

(() => {
  const finishBoot = () => document.documentElement.classList.remove('portfolio-booting');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finishBoot(); return; }
  const main = document.querySelector('main');
  if (!main) { finishBoot(); return; }
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (error) {
    finishBoot();
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1 : 1.7));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const chapters = [
    { eyebrow: '01 / MEET THE DEVELOPER', title: 'M. Vignesh', copy: 'React Native and MERN developer in Chennai. I design and build mobile experiences, full-stack systems, and interfaces people can actually use.', action: 'Download resume', href: 'resume.pdf', download: true },
    { eyebrow: '02 / HOW I BUILD', title: 'Code becomes a product.', copy: 'A connected journey from interface to API to data. Scroll through the work behind each experience.', action: 'Explore my projects', jump: 2 },
    { eyebrow: '03 / FEATURED PROJECT 01', title: 'HRMS mobile app.', copy: 'A full-stack mobile HR system for payroll, attendance, tasks, employee profiles, documents, and onboarding.', action: 'Explore this project', project: 0 },
    { eyebrow: '04 / FEATURED PROJECT 02', title: 'OTT streaming app.', copy: 'Cross-platform video with custom playback, watch history, my-list, subtitles, and adaptive streaming.', action: 'Explore this project', project: 1 },
    { eyebrow: '05 / FEATURED PROJECT 03', title: 'Cyberbullying detection.', copy: 'A multimodal AI system combining text and image analysis for real-time moderation.', action: 'Explore this project', project: 2 },
    { eyebrow: '06 / FEATURED PROJECT 04', title: 'Water pipeline monitoring.', copy: 'Pressure-drop alerts, leak detection, and a dashboard for pipeline monitoring and analysis.', action: 'Explore this project', project: 3 },
    { eyebrow: '07 / FEATURED PROJECT 05', title: 'Web development lab.', copy: 'A calculator, restaurant website, portfolio, commercial site, and text-to-speech tool.', action: 'Explore this project', project: 4 },
    { eyebrow: '08 / EXPERIENCE', title: 'Learning by building.', copy: 'Billiontags Creations, GoGaga Entertainment, Leiten Technologies, and PWC International shaped my work alongside a B.E. in Computer Science.', action: 'Download resume', href: 'resume.pdf', download: true },
    { eyebrow: '09 / SKILLS', title: 'Languages & tools.', copy: 'Java, JavaScript, Python, SQL, HTML, and CSS. I build with React Native, React, Node.js, Express, MongoDB, and MySQL.', action: 'See all skills', skills: true },
    { eyebrow: '10 / CONTACT', title: 'Let’s build something.', copy: 'Email vigneshms9962@gmail.com or call +91 84282 76594. I would like to hear about your project.', action: 'Get in touch', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=vigneshms9962%40gmail.com&su=Portfolio%20inquiry', external: true },
  ];
  const chapterTags = [
    ['Java', 'JavaScript', 'Python', 'SQL'],
    ['React Native', 'Node.js', 'MongoDB'],
    ['React Native', 'Node.js', 'Express', 'MongoDB'],
    ['React Native', 'JavaScript', 'MongoDB'],
    ['Python', 'PyTorch', 'TensorFlow', 'Flask'],
    ['Python', 'MySQL', 'JavaScript'],
    ['HTML', 'CSS', 'JavaScript', 'React'],
    ['Billiontags', 'GoGaga', 'Leiten', 'PWC'],
    ['Java', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS'],
    ['Email', 'GitHub', 'LinkedIn'],
  ];
  const skillGroups = [
    ['Programming & queries', 'Java · JavaScript · Python · SQL'],
    ['Web fundamentals', 'HTML · CSS'],
    ['Mobile & frontend', 'React Native · React · Bootstrap'],
    ['Backend', 'Node.js · Express.js · Spring Boot · JWT'],
    ['Databases', 'MongoDB · MySQL'],
    ['AI & ML', 'TensorFlow · PyTorch · OpenCV · NumPy · Flask'],
    ['Tools & productivity', 'Git · VS Code · PowerShell/CMD · Netlify · Power BI · Tableau · MS Word · Excel'],
  ];

  const root = document.createElement('div');
  root.className = 'world-root';
  root.setAttribute('role', 'main');
  root.setAttribute('aria-label', 'M. Vignesh portfolio');
  root.innerHTML = `<div class="world-stage"><div class="world-canvas" aria-hidden="true"></div><div class="world-wash"></div><div class="world-hud"><p class="world-signature">M. VIGNESH <span> / REACT NATIVE + MERN</span></p><p class="world-eyebrow"></p><h1 class="world-title"></h1><p class="world-copy"></p><div class="world-tags" aria-label="Skills and technologies"></div><div class="world-actions"><a class="world-action" href="#"></a><div class="world-social"><a class="world-secondary" href="https://github.com/Vignesh4196" target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a class="world-secondary" href="https://www.linkedin.com/in/vignesh-m-a08bab259/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a class="world-secondary world-phone" href="tel:+918428276594">CALL ↗</a></div></div></div><div class="world-scroll-cue" aria-hidden="true">SCROLL</div></div>`;
  document.querySelector('.site-frame').append(root);
  root.querySelector('.world-canvas').append(renderer.domElement);
  const stage = root.querySelector('.world-stage');
  const hud = root.querySelector('.world-hud');
  const eyebrow = root.querySelector('.world-eyebrow');
  const title = root.querySelector('.world-title');
  const copy = root.querySelector('.world-copy');
  const tags = root.querySelector('.world-tags');
  const action = root.querySelector('.world-action');
  const phoneLink = root.querySelector('.world-phone');
  const scrollCue = root.querySelector('.world-scroll-cue');
  document.body.classList.add('world-on');
  document.querySelector('.reading-progress')?.remove();
  document.querySelectorAll('.topbar a[download]').forEach(link => { link.href = resumeDataUrl; });
  const skillsDialog = document.createElement('dialog');
  skillsDialog.className = 'world-skills-dialog';
  skillsDialog.setAttribute('aria-label', 'All skills and tools');
  skillsDialog.innerHTML = `<div class="world-skills-head"><span>SKILLS / M. VIGNESH</span><button type="button" aria-label="Close skills">×</button></div><div class="world-skills-body"><p class="world-skills-kicker">MY TOOLKIT</p><h2>What I work with.</h2><div class="world-skills-grid">${skillGroups.map(([group, items]) => `<div><h3>${group}</h3><p>${items}</p></div>`).join('')}</div></div>`;
  document.body.append(skillsDialog);
  skillsDialog.querySelector('button').addEventListener('click', () => skillsDialog.close());
  skillsDialog.addEventListener('click', event => { if (event.target === skillsDialog) skillsDialog.close(); });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#081420');
  scene.fog = new THREE.Fog('#081420', 36, 125);
  const camera = new THREE.PerspectiveCamera(37, innerWidth / innerHeight, .1, 500);
  scene.add(new THREE.HemisphereLight(0xc8f9ff, 0x0b2943, 2.25));
  const sun = new THREE.DirectionalLight(0xffffff, 3.4);
  sun.position.set(20, 36, 30);
  sun.castShadow = true;
  sun.shadow.mapSize.set(innerWidth < 760 ? 1024 : 2048, innerWidth < 760 ? 1024 : 2048);
  sun.shadow.camera.left = -42;
  sun.shadow.camera.right = 42;
  sun.shadow.camera.top = 42;
  sun.shadow.camera.bottom = -42;
  sun.shadow.bias = -.0003;
  scene.add(sun);
  const materials = {
    ink: new THREE.MeshStandardMaterial({ color: '#10243c', metalness: .35, roughness: .42 }),
    navy: new THREE.MeshStandardMaterial({ color: '#155278', metalness: .28, roughness: .42 }),
    blue: new THREE.MeshStandardMaterial({ color: '#3b9ddb', metalness: .16, roughness: .44 }),
    lime: new THREE.MeshStandardMaterial({ color: '#baff53', roughness: .5 }),
    cream: new THREE.MeshStandardMaterial({ color: '#214456', roughness: .75 }),
    green: new THREE.MeshStandardMaterial({ color: '#49c9a3', roughness: .52 }),
    red: new THREE.MeshStandardMaterial({ color: '#ec6e69', roughness: .5 }),
    glass: new THREE.MeshStandardMaterial({ color: '#8cc8e8', transparent: true, opacity: .55, metalness: .2, roughness: .25, side: THREE.DoubleSide }),
  };
  const box = (parent, w, h, d, material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const line = (parent, points, color = '#7fb0b6', width = 1) => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points.map(p => new THREE.Vector3(...p)));
    const mesh = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, linewidth: width }));
    parent.add(mesh);
    return mesh;
  };
  const canvasTexture = (width, height, paint) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    paint(ctx, width, height);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    return texture;
  };
  const screen = (parent, w, h, texture, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const labelTexture = (text, tint = '#11243a') => canvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#143248'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#42b5a1'; ctx.lineWidth = 5; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#e7fff6'; ctx.font = '700 46px Arial'; ctx.fillText(text, 24, 82);
  });
  const codeTexture = canvasTexture(640, 410, (ctx, w, h) => {
    ctx.fillStyle = '#101d2e'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#203047'; ctx.fillRect(0, 0, w, 36);
    ctx.fillStyle = '#81a0bd'; ctx.font = '18px monospace'; ctx.fillText('portfolio / src / App.tsx', 22, 26);
    ctx.fillStyle = '#16263b'; ctx.fillRect(0, 36, 165, h - 36);
    ['src', 'components', 'screens', 'api', 'database'].forEach((s, i) => { ctx.fillStyle = '#aac3d9'; ctx.font = '16px monospace'; ctx.fillText(s, 22 + i % 2 * 9, 80 + i * 47); });
    const colors = ['#e79abb', '#a9d7ff', '#a4df89', '#f4bd79', '#76d9e3'];
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(200 + (i % 3) * 26, 70 + i * 30, 140 + (i * 43) % 190, 7);
      ctx.fillStyle = '#526e8a'; ctx.fillRect(200 + (i % 2) * 35, 83 + i * 30, 85 + (i * 31) % 155, 5);
    }
  });
  const phoneTexture = canvasTexture(360, 650, (ctx, w, h) => {
    const gradient = ctx.createLinearGradient(0, 0, w, h); gradient.addColorStop(0, '#164786'); gradient.addColorStop(1, '#071c3d');
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f8f4e9'; ctx.font = '700 33px Arial'; ctx.fillText('HRMS', 25, 70);
    ctx.fillStyle = '#9dc7e8'; ctx.font = '17px Arial'; ctx.fillText('Good morning, team', 25, 108);
    ['PEOPLE', 'ATTENDANCE', 'LEAVES', 'PAYROLL'].forEach((s, i) => {
      const x = 24 + i % 2 * 160, y = 155 + Math.floor(i / 2) * 165;
      ctx.fillStyle = '#f5f1e9'; ctx.beginPath(); ctx.roundRect(x, y, 143, 138, 18); ctx.fill();
      ctx.fillStyle = '#154170'; ctx.font = '700 16px Arial'; ctx.fillText(s, x + 14, y + 80);
      ctx.strokeStyle = '#3772a2'; ctx.lineWidth = 5; ctx.strokeRect(x + 17, y + 20, 31, 31);
    });
    ctx.fillStyle = '#4da1e4'; ctx.fillRect(25, 540, 310, 8);
  });
  const ottTexture = canvasTexture(640, 360, (ctx, w, h) => {
    const gradient = ctx.createLinearGradient(0, 0, w, h); gradient.addColorStop(0, '#162542'); gradient.addColorStop(1, '#3e2263');
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f4f3ec'; ctx.font = '700 38px Arial'; ctx.fillText('NEXT STORY', 40, 75);
    ctx.beginPath(); ctx.arc(320, 185, 62, 0, Math.PI * 2); ctx.fillStyle = '#c5ff6a'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(305, 151); ctx.lineTo(305, 219); ctx.lineTo(355, 185); ctx.closePath(); ctx.fillStyle = '#14233a'; ctx.fill();
    ctx.fillStyle = '#7489b2'; ctx.fillRect(40, 315, 560, 7); ctx.fillStyle = '#c5ff6a'; ctx.fillRect(40, 315, 225, 7);
  });
  const webTexture = canvasTexture(640, 390, (ctx, w, h) => {
    ctx.fillStyle = '#f6f3ec'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#dfe7e2'; ctx.fillRect(0, 0, w, 44);
    ['#ed7b73', '#e9bc5e', '#6ebd92'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(24 + i * 20, 22, 6, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = '#11263c'; ctx.font = '700 56px Arial'; ctx.fillText('Build. Try things.', 42, 140);
    ['CALCULATOR', 'RESTAURANT', 'TEXT TO SPEECH'].forEach((s, i) => { ctx.fillStyle = ['#b8d9ed', '#e9d3bc', '#cce6d3'][i]; ctx.fillRect(42 + i * 187, 205, 170, 125); ctx.fillStyle = '#24384a'; ctx.font = '700 17px Arial'; ctx.fillText(s, 53 + i * 187, 270); });
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 210), new THREE.MeshStandardMaterial({ color: '#10273a', roughness: .95 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -.42, -72);
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(195, 65, '#2c7788', '#1b4659');
  grid.position.set(0, -.39, -72);
  scene.add(grid);
  box(scene, 1.1, .07, 157, materials.ink, 6.5, -.25, -72);
  for (let i = 0; i < 80; i++) box(scene, .08, .025, .9, materials.lime, 6.5, -.19, 6 - i * 2);
  const stations = [];
  for (let i = 0; i < 10; i++) {
    const group = new THREE.Group(); group.position.z = -i * 16; scene.add(group); stations.push(group);
    box(group, 11.2, .28, 9.4, i % 2 ? materials.cream : new THREE.MeshStandardMaterial({ color: '#18384b', roughness: .82 }), 0, -.17, 0);
    box(group, 11.4, .14, 9.6, materials.ink, 0, -.38, 0);
    const label = screen(group, 3.5, .88, labelTexture(`${String(i + 1).padStart(2, '0')} / ${['PROFILE','BUILD','HRMS','OTT','AI','WATER','WEB','ROLES','STACK','CONTACT'][i]}`), -3.6, .45, 4.56);
    label.rotation.x = -Math.PI / 2;
  }

  // One connected developer world. The camera moves through it instead of changing pages.
  const profile = stations[0];
  const portraitCanvas = document.createElement('canvas');
  portraitCanvas.width = 512; portraitCanvas.height = 720;
  const portraitCtx = portraitCanvas.getContext('2d');
  const portraitGradient = portraitCtx.createLinearGradient(0, 0, 512, 720);
  portraitGradient.addColorStop(0, '#237f86'); portraitGradient.addColorStop(1, '#0a2b4d');
  portraitCtx.fillStyle = portraitGradient; portraitCtx.fillRect(0, 0, 512, 720);
  const portraitTexture = new THREE.CanvasTexture(portraitCanvas);
  portraitTexture.colorSpace = THREE.SRGBColorSpace;
  const portraitSource = new Image();
  let portraitReady = false;
  portraitSource.onload = () => { portraitCtx.drawImage(portraitSource, 0, 0, 512, 720); portraitTexture.needsUpdate = true; portraitReady = true; if (!frame) frame = requestAnimationFrame(render); };
  portraitSource.onerror = () => { portraitReady = true; if (!frame) frame = requestAnimationFrame(render); };
  portraitSource.src = portraitImageUrl;
  const portraitPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.45, 6.22), new THREE.MeshBasicMaterial({ map: portraitTexture, depthTest: false, side: THREE.DoubleSide }));
  portraitPlane.position.set(-1.75, 3.48, 1.85);
  portraitPlane.rotation.y = .22;
  portraitPlane.renderOrder = 3;
  profile.add(portraitPlane);
  const profileHalo = new THREE.Mesh(new THREE.TorusGeometry(2.85, .085, 16, 72), new THREE.MeshStandardMaterial({ color: '#62ead1', emissive: '#31c8b0', emissiveIntensity: 1.7, metalness: .55, roughness: .28 }));
  profileHalo.position.set(-1.75, 3.25, .65);
  profileHalo.rotation.y = .22;
  profile.add(profileHalo);
  const portraitBack = box(profile, 5.4, 6.4, .34, new THREE.MeshStandardMaterial({ color: '#0d3545', metalness: .26, roughness: .48 }), -1.75, 3.3, .34);
  portraitBack.rotation.y = .22;
  const profilePodium = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.8, .7, 48), materials.navy);
  profilePodium.position.set(-1.75, .36, .7); profilePodium.castShadow = true; profile.add(profilePodium);
  const profileRim = new THREE.Mesh(new THREE.TorusGeometry(3.5, .07, 10, 48), new THREE.MeshBasicMaterial({ color: '#8cf5d2' }));
  profileRim.rotation.x = Math.PI / 2; profileRim.position.set(-1.75, .73, .7); profile.add(profileRim);
  const laptop = new THREE.Group();
  laptop.position.set(3.9, .3, -1.6);
  laptop.scale.setScalar(.59);
  profile.add(laptop);
  box(laptop, 6.7, .25, 4.5, materials.ink, .7, .42, .8);
  box(laptop, 6.7, 3.9, .22, materials.ink, .7, 2.35, -1.48);
  screen(laptop, 6.35, 3.58, codeTexture, .7, 2.35, -1.34);
  const keyboard = box(laptop, 5.5, .02, 2.1, new THREE.MeshStandardMaterial({ color: '#35445b', roughness: .8 }), .7, .56, 1.25);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) box(laptop, .34, .025, .28, materials.ink, -1.86 + c * .46, .585, .46 + r * .48);
  box(laptop, 1.25, .012, .85, materials.cream, .7, .57, 2.72);

  const build = stations[1];
  const layers = [];
  [materials.blue, materials.navy, materials.green].forEach((material, i) => {
    const layer = new THREE.Group(); layer.position.set(-1.3, 1.35 + i * 1.1, -.55 + i * .35); layer.rotation.y = -.18; build.add(layer);
    box(layer, 6.3, .3, 3.8, material);
    const words = ['REACT NATIVE / UI', 'NODE + EXPRESS / API', 'MONGODB / DATA'];
    const placard = screen(layer, 4.6, 1.15, labelTexture(words[i]), -.45, .18, 1.93); placard.rotation.x = -Math.PI / 2;
    layers.push(layer);
  });
  const phoneImage = new THREE.TextureLoader().load(phoneImageUrl);
  phoneImage.colorSpace = THREE.SRGBColorSpace;
  const phoneSprite = (parent, width, height, x = 0, y = 3.4, z = 0) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: phoneImage, transparent: true, depthWrite: false }));
    sprite.scale.set(width, height, 1); sprite.position.set(x, y, z); parent.add(sprite); return sprite;
  };
  const buildPhone = phoneSprite(build, 3.4, 5.1, 3.0, 2.9, 1.4);
  const hrms = stations[2];
  const hrmsPhone = phoneSprite(hrms, 4.8, 7.2, 1.15, 3.6, 1.2);
  for (let i = 0; i < 4; i++) { box(hrms, 1.1, 1.2 + i * .4, 1.1, i % 2 ? materials.green : materials.blue, -4 + i * 1.2, .6 + i * .2, -1.4); }

  const ott = stations[3];
  box(ott, 8.2, 4.7, .32, materials.ink, 0, 3.4, -1.6);
  screen(ott, 7.8, 4.3, ottTexture, 0, 3.4, -1.42);
  box(ott, .28, 1.25, .32, materials.ink, 0, .78, -1.6);
  box(ott, 2.8, .18, 1.3, materials.ink, 0, .18, -1.6);
  const ottPlayRing = new THREE.Mesh(new THREE.TorusGeometry(.92, .035, 8, 48), new THREE.MeshBasicMaterial({ color: '#baff53' }));
  ottPlayRing.position.set(0, 3.4, -1.34); ott.add(ottPlayRing);
  for (let i = 0; i < 3; i++) box(ott, 1.35, .14, 1.85, materials.blue, -3.2 + i * 3.2, .1, 2.8);

  const ai = stations[4];
  const aiNodes = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(.35 + row * .04, 16, 12), col % 2 ? materials.lime : materials.blue);
    sphere.position.set(-3.3 + col * 2.1, 1.1 + row * 1.45, -1.9 + row * .55); sphere.castShadow = true; ai.add(sphere); aiNodes.push(sphere);
    if (col > 0) line(ai, [[-3.3 + (col - 1) * 2.1, 1.1 + row * 1.45, -1.9 + row * .55], [sphere.position.x, sphere.position.y, sphere.position.z]], '#7fb6b1');
    if (row > 0) line(ai, [[sphere.position.x, sphere.position.y - 1.45, sphere.position.z - .55], [sphere.position.x, sphere.position.y, sphere.position.z]], '#7fb6b1');
  }
  box(ai, 8.2, .35, 1.0, materials.ink, 0, .18, 3.3);

  const water = stations[5];
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 3.8, 32), materials.blue); tank.position.set(-2.6, 2.1, -.8); tank.castShadow = true; water.add(tank);
  const tankTop = new THREE.Mesh(new THREE.CylinderGeometry(2.08, 2.08, .15, 32), materials.ink); tankTop.position.set(-2.6, 4.08, -.8); water.add(tankTop);
  const pipeMaterial = new THREE.MeshStandardMaterial({ color: '#51b8e7', metalness: .36, roughness: .32 });
  const makePipe = (points, radius) => { const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))); const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, radius, 10, false), pipeMaterial); mesh.castShadow = true; water.add(mesh); return curve; };
  const waterFlowPath = makePipe([[-2.6, 1.5, -.8], [-.5, 1.5, -.8], [1, 1.5, 1], [3.4, 1.5, 1]], .22);
  makePipe([[-2.6, 2.5, -.8], [0, 2.5, -.8], [2.4, 2.5, -1.7], [4, 2.5, -1.7]], .17);
  const waterDrops = Array.from({ length: 4 }, () => { const drop = new THREE.Mesh(new THREE.SphereGeometry(.28, 16, 12), new THREE.MeshBasicMaterial({ color: '#bafffd' })); water.add(drop); return drop; });
  for (let i = 0; i < 4; i++) box(water, .55, .35 + i * .55, .55, materials.green, 1.2 + i * .78, .2 + i * .27, 2.9);

  const web = stations[6];
  box(web, 8.6, 5.5, .28, materials.ink, .2, 3.3, -1.2);
  screen(web, 8.25, 5.15, webTexture, .2, 3.3, -1.04);
  box(web, 5.5, .22, 2.3, materials.ink, .2, .2, 2.8);
  const webCursor = box(web, .27, .27, .05, materials.lime, -3.1, 2.8, -.97);

  const stack = stations[8];
  const stackNames = ['LANGUAGES', 'MOBILE', 'BACKEND', 'DATABASES'];
  const stackRings = [];
  stackNames.forEach((name, i) => {
    const x = -3.8 + i * 2.55;
    box(stack, 2.0, 1.0 + i * .32, 2.4, [materials.blue, materials.green, materials.navy, materials.lime][i], x, .5 + i * .16, 0);
    const plate = screen(stack, 1.85, .52, labelTexture(name), x, 1.2 + i * .32, 1.24);
    box(stack, 1.4, .2, 1.7, materials.ink, x, 1.2 + i * .32, -1.1);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.65, .045, 8, 32), new THREE.MeshBasicMaterial({ color: '#baff53' }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(x, 1.42 + i * .32, 0); stack.add(ring); stackRings.push(ring);
  });

  const roles = stations[7];
  const roleLabels = ['BILLIONTAGS', 'GOGAGA', 'LEITEN', 'PWC'];
  const roleBeacons = [];
  roleLabels.forEach((name, i) => {
    const x = -3.6 + i * 2.4;
    box(roles, 1.85, 2.0 + i * .58, 2.1, i % 2 ? materials.blue : materials.navy, x, 1.0 + i * .29, 0);
    screen(roles, 1.72, .55, labelTexture(name), x, 1.5 + i * .58, 1.07);
    const beacon = box(roles, .5, .5, .5, materials.lime, x, 2.25 + i * .58, 0); roleBeacons.push(beacon);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 2; col++) {
      const height = 2.0 + i * .58;
      const y = .35 + row * .37;
      if (y < height - .5) box(roles, .36, .19, .03, row === 1 ? materials.lime : materials.green, x - .38 + col * .76, y, 1.07);
    }
  });

  const contactWorld = stations[9];
  box(contactWorld, 7.5, 4.8, .38, materials.ink, 0, 2.6, -.5);
  box(contactWorld, 6.7, 3.8, .1, materials.cream, 0, 2.6, -.25);
  const envelope = new THREE.Shape(); envelope.moveTo(-2.4, 0); envelope.lineTo(2.4, 0); envelope.lineTo(2.4, 2.5); envelope.lineTo(-2.4, 2.5); envelope.closePath();
  line(contactWorld, [[-2.35, 3.7, -.12], [0, 2.15, -.12], [2.35, 3.7, -.12]], '#1b5275');
  line(contactWorld, [[-2.35, 1.4, -.12], [0, 2.85, -.12], [2.35, 1.4, -.12]], '#1b5275');
  const contactHalo = new THREE.Mesh(new THREE.TorusGeometry(2.65, .035, 8, 64), new THREE.MeshBasicMaterial({ color: '#baff53' }));
  contactHalo.position.set(0, 2.6, -.09); contactWorld.add(contactHalo);
  for (let i = 0; i < 4; i++) box(contactWorld, .5, .5 + i * .45, .5, materials.lime, -4.5 + i * 3, .25 + i * .23, 2.9);

  const packetMaterial = new THREE.MeshStandardMaterial({ color: '#77c7a5', emissive: '#296d61', emissiveIntensity: .35 });
  const packets = Array.from({ length: 8 }, (_, i) => { const packet = box(scene, .55, .48, .55, packetMaterial, 6.5, .06, -i * 20); return packet; });
  const mobileFocalPoints = [-1.75, 1, 1.15, 0, 0, 0, 0, 0, 0, 0];
  const clamp = x => Math.max(0, Math.min(1, x));
  const origin = () => root.getBoundingClientRect().top + scrollY;
  let segmentPixels = innerHeight * 1.45;
  let target = 0;
  let playhead = 0;
  let frame = 0;
  let activeChapter = -1;
  let bootFinished = false;
  let lastFrameTime = performance.now();
  let lastDrawTime = 0;
  const jump = index => scrollTo(0, origin() + index * segmentPixels);
  const updateHud = index => {
    if (index === activeChapter) return;
    activeChapter = index;
    const chapter = chapters[index];
    eyebrow.textContent = chapter.eyebrow;
    title.textContent = chapter.title;
    copy.textContent = chapter.copy;
    tags.replaceChildren(...chapterTags[index].map(label => { const item = document.createElement('span'); item.textContent = label; return item; }));
    phoneLink.classList.toggle('is-visible', index === 9);
    action.textContent = chapter.action + ' ↗';
    action.removeAttribute('download');
    action.removeAttribute('target');
    action.removeAttribute('rel');
    if (chapter.jump !== undefined) { action.href = '#work'; action.onclick = event => { event.preventDefault(); jump(chapter.jump); }; }
    else if (chapter.project !== undefined) { action.href = '#project'; action.onclick = event => { event.preventDefault(); main.querySelectorAll('.work-item .case-link')[chapter.project]?.click(); }; }
    else if (chapter.skills) { action.href = '#skills'; action.onclick = event => { event.preventDefault(); skillsDialog.showModal(); }; }
    else { action.onclick = null; action.href = chapter.download ? resumeDataUrl : chapter.href; if (chapter.download) action.download = 'M_Vignesh_Resume.pdf'; if (chapter.external) { action.target = '_blank'; action.rel = 'noopener noreferrer'; } }
    scrollCue.classList.toggle('is-hidden', index === chapters.length - 1);
  };
  const resize = () => {
    const width = innerWidth, height = innerHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.fov = width < 760 ? 56 : width < 1100 ? 39 : 37;
    camera.updateProjectionMatrix();
    segmentPixels = height * 1.45;
    root.style.height = `${9 * segmentPixels + height}px`;
    onScroll();
  };
  const render = () => {
    frame = 0;
    if (document.hidden) return;
    const now = performance.now();
    const moving = Math.abs(target - playhead) > .0005;
    if (!moving && now - lastDrawTime < (innerWidth < 760 ? 42 : 32)) { frame = requestAnimationFrame(render); return; }
    const elapsed = Math.min((now - lastFrameTime) / 1000, .12);
    lastFrameTime = now;
    const time = now / 1000;
    playhead += (target - playhead) * (1 - Math.exp(-2.3 * elapsed));
    if (Math.abs(target - playhead) < .0005) playhead = target;
    const z = -playhead * 16;
    if (innerWidth < 760) {
      const chapter = Math.floor(playhead);
      const fraction = playhead - chapter;
      const eased = fraction * fraction * (3 - 2 * fraction);
      const focusX = mobileFocalPoints[chapter] + ((mobileFocalPoints[Math.min(chapter + 1, 9)] - mobileFocalPoints[chapter]) * eased);
      camera.position.set(focusX + 3.1 + Math.sin(playhead * .8) * .35, 12.5, z + 19);
      camera.lookAt(focusX, 5, z - 2);
    } else {
      camera.position.set(9 + Math.sin(playhead * .8) * 1.2, 14 + Math.sin(playhead * .45) * .5, z + 21);
      camera.lookAt(innerWidth < 1100 ? -4.7 : -3.2, 1.8, z - 3);
    }
    sun.position.z = z + 20;
    portraitPlane.position.y = 3.48 + Math.sin(time * .8) * .08;
    portraitPlane.rotation.y = .22 + Math.sin(time * .5) * .025;
    profileHalo.rotation.z = Math.sin(time * .6) * .075;
    laptop.rotation.y = Math.sin(time * .45) * .035;
    packets.forEach((packet, i) => { packet.position.z = 8 - ((time * 1.45 + i * 22) % 167); packet.rotation.y = time * .7 + i; });
    layers.forEach((layer, i) => { layer.position.y = 1.35 + i * 1.1 + Math.sin(time * 1.1 + i) * .18; layer.rotation.y = -.18 + Math.sin(time * .65 + i) * .065; });
    buildPhone.position.y = 2.9 + Math.sin(time * .95) * .2;
    buildPhone.material.rotation = Math.sin(time * .65) * .035;
    hrmsPhone.position.y = 3.6 + Math.sin(time * .8 + 1) * .23;
    hrmsPhone.material.rotation = Math.sin(time * .55 + 1) * .035;
    ottPlayRing.rotation.z = time * .22;
    aiNodes.forEach((node, i) => { node.scale.setScalar(1 + Math.sin(time * 1.7 + i * .6) * .16); node.position.y = 1.1 + Math.floor(i / 4) * 1.45 + Math.sin(time * .7 + i) * .07; });
    waterDrops.forEach((drop, i) => { drop.position.copy(waterFlowPath.getPointAt((time * .12 + i / waterDrops.length) % 1)); drop.scale.setScalar(.85 + Math.sin(time * 2 + i) * .15); });
    webCursor.position.x = -3.1 + (time * .8) % 6.1;
    webCursor.position.y = 2.8 + Math.sin(time * .9) * .3;
    stackRings.forEach((ring, i) => { ring.position.y = 1.42 + i * .32 + Math.sin(time * 1.1 + i) * .15; ring.rotation.y = time * .28 + i; });
    roleBeacons.forEach((beacon, i) => { beacon.rotation.y = time * .5 + i; beacon.scale.setScalar(1 + Math.sin(time * 1.2 + i) * .15); });
    contactHalo.scale.setScalar(1 + Math.sin(time * 1.1) * .055);
    contactHalo.rotation.z = Math.sin(time * .5) * .09;
    const index = Math.max(0, Math.min(chapters.length - 1, Math.floor(playhead + .25)));
    updateHud(index);
    const fade = .28 + .72 * Math.max(0, Math.min(1, Math.abs(playhead - (Math.floor(playhead) + .75)) / .12));
    hud.style.opacity = String(fade);
    hud.classList.toggle('is-transitioning', fade < .75);
    renderer.render(scene, camera);
    if (portraitReady && !bootFinished) { bootFinished = true; finishBoot(); }
    lastDrawTime = now;
    frame = requestAnimationFrame(render);
  };
  function onScroll() { target = Math.max(0, Math.min(9, (scrollY - origin()) / segmentPixels)); if (!frame) frame = requestAnimationFrame(render); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', resize);
  addEventListener('visibilitychange', () => { if (!document.hidden && !frame) { lastFrameTime = performance.now(); frame = requestAnimationFrame(render); } });
  resize();

  const destinations = { '#top': 0, '#about': 0, '#story': 1, '#work': 2, '#experience': 7, '#stack': 8 };
  document.querySelectorAll('.topbar a[href^="#"]').forEach(anchor => anchor.addEventListener('click', event => {
    const chapter = destinations[anchor.getAttribute('href')];
    if (chapter === undefined) return;
    event.preventDefault();
    jump(chapter);
    document.querySelector('.nav-links')?.classList.remove('open');
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
  }));
  if (location.hash in destinations) jump(destinations[location.hash]);
})();
