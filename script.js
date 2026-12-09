const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
const recipient='vigneshms9962@gmail.com';
const tabIcon=document.querySelector('link[rel="icon"]');
if(tabIcon&&window.HTMLCanvasElement&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
  const ctx=canvas.getContext('2d');let frame=0;
  const drawTabIcon=()=>{
    if(document.hidden)return;
    ctx.clearRect(0,0,64,64);
    ctx.fillStyle='#090c10';ctx.beginPath();ctx.roundRect(0,0,64,64,15);ctx.fill();
    ctx.strokeStyle='#738d45';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(3,3,58,58,12);ctx.stroke();
    ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=8;
    ctx.strokeStyle='#365121';ctx.beginPath();ctx.moveTo(15,17);ctx.lineTo(32,49);ctx.lineTo(49,17);ctx.stroke();
    const progress=Math.min(frame/10,1);
    ctx.strokeStyle='#c8ff57';ctx.shadowColor='#c8ff57';ctx.shadowBlur=frame<11?8:2;ctx.beginPath();
    ctx.moveTo(32,49);ctx.lineTo(32-17*progress,49-32*progress);
    ctx.moveTo(32,49);ctx.lineTo(32+17*progress,49-32*progress);
    ctx.stroke();ctx.shadowBlur=0;
    tabIcon.href=canvas.toDataURL('image/png');tabIcon.type='image/png';
    frame=(frame+1)%19;
  };
  drawTabIcon();setInterval(drawTabIcon,160);
}
function gmailCompose(subject){const url=new URL('https://mail.google.com/mail/');url.searchParams.set('view','cm');url.searchParams.set('fs','1');url.searchParams.set('to',recipient);url.searchParams.set('su',subject);return url.href}
document.querySelectorAll('a[href^="mailto:"]').forEach(link=>{link.href=gmailCompose('Portfolio inquiry');link.target='_blank';link.rel='noopener noreferrer'});

const projects=[
 {category:'Mobile',title:'HRMS mobile app',summary:'A full-stack mobile HR system built during my Billiontags Creations internship.',features:['Payroll, attendance, and task management','Employee profiles and document management','Employee onboarding in an integrated mobile workflow'],stack:'React Native · Node.js · Express.js · MongoDB'},
 {category:'Mobile',title:'OTT video streaming app',summary:'A cross-platform streaming app for Android and iOS.',features:['Video playback with custom controls','Watch history and a personal list','Subtitles and adaptive streaming'],stack:'React Native · Node.js · Express.js · MongoDB'},
 {category:'AI / ML',title:'Multimodal cyberbullying detection',summary:'Analyzes text and image signals to detect cyberbullying.',features:['Bi-LSTM for text analysis','DenseNet121 and ResNet-YOLOv12 for image analysis','Real-time analysis, automated blocking, and Flask deployment'],stack:'Python · PyTorch · TensorFlow · Flask'},
 {category:'Systems',title:'Water management system',summary:'Pipeline monitoring and analysis with leak detection.',features:['Mechanical inspection','Pressure-drop alerts and leak detection','Dashboard visualization'],stack:'Python · MySQL · HTML · CSS · JavaScript'},
 {category:'Web',title:'Web development projects',summary:'Responsive websites and browser tools.',features:['Scientific calculator','Restaurant website with menu and booking form','Portfolio, commercial site, and text-to-speech converter'],stack:'HTML · CSS · JavaScript · Bootstrap · React.js · Web Speech API'}
];
const cards=[...document.querySelectorAll('.work-item')];
const spatialMotion=window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
cards.forEach((card,index)=>{const art=card.querySelector('.work-art');art.dataset.index=String(index+1).padStart(2,'0');art.addEventListener('pointermove',event=>{const box=art.getBoundingClientRect();art.style.setProperty('--pointer-x',`${event.clientX-box.left}px`);art.style.setProperty('--pointer-y',`${event.clientY-box.top}px`);if(spatialMotion){const x=(event.clientX-box.left)/box.width-.5,y=(event.clientY-box.top)/box.height-.5;art.style.setProperty('--art-rx',`${(-y*7).toFixed(2)}deg`);art.style.setProperty('--art-ry',`${(x*7).toFixed(2)}deg`)}});art.addEventListener('pointerleave',()=>{art.style.removeProperty('--pointer-x');art.style.removeProperty('--pointer-y');art.style.removeProperty('--art-rx');art.style.removeProperty('--art-ry')})});
const filters=document.createElement('div');filters.className='project-filters';filters.setAttribute('role','group');filters.setAttribute('aria-label','Filter projects');
['All','Mobile','AI / ML','Systems','Web'].forEach((name,index)=>{const button=document.createElement('button');button.type='button';button.textContent=name;button.className='filter-button'+(index===0?' active':'');button.setAttribute('aria-pressed',String(index===0));button.addEventListener('click',()=>{filters.querySelectorAll('button').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});cards.forEach((card,i)=>{card.hidden=name!=='All'&&projects[i].category!==name})});filters.append(button)});
document.querySelector('.work-list').before(filters);
const dialog=document.createElement('dialog');dialog.className='project-dialog';dialog.setAttribute('aria-label','Project details');dialog.innerHTML='<div class="dialog-top"><span>PROJECT FILE / VIGNESH M</span><button class="dialog-close" type="button" aria-label="Close project details">×</button></div><div class="dialog-body"></div>';document.body.append(dialog);
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
cards.forEach((card,index)=>{const project=projects[index],old=card.querySelector('.case-link'),button=document.createElement('button');button.type='button';button.className=old.className;button.innerHTML='EXPLORE PROJECT <b>↗</b>';button.setAttribute('aria-label','Explore '+project.title);button.addEventListener('click',()=>{const body=dialog.querySelector('.dialog-body');body.replaceChildren();const add=(tag,text,className)=>{const el=document.createElement(tag);el.textContent=text;if(className)el.className=className;body.append(el);return el};add('p',`${String(index+1).padStart(2,'0')} / ${project.category.toUpperCase()}`,'dialog-eyebrow');add('h2',project.title);add('p',project.summary,'dialog-summary');add('h3','What I built');const list=add('ul','');project.features.forEach(feature=>{const li=document.createElement('li');li.textContent=feature;list.append(li)});add('h3','Technology');add('p',project.stack,'dialog-stack');const contact=add('a','ASK ME ABOUT THIS PROJECT ↗','dialog-contact');contact.href=gmailCompose('Question about '+project.title);contact.target='_blank';contact.rel='noopener noreferrer';dialog.showModal()});old.replaceWith(button)});
const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);let queued=false;function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;queued=false}addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateProgress)}},{passive:true});updateProgress();
const revealTargets=document.querySelectorAll('.work-item,.stack-card,.about-copy,.contact h2');if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.14});revealTargets.forEach(target=>{target.classList.add('reveal');observer.observe(target)})}

