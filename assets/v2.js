'use strict';
(() => {
const $ = selector => document.querySelector(selector);
const intro = $('#pph-cinema'), arcade = $('#pph-arcade-frame');
const scanline=document.createElement('div');scanline.className='portfolio-scanline';scanline.setAttribute('aria-hidden','true');document.body.prepend(scanline);
// One owner for arcade visibility. Native dialog isolates focus and pointer events.
if('scrollRestoration' in history)history.scrollRestoration='manual';
function resetPortfolioPosition(){
  if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
  const root=document.documentElement,previousBehavior=root.style.scrollBehavior;root.style.scrollBehavior='auto';
  const resetDocument=doc=>{try{doc.documentElement.scrollTop=0;doc.body.scrollTop=0;for(const node of doc.querySelectorAll('*'))if(node.scrollTop)node.scrollTop=0;doc.defaultView?.scrollTo(0,0)}catch{}};
  resetDocument(document);
  for(const frame of document.querySelectorAll('iframe')){try{if(frame.contentDocument)resetDocument(frame.contentDocument)}catch{}}
  window.scrollTo(0,0);
  requestAnimationFrame(()=>{document.documentElement.scrollTop=0;document.body.scrollTop=0;window.scrollTo(0,0);root.style.scrollBehavior=previousBehavior});
}
function closeArcade(){
  try{arcade.contentWindow?.postMessage('leave-arcade',location.origin)}catch{}
  intro.close();intro.classList.add('cinema-out');arcade.src='about:blank';document.body.style.overflow='';resetPortfolioPosition();dispatchEvent(new Event('portfolio-arcade-visibility'));
}
function openArcade(){intro.classList.remove('cinema-out');$('#arcade-close').hidden=false;arcade.src='arcade/index.html?embedded=1';intro.showModal();document.body.style.overflow='hidden';dispatchEvent(new Event('portfolio-arcade-visibility'));}
$('#pph-replay-intro').addEventListener('click',openArcade);
$('#arcade-close').addEventListener('click',closeArcade);
intro.addEventListener('cancel',event=>{event.preventDefault();closeArcade();});
addEventListener('message',event=>{if(event.origin===location.origin&&event.source===arcade.contentWindow){if(event.data==='overdrive-ready')$('#arcade-close').hidden=true;if(event.data==='enter-portfolio')closeArcade();}});
function sendArcadeTheme(){try{arcade.contentWindow?.postMessage({type:'portfolio-theme',theme:document.documentElement.dataset.theme,preference:portfolioTheme.preference},location.origin)}catch{}}
arcade.addEventListener('load',()=>{if(intro.open&&arcade.getAttribute('src')!=='about:blank'){$('#arcade-close').hidden=true;arcade.focus();}sendArcadeTheme();});
addEventListener('portfolio-theme-change',sendArcadeTheme);
// The arcade is the welcome screen on a fresh visit. A one-time query is used only by
// the standalone arcade's View Portfolio link so that it can enter the portfolio.
if(new URLSearchParams(location.search).get('view')==='portfolio'){history.replaceState(history.state,'',location.pathname);resetPortfolioPosition();}
else openArcade();
const themeButton=$('#theme-toggle'),themeLabelText=themeButton.querySelector('.nav-action-label');
function themeLabel(){const label=document.documentElement.dataset.theme==='dark'?'Light mode':'Dark mode';themeLabelText.textContent=label;themeButton.setAttribute('aria-label','Switch to '+label.toLowerCase());}
function toggleTheme(){portfolioTheme.set(document.documentElement.dataset.theme==='dark'?'light':'dark');}
themeButton.addEventListener('click',toggleTheme);addEventListener('portfolio-theme-change',themeLabel);themeLabel();
const menu=$('#menu-toggle'),links=$('#mobile-links');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');links.classList.toggle('open',open);}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
const tabs=[...document.querySelectorAll('.about-tab')];
function activateTab(id,focus=false){tabs.forEach(tab=>{const active=tab.getAttribute('aria-controls')===id;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;if(active&&focus)tab.focus();});}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activateTab(tab.getAttribute('aria-controls')));tab.addEventListener('keydown',event=>{let n;if(event.key==='ArrowRight')n=(i+1)%tabs.length;else if(event.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(event.key==='Home')n=0;else if(event.key==='End')n=tabs.length-1;else return;event.preventDefault();activateTab(tabs[n].getAttribute('aria-controls'),true);});});
function route(id,update=true){if(['experience','certs','education'].includes(id))activateTab(id);const target=document.getElementById(id);if(!target)return;if(update)history.pushState(null,'','#'+id);target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});setMenu(false);}
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();route(link.hash.slice(1));}));
activateTab(['experience','certs','education'].includes(location.hash.slice(1))?location.hash.slice(1):'experience');
addEventListener('hashchange',()=>route(location.hash.slice(1),false));addEventListener('popstate',()=>route(location.hash.slice(1)||'top',false));
if(location.hash)requestAnimationFrame(()=>route(location.hash.slice(1),false));
const device=$('#demo-device'),full=$('#demo-fullscreen');
const nowraFrame=$('#nowra-demo');
function sendDemoTheme(){nowraFrame.contentWindow?.postMessage({type:'portfolio-theme',theme:document.documentElement.dataset.theme,preference:portfolioTheme.preference},'*');}
nowraFrame.addEventListener('load',sendDemoTheme);
addEventListener('portfolio-theme-change',sendDemoTheme);
addEventListener('message',event=>{
  if(event.source!==nowraFrame.contentWindow||!event.data)return;
  if(event.data.type==='nowra-theme-request'){sendDemoTheme();return;}
  if(event.data.type==='nowra-return-to-projects'){if(device.classList.contains('expanded'))collapseDemo();route('projects');return;}
  if(event.data.type==='nowra-theme-set'&&['system','light','dark'].includes(event.data.preference))portfolioTheme.set(event.data.preference);
});
sendDemoTheme();
const fullscreenBackground=[...document.querySelectorAll('body > nav, main > :not(#projects), body > footer, .nowra-copy, .nowra-section-heading')];
let fullscreenPlaceholder=null,fullscreenScrollY=0;
function collapseDemo(){
  fullscreenBackground.forEach(el=>el.inert=false);
  device.removeAttribute('role');device.removeAttribute('aria-modal');device.classList.remove('expanded');
  if(fullscreenPlaceholder?.parentNode)fullscreenPlaceholder.replaceWith(device);
  fullscreenPlaceholder=null;full.textContent='Fullscreen';full.setAttribute('aria-label','Expand NOWRA demo');
  document.body.style.overflow='';window.scrollTo(0,fullscreenScrollY);full.focus({preventScroll:true});
}
function expandDemo(){
  fullscreenScrollY=window.scrollY;fullscreenBackground.forEach(el=>el.inert=true);
  device.setAttribute('role','dialog');device.setAttribute('aria-modal','true');device.setAttribute('aria-label','NOWRA fullscreen demo');
  fullscreenPlaceholder=document.createComment('NOWRA preview position');device.before(fullscreenPlaceholder);document.body.append(device);
  device.classList.add('expanded');full.textContent='Close fullscreen';full.setAttribute('aria-label','Close NOWRA fullscreen');
  document.body.style.overflow='hidden';full.focus({preventScroll:true});
}
full.addEventListener('click',()=>{if(device.classList.contains('expanded'))collapseDemo();else expandDemo();});
function demoKeyboard(event){if(event.key==='Escape'&&device.classList.contains('expanded')){event.preventDefault();collapseDemo();}}
addEventListener('keydown',demoKeyboard);
// Escape must also work while focus is inside the same-origin application.
nowraFrame.addEventListener('load',()=>{nowraFrame.contentWindow?.addEventListener('keydown',demoKeyboard);});
const palette=$('#command-palette'),search=$('#palette-search'),results=$('#palette-results');let previousFocus,index=0;
const entries=[['Home',()=>route('top')],['Projects',()=>route('projects')],['Skills',()=>route('skills')],['Experience',()=>route('experience')],['Certifications',()=>route('certs')],['Education',()=>route('education')],['Contact',()=>route('contact')],['Download Resume PDF',()=>$('#resume-link').click()],['Theme: Light',()=>portfolioTheme.set('light')],['Theme: Dark',()=>portfolioTheme.set('dark')],['Theme: System preference',()=>portfolioTheme.set('system')]];
function closePalette(){palette.close();previousFocus?.focus();}
function render(){index=0;results.replaceChildren();entries.filter(([label])=>label.toLowerCase().includes(search.value.toLowerCase())).forEach(([label,action])=>{const button=document.createElement('button');button.textContent=label;button.addEventListener('click',()=>{closePalette();action();});results.append(button);});if(!results.children.length){const p=document.createElement('p');p.textContent='No matching commands.';results.append(p);}select();}
function select(){[...results.querySelectorAll('button')].forEach((button,i)=>{button.classList.toggle('selected',i===index);});}
function openPalette(){if(palette.open)return;previousFocus=document.activeElement;search.value='';render();palette.showModal();search.focus();}
$('#palette-open').addEventListener('click',openPalette);$('#palette-close').addEventListener('click',closePalette);palette.addEventListener('cancel',event=>{event.preventDefault();closePalette();});search.addEventListener('input',render);
palette.addEventListener('keydown',event=>{const buttons=[...results.querySelectorAll('button')];if(['ArrowDown','ArrowUp'].includes(event.key)){event.preventDefault();if(!buttons.length)return;index=(index+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length;select();buttons[index].focus();}else if(event.key==='Enter'&&document.activeElement===search){event.preventDefault();buttons[index]?.click();}});
addEventListener('keydown',event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();palette.open?closePalette():openPalette();}if(event.key==='Escape'&&links.classList.contains('open')){setMenu(false);menu.focus();}});
// Lightweight v1-inspired pointer, glow, and comet trail. The browser cursor stays
// native over the live NOWRA iframe; animation work is scheduled only while moving.
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const canvas=document.createElement('canvas');canvas.id='portfolio-vfx-canvas';canvas.setAttribute('aria-hidden','true');
  const glow=document.createElement('div');glow.id='portfolio-cursor-glow';glow.setAttribute('aria-hidden','true');
  const point=document.createElement('div');point.id='portfolio-cursor-point';point.setAttribute('aria-hidden','true');
  document.body.append(canvas,glow,point);
  const ctx=canvas.getContext('2d',{alpha:true});
  let width=0,height=0,dpr=1,raf=0,lastFrame=0,lastParticle=0,overDemo=false,mouse={x:-100,y:-100},smooth={x:-100,y:-100},particles=[];
  function resizeFx(){width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
  function scheduleFx(){if(!raf&&!document.hidden)raf=requestAnimationFrame(drawFx);}
  function drawFx(now){
    raf=0;if(document.hidden)return;
    const dt=Math.min(.04,(now-lastFrame)/1000||.016);lastFrame=now;
    smooth.x+=(mouse.x-smooth.x)*Math.min(1,dt*20);smooth.y+=(mouse.y-smooth.y)*Math.min(1,dt*20);
    const active=point.classList.contains('is-active'),size=active?42:30;
    point.style.transform=`translate3d(${mouse.x-size/2}px,${mouse.y-size/2}px,0)`;
    const glowSize=Math.min(360,width,height);glow.style.width=glow.style.height=glowSize+'px';const glowX=Math.max(0,Math.min(width-glowSize,smooth.x-glowSize/2)),glowY=Math.max(0,Math.min(height-glowSize,smooth.y-glowSize/2));glow.style.transform=`translate3d(${glowX}px,${glowY}px,0)`;
    ctx.clearRect(0,0,width,height);
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
      if(p.life<=0){particles.splice(i,1);continue;}
      const dark=document.documentElement.dataset.theme==='dark';ctx.beginPath();ctx.fillStyle=`hsla(${p.hue},78%,${dark?72:48}%,${p.life/p.max*.5})`;
      ctx.shadowColor=`hsl(${p.hue},78%,65%)`;ctx.shadowBlur=6;ctx.arc(p.x,p.y,p.radius*(p.life/p.max),0,Math.PI*2);ctx.fill();
    }
    ctx.shadowBlur=0;
    if(particles.length||Math.abs(mouse.x-smooth.x)>.25||Math.abs(mouse.y-smooth.y)>.25)scheduleFx();
  }
  resizeFx();addEventListener('resize',resizeFx,{passive:true});
  const demoZone=$('#demo-device');
  function useNativeDemoCursor(){point.classList.remove('is-visible','is-active');glow.style.opacity='0';particles.length=0;ctx.clearRect(0,0,width,height);if(raf){cancelAnimationFrame(raf);raf=0;}}
  demoZone?.addEventListener('pointerenter',()=>{overDemo=true;useNativeDemoCursor();},{passive:true});
  demoZone?.addEventListener('pointerleave',()=>{overDemo=false;useNativeDemoCursor();},{passive:true});
  addEventListener('pointermove',event=>{
    if(event.pointerType==='touch'||overDemo)return;mouse.x=event.clientX;mouse.y=event.clientY;point.classList.add('is-visible');glow.style.opacity='.9';
    if(event.timeStamp-lastParticle>32){lastParticle=event.timeStamp;particles.push({x:mouse.x,y:mouse.y,vx:(Math.random()-.5)*24,vy:(Math.random()-.5)*24,life:.62,max:.62,radius:1+Math.random()*1.5,hue:Math.random()<.7?196:260});if(particles.length>36)particles.splice(0,particles.length-36);}
    scheduleFx();
  },{passive:true});
  document.addEventListener('pointerout',event=>{if(!event.relatedTarget){point.classList.remove('is-visible','is-active');glow.style.opacity='0';}});
  document.addEventListener('pointerover',event=>{if(event.target.closest('a,button,[role="button"]'))point.classList.add('is-active');});
  document.addEventListener('pointerout',event=>{const from=event.target.closest?.('a,button,[role="button"]'),to=event.relatedTarget?.closest?.('a,button,[role="button"]');if(from&&!from.isSameNode(to))point.classList.toggle('is-active',Boolean(to));});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else scheduleFx();});
}
})();
