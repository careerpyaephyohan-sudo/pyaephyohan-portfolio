(()=>{
const frame=document.getElementById('pph-arcade-frame'),intro=document.getElementById('pph-cinema'),back=document.getElementById('pph-replay-intro');
function enter(fromArcade=false){
 intro.classList.add('cinema-out');
 intro.inert=true;
 intro.setAttribute('aria-hidden','true');
 document.body.style.overflow='';
 if(fromArcade){
   // Clear the previous section before revealing the portfolio.
   if(location.hash){
     const home=new URL(location.href);
     home.hash='';
     try{history.replaceState(history.state,'',home.href)}
     catch{location.hash='top'}
   }
   window.scrollTo({top:0,left:0,behavior:'instant'});
 }
 back.hidden=false;
 frame.src='about:blank';
 document.querySelector('.brand-home').focus({preventScroll:true})
}
addEventListener('message',e=>{if(e.source===frame.contentWindow && e.data==='enter-portfolio')enter(true)});
back.addEventListener('click',()=>{frame.src='arcade/index.html?embedded=1';frame.focus()});
if(location.hash && document.getElementById(location.hash.slice(1)))enter()
})();