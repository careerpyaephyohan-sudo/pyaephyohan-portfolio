(()=>{
const frame=document.getElementById('pph-arcade-frame'),intro=document.getElementById('pph-cinema'),back=document.getElementById('pph-replay-intro');
function enter(){
 intro.classList.add('cinema-out');
 intro.inert=true;
 intro.setAttribute('aria-hidden','true');
 document.body.style.overflow='';
 back.hidden=false;
 frame.src='about:blank';
 document.querySelector('.brand-home').focus({preventScroll:true})
}
addEventListener('message',e=>{if(e.source===frame.contentWindow && e.data==='enter-portfolio')enter()});
back.addEventListener('click',()=>{frame.src='arcade/index.html?embedded=1';frame.focus()});
if(location.hash && document.getElementById(location.hash.slice(1)))enter()
})();