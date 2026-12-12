const canonicalLink=document.createElement('link');
canonicalLink.rel='canonical';
canonicalLink.href='https://www.pyaephyohan.com/';
document.head.append(canonicalLink);
const header = document.querySelector('nav[aria-label="Primary navigation"]');
function measureHeader(){
 document.documentElement.style.setProperty('--header-size',Math.ceil(header.getBoundingClientRect().height)+'px');
}
measureHeader();
if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(header);
else window.addEventListener('resize',measureHeader);

function positionSection(id,animate){
 const target=document.getElementById(id);
 if(!target)return;
 const gap=id==='about-me'?0:16;
 let top=0;
 for(let node=target;node;node=node.offsetParent)top+=node.offsetTop;
 top=id==="top"?0:top-header.offsetHeight-gap;
 window.scrollTo({top:Math.max(0,top),behavior:animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
}
header.querySelectorAll('a[href^="#"]').forEach(link=>{
 link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  event.preventDefault();
  if(location.hash!==link.hash)history.pushState(null,'',link.hash);
  positionSection(link.hash.slice(1),true);
 });
});
window.addEventListener('load',()=>{
 const id=location.hash.slice(1);
 if(['about-me','projects','skills','contact'].includes(id))requestAnimationFrame(()=>positionSection(id,false));
});