const hrmsArt=document.querySelector('.hrms-art');
if(hrmsArt){const moduleButtons=[...hrmsArt.querySelectorAll('.hrms-modules button')];moduleButtons.forEach((button,index)=>button.addEventListener('click',()=>{moduleButtons.forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',String(item===button))});hrmsArt.querySelector('.hrms-display-label').textContent=`ACTIVE MODULE / ${String(index+1).padStart(2,'0')}`;hrmsArt.querySelector('.hrms-display strong').textContent=button.dataset.title;hrmsArt.querySelector('.hrms-display p').textContent=button.dataset.copy}))}

const heroVisual=document.querySelector('.hero-visual');
if(heroVisual&&spatialMotion){
  const stage=heroVisual.querySelector('.hero-stage');
  const heroSection=heroVisual.closest('.hero');
  const scrollScene=matchMedia('(min-width:761px) and (min-height:650px) and (prefers-reduced-motion:no-preference)');
  const current={x:-13,y:21,offset:0},target={x:-13,y:21,offset:0};
  let scrollProgress=0,pointerX=0,pointerY=0,pointerInside=false;
  let frame=0;
  const render=()=>{
    current.x+=(target.x-current.x)*.12;
    current.y+=(target.y-current.y)*.12;
    current.offset+=(target.offset-current.offset)*.12;
    stage.style.setProperty('--scene-rx',`${current.x.toFixed(2)}deg`);
    stage.style.setProperty('--scene-ry',`${current.y.toFixed(2)}deg`);
    stage.style.setProperty('--scene-y',`${current.offset.toFixed(2)}px`);
    if(Math.abs(target.x-current.x)+Math.abs(target.y-current.y)+Math.abs(target.offset-current.offset)>.06)frame=requestAnimationFrame(render);
    else frame=0;
  };
  const queue=()=>{if(!frame)frame=requestAnimationFrame(render)};
  const updateTargets=()=>{
    target.x=-13-scrollProgress*12-(pointerInside?pointerY*16:0);
    target.y=21+scrollProgress*29+(pointerInside?pointerX*28:0);
    target.offset=-scrollProgress*42;
    queue();
  };
  heroVisual.addEventListener('pointermove',event=>{
    const bounds=heroVisual.getBoundingClientRect();
    pointerX=(event.clientX-bounds.left)/bounds.width-.5;
    pointerY=(event.clientY-bounds.top)/bounds.height-.5;
    pointerInside=true;
    updateTargets();
  });
  heroVisual.addEventListener('pointerleave',()=>{pointerInside=false;updateTargets()});
  const updateScrollScene=()=>{
    const active=scrollScene.matches;
    heroSection.classList.toggle('is-scroll-scene',active);
    if(active){
      const bounds=heroSection.getBoundingClientRect();
      const distance=Math.max(1,bounds.height-innerHeight);
      scrollProgress=Math.max(0,Math.min(1,-bounds.top/distance));
      heroSection.style.setProperty('--hero-progress',scrollProgress.toFixed(3));
      heroSection.style.setProperty('--hero-copy-y',`${(-scrollProgress*56).toFixed(1)}px`);
      heroSection.style.setProperty('--hero-copy-opacity',Math.max(0,1-scrollProgress*2.25).toFixed(3));
      heroVisual.style.setProperty('--hero-visual-scale',(1+scrollProgress*.72).toFixed(3));
      heroVisual.style.setProperty('--hero-visual-x',`${(-scrollProgress*340).toFixed(1)}px`);
      heroVisual.style.setProperty('--hero-visual-y',`${(-scrollProgress*38).toFixed(1)}px`);
    }else{
      scrollProgress=0;
      heroSection.removeAttribute('style');
      heroVisual.removeAttribute('style');
    }
    updateTargets();
  };
  let scrollQueued=false;
  addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(()=>{scrollQueued=false;updateScrollScene()})}},{passive:true});
  addEventListener('resize',updateScrollScene);
  scrollScene.addEventListener?.('change',updateScrollScene);
  updateScrollScene();
}
