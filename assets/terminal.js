
(()=>{
const root=document.getElementById('profile-terminal'),body=document.getElementById('animated-terminal-body'),replay=document.getElementById('terminal-replay');
if(!root||!body)return;
const commands=[
 ['cat identity.json',['{','  "name": "Pyae Phyo Han",','  "role": "Systems Engineer",','  "location": "New York City",','  "status": "Available"','}']],
 ['cat work.txt',['7+ years in IT infrastructure and user support.','Troubleshooting cloud, network and middleware issues.']],
 ['ls certs/',['AZ-104  SC-200  Network+']],
 // Decorative terminal output only. No network request.
 ['ping career.pyaephyohan@gmail.com',['64 bytes from gmail.com: seq=1 ttl=55 time=12 ms','64 bytes from gmail.com: seq=2 ttl=55 time=10 ms']]
];
const intro=document.getElementById('pph-cinema');
let token=0,started=false,visible=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const open=()=>intro.classList.contains('cinema-out');
const paused=()=>document.body.classList.contains('motion-paused');
function node(parent,tag,cls,text=''){
 const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el
}
async function run(){
 const id=++token;started=true;body.replaceChildren();body.scrollTop=0;
 const instant=reduced.matches||paused();
 async function wait(ms){
   if(!instant&&!reduced.matches){
     await sleep(ms);
     while(id===token && (!visible||document.hidden||paused()||root.hidden||root.classList.contains('mac-minimized')))await sleep(100);
   }
   return id===token
 }
 const lines=[...commands,['',[]]].map(([command,results],i)=>{
   const block=node(body,'div','session-block');
   const prompt=node(block,'div','shell-line');
   node(prompt,'span','shell-user','pph@portfolio:~$ ');
   const cmd=node(prompt,'span','shell-command');
   const caret=node(prompt,'span','shell-caret');
   caret.setAttribute('aria-hidden','true');
   const rows=results.map(line=>{
     const row=node(block,'div','shell-row');
     if(i===0&&line.includes(':')){
       const key=line.split(':')[0];
       node(row,'span','shell-key',key);
       node(row,'span','',': ');
       node(row,'span',line.includes('Available')?'shell-green':'shell-value',line.slice(key.length+2));
     }else if(command==='ls certs/'){
       line.split('  ').forEach((item,index)=>{
         if(index)row.append(' ');
         node(row,'span','shell-cert',item);
       });
     }else if(command.startsWith('ping ')){
       node(row,'span','shell-green',line);
     }else row.textContent=line;
     return row
   });
   return {command,prompt,cmd,caret,rows}
 });
 for(const {command,prompt,cmd,caret,rows} of lines){
   prompt.style.visibility='visible';
   if(!command)return;
   if(!await wait(260))return;
   for(const ch of command){
     cmd.textContent+=ch;
     if(!await wait(ch===' '?115:32+Math.random()*48))return;
   }
   if(!await wait(180))return;
   if(command.startsWith('ping ')){
     const email=command.slice(5);
     cmd.textContent='ping ';
     node(cmd,'a','shell-email',email).href='mailto:'+email;
   }
   caret.remove();
   for(const row of rows){
     row.style.visibility='visible';
     if(!instant&&!reduced.matches)row.animate([{opacity:0},{opacity:1}],{duration:110});
     if(!await wait(command.startsWith('ping ')?850:command==='cat work.txt'?290:90))return
   }
   if(!await wait(300))return
 }
}
window.profileTerminal={cancel:()=>{token++;started=true;},replay:run};
function sync(){
 if(!open()){token++;started=false;body.replaceChildren();return}
 if(visible&&!started)run()
}
new MutationObserver(sync).observe(intro,{attributes:true,attributeFilter:['class']});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:0}).observe(root);
replay.addEventListener('click',()=>{if(open())run()});
})();
