
const $=q=>document.querySelector(q),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),ld=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),rid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const TR={"Cybersecurity Engineer":[["Networking","TCP/IP, DNS, firewalls","https://skillsforall.com/","Configure a firewall in a lab"],["Linux and Windows","Permissions, logs, administration","https://linuxjourney.com/","Audit local permissions"],["Security fundamentals","IAM, cryptography, risk, Security+","https://www.comptia.org/","Build a security checklist"],["Security operations","SIEM, incident response, detection","https://attack.mitre.org/","Analyze sample security logs"],["Portfolio","Document defensive security projects","https://www.cisa.gov/","Write an incident report"]],
"System Engineer":[["Operating systems","Linux, Windows Server, permissions","https://training.linuxfoundation.org/","Build a Linux VM"],["Networking","TCP/IP, DNS, DHCP, routing","https://skillsforall.com/","Configure DNS in a lab"],["Identity and storage","Active Directory, LDAP, RAID, backups","https://learn.microsoft.com/","Test backup and restore"],["Automation","Bash, PowerShell, Ansible","https://docs.ansible.com/","Automate server configuration"],["Virtualization and cloud","Hypervisors, AWS, Azure, monitoring","https://learn.microsoft.com/training/","Deploy and monitor a server"]],
"DevOps Engineer":[["Linux and Git","Shell, permissions, version control","https://git-scm.com/book/en/v2","Create a Git repository"],["Scripting and CI/CD","Python, Bash, GitHub Actions","https://docs.github.com/en/actions","Build a CI pipeline"],["Containers","Docker, Kubernetes","https://kubernetes.io/docs/tutorials/","Deploy a containerized app"],["Cloud and IaC","AWS, Azure, Terraform","https://developer.hashicorp.com/terraform/tutorials","Provision infrastructure in a sandbox"],["Observability and delivery","Prometheus, Grafana, deployment strategies","https://prometheus.io/docs/","Monitor a demo application"]],
"Site Reliability Engineer (SRE)":[["Systems and networking","Linux, TCP/IP, DNS, troubleshooting","https://linuxjourney.com/","Diagnose a service outage"],["Programming and automation","Python, Go, Git, CI/CD","https://docs.python.org/3/tutorial/","Automate a health check"],["Reliability engineering","SLI, SLO, error budgets","https://sre.google/books/","Define an SLO for an app"],["Observability","Metrics, logs, traces, alerting","https://opentelemetry.io/docs/","Instrument a demo service"],["Incident management","Runbooks, postmortems, capacity planning","https://sre.google/workbook/table-of-contents/","Run a simulated incident review"]],
"Network Engineer":[["Networking fundamentals","OSI, TCP/IP, subnetting","https://skillsforall.com/","Design an IP addressing plan"],["Switching and routing","VLAN, STP, OSPF, BGP basics","https://www.netacad.com/","Build a routed lab topology"],["Network services","DNS, DHCP, NAT, ACLs","https://www.wireshark.org/docs/","Capture and analyze lab traffic"],["Network security","VPN, firewalls, segmentation","https://www.cisco.com/","Configure a segmented lab"],["Automation and operations","Python, Ansible, monitoring","https://developer.cisco.com/","Automate a configuration backup"]]};
const OPP=[["Technology Summer Internship","Internship","Networking, Linux, resume","Build a relevant portfolio project",2,15],["Academic Excellence Award","Scholarship","GPA 3.0+, personal statement","Draft a personal statement",12,20],["Technology Career Mentorship","Mentorship","College enrollment","Write down your career goals",1,30],["Undergraduate Technology Research","Research","Python and networking","Practice Python for 30 minutes",3,1]];
const IP={gear:'<path d="M10.3 2h3.4l.6 2.8 2 .9 2.4-1.6 2.4 2.4-1.6 2.4.9 2 2.6.6v3.4l-2.6.6-.9 2 1.6 2.4-2.4 2.4-2.4-1.6-2 .9-.6 2.4h-3.4l-.6-2.4-2-.9-2.4 1.6-2.4-2.4 1.6-2.4-.9-2L1 14.9v-3.4l2.6-.6.9-2-1.6-2.4 2.4-2.4 2.4 1.6 2-.9.6-2.8z" transform="translate(1 0) scale(.92)"/><circle cx="12" cy="12" r="3"/>',book:'<path d="M2 9l10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6M22 9v7"/>',more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 20l1-4.6A8 8 0 1 1 21 12z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',flame:'<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.5 1 2 2 2 0-3-1-5 1-8z"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',rocket:'<path d="M5 15c-1 2-1 4-1 5 1 0 3 0 5-1M9 15l-3-3c1-4 5-8 13-8 0 8-4 12-8 13z"/><circle cx="15" cy="9" r="1.5"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17v.1"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 20h8"/>',head:'<path d="M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z"/>',mount:'<path d="m3 20 6-11 4 6 2-3 6 8z"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>'};
IP.openbook='<path d="M12 6v15M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z"/>';
const I=(n,z=20)=>`<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IP[n]||IP.compass}</svg>`;
const PG=[['Today','home'],['Goals','target'],['Practice','pen'],['Calendar','cal'],['More','more']];
const account=(()=>{try{return nowraDemoSession.getItem('nowra-session')||''}catch{return ''}})();const storeKey=account?'nowra-mobile:'+account:'nowra-mobile-guest';let s;try{s=JSON.parse(nowraDemoStorage.getItem(storeKey))}catch{}
if(!s){s={};try{const o=JSON.parse(null);if(o){Object.assign(s,o);s.tasks=(o.tasks||[]).map(t=>({id:rid(),t:t[0],d:!!t[1]}));s.mins=o.hours;s.name=o.displayname;s.exp=o.experience;delete s.chat}}catch{}}
s=Object.assign({goal:'System Engineer',name:'',exp:'Beginner',mins:60,tasks:[],saved:{},completed:{},custom:{},events:[],alerts:[],log:{},xp:0,chat:[],theme:'dark'},s);
if(s.v!==10){s.theme='light';s.v=10}
let storageWarning=false;const save=()=>{try{syncConnectedProgress();const serialized=JSON.stringify(s);if(nowraDemoStorage.getItem(storeKey)!==serialized)nowraDemoStorage.setItem(storeKey,serialized);storageWarning=false;document.getElementById('storage-warning')?.remove();return true}catch{if(!storageWarning){storageWarning=true;const n=document.createElement('div');n.id='storage-warning';n.setAttribute('role','alert');n.textContent='Progress could not be saved. Export a backup in Settings before closing NOWRA.';document.body.append(n)}return false}};
let rtab='path',page='Today',filter='All',month=new Date(),sel=ld(new Date()),ed=null,qz=null,qset={f:'',r:'',l:2,n:10},rs=false,focus=null;
const isDark=()=>window.nowraPortfolioTheme?document.documentElement.dataset.theme==='dark':s.theme==='dark'||(s.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
const applyTheme=()=>{document.documentElement.dataset.theme=isDark()?'dark':'light'};applyTheme();
const catalogPath=()=>(Object.prototype.hasOwnProperty.call(TR,s.goal)?TR[s.goal]:null)||(Object.prototype.hasOwnProperty.call(s.custom,s.goal)?s.custom[s.goal]:null)||[["Define your goal","Define success, identify requirements","https://www.onetonline.org/","Write a measurable target"],["Build foundations","Find learning resources","https://www.coursera.org/","Finish one beginner lesson"],["Practice","Apply your skills to something real","https://www.edx.org/","Build a small project"],["Review and improve","Portfolio, resume, interview practice","https://www.careeronestop.org/","Prepare a portfolio and resume"]];
function syncConnectedProgress(){for(const [goal,phases] of Object.entries(s.workspace?.roadmaps||{}))phases.forEach((phase,i)=>{phase.topics.forEach((topic,j)=>topic.done=!!s.tp?.[goal+'|'+i+'|'+j]);phase.done=!!s.tp?.[goal+'|'+i+'|'+phase.topics.length];});}
const path=()=>s.workspace?.roadmaps?.[s.goal]?.map(p=>[p.title,p.topics.map(t=>t.title).join(','),p.url,p.project])||catalogPath();
const key=i=>s.goal+'|'+i,lvl=()=>1+Math.floor(s.xp/200);
const phaseTopics=x=>String(x[1]||'').split(',').map(z=>z.trim()).filter(Boolean);
function syncRoadmap(){s.tp=s.tp||{};s.completed=s.completed||{};path().forEach((x,i)=>{const keys=Array.from({length:phaseTopics(x).length+1},(_,j)=>key(i)+'|'+j);if(s.completed[key(i)]&&!keys.some(k=>Object.prototype.hasOwnProperty.call(s.tp,k)))keys.forEach(k=>s.tp[k]=true);s.completed[key(i)]=keys.every(k=>!!s.tp[k]);});}
const roadmapPercent=()=>{let n=0,d=0;path().forEach((x,i)=>{for(let j=0;j<=phaseTopics(x).length;j++){n++;if(s.tp?.[key(i)+'|'+j])d++}});return n?Math.round(100*d/n):0};
syncRoadmap();
const award=(n,t)=>{s.xp=Math.max(0,s.xp+n);if(n>0){const k=ld(new Date());s.log[k]=(s.log[k]||0)+1;if(t){s.qd=s.qd||{};s.qd[k]=s.qd[k]||{};s.qd[k][t]=(s.qd[k][t]||0)+1}}};
const streak=()=>{let c=0,d=new Date();if(!s.log[ld(d)])d.setDate(d.getDate()-1);while(s.log[ld(d)]){c++;d.setDate(d.getDate()-1)}return c};
const days=o=>{const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());let d=new Date(n.getFullYear(),o[4]-1,o[5]);if(d<t)d=new Date(n.getFullYear()+1,o[4]-1,o[5]);return Math.round((d-t)/864e5)};
const when=n=>n===0?'today':n===1?'tomorrow':'in '+n+' days';
const toast=m=>{const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),5000)};
const fmt=()=>{const r=Math.max(0,Math.ceil((focus.end-Date.now())/1000));return String(Math.floor(r/60)).padStart(2,'0')+':'+String(r%60).padStart(2,'0')};
const addTask=(t,time)=>{if(!s.tasks.some(x=>!x.d&&x.t===t))s.tasks.push({id:rid(),t,d:false,time:time||''})};
const TK=[[/linux/i,'Lx','#b4690e'],[/windows/i,'Wn','#1f6fd0'],[/\bgit\b/i,'Git','#c8472a'],[/docker/i,'Dk','#1b7fc4'],[/kubernetes/i,'K8','#3558c8'],[/python/i,'Py','#2f6aa6'],[/bash/i,'$_','#425466'],[/powershell/i,'PS','#274c9a'],[/ansible/i,'An','#c23a30'],[/terraform/i,'Tf','#6b46c1'],[/\baws\b/i,'AWS','#b7700f'],[/azure/i,'Az','#1473c7'],[/\bgo\b/i,'Go','#13839f'],[/dns/i,'DNS','#16806c'],[/tcp\/ip|osi|subnet/i,'IP','#176f8a'],[/firewall|acl/i,'FW','#b8432e'],[/vpn/i,'VPN','#4a5dc8'],[/siem/i,'SIEM','#8a30b5'],[/prometheus/i,'Pm','#c4532a'],[/grafana/i,'Gf','#c7701d'],[/ci\/cd|actions/i,'CI','#2a7d4f'],[/cryptography|iam|security/i,'Sec','#a8324a'],[/\bslo\b|\bsli\b/i,'SLO','#2d7a5f']];
const tc=k=>{k=k.trim();const m=TK.find(t=>t[0].test(k));return `<span><i style='background:${m?m[2]:'#5d7183'}'>${m?m[1]:esc((k[0]||'?').toUpperCase())}</i>${esc(k)}</span>`};
const badges=()=>{const P=path(),lg=Object.values(s.log).reduce((a,b)=>a+b,0);return[{id:'f',n:'First win',h:'Finish anything',ic:'rocket',c:'#e08a1e',on:lg>0},{id:'s',n:'On fire',h:'3 day streak',ic:'flame',c:'#d9482f',on:streak()>=3},{id:'p',n:'Pioneer',h:'Complete a phase',ic:'compass',c:'#1d8f7a',on:Object.values(s.completed).some(Boolean)},{id:'q',n:'Quiz whiz',h:'Score 5+ in Practice',ic:'help',c:'#7a4fd0',on:(s.qbest||0)>=5},{id:'c',n:'Planner',h:'Add a calendar event',ic:'cal',c:'#2a6fd0',on:s.events.length>0},{id:'o',n:'Hunter',h:'Track an opening',ic:'target',c:'#c23a6a',on:Object.keys(s.saved).length>0},{id:'l',n:'Rising star',h:'Reach level 3',ic:'star',c:'#c8a010',on:lvl()>=3},{id:'t',n:'Summit',h:'Finish a roadmap',ic:'trophy',c:'#2f8a4f',on:P.every((_,i)=>s.completed[key(i)])}]};
const badgeCard=()=>{const b=badges();return `<div class='card'><div class='between'><h3>Your badges</h3><small>${b.filter(x=>x.on).length} of ${b.length} earned</small></div><div class='bds'>${b.map(x=>`<div class='bd ${x.on?'':'lk'}'><svg viewBox='0 0 64 72' aria-hidden='true'><path d='M32 2L60 18V54L32 70L4 54V18Z' fill='${x.c}'/><path d='M32 9L54 22V50L32 63L10 50V22Z' fill='none' stroke='#fff' stroke-opacity='.6' stroke-width='2'/><svg x='20' y='26' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${IP[x.ic]}</svg></svg><b>${x.n}</b><small>${x.on?'Earned':x.h}</small></div>`).join('')}</div></div>`};
const CERTIMG='data:image/webp;base64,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';
const V={};
V.Today=()=>{const n=new Date(),td=ld(n),hm=n.toTimeString().slice(0,5),P=path(),N=P.length,done=P.filter((_,i)=>s.completed[key(i)]).length,pr=roadmapPercent(),wins=s.log[td]||0,gp=Math.min(100,Math.round(100*wins/3)),hr=n.getHours(),gr=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening',
open=s.tasks.filter(t=>!t.d).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99')),nx=open[0],ph=P.findIndex((_,i)=>!s.completed[key(i)]),
row=r=>r.e?`<div class="tr"><div class="g"><b>${esc(r.t)}</b><br><small>${esc(r.sub)}</small></div><small>${r.time}</small></div>`:`<div class="tr ${r.d?'dn':''}"><input type="checkbox" data-c="${r.id}" ${r.d?'checked':''} aria-label="Mark done"><div class="g">${esc(r.t)}</div><small>${r.time||''}</small><button class="x" data-a="del:${r.id}" aria-label="Delete task">${I('x',16)}</button></div>`,
all=[...s.events.filter(e=>e.date===td).map(e=>({e:1,time:e.time,t:e.title,sub:e.type})),...s.tasks].sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
let list='',placed=false;for(const r of all){if(!placed&&r.time&&r.time>hm){list+=`<div class="nowm"><span>Now ${hm}</span></div>`;placed=true}list+=row(r)}
const hero=focus?`<div class="hl">Focus session</div><div class="clock" id="clock">${fmt()}</div><p>${esc(nx?nx.t:'Stay with one thing until the clock ends.')}</p><div class="row"><button class="b w" data-a="stop">Stop</button></div>`
:nx?`<div class="hl">Next step</div><h1>${esc(nx.t)}</h1><div class="row"><button class="b k" data-a="focus">Start 25 min focus</button><button class="b w" data-a="fin:${nx.id}">Done</button></div>`
:ph>=0?`<div class="hl">Start here</div><h1>${esc(P[ph][3])}</h1><div class="row"><button class="b k" data-a="addph:${ph}">Add to today</button></div>`
:`<div class="hl">Roadmap complete</div><h1>You finished every phase for ${esc(s.goal)}.</h1><div class="row"><button class="b k" data-a="go:Openings">See openings</button></div>`;
const dl=OPP.map(o=>({o,d:days(o)})).sort((a,b)=>a.d-b.d).slice(0,3);
return `<div class="head"><div><h1>${gr}${s.name?', '+esc(s.name):''}.</h1><p>${n.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p></div><button class="b g mo" data-a="go:Profile">Profile</button></div>
<div class="eh"><div>${hero}</div><div class="wr" style="--p:${gp}%" role="img" aria-label="${wins} of 3 daily wins"><div><b>${wins}/3</b><small>wins today</small></div></div></div>
<div class="stat"><div><b>${streak()}</b><span>day streak</span></div><div><b>${s.xp}</b><span>XP, level ${lvl()}</span></div><div><b>${pr}%</b><span>${esc(s.goal)}</span></div></div>
<div class="cols"><div class="card"><h2 style="margin-bottom:8px">Today’s plan</h2>${list||'<p>Nothing planned. Add a task below.</p>'}<form id="taskform" class="row" style="margin-top:14px"><div class="g"><input name="t" required maxlength="120" placeholder="Add a task" aria-label="Task"></div><div style="width:112px"><input name="time" type="time" aria-label="Time (optional)"></div><button class="b">Add</button></form></div>
<div class="card"><div class="between"><h3>Opportunity deadlines</h3><button class="b g" data-a="go:Openings">See all</button></div>${dl.map(x=>`<div class="tr"><div class="g"><b>${esc(x.o[0])}</b><br><small>${esc(x.o[1])}, ${when(x.d)}</small></div>${x.d<=30?'<span class="tag hot">Soon</span>':''}</div>`).join('')}</div></div><div class='dashboard-badges'>${badgeCard()}</div>`};
let journeyOpen=null;
const careerCatalog = {
  "Software Engineer": {
    "group": "Software Engineering",
    "languages": "Python, Java, C++",
    "tools": "Git, pytest, CMake",
    "phases": [
      [
        "Programming and debugging",
        "Control flow, functions, stack traces",
        "https://docs.python.org/3/tutorial/",
        "Build a command-line budget tracker with input validation"
      ],
      [
        "Data structures and testing",
        "Complexity, hash maps, unit tests",
        "https://ocw.mit.edu",
        "Benchmark a map-based index against a linear scan"
      ],
      [
        "Maintainable releases",
        "Interfaces, refactoring, code review",
        "https://git-scm.com/book/en/v2",
        "Ship a versioned library with tests and a migration guide"
      ]
    ],
    "facts": [
      [
        "Hash map",
        "Structure that looks up values by hashed keys"
      ],
      [
        "Unit test",
        "Check of an isolated unit of behavior"
      ],
      [
        "Stack trace",
        "Sequence of calls leading to a failure"
      ],
      [
        "Interface",
        "Contract describing supported operations"
      ],
      [
        "Refactoring",
        "Improving internal structure while preserving observable behavior"
      ],
      [
        "Big O notation",
        "Describes how resource use scales with input size"
      ],
      [
        "Binary search",
        "Search that repeatedly halves a sorted search range"
      ],
      [
        "Dependency injection",
        "Providing a dependency from outside the component"
      ],
      [
        "Regression test",
        "Check that guards an existing behavior against future changes"
      ],
      [
        "Semantic versioning",
        "Versioning scheme that communicates breaking changes through major increments"
      ]
    ]
  },
  "Full-Stack Developer": {
    "group": "Software Engineering",
    "languages": "JavaScript, TypeScript, Python, SQL, HTML, CSS",
    "tools": "Git, Figma, React, Next.js, FastAPI, PostgreSQL, Docker",
    "phases": [
      [
        "Programming foundations",
        "Functions, version control, data modeling",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        "Create a course-search utility and test filtering behavior"
      ],
      [
        "UI and accessibility",
        "Wireframes, semantic markup, responsive design",
        "https://www.w3.org/WAI/standards-guidelines/wcag/",
        "Prototype a keyboard-friendly transfer search"
      ],
      [
        "Frontend state",
        "Components, form validation, loading states",
        "https://react.dev/learn",
        "Build a responsive transfer results screen"
      ],
      [
        "Backend services",
        "REST APIs, session handling, input validation",
        "https://fastapi.tiangolo.com/tutorial/",
        "Implement an authenticated saved-course endpoint"
      ],
      [
        "Database integration",
        "Joins, migrations, transactions",
        "https://www.postgresql.org/docs/current/tutorial.html",
        "Persist course selections using a versioned schema"
      ],
      [
        "Deployment and portfolio",
        "Containers, CI, integration tests",
        "https://docs.docker.com/get-started/",
        "Deploy the complete demo and document its data flow"
      ]
    ],
    "facts": [
      [
        "Migration",
        "Versioned change to a database schema"
      ],
      [
        "Session",
        "Server-recognized continuity across requests"
      ],
      [
        "Integration test",
        "Check that application layers work together"
      ],
      [
        "Component",
        "Reusable piece of a user interface"
      ],
      [
        "Continuous integration",
        "Automatically validating changes as they are merged"
      ],
      [
        "Same-origin policy",
        "Browser rule restricting cross-origin access"
      ],
      [
        "Optimistic update",
        "Showing the expected result before the server confirms it"
      ],
      [
        "Foreign key",
        "Constraint linking a row to a key in another table"
      ],
      [
        "API contract",
        "Agreed request and response behavior between frontend and backend"
      ],
      [
        "Container image",
        "Packaged filesystem and metadata used to start an application container"
      ]
    ]
  },
  "Frontend Developer": {
    "group": "Software Engineering",
    "languages": "HTML, CSS, JavaScript, TypeScript",
    "tools": "React, browser DevTools, Lighthouse, Playwright",
    "phases": [
      [
        "Accessible interfaces",
        "Semantic elements, focus order, responsive layouts",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        "Build a responsive page operable with a keyboard"
      ],
      [
        "Interactive components",
        "State, composition, asynchronous rendering",
        "https://react.dev/learn",
        "Build a paginated catalog with loading and error states"
      ],
      [
        "Performance and verification",
        "Rendering performance, accessibility audits, browser tests",
        "https://web.dev/learn/",
        "Publish a component gallery with before-and-after performance results"
      ]
    ],
    "facts": [
      [
        "Focus order",
        "Sequence in which keyboard focus moves"
      ],
      [
        "Semantic HTML",
        "Markup that conveys the meaning of page content"
      ],
      [
        "Accessible name",
        "Label assistive technology announces for a control"
      ],
      [
        "Responsive layout",
        "Interface sizing and arrangement that adapts to available space"
      ],
      [
        "Loading state",
        "Visual indication that requested content is pending"
      ],
      [
        "Media query",
        "CSS condition based on device or viewport characteristics"
      ],
      [
        "Event delegation",
        "Handling child events at a common ancestor"
      ],
      [
        "Layout shift",
        "Unexpected movement of displayed elements"
      ],
      [
        "Hydration",
        "Attaching interactive client behavior to pre-rendered HTML"
      ],
      [
        "Code splitting",
        "Loading subsets of application code on demand"
      ]
    ]
  },
  "Backend Developer": {
    "group": "Software Engineering",
    "languages": "Python, Java, JavaScript, SQL",
    "tools": "FastAPI, Spring Boot, Node.js, PostgreSQL, Docker",
    "phases": [
      [
        "Service contracts",
        "HTTP, request validation, pagination",
        "https://fastapi.tiangolo.com/tutorial/",
        "Build a paginated inventory API with documented responses"
      ],
      [
        "Reliable persistence",
        "Transactions, constraints, indexes",
        "https://www.postgresql.org/docs/current/tutorial.html",
        "Prevent double-booking in a reservation service"
      ],
      [
        "Production behavior",
        "Idempotency, timeouts, tracing",
        "https://opentelemetry.io/docs/",
        "Instrument an order service and document recovery from retries"
      ]
    ],
    "facts": [
      [
        "Idempotency",
        "Property whereby repeating a request has the same intended effect"
      ],
      [
        "Pagination",
        "Returning a collection in smaller subsets"
      ],
      [
        "Transaction",
        "Group of operations committed or rolled back as a unit"
      ],
      [
        "Request validation",
        "Checking input against the expected contract"
      ],
      [
        "Distributed trace",
        "Record linking related operations across services"
      ],
      [
        "Rate limit",
        "Cap on requests over a time interval"
      ],
      [
        "Connection pool",
        "Reusable set of database connections"
      ],
      [
        "Backpressure",
        "Signaling producers to slow down when consumers cannot keep up"
      ],
      [
        "Circuit breaker",
        "Temporarily blocks calls to a failing dependency"
      ],
      [
        "Outbox pattern",
        "Storing message intent with a database update for later reliable delivery"
      ]
    ]
  },
  "Mobile App Developer": {
    "group": "Software Engineering",
    "languages": "Kotlin, Swift, Dart",
    "tools": "Android Studio, Xcode, Flutter, emulators",
    "phases": [
      [
        "Native screens",
        "Navigation, lifecycle, accessible controls",
        "https://developer.android.com/courses",
        "Build a three-screen habit tracker"
      ],
      [
        "Offline data",
        "Local persistence, caching, synchronization",
        "https://docs.flutter.dev",
        "Queue offline edits and reconcile them on reconnection"
      ],
      [
        "Release readiness",
        "Device testing, permissions, crash diagnosis",
        "https://developer.apple.com/tutorials/",
        "Package a release candidate with a device test report"
      ]
    ],
    "facts": [
      [
        "App lifecycle",
        "Transitions between active and background application states"
      ],
      [
        "Local persistence",
        "Keeping data on the device between launches"
      ],
      [
        "Conflict resolution",
        "Reconciling competing changes to the same record"
      ],
      [
        "Emulator",
        "Software that simulates a device for testing"
      ],
      [
        "Runtime permission",
        "User authorization requested while the app is running"
      ],
      [
        "Deep link",
        "Link that opens a specific screen in an app"
      ],
      [
        "Push notification",
        "Message delivered by the platform to a device application"
      ],
      [
        "Background sync",
        "Reconciling data while the visible interface is inactive"
      ],
      [
        "Offline queue",
        "Pending operations recorded for later transmission"
      ],
      [
        "Crash symbolication",
        "Mapping addresses in a crash report back to source-level information"
      ]
    ]
  },
  "UI/UX Designer": {
    "group": "Design",
    "languages": "HTML and CSS for prototypes (optional)",
    "tools": "Figma, FigJam, screen readers",
    "phases": [
      [
        "User research",
        "Interview guides, task analysis, synthesis",
        "https://www.gov.uk/service-manual/user-research",
        "Map the barriers in a course registration task"
      ],
      [
        "Accessible prototypes",
        "Wireframes, interaction states, design tokens",
        "https://help.figma.com",
        "Prototype an accessible registration flow with error recovery"
      ],
      [
        "Usability validation",
        "Moderated testing, accessibility review, iteration",
        "https://www.w3.org/WAI/test-evaluate/",
        "Run a usability study and show revisions based on observed failures"
      ]
    ],
    "facts": [
      [
        "Wireframe",
        "Low-detail representation of information and layout"
      ],
      [
        "Moderated usability test",
        "Session in which a facilitator observes someone performing tasks"
      ],
      [
        "Design token",
        "Named reusable value for a design decision such as spacing"
      ],
      [
        "Task analysis",
        "Breaking down what users need to do to achieve a goal"
      ],
      [
        "Error recovery",
        "Helping users understand and correct an unsuccessful action"
      ],
      [
        "Information architecture",
        "Organization and labeling of content for findability"
      ],
      [
        "Contrast ratio",
        "Numerical comparison of the relative luminance of two colors"
      ],
      [
        "Interaction state",
        "Presentation of a control in a condition such as focus or disabled"
      ],
      [
        "Affinity diagram",
        "Grouping observations by relationships to uncover themes"
      ],
      [
        "Cognitive walkthrough",
        "Evaluating how a new user would discover the correct actions"
      ]
    ]
  },
  "Product Designer": {
    "group": "Design",
    "languages": "SQL for product analysis (optional)",
    "tools": "Figma, FigJam, spreadsheets",
    "phases": [
      [
        "Product discovery",
        "Problem framing, opportunity mapping, success metrics",
        "https://www.gov.uk/service-manual/user-research",
        "Define a measurable onboarding problem from interview notes"
      ],
      [
        "Product strategy",
        "Prioritization, journey mapping, experiment design",
        "https://www.gov.uk/service-manual/agile-delivery",
        "Compare three onboarding concepts using a decision matrix"
      ],
      [
        "Design delivery",
        "Cross-functional handoff, adoption metrics, iteration",
        "https://help.figma.com",
        "Publish an onboarding case study with a measurement plan"
      ]
    ],
    "facts": [
      [
        "Success metric",
        "Measure used to judge whether a product change met its objective"
      ],
      [
        "Opportunity map",
        "Visualization connecting desired outcomes to unmet user needs"
      ],
      [
        "Design handoff",
        "Communicating interaction behavior and assets to implementation teams"
      ],
      [
        "Prioritization",
        "Ranking opportunities against agreed criteria and constraints"
      ],
      [
        "Journey map",
        "Representation of stages and experiences across a user's goal"
      ],
      [
        "Activation",
        "First meaningful milestone at which a user experiences product value"
      ],
      [
        "Adoption metric",
        "Measure of how often intended users start using a feature"
      ],
      [
        "Research synthesis",
        "Turning observations into patterns and findings"
      ],
      [
        "Leading indicator",
        "Early measure expected to predict a later outcome"
      ],
      [
        "Experiment guardrail",
        "Metric monitored to catch undesirable side effects of a change"
      ]
    ]
  },
  "System Engineer": {
    "group": "Infrastructure",
    "languages": "PowerShell, Bash, Python",
    "tools": "Windows Server, Linux, Active Directory, Ansible",
    "phases": []
  },
  "Linux Administrator": {
    "group": "Infrastructure",
    "languages": "Bash, Python",
    "tools": "systemd, journalctl, OpenSSH, Ansible",
    "phases": [
      [
        "Linux operations",
        "Filesystem layout, users, permissions",
        "https://www.debian.org/doc/",
        "Create service accounts and verify least-privilege file access in a VM"
      ],
      [
        "Service maintenance",
        "Service units, logs, package updates",
        "https://www.freedesktop.org/software/systemd/man/latest/",
        "Diagnose and repair a failed local service from journal evidence"
      ],
      [
        "Recovery and automation",
        "Backups, scheduled jobs, configuration management",
        "https://docs.ansible.com",
        "Automate a server setup and rehearse restoring a test backup"
      ]
    ],
    "facts": [
      [
        "systemd unit",
        "Configuration describing a service or other managed resource"
      ],
      [
        "journalctl",
        "Tool for querying the systemd journal"
      ],
      [
        "Service account",
        "Identity used by a process instead of a person"
      ],
      [
        "Restore drill",
        "Rehearsal that verifies a backup can be recovered"
      ],
      [
        "Configuration management",
        "Consistently applying declared machine settings"
      ],
      [
        "POSIX permissions",
        "Read write and execute rights for owner group and others"
      ],
      [
        "Package repository",
        "Managed source of software packages and updates"
      ],
      [
        "Mount point",
        "Directory where a filesystem is attached"
      ],
      [
        "Log rotation",
        "Periodic rollover of logs to limit storage usage"
      ],
      [
        "Idempotent configuration",
        "Settings that converge to the same state on repeated application"
      ]
    ],
    "cert": [
      "Red Hat Certified System Administrator",
      "https://www.redhat.com/en/services/certification/rhcsa"
    ]
  },
  "Network Engineer": {
    "group": "Infrastructure",
    "languages": "Python, Bash, Cisco IOS CLI",
    "tools": "Packet Tracer, Wireshark, Cisco IOS",
    "phases": [],
    "cert": [
      "Cisco CCNA",
      "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html"
    ]
  },
  "Cloud Engineer": {
    "group": "Cloud and Operations",
    "languages": "Python, Bash, HCL, YAML",
    "tools": "AWS, Azure, Google Cloud, Terraform",
    "phases": [
      [
        "Cloud foundations",
        "Identity, virtual networks, object storage, budgets",
        "https://learn.microsoft.com/en-us/azure/",
        "Design a least-privilege sandbox with a cost budget"
      ],
      [
        "Infrastructure as code",
        "State, reusable modules, change previews",
        "https://developer.hashicorp.com/terraform/docs",
        "Provision a test network from a reviewed Terraform plan"
      ],
      [
        "Cloud operations",
        "Monitoring, elasticity, recovery",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
        "Measure recovery time while restoring a demo service"
      ]
    ],
    "facts": [
      [
        "Terraform state",
        "Mapping between configuration and managed infrastructure objects"
      ],
      [
        "Object storage",
        "Storage that manages files as objects with metadata"
      ],
      [
        "Virtual network",
        "Logically isolated cloud networking environment"
      ],
      [
        "Elasticity",
        "Adjusting capacity in response to demand"
      ],
      [
        "Change preview",
        "Summary of infrastructure changes before applying them"
      ],
      [
        "Region",
        "Geographic area containing cloud infrastructure"
      ],
      [
        "Availability zone",
        "Isolated location within a cloud region"
      ],
      [
        "Infrastructure module",
        "Reusable package of resource configuration"
      ],
      [
        "Managed service",
        "Service whose underlying operating work is handled by the provider"
      ],
      [
        "Recovery point objective",
        "Target limit on acceptable data loss measured in time"
      ]
    ],
    "cert": [
      "Azure Administrator Associate (AZ-104)",
      "https://learn.microsoft.com/en-us/credentials/exams/az-104/"
    ]
  },
  "DevOps Engineer": {
    "group": "Cloud and Operations",
    "languages": "Bash, Python, YAML, HCL",
    "tools": "Docker, Kubernetes, Terraform, GitHub Actions",
    "phases": [],
    "cert": [
      "Certified Kubernetes Administrator",
      "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/"
    ]
  },
  "Site Reliability Engineer (SRE)": {
    "group": "Cloud and Operations",
    "languages": "Go, Python, Bash, PromQL",
    "tools": "Prometheus, Grafana, Kubernetes, OpenTelemetry",
    "phases": [],
    "cert": [
      "Certified Kubernetes Administrator",
      "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/"
    ]
  },
  "Solutions Architect": {
    "group": "Cloud and Operations",
    "languages": "Python, SQL, HCL",
    "tools": "AWS Well-Architected, Terraform, diagramming tools",
    "phases": [
      [
        "Requirements and constraints",
        "Quality attributes, stakeholder discovery, cost modeling",
        "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
        "Convert a service brief into measurable design requirements"
      ],
      [
        "System design tradeoffs",
        "Capacity estimates, fault domains, data consistency",
        "https://learn.microsoft.com/en-us/azure/architecture/",
        "Compare two designs for an enrollment service during peak load"
      ],
      [
        "Architecture validation",
        "Decision records, recovery objectives, migration sequencing",
        "https://cloud.google.com/architecture",
        "Present a phased migration design with costs and recovery targets"
      ]
    ],
    "facts": [
      [
        "Decision record",
        "Short document preserving a design choice and its rationale"
      ],
      [
        "Fault domain",
        "Group of components sharing a potential point of failure"
      ],
      [
        "Recovery time objective",
        "Target duration for restoring service after disruption"
      ],
      [
        "Quality attribute",
        "Measurable system property such as availability or latency"
      ],
      [
        "Capacity estimate",
        "Forecast of compute or storage needed under expected demand"
      ],
      [
        "Design constraint",
        "Limit that a proposed solution must respect"
      ],
      [
        "Availability target",
        "Required proportion of usable service time or successful requests"
      ],
      [
        "Eventual consistency",
        "Replicas converge when updates cease and propagation completes"
      ],
      [
        "Strangler migration",
        "Moving functionality incrementally from a legacy system to a replacement"
      ],
      [
        "Cost model",
        "Estimate connecting resource usage assumptions to spending"
      ]
    ],
    "cert": [
      "AWS Certified Solutions Architect – Associate",
      "https://aws.amazon.com/certification/certified-solutions-architect-associate/"
    ]
  },
  "Cybersecurity Engineer": {
    "group": "Cybersecurity",
    "languages": "Python, PowerShell, Bash, KQL",
    "tools": "SIEM, Wireshark, IAM, endpoint telemetry",
    "phases": []
  },
  "SOC Analyst": {
    "group": "Cybersecurity",
    "languages": "KQL, SQL, Python",
    "tools": "Microsoft Sentinel, Wireshark, case management",
    "phases": [
      [
        "Telemetry basics",
        "Event sources, field normalization, timestamps",
        "https://learn.microsoft.com/en-us/azure/sentinel/",
        "Normalize supplied sample sign-in events into a timeline"
      ],
      [
        "Alert triage",
        "False positives, escalation, evidence handling",
        "https://www.nist.gov/cyberframework",
        "Triage mock alerts and justify each escalation decision"
      ],
      [
        "Incident handoff",
        "Case notes, severity, containment coordination",
        "https://www.cisa.gov/topics/cyber-threats-and-advisories",
        "Write a handoff packet from a fictional incident"
      ]
    ],
    "facts": [
      [
        "False positive",
        "Alert that fires despite benign activity"
      ],
      [
        "Event normalization",
        "Mapping different event formats to common fields"
      ],
      [
        "Escalation",
        "Routing an incident to the team with the authority or skills to respond"
      ],
      [
        "Triage",
        "Initial prioritization and assessment of incoming alerts"
      ],
      [
        "Incident timeline",
        "Time-ordered record of relevant events and decisions"
      ],
      [
        "Indicator",
        "Observable artifact relevant to a possible incident"
      ],
      [
        "Severity",
        "Rating of the estimated impact of a security event"
      ],
      [
        "Data source",
        "System producing events for monitoring"
      ],
      [
        "Evidence provenance",
        "Record of where evidence came from and how it was handled"
      ],
      [
        "Containment objective",
        "Limit the spread or impact of a confirmed incident"
      ]
    ],
    "cert": [
      "Security Operations Analyst Associate (SC-200)",
      "https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/"
    ]
  },
  "Penetration Tester": {
    "group": "Cybersecurity",
    "languages": "Python, Bash, SQL for code review",
    "tools": "Rules-of-engagement templates, NIST guidance, report templates",
    "phases": [
      [
        "Assessment scope",
        "Written authorization, asset boundaries, reporting contacts",
        "https://csrc.nist.gov/pubs/sp/800/115/final",
        "Draft scope and stop conditions for a fictional assessment"
      ],
      [
        "Finding analysis",
        "Evidence quality, impact ratings, remediation mapping",
        "https://www.first.org/cvss/",
        "Prioritize supplied fictional findings and explain the severity decisions"
      ],
      [
        "Remediation verification",
        "Control review, regression acceptance criteria, report writing",
        "https://csrc.nist.gov/pubs/sp/800/115/final",
        "Produce an executive summary and verification checklist from sample findings"
      ]
    ],
    "facts": [
      [
        "Rules of engagement",
        "Written boundaries and conditions for an authorized assessment"
      ],
      [
        "Stop condition",
        "Event that requires assessment work to pause"
      ],
      [
        "Remediation",
        "Change that addresses a documented weakness"
      ],
      [
        "Severity rating",
        "Structured estimate of significance used to prioritize findings"
      ],
      [
        "Executive summary",
        "High-level account of business impact and recommended actions"
      ],
      [
        "Assessment scope",
        "Assets and activities named as in bounds in the authorization"
      ],
      [
        "Evidence record",
        "Sanitized documentation supporting a reported observation"
      ],
      [
        "Business impact",
        "Effect of a finding on the organization's objectives"
      ],
      [
        "Verification criteria",
        "Conditions that show a proposed fix addresses the finding"
      ],
      [
        "Risk acceptance",
        "Documented decision by the risk owner to tolerate residual risk"
      ]
    ]
  },
  "Cloud Security Engineer": {
    "group": "Cybersecurity",
    "languages": "Python, HCL, KQL, YAML",
    "tools": "CloudTrail, Microsoft Sentinel, Terraform, policy linters",
    "phases": [
      [
        "Cloud identity",
        "Trust boundaries, least privilege, workload identity",
        "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
        "Review example policies and propose narrower permissions"
      ],
      [
        "Cloud visibility",
        "Audit events, encryption controls, configuration drift",
        "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
        "Map supplied audit events to detection and escalation criteria"
      ],
      [
        "Preventive controls",
        "Policy review, secrets lifecycle, incident readiness",
        "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html",
        "Create a control matrix and test it against mock configurations"
      ]
    ],
    "facts": [
      [
        "Workload identity",
        "Identity assigned to an application or service"
      ],
      [
        "Least privilege",
        "Granting only permissions needed for a task"
      ],
      [
        "Configuration drift",
        "Difference between observed and approved settings"
      ],
      [
        "Audit event",
        "Recorded action used to reconstruct who did what and when"
      ],
      [
        "Key rotation",
        "Replacing an encryption key on a defined lifecycle"
      ],
      [
        "Encryption at rest",
        "Protection applied to stored data"
      ],
      [
        "Policy linting",
        "Checking policy files for unsafe or invalid patterns before deployment"
      ],
      [
        "Incident playbook",
        "Predefined sequence for coordinating response actions"
      ],
      [
        "Organization policy",
        "Guardrail that constrains what member accounts can configure"
      ],
      [
        "Detective control",
        "Safeguard that identifies and reports undesirable activity"
      ]
    ],
    "cert": [
      "AWS Certified Security – Specialty",
      "https://aws.amazon.com/certification/certified-security-specialty/"
    ]
  },
  "Database Administrator": {
    "group": "Data",
    "languages": "SQL, PL/pgSQL, Bash",
    "tools": "PostgreSQL, psql, pg_dump, monitoring dashboards",
    "phases": [
      [
        "Database operations",
        "Roles, constraints, schema migrations",
        "https://www.postgresql.org/docs/current/tutorial.html",
        "Deploy a database with separate owner and application roles"
      ],
      [
        "Query performance",
        "Query plans, indexes, locking",
        "https://www.postgresql.org/docs/current/using-explain.html",
        "Reduce a report query's runtime and explain the plan change"
      ],
      [
        "Backup and recovery",
        "Restore drills, point-in-time recovery, replication health",
        "https://www.postgresql.org/docs/current/backup.html",
        "Restore a test database and measure recovery time and data loss"
      ]
    ],
    "facts": [
      [
        "Query plan",
        "Operators the database chooses to execute a query"
      ],
      [
        "Index",
        "Auxiliary structure used to speed up some data access"
      ],
      [
        "Lock",
        "Mechanism that coordinates concurrent access"
      ],
      [
        "Point-in-time recovery",
        "Restoring database state to a selected earlier time"
      ],
      [
        "Replication lag",
        "Delay between applying a change on primary and replica"
      ],
      [
        "Schema migration",
        "Tracked change to database structure"
      ],
      [
        "Backup retention",
        "How long stored recovery copies are kept"
      ],
      [
        "Query selectivity",
        "Fraction of rows expected to match a predicate"
      ],
      [
        "Write-ahead log",
        "Record of changes written before affected data pages"
      ],
      [
        "Deadlock",
        "Cycle where transactions are each waiting for locks held by others"
      ]
    ],
    "cert": [
      "Azure Database Administrator Associate (DP-300)",
      "https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/"
    ]
  },
  "Data Analyst": {
    "group": "Data",
    "languages": "SQL, Python, DAX",
    "tools": "Excel, pandas, Power BI, Jupyter",
    "phases": [],
    "cert": [
      "Power BI Data Analyst Associate (PL-300)",
      "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/"
    ]
  },
  "Data Engineer": {
    "group": "Data",
    "languages": "Python, SQL, Scala",
    "tools": "Airflow, Spark, dbt, PostgreSQL",
    "phases": [],
    "cert": [
      "Google Cloud Professional Data Engineer",
      "https://cloud.google.com/learn/certification/data-engineer"
    ]
  },
  "Data Scientist": {
    "group": "Data",
    "languages": "Python, R, SQL",
    "tools": "Jupyter, pandas, scikit-learn, statsmodels",
    "phases": [
      [
        "Statistical reasoning",
        "Sampling, missing data, uncertainty",
        "https://www.itl.nist.gov/div898/handbook/",
        "Compare customer segments with confidence intervals"
      ],
      [
        "Predictive modeling",
        "Baseline models, data leakage, cross-validation",
        "https://scikit-learn.org/stable/user_guide.html",
        "Predict churn using a time-based holdout and report uncertainty"
      ],
      [
        "Decision support",
        "Calibration, interpretation, reproducibility",
        "https://www.statsmodels.org/stable/",
        "Write a reproducible analysis memo with a threshold recommendation"
      ]
    ],
    "facts": [
      [
        "Data leakage",
        "Model training uses information unavailable at prediction time"
      ],
      [
        "Confidence interval",
        "Range produced by a method with a stated long-run coverage rate"
      ],
      [
        "Calibration",
        "Agreement between predicted probabilities and observed frequencies"
      ],
      [
        "Baseline",
        "Simple reference used to judge an analysis or model"
      ],
      [
        "Holdout set",
        "Subset kept separate from training and tuning for final evaluation"
      ],
      [
        "Missingness",
        "Pattern of absent observations or fields in data"
      ],
      [
        "Recall",
        "Fraction of actual positives correctly identified"
      ],
      [
        "Cross-validation",
        "Repeatedly fitting and evaluating a model on different data splits"
      ],
      [
        "Confounder",
        "Variable associated with both exposure and outcome that can distort an estimated relationship"
      ],
      [
        "Decision threshold",
        "Score cutoff for converting model output into a class or action"
      ]
    ]
  },
  "AI Engineer": {
    "group": "Artificial Intelligence",
    "languages": "Python, TypeScript, SQL",
    "tools": "LLM APIs, FastAPI, vector search, evaluation datasets",
    "phases": [
      [
        "Model integration",
        "Structured outputs, inference costs, context limits",
        "https://platform.openai.com/docs/",
        "Build a document classifier with schema validation"
      ],
      [
        "Grounded answers",
        "Document chunking, retrieval, citations",
        "https://platform.openai.com/docs/guides/retrieval",
        "Build a course FAQ assistant that cites provided documents"
      ],
      [
        "Evaluation and operations",
        "Regression evaluations, latency budgets, human review",
        "https://platform.openai.com/docs/guides/evals",
        "Compare two retrieval configurations on a labeled test set"
      ]
    ],
    "facts": [
      [
        "Structured output",
        "Model response constrained to a defined format"
      ],
      [
        "Retrieval",
        "Selecting relevant source content for a model request"
      ],
      [
        "Chunking",
        "Dividing documents into pieces for indexing or retrieval"
      ],
      [
        "Groundedness",
        "Degree to which a response is supported by supplied evidence"
      ],
      [
        "Latency budget",
        "Time allocated to completing a request"
      ],
      [
        "Embedding",
        "Numeric vector representing properties of an input"
      ],
      [
        "Context window",
        "Maximum input and output tokens supported in a model request"
      ],
      [
        "Retrieval recall",
        "Fraction of relevant items retrieved"
      ],
      [
        "Citation quality",
        "Extent to which linked sources substantiate the associated claims"
      ],
      [
        "Evaluation dataset",
        "Versioned examples with criteria for judging system behavior"
      ]
    ]
  },
  "Machine Learning Engineer": {
    "group": "Artificial Intelligence",
    "languages": "Python, SQL, YAML",
    "tools": "scikit-learn, PyTorch, MLflow, Docker",
    "phases": [
      [
        "Training pipelines",
        "Dataset splits, feature pipelines, experiment tracking",
        "https://scikit-learn.org/stable/user_guide.html",
        "Train reproducible baselines and record dataset and model versions"
      ],
      [
        "Model delivery",
        "Model packaging, inference contracts, batch scoring",
        "https://pytorch.org/tutorials/",
        "Ship a containerized scoring service with input validation"
      ],
      [
        "Model operations",
        "Data drift, monitoring, rollback",
        "https://mlflow.org/docs/latest/",
        "Run a shadow evaluation and document a rollback threshold"
      ]
    ],
    "facts": [
      [
        "Feature pipeline",
        "Repeatable transformation from raw input into model features"
      ],
      [
        "Experiment tracking",
        "Recording training settings, metrics, and artifacts"
      ],
      [
        "Data drift",
        "Change in the distribution of inputs over time"
      ],
      [
        "Batch scoring",
        "Generating predictions for a collection on a scheduled or offline run"
      ],
      [
        "Shadow evaluation",
        "Testing a model on representative traffic without using its decisions"
      ],
      [
        "Model registry",
        "Versioned inventory of packaged models and lifecycle metadata"
      ],
      [
        "Inference contract",
        "Expected input and output format for prediction"
      ],
      [
        "Serving skew",
        "Mismatch between transformations used during training and inference"
      ],
      [
        "Model rollback",
        "Restoring a previously deployed model after a problem"
      ],
      [
        "Canary deployment",
        "Gradual release of a model to a small subset of traffic"
      ]
    ],
    "cert": [
      "Google Cloud Professional Machine Learning Engineer",
      "https://cloud.google.com/learn/certification/machine-learning-engineer"
    ]
  },
  "AI Prompt Engineer": {
    "group": "Artificial Intelligence",
    "languages": "Markdown, JSON, Python for evaluation",
    "tools": "Prompt templates, JSON Schema, spreadsheets, evaluation harnesses",
    "phases": [
      [
        "Task specification",
        "Instructions, examples, output criteria",
        "https://platform.openai.com/docs/guides/prompt-engineering",
        "Create a prompt that extracts terms from sample course descriptions"
      ],
      [
        "Evaluation design",
        "Rubrics, test cases, output validation",
        "https://platform.openai.com/docs/guides/evals",
        "Compare prompt variants on a labeled set of edge cases"
      ],
      [
        "Prompt maintenance",
        "Versioning, regression thresholds, grounded responses",
        "https://platform.openai.com/docs/",
        "Publish a prompt change log with regressions and expected behavior"
      ]
    ],
    "facts": [
      [
        "Few-shot examples",
        "Sample inputs and outputs supplied to demonstrate expected behavior"
      ],
      [
        "Rubric",
        "Criteria used to score response quality"
      ],
      [
        "Schema validation",
        "Checking output fields and types against a declared structure"
      ],
      [
        "Regression test",
        "Repeatable check for previously working behavior"
      ],
      [
        "Prompt versioning",
        "Tracking prompt revisions and the evaluations associated with them"
      ],
      [
        "Output contract",
        "Required structure and fields for a response"
      ],
      [
        "Instruction hierarchy",
        "Priority ordering applied when instructions conflict"
      ],
      [
        "Golden example",
        "Reviewed input and output pair used as an evaluation reference"
      ],
      [
        "Unsupported claim",
        "Statement unsubstantiated by the permitted evidence"
      ],
      [
        "Edge case",
        "Input near a boundary or outside common patterns that tests robustness"
      ]
    ]
  },
  "AI Agent Developer": {
    "group": "Artificial Intelligence",
    "languages": "Python, TypeScript, JSON",
    "tools": "LLM APIs, schema validation, mock tools, trace viewers",
    "phases": [
      [
        "Bounded tool workflows",
        "Tool contracts, allowed actions, structured results",
        "https://platform.openai.com/docs/guides/function-calling",
        "Connect a study assistant to a mock read-only course lookup"
      ],
      [
        "Reliable orchestration",
        "State, timeouts, retry limits, approval gates",
        "https://platform.openai.com/docs/",
        "Model a planner workflow that previews calendar changes for approval"
      ],
      [
        "Agent evaluation",
        "Trace review, failure cases, deterministic fixtures",
        "https://platform.openai.com/docs/guides/evals",
        "Test malformed tool results and verify the workflow stops cleanly"
      ]
    ],
    "facts": [
      [
        "Tool contract",
        "Specification of an allowed operation and its inputs and outputs"
      ],
      [
        "Approval gate",
        "Checkpoint that requires authorization before an action runs"
      ],
      [
        "Trace",
        "Ordered record of workflow decisions and tool calls"
      ],
      [
        "Retry limit",
        "Bound on attempts after transient failures"
      ],
      [
        "Fixture",
        "Controlled test input or tool response used to reproduce a scenario"
      ],
      [
        "Workflow state",
        "Stored progress and decisions for an in-flight run"
      ],
      [
        "Read-only capability",
        "Operation that retrieves information without modifying it"
      ],
      [
        "Timeout",
        "Maximum allowed waiting period for an operation"
      ],
      [
        "Deterministic replay",
        "Repeating a trace using controlled steps and responses"
      ],
      [
        "Fail-closed behavior",
        "Stopping or denying an action when its required checks cannot pass"
      ]
    ]
  },
  "QA Engineer": {
    "group": "Quality Assurance",
    "languages": "SQL and JavaScript for checks (optional)",
    "tools": "Issue tracker, Postman, browser DevTools",
    "phases": [
      [
        "Test design",
        "Equivalence classes, boundaries, acceptance criteria",
        "https://istqb.org",
        "Create a risk-based test matrix for transfer-credit totals"
      ],
      [
        "Exploratory testing",
        "Session charters, evidence capture, defect reporting",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        "Run an exploratory session on a sample enrollment form and file defects"
      ],
      [
        "Release reporting",
        "Regression selection, severity, release criteria",
        "https://istqb.org",
        "Write a release test report with coverage and unresolved risks"
      ]
    ],
    "facts": [
      [
        "Boundary testing",
        "Choosing values at and near the edges of input ranges"
      ],
      [
        "Test charter",
        "Concise mission for an exploratory testing session"
      ],
      [
        "Defect severity",
        "Level of impact a software problem has"
      ],
      [
        "Equivalence partition",
        "Group of values expected to receive similar treatment"
      ],
      [
        "Acceptance criterion",
        "Condition that must be met for a feature to be accepted"
      ],
      [
        "Regression suite",
        "Tests selected to verify existing features after a change"
      ],
      [
        "Reproduction steps",
        "Actions needed to observe a documented defect"
      ],
      [
        "Test oracle",
        "Source used to decide the expected outcome"
      ],
      [
        "Exit criteria",
        "Conditions that must be met before testing is considered complete"
      ],
      [
        "Risk-based testing",
        "Prioritizing coverage based on likelihood and impact of failures"
      ]
    ],
    "cert": [
      "ISTQB Certified Tester Foundation Level",
      "https://istqb.org/"
    ]
  },
  "Automation Test Engineer": {
    "group": "Quality Assurance",
    "languages": "TypeScript, Python, SQL",
    "tools": "Playwright, pytest, GitHub Actions",
    "phases": [
      [
        "Repeatable automated tests",
        "Stable locators, fixtures, assertions",
        "https://playwright.dev/docs/intro",
        "Automate a course-search flow using isolated test data"
      ],
      [
        "Layered test coverage",
        "Contract checks, mocks, parallel workers",
        "https://docs.pytest.org",
        "Combine API and browser tests without sharing mutable fixtures"
      ],
      [
        "CI reliability",
        "Flake diagnosis, trace analysis, quality gates",
        "https://docs.github.com/en/actions",
        "Publish a pipeline that captures failure traces and tracks flaky tests"
      ]
    ],
    "facts": [
      [
        "Fixture",
        "Repeatable setup and teardown of test state"
      ],
      [
        "Stable locator",
        "Selector tied to durable semantics or an explicit test identifier"
      ],
      [
        "Contract check",
        "Verification that an interface behaves according to its agreed specification"
      ],
      [
        "Failure trace",
        "Diagnostic record of actions and state during a test failure"
      ],
      [
        "Flaky test",
        "Test whose results vary with unchanged application behavior"
      ],
      [
        "Isolation",
        "Ensuring tests do not depend on shared state or execution order"
      ],
      [
        "Assertion",
        "Check that compares observed behavior to expected behavior"
      ],
      [
        "Test double",
        "Substitute used in place of a dependency during a test"
      ],
      [
        "Quality gate",
        "Required check that must pass for a change to proceed"
      ],
      [
        "Parallel worker",
        "Independent process executing a subset of tests concurrently"
      ]
    ],
    "cert": [
      "ISTQB Advanced Level Test Automation Engineering",
      "https://istqb.org/"
    ]
  }
};
for (const [role, entry] of Object.entries(careerCatalog)) {
  if (entry.phases.length) TR[role] = entry.phases;
}
const careerMeta={'Cybersecurity Engineer':['target','Protect systems and data'],'System Engineer':['compass','Build reliable IT systems'],'DevOps Engineer':['rocket','Automate software delivery'],'Site Reliability Engineer (SRE)':['bolt','Improve service reliability'],'Network Engineer':['route','Connect and secure networks'],'Data Analyst':['pen','Turn data into insights'],'Data Engineer':['brief','Build data pipelines']};
function chooseCareer(name){name=String(name).trim();if(!name||/[|]/.test(name)||['__proto__','constructor','prototype'].includes(name)){toast('Choose a valid career name');return false}if(!Object.prototype.hasOwnProperty.call(TR,name)&&!Object.prototype.hasOwnProperty.call(s.custom,name)){const old=s.goal;s.goal=name;s.custom[name]=path().map(x=>[...x]);s.goal=old} s.goal=name;qz=null;arena=null;journeyOpen=null;rtab='path';page='Roadmap';syncRoadmap();save();return true}

V.Roadmap=()=>{const P=path(),N=P.length,tk=(i,j)=>s.goal+'|'+i+'|'+j,on=(i,j)=>!!(s.tp&&s.tp[tk(i,j)]),info=P.map((x,i)=>{const sk=x[1].split(',').map(z=>z.trim()).filter(Boolean),t=sk.length+1;return{sk,t,d:Array.from({length:t},(_,j)=>on(i,j)).filter(Boolean).length}}),cur=P.findIndex((_,i)=>!s.completed[key(i)]),dn=P.filter((_,i)=>s.completed[key(i)]).length,TT=info.reduce((a,b)=>a+b.t,0),TD=info.reduce((a,b)=>a+b.d,0),pc=Math.round(100*TD/TT);
if(rtab==='cert')return V.Certs();
const active=journeyOpen?.goal===s.goal?journeyOpen.i:cur;
return `<div class='chips journey-tabs'>${tabs()}</div><section class='journey-hero'><div><div class='journey-kicker'>${I('compass')} YOUR CAREER JOURNEY</div><h1>${esc(s.goal)} Roadmap</h1><p>${dn===N?'Every milestone complete!':'One milestone at a time.'}</p><div class='journey-segments'>${P.map((_,i)=>`<span class='${s.completed[key(i)]?'done':i===cur?'current':''}'></span>`).join('')}</div><small>${dn} of ${N} milestones · ${TD} of ${TT} tasks</small></div><div class='journey-ring' style='--p:${pc}%'><div><b>${pc}%</b><small>Complete</small></div></div></section>
<div class="row future-actions streamline-back"><button class="b g" data-a="go:Journey">Back to Journey</button></div>
${careerOverview()}<div class='journey-heading'><h2>Learning milestones</h2><small>${N} phases</small></div><div class='journey-list'>${P.map((x,i)=>{const f=info[i],d=s.completed[key(i)],open=active===i;return `<article class='journey-step ${d?'done':i===cur?'current':''}'><div class='journey-node'>${d?I('check'):String(i+1).padStart(2,'0')}</div><div class='journey-panel'><button class='journey-toggle' data-journey='${i}' aria-expanded='${open}'><div class='g'><small>${d?'Completed':i===cur?'UP NEXT':'PHASE '+(i+1)}</small><h2>${esc(x[0])}</h2></div><span class='journey-count'>${f.d}/${f.t}</span><span class='journey-chevron'>${open?'−':'+'}</span></button><div class='journey-mini'><i style='width:${100*f.d/f.t}%'></i></div>${open?`<div class='journey-body'><h3>Skills to learn</h3><div class='journey-skills'>${f.sk.map((k,j)=>`<label class='tp ${on(i,j)?'on':''}'><input type='checkbox' data-tp='${i}:${j}' ${on(i,j)?'checked':''}>${tc(k)}</label>`).join('')}</div><div class='journey-project'><h3>${I('flag',18)} Hands-on project</h3><label class='tp ${on(i,f.sk.length)?'on':''}'><input type='checkbox' data-tp='${i}:${f.sk.length}' ${on(i,f.sk.length)?'checked':''}><span>${esc(x[3])}</span></label></div><div class='row journey-actions'><a class='b g' href='${esc(x[2])}' target='_blank' rel='noopener'>Study resource ↗</a><button class='b' data-a='addph:${i}'>Add to today</button></div></div>`:''}</div></article>`}).join('')}<article class='journey-step finish'><div class='journey-node'>${I('trophy')}</div><div class='journey-panel journey-finish'><div class='g'><h2>Career ready</h2><p>Build your portfolio. Take the next step.</p></div><button class='b y' data-a='go:Openings'>See openings</button></div></article></div>${TR[s.goal]?'':`<form id='phform' class='card f2' style='margin-top:14px'><h3 class='w2'>Add a phase to ${esc(s.goal)}</h3><label>Phase name<input name='n' required></label><label>Skills to learn<input name='k' placeholder='Comma separated'></label><label>Project<input name='p'></label><label>Resource link<input name='u' placeholder='https://'></label><button class='b w2'>Add phase</button></form>`}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-journey]');if(!b)return;journeyOpen={goal:s.goal,i:b.getAttribute('aria-expanded')==='true'?-1:Number(b.dataset.journey)};render()});
function careerOverview() {
  const entry = Object.hasOwn(careerCatalog,s.goal) ? careerCatalog[s.goal] : null;
  if (!entry) return '';
  const skills = [...new Set(path().flatMap(phaseTopics))].join(', ');
  const links = [entry.cert, ...(REC[s.goal] || []).map(name => [name, 'https://www.comptia.org/en-us/certifications/'])].filter(Boolean);
  return `<section class="card" style="margin-top:14px"><h2>Career skills and tools</h2>
    <p><b>Core skills</b> · ${esc(skills)}</p>
    <p><b>Languages</b> · ${esc(entry.languages)}</p>
    <p><b>Tools</b> · ${esc(entry.tools)}</p>
    ${s.goal===linuxRole?`<button class="b g" data-a="certpreview:${esc(s.goal)}">Compare Linux exams and training</button>`:links.length ? `<p><b>Optional certifications</b> · ${links.map(([name,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`).join(' · ')}</p>` : ''}
  </section>`;
}
const tabs=()=>[['path','Career roadmap'],['cert','Certification paths']].map(([k,n])=>`<button class='${rtab===k?'on':''}' data-a='rt:${k}' aria-pressed='${rtab===k}'>${n}</button>`).join('');
const REC={'Cybersecurity Engineer':['Network+','Security+','CySA+','PenTest+'],'System Engineer':['A+','Network+','Linux+','Server+'],'DevOps Engineer':['Linux+','Cloud+'],'Site Reliability Engineer (SRE)':['Linux+','Network+','Cloud+'],'Network Engineer':['Network+','Security+']};
const HS=[['Tech+',152,442,62],['A+',333,442,62],['Network+',514,442,62],['Security+',695,442,62],['Project+',307,663,62],['Cloud Essentials',543,663,62],['Linux+',986,181,62],['Server+',986,315,62],['Cloud+',1292,248,80],['PenTest+',986,527,62],['CySA+',986,661,62],['SecurityX',1291,594,80]];
V.Certs=()=>{const C=s.certs||{},cd=Object.values(C).filter(x=>x==='done').length,pl=Object.values(C).filter(x=>x==='plan').length,rc=REC[s.goal]||[],nxt=rc.find(n=>C[n]!=='done'),LB={'':'Not started',plan:'Planned',done:'Earned'};
return `<div class='card rmh'><div class='g'><h1>Certification paths</h1><p>${nxt?`Recommended next for ${esc(s.goal)}: <b>${nxt}</b>. `:''}Tap any certification on the map to mark it Planned, then Earned.</p></div><div class='rmp'><b>${cd}/12</b><small>${pl} planned</small></div><div class='bar'><i style='width:${100*cd/12}%'></i></div></div>
<div class='cimg'><div class='cwrap'><img src='${CERTIMG}' alt='Certification paths map: Core Skills, Professional Skills, Infrastructure and Cyber Security tracks'>${HS.map(([n,x,y,r])=>{const st=C[n]||'';return `<button class='hs ${st}' style='left:${(x-r)/15}%;top:${(y-r)/8.8}%;width:${2*r/15}%;height:${2*r/8.8}%' data-a='cert:${n}' aria-label='${n}: ${LB[st]}. Press to change status.'>${rc.includes(n)?`<i>${I('star',13)}</i>`:''}${st?`<b>${st==='done'?'Earned':'Planned'}</b>`:''}</button>`}).join('')}</div></div>
<div class="card"><h2>Certification guide</h2><p>Choose a certification independently of your career. Recommended options appear first.</p><div class="simple-goals">${[...new Set([...rc,...HS.map(x=>x[0])])].map(n=>`<div class="card"><h3>${esc(n)} ${rc.includes(n)?'★':''}</h3><p>${LB[C[n]||'']}</p><div class="row"><button class="b g" data-a="cert:${esc(n)}">${C[n]==='done'?'Reset status':C[n]==='plan'?'Mark earned':'Plan certification'}</button><button class="b" data-a="certtask:${esc(n)}">Add study task</button><a class="b g" href="https://www.comptia.org/certifications" target="_blank" rel="noopener">Exam resources</a></div></div>`).join('')}</div></div><p><small>Scroll sideways on small screens. A star marks certifications recommended for your goal. Diagram artwork belongs to CompTIA and StationX.</small></p>`};
V.Calendar=()=>{const y=month.getFullYear(),m=month.getMonth(),first=new Date(y,m,1).getDay(),dn=new Date(y,m+1,0).getDate(),tdy=ld(new Date()),ev=s.events.find(x=>x.id===ed)||{title:'',date:sel,time:'09:00',type:'Study session',reminder:15};
let c=Array(first).fill('<span></span>');for(let d=1;d<=dn;d++){const dt=ld(new Date(y,m,d)),it=s.events.filter(x=>x.date===dt);c.push(`<button data-a="day:${dt}" class="${dt===sel?'sel':''} ${dt===tdy?'td':''}" aria-label="${dt}"><b>${d}</b>${it.slice(0,3).map(x=>`<small>${esc(x.title)}</small>`).join('')}${it.length>3?`<small>+${it.length-3} more</small>`:''}</button>`)}
const RM=[[0,'At event time'],[5,'5 minutes before'],[15,'15 minutes before'],[30,'30 minutes before'],[60,'1 hour before'],[1440,'1 day before'],[10080,'1 week before']];
return `<div class="head"><div><h1>Calendar</h1><p>Plan study sessions, exams and deadlines. Reminders show while NOWRA is open.</p></div></div><div class="card"><div class="between calendar-toolbar"><h2>${month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h2><div class="row calendar-controls"><button class="b g" data-a="mp" aria-label="Previous month">${I('left',18)}</button><button class="b calendar-today" data-a="mt">Today</button><button class="b g" data-a="mn" aria-label="Next month">${I('right',18)}</button></div></div><div class="cal">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>`<div>${x}</div>`).join('')}${c.join('')}</div></div>
<div class="cols"><div class="card"><h2 style="margin-bottom:8px">${new Date(sel+'T12:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</h2>${s.events.filter(x=>x.date===sel).sort((a,b)=>a.time.localeCompare(b.time)).map(x=>`<div class="tr"><div class="g"><b>${esc(x.title)}</b><br><small>${x.time}, ${esc(x.type)}</small></div><button class="b g" data-a="ee:${x.id}">Edit</button><button class="x" data-a="de:${x.id}" aria-label="Delete event">${I('x',16)}</button></div>`).join('')||'<p>Nothing scheduled. Add an event to get a reminder.</p>'}</div>
<form id="evform" class="card f2"><h2 class="w2">${ed?'Edit event':'Add an event'}</h2><label class="w2">Title<input name="title" required maxlength="120" value="${esc(ev.title)}" placeholder="Linux practice lab"></label><label>Date<input name="date" type="date" required value="${ev.date}"></label><label>Time<input name="time" type="time" required value="${ev.time}"></label><label>Category<select name="type">${['Study session','Exam','Assignment','Interview','Application deadline','Personal event'].map(x=>`<option ${x===ev.type?'selected':''}>${x}</option>`).join('')}</select></label><label>Reminder<select name="reminder">${RM.map(r=>`<option value="${r[0]}" ${r[0]===ev.reminder?'selected':''}>${r[1]}</option>`).join('')}</select></label><div class="row w2"><button class="b">${ed?'Save changes':'Add event'}</button>${ed?'<button type="button" class="b g" data-a="ec">Cancel</button>':''}</div></form></div>`};
V.Openings=()=>{const F=['All','Saved'];
return `<div class="head"><div><h1>Openings</h1><p>Sample listings for this prototype. Confirm details with the official provider.</p></div></div><div class="chips">${F.map(f=>`<button class="${f===filter?'on':''}" data-a="f:${f}" aria-pressed="${f===filter}">${f}</button>`).join('')}</div><div class="cards">${OPP.map((o,i)=>({o,i,d:days(o)})).filter(x=>filter==='All'||filter===x.o[1]||filter==='Saved'&&s.saved[x.i]).sort((a,b)=>a.d-b.d).map(({o,i,d})=>`<div class="card"><div class="between"><span class="tag">${o[1]}</span><span class="tag ${d<=30?'hot':''}">${d===0?'Due today':'Due '+when(d)}</span></div><h3>${esc(o[0])}</h3><p>You need: ${esc(o[2])}</p>${s.saved[i]?`<label>Application status<select data-st="${i}">${['Not started','Preparing','Submitted','Interview','Accepted','Declined'].map(x=>`<option ${s.saved[i]===x?'selected':''}>${x}</option>`).join('')}</select></label><br>`:''}<div class="row"><button class="b ${s.saved[i]?'g':''}" data-a="save:${i}">${s.saved[i]?'Stop tracking':'Track'}</button></div></div>`).join('')||'<div class="card">Nothing here yet. Choose Track this on a listing to follow it.</div>'}</div>`};
TR['Data Analyst']=[['Spreadsheets and statistics','Excel, Google Sheets, descriptive statistics, data cleaning','https://www.khanacademy.org/math/statistics-probability','Clean and summarize a messy dataset'],['SQL for analysis','SQL, joins, aggregation, window functions','https://www.sqlitetutorial.net/','Answer 10 business questions with SQL'],['Python for analysis','Python, pandas, NumPy, Jupyter','https://pandas.pydata.org/docs/getting_started/index.html','Analyze a public dataset in a notebook'],['Visualization and BI','Tableau, Power BI, dashboards, data storytelling','https://learn.microsoft.com/power-bi/','Build an interactive dashboard'],['Portfolio and interviews','Case studies, A/B testing, resume, GitHub','https://www.kaggle.com/learn','Publish three case studies']];
TR['Data Engineer']=[['SQL and Python','SQL, Python, Git, Linux','https://docs.python.org/3/tutorial/','Load a CSV into a database with a Python script'],['Databases and modeling','PostgreSQL, normalization, star schema, indexing','https://www.postgresql.org/docs/current/tutorial.html','Design a star schema for a sales dataset'],['Pipelines and orchestration','ETL, ELT, Airflow, dbt, batch processing','https://airflow.apache.org/docs/','Build a scheduled daily pipeline'],['Big data and streaming','Spark, Kafka, data lakes, parquet','https://spark.apache.org/docs/latest/','Process a large dataset with Spark'],['Cloud and production','AWS, Docker, CI/CD, data quality, monitoring','https://docs.aws.amazon.com/','Deploy a tested pipeline with alerts']];
TK.push([/sql/i,'SQL','#2f6aa6'],[/pandas|numpy/i,'Pd','#7a4fd0'],[/excel|sheets/i,'Xl','#1c7a4d'],[/tableau|power bi/i,'BI','#c7701d'],[/spark/i,'Sp','#c8472a'],[/airflow/i,'Af','#177a8c'],[/kafka/i,'Kf','#425466'],[/\bdbt\b/i,'dbt','#c4532a'],[/postgresql/i,'Pg','#2f6aa6'],[/statistic/i,'St','#5a4fd0'],[/\betl\b|\belt\b/i,'ETL','#16806c']);
REC['Data Analyst']=['Tech+','Project+'];REC['Data Engineer']=['Linux+','Cloud+'];
const F=t=>t.trim().split('\n').map(l=>l.split('|'));
const D0=F(`Primary key|Column that uniquely identifies each row
Foreign key|Column that links a row to another table
SELECT|SQL clause that chooses which columns to return
WHERE|SQL clause that filters rows before grouping
CSV|Plain text file with comma-separated values
JOIN|Combines rows from two tables using a related column
GROUP BY|Collapses rows into groups so you can aggregate them
NULL|Marker for a missing or unknown value
Median|Middle value of a sorted set of numbers
Outlier|Value far outside the typical range of the data
Normalization|Organizing tables to reduce duplicated data
Index|Structure that speeds up lookups on a column
Window function|Calculates across related rows without collapsing them
Data warehouse|Central store of cleaned data built for analysis`);
const DA=F(`Pivot table|Spreadsheet summary that regroups and aggregates data
Mean|Sum of values divided by how many there are
Bar chart|Chart that compares values across categories
Data cleaning|Fixing errors, duplicates and missing values
KPI|Metric that tracks progress toward a business goal
pandas|Python library for tabular data analysis
Correlation|Measure of how two variables move together
Dashboard|Visual page that tracks key metrics at a glance
Histogram|Chart showing how values are distributed in bins
Cohort analysis|Comparing groups of users who share a start period
A/B test|Experiment comparing two versions to see which performs better
P-value|Probability of a result at least this extreme if there is no real effect
Confidence interval|Range likely to contain the true value
Data storytelling|Using visuals and narrative to explain findings`);
const DE=F(`ETL|Extract, transform, then load data into a target
Data pipeline|Automated flow that moves data between systems
Batch processing|Handling data in scheduled groups
Schema|Defined structure of tables and fields
API|Interface that lets one system request data from another
ELT|Load raw data first, then transform it inside the warehouse
Airflow|Tool for scheduling and orchestrating workflows
Star schema|Fact table surrounded by dimension tables
Parquet|Columnar file format built for analytics
Idempotency|Rerunning a job gives the same result as running it once
Kafka|Distributed platform for streaming events
Spark|Engine for large-scale distributed data processing
Data lake|Storage for large amounts of raw data in many formats
Partitioning|Splitting a large table into smaller parts for speed`);
const CY=F(`Phishing|Fraud emails that trick people into giving up data
Firewall|Filters network traffic using security rules
MFA|Login that needs more than one proof of identity
Malware|Software built to harm or exploit a system
Encryption|Scrambling data so only authorized parties can read it
Least privilege|Giving users only the access they need
Patch|Update that fixes a known vulnerability
VPN|Encrypted tunnel across an untrusted network
Social engineering|Manipulating people instead of systems to gain access
Ransomware|Malware that locks files until a payment is made
SIEM|Platform that collects and correlates security logs
Zero trust|Never trust by default and verify every request
Vulnerability scan|Automated check for known weaknesses
IAM|Managing who can access which resources
Hashing|One-way function that turns data into a fixed fingerprint
Incident response|Process for detecting, containing and recovering from attacks
Threat hunting|Proactively searching for hidden attackers in a network
DDoS|Flooding a service with traffic to make it unavailable
SQL injection|Attack that inserts database commands through user input
XSS|Attack that runs malicious scripts in another user's browser
MITRE ATT&CK|Knowledge base of real-world attacker tactics and techniques
Privilege escalation|Gaining higher access than originally granted
Lateral movement|Attacker moving between systems after the first breach
CVE|Public identifier for a known vulnerability
Penetration test|Authorized simulated attack to find weaknesses
Public key cryptography|Encryption using a public and a private key pair
Defense in depth|Layering several controls so one failure is not fatal
Indicator of compromise|Evidence such as a hash or IP that suggests a breach`);
const NW=F(`IP address|Numeric label that identifies a device on a network
DNS|Translates domain names into IP addresses
DHCP|Automatically assigns IP addresses to devices
Router|Forwards packets between different networks
Switch|Connects devices within one local network using MAC addresses
MAC address|Hardware identifier of a network interface
LAN|Network covering a small area such as an office
Ping|Tests reachability using ICMP echo requests
Gateway|Device that connects a local network to others
Subnet mask|Splits an IP address into network and host parts
VLAN|Logical segmentation of a switch into separate networks
NAT|Translates private addresses to a public address
OSI model|Seven-layer reference model for network communication
TCP|Reliable connection-oriented transport protocol
UDP|Fast connectionless transport without delivery guarantees
ACL|List of rules that permit or deny traffic
Trunk port|Switch port that carries several VLANs
Default route|Path used when no more specific route matches
OSPF|Link-state routing protocol that builds a full topology map
BGP|Routing protocol that exchanges routes between autonomous systems
Spanning Tree|Prevents switching loops by blocking redundant links
QoS|Prioritizing important traffic such as voice
IPsec|Suite that encrypts and authenticates IP traffic
SD-WAN|Software-controlled management of wide area links
MTU|Largest packet size a link can carry
Anycast|Same address announced from many locations
/24 prefix|Prefix length that gives 256 addresses
Packet capture|Recording network traffic for analysis`);
const I0=F(`Linux|Open-source operating system kernel used on most servers
SSH|Encrypted protocol for remote command-line access
Git|Version control system that tracks code changes
Cron|Linux scheduler that runs jobs at set times
chmod|Command that changes file permissions
Bash|Shell scripting language for Linux automation
Docker|Platform and tooling for building and running containers
DNS record|Entry that maps a name to an address or service
Load balancer|Spreads incoming traffic across several servers
RAID|Combines disks for redundancy or speed
Hypervisor|Software that runs virtual machines on hardware
Reverse proxy|Server that forwards client requests to backends
Infrastructure as code|Managing infrastructure through versioned definition files
Immutable infrastructure|Replacing servers instead of changing them in place`);
const SY=F(`Active Directory|Microsoft directory service for users and computers
Group Policy|Central settings applied to Windows devices
Backup|Copy of data kept to restore after loss
Virtual machine|Software computer running on shared hardware
PowerShell|Windows command-line shell and scripting language
LDAP|Protocol for querying directory services
Snapshot|Point-in-time state of a virtual machine or disk
RTO|Maximum acceptable time to restore service
RPO|Maximum acceptable amount of data loss measured in time
Ansible|Agentless tool for configuration automation
Failover cluster|Group of servers where one takes over if another fails
LVM|Linux layer for flexible logical volumes
SELinux|Linux mandatory access control system
Configuration drift|Systems gradually diverging from their intended setup`);
const DO=F(`CI/CD|Automated building, testing and delivery of code
Pipeline|Series of automated stages from commit to deploy
Container|Isolated process packaged with its dependencies
Repository|Place where project code and history are stored
Pull request|Proposal to merge changes that others can review
Kubernetes|Orchestrator that runs and scales containers
Terraform|Declarative tool for provisioning cloud resources
Dockerfile|Recipe that defines how to build a container image
Blue-green deployment|Switching traffic between two identical environments
GitHub Actions|Workflow automation built into GitHub
Helm|Package manager for Kubernetes applications
GitOps|Using Git as the source of truth for deployments
Canary release|Rolling out to a small share of users first
Secrets management|Storing credentials securely outside the code`);
const SR=F(`Uptime|Share of time a service is available
Monitoring|Collecting metrics to see system health
Alert|Notification triggered when a metric crosses a threshold
Runbook|Step-by-step guide for handling a known issue
On-call|Rotation of engineers who respond to incidents
SLI|Measured indicator of service behavior such as latency
SLO|Target value for a service level indicator
Error budget|Allowed amount of unreliability before releases slow
Postmortem|Blameless review of an incident and its causes
MTTR|Average time taken to recover from failures
Toil|Manual repetitive work that scales with service size
Observability|Understanding internal state from metrics, logs and traces
Chaos engineering|Injecting failures to test resilience
Capacity planning|Forecasting resources needed for future demand`);
const D1=F(`Dataset|Collection of related records used for analysis
Row|Single record in a table
Column|Field that holds one type of value in a table
Database|Organized collection of structured data
Query|Request that asks a database for specific data
INNER JOIN|Join that keeps only rows with matches in both tables
LEFT JOIN|Join that keeps every row from the left table
ORDER BY|SQL clause that sorts the results
HAVING|SQL clause that filters groups after aggregation
DISTINCT|Keyword that removes duplicate rows from results
COUNT|Aggregate that returns the number of rows
Aggregation|Summarizing many values into one, such as a sum
Subquery|Query nested inside another query
CTE|Named temporary result defined with WITH
Data type|Rule that says what kind of value a column holds
Duplicate|Record that appears more than once by mistake
Data lineage|Record of where data came from and how it changed
Data quality|How accurate, complete and consistent data is
Metadata|Data that describes other data
Transaction|Group of operations that succeed or fail together
ACID|Properties that keep database transactions reliable
OLAP|Style of processing built for analysis across large data`);
const CY2=F(`Threat|Anything that could cause harm to a system
Vulnerability|Weakness that an attacker could exploit
Risk|Likelihood and impact of a threat using a weakness
Authentication|Proving who you are
Authorization|Check of what a verified user is allowed to do
Password manager|Tool that stores unique strong passwords securely
Antivirus|Software that detects and removes known malware
Spyware|Malware that secretly watches user activity
Trojan|Malware disguised as legitimate software
Botnet|Network of infected devices controlled by an attacker
Brute force|Guessing credentials by trying many combinations
Man-in-the-middle|Attacker secretly intercepting communication between two parties
TLS|Protocol that encrypts web traffic in transit
Digital certificate|Credential that binds a public key to an identity
SSO|One login that grants access to many applications
Security awareness training|Teaching staff to recognize and report attacks
EDR|Tool that monitors devices for suspicious behavior
Honeypot|Decoy system that lures attackers for study
Sandbox|Isolated environment for running untrusted code safely
Threat model|Structured analysis of what could go wrong and where
Compliance|Meeting legal and industry security requirements
Audit log|Record of who did what and when`);
const NW2=F(`Network|Group of connected devices that share data
Bandwidth|Maximum data a connection can carry per second
Latency|Delay between sending and receiving data
Packet|Small unit of data sent across a network
Protocol|Set of rules for how devices communicate
IPv4|32-bit addressing system with about 4 billion addresses
IPv6|128-bit addressing system with a vast address space
Port number|Number that identifies a service on a device
HTTP|Protocol for transferring web pages
HTTPS|HTTP encrypted with TLS
FTP|Protocol for transferring files
Wi-Fi|Wireless local area networking
WAN|Network that spans large geographic areas
Access point|Device that provides wireless access to a wired network
Modem|Device that connects a network to an internet provider
Hub|Basic device that repeats traffic to all ports
Traceroute|Tool that shows the hops a packet takes
ARP|Protocol that maps IP addresses to MAC addresses
ICMP|Protocol used for error and diagnostic messages
Static IP|Address manually set that does not change
Loopback|Address 127.0.0.1 that points back to the same device
Link aggregation|Combining several physical links to act as one`);
const I1=F(`Server|Computer that provides services to other devices
Hostname|Name that identifies a computer on a network
Shell|Program that lets you type commands to the system
Package manager|Tool that installs and updates software
Root user|Linux account with full administrative power
File permissions|Settings that control who can read, write or run a file
Process|Running instance of a program
Daemon|Background service that runs without user interaction
Log file|File that records events from a system or application
Environment variable|Named value that configures how programs run
Cloud computing|Renting computing resources over the internet
IaaS|Cloud model that rents virtual machines and storage
PaaS|Cloud model that provides a platform to run applications
SaaS|Cloud model that delivers finished software online
Region|Geographic area that hosts cloud data centers
Availability zone|Isolated data center location within a cloud region
Auto scaling|Adding or removing capacity based on demand
Object storage|Storage that keeps data as objects with metadata
Virtual network|Software-defined network inside a cloud account
Security group|Cloud firewall rules attached to resources
High availability|Design that keeps a service running through failures
Disaster recovery|Plan to restore systems after a major outage`);
const FIELDS={'Data':{'Data Analyst':[D0,D1,DA],'Data Engineer':[D0,D1,DE]},'Cybersecurity':{'Cybersecurity Engineer':[CY,CY2]},'Infrastructure and cloud':{'System Engineer':[I0,I1,SY],'DevOps Engineer':[I0,I1,DO],'Site Reliability Engineer (SRE)':[I0,I1,SR]},'Networking':{'Network Engineer':[NW,NW2]}};
for (const [role, entry] of Object.entries(careerCatalog)) {
  if (entry.facts) (FIELDS[entry.group] ??= {})[role] = [entry.facts];
}
const lvN=['Beginner','Intermediate','Advanced'],lvD=['Core terms only','Core and intermediate topics','Every topic, including advanced'];
const qenv=()=>{qset.r=s.goal;qset.f=Object.keys(FIELDS).find(f=>Object.prototype.hasOwnProperty.call(FIELDS[f],s.goal))||''};
const qpool=(level=qset.l)=>{
  qenv();
  if (!qset.f) return [];
  const facts = FIELDS[qset.f][qset.r].flatMap(group =>
    group.map(([term, description], i) => [term, description,
      careerCatalog[s.goal]?.facts ? (i<5 ? 1 : i<8 ? 2 : 3) : i<group.length/3 ? 1 : i<group.length*2/3 ? 2 : 3]));
  return [...new Map(facts.filter(f=>f[2]<=level).map(f=>[f[0],f])).values()];
};
const history=()=> (s.practiceHistory||[]).filter(x=>x.goal===s.goal);
const mistakes=()=>Object.values((s.practiceMiss||{})[s.goal]||{});
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
const mkQ=facts=>facts.map(f=>({q:f[1],o:shuf([f[0],...shuf(facts.filter(x=>x!==f)).slice(0,3).map(x=>x[0])]),a:f[0],e:f[0]+': '+f[1]}));
V.Practice=()=>{qenv();
if(qz&&!qz.done){const q=qz.list[qz.i],n=qz.list.length,a=qz.ans,last=qz.i===n-1;
return `<div class="head"><div><h1>Practice</h1><p>${esc(qz.r)}, ${lvN[qz.l-1]}</p></div><small>Question ${qz.i+1} of ${n}</small></div><div class="card"><div class="bar"><i style="width:${100*(qz.i+(a!==null?1:0))/n}%"></i></div><small>Which term matches this description?</small><h2 style="margin:6px 0 18px">${esc(q.q)}</h2>${q.o.map((x,k)=>`<button class="opt ${a!==null&&x===q.a?'right':''} ${a===k&&x!==q.a?'wrong':''}" data-a="qopt:${k}" ${a!==null?'disabled':''}>${esc(x)}</button>`).join('')}${a!==null?`<p role="status"><b>${q.o[a]===q.a?'Correct.':'Not quite.'}</b> ${esc(q.e)}</p><button class="b" data-a="qnext">${last?'See results':'Next question'}</button>`:''}</div><p><button class="b g" data-a="qnew">Quit quiz</button></p>`}
if(qz&&qz.done){const n=qz.list.length,pc=Math.round(100*qz.score/n);return `<div class="head"><h1>Results</h1></div><div class="card"><h2>${qz.score} of ${n} correct (${pc}%)</h2><p>${pc>=80?'Excellent work. Keep building your knowledge.':pc>=50?'Good progress. Review the missed questions below.':'Keep practicing. Try the Beginner level and review your mistakes.'}</p><div class="row"><button class="b" data-a="qagain">Practice again</button><button class="b g" data-a="qnew">Back to practice</button>${qz.miss.length?'<button class="b g" data-a="qrev">Add review task</button>':''}</div></div>${qz.miss.length?`<div class="card" style="margin-top:14px"><h3 style="margin-bottom:6px">Review (${qz.miss.length})</h3>${qz.miss.map(m=>`<div class="tr"><div class="g"><b>${esc(m.q)}</b><br><small>${esc(m.e)}</small></div></div>`).join('')}</div>`:''}`}
const av=qpool().length, hs=history(), ms=mistakes();
return `<div class="head"><div><h1>Practice Studio</h1><p>Build confidence, one session at a time.</p></div></div><div class="practice-hero"><div><small>YOUR ACTIVE PATH</small><h2>${esc(s.goal)}</h2><p>Practice follows your career automatically.</p></div><button class="b g" data-a="go:Roadmap">My journey</button></div><div class="practice-stats"><div class="card"><small>Sessions</small><h2>${hs.length}</h2></div><div class="card"><small>Best accuracy</small><h2>${hs.length?Math.max(...hs.map(x=>Math.round(x.score/x.n*100)))+'%':'—'}</h2></div><div class="card"><small>To review</small><h2>${ms.length}</h2></div></div>${av?`<div class="practice-grid"><div class="card practice-action"><span class="practice-icon">${I('pen',24)}</span><h2>Quick practice</h2><p>5 questions · a short daily warm-up</p><button class="b" data-a="qmode:quick">Start practice</button></div><div class="card practice-action"><span class="practice-icon">${I('target',24)}</span><h2>Knowledge check</h2><p>${Math.min(10,av)} questions · mixed topics</p><button class="b g" data-a="qmode:test">Start test</button></div><div class="card practice-action"><span class="practice-icon">${I('route',24)}</span><h2>Review mistakes</h2><p>${ms.length?ms.length+' questions to revisit':'Missed questions will appear here.'}</p><button class="b g" data-a="qmode:review" ${ms.length?'':'disabled'}>Review</button></div></div><details class="card practice-settings"><summary>Practice preferences</summary><p>Choose your difficulty.</p><div class="chips">${lvN.map((x,i)=>`<button class="${qset.l===i+1?'on':''}" data-a="ql:${i+1}">${x}</button>`).join('')}</div><small>${av} questions available at this level.</small></details>`:`<div class="card"><h2>Build your practice plan</h2><p>A dedicated question bank is not available for this custom career yet. Use your roadmap projects to practice.</p><button class="b" data-a="go:Roadmap">Open roadmap</button></div>`}<div class="card practice-settings"><h2>Recent sessions</h2>${hs.length?hs.slice(-5).reverse().map(x=>`<div class="tr"><div class="g">${esc(x.mode)}<br><small>${esc(x.date)}</small></div><b>${x.score}/${x.n}</b></div>`).join(''):'<p>Your completed sessions will appear here.</p>'}</div>`};
V.Profile=()=>`<div class="head"><div><h1>My profile</h1><p>Make NOWRA yours.</p></div></div><form id="pform" class="card f2"><label>First name<input name="first" autocomplete="given-name" maxlength="60" value="${esc(s.firstName??(s.name||'').split(' ')[0])}" placeholder="First name"></label><label>Last name<input name="last" autocomplete="family-name" maxlength="60" value="${esc(s.lastName??(s.name||'').split(' ').slice(1).join(' '))}" placeholder="Last name"></label><label class="w2">Major (optional)<input name="major" maxlength="100" value="${esc(s.major||'')}" placeholder="e.g. Computer Science"></label><label class="w2">Career path<select name="career" required class="profile-career-select" onchange="const c=this.form.elements.customCareer;c.hidden=this.value!=='__custom__';c.disabled=c.hidden;c.required=!c.hidden;if(!c.hidden)c.focus()">${[...new Set([...Object.keys(TR),...Object.keys(s.custom||{}),s.goal])].filter(Boolean).map(x=>`<option value="${esc(x)}" ${x===s.goal?'selected':''}>${esc(x)}</option>`).join('')}<option value="__custom__">+ Custom career</option></select><input name="customCareer" hidden disabled maxlength="100" placeholder="Enter your career path" aria-label="Custom career path"></label><div class="row w2"><button class="b" type="submit">Save profile</button></div></form><details class="card" style="margin-top:14px"><summary>Advanced settings</summary><div class="row" style="margin-top:14px"><button type="button" class="b g" data-a="theme">Switch appearance</button><button type="button" class="b g" data-a="reset">${rs?'Tap again to erase all data':'Reset all data'}</button></div></details>`;
V.Goals=()=>`<div class="head"><h1>Journey</h1></div>
  <section class="card simple-active"><small>ACTIVE GOAL</small><h2>${esc(s.goal)}</h2>
    <div class="bar"><i style="width:${roadmapPercent()}%"></i></div><p>${roadmapPercent()}% complete</p>
    <button class="b" data-a="go:Roadmap">Open my roadmap</button>
  </section>
  <section class="card streamline-links"><h2>Career tools</h2>${links([['Explore careers','Careers'],['Certification map','Certs'],['Project portfolio','Portfolio']])}</section>
  <details class="card"><summary>Reset options</summary><p>Reset learning progress without deleting your profile, calendar or personal tasks. Lifetime XP and earned badges stay.</p><div class="row"><button class="b g" data-a="resetgoal">Reset current goal</button><button class="b danger" data-a="resetgoals">Reset all goals</button></div></details>`;
V.More=()=>`<div class="head"><h1>More</h1></div><div class="card simple-goals">${[
  ['Growth','bolt','Personal growth'],['Glory','trophy','Hall of Glory'],['Coach','chat','Coach'],
  ['Profile','user','My profile'],['Settings','gear','Settings']
].map(([p,i,n])=>`<button class="simple-choice" data-a="go:${p}">${I(i)}<span class="g">${n}</span>${I('right')}</button>`).join('')}</div>`;
V.Today=()=>{const P=path(),i=P.findIndex((_,k)=>!s.completed[key(k)]),x=P[i],n=s.tasks.filter(t=>t.d).length;return `<div class="head today-head"><div><h1>Make today count.</h1><p>${new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p></div><button class="b g" data-a="go:Goals">My goals</button></div><div class="card simple-active today-hero"><small>YOUR GOAL</small><h2>${esc(s.goal)} Roadmap</h2><div class="bar"><i style="width:${roadmapPercent()}%"></i></div><p>${roadmapPercent()}% complete</p><h3>${x?esc(x[0]):'Goal completed!'}</h3><button class="b" data-a="go:Roadmap">${x?'Continue learning':'View progress'}</button><button class="b g" data-a="go:Planner">${I('cal')} Create study plan</button></div><div class="today-actions"><button class="b g" data-a="go:Certs">${I('trophy')} Certification roadmap</button><button class="b g" data-a="go:Calendar">${I('cal')} My calendar</button></div><div class="card"><div class="between"><h2>Today's tasks</h2><small>${n}/${s.tasks.length} done</small></div>${s.tasks.map(t=>`<div class="tr"><label class="g"><input type="checkbox" data-c="${esc(t.id)}" ${t.d?'checked':''}> ${esc(t.t)}</label><button class="x" data-a="del:${esc(t.id)}" aria-label="Delete task">${I('x',16)}</button></div>`).join('')||'<p>No tasks yet. Start with one small step.</p>'}<form id="taskform" class="row"><input class="g" name="t" required maxlength="120" placeholder="Add a task"><button class="b">Add task</button></form></div><div class="card"><div class="between"><h2>Focus</h2>${focus?`<b id="clock">${fmt()}</b>`:'<small>25 minutes</small>'}</div><button class="b g" data-a="${focus?'stop':'focus'}">${focus?'Stop timer':'Start focus session'}</button></div><div class="stat"><div><b>${streak()}</b><span>Day streak</span></div><div><b>${s.xp}</b><span>XP</span></div><div><b>${lvl()}</b><span>Level</span></div></div>`};
function resetGoalProgress(all){const prefix=s.goal+'|';for(const k of ['tp','completed']){s[k]=Object.fromEntries(Object.entries(s[k]||{}).filter(([n])=>!all&&!n.startsWith(prefix)))}if(all){s.practiceHistory=[];s.practiceMiss={};s.qbest=0}else{s.practiceHistory=(s.practiceHistory||[]).filter(x=>x.goal!==s.goal);if(s.practiceMiss)delete s.practiceMiss[s.goal];s.qbest=Math.max(0,...s.practiceHistory.map(x=>x.score))}qz=null;journeyOpen=null;syncRoadmap();save();}


let planDraft=[],planGoal='',planSettings={};
const plannerDate=(d)=>new Date(d+'T12:00:00');
const planTopics=()=>path().flatMap((p,i)=>[...phaseTopics(p).map((t,j)=>({title:'Study: '+t,phase:p[0],url:p[2],done:!!s.tp?.[s.goal+'|'+i+'|'+j]})),{title:'Lab: '+p[3],phase:p[0],url:p[2],done:!!s.tp?.[s.goal+'|'+i+'|'+phaseTopics(p).length]}]).filter(t=>!t.done);

const lessonBank={
'Linux':[
['Linux: files and directories','Create and inspect files in your home directory.','Open a terminal in a Linux VM.','mkdir -p ~/nowra-lab\ncd ~/nowra-lab\ntouch notes.txt\nls -l\nprintf "Hello Linux\\n" > notes.txt\ncat notes.txt','Create a second file, copy it with cp, rename it with mv, and verify with ls.'],
['Linux: users and groups','Create a test account and inspect its identity.','Use a disposable VM with sudo access; do not use a production server.','sudo useradd -m nowralab\nsudo passwd nowralab\nid nowralab\ngetent passwd nowralab','Verify the home directory and explain UID and GID.'],
['Linux: file permissions','Understand owner, group and other permissions.','Return to your own home directory.','cd ~/nowra-lab\nchmod 600 notes.txt\nls -l notes.txt\nstat notes.txt','Explain why mode 600 restricts access to the owner.']],
'Windows Server':[['Windows Server: local accounts','Manage a test local account.','Use a disposable Windows Server VM and administrator PowerShell.','$pw = Read-Host -AsSecureString\nNew-LocalUser -Name NowraLab -Password $pw\nGet-LocalUser -Name NowraLab','Verify the account is present; do not grant administrator rights.']],
'TCP/IP':[['Networking: inspect IP configuration','Identify IP address, gateway and routes.','Use your own Linux VM.','ip addr\nip route\nping -c 3 127.0.0.1','Record your IP and prefix; explain the default gateway.']],
'DNS':[['DNS: name resolution','Compare DNS records.','Use a terminal with nslookup installed.','nslookup example.com\nnslookup -type=MX example.com','Explain the difference between address and mail records.']],
'version control':[['Git: first repository','Create and commit a file.','Use a new practice directory with Git installed and identity configured.','mkdir nowra-git\ncd nowra-git\ngit init\necho Hello > README.md\ngit add README.md\ngit commit -m "First commit"\ngit log --oneline','Edit README and inspect git diff before committing again.']],
'Docker':[['Docker: run a container','Inspect a disposable container.','Use a lab machine with Docker installed.','docker run --rm hello-world\ndocker run --rm alpine cat /etc/os-release\ndocker images','Explain the difference between an image and a container.']],
'subnetting':[['Subnetting: IPv4 /26','Calculate network and usable addresses.','Start with 192.168.10.0/26.','','Calculate mask 255.255.255.192, network .0, broadcast .63 and usable .1–.62; repeat for the next subnet.']],
'firewalls':[['Firewall fundamentals','Design least-privilege rules.','Use an isolated lab; do not change a live firewall.','','Write a rule table allowing HTTPS, limiting SSH to an admin subnet and denying other inbound traffic. Explain rule order.']],
'Python':[['Python: basic automation','Write a simple status report.','Use Python 3 in a practice directory.','python --version\npython -c "import shutil; print(shutil.disk_usage(\'.\'))"','Write a script that reports free disk space and test it.']],
'SLI':[['Reliability: calculate availability','Define a measurable service indicator.','Use a sample of 1000 requests, 995 successful.','','Calculate 99.5% success, compare with a 99.9% SLO and explain the error budget.']]
};
function detailedTopics(){return planTopics().flatMap(t=>{let k=Object.keys(lessonBank).find(k=>t.title.toLowerCase()===('Study: '+k).toLowerCase());if(!k&&t.title==='Study: Shell')k='Linux';return k?lessonBank[k].map(l=>({...t,title:l[0],lesson:l})): [{...t,lesson:[t.title,'Understand and demonstrate '+t.title.replace(/^(Study|Lab): /,''),'Open the linked roadmap resource and identify the relevant section.','','Write three key concepts, complete a small example in a safe practice environment, and record the result.']}];});}
function lessonHTML(x){if(!x.lesson)return '';const l=x.lesson;return `<details class="lesson-detail"><summary>View lesson · step by step</summary><p><b>Objective:</b> ${esc(l[1])}</p><p><b>1. Prepare:</b> ${esc(l[2])}</p><p><b>2. Practice:</b></p>${l[3]?`<pre>${esc(l[3])}</pre>`:'<p>Work through the example below.</p>'}<p><b>3. Challenge:</b> ${esc(l[4])}</p><p><b>4. Verify:</b> Record your output and explain what you learned.</p>${x.id&&s.events.some(e=>e.id===x.id)?`<label><input type="checkbox" data-lesson="${esc(x.id)}" ${x.lessonDone?'checked':''}> Lesson completed</label>`:''}</details>`;}
document.addEventListener('change',e=>{if(e.target.dataset.lesson){const x=s.events.find(v=>v.id===e.target.dataset.lesson);if(x){x.lessonDone=x.done=x.completed=e.target.checked;save();render();}}});

function buildPlan(start,weeks,minutes,time,days){const topics=detailedTopics(),out=[];if(!topics.length)return out;let n=0,sequenceId=rid();for(let i=0;i<weeks*7;i++){let d=plannerDate(start);d.setDate(d.getDate()+i);if(!days.includes(d.getDay()))continue;let t=topics[n%topics.length],cycle=Math.floor(n/topics.length);out.push({id:rid(),title:(cycle?'Review: ':'')+t.title,date:ld(d),time,type:'Study session',reminder:15,notified:false,minutes,goal:s.goal,source:'planner',sequenceId,sequenceIndex:n,phase:t.phase,url:t.url,lesson:t.lesson});n++}return out}
V.Planner=()=>`<div class="head"><div><h1>Study planner</h1><p>Turn your roadmap into a daily routine.</p></div><button class="b g" data-a="go:Calendar">Calendar</button></div><div class="card planner-hero"><small>YOUR ACTIVE GOAL</small><h2>${esc(s.goal)} Roadmap</h2><p>Build a schedule around your available time. Local smart planning uses your unfinished roadmap topics.</p></div><form id="planform" class="card f2 plan-form"><h2 class="w2">Make it yours</h2><label>Start date<input type="date" name="start" required min="${ld(new Date())}" value="${esc(planSettings.start||ld(new Date()))}"></label><label>Plan length<select name="weeks">${[1,2,4,8,12].map(n=>`<option value="${n}" ${n===(planSettings.weeks||4)?'selected':''}>${n} weeks</option>`).join('')}</select></label><label>Daily study time<select name="minutes">${[15,30,45,60,90,120].map(n=>`<option value="${n}" ${n===(planSettings.minutes||60)?'selected':''}>${n} minutes</option>`).join('')}</select></label><label>Preferred time<input type="time" name="time" required value="${esc(planSettings.time||'18:00')}"></label><label class="w2">Study days<select name="days">${[['1,2,3,4,5','Weekdays'],['0,6','Weekends'],['0,1,2,3,4,5,6','Every day'],['1,3,5','Monday, Wednesday, Friday']].map(([v,n])=>`<option value="${v}" ${v===(planSettings.days||'1,2,3,4,5')?'selected':''}>${n}</option>`).join('')}</select></label><button class="b w2">Generate study plan</button></form>${planDraft.length&&planGoal===s.goal?`<div class="card"><div class="between"><h2>Your study plan</h2><small>${planDraft.length} sessions</small></div><p>Preview before adding. You can edit every session in Calendar.</p><div class="plan-preview">${planDraft.map(x=>`<div class="tr"><div class="g"><b>${esc(x.title)}</b><br><small>${esc(x.date)} · ${esc(x.time)} · ${x.minutes} min</small>${lessonHTML(x)}</div></div>`).join('')}</div><button class="b" data-a="applyplan">Add plan to calendar</button></div>`:''}`;


// Keep the shared navigation mounted across all content updates.
function syncNowraNav(un, destinations=PG){
 const nav=$('#nav');
 const group=uxGroups.findIndex(x=>x.includes(page));
 const active=page==='Coach'?'Coach':page==='Today'?'Today':group<0?null:PG[group+1]?.[0];
 destinations.forEach(([p,i],index)=>{
  const key='go:'+p; let button=Array.from(nav.children).find(x=>x.dataset.a===key);
  if(!button){button=document.createElement('button');button.type='button';button.dataset.a=key;button.innerHTML=I(i)+'<span>'+ (p==='Today'?'Home':p==='Journey'?'Learn':p==='Calendar'?'Plan':p)+'</span>';nav.append(button);}
  if(nav.children[index]!==button)nav.insertBefore(button,nav.children[index]||null);
  const on=p===active; if(button.classList.contains('on')!==on)button.classList.toggle('on',on);
  if(on){if(button.getAttribute('aria-current')!=='page')button.setAttribute('aria-current','page');}else if(button.hasAttribute('aria-current'))button.removeAttribute('aria-current');
  let badge=button.querySelector('em');if(p==='Calendar'&&un){if(!badge){badge=document.createElement('em');button.append(badge);}if(badge.textContent!==String(un))badge.textContent=un;}else if(badge)badge.remove();
 });
 Array.from(nav.children).filter(x=>!destinations.some(([p])=>x.dataset.a==='go:'+p)).forEach(x=>x.remove());
}
function render(){const nbg=badges();if(!s.bg)s.bg=nbg.filter(b=>b.on).map(b=>b.id);else nbg.filter(b=>b.on&&!s.bg.includes(b.id)).forEach(b=>{s.bg.push(b.id);toast('Badge unlocked: '+b.n+' '+b.ic)});save();const un=s.alerts.filter(x=>!x.read).length;syncNowraNav(un);$('#main').dataset.page=page;$('#main').innerHTML='<div class="w">'+(V[page]||V.Today)()+'</div>';const c=$('#chat');if(c)c.scrollTop=c.scrollHeight}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const k=b.dataset.a,i=k.indexOf(':'),a=i<0?k:k.slice(0,i),v=i<0?'':k.slice(i+1),P=path();
if(growthAction(a,v)||futureAction(a,v,b))return;
if(a==='applyplan'){if(planGoal!==s.goal||!planDraft.length)return;let added=0;for(const x of planDraft){if(!s.events.some(e=>e.date===x.date&&e.time===x.time&&e.title===x.title&&e.goal===x.goal)){s.events.push(x);added++}}sel=planDraft[0].date;month=plannerDate(sel);planDraft=[];page='Calendar';ed=null;calendarEditing=false;calendarView='month';calendarFilter='study';window.scrollTo(0,0);toast(added+' sessions added');}if(a==='choosecareer'){if(chooseCareer(v)){render();window.scrollTo(0,0);toast('Career updated: '+s.goal)}return}if(a==='go'){page=v;if(v==='Roadmap')rtab='path';if(v==='Certs'){rtab='cert';credentialRole='';}rs=false;window.scrollTo(0,0);if(v==='Calendar')s.alerts.forEach(x=>x.read=true)}if(a==='rt'){rtab=v;credentialRole='';page='Roadmap';window.scrollTo(0,0);}if(a==='cert'){s.certs=s.certs||{};const o=['','plan','done'],c=o.indexOf(s.certs[v]||'');s.certs[v]=o[(c+1)%3];if(s.certs[v]==='done'){award(100);toast('Certification earned! +100 XP')}else if(c===2)award(-100)}if(a==='certtask'){addTask('Study for '+v+' (30 min)');page='Today';toast('Study task added to today')}
if(a==='focus'){startFocus(25,activePriority()?.t||'Focus session');return;}
if(a==='stop')focus=null;if(a==='theme'){s.theme=isDark()?'light':'dark';window.nowraPortfolioTheme?.set(s.theme);applyTheme()}
if(a==='fin'){const t=s.tasks.find(x=>x.id===v);if(t&&!t.d){t.d=true;if(s.dailyPriority===v)s.dailyPriority='';award(20,'task');toast('Done. +20 XP')}}
if(a==='del'){s.tasks=s.tasks.filter(x=>x.id!==v);if(s.dailyPriority===v)s.dailyPriority='';}
if(a==='addph'&&P[+v]){const project=P[+v][3];if(!s.tasks.some(t=>t.t===project&&!t.d)){addTask(project);toast('Project added to today')}else toast('Project already in today’s plan');}
if(a==='phase'){const kk=key(v),n=P[+v][1].split(',').map(z=>z.trim()).filter(Boolean).length+1;s.completed[kk]=!s.completed[kk];s.tp=s.tp||{};for(let q=0;q<n;q++)s.tp[s.goal+'|'+v+'|'+q]=s.completed[kk];award(s.completed[kk]?100:-100);if(s.completed[kk])journeyOpen=null;toast('Phase complete. +100 XP')}
if(a==='mp'||a==='mn'){
  const offset=a==='mp'?-1:1;
  const target=new Date(month.getFullYear(),month.getMonth()+offset,1,12);
  const days=new Date(target.getFullYear(),target.getMonth()+1,0).getDate();
  target.setDate(Math.min(plannerDate(sel).getDate(),days));
  month=target;sel=ld(target);ed=null;calendarEditing=false;
}
if(a==='mt'){month=new Date();sel=ld(month);ed=null;calendarEditing=false;}
if(a==='day'){sel=v;ed=null;calendarEditing=false}if(a==='ee'){ed=v;calendarEditing=true;setTimeout(()=>document.getElementById('evform')?.scrollIntoView({behavior:document.documentElement.dataset.reduceMotion==='true'?'instant':'smooth'}),50)}if(a==='ec'){ed=null;calendarEditing=false;}if(a==='de'){s.events=s.events.filter(x=>x.id!==v);if(ed===v){ed=null;calendarEditing=false;}}if(a==='read')s.alerts.forEach(x=>x.read=true);
if(a==='perm'){try{const r=await Promise.resolve('unavailable in this demo');toast('Browser alerts: '+r)}catch{toast('Browser alerts are not available here. In-app reminders still work.')}return}
if(a==='f')filter=v;
if(a==='save'){if(s.saved[v])delete s.saved[v];else{s.saved[v]='Not started';addTask(OPP[v][3]);toast('Tracking. Prep task added to today.')}}
if(a==='prep'){addTask(OPP[v][3]);toast('Prep task added to today')}
if(a==='qn')qset.n=+v;if(a==='ql')qset.l=+v;
if(a==='qmode'||a==='qagain'){const mode=a==='qagain'?(qz?.mode||'quick'):v;const pool=mode==='review'?mistakes():shuf(mkQ(qpool())).slice(0,mode==='test'?10:5);if(!pool.length){qz=null;toast('No questions available');render();return}qz={list:shuf(pool),i:0,score:0,ans:null,miss:[],done:false,r:s.goal,l:qset.l,mode};}
if(a==='qopt'&&qz&&qz.ans===null){const q=qz.list[qz.i];qz.ans=+v;if(q.o[+v]===q.a){qz.score++;award(10,'quiz');if(s.practiceMiss?.[s.goal])delete s.practiceMiss[s.goal][q.a]}else {qz.miss.push(q);s.practiceMiss=s.practiceMiss||{};if(!Object.prototype.hasOwnProperty.call(s.practiceMiss,s.goal))s.practiceMiss[s.goal]={};s.practiceMiss[s.goal][q.a]=q}}
if(a==='qnext'&&qz){qz.i++;qz.ans=null;if(qz.i>=qz.list.length){qz.done=true;s.qbest=Math.max(s.qbest||0,qz.score);s.practiceHistory=s.practiceHistory||[];s.practiceHistory.push({goal:qz.r,mode:qz.mode==='review'?'Review':qz.mode==='test'?'Knowledge check':'Quick practice',score:qz.score,n:qz.list.length,date:ld(new Date())});s.practiceHistory=s.practiceHistory.slice(-200)}}
if(a==='qnew')qz=null;
if(a==='qrev'&&qz){addTask('Review missed '+qz.r+' questions (15 min)');page='Today';toast('Review task added to today')}
if(a==='ask'){askLive(v);return}
if(a==='gen'){const x=path().find((_,j)=>!s.completed[key(j)])||path()[0],m=+s.mins,p=Math.floor(m*.4),q=Math.floor(m*.45);addTask(`Study: ${x[1]} (${p} min)`);addTask(`${x[3]} (${q} min)`);addTask(`Write notes on what you learned (${m-p-q} min)`);page='Today';toast('Three tasks added to today')}
if(a==='resetgoal'||a==='resetgoals'){const all=a==='resetgoals';if(confirm(all?'Reset progress for every goal? This cannot be undone.':'Reset progress for '+s.goal+'? This cannot be undone.')){resetGoalProgress(all);toast('Goal progress reset')}render();return}
if(a==='appearance-defaults'){
  s.theme='auto';s.preferences={...prefDefaults};
  originalTheme();syncDeviceTheme();applyPreferences();save();render();
  $('#appearance-status').textContent='Appearance defaults restored.';
  document.querySelector('[data-a="appearance-defaults"]')?.focus();
  return;
}
if(a==='cancel-local-reset'){
  rs=false;render();document.querySelector('.pref-reset summary')?.focus();return;
}
if(a==='reset'){
  if(rs){nowraDemoStorage.removeItem(storeKey);location.reload();return}
  rs=true;render();document.querySelector('[data-a="reset"]')?.focus();return;
}
render()});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.qs){qset[t.dataset.qs]=t.value;if(t.dataset.qs==='f')qset.r='';render();return}if(t.dataset.tp){const [pi,ti]=t.dataset.tp.split(':').map(Number),phase=s.workspace?.roadmaps?.[s.goal]?.[pi];if(phase){if(ti===phase.topics.length)phase.done=t.checked;else if(phase.topics[ti])phase.topics[ti].done=t.checked;}if(t.closest('.compact-path'))flowOpen.set(s.goal,new Set([...document.querySelectorAll('.compact-path details[open]')].map(x=>Number(x.dataset.stage))));const[i,j]=t.dataset.tp.split(':').map(Number);journeyOpen={goal:s.goal,i};const n=path()[i][1].split(',').map(z=>z.trim()).filter(Boolean).length+1;s.tp=s.tp||{};if(!!s.tp[s.goal+'|'+i+'|'+j]===t.checked)return;s.tp[s.goal+'|'+i+'|'+j]=t.checked;t.checked?award(10,'task'):award(-10);const all=Array.from({length:n},(_,q)=>s.tp[s.goal+'|'+i+'|'+q]).every(Boolean),kk=key(i);if(all&&!s.completed[kk]){s.completed[kk]=true;award(100);journeyOpen=null;toast('Phase complete. +100 XP')}else if(!all&&s.completed[kk]){s.completed[kk]=false;award(-100)}render();return}if(t.dataset.c){const x=s.tasks.find(y=>y.id===t.dataset.c);x.d=t.checked;award(t.checked?20:-20,'task');if(t.checked)toast('Done. +20 XP');render()}if(t.dataset.st){s.saved[t.dataset.st]=t.value;render()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=new FormData(f),id=f.id;
if(id==='coach-availability')return;
if(saveGrowthForm(id,d))return;
if(id==='planform'){planSettings={start:String(d.get('start')),weeks:+d.get('weeks'),minutes:+d.get('minutes'),time:String(d.get('time')),days:String(d.get('days'))};planGoal=s.goal;planDraft=buildPlan(planSettings.start,planSettings.weeks,planSettings.minutes,planSettings.time,planSettings.days.split(',').map(Number));if(!planDraft.length)toast('No unfinished roadmap topics');}
if(id==='taskform'){const t=String(d.get('t')).trim();if(t)addTask(t,d.get('time'))}
if(id==='careerform'){if(!chooseCareer(d.get('c')))return;toast('Career updated: '+s.goal);window.scrollTo(0,0)}
if(id==='phform'){const u=String(d.get('u')).trim();if(s.workspace?.roadmaps?.[s.goal])s.workspace.roadmaps[s.goal].push({id:rid(),title:String(d.get('n')),url:/^https?:\/\//i.test(u)?u:'https://www.onetonline.org/',project:String(d.get('p')||'Practice'),topics:String(d.get('k')).split(',').map(title=>({id:rid(),title:title.trim(),done:false})),done:false});s.custom[s.goal]=[...path(),[d.get('n'),d.get('k'),/^https?:\/\//i.test(u)?u:'https://www.onetonline.org/',d.get('p')||'Practice what you learned']];syncRoadmap()}
if(id==='evform'){const x={...(s.events.find(v=>v.id===ed)||{}),minutes:+d.get('minutes')||60,id:ed||rid(),title:String(d.get('title')).trim(),date:d.get('date'),time:d.get('time'),type:d.get('type'),reminder:+d.get('reminder'),notified:false};if(!x.title)return;s.events=s.events.filter(v=>v.id!==x.id);s.events.push(x);sel=x.date;month=plannerDate(x.date);ed=null;calendarEditing=false;
  if(calendarFilter==='study'&&x.source!=='planner'||calendarFilter==='manual'&&x.source==='planner')calendarFilter='all';
}
if(id==='chatform'){const m=String(d.get('m')).trim();if(m)askLive(m);return}
if(id==='noteform'){const t=String(d.get('t')).trim(),td=ld(new Date());if(t){s.notes=s.notes||[];if(!s.notes.some(n=>n.d===td)){award(10);toast('Logged. +10 XP')}s.notes.push({d:td,t});s.notes=s.notes.slice(-60)}}
if(id==='pform'){const entered=String((d.get('career')==='__custom__'?d.get('customCareer'):d.get('career'))||'').trim().replace(/\s+roadmap$/i,'').trim();const career=[...Object.keys(TR),...Object.keys(s.custom||{})].find(n=>n.toLowerCase()===entered.toLowerCase())||entered;if(!chooseCareer(career))return;s.firstName=String(d.get('first')||'').trim();s.lastName=String(d.get('last')||'').trim();s.name=[s.firstName,s.lastName].filter(Boolean).join(' ');s.major=String(d.get('major')||'').trim();page='Profile';save();window.scrollTo(0,0);toast('Profile saved · '+s.goal+' Roadmap activated')}
render();if(id==='evform')checkReminders();if(id==='chatform'){const i=$('#chatform input');i&&i.focus()}});
function checkReminders(){const now=Date.now();let ch=false;for(const x of s.events){if(!x.notified&&now>=new Date(x.date+'T'+x.time).getTime()-x.reminder*6e4){x.notified=true;ch=true;const t='Reminder: '+x.title,w=x.date+' '+x.time;s.alerts.push({title:t,when:w,read:false});toast(t+' at '+x.time);try{if(!window.NOWRA_DEMO&&Notification.permission==='granted')new Notification(t,{body:w})}catch{}}}if(ch){save();render()}}
setInterval(()=>{if(focus){const c=$('#clock');if(Date.now()>=focus.end){focus=null;award(20,'focus');toast('Focus session complete. +20 XP');render()}else if(c)c.textContent=fmt()}},1000);

const gate=document.createElement('section');gate.id='onboard';gate.hidden=true;document.body.append(gate);
const logo=document.querySelector('.nowra-logo')?.src||'';
function gateView(mode){gate.hidden=false;const profile=mode==='profile',login=mode==='login';gate.innerHTML=`<div class="auth"><img src="${logo}" alt="NOWRA"><h1>${profile?'Make it yours.':login?'Welcome back.':'Your time is now.'}</h1><p>${profile?'Tell us where you want to go.':login?'Continue your journey.':'Create your account and start achieving your goals.'}</p><form id="mobileauth">${profile?'<label>First name</label><input name="first" required autocomplete="given-name"><label>Last name</label><input name="last" required autocomplete="family-name"><label>Major (optional)</label><input name="major" placeholder="Computer Science"><label>Career path</label><input name="career" required placeholder="System Engineer">':'<label>Username</label><input name="username" required minlength="3" maxlength="40" autocomplete="username"><label>Password</label><input name="password" type="password" required minlength="8" autocomplete="'+(login?'current-password':'new-password')+'">'}<button type="submit">${profile?'Save profile & open dashboard':login?'Sign in':'Create account'}</button><div class="err" role="alert"></div></form>${profile?'':'<button class="secondary" id="switchauth">'+(login?'Create an account':'Already have an account? Sign in')+'</button>'}<button type="button" class="secondary" id="closeauth">Back to dashboard</button><small>Local profile only. Use a unique password; this is not a secure online account.</small></div>`;gate.querySelector('#closeauth').onclick=()=>{gate.hidden=true;page='Today';render()};gate.querySelector('#switchauth')?.addEventListener('click',()=>gateView(login?'register':'login'));gate.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();const d=new FormData(e.target),err=gate.querySelector('.err');try{if(profile){const career=String(d.get('career')).trim();if(!chooseCareer(career)){err.textContent='Enter a valid career path.';return}s.firstName=String(d.get('first')).trim();s.lastName=String(d.get('last')).trim();s.name=s.firstName+' '+s.lastName;s.major=String(d.get('major')).trim();s.onboarded=true;page='Today';save();gate.hidden=true;render();return}const u=String(d.get('username')).trim().toLowerCase();if(!/^[a-z0-9_.-]{3,40}$/.test(u))throw Error('Use 3–40 letters, numbers, dots or underscores.');const k='nowra-account:'+u;const existing=JSON.parse(nowraDemoStorage.getItem(k)||'null');if(login&&!existing)throw Error('Account not found.');if(!login&&existing)throw Error('Username already exists.');const salt=existing?.salt||Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');const enc=new TextEncoder();const material=await crypto.subtle.importKey('raw',enc.encode(String(d.get('password'))),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:150000,hash:'SHA-256'},material,256);const hash=Array.from(new Uint8Array(bits),x=>x.toString(16).padStart(2,'0')).join('');if(login&&existing.hash!==hash)throw Error('Incorrect password.');if(!login)nowraDemoStorage.setItem(k,JSON.stringify({salt,hash}));nowraDemoSession.setItem('nowra-session',u);location.reload()}catch(e){err.textContent=e.message||'Unable to save account.'}})}
if(account&&!s.onboarded)gateView('profile');
const oldProfile=V.Profile;V.Profile=()=>account?oldProfile()+`<div class="card" style="margin-top:16px;padding:18px"><button id="mobilelogout" class="b" style="min-height:48px;width:100%">Sign out</button></div>`:`<div class="head"><div><h1>Your account</h1><p>Explore NOWRA as a guest or create your personal account.</p></div></div><div class="card" style="padding:24px;display:grid;gap:14px"><button class="b" id="registerguest" style="min-height:52px">Create account</button><button class="b g" id="loginguest" style="min-height:52px">Sign in</button><button class="b g" data-a="go:Today">Continue as guest</button><p>Guest progress stays on this device and is separate from account progress.</p></div>`+oldProfile();
const topProfile=document.createElement('button');topProfile.id='topProfile';topProfile.type='button';topProfile.setAttribute('aria-label','Account and profile');topProfile.dataset.a='go:Profile';topProfile.innerHTML=I('user');document.body.append(topProfile);
document.addEventListener('click',e=>{if(e.target.closest('#registerguest'))gateView('register');if(e.target.closest('#loginguest'))gateView('login');if(e.target.closest('#mobilelogout')){save();nowraDemoSession.removeItem('nowra-session');location.reload()}});



V.Today=()=>{const P=path(),i=P.findIndex((_,k)=>!s.completed[key(k)]),x=P[i],n=s.tasks.filter(t=>t.d).length,p=roadmapPercent();return `<div class="head today-head"><div><small>YOUR PERSONAL WORKSPACE</small><h1>Make today count.</h1><p>${new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p></div><button class="b g" data-a="go:Goals">My goals</button></div><section class="studio-hero"><div><div class="studio-kicker">YOUR CAREER JOURNEY</div><h2>${esc(s.goal)}</h2><p>Next milestone: ${x?esc(x[0]):'Goal completed!'}</p><div class="bar"><i style="width:${p}%"></i></div><small>Roadmap progress</small></div><div class="ring" style="--p:${p}%"><b>${p}%</b></div><div class="row" style="grid-column:1/-1"><button class="b" data-a="go:Roadmap">${x?'Continue learning':'View progress'}</button><button class="b g" data-a="go:Planner">${I('cal')} Create study plan</button></div></section><div class="stat studio-stats"><div><b>${streak()}</b><span>Day streak</span></div><div><b>${s.xp}</b><span>Experience points</span></div><div><b>${lvl()}</b><span>Current level</span></div></div><div class="studio-links"><button class="studio-link" data-a="go:Calendar">${I('cal')} My calendar</button><button class="studio-link" data-a="go:Certs">${I('trophy')} Certifications</button><button class="studio-link" data-a="go:Practice">${I('check')} Practice skills</button></div><div class="studio-grid"><div class="card studio-task"><div class="between"><h2>Today's tasks</h2><span class="tag">${n}/${s.tasks.length} done</span></div>${s.tasks.map(t=>`<div class="tr"><label class="g"><input type="checkbox" data-c="${esc(t.id)}" ${t.d?'checked':''}> ${esc(t.t)}</label><button class="x" data-a="del:${esc(t.id)}" aria-label="Delete task">${I('x',16)}</button></div>`).join('')||'<p>No tasks yet. Start with one small step.</p>'}<form id="taskform" class="row"><input class="g" name="t" required maxlength="120" placeholder="Add a task"><button class="b">Add task</button></form></div><div class="studio-stack"><div class="card studio-ai"><small>YOUR AI LEARNING COMPANION</small><h2>Not sure what to learn next?</h2><p>Ask about technical skills, infrastructure, coding, certifications or your next career milestone.</p><button class="b" data-a="go:Coach">Open AI coach</button></div><div class="card studio-focus"><div class="between"><h2>Focus session</h2>${focus?`<b id="clock">${fmt()}</b>`:'<small>25 min</small>'}</div><p>Make time for one meaningful step.</p><button class="b g" data-a="${focus?'stop':'focus'}">${focus?'Stop timer':'Start focus session'}</button></div></div></div>`};


PG.splice(1,0,['Academic','book']);
let academicResult='',academicBusy=false;
s.academic=s.academic||{college:'',target:'',major:'',audit:'',rules:''};
const academicFields=[['college','Current college'],['target','Target college (optional)'],['major','Target degree / major']];
V.Academic=()=>`<div class="head"><div><small>ACADEMIC NAVIGATOR</small><h1>Make every credit count.</h1><p>Connect your degree, transfer options and career goals.</p></div></div><section class="studio-hero"><div><div class="studio-kicker">COLLEGE → CAREER</div><h2>Your academic pathway</h2><p>Analyze requirements before choosing your next semester.</p></div><button class="b" data-a="go:Goals">Career goals</button></section><div class="academic-grid"><div class="card"><h2>01 / Academic profile</h2><form id="academicForm" class="academic-form">${academicFields.map(([k,l])=>`<label>${l}<input name="${k}" value="${esc(s.academic[k])}" ${k==='major'?'required':''}></label>`).join('')}<label>Transcript or degree audit text<textarea name="audit" required rows="7" placeholder="Paste completed courses, credits, grades and remaining requirements">${esc(s.academic.audit)}</textarea></label><label>Import text or PDF (text-based)<input type="file" id="academicFile" accept=".txt,.pdf"></label><small id="academicImport">PDF extraction requires internet access to load PDF.js. Scanned PDFs require manual transcription.</small><label>Official degree requirements / transfer equivalencies<textarea name="rules" rows="5" placeholder="Paste catalog requirements, prerequisites and official transfer rules">${esc(s.academic.rules)}</textarea></label><label>Question<select name="mode"><option>Degree completion and remaining requirements</option><option>Transfer credit evaluation</option><option>Major change impact</option><option>Shortest feasible semester plan</option></select></label><button class="b" ${academicBusy?'disabled':''}>${academicBusy?'Analyzing…':'Analyze with AI'}</button><button type="button" class="b g" id="academicClear">Clear academic data</button><small>Academic text is stored locally when submitted and sent to the AI provider for analysis. Remove names, IDs and other personal details first. Advisor confirmation is required.</small></form></div><div class="studio-stack"><div class="card"><h2>02 / Your analysis</h2><div class="academic-result">${academicResult?esc(academicResult):'Your credit mapping, prerequisite warnings and suggested next steps will appear here.'}</div></div><div class="card"><h2>03 / Build career skills</h2><p>Pair your academic plan with ${esc(s.goal)} lessons, certifications and practical projects.</p><div class="row"><button class="b" data-a="go:Roadmap">Career roadmap</button><button class="b g" data-a="go:Planner">Study planner</button></div></div></div></div>`;
const oldTodayAcademic=V.Today;V.Today=()=>oldTodayAcademic()+`<div class="card" style="margin-top:16px"><small>NEW · ACADEMIC NAVIGATOR</small><h2>Make every college credit count.</h2><p>Review your degree audit, transfer credits and graduation route alongside your career plan.</p><button class="b" data-a="go:Academic">Open Academic Navigator</button></div>`;
document.addEventListener('change',async e=>{if(e.target.id!=='academicFile')return;const f=e.target.files[0];if(!f)return;const form=e.target.closest('form'), status=form.querySelector('#academicImport');try{if(f.size>10000000)throw Error('Choose a file under 10 MB.');let t;if(f.name.toLowerCase().endsWith('.pdf')){status.textContent='Extracting PDF…';const pdfjs=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';const pdf=await pdfjs.getDocument({data:await f.arrayBuffer()}).promise;const pages=[];for(let i=1;i<=pdf.numPages;i++){const pg=await pdf.getPage(i);pages.push((await pg.getTextContent()).items.map(x=>x.str).join(' '))}t=pages.join('\n');if(!t.trim())throw Error('No selectable text found. Paste a transcription instead.')}else t=await f.text();form.elements.audit.value=t;status.textContent='Imported. Review the extracted text before submitting.'}catch(err){status.textContent=err.message}});
document.addEventListener('click',e=>{if(e.target.id==='academicSample'){const f=e.target.closest('form');f.elements.college.value='Example College';f.elements.target.value='Example University';f.elements.major.value='Information Technology BS';f.elements.audit.value='ENG101: 3 credits, B; MAT101: 3 credits, A; IT101: 3 credits, A; ART100: 3 credits, B.';f.elements.rules.value='Fictional rules: ENG101, MAT101, IT101, IT201 (requires IT101), IT301 (requires IT201). ART100 counts as elective only. Transfer equivalencies not supplied.'}if(e.target.id==='academicClear'){s.academic={college:'',target:'',major:'',audit:'',rules:''};academicResult='';render()}});
document.addEventListener('submit',async e=>{if(e.target.id!=='academicForm')return;e.preventDefault();if(academicBusy)return;const d=Object.fromEntries(new FormData(e.target));delete d.undefined;const {mode,...fields}=d;s.academic=fields;academicBusy=true;academicResult='Analyzing supplied academic evidence…';render();try{const r=await fetch('/api/academic',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...fields,mode,career:s.goal})});const j=await r.json();if(!r.ok)throw Error(j.error);academicResult=j.answer}catch(err){academicResult='Analysis unavailable: '+err.message+'. Check the Python server and configured AI provider. No credit equivalencies have been inferred.'}finally{academicBusy=false;render()}});


const prefDefaults={fontSize:'16',font:'modern',motion:false};s.preferences={...prefDefaults,...s.preferences};
const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
function applyMotionPreference(){
  document.documentElement.dataset.reduceMotion=String(Boolean(s.preferences.motion || motionQuery.matches));
}
if(motionQuery.addEventListener)motionQuery.addEventListener('change',applyMotionPreference);
else if(motionQuery.addListener)motionQuery.addListener(applyMotionPreference);
function applyPreferences(){const p=s.preferences;document.documentElement.style.setProperty('--reading-size',(['16','18','20'].includes(p.fontSize)?p.fontSize:'16')+'px');document.documentElement.style.setProperty('--ui-font',p.font==='system'?"system-ui, -apple-system, 'Segoe UI', sans-serif":"Inter, Figtree, system-ui, sans-serif");applyMotionPreference();}
applyPreferences();
const opt=(value,label,current)=>`<option value="${value}" ${value===current?'selected':''}>${label}</option>`;
V.Profile=()=>`<div class="head"><div><h1>My profile</h1></div><button class="b g" data-a="go:Settings">Settings</button></div><div class="card profile-banner"><div class="profile-avatar">${esc((s.firstName||'N').slice(0,1)+(s.lastName||'').slice(0,1))}</div><div class="profile-identity" style="min-width:0;flex:1;position:relative;z-index:2"><h2 >${esc(s.name||'Your profile')}</h2><p >${esc(s.goal)} · ${account?'Local account':'Guest profile'}</p></div></div><div class="settings-grid"><form id="pform" class="card settings-form"><h2>Personal details</h2><label>First name<input name="first" autocomplete="given-name" maxlength="60" value="${esc(s.firstName||'')}" placeholder="First name"></label><label>Last name<input name="last" autocomplete="family-name" maxlength="60" value="${esc(s.lastName||'')}" placeholder="Last name"></label><label>Major (optional)<input name="major" maxlength="100" value="${esc(s.major||'')}" placeholder="Your field of study"></label><label>Career path<select name="career" required class="profile-career-select" onchange="const c=this.form.elements.customCareer;c.hidden=this.value!=='__custom__';c.disabled=c.hidden;c.required=!c.hidden;if(!c.hidden)c.focus()">${[...new Set([...Object.keys(TR),...Object.keys(s.custom||{}),s.goal])].filter(Boolean).map(x=>`<option value="${esc(x)}" ${x===s.goal?'selected':''}>${esc(x)}</option>`).join('')}<option value="__custom__">+ Custom career</option></select><input name="customCareer" hidden disabled maxlength="100" placeholder="Enter your career path" aria-label="Custom career path"></label><button class="b" type="submit">Save profile</button><small>Changing your career activates its roadmap. Existing progress is retained.</small></form><div class="card"><h2>Account</h2><p>${account?'Signed in as '+esc(account):'You are using NOWRA as a guest.'}</p><div class="settings-actions">${account?'<button class="b g" id="mobilelogout">Sign out</button>':'<button class="b" id="registerguest">Create account</button><button class="b g" id="loginguest">Sign in</button>'}</div><p class="settings-note">Local profiles are stored on this device. Guest and account progress are separate.</p></div></div>`;
const settingSelect=(id,label,value,choices)=>`<label class="pref-row" for="${id}">
  <span>${label}</span><select id="${id}" data-appearance="${id}">
    ${choices.map(([key,text])=>opt(key,text,value)).join('')}
  </select></label>`;
const settingsLink=(page,icon,title,detail)=>`<button class="pref-link" type="button" data-a="go:${page}">
  <span class="pref-icon">${I(icon,19)}</span><span><strong>${title}</strong><small>${detail}</small></span>${I('right',18)}</button>`;
V.Settings=()=>`<div class="settings-page">
  <header class="head settings-title"><div><h1>Settings</h1><p>Manage your appearance, profile, and local data.</p></div></header>
  <section class="card pref-section" aria-labelledby="pref-appearance">
    <div class="pref-heading"><h2 id="pref-appearance">${I('gear',20)} Appearance &amp; accessibility</h2>
      <small id="appearance-status" role="status">Changes save automatically.</small></div>
    ${settingSelect('theme-setting','Theme',window.nowraPortfolioTheme?(nowraPortfolioTheme.preference==='system'?'auto':nowraPortfolioTheme.preference):s.theme,[['auto','Follow device'],['light','Light'],['dark','Dark']])}
    ${settingSelect('size-setting','Text size',s.preferences.fontSize,[['16','Standard'],['18','Large'],['20','Extra large']])}
    ${settingSelect('font-setting','Typeface',s.preferences.font,[['modern','Modern sans-serif'],['system','System font']])}
    <label class="pref-row" for="motion-setting">
      <span>Reduce Motion<small id="motion-description">Turn off animations and smooth scrolling.</small></span>
      <select id="motion-setting" data-appearance="motion-setting" aria-describedby="motion-description">
        ${opt('device','Follow device',s.preferences.motion?'reduce':'device')}${opt('reduce','Reduce motion',s.preferences.motion?'reduce':'device')}
      </select>
    </label>
    <div class="pref-footer"><button class="b g" type="button" data-a="appearance-defaults">Restore appearance defaults</button></div>
  </section>
  <section class="card pref-section" aria-labelledby="pref-profile">
    <div class="pref-heading"><h2 id="pref-profile">${I('user',20)} Profile &amp; learning</h2></div>
    ${settingsLink('Profile','user','My profile','Edit your name, account, and career goal.')}
    ${settingsLink('Planner','cal','Study planner','Set your study days and session length.')}
  </section>
  <section class="card pref-section" aria-labelledby="pref-data">
    <div class="pref-heading"><h2 id="pref-data">${I('brief',20)} Data &amp; privacy</h2></div>
    <div class="pref-row"><div><strong>Local backup</strong><small>Download a copy of your profile, plans, and progress. It may include academic text and chat history.</small></div>
      <button class="b g" type="button" id="exportNowra">Export backup</button></div>
    <details class="pref-reset" ${rs?'open':''}><summary>Reset local data</summary>
      <p>Erase this profile’s saved data on this device, including plans, activities, and progress.</p>
      <button class="b pref-danger" type="button" data-a="reset">${rs?'Confirm erase all data':'Reset all data'}</button>
      ${rs?'<button class="b g" type="button" data-a="cancel-local-reset">Cancel</button>':''}
    </details>
  </section>
</div>`;
document.addEventListener('change',e=>{
  const id=e.target.dataset.appearance;
  const val=e.target.value;
  if(id==='theme-setting'&&['auto','light','dark'].includes(val)){s.theme=val;window.nowraPortfolioTheme?.set(val==='auto'?'system':val);}
  else if(id==='size-setting'&&['16','18','20'].includes(val))s.preferences.fontSize=val;
  else if(id==='font-setting'&&['modern','system'].includes(val))s.preferences.font=val;
  else if(id==='motion-setting'&&['device','reduce'].includes(val))s.preferences.motion=val==='reduce';
  else return;
  originalTheme();syncDeviceTheme();applyPreferences();save();
  const feedback=$('#appearance-status');
  if(feedback)feedback.textContent='Appearance saved.';
});
const originalTheme=applyTheme;
function syncDeviceTheme(){if(s.theme==='auto')applyTheme();}
const themeQuery=matchMedia('(prefers-color-scheme: dark)');if(themeQuery.addEventListener)themeQuery.addEventListener('change',syncDeviceTheme);else if(themeQuery.addListener)themeQuery.addListener(syncDeviceTheme);syncDeviceTheme();
document.addEventListener('click',e=>{if(e.target.id!=='exportNowra')return;const u=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='nowra-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});


const momentumToday=V.Today;
V.Today=()=>{const total=s.tasks.length,done=s.tasks.filter(t=>t.d).length,pct=total?Math.round(done/total*100):0;const message=total&&done===total?'Session complete. Celebrate your progress.':done?'You are building momentum. Keep going.':'Start small. Show up for your future.';return `<section class="card momentum"><div class="momentum-kicker">NOWRA MOMENTUM / TRAIN YOUR FUTURE</div><h2>${message}</h2><p>Every credit, every skill, every small win moves you forward.</p><div class="momentum-progress"><strong>Daily mission</strong><small>${done} of ${total} tasks completed</small></div><div class="bar" role="progressbar" aria-label="Task completion" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><div class="momentum-grid"><button data-a="go:Academic">${I('route')}<strong>Academic training</strong><small>Make every credit count</small></button><button data-a="go:Openings">${I('compass')}<strong>Discover opportunities</strong><small>Find your next opening</small></button><button data-a="go:Planner">${I('cal')}<strong>Build your routine</strong><small>Plan your next session</small></button></div></section>`+momentumToday()};

const gloryIcons=["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzI0ODU2QSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjMjQ4NTZBIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNjUgMzBMNTcgNTdMMzMgNzBMNDMgNDNaIiBmaWxsPSIjMjQ4NTZBIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzI0ODU2QSIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzY4NTBCNiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjNjg1MEI2IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNTUgMjZMMzMgNTRINDhMNDMgNzVMNjkgNDJINTNaIiBmaWxsPSIjNjg1MEI2Ii8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzY4NTBCNiIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzM5N0E5RCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjMzk3QTlEIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNTAgMjlMNjkgNDlMNTAgNzBMMzEgNDlaIiBmaWxsPSIjMzk3QTlEIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzM5N0E5RCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0FFNzkzOCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjQUU3OTM4IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNMzAgNjBMNTAgMzJMNzAgNjBMNTAgNTNaIiBmaWxsPSIjQUU3OTM4Ii8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iI0FFNzkzOCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzg3NTRBNiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjODc1NEE2IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNMzQgNTNMNTAgMzVMNjYgNTNMNTAgNDdaIE0zNCA2Nkw1MCA1NEw2NiA2Nkw1MCA2MFoiIGZpbGw9IiM4NzU0QTYiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjIyIiByPSIyIiBmaWxsPSIjODc1NEE2Ii8+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E5NEQ2MiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjQTk0RDYyIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNjUgMzBMNTcgNTdMMzMgNzBMNDMgNDNaIiBmaWxsPSIjQTk0RDYyIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iI0E5NEQ2MiIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzlCNzYyQiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjOUI3NjJCIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNTUgMjZMMzMgNTRINDhMNDMgNzVMNjkgNDJINTNaIiBmaWxsPSIjOUI3NjJCIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzlCNzYyQiIvPjwvc3ZnPg=="];

const gloryNames=['Explorer','Learner','Achiever','Specialist','Expert','Master','Legend'];
const gloryLevels=[1,6,11,21,31,41,51];
const gloryLevel=()=>1+Math.floor(Math.max(0,s.xp||0)/200);
const gloryIndex=()=>gloryLevels.reduce((a,v,i)=>gloryLevel()>=v?i:a,0);
const gloryBadge=(i)=>`<img class="glory-icon" src="${gloryIcons[i]}" alt="${gloryNames[i]} crest">`;
const gloryData=()=>s.glory||(s.glory={posts:[],wins:0,best:0,matches:0});
V.Glory=()=>`<div class="head"><div><small>HALL OF GLORY</small><h1>Earn your legacy.</h1><p>Every lesson builds your reputation.</p></div></div><div class="card glory-hero">${gloryBadge(gloryIndex())}<div><h2>${gloryNames[gloryIndex()]} · Level ${gloryLevel()}</h2><p>${s.xp||0} XP · ${gloryData().wins} perfect arena runs</p><div class="bar"><i style="width:${(s.xp||0)%200/2}%"></i></div><small>${200-(s.xp||0)%200} XP to next level</small></div></div><div class="glory-grid">${gloryNames.map((n,i)=>`<div class="card glory-tile ${gloryLevel()<gloryLevels[i]?'glory-locked':''}">${gloryBadge(i)}<h3>${n}</h3><p>Level ${gloryLevels[i]}+</p><small>${gloryLevel()>=gloryLevels[i]?'Unlocked':'Locked'}</small></div>`).join('')}</div><div class="card"><h2>How glory works</h2><p>Every 200 XP earns a level. Levels represent learning activity; arena results measure quiz performance. Badges are in-app achievements, not professional credentials.</p><button class="b" data-a="go:Arena">Enter quiz arena</button></div>`;
let localDiscussionOpen=false;
const localDiscussionView=()=>`<details id="local-discussion" class="card streamline-links" ${localDiscussionOpen?'open':''}><summary>Local discussion board</summary><p>Posts stay on this device.</p><div>${gloryData().posts.map(t=>`<div class="glory-post">${gloryBadge(t.rank)}<div><strong>${esc(t.name)}</strong><small> · Lv. ${t.level}</small><p>${esc(t.text)}</p></div></div>`).join('')||'<p>No messages yet. Start the discussion.</p>'}</div><form id="gloryPost"><label>Message<textarea name="message" required maxlength="500" rows="3"></textarea></label><button class="b">Post message</button></form></details>`;

const arenaRanks=['Recruit','Warrior','Knight','Guardian','Vanguard','Champion','Conqueror','Warlord','Immortal'];
const arenaThresholds=[0,500,1000,2000,3500,5000,7000,10000,15000];
const arenaColors=['#A77B59','#92A5BC','#D6A32D','#199B87','#438CE5','#9560D8','#D74D59','#D99B32','#9870ED'];
const arenaPoints=()=>Math.max(0,Number(gloryData().points)||0);
const arenaRankIndex=()=>arenaThresholds.reduce((a,v,i)=>arenaPoints()>=v?i:a,0);
const arenaIcons=["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzYzN0I5OCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjNjM3Qjk4IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNMzQgNTNMNTAgMzVMNjYgNTNMNTAgNDdaIE0zNCA2Nkw1MCA1NEw2NiA2Nkw1MCA2MFoiIGZpbGw9IiM2MzdCOTgiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjIyIiByPSIyIiBmaWxsPSIjNjM3Qjk4Ii8+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzI0ODU2QSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjMjQ4NTZBIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNjUgMzBMNTcgNTdMMzMgNzBMNDMgNDNaIiBmaWxsPSIjMjQ4NTZBIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzI0ODU2QSIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzY4NTBCNiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjNjg1MEI2IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNTUgMjZMMzMgNTRINDhMNDMgNzVMNjkgNDJINTNaIiBmaWxsPSIjNjg1MEI2Ii8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzY4NTBCNiIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzM5N0E5RCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjMzk3QTlEIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNTAgMjlMNjkgNDlMNTAgNzBMMzEgNDlaIiBmaWxsPSIjMzk3QTlEIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzM5N0E5RCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0FFNzkzOCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjQUU3OTM4IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNMzAgNjBMNTAgMzJMNzAgNjBMNTAgNTNaIiBmaWxsPSIjQUU3OTM4Ii8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iI0FFNzkzOCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzg3NTRBNiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjODc1NEE2IiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNMzQgNTNMNTAgMzVMNjYgNTNMNTAgNDdaIE0zNCA2Nkw1MCA1NEw2NiA2Nkw1MCA2MFoiIGZpbGw9IiM4NzU0QTYiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjIyIiByPSIyIiBmaWxsPSIjODc1NEE2Ii8+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E5NEQ2MiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjQTk0RDYyIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNjUgMzBMNTcgNTdMMzMgNzBMNDMgNDNaIiBmaWxsPSIjQTk0RDYyIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iI0E5NEQ2MiIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzlCNzYyQiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjOUI3NjJCIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNTUgMjZMMzMgNTRINDhMNDMgNzVMNjkgNDJINTNaIiBmaWxsPSIjOUI3NjJCIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzlCNzYyQiIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im0iIHgyPSIxIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y1ZjhmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzRGNjM5RSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik01MCA1TDg4IDI3VjcwTDUwIDk0TDEyIDcwVjI3WiIgZmlsbD0idXJsKCNtKSIgc3Ryb2tlPSIjNEY2MzlFIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxwYXRoIGQ9Ik01MCAxM0w4MCAzMVY2NUw1MCA4NEwyMCA2NVYzMVoiIGZpbGw9IiNmOGZhZmMiIHN0cm9rZT0id2hpdGUiLz48cGF0aCBkPSJNNTAgMjlMNjkgNDlMNTAgNzBMMzEgNDlaIiBmaWxsPSIjNEY2MzlFIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSIyMiIgcj0iMiIgZmlsbD0iIzRGNjM5RSIvPjwvc3ZnPg=="];
const rankCrest=i=>`<img class="glory-icon arena-crest" src="${arenaIcons[i]}" alt="${arenaRanks[i]} crest">`;
const rankSummary=()=>`<div class="card glory-hero">${rankCrest(arenaRankIndex())}<div><h2>${arenaRanks[arenaRankIndex()]}</h2><p>${arenaPoints()} Arena points · Solo training rank</p><small>${arenaRankIndex()===8?'Highest rank achieved':(arenaThresholds[arenaRankIndex()+1]-arenaPoints())+' points to '+arenaRanks[arenaRankIndex()+1]}</small></div></div>`;
const rankCollection=()=>`<h2>Arena ranks</h2><p>Earn 20 points per correct answer and 50 bonus points for a perfect run. Separate from learning XP.</p><div class="glory-grid">${arenaRanks.map((n,i)=>`<div class="card glory-tile ${arenaPoints()<arenaThresholds[i]?'glory-locked':''}">${rankCrest(i)}<h3>${n}</h3><p>${arenaThresholds[i]}+ points</p><small>${arenaPoints()>=arenaThresholds[i]?'Unlocked':'Locked'}</small></div>`).join('')}</div>`;

const arenaQuestions=[['Which command creates an empty Linux file?',['touch','pwd','cd'],'touch'],['Which command lists files?',['mkdir','ls','whoami'],'ls'],['Which protocol encrypts web traffic?',['HTTP','HTTPS','FTP'],'HTTPS'],['Which tool tracks source code changes?',['Git','DNS','RAM'],'Git'],['What does MFA add?',['Extra authentication factors','More storage','Faster CPU'],'Extra authentication factors']];
let arena=null,arenaTimer=null;
function arenaFinish(){if(!arena||arena.finished)return;arena.finished=true;clearInterval(arenaTimer);const d=gloryData();d.matches++;d.points=arenaPoints()+arena.score*20+(arena.score===arena.questions.length?50:0);d.best=Math.max(d.best,arena.score);if(arena.score===arena.questions.length){d.wins++;s.xp=(s.xp||0)+100}else s.xp=(s.xp||0)+arena.score*10;save();render()}
V.Arena=()=>`<div class="head"><div><small>QUIZ ARENA / SOLO TRAINING</small><h1>Rise to the challenge.</h1><p>Five questions · 15 seconds each · earn XP</p></div></div><div class="card glory-hero">${gloryBadge(gloryIndex())}<div><h2>${gloryNames[gloryIndex()]}</h2><p>Best score: ${gloryData().best}/5</p></div></div><div class="card">${!arena?'<h2>Technical showdown</h2><p>Practice your active career or general IT fundamentals.</p><button class="b" id="arenaStart">Start challenge</button>':arena.finished?`<h2>${arena.score===5?'Glorious victory!':'Training complete'}</h2><p>Score: ${arena.score}/5 · ${arena.score===5?100:arena.score*10} XP earned</p><button class="b" id="arenaStart">Play again</button> <button class="b g" data-a="go:Glory">View badges</button>`:`<div class="between"><strong>Question ${arena.i+1}/5</strong><strong id="arenaClock">${Math.max(0,Math.ceil((arena.deadline-Date.now())/1000))}s</strong></div><h2>${esc(arena.questions[arena.i][0])}</h2><div class="glory-answers">${arena.questions[arena.i][1].map((x,i)=>`<button class="b g" data-arena-answer="${i}">${esc(x)}</button>`).join('')}</div>`}</div>`;
function arenaNext(answer){if(!arena||arena.finished)return;const q=arena.questions[arena.i];if(Date.now()<arena.deadline&&q[1][answer]===q[2])arena.score++;arena.i++;if(arena.i>=arena.questions.length){arenaFinish();return}arena.deadline=Date.now()+15000;render()}
document.addEventListener('click',e=>{if(e.target.closest('#arenaStart')){clearInterval(arenaTimer);a101Start()}const a=e.target.closest('[data-arena-answer]');if(a)arenaNext(Number(a.dataset.arenaAnswer))});
document.addEventListener('submit',e=>{if(e.target.id!=='gloryPost')return;localDiscussionOpen=true;e.preventDefault();const t=new FormData(e.target).get('message').trim();if(!t)return;gloryData().posts.push({text:t,name:s.name||'Guest warrior',rank:gloryIndex(),level:gloryLevel()});save();render()});
const gloryToday=V.Today;V.Today=()=>gloryToday()+`<div class="card glory-hero">${gloryBadge(gloryIndex())}<div><h2>${gloryNames[gloryIndex()]} · Level ${gloryLevel()}</h2><p>${s.xp||0} XP · Train. Achieve. Conquer.</p><div class="glory-links"><button class="b" data-a="go:Arena">Arena</button><button class="b g" data-a="go:Glory">Badges</button><button class="b g" data-a="go:Community">Community</button></div></div></div>`;

const previousGlory=V.Glory;V.Glory=()=>rankSummary()+previousGlory()+rankCollection();
const previousArena=V.Arena;V.Arena=()=>arena&&!arena.finished?`<section class="premium-arena arena-active"><div class="arena-controls"><h2>Quiz Arena</h2><button class="b g" id="arenaRestart">↻ Restart</button><button class="b g" id="arenaExit">Exit</button></div><div class="card"><div class="between"><strong>Question ${arena.i+1}/${arena.questions.length}</strong><strong id="arenaClock">${Math.max(0,Math.ceil((arena.deadline-Date.now())/1000))}s</strong></div><div class="arena-progress">${arena.questions.map((_,i)=>`<i class="${i<arena.i?'done':i===arena.i?'current':''}"></i>`).join('')}</div><h2>${esc(arena.questions[arena.i][0])}</h2><div class="glory-answers">${arena.questions[arena.i][1].map((x,i)=>`<button class="b g" data-arena-answer="${i}">${esc(x)}</button>`).join('')}</div></div></section>`:`<section class="premium-arena">${rankSummary()}${previousArena()}</section>`;
let arenaConfirmationOpen=false;
function arenaConfirm(restart){return new Promise(resolve=>{
 const overlay=document.createElement('div');overlay.className='nowra-reset-overlay arena-confirm-overlay';
 overlay.innerHTML=`<section class="nowra-reset-dialog" role="alertdialog" aria-modal="true" aria-labelledby="arena-confirm-title" aria-describedby="arena-confirm-desc"><h2 id="arena-confirm-title">${restart?'Restart challenge?':'Exit challenge?'}</h2><p id="arena-confirm-desc">Your current answers will be lost. No points or XP will be awarded for this unfinished attempt.</p><div class="nowra-reset-actions"><button type="button" data-choice="cancel">Cancel</button><button type="button" data-choice="reset">${restart?'Restart':'Exit'}</button></div></section>`;
 const finish=value=>{document.removeEventListener('keydown',key,true);overlay.remove();resolve(value)};
 const key=e=>{if(e.key==='Escape'){e.preventDefault();finish(false)}else if(e.key==='Tab'){e.preventDefault();const b=overlay.querySelectorAll('button');(document.activeElement===b[0]?b[1]:b[0]).focus()}};
 overlay.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b)finish(b.dataset.choice==='reset');else if(e.target===overlay)finish(false)});
 document.body.append(overlay);document.addEventListener('keydown',key,true);overlay.querySelector('button').focus();
})}
document.addEventListener('click',async e=>{const control=e.target.closest('#arenaRestart,#arenaExit');if(!control||!arena||arena.finished)return;e.preventDefault();e.stopImmediatePropagation();if(arenaConfirmationOpen)return;arenaConfirmationOpen=true;const current=arena,remaining=Math.max(0,arena.deadline-Date.now());clearInterval(arenaTimer);const restart=control.id==='arenaRestart';const yes=await arenaConfirm(restart);arenaConfirmationOpen=false;if(arena!==current||arena.finished)return;if(yes){arena=null;render();if(restart)document.getElementById('arenaStart')?.click();return}arena.deadline=Date.now()+remaining;render();document.getElementById(control.id)?.focus();arenaTimer=setInterval(()=>{if(!arena||arena.finished)return;if(Date.now()>=arena.deadline)arenaNext(-1);else{const c=document.getElementById('arenaClock');if(c)c.textContent=Math.ceil((arena.deadline-Date.now())/1000)+'s'}},200)},true);
const previousToday=V.Today;V.Today=()=>previousToday()+rankSummary();

const nextData=()=>s.nextGen||(s.nextGen={projects:[],skills:[],focus:25});
const links=(items)=>`<div class="card"><div class="row" style="flex-wrap:wrap">${items.map(([n,p])=>`<button class="b g" data-a="go:${p}">${n}</button>`).join('')}</div></div>`;
const oldGoals=V.Goals,oldPractice=V.Practice,oldAcademic=V.Academic,oldOpenings=V.Openings;
V.Journey=oldGoals;
V.Training=()=>links([['Focus mode','Focus'],['Quiz Arena','Arena']])+oldPractice();
V.Discover=()=>links([['Application assistant','Application']])+oldOpenings();
V.Academic=()=>links([['Decision simulator','Decision']])+oldAcademic();
PG.splice(0,PG.length,['Today','home'],['Academic','book'],['Discover','compass'],['Journey','route'],['Calendar','cal'],['Training','pen'],['Community','user'],['More','more']);
const panel=(title,desc,body)=>`<div class="head"><div><h1>${title}</h1><p>${desc}</p></div></div><div class="card">${body}</div>`;
V.Decision=()=>panel('Decision simulator','Compare two options using your own estimates.',`<form id="nextDecision">${[1,2].map(i=>`<h3>Option ${i}</h3><input name="name${i}" required placeholder="Major, college or career"><label>Remaining months<input type="number" min="0" required name="months${i}"></label><label>Estimated total cost ($)<input type="number" min="0" required name="cost${i}"></label>`).join('')}<button class="b">Compare</button></form><div id="nextResult"></div>`);
V.Application=()=>panel('Application assistant','Local template builder — review before submitting.',`<form id="nextApplication"><input required name="role" placeholder="Opportunity or role"><textarea required name="experience" placeholder="Your relevant experience and skills"></textarea><button class="b">Create draft</button></form><pre id="nextResult" style="white-space:pre-wrap"></pre>`);
V.Adaptive=()=>panel('Adaptive planner','Move overdue unfinished study sessions to a chosen date.',`<form id="nextAdaptive"><input type="date" name="date" min="${ld(new Date())}" required value="${ld(new Date())}"><button class="b">Reschedule overdue sessions</button></form><p>Review the calendar after rescheduling. Sessions may overlap.</p>${links([['Calendar','Calendar']])}`);
V.Portfolio=()=>panel('Project portfolio','Save and manage your projects locally.',`<form id="nextProject"><input required name="title" placeholder="Project title"><textarea required name="detail" placeholder="Skills, outcomes and project link"></textarea><button class="b">Add project</button></form>${nextData().projects.map((x,i)=>`<div class="card"><h3>${esc(x.title)}</h3><p>${esc(x.detail)}</p><button class="b g" data-project-delete="${i}">Delete</button></div>`).join('')}`);
V.Partners=()=>panel('Study partner matching','Demo matching preferences; no real users are connected.',`<form id="nextPartner"><input required name="interest" placeholder="Major or skill"><select name="time"><option>Weekdays</option><option>Weekends</option></select><button class="b">Save matching preferences</button></form><p>${esc(nextData().partner||'No preferences saved')}</p>`);
document.addEventListener('submit',e=>{let id=e.target.id;if(!id.startsWith('next'))return;e.preventDefault();let f=new FormData(e.target),r=document.getElementById('nextResult');if(id==='nextDecision'){r.textContent=`${f.get('name1')}: ${f.get('months1')} months, $${f.get('cost1')}. ${f.get('name2')}: ${f.get('months2')} months, $${f.get('cost2')}. Difference (option 2 minus option 1): ${Number(f.get('months2'))-Number(f.get('months1'))} months, $${Number(f.get('cost2'))-Number(f.get('cost1'))}. Verify estimates with official sources.`}if(id==='nextApplication')r.textContent=`Dear Selection Committee,\nI am interested in ${f.get('role')}. My relevant experience includes ${f.get('experience')}. I welcome the opportunity to discuss how my skills align with your requirements. Thank you for your consideration.`;if(id==='nextAdaptive'){let count=0;for(const x of s.events){if(x.source==='planner'&&!x.done&&!x.completed&&x.date<ld(new Date())){x.date=f.get('date');count++}}save();toast(count+' sessions rescheduled');render()}if(id==='nextProject'){nextData().projects.push({title:f.get('title'),detail:f.get('detail')});save();render()}if(id==='nextPartner'){nextData().partner=f.get('interest')+' · '+f.get('time');save();render()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-project-delete]');if(b){nextData().projects.splice(Number(b.dataset.projectDelete),1);save();render()}});

const mix=(h,p)=>{const n=parseInt(h.slice(1),16),t=p<0?0:255,q=Math.abs(p);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(t-v)*q).toString(16).padStart(2,'0')).join('')};
const star=(x,y,r)=>Array.from({length:10},(_,k)=>{const a=Math.PI/5*k-Math.PI/2,d=k%2?r*.45:r;return (x+Math.cos(a)*d).toFixed(1)+','+(y+Math.sin(a)*d).toFixed(1)}).join(' ');
const crestUri=(i,c)=>{const sh='M60 8L104 24V62C104 88 84 106 60 114C36 106 16 88 16 62V24Z',k=i%3+1,m=Math.floor(i/3);let g='';for(let j=0;j<k;j++){const y=68+(k-1)*5.5+6-j*11;g+=`<path d="M44 ${y}L60 ${y-12}L76 ${y}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`}for(let j=0;j<m;j++)g+=`<polygon points="${star(60+(j-(m-1)/2)*18,38,7)}" fill="#ffd23f"/>`;
return 'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="${sh}" fill="${mix(c,.45)}"/><path d="${sh}" transform="translate(60 60) scale(.9) translate(-60 -60)" fill="${c}"/><path d="${sh}" transform="translate(60 60) scale(.7) translate(-60 -60)" fill="${mix(c,-.3)}"/>${g}</svg>`)};
const GC=['#2fa3a0','#3aa655','#3b7bf0','#7a55e6','#d6409f','#f08a24','#e8a915'],AC=['#7b8499','#c7793a','#4f86c6','#1f9d6e','#1aa6b7','#6a4be0','#d6455d','#f2701d','#e8a915'];
gloryIcons.splice(0,gloryIcons.length,...GC.map((c,i)=>crestUri(i,c)));arenaIcons.splice(0,arenaIcons.length,...AC.map((c,i)=>crestUri(i,c)));arenaColors.splice(0,arenaColors.length,...AC);
const issuerResources = {
  "mdn": [
    "MDN",
    "Learn web development",
    "Learning",
    "Semantic HTML, CSS, JavaScript and accessibility",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  ],
  "python": [
    "Python Software Foundation",
    "Python tutorial",
    "Learning",
    "Functions, modules, data structures and exceptions",
    "https://docs.python.org/3/tutorial/"
  ],
  "git": [
    "Git project",
    "Pro Git",
    "Learning",
    "Version control, branching and collaboration",
    "https://git-scm.com/book/en/v2"
  ],
  "react": [
    "React",
    "React Learn",
    "Learning",
    "Components, state and interactive interfaces",
    "https://react.dev/learn"
  ],
  "w3c": [
    "W3C",
    "Introduction to Web Accessibility",
    "Learning",
    "Inclusive design and accessible web content",
    "https://www.w3.org/WAI/fundamentals/accessibility-intro/"
  ],
  "android": [
    "Google Android Developers",
    "Android Basics with Compose",
    "Learning",
    "Kotlin, native UI, application architecture and testing",
    "https://developer.android.com/courses/android-basics-compose/course"
  ],
  "swift": [
    "Apple Developer",
    "Develop in Swift Tutorials",
    "Learning",
    "SwiftUI, navigation, data and accessible iOS apps",
    "https://developer.apple.com/swift/resources/"
  ],
  "figma": [
    "Figma",
    "Figma learning resources",
    "Learning",
    "Interface design, collaboration and prototyping",
    "https://help.figma.com/hc/en-us"
  ],
  "design": [
    "Google",
    "Google UX Design Certificate",
    "Course certificate",
    "Research, wireframes, prototypes and usability studies",
    "https://grow.google/certificates/ux-design/"
  ],
  "research": [
    "UK Government Digital Service",
    "User research service manual",
    "Learning",
    "Planning research, choosing methods and sharing findings",
    "https://www.gov.uk/service-manual/user-research"
  ],
  "product": [
    "UK Government Digital Service",
    "Agile delivery service manual",
    "Learning",
    "Discovery, delivery, measurement and iteration",
    "https://www.gov.uk/service-manual/agile-delivery"
  ],
  "aplus": [
    "CompTIA",
    "A+",
    "Certification",
    "Operating systems, devices and support fundamentals",
    "https://www.comptia.org/en-us/certifications/a/"
  ],
  "linux": [
    "CompTIA",
    "Linux+",
    "Certification",
    "Linux systems, scripting, troubleshooting and security",
    "https://www.comptia.org/en-us/certifications/linux/"
  ],
  "server": [
    "CompTIA",
    "Server+",
    "Certification",
    "Server administration, storage and disaster recovery",
    "https://www.comptia.org/en-us/certifications/server/"
  ],
  "network": [
    "CompTIA",
    "Network+",
    "Certification",
    "Connectivity, network operations and troubleshooting",
    "https://www.comptia.org/en-us/certifications/network/"
  ],
  "security": [
    "CompTIA",
    "Security+",
    "Certification",
    "Security principles, architecture and defensive operations",
    "https://www.comptia.org/en-us/certifications/security/"
  ],
  "cysa": [
    "CompTIA",
    "CySA+",
    "Certification",
    "Detection, incident response and reporting",
    "https://www.comptia.org/en-us/certifications/cybersecurity-analyst/"
  ],
  "pentest": [
    "CompTIA",
    "PenTest+",
    "Certification",
    "Authorized assessment scope and communication of findings",
    "https://www.comptia.org/en-us/certifications/pentest/"
  ],
  "rhcsa": [
    "Red Hat",
    "Red Hat Certified System Administrator (RHCSA)",
    "Certification",
    "Hands-on Linux administration and service operation",
    "https://www.redhat.com/en/services/certification/rhcsa"
  ],
  "ccna": [
    "Cisco",
    "Cisco Certified Network Associate (CCNA)",
    "Certification",
    "Networking, IP connectivity and automation fundamentals",
    "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html"
  ],
  "cloud": [
    "Amazon Web Services",
    "AWS Certified Cloud Practitioner",
    "Certification",
    "Cloud concepts, shared responsibility and billing",
    "https://aws.amazon.com/certification/certified-cloud-practitioner/"
  ],
  "awsdev": [
    "Amazon Web Services",
    "AWS Certified Developer – Associate",
    "Certification",
    "Development, deployment and troubleshooting on AWS",
    "https://aws.amazon.com/certification/certified-developer-associate/"
  ],
  "awsarch": [
    "Amazon Web Services",
    "AWS Certified Solutions Architect – Associate",
    "Certification",
    "Resilient, secure and cost-aware cloud architecture",
    "https://aws.amazon.com/certification/certified-solutions-architect-associate/"
  ],
  "awspro": [
    "Amazon Web Services",
    "AWS Certified Solutions Architect – Professional",
    "Certification",
    "Complex AWS architecture and migrations",
    "https://aws.amazon.com/certification/certified-solutions-architect-professional/"
  ],
  "awssec": [
    "Amazon Web Services",
    "AWS Certified Security – Specialty",
    "Certification",
    "AWS identity, logging, monitoring and data protection",
    "https://aws.amazon.com/certification/certified-security-specialty/"
  ],
  "awsai": [
    "Amazon Web Services",
    "AWS Certified AI Practitioner",
    "Certification",
    "AI concepts, generative AI use cases and responsible AI",
    "https://aws.amazon.com/certification/certified-ai-practitioner/"
  ],
  "azure": [
    "Microsoft",
    "Azure Administrator Associate (AZ-104)",
    "Certification",
    "Azure identity, networking, compute, storage and governance",
    "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/"
  ],
  "terraform": [
    "HashiCorp",
    "Terraform Associate",
    "Certification",
    "Infrastructure as code, configuration, workflows and state",
    "https://developer.hashicorp.com/certifications/terraform-associate"
  ],
  "cka": [
    "Linux Foundation / CNCF",
    "Certified Kubernetes Administrator (CKA)",
    "Certification",
    "Cluster operations, scheduling and troubleshooting",
    "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/"
  ],
  "sre": [
    "Google",
    "The Site Reliability Workbook",
    "Learning",
    "Service objectives, monitoring and incident response",
    "https://sre.google/workbook/table-of-contents/"
  ],
  "well": [
    "Amazon Web Services",
    "AWS Well-Architected Framework",
    "Learning",
    "Evaluate architecture across operational, security and reliability pillars",
    "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
  ],
  "nist": [
    "NIST",
    "Cybersecurity Framework 2.0",
    "Learning",
    "Governance, identification, protection, detection, response and recovery",
    "https://www.nist.gov/cyberframework"
  ],
  "scope": [
    "NIST",
    "NICE Framework work roles",
    "Learning",
    "Security control assessment and systems authorization responsibilities",
    "https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-work-role-videos"
  ],
  "soc": [
    "Microsoft",
    "Security Operations Analyst Associate (SC-200)",
    "Certification",
    "Monitoring, detection, triage and incident response",
    "https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/"
  ],
  "postgres": [
    "PostgreSQL Global Development Group",
    "PostgreSQL administration documentation",
    "Learning",
    "Configuration, roles, maintenance and backups",
    "https://www.postgresql.org/docs/current/admin.html"
  ],
  "dba": [
    "Microsoft",
    "Azure Database Administrator Associate (DP-300)",
    "Certification",
    "Managing, monitoring and recovering Azure SQL workloads",
    "https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/"
  ],
  "analytics": [
    "Google",
    "Google Data Analytics Certificate",
    "Course certificate",
    "Data preparation, analysis and communication",
    "https://grow.google/certificates/data-analytics/"
  ],
  "advanceddata": [
    "Google",
    "Google Advanced Data Analytics Certificate",
    "Course certificate",
    "Statistics, regression, Python and machine learning",
    "https://grow.google/certificates/advanced-data-analytics/"
  ],
  "pbi": [
    "Microsoft",
    "Power BI Data Analyst Associate (PL-300)",
    "Certification",
    "Data preparation, modeling, visualization and analysis in Power BI",
    "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/"
  ],
  "airflow": [
    "Apache Software Foundation",
    "Apache Airflow documentation",
    "Learning",
    "Workflow authoring, scheduling and observability",
    "https://airflow.apache.org/docs/"
  ],
  "gcpdata": [
    "Google Cloud",
    "Professional Data Engineer",
    "Certification",
    "Designing and operating data processing systems",
    "https://cloud.google.com/learn/certification/data-engineer"
  ],
  "gcpml": [
    "Google Cloud",
    "Professional Machine Learning Engineer",
    "Certification",
    "Production ML systems, pipelines and monitoring",
    "https://cloud.google.com/learn/certification/machine-learning-engineer"
  ],
  "sklearn": [
    "scikit-learn",
    "scikit-learn user guide",
    "Learning",
    "Model selection, preprocessing, evaluation and inspection",
    "https://scikit-learn.org/stable/user_guide.html"
  ],
  "ai103": [
    "Microsoft",
    "Azure AI Apps and Agents Developer Associate (AI-103)",
    "Certification",
    "Preparing and implementing AI apps and agents on Azure",
    "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/"
  ],
  "prompts": [
    "OpenAI",
    "Prompt engineering guide",
    "Learning",
    "Instructions, examples and context management",
    "https://platform.openai.com/docs/guides/prompt-engineering"
  ],
  "evals": [
    "OpenAI",
    "Working with evaluations",
    "Learning",
    "Defining evaluation criteria and measuring model behavior",
    "https://platform.openai.com/docs/guides/evals"
  ],
  "agents": [
    "OpenAI",
    "Function calling guide",
    "Learning",
    "Tool schemas, validated arguments and tool output handling",
    "https://platform.openai.com/docs/guides/function-calling"
  ],
  "ctfl": [
    "ISTQB",
    "Certified Tester Foundation Level (CTFL)",
    "Certification",
    "Test design, defect management and testing fundamentals",
    "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/"
  ],
  "ctae": [
    "ISTQB",
    "Advanced Level Test Automation Engineering (CTAL-TAE)",
    "Certification",
    "Test automation architecture and implementation. ISTQB requires CTFL before this exam.",
    "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTAL-TAE_Syllabus_v2.0.pdf"
  ],
  "playwright": [
    "Microsoft Playwright",
    "Playwright documentation",
    "Learning",
    "Reliable browser tests, locators and test reports",
    "https://playwright.dev/docs/intro"
  ],
  "w3front": [
    "W3C / edX",
    "Front-End Web Developer Professional Certificate",
    "Course certificate",
    "Five courses on HTML, CSS, JavaScript and web standards",
    "https://www.w3.org/developers/"
  ],
  "was": [
    "IAAP",
    "Web Accessibility Specialist (WAS)",
    "Certification",
    "Accessible code, testing and audits. IAAP lists a three-year experience requirement.",
    "https://www.accessibilityassociation.org/was-exam"
  ],
  "swiftcert": [
    "Apple / Certiport",
    "App Development with Swift Associate",
    "Certification",
    "Swift fundamentals, app design and SwiftUI",
    "https://certiport.pearsonvue.com/Educator-resources/Exam-details/Objective-domains/App-Development-with-Swift-Objective-Domain-Crossw.pdf"
  ]
};
const certRoutes = {
  "Software Engineer": [
    "python",
    "git",
    "awsdev"
  ],
  "Full-Stack Developer": [
    "mdn",
    "react",
    "awsdev"
  ],
  "Frontend Developer": [
    "mdn",
    "w3front",
    "react",
    "was"
  ],
  "Backend Developer": [
    "python",
    "postgres",
    "awsdev"
  ],
  "Mobile App Developer": [
    "android",
    "swift",
    "swiftcert"
  ],
  "UI/UX Designer": [
    "research",
    "design",
    "figma",
    "w3c"
  ],
  "Product Designer": [
    "product",
    "research",
    "design"
  ],
  "System Engineer": [
    "aplus",
    "linux",
    "server"
  ],
  "Linux Administrator": [
    "linux",
    "rhcsa",
    "terraform"
  ],
  "Network Engineer": [
    "network",
    "ccna",
    "security"
  ],
  "Cloud Engineer": [
    "cloud",
    "azure",
    "terraform"
  ],
  "DevOps Engineer": [
    "linux",
    "terraform",
    "cka"
  ],
  "Site Reliability Engineer (SRE)": [
    "sre",
    "cka",
    "well"
  ],
  "Solutions Architect": [
    "well",
    "awsarch",
    "awspro"
  ],
  "Cybersecurity Engineer": [
    "nist",
    "security",
    "cysa"
  ],
  "SOC Analyst": [
    "security",
    "soc",
    "cysa"
  ],
  "Penetration Tester": [
    "scope",
    "security",
    "pentest"
  ],
  "Cloud Security Engineer": [
    "nist",
    "awsarch",
    "awssec"
  ],
  "Database Administrator": [
    "postgres",
    "dba"
  ],
  "Data Analyst": [
    "analytics",
    "pbi"
  ],
  "Data Engineer": [
    "airflow",
    "postgres",
    "gcpdata"
  ],
  "Data Scientist": [
    "analytics",
    "advanceddata",
    "sklearn"
  ],
  "AI Engineer": [
    "awsai",
    "evals",
    "ai103"
  ],
  "Machine Learning Engineer": [
    "sklearn",
    "gcpml"
  ],
  "AI Prompt Engineer": [
    "prompts",
    "evals",
    "awsai"
  ],
  "AI Agent Developer": [
    "agents",
    "evals",
    "ai103"
  ],
  "QA Engineer": [
    "ctfl",
    "w3c"
  ],
  "Automation Test Engineer": [
    "ctfl",
    "playwright",
    "ctae"
  ]
};
const careerGroups = [...new Set(Object.values(careerCatalog).map(entry=>entry.group))];
const careerNames = () => [...new Set([...Object.keys(careerCatalog), ...Object.keys(s.custom), s.goal])];
const roadmapFor = name => Object.hasOwn(TR,name) ? TR[name] : Object.hasOwn(s.custom,name) ? s.custom[name] : [];
const categoryFor = name => Object.hasOwn(careerCatalog,name) ? careerCatalog[name].group : 'Custom goals';
const officialLink = (label,url) => `<a class="b g" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
let careerPreview = '', careerSearch = '', careerCategory = '';
let credentialRole = '', legacyCertOpen = false;
function careerCards() {
  const terms=careerSearch.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = careerNames().filter(name => {
    const category = categoryFor(name);
    const entry = Object.hasOwn(careerCatalog,name) ? careerCatalog[name] : null;
    return (!careerCategory || category===careerCategory) &&
      terms.every(term=>[
        name,category,entry?.tools,entry?.languages,
        ...(Object.hasOwn(certRoutes,name)?certRoutes[name].flatMap(id=>[...issuerResources[id].slice(0,2),linuxExamDetails[id]?.code]):[]),
        name===linuxRole?'linux admin sysadmin linux administrator rhel ubuntu':''
      ].some(value=>String(value||'').toLowerCase().includes(term)));
  });
  return `<p class="browse-count" role="status">${matches.length} ${matches.length===1?'career':'careers'}</p>
  <div class="future-career-grid">${matches.map(name=>{
    const phases = roadmapFor(name);
    const done = phases.filter((_,i)=>s.completed[name+'|'+i]).length;
    return `<button type="button" class="future-career-card" data-a="careerpreview:${esc(name)}" aria-controls="career-preview" aria-pressed="${name===careerPreview}">
      <span class="future-career-kicker">${esc(categoryFor(name))}${name===s.goal?' · Active goal':''}</span>
      <strong>${esc(name)}</strong>
      <small>${name===linuxRole?'Compare Linux certifications and practice platforms':done+' of '+phases.length+' milestones'} ${I('right',16)}</small>
    </button>`;
  }).join('')}</div>${matches.length?'':'<p>Try a different career name, skill or category.</p>'}`;
}
function careerPreviewView() {
  if (!careerPreview) return '<div class="card"><h2>Roadmap preview</h2><p>Choose a career to see its milestones and certification route.</p></div>';
  const name = careerPreview;
  const entry = Object.hasOwn(careerCatalog,name) ? careerCatalog[name] : null;
  const phases = roadmapFor(name);
  return `<article class="card preview-card"><div class="future-career-kicker">${esc(categoryFor(name))}</div>
    <h2 id="preview-title" tabindex="-1">${esc(name)}</h2>
    <div class="row future-actions">
      <button class="b" data-a="choosecareer:${esc(name)}">${name===s.goal?'Open my roadmap':'Set as my goal'}</button>
      <button class="b g" data-a="certpreview:${esc(name)}">${'Certification roadmap'}</button><button class="b g" data-a="careersearch">Back to results</button>
    </div>
    
    ${entry?`<p><b>Languages</b> · ${esc(entry.languages)}</p><p><b>Tools</b> · ${esc(entry.tools)}</p>`:''}
    <ol class="preview-milestones">${phases.map(([title,skills,url,project])=>`<li><details>
      <summary>${esc(title)}</summary><p>${esc(skills)}</p><p><b>Project</b> · ${esc(project)}</p>
      ${/^https?:\/\//i.test(url)?officialLink('Study resource',url):''}</details></li>`).join('')}</ol>
  </article>`;
}
V.Careers=()=>`<div class="head"><div><h1>Explore career roadmaps</h1><p>Find a role and preview its milestones before making it your goal.</p></div>
  <button class="b g" data-a="go:Roadmap">My roadmap</button></div>
  <div class="future-split"><section class="card"><div class="future-filters">
    <label>Search careers<input id="career-search" type="search" value="${esc(careerSearch)}" placeholder="Search careers, skills or exams..." aria-label="Search careers"></label>
    <label>Career field<select id="career-category"><option value="">All fields</option>${[...careerGroups,...(careerNames().some(n=>categoryFor(n)==='Custom goals')?['Custom goals']:[])].map(group=>`<option ${careerCategory===group?'selected':''}>${esc(group)}</option>`).join('')}</select></label>
  </div><div id="career-results">${careerCards()}</div></section>
  <section id="career-preview" aria-label="Roadmap preview">${careerPreviewView()}</section></div>
  <details class="card future-custom"><summary>Create a custom goal</summary>
    <form id="careerform" class="row"><label class="g">Goal name<input name="c" required maxlength="60"></label><button class="b">Create goal</button></form>
  </details>`;

const originalCertMap = V.Certs;
const linuxExamDetails = {"lfcs": {"level": "System administration", "type": "Hands-on", "code": "LFCS", "exam": "One 2-hour, online proctored terminal exam.", "prep": ["LFS207 training", "https://training.linuxfoundation.org/training/linux-system-administration-essentials-lfs207/"]}, "linux": {"level": "System administration", "type": "Mixed format", "code": "XK0-006", "exam": "One exam with multiple-choice and performance-based questions. See Pearson VUE for delivery options.", "prep": ["CompTIA exam delivery", "https://www.pearsonvue.com/us/en/comptia.html"]}, "lpic1": {"level": "System administration", "type": "Question-based", "code": "101-500 and 102-500", "exam": "Two 90-minute exams. Both are required. Pearson VUE test center or OnVUE where available.", "prep": ["LPI exam objectives", "https://www.lpi.org/our-certifications/exam-101-102-objectives/"]}, "rhcsa": {"level": "System administration", "type": "Hands-on", "code": "EX200", "exam": "Performance-based RHEL exam. See Red Hat for scheduling and the exam environment.", "prep": ["Red Hat System Administration I", "https://www.redhat.com/en/services/training/rh124-red-hat-system-administration-i"]}, "lfca": {"level": "Foundation", "type": "Question-based", "code": "LFCA", "exam": "One 90-minute online multiple-choice exam.", "prep": ["Linux Foundation training paths", "https://training.linuxfoundation.org/training/plan-your-training/"]}, "lpiess": {"level": "Foundation", "type": "Question-based", "code": "010-200", "exam": "One 60-minute exam. No prerequisites. See LPI for local language and delivery options.", "prep": ["LPI learning materials", "https://learning.lpi.org/en/learning-materials/"]}, "suse": {"level": "System administration", "type": "Question-based", "code": "sca_sles15_2025", "exam": "One question-based exam, 70 questions in 90 minutes.", "prep": ["SUSE training catalog", "https://www.suse.com/training/"]}, "lpic2": {"level": "Advanced", "type": "Question-based", "code": "201-450 and 202-450", "exam": "Two 90-minute exams. An active LPIC-1 is required to receive the credential.", "prep": ["Exam objectives", "https://www.lpi.org/our-certifications/exam-201-202-objectives/"]}, "ansible294": {"level": "Advanced", "type": "Hands-on", "code": "EX294", "exam": "Performance-based automation exam. See Red Hat for current credential requirements.", "prep": ["Red Hat training and certification FAQ", "https://www.redhat.com/en/services/training-and-certification/faq"]}, "oraclelinux": {"level": "Advanced", "type": "Issuer details", "code": "1Z0-106", "exam": "See Oracle MyLearn for current format and scheduling.", "prep": ["Oracle Linux documentation", "https://docs.oracle.com/en/operating-systems/oracle-linux/"]}, "lfs101": {"level": "Foundation", "type": "Practice", "code": "LFS101", "exam": "Online course with hands-on labs and assignments.", "prep": null}, "lfs207": {"level": "System administration", "type": "Practice", "code": "LFS207", "exam": "Self-paced course. See the provider for access and pricing.", "prep": null}, "ubuntuvm": {"level": "System administration", "type": "Practice", "code": "", "exam": "Local virtual machines on macOS, Windows or Linux.", "prep": ["Ubuntu Server tutorials", "https://ubuntu.com/server/docs/tutorial/"]}, "rhellab": {"level": "System administration", "type": "Practice", "code": "", "exam": "See Red Hat for individual developer subscription terms.", "prep": null}, "lpilearn": {"level": "Foundation", "type": "Practice", "code": "", "exam": "Self-study material aligned to exam objectives.", "prep": null}};
Object.assign(issuerResources, {"lfcs": ["Linux Foundation", "Linux Foundation Certified System Administrator (LFCS)", "Certification", "Cross-distribution administration, storage, networking and services.", "https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/"], "linux": ["CompTIA", "Linux+", "Certification", "Broad coverage of Linux management, troubleshooting and automation.", "https://lecbyo.files.cmp.optimizely.com/download/4ae79a48529711f08baa4a1390fb0d85"], "lpic1": ["Linux Professional Institute", "LPIC-1", "Certification", "Distribution-neutral command line, filesystems, packages, administration and networking.", "https://www.lpi.org/our-certifications/lpic-1-overview/"], "rhcsa": ["Red Hat", "Red Hat Certified System Administrator (RHCSA)", "Certification", "A hands-on option for RHEL environments, including services, storage and permissions.", "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam"], "lfca": ["Linux Foundation", "Linux Foundation Certified IT Associate (LFCA)", "Certification", "An entry-level option covering broader IT, Linux and cloud concepts.", "https://training.linuxfoundation.org/certification/certified-it-associate/"], "lpiess": ["Linux Professional Institute", "Linux Essentials", "Exam certificate", "A beginner option for the command line, open source and OS basics.", "https://www.lpi.org/our-certifications/linux-essentials-overview/"], "suse": ["SUSE", "SUSE Certified Administrator in SUSE Linux Enterprise Server 15", "Certification", "Distribution-specific administration for SLES workplaces.", "https://www.suse.com/training/exam/sca-sles-15/"], "lpic2": ["Linux Professional Institute", "LPIC-2", "Certification", "Advanced distribution-neutral administration of Linux systems and network services.", "https://www.lpi.org/our-certifications/lpic-2-overview/"], "ansible294": ["Red Hat", "Red Hat Certified Advanced System Administrator in Ansible", "Certification", "Advanced Red Hat route for scaling administration with Ansible.", "https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux"], "oraclelinux": ["Oracle", "Oracle Linux 8 Advanced System Administration", "Certification", "Distribution-specific option for Oracle Linux environments.", "https://mylearn.oracle.com/ou/exam/oracle-linux-8-advanced-system-administration-1z0-106/105037/110650/170360"], "lfs101": ["Linux Foundation", "Introduction to Linux (LFS101)", "Learning", "Free introductory course with self-paced exercises across Linux distributions.", "https://training.linuxfoundation.org/courses/introduction-to-linux/"], "lfs207": ["Linux Foundation", "Linux System Administration Essentials (LFS207)", "Learning", "Structured system administration practice for the LFCS route.", "https://training.linuxfoundation.org/training/linux-system-administration-essentials-lfs207/"], "ubuntuvm": ["Canonical", "Ubuntu Server in Multipass", "Learning", "Create disposable Ubuntu virtual machines for services, packages, logs and permissions.", "https://canonical.com/multipass/docs/latest/tutorial/getting-started/"], "rhellab": ["Red Hat", "Red Hat Enterprise Linux for developers", "Learning", "Practice RHEL administration on your own virtual machine.", "https://developers.redhat.com/products/rhel/overview"], "lpilearn": ["Linux Professional Institute", "LPI Learning Materials", "Learning", "Follow issuer-authored lessons for Linux Essentials and LPIC-1.", "https://learning.lpi.org/en/"]});
const linuxRole='Linux Administrator';
const linuxProviderSummary='Linux Foundation, LPI, CompTIA, Red Hat, SUSE and Oracle';
let linuxOptionType='', linuxProvider='';
const linuxTypes=[
  ['','All options'],['Hands-on','Hands-on exams'],['Question-based','Question-based exams'],
  ['Mixed format','Mixed-format exams'],['Issuer details','Other exams'],['Practice','Study and practice']
];
function linuxOptionCards(){
  const ids=certRoutes[linuxRole].filter(id=>
    (!linuxOptionType||linuxExamDetails[id].type===linuxOptionType)&&
    (!linuxProvider||issuerResources[id][0]===linuxProvider));
  return `<p class="browse-count" role="status">${ids.length} ${ids.length===1?'option':'options'}</p>
    ${ids.length?credentialCards(ids):'<p>No options match both filters. Choose another provider or format.</p>'}`;
}
function linuxCredentialMap(){
  const providers=[...new Set(certRoutes[linuxRole].map(id=>issuerResources[id][0]))].sort();
  return `<section class="card linux-options"><div><h2>Compare Linux exams and training</h2>
    <p>Choose the exam that matches the systems you want to administer. These options are alternatives, with prerequisites listed where they apply.</p></div>
    <div class="future-filters">
      <label>Provider<select id="linux-provider"><option value="">All providers</option>
      ${providers.map(provider=>`<option value="${esc(provider)}" ${provider===linuxProvider?'selected':''}>${esc(provider)}</option>`).join('')}</select></label>
      <label>Format<select id="linux-format">${linuxTypes.map(([value,label])=>`<option value="${esc(value)}" ${value===linuxOptionType?'selected':''}>${esc(label)}</option>`).join('')}</select></label>
    </div></section><div id="linux-option-results">${linuxOptionCards()}</div>`;
}

certRoutes[linuxRole]=Object.keys(linuxExamDetails);

function credentialMap(role) {
  
  return credentialCards(Object.hasOwn(certRoutes,role)?certRoutes[role]:[]);
}
const extraCredentials = {
 az900:['Microsoft','Azure Fundamentals (AZ-900)','Certification','Cloud concepts, Azure services and governance','https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/'],
 az400:['Microsoft','DevOps Engineer Expert (AZ-400)','Certification','CI/CD, source control, security and monitoring','https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/'],
 awsops:['Amazon Web Services','AWS Certified DevOps Engineer – Professional','Certification','Delivery automation, resilience and operations','https://aws.amazon.com/certification/certified-devops-engineer-professional/'],
 ckad:['Linux Foundation / CNCF','Certified Kubernetes Application Developer (CKAD)','Certification','Deploy, configure and troubleshoot Kubernetes applications','https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/'],
 cks:['Linux Foundation / CNCF','Certified Kubernetes Security Specialist (CKS)','Certification','Cluster hardening, workload security and supply chain security','https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/'],
 cc:['ISC2','Certified in Cybersecurity (CC)','Certification','Security principles, access controls and incident response','https://www.isc2.org/certifications/cc'],
 cissp:['ISC2','CISSP','Certification','Security architecture, risk management and operations','https://www.isc2.org/certifications/cissp'],
 sc900:['Microsoft','Security, Compliance, and Identity Fundamentals (SC-900)','Certification','Identity, compliance and security concepts','https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/'],
 ccnp:['Cisco','CCNP Enterprise','Certification','Enterprise routing, infrastructure and assurance','https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccnp-enterprise/index.html'],
 rhce:['Red Hat','Red Hat Certified Engineer (RHCE)','Certification','Linux automation and Ansible','https://www.redhat.com/en/services/certification/rhce'],
 gcpcloud:['Google Cloud','Associate Cloud Engineer','Certification','Deploy, manage and monitor cloud solutions','https://cloud.google.com/learn/certification/cloud-engineer'],
 dp900:['Microsoft','Azure Data Fundamentals (DP-900)','Certification','Relational, nonrelational and analytics workloads','https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/']
};
Object.assign(issuerResources,extraCredentials);
const routeAdditions={'DevOps Engineer':['cloud','awsops','az400','ckad'],'Cloud Engineer':['az900','awsarch','gcpcloud'],'System Engineer':['rhcsa','azure','rhce'],'Network Engineer':['ccnp'],'Cybersecurity Engineer':['cc','sc900','cissp'],'SOC Analyst':['cc','sc900'],'Cloud Security Engineer':['cks','cissp'],'Site Reliability Engineer (SRE)':['terraform','awsops'],'Solutions Architect':['azure','gcpcloud'],'Data Analyst':['dp900'],'Data Engineer':['dp900'],'Backend Developer':['ckad'],'Software Engineer':['ckad']};
Object.entries(routeAdditions).forEach(([role,ids])=>{if(certRoutes[role])certRoutes[role]=[...new Set([...certRoutes[role],...ids])]});
Object.assign(issuerResources,{
 kcna:['Linux Foundation / CNCF','Kubernetes and Cloud Native Associate (KCNA)','Certification','Cloud native architecture, Kubernetes fundamentals and observability','https://training.linuxfoundation.org/certification/kubernetes-cloud-native-associate/'],
 kcsa:['Linux Foundation / CNCF','Kubernetes and Cloud Native Security Associate (KCSA)','Certification','Cloud native security fundamentals and Kubernetes security','https://training.linuxfoundation.org/certification/kubernetes-and-cloud-native-security-associate-kcsa/'],
 lfca:['Linux Foundation','Linux Foundation Certified IT Associate (LFCA)','Certification','Linux, system administration, cloud and DevOps fundamentals','https://training.linuxfoundation.org/certification/linux-foundation-certified-it-associate/']
});
Object.entries({'System Engineer':['lfcs','lfca','lfs207'],'DevOps Engineer':['lfcs','kcna','ckad','cka'],'Cloud Engineer':['lfcs','kcna'],'Site Reliability Engineer (SRE)':['lfcs','kcna','cka'],'Cloud Security Engineer':['lfcs','kcsa','cks'],'Cybersecurity Engineer':['lfcs','kcsa']}).forEach(([role,ids])=>{certRoutes[role]=[...new Set([...ids,...certRoutes[role]])]});
Object.assign(linuxExamDetails,{lfca:{level:'Foundation',type:'Question-based',code:'LFCA',exam:'Foundational IT knowledge; check issuer for current exam format.',prep:null}});
Object.assign(certRoutes, {
 'Linux Administrator':['lfcs','rhce'],
 'System Engineer':['network','lfcs','azure'],
 'DevOps Engineer':['lfcs','awsarch','terraform','cka'],
 'Cloud Engineer':['cloud','awsarch','terraform'],
 'Site Reliability Engineer (SRE)':['lfcs','awsarch','terraform','cka'],
 'Network Engineer':['ccna','ccnp'],
 'Cybersecurity Engineer':['security','cysa','cissp'],
 'SOC Analyst':['security','cysa'],
 'Cloud Security Engineer':['security','awsarch','awssec'],
 'Solutions Architect':['awsarch','awspro'],
 'Software Engineer':['python','git','awsdev'],
 'Backend Developer':['python','postgres','awsdev']
});
// RHCE requires RHCSA for Red Hat certification; keep the Red Hat track separate.
certRoutes[linuxRole]=['lfcs'];

const certMeta={lfcs:['Intermediate','Hands-on terminal','Practice users, permissions, services, storage, networking and troubleshooting in a Linux VM'],lfca:['Foundation','Knowledge exam','Practice Linux commands and basic cloud concepts'],kcna:['Foundation','Knowledge exam','Explore pods, services and cloud native architecture'],kcsa:['Foundation','Knowledge exam','Review RBAC, network policies and workload security'],aplus:['Foundation','Two exams','PC and OS troubleshooting'],network:['Foundation','Mixed questions','Build a small routed network'],security:['Foundation','Mixed questions','Harden a lab workstation'],ccna:['Associate','Exam','Configure VLANs and routing'],azure:['Associate','Exam','Deploy a virtual network and VM'],terraform:['Associate','Exam','Provision infrastructure with reusable modules'],cka:['Advanced','Hands-on','Deploy and troubleshoot a cluster'],ckad:['Associate','Hands-on','Deploy an application with probes'],cks:['Advanced','Hands-on','Practice workload hardening; check CKA requirement'],awsops:['Advanced','Exam','Build a monitored CI/CD pipeline'],az400:['Advanced','Exam','Build an Azure pipeline; check associate credential requirement'],cissp:['Advanced','Experience required','Review security risk scenarios and experience rules'],cc:['Foundation','Exam','Practice access control scenarios'],ccnp:['Advanced','Core + concentration exams','Troubleshoot enterprise routing'],rhce:['Advanced','Hands-on','Automate Linux tasks; check RHCSA requirement'],az900:['Foundation','Exam','Explore Azure services'],sc900:['Foundation','Exam','Compare identity and security controls'],dp900:['Foundation','Exam','Compare SQL and NoSQL workloads'],gcpcloud:['Associate','Exam','Deploy and monitor a cloud service']};
const industrySteps = {
 'Software Engineer':[['python','git'],['awsdev']], 'Full-Stack Developer':[['mdn','react'],['awsdev']], 'Frontend Developer':[['mdn','react'],['w3front']], 'Backend Developer':[['python','postgres'],['awsdev']], 'Mobile App Developer':[['android','swift'],['swiftcert']], 'UI/UX Designer':[['design'],['figma','research']], 'Product Designer':[['research','design'],['product']], 'System Engineer':[['network','ccna'],['rhcsa','lfcs'],['azure','awsarch']], 'Linux Administrator':[['rhcsa','lfcs'],['rhce']], 'Network Engineer':[['network'],['ccna'],['ccnp']], 'Cloud Engineer':[['cloud','az900'],['awsarch','azure','gcpcloud'],['terraform']], 'DevOps Engineer':[['rhcsa','lfcs'],['awsarch','azure','gcpcloud'],['terraform'],['cka']], 'Site Reliability Engineer (SRE)':[['rhcsa','lfcs'],['awsarch','azure','gcpcloud'],['terraform'],['cka']], 'Solutions Architect':[['awsarch','azure','gcpcloud'],['awspro','az305','gcppca']], 'Cybersecurity Engineer':[['security'],['cysa'],['cissp']], 'SOC Analyst':[['security'],['cysa','soc']], 'Penetration Tester':[['security'],['pentest'],['oscp']], 'Cloud Security Engineer':[['security'],['awsarch'],['awssec'],['ccsp']], 'Database Administrator':[['postgres'],['dba']], 'Data Analyst':[['analytics'],['pbi']], 'Data Engineer':[['postgres','airflow'],['gcpdata','awsdata']], 'Data Scientist':[['advanceddata','sklearn'],['gcpml']], 'AI Engineer':[['awsai'],['awsml','gcpml']], 'Machine Learning Engineer':[['sklearn'],['awsml','gcpml']], 'AI Prompt Engineer':[['prompts','evals'],['awsai']], 'AI Agent Developer':[['agents','evals'],['awsdev']], 'QA Engineer':[['ctfl']], 'Automation Test Engineer':[['ctfl'],['playwright'],['ctae']]
};
Object.assign(issuerResources,{
 oscp:['OffSec','OSCP / OSCP+','Certification','Practical penetration testing','https://www.offsec.com/courses/pen-200/'],
 ccsp:['ISC2','CCSP','Certification','Cloud security architecture and operations; experience requirements apply','https://www.isc2.org/certifications/ccsp'],
 awsdata:['AWS','Data Engineer – Associate','Certification','Data pipelines and operations','https://aws.amazon.com/certification/certified-data-engineer-associate/'],
 awsml:['AWS','Machine Learning Engineer – Associate','Certification','ML deployment and operations','https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/']
});
const practiceResources={"packet": ["Cisco Packet Tracer", "Simulator", "Build VLANs, routes and troubleshoot connectivity", "https://www.netacad.com/"], "wire": ["Wireshark", "Tool", "Inspect DNS, DHCP and TCP packets in your own lab", "https://www.wireshark.org/"], "gns": ["GNS3", "Advanced lab", "Build enterprise topologies with authorized device images", "https://www.gns3.com/"], "sub": ["Subnetting Practice", "Challenge", "Practice IP addressing and subnet calculations", "https://subnettingpractice.com/"], "thm": ["TryHackMe", "Guided labs", "Practice networking and security in authorized rooms", "https://tryhackme.com/"], "ctf": ["picoCTF", "Game / CTF", "Solve beginner security puzzles on the challenge platform", "https://picoctf.org/"], "bandit": ["OverTheWire Bandit", "Game", "Learn Linux terminal skills level by level", "https://overthewire.org/wargames/bandit/"], "htb": ["Hack The Box Academy", "Guided labs", "Practice security in authorized virtual environments", "https://academy.hackthebox.com/"], "port": ["PortSwigger Web Security Academy", "Guided labs", "Practice web application security in dedicated labs", "https://portswigger.net/web-security"], "linux": ["Killercoda", "Interactive lab", "Practice Linux and Kubernetes in a browser", "https://killercoda.com/"], "aws": ["AWS Skill Builder", "Cloud labs", "Practice AWS services; some labs require payment", "https://skillbuilder.aws/"], "ms": ["Microsoft Learn", "Learning", "Follow Azure and Microsoft guided modules", "https://learn.microsoft.com/training/"], "kube": ["Kubernetes Tutorials", "Lab guide", "Deploy and troubleshoot a sample application", "https://kubernetes.io/docs/tutorials/"], "tf": ["HashiCorp Tutorials", "Lab guide", "Build and manage infrastructure with Terraform", "https://developer.hashicorp.com/terraform/tutorials"], "fcc": ["freeCodeCamp", "Interactive practice", "Build projects and practice coding", "https://www.freecodecamp.org/"], "ex": ["Exercism", "Challenge", "Solve programming exercises", "https://exercism.org/"], "front": ["Frontend Mentor", "Challenge", "Build interfaces from design briefs", "https://www.frontendmentor.io/"], "fig": ["Figma Learn", "Practice", "Practice prototyping and interface design", "https://help.figma.com/"], "sql": ["SQLBolt", "Interactive practice", "Practice SQL queries in the browser", "https://sqlbolt.com/"], "kag": ["Kaggle Learn", "Challenge", "Practice data analysis and machine learning", "https://www.kaggle.com/learn"], "hf": ["Hugging Face Learn", "Learning", "Build and evaluate AI applications", "https://huggingface.co/learn"], "pw": ["Playwright", "Lab guide", "Write and run browser automation tests", "https://playwright.dev/"], "android": ["Android Developers", "Practice", "Build Android apps using guided codelabs", "https://developer.android.com/courses"], "swift": ["Swift Tutorials", "Practice", "Build native apps with Swift", "https://developer.apple.com/tutorials/"], "soc": ["LetsDefend", "Guided lab", "Investigate simulated SOC alerts", "https://letsdefend.io/"]};
const rolePractice={"Network Engineer": ["packet", "sub", "wire", "gns", "thm"], "System Engineer": ["packet", "bandit", "linux", "ms"], "Linux Administrator": ["bandit", "linux"], "DevOps Engineer": ["linux", "tf", "kube", "aws"], "Site Reliability Engineer (SRE)": ["linux", "kube", "tf", "aws"], "Cloud Engineer": ["aws", "ms", "tf"], "Solutions Architect": ["aws", "ms", "tf"], "Cybersecurity Engineer": ["thm", "ctf", "htb", "wire"], "SOC Analyst": ["soc", "thm", "wire"], "Penetration Tester": ["thm", "ctf", "htb", "port"], "Cloud Security Engineer": ["aws", "thm", "ms"], "Database Administrator": ["sql", "ms"], "Data Analyst": ["sql", "kag", "ms"], "Data Engineer": ["sql", "kag", "aws"], "Data Scientist": ["kag", "ex"], "AI Engineer": ["hf", "kag"], "Machine Learning Engineer": ["hf", "kag"], "AI Prompt Engineer": ["hf", "kag"], "AI Agent Developer": ["hf", "ex"], "QA Engineer": ["pw", "ex"], "Automation Test Engineer": ["pw", "ex"], "Mobile App Developer": ["android", "swift"], "UI/UX Designer": ["fig", "front"], "Product Designer": ["fig", "front"], "Frontend Developer": ["front", "fcc"], "Full-Stack Developer": ["fcc", "ex", "sql"], "Backend Developer": ["ex", "sql", "fcc"], "Software Engineer": ["ex", "fcc"]};
function careerPractice(role){const ids=rolePractice[role]||[];if(!ids.length)return '';return `<section class="card hands-on"><h2>Practice arena</h2><p>Build skills alongside your certification route. Some platforms require accounts or paid access.</p><div class="practice-resource-grid">${ids.map(id=>{const [name,type,desc,url]=practiceResources[id];return `<article><small>${esc(type)}</small><h3>${esc(name)}</h3><p>${esc(desc)}</p>${officialLink('Open resource',url)}</article>`}).join('')}</div>${role==='Network Engineer'?'<h3>Network missions</h3><ol><li>Network+ · Subnet a small office and inspect packets.</li><li>CCNA · Build VLANs and configure inter-VLAN routing in Packet Tracer.</li><li>CCNP · Build a redundant routed topology and test failover in GNS3.</li></ol>':''}<p>Security challenges: use only authorized training environments.</p></section>`;}
Object.assign(issuerResources,{
 az305:['Microsoft','Azure Solutions Architect Expert (AZ-305)','Certification','Design Azure infrastructure, identity, governance and business continuity. Azure Administrator Associate certification is required for the Expert credential.','https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/'],
 gcppca:['Google Cloud','Professional Cloud Architect','Certification','Design secure, scalable Google Cloud solutions','https://cloud.google.com/learn/certification/cloud-architect']
});
Object.entries(industrySteps).forEach(([role,steps])=>certRoutes[role]=steps.flat());
const issuerPalette={"CompTIA": ["#a6192e", "#fff0f1", "#d71935"], "Linux Foundation": ["#00558a", "#edf7ff", "#0076b8"], "Linux Foundation / CNCF": ["#174b91", "#edf5ff", "#326ce5"], "Red Hat": ["#a60000", "#fff0ef", "#ee0000"], "Amazon Web Services": ["#854500", "#fff4df", "#ff9900"], "Microsoft": ["#005a9e", "#edf6ff", "#0080ff"], "Cisco": ["#005d7c", "#edfaff", "#049fd9"], "Google Cloud": ["#174ea6", "#eef4ff", "#4285f4"], "Google": ["#174ea6", "#eef4ff", "#4285f4"], "Google Android Developers": ["#146344", "#eaf8f0", "#3ddc84"], "HashiCorp": ["#56318d", "#f4efff", "#7b42bc"], "ISC2": ["#216044", "#edf8f0", "#37834d"], "Linux Professional Institute": ["#805000", "#fff5df", "#e9a323"], "SUSE": ["#12634c", "#eaf9f3", "#30ba78"], "Oracle": ["#a32620", "#fff1ee", "#c74634"], "Canonical": ["#a33612", "#fff1e9", "#e95420"], "Apple Developer": ["#333333", "#f3f4f6", "#777777"], "Apple / Certiport": ["#333333", "#f3f4f6", "#777777"], "Python Software Foundation": ["#24577d", "#edf5fc", "#3776ab"], "Git project": ["#a73521", "#fff0e9", "#f05032"], "React": ["#075c72", "#eaf8fc", "#149eca"], "Figma": ["#8137a5", "#f8efff", "#a259ff"], "MDN": ["#333333", "#f2f3f5", "#555555"], "W3C": ["#00558a", "#edf6ff", "#005a9c"], "W3C / edX": ["#00558a", "#edf6ff", "#005a9c"], "NIST": ["#254b70", "#edf4fb", "#376b99"], "PostgreSQL Global Development Group": ["#28547b", "#edf5fc", "#336791"], "Apache Software Foundation": ["#8c2859", "#fff0f7", "#d22128"], "scikit-learn": ["#8a4b00", "#fff5e8", "#f89939"], "OpenAI": ["#16604c", "#edf8f4", "#16836b"], "ISTQB": ["#a32620", "#fff0ef", "#c52c32"], "Microsoft Playwright": ["#17613a", "#edf8ef", "#2ead33"], "IAAP": ["#27537d", "#edf5ff", "#376fa2"], "UK Government Digital Service": ["#174e87", "#edf5ff", "#1d70b8"], "OffSec": ["#7c3d15", "#fff2e8", "#d76b25"]};
function issuerTheme(issuer){const p=issuerPalette[issuer]||["#49319b","#f2eefb","#6952b3"];return `--issuer-ink:${p[0]};--issuer-wash:${p[1]};--issuer-accent:${p[2]}`;}
function credentialMap(role){
 const steps=industrySteps[role]; if(!steps)return '<p class="card">No curated certification route for this custom goal.</p>';
 const done=id=>s.certs?.[issuerResources[id][1]]==='done';
 const earned=role==='Solutions Architect'?Math.max(...steps[0].map((id,i)=>Number(done(id))+Number(done(steps[1][i])))):steps.filter(group=>group.some(done)).length;
 return `<div class="route-summary"><div><strong>${steps.length} milestones</strong><small>${role==='Solutions Architect'?'Choose AWS, Azure or Google Cloud. Follow the same provider across both stages.':'Choose one certification per stage. Skip known skills.'}</small></div><span>${earned} completed</span></div><ol class="credential-map route-list">${steps.map((group,i)=>`<li class="card route-item"><div class="route-index">${String(i+1).padStart(2,'0')}</div><div class="route-content"><div class="route-labels"><span class="route-provider">${i===0?'Start here':i===steps.length-1?'Next-level milestone':'Build expertise'}</span></div>${group.map((id,j)=>{const [issuer,title,kind,skills,url]=issuerResources[id];const status=s.certs?.[title]||'';return `${j?'<div class="cert-or">OR</div>':''}<div class="cert-choice issuer-themed" style="${issuerTheme(issuer)}">${kind==='Certification'?auraCertTile(issuer,title,url):`<div class="issuer-label"><strong>${esc(issuer)}</strong><small>${esc(kind)}</small></div><h3>${esc(title)}</h3>`}<p>${esc(skills)}</p>${role==='Solutions Architect'?`<p><strong>${['AWS','Azure','Google Cloud'][j]} track</strong></p>`:''}${id==='rhce'?'<p>Optional Red Hat progression: RHCSA required; check current RHCE track.</p>':''}${id==='cissp'||id==='ccsp'?'<p>Experience requirements apply.</p>':''}<div class="row future-actions">${officialLink('Official details',url)}${kind!=='Learning'?`<button class="b g" data-a="cert:${esc(title)}">${status==='done'?'Earned · Reset':status==='plan'?'Mark earned':'Mark planned'}</button>`:''}<button class="b g" data-a="certtask:${esc(title)}">+ Study task</button></div></div>`}).join('')}</div></li>`).join('')}</ol><p>Certifications are recommended, not job prerequisites. For software and design roles, projects and portfolios matter more than certificates. Choose learning resources that match your stack.</p><p>Roadmap references: <a href="https://training.linuxfoundation.org/learning-paths/" target="_blank" rel="noopener">Linux Foundation</a> · <a href="https://www.redhat.com/en/services/certifications" target="_blank" rel="noopener">Red Hat</a> · <a href="https://www.comptia.org/" target="_blank" rel="noopener">CompTIA</a>.</p>`;
}
V.Certs=()=>{
  const role = credentialRole || s.goal;
  return `<div class="head"><div><h1>Certification map</h1><p>Essential skills and recognized credentials, in recommended order.</p></div>
    <button class="b g" data-a="go:Careers">Explore careers</button></div>
    <section class="card credential-selector"><label>Career route<select id="credential-role">${careerNames().map(name=>`<option ${role===name?'selected':''} value="${esc(name)}">${esc(name)}${name===s.goal?' (active goal)':''}</option>`).join('')}</select></label>
    <p>Check issuer details for eligibility, exam objectives and registration.</p></section>
    <section id="career-cert-route" aria-label="Selected certification route">${credentialMap(role)}<button class="b g" data-a="go:Practice">Explore Practice Arena</button></section>
    <details id="legacy-map" class="card future-custom" ${legacyCertOpen?'open':''}><summary>CompTIA overview and existing certification tracker</summary>${originalCertMap()}</details>`;
};

let calendarView = 'month', calendarFilter = 'all', calendarEditing = false;
const bySchedule = (a,b) => a.date.localeCompare(b.date) || (a.time||'').localeCompare(b.time||'');
const calendarEvents = () => s.events.filter(event =>
  calendarFilter==='all' || (calendarFilter==='study' ? event.source==='planner' : event.source!=='planner')
).sort(bySchedule);
const nextCalendarEvent = () => {
  const now = new Date();
  const date = ld(now);
  const time = now.toTimeString().slice(0,5);
  return s.events.filter(x=>x.date>date || (x.date===date && x.time>=time)).sort(bySchedule)[0];
};
const calendarLabel = date => plannerDate(date).toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'});
function calendarItem(x) {
  return `<article class="agenda-item ${x.source==='planner'?'':'manual'}">
    <small>${esc(x.time)} · ${esc(x.minutes||60)} min${x.lessonDone?' · Lesson complete':''}</small>
    <h3>${esc(x.title)}</h3><small>${esc(x.goal||x.type)}</small>${lessonHTML(x)}
    <div class="row future-actions"><button class="b g" data-a="ee:${esc(x.id)}">Edit</button>
      <button class="b g" data-a="de:${esc(x.id)}">Delete</button>
      ${x.url&&/^https?:\/\//i.test(x.url)?officialLink('Resource',x.url):''}</div></article>`;
}
function monthCalendar(year,monthIndex,events) {
  const count = new Date(year,monthIndex+1,0).getDate();
  const today = ld(new Date());
  const leading = '<span aria-hidden="true"></span>'.repeat(new Date(year,monthIndex,1).getDay());
  const cells = Array.from({length:count},(_,i)=>{
    const day = i+1, date = ld(new Date(year,monthIndex,day));
    const scheduled = events.filter(x=>x.date===date);
    return `<button data-a="day:${date}" class="${date===sel?'selected':''} ${date===today?'today':''}" aria-pressed="${date===sel}"
      ${date===today?'aria-current="date"':''} aria-label="${calendarLabel(date)}, ${scheduled.length} scheduled">
      <b>${day}</b>
      ${scheduled.length?`<span class="month-event-count">${scheduled.length}</span><span class="month-event-title">${esc(scheduled[0].title)}</span>`:''}
    </button>`;
  }).join('');
  const selectedEvents = events.filter(x=>x.date===sel);
  return `<div class="plan-grid future-month"><div class="card"><div class="wheel-calendar-layout"><button class="wheel-arrow" data-wheel-month="-1" aria-label="Previous month"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><div class="newcal">
    ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day=>`<div class="weekday">${day}</div>`).join('')}${leading}${cells}
  </div><button class="wheel-arrow" data-wheel-month="1" aria-label="Next month"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div>${nowraDateWheel()}</div><section class="card" aria-label="Selected day"><h2>${calendarLabel(sel)}</h2>
    <p>${selectedEvents.length} scheduled</p>${selectedEvents.map(calendarItem).join('')||'<p>Nothing scheduled for this day.</p>'}
    </section></div>`;
}
function monthAgenda(events) {
  const days = [...new Set(events.map(x=>x.date))];
  return `<div class="future-agenda">${days.map(day=>`<section class="card">
    <div class="between"><h2>${calendarLabel(day)}</h2><button class="b g" data-a="calendarjump:${day}">Open day</button></div>
    ${events.filter(x=>x.date===day).map(calendarItem).join('')}</section>`).join('') ||
    '<section class="card"><p>No matching sessions this month.</p><button class="b g" data-a="go:Planner">Open study planner</button></section>'}</div>`;
}
function calendarEditor(){
  if(!calendarEditing)return '';
  const ev=s.events.find(x=>x.id===ed)||{title:'',date:sel,time:'09:00',type:'Study session',reminder:15,minutes:60};
  return `<form id="evform" class="card f2 plan-form"><h2 class="w2">${ed?'Edit session':'Add event'}</h2><label class="w2">Title<input name="title" required maxlength="160" value="${esc(ev.title)}"></label><label>Date<input name="date" type="date" required value="${esc(ev.date)}"></label><label>Time<input name="time" type="time" required value="${esc(ev.time)}"></label><label>Duration (minutes)<input name="minutes" type="number" min="5" max="720" required value="${ev.minutes||60}"></label><label>Category<select name="type">${['Study session','Exam','Assignment','Interview','Application deadline','Personal event'].map(x=>`<option ${x===ev.type?'selected':''}>${x}</option>`).join('')}</select></label><label>Reminder<select name="reminder">${[0,5,15,30,60,1440].map(n=>`<option value="${n}" ${n===ev.reminder?'selected':''}>${n===0?'At event time':n===1440?'1 day before':n+' minutes before'}</option>`).join('')}</select></label><div class="row w2"><button class="b">${ed?'Save changes':'Add event'}</button><button type="button" class="b g" data-a="ec">Cancel</button></div></form><p>Reminders work while NOWRA is open.</p>`;
}
V.Calendar=()=>{
  const year = month.getFullYear(), index = month.getMonth();
  const prefix = ld(new Date(year,index,1)).slice(0,7);
  const visibleEvents = calendarEvents().filter(x=>x.date.startsWith(prefix));
  const next = nextCalendarEvent();
  return `<div class="head"><div><h1>Calendar</h1><p>See your study plan, exams and other events together.</p></div>
    <div class="row future-actions"><button class="b" data-a="go:Planner">Create study plan</button><button class="b g" data-a="calendaradd">Add event</button><button class="b g" data-a="go:Adaptive">Reschedule study sessions</button></div></div>
    ${next?`<section class="card next-session"><div><small>Next scheduled</small><h2>${esc(next.title)}</h2>
      <p>${calendarLabel(next.date)} · ${esc(next.time)} · ${esc(next.minutes||60)} min</p></div>
      <button class="b g" data-a="calendarjump:${esc(next.date)}">Open day</button></section>`:''}
    <section class="card future-calendar-toolbar"><div class="between">
      <h2>${month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h2>
      <button class="b g" data-a="mt">Today</button></div>
      <div class="future-calendar-options"><div class="chips"><button class="${calendarView==='month'?'on':''}" data-a="calview:month" aria-pressed="${calendarView==='month'}">Month</button>
        <button class="${calendarView==='agenda'?'on':''}" data-a="calview:agenda" aria-pressed="${calendarView==='agenda'}">Agenda</button></div>
        <label>Show<select id="calendar-filter">${[['all','All events'],['study','Study plan'],['manual','Other events']].map(([value,label])=>`<option value="${value}" ${calendarFilter===value?'selected':''}>${label}</option>`).join('')}</select></label></div>
      <p><b>${visibleEvents.length}</b> scheduled · ${visibleEvents.filter(x=>x.source==='planner').length} from study plans</p>
    </section>${calendarView==='month'?monthCalendar(year,index,visibleEvents):`<div class="wheel-agenda-nav"><button class="wheel-arrow" data-wheel-month="-1" aria-label="Previous month"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>${nowraDateWheel()}<button class="wheel-arrow" data-wheel-month="1" aria-label="Next month"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div>${monthAgenda(visibleEvents)}`}
    ${calendarEditor()}`;
};

function futureAction(action,value,button) {
  if(action==='careerpreview'){
    if(!careerNames().includes(value))return true;
    careerPreview=value;
    const result = $('#career-results');
    const list = result.querySelector('.future-career-grid');
    const position = list.scrollTop;
    result.innerHTML=careerCards();
    result.querySelector('.future-career-grid').scrollTop=position;
    $('#career-preview').innerHTML=careerPreviewView();
    $('#preview-title')?.focus();
    return true;
  }
  if(action==='careersearch'){$('#career-search')?.focus();return true;}
  if(action==='certpreview'){
    if(!careerNames().includes(value))return true;
    credentialRole=value;linuxOptionType='';linuxProvider='';page='Certs';rtab='cert';render();window.scrollTo(0,0);
    $('#credential-role')?.focus();
    return true;
  }
  if(action==='calview'){
    if(!['month','agenda'].includes(value))return true;
    calendarView=value;render();
    document.querySelector('[data-a="'+button.dataset.a+'"]')?.focus();
    return true;
  }
  if(action==='calendarjump'){
    calendarView='month';calendarFilter='all';sel=value;month=plannerDate(sel);
    ed=null;calendarEditing=false;render();
    document.querySelector('[data-a="day:'+value+'"]')?.focus();
    return true;
  }
  if(action==='calendaradd'){
    ed=null;calendarEditing=true;render();
    $('#evform input[name="title"]')?.focus();
    return true;
  }
  return false;
}
document.addEventListener('toggle', e=>{
  if(e.target.id==='legacy-map')legacyCertOpen=e.target.open;
  if(e.target.id==='local-discussion')localDiscussionOpen=e.target.open;
},true);
document.addEventListener('input', e=>{
  if(e.target.id!=='career-search')return;
  careerSearch=e.target.value;
  $('#career-results').innerHTML=careerCards();
});
document.addEventListener('change', e=>{
  const target=e.target;
  if(target.id==='career-category'){
    careerCategory=target.value;
    $('#career-results').innerHTML=careerCards();
  }
  if(target.id==='credential-role'){
    credentialRole=target.value;
    linuxOptionType='';linuxProvider='';
    $('#career-cert-route').innerHTML=credentialMap(credentialRole);
  }
  if(target.id==='linux-provider'||target.id==='linux-format'){
    if(target.id==='linux-provider')linuxProvider=target.value;
    else linuxOptionType=target.value;
    $('#linux-option-results').innerHTML=linuxOptionCards();
  }
  if(target.id==='calendar-filter'){
    calendarFilter=target.value;
    render();
    $('#calendar-filter')?.focus();
  }
});

const growthAreas = {
  career:['Career','compass'],
  movement:['Movement','bolt'],
  growth:['Self-improvement','book'],
  passion:['Passion project','star'],
  connection:['Connection','user']
};
s.growthLog ??= [];
s.dailyPriority ??= '';
let showCheckinDraft = false;

function activePriority(){
  return s.tasks.find(task=>task.id===s.dailyPriority&&!task.d) || s.tasks.find(task=>!task.d);
}
function dateWindow(days=7){
  const now=new Date();
  return Array.from({length:days},(_,index)=>{
    const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(days-1-index),12);
    return [ld(date),date];
  });
}
const growthLabel = area => growthAreas[area]?.[0] || 'Activity';
const todayActivities = () => s.growthLog.filter(entry=>entry.day===ld(new Date()));
function weeklySummary(){
  const dates = dateWindow().map(([day])=>day);
  const entries = s.growthLog.filter(entry=>dates.includes(entry.day));
  const totals = Object.keys(growthAreas).map(area=>{
    const group = entries.filter(entry=>entry.area===area);
    return {area, count:group.length, minutes:group.reduce((sum,entry)=>sum+entry.minutes,0)};
  });
  return {entries,totals};
}
function weeklyCard(){
  const {entries,totals} = weeklySummary();
  const activeCount = new Set(entries.map(entry=>entry.day)).size;
  const minutes = totals.reduce((sum,area)=>sum+area.minutes,0);
  return `<section class="card win-week"><div class="between win-heading"><div><h2>Last 7 days</h2>
    <p>${activeCount} active ${activeCount===1?'day':'days'} · ${minutes} min logged</p></div>
    </div>
    <ul class="week-strip" aria-label="Activities by day">${dateWindow().map(([day,date])=>{
      const count = entries.filter(entry=>entry.day===day).length;
      const weekday = date.toLocaleDateString('en-US',{weekday:'short'});
      return `<li class="${count?'logged':''}" aria-label="${date.toLocaleDateString('en-US',{month:'short',day:'numeric'})}, ${count} activities"><span>${weekday}</span><b>${count||'–'}</b></li>`;
    }).join('')}</ul></section>`;
}
function activityForm(){
  return `<form id="growth-form" class="growth-form">
    <label>Area<select name="area">${Object.entries(growthAreas).map(([id,[label]])=>`<option value="${id}" ${id==='movement'?'selected':''}>${label}</option>`).join('')}</select></label>
    <label>Minutes<input name="minutes" type="number" min="1" max="720" value="20" required inputmode="numeric"></label>
    <label class="growth-note">What did you do? <span>(optional)</span><input name="note" maxlength="100" placeholder="Gym session, walk, reading, or a small win"></label>
    <button class="b growth-note">Log activity</button>
  </form>`;
}
function activityRow(entry, removable=false){
  return `<li class="win-log-row"><span class="win-area-icon">${I(growthAreas[entry.area]?.[1]||'check',18)}</span>
    <div><strong>${esc(entry.note||growthLabel(entry.area))}</strong><small>${esc(growthLabel(entry.area))} · ${entry.minutes} min</small></div>
    ${removable?`<button class="b g" data-a="growthremove:${esc(entry.id)}" aria-label="Remove ${esc(entry.note||growthLabel(entry.area))}">Remove</button>`:''}</li>`;
}
V.Growth=()=>{
  const {totals}=weeklySummary();
  const entries=s.growthLog.slice().reverse();
  const days=[...new Set(entries.map(entry=>entry.day))];
  return `<div class="head"><div><h1>Personal growth</h1><p>Keep a record of what you made time for.</p></div>
    <button class="b g" data-a="go:Today">Home</button></div>
    <div class="win-layout"><section class="card"><h2>Log an activity</h2>${activityForm()}</section>${weeklyCard()}</div>
    <section class="card win-breakdown"><h2>Time by area</h2><ul class="win-log">${totals.map(({area,count,minutes})=>`<li class="win-log-row">
      <span class="win-area-icon">${I(growthAreas[area][1],18)}</span><div><strong>${growthLabel(area)}</strong><small>${count} ${count===1?'activity':'activities'}</small></div><b>${minutes} min</b></li>`).join('')}</ul></section>
    <section class="card win-breakdown"><h2>Activity history</h2>${days.length?days.map(day=>`<h3>${calendarLabel(day)}</h3>
      <ul class="win-log">${entries.filter(entry=>entry.day===day).map(entry=>activityRow(entry,true)).join('')}</ul>`).join(''):'<p>Your activities will appear here after you log them.</p>'}</section>`;
};
function prioritiesView(task){
  const open=s.tasks.filter(entry=>!entry.d);
  const finished=s.tasks.filter(entry=>entry.d);
  return `<section class="card win-priorities" id="today-tasks"><div class="between win-heading"><div><h2>Tasks</h2><p>${open.length} open</p></div></div>
    <form id="taskform" class="win-task-form"><label>New task<input name="t" required maxlength="120" placeholder="Write the next small action"></label>
      <label>Time <span>(optional)</span><input name="time" type="time"></label><button class="b">Add task</button></form>
    ${open.length?`<ul class="win-log">${open.map(entry=>`<li class="win-log-row"><button class="b g win-check" type="button" data-a="fin:${esc(entry.id)}" aria-label="Complete ${esc(entry.t)}">${I('check',18)}</button>
      <div><strong>${esc(entry.t)}</strong>${entry.time?`<small>${esc(entry.time)}</small>`:''}</div>
      ${entry===task?'<small class="win-current">Priority</small>':`<button class="b g" data-a="growthpin:${esc(entry.id)}">Prioritize</button>`}
      <button class="b g win-delete" data-a="del:${esc(entry.id)}" aria-label="Remove task ${esc(entry.t)}">Remove</button></li>`).join('')}</ul>`:''}
    ${finished.length?`<details class="win-finished"><summary>Completed tasks (${finished.length})</summary><ul class="win-log">
      ${finished.slice().reverse().map(entry=>`<li class="win-log-row"><div><strong>${esc(entry.t)}</strong></div><button class="b g win-delete" data-a="del:${esc(entry.id)}" aria-label="Remove task ${esc(entry.t)}">Remove</button></li>`).join('')}</ul></details>`:''}
  </section>`;
}
V.Today=()=>{
  const now=new Date();
  const first=String(s.firstName||s.name||'').trim().split(' ')[0];
  const task=activePriority();
  const session=nextCalendarEvent();
  const logged=todayActivities();
  const hr=now.getHours();
  const greeting=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
  return `<header class="win-header"><div><p>${now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p>
    <h1>${greeting}${first?', '+esc(first):''}.</h1></div>
    <button class="b g" data-a="go:Glory">${I('trophy',18)} Level ${gloryLevel()} · ${s.xp||0} XP</button></header>
  <section class="win-hero"><div class="win-hero-content"><div class="win-eyebrow">${I('target',19)} Today’s priority</div>
    <h2>${task?esc(task.t):'Pick one small win'}</h2><p>${task?'Set five minutes aside and start with the first action.':'A quick focus block can help you get moving. Add a task when you know your next step.'}</p>
    <div class="row win-actions"><button class="b win-start" data-a="startsmall">${I('bolt',18)} ${focus?'Resume focus':'Start 5-minute focus'}</button>
      ${task?'':'<button class="b win-secondary" data-a="growthtask">Add a task</button>'}</div></div>
    <aside class="win-hero-side"><span>${I('flame',20)}</span><strong>${streak()} ${streak()===1?'day':'days'}</strong><small>App activity streak</small>
</aside></section>
  <div class="win-layout win-main">${prioritiesView(task)}<div class="streamline-side">
    <section class="card"><div class="win-eyebrow">${I('bolt',18)} Personal growth</div>
      <h2>${logged.length} ${logged.length===1?'activity':'activities'} today</h2>
      <button class="b g" data-a="go:Growth">Open activity log</button></section>
    <section class="card"><div class="win-eyebrow">${I('cal',18)} Next on your calendar</div>
      ${session?`<h2>${esc(session.title)}</h2><p>${calendarLabel(session.date)} · ${esc(session.time)}</p><button class="b g" data-a="growthday:${esc(session.date)}">Open day</button>`:
      '<h2>Make time for your goal</h2><p>Build a study plan around the days you can show up.</p><button class="b g" data-a="go:Planner">Create study plan</button>'}</section>
  </div></div>`;
};
V.Community=()=>{
  return `<div class="head"><h1>Community</h1><button class="b g" data-a="go:Partners">Study partner preferences</button></div>
    <section class="card win-accountability"><h2>Weekly check-in</h2><p>Record a win and decide what you’ll do next.</p>
    <form id="growth-checkin"><label>One win<input name="win" maxlength="160" value="${esc(s.growthCheckin?.win||'')}" placeholder="What moved forward?"></label>
      <label>Next commitment<input name="next" maxlength="160" required value="${esc(s.growthCheckin?.next||'')}" placeholder="What will you do next?"></label>
      <button class="b">Save private check-in</button></form>
    ${s.growthCheckin?`<details class="win-finished"><summary>View saved check-in</summary>
      <p>${esc(calendarLabel(s.growthCheckin.day))}</p>${s.growthCheckin.win?`<p><b>Win</b> · ${esc(s.growthCheckin.win)}</p>`:''}
      <p><b>Next</b> · ${esc(s.growthCheckin.next)}</p></details>
      <button class="b g" data-a="growthshare" aria-expanded="${showCheckinDraft}">${showCheckinDraft?'Hide shareable draft':'Prepare an update to share'}</button>
      ${showCheckinDraft?`<label class="growth-share">Shareable draft<textarea id="growth-share-text" readonly rows="4">${esc([s.growthCheckin.win&&'This week’s win: '+s.growthCheckin.win,'My next commitment: '+s.growthCheckin.next].filter(Boolean).join('\n'))}</textarea></label>`:''}`:''}</section>${localDiscussionView()}`;
};
function startFocus(minutes, label){
  if(!focus) focus={end:Date.now()+minutes*60000,label};
  page='Focus';
  render();
  window.scrollTo(0,0);
}
V.Focus=()=>{
  const task=activePriority();
  const label=focus?.label || task?.t || 'Focus session';
  return `<div class="head"><div><h1>Focus</h1><p>${esc(label)}</p></div></div>
  <section class="card win-timer">${focus?`<div class="win-eyebrow">Time remaining</div><div id="clock" role="timer">${fmt()}</div>
    <p>You can leave this screen while the timer runs.</p><button class="b g" data-a="stopfocus">End session</button>`:
  `<h2>Choose how long to focus</h2><p>Use a short block to begin, or give yourself more time for deeper work.</p>
    <div class="row win-actions">${[5,15,25].map(n=>`<button class="b ${n===5?'':'g'}" data-a="focusminutes:${n}">${n} min</button>`).join('')}</div>
    <form id="growth-focus"><label>Custom minutes<input name="minutes" type="number" min="1" max="180" value="25" required></label><button class="b g">Start custom timer</button></form>`}</section>`;
};
function growthAction(action,value){
  if(action==='startsmall'||action==='focusminutes'){
    const minutes=action==='startsmall'?5:Number(value);
    if([5,15,25].includes(minutes))startFocus(minutes,activePriority()?.t||'Focus session');
    return true;
  }
  if(action==='stopfocus'){focus=null;render();return true;}
  if(action==='growthtask'){$('#today-tasks input[name="t"]')?.focus();return true;}
  if(action==='growthday'){
    page='Calendar';
    futureAction('calendarjump',value);
    return true;
  }
  if(action==='growthpin'){
    if(s.tasks.some(task=>task.id===value&&!task.d)){s.dailyPriority=value;render();window.scrollTo(0,0);}
    return true;
  }
  if(action==='growthshare'){
    showCheckinDraft=!showCheckinDraft;
    render();
    if(showCheckinDraft){
      $('#growth-share-text')?.focus();
      $('#growth-share-text')?.select();
    }
    return true;
  }
  if(action==='growthremove'){
    if(confirm('Remove this activity from your log?')){
      s.growthLog=s.growthLog.filter(entry=>entry.id!==value);
      render();
    }
    return true;
  }
  return false;
}
function saveGrowthForm(id,fields){
  if(id==='growth-form'){
    const area=String(fields.get('area')), minutes=Number(fields.get('minutes'));
    if(!Object.hasOwn(growthAreas,area)||!Number.isInteger(minutes)||minutes<1||minutes>720)return true;
    const note=String(fields.get('note')||'').trim().slice(0,100);
    s.growthLog.push({id:rid(),day:ld(new Date()),area,minutes,note});
    render();
    $('#growth-form select')?.focus();
    toast('Activity logged.');
    return true;
  }
  if(id==='growth-checkin'){
    const win=String(fields.get('win')||'').trim().slice(0,160);
    const next=String(fields.get('next')||'').trim().slice(0,160);
    if(!next)return true;
    s.growthCheckin={day:ld(new Date()),win,next};
    showCheckinDraft=false;
    render();
    toast('Private check-in saved.');
    return true;
  }
  if(id==='growth-focus'){
    const minutes=Number(fields.get('minutes'));
    if(Number.isInteger(minutes)&&minutes>=1&&minutes<=180)startFocus(minutes,activePriority()?.t||'Focus session');
    return true;
  }
  return false;
}

let NX=s.nx||(s.nx={tasks:{},status:{},requests:[],groups:[],attempts:[],courses:[],mentor:{}});
const NC=['Borough of Manhattan Community College (BMCC)','Bronx Community College','Guttman Community College','Hostos Community College','Kingsborough Community College','LaGuardia Community College','Queensborough Community College','Baruch College','Brooklyn College','City College of New York','College of Staten Island','Hunter College','John Jay College of Criminal Justice','Lehman College','Medgar Evers College','New York City College of Technology (City Tech)','Queens College','York College','Craig Newmark Graduate School of Journalism','CUNY Graduate Center','CUNY Graduate School of Public Health and Health Policy','CUNY School of Labor and Urban Studies','CUNY School of Law','CUNY School of Medicine','CUNY School of Professional Studies','Macaulay Honors College'];
const NE=['Stony Brook University','University at Buffalo','Binghamton University','Farmingdale State College','Nassau Community College','Suffolk County Community College','NYU','Columbia University','Pace University','Fordham University','Other US college','International university'];
const NM=['Computer Science','Cybersecurity','Information Technology','Computer Engineering','Data Science','Business Administration','Digital Design','Accounting','Other'];
const nr=()=>Object.keys(TR); const no=(a,v)=>a.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('');
const nb=(id,label)=>`<button class="b g" data-nx="${id}">${label}</button>`;
const nh=(t,d)=>`<div class="head"><div><h1>${t}</h1><p>${d}</p></div></div>`;
const nc=(t,b)=>`<section class="card nxcard"><h2>${t}</h2>${b}</section>`;
const ns=(n,v)=>`<div class="nxstat"><small>${n}</small><strong>${v}</strong></div>`;
const oldNA=V.Academic,oldND=V.Discover,oldNC=V.Community;
let nxMode='cc',nxFrom=NC[0],nxTo=NC[15],nxMajor='Cybersecurity',nxTab='Scholarships';
const sampleCourses=[['English Composition',3,'Requirement'],['Precalculus',4,'Requirement'],['Programming',3,'Requirement'],['Networking',3,'Requirement'],['Psychology',3,'Elective'],['Computer Software',3,'Review']];
if(!NX.courses.length)NX.courses=sampleCourses.map(x=>[...x]);
function nxMatch(){let role=s.goal.toLowerCase(),m=nxMajor;let preferred=/design/.test(role)?'Digital Design':/security|soc|penetration/.test(role)?'Cybersecurity':/data|machine learning/.test(role)?'Data Science':/network|system|cloud|devops|reliability|architect/.test(role)?'Information Technology':'Computer Science';return m===preferred?95:m==='Computer Science'||m==='Information Technology'?78:45}
V.Academic=()=>nh('Academic Navigator','Explore your education and career pathway.')+nc('Transfer explorer',`<p class="nxnote">Fictional transfer simulation · not official equivalencies.</p><div class="nxgrid"><label>Transfer direction<select id="nxmode"><option value="cc" ${nxMode==='cc'?'selected':''}>CUNY → CUNY</option><option value="ce" ${nxMode==='ce'?'selected':''}>CUNY → Outside CUNY</option><option value="ec" ${nxMode==='ec'?'selected':''}>Outside CUNY → CUNY</option></select></label><label>Current college<select id="nxfrom">${no(nxMode==='ec'?NE:NC,nxFrom)}</select></label><label>Destination college<select id="nxto">${no((nxMode==='ce'?NE:NC).filter(x=>x!==nxFrom),nxTo)}</select></label><label>Target major<select id="nxmajor">${no(NM,nxMajor)}</select></label></div>${/Other|International/.test(nxFrom+nxTo)?'<label>External institution name<input id="nxexternal" value="'+esc(NX.external||'')+'"></label>':''}<p>Career goal: <b>${esc(s.goal)}</b></p><div class="nxgrid">${ns('Major alignment (demo)',nxMatch()+'%')}${ns('College suitability','Not verified')}${ns('Credits selected',NX.courses.reduce((a,x)=>a+x[1],0))}${ns('Degree credits (demo)',NX.courses.filter(x=>x[2]==='Requirement').reduce((a,x)=>a+x[1],0))}</div><div class="nxscroll course-compact"><table><thead><tr><th>Course</th><th>Cr.</th><th>Classification</th><th></th></tr></thead><tbody>${NX.courses.map((x,i)=>`<tr><td>${esc(x[0])}</td><td>${x[1]}</td><td><select data-nxcourse="${i}">${no(['Requirement','Elective','Review'],x[2])}</select></td><td>${nb('remove:'+i,'Remove')}</td></tr>`).join('')}</tbody></table></div><form id="nxadd" class="nxgrid"><input name="course" required placeholder="Course name"><input name="credits" type="number" min="1" max="12" required placeholder="Credits"><button class="b">Add course</button></form><p>Major match uses a simple illustrative career-to-major rule, not verified curriculum. Graduate schools may require separate admissions. <a href="https://explorer.cuny.edu/#" target="_blank" rel="noopener">Official CUNY Transfer Explorer</a></p>`)+nc('Academic tools',`<button class="b g" data-a="go:Decision">Decision simulator</button> <button class="b g" data-a="go:AcademicOriginal">Transcript & AI advisor</button>`);V.AcademicOriginal=oldNA;
const opps=[{id:'sch',type:'Scholarships',name:'Student Technology Scholarship',facts:'$2,500 · GPA 3.0 · full-time technology student',date:'2026-12-20',tasks:['Verify GPA and enrollment','Prepare transcript','Write personal statement','Request recommendation','Submit application']},{id:'int',type:'Internships',name:'Cloud Engineering Internship',facts:'Summer 2027 · Linux, Git, Python, networking, Terraform',date:'2027-02-15',tasks:['Review requirements','Update résumé','Complete Terraform lab','Prepare interview','Submit application']}];
V.Discover=()=>nh('Discover','Opportunities, applications and mentorship.')+`<div class="nxnav">${['Scholarships','Internships','Mentorship','Knowledge'].map(x=>nb('tab:'+x,x)).join('')}</div>`+(nxTab==='Mentorship'?V.Mentor():nxTab==='Knowledge'?V.Knowledge():opps.filter(x=>x.type===nxTab).map(x=>nc(x.name,`<p class="nxnote">Fictional listing · verify real requirements before applying.</p><p>${x.facts}</p><div class="nxgrid">${ns('Deadline',x.date)}${ns('Days remaining',Math.max(0,Math.ceil((new Date(x.date+'T23:59:59')-Date.now())/86400000)))}</div><label>Eligibility / readiness<select data-nxstatus="${x.id}">${no(['Needs verification','Potentially eligible','Meets sample requirements','Not eligible'],NX.status[x.id]||'Needs verification')}</select></label><label>Application status<select data-nxapp="${x.id}">${no(['Not started','Preparing','Submitted','Interview','Accepted','Declined'],NX.status[x.id+'app']||'Not started')}</select></label><h3>Application tasks</h3>${x.tasks.map((t,i)=>`<label class="nxcheck"><input type="checkbox" data-nxtask="${x.id}:${i}" ${NX.tasks[x.id+':'+i]?'checked':''}>${t}</label>`).join('')}<p>${x.tasks.filter((_,i)=>NX.tasks[x.id+':'+i]).length}/${x.tasks.length} completed</p>${nb('deadline:'+x.id,'Save deadline reminder')}`)).join(''))+nc('More opportunities',`<button class="b g" data-a="go:DiscoverOriginal">Existing opportunity explorer & application assistant</button>`);V.DiscoverOriginal=oldND;
V.Mentor=()=>nc('Find a mentor',`<p>Local demo requests only.</p><form id="nxrequest"><label>Career field<select name="field">${no(nr(),s.goal)}</select></label><label>Help needed<textarea name="help" required></textarea></label><label>Availability<select name="time">${no(['Weekends','Weekdays','Evenings','Flexible'])}</select></label><button class="b">Save mentor request</button></form>${NX.requests.map(x=>`<p>${esc(x.field)} · ${esc(x.help)} · ${esc(x.time)} · Saved locally</p>`).join('')}`)+nc('Become a mentor',`<form id="nxmentor"><label>Expertise<input name="scope" required value="${esc(NX.mentor.scope||'Linux fundamentals')}"></label><label>Certificates or portfolio evidence<textarea name="evidence">${esc(NX.mentor.evidence||'')}</textarea></label><button class="b">Save candidate profile</button></form><p>Qualification requires technical, practical and teaching assessment plus human review. This demo exam covers Linux fundamentals only.</p>${nb('exam','Start timed Linux assessment')}<p>${NX.attempts.length?'Latest score: '+NX.attempts.at(-1).score+'% · Candidate only':'No assessment yet'}</p>`);
const nq=[['Which command lists files?','ls','cd','pwd','mkdir'],['Which command shows current directory?','pwd','cp','rm','cat'],['Which command shows disk filesystem usage?','df -h','ps aux','whoami','uname'],['Which command changes permissions?','chmod','touch','grep','echo'],['Which command lists listening TCP and UDP sockets numerically?','ss -tuln','ip addr','free -m','du -h']];let exam=null;
V.MentorExam=()=>nh('Mentor assessment','Linux fundamentals · sample qualification test')+nc('Timed examination',exam?`<p id="nxtimer">Time remaining</p><form id="nxexam">${exam.q.map((q,i)=>`<fieldset><legend>${i+1}. ${q[0]}</legend>${q[1].map(a=>`<label class="nxcheck"><input type="radio" name="q${i}" value="${esc(a)}">${esc(a)}</label>`).join('')}</fieldset>`).join('')}<button class="b">Submit exam</button></form>`:'<p>Assessment finished.</p><button class="b" data-a="go:Discover">Return to Discover</button>');
function nxFinish(){if(!exam)return;let f=document.getElementById('nxexam'),d=f?new FormData(f):new FormData(),score=Math.round(100*exam.q.filter((q,i)=>d.get('q'+i)===q[2]).length/exam.q.length);NX.attempts.push({score,date:new Date().toISOString(),scope:'Linux fundamentals'});exam=null;nxTab='Knowledge';page='Discover';render();}
V.Knowledge=()=>nc('Knowledge & growth',`<p>Based on your local mentor assessment history, not a general measure of expertise.</p><div class="nxgrid">${ns('Assessments',NX.attempts.length)}${ns('Latest Linux score',NX.attempts.length?NX.attempts.at(-1).score+'%':'Not assessed')}${ns('Growth',NX.attempts.length>1?(NX.attempts.at(-1).score-NX.attempts[0].score)+' pts':'Not enough data')}</div>${NX.attempts.map(x=>`<p>${esc(x.date.slice(0,10))} · ${x.score}%</p>`).join('')}<p>${NX.attempts.length&&NX.attempts.at(-1).score>=80?'Consider a mentor application; practical and teaching review still required.':'Practice Linux commands and repeat the assessment.'}</p><button class="b g" data-a="go:Journey">Open learning roadmap</button>`);
V.Community=()=>nc('Community connections',`<p class="nxnote">Sample groups · membership stored locally.</p>${['Software Engineering','Linux & DevOps','Cybersecurity Lab','AI Builders','UI/UX Design'].map(g=>`<div class="nxgroup"><b>${g}</b>${nb('group:'+g,NX.groups.includes(g)?'Leave':'Join')}</div>`).join('')}<button class="b g" data-nx="mentors">Find or become a mentor</button>`)+oldNC();
document.addEventListener('change',e=>{let t=e.target;if(t.id==='nxmode'){nxMode=t.value;nxFrom=nxMode==='ec'?NE[4]:NC[0];nxTo=nxMode==='ce'?NE[0]:NC[15];NX.courses=sampleCourses.map(x=>[...x]);if(nxMode!=='cc')NX.courses[3][2]='Review';render()}else if(t.id==='nxfrom'){nxFrom=t.value;if(nxFrom===nxTo)nxTo=NC.find(x=>x!==nxFrom);render()}else if(t.id==='nxto'){nxTo=t.value;render()}else if(t.id==='nxmajor'){nxMajor=t.value;render()}else if(t.id==='nxexternal'){NX.external=t.value;save()}else if(t.dataset.nxcourse!==undefined){NX.courses[+t.dataset.nxcourse][2]=t.value;render()}else if(t.dataset.nxtask){NX.tasks[t.dataset.nxtask]=t.checked;render()}else if(t.dataset.nxstatus){NX.status[t.dataset.nxstatus]=t.value;save()}else if(t.dataset.nxapp){NX.status[t.dataset.nxapp+'app']=t.value;save()}});
document.addEventListener('click',e=>{let b=e.target.closest('[data-nx]');if(!b)return;let [a,...rest]=b.dataset.nx.split(':'),v=rest.join(':');if(a==='tab')nxTab=v;if(a==='remove')NX.courses.splice(+v,1);if(a==='sample')NX.courses=sampleCourses.map(x=>[...x]);if(a==='group')NX.groups=NX.groups.includes(v)?NX.groups.filter(x=>x!==v):[...NX.groups,v];if(a==='mentors'){page='Discover';nxTab='Mentorship'}if(a==='deadline'){let o=opps.find(x=>x.id===v);NX.status[v+'reminder']=o.date;toast('Deadline saved locally: '+o.date)}if(a==='exam'){exam={end:Date.now()+300000,q:nq.map(x=>[x[0],x.slice(1).sort(()=>Math.random()-.5),x[1]])};page='MentorExam'}render()});
document.addEventListener('submit',e=>{let id=e.target.id;if(!['nxadd','nxrequest','nxmentor','nxexam'].includes(id))return;e.preventDefault();let d=new FormData(e.target);if(id==='nxexam'){nxFinish();return}if(id==='nxadd')NX.courses.push([String(d.get('course')),Number(d.get('credits')),'Review']);if(id==='nxrequest')NX.requests.push(Object.fromEntries(d));if(id==='nxmentor')NX.mentor=Object.fromEntries(d);render()});
setInterval(()=>{if(!exam)return;let n=Math.max(0,Math.ceil((exam.end-Date.now())/1000)),t=document.getElementById('nxtimer');if(t)t.textContent=`Time remaining: ${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;if(!n)nxFinish()},250);


// Adaptive sequence rescheduling: preserve completed lessons and independent events.
const adaptiveOriginalItem=calendarItem;
const adaptiveFinished=x=>!!(x.lessonDone||x.done||x.completed);
function adaptiveShift(date,days){const d=plannerDate(date);d.setDate(d.getDate()+days);return ld(d)}
function adaptiveSequence(x){return s.events.filter(y=>y.source==='planner'&&!adaptiveFinished(y)&&(x.sequenceId?y.sequenceId===x.sequenceId:!y.sequenceId&&y.goal===x.goal)&&(x.sequenceId?y.sequenceIndex>=x.sequenceIndex:bySchedule(y,x)>=0)).sort((a,b)=>x.sequenceId?a.sequenceIndex-b.sequenceIndex:bySchedule(a,b));}
function adaptiveMove(x,date,whole){const delta=Math.round((Date.parse(date+'T12:00:00Z')-Date.parse(x.date+'T12:00:00Z'))/86400000);if(!Number.isFinite(delta)||delta===0)return [];return (whole?adaptiveSequence(x):[x]).map(y=>({event:y,date:adaptiveShift(y.date,delta)}));}
calendarItem=function(x){const html=adaptiveOriginalItem(x);if(x.source!=='planner'||adaptiveFinished(x))return html;return html.replace('</article>',`<details class="adaptive-postpone"><summary>Move study date</summary><form class="adaptive-move" data-event="${esc(x.id)}"><label>New date<input type="date" name="date" required value="${adaptiveShift(x.date,1)}"></label><div class="move-shortcuts"><button type="button" data-shift="-1" data-base="${esc(x.date)}">−1 day</button><button type="button" data-shift="1" data-base="${esc(x.date)}">+1 day</button><button type="button" data-shift="7" data-base="${esc(x.date)}">+1 week</button></div><label><span><input type="checkbox" name="sequence"> Move following unfinished lessons too</span></label><button class="b">Preview changes</button></form><div class="adaptive-preview"></div></details></article>`)};
let adaptiveUndo=[];
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches('.adaptive-move'))return;e.preventDefault();e.stopImmediatePropagation();const x=s.events.find(y=>y.id===f.dataset.event);if(!x||adaptiveFinished(x))return;const fd=new FormData(f),moves=adaptiveMove(x,String(fd.get('date')),fd.has('sequence'));const box=f.nextElementSibling;if(!moves.length){box.textContent='Choose a different date.';return;}const ids=new Set(moves.map(m=>m.event.id));const conflicts=moves.filter(m=>s.events.some(y=>!ids.has(y.id)&&y.date===m.date&&y.time===m.event.time));box.innerHTML=`<p><b>${moves.length} session(s) will move.</b></p>${moves.map(m=>`<p>${esc(m.event.title)}: ${esc(m.event.date)} → ${esc(m.date)}</p>`).join('')}${conflicts.length?'<p>Some sessions share a start time with another event. Review before confirming.</p>':''}<button type="button" class="b adaptive-confirm">Confirm changes</button>`;box.querySelector('button').onclick=()=>{adaptiveUndo=moves.map(m=>({id:m.event.id,date:m.event.date,notified:m.event.notified}));for(const m of moves){m.event.date=m.date;m.event.notified=false;}sel=moves[0].date;month=plannerDate(sel);save();render();toast('Study sequence updated');};},true);
const adaptiveCalendar=V.Calendar;
V.Calendar=()=>`<section class="card"><h2>Adaptive study schedule</h2><p>Move a study session earlier or later, with the option to shift following lessons. Completed lessons stay unchanged.</p>${adaptiveUndo.length?'<button class="b g" id="adaptive-undo">Undo last date change</button>':''}</section>`+adaptiveCalendar();
document.addEventListener('click',e=>{if(!e.target.closest('#adaptive-undo'))return;for(const old of adaptiveUndo){const x=s.events.find(y=>y.id===old.id);if(x&&!adaptiveFinished(x)){x.date=old.date;x.notified=old.notified;}}adaptiveUndo=[];save();render();toast('Postponement undone');});
V.Adaptive=()=>panel('Adaptive study planner','Keep your learning sequence in order.',`<p>Open Calendar, choose an unfinished study session, and select Postpone study session. Preview the new dates and confirm. Existing plans without sequence IDs are grouped by career goal.</p>${links([['Calendar','Calendar'],['Create study plan','Planner']])}`);


// NOWRA streamlined workspace
PG.splice(0,PG.length,['Today','home'],['Journey','openbook'],['Calendar','cal'],['Practice','pen'],['More','more']);
let cleanFilter='open';
V.Today=()=>{const task=activePriority(), session=nextCalendarEvent(), total=s.tasks.length, done=s.tasks.filter(t=>t.d).length, pct=total?Math.round(done/total*100):0;return `<header class="clean-head"><div><small>${new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</small><h1>Today<span class="verse-dot">.</span></h1></div><button class="b g" data-a="go:Glory">${I('trophy',18)} ${s.xp||0} XP</button></header><section class="clean-hero"><div><small>⚡ NEXT MISSION</small><h2>${esc(task?.t||'Make today count.')}</h2><button class="b" data-a="go:Practice">${I('pen',18)} Practice skills</button></div><div class="clean-ring" style="--progress:${pct}%"><div><b>${pct}%</b><small>${done}/${total} tasks</small></div></div></section><div class="clean-metrics"><button data-a="go:Journey">${I('target',20)}<span>Goal</span><b>${roadmapPercent()}%</b></button><button data-a="go:Glory">${I('flame',20)}<span>Streak</span><b>${streak()} days</b></button><button data-a="go:Growth">${I('bolt',20)}<span>Activities</span><b>${todayActivities().length}</b></button></div><div class="clean-layout"><section class="card"><div class="between"><h2>Tasks</h2><small>${total-done} open</small></div><form id="taskform" class="clean-add"><input name="t" required maxlength="120" aria-label="New task" placeholder="Add a task…"><label class="aura-task-time"><span>Reminder time (optional)</span><input name="time" type="time" aria-label="Optional time"></label><button class="b" aria-label="Add task">＋</button></form><div class="clean-tabs">${['open','all','done'].map(f=>`<button data-clean-filter="${f}" aria-pressed="${cleanFilter===f}">${f==='done'?'Completed':f[0].toUpperCase()+f.slice(1)}</button>`).join('')}</div><div>${s.tasks.filter(t=>cleanFilter==='all'||(cleanFilter==='done'?t.d:!t.d)).map(t=>`<div class="clean-task ${t.d?'finished':''}"><button class="clean-check" data-clean-toggle="${esc(t.id)}" aria-label="${t.d?'Reopen':'Complete'} task">${t.d?'✓':''}</button><div><strong>${esc(t.t)}</strong>${t.time?`<small>${esc(t.time)}</small>`:''}</div>${!t.d?`<button class="clean-icon ${task===t?'selected':''}" data-a="growthpin:${esc(t.id)}" title="Set priority" aria-label="Set priority">★</button>`:''}<button class="clean-icon" data-clean-edit="${esc(t.id)}" aria-label="Edit task">✎</button><button class="clean-icon" data-a="del:${esc(t.id)}" aria-label="Delete task">×</button></div>`).join('')||'<p class="clean-empty">No tasks here.</p>'}</div></section><div class="clean-side"><section class="card"><div class="between"><h2>Next event</h2>${I('cal',20)}</div><h3>${esc(session?.title||'Nothing scheduled')}</h3>${session?`<p>${calendarLabel(session.date)} · ${esc(session.time)}</p>`:''}<button class="b g" data-a="go:Calendar">Calendar</button></section><section class="card"><h2>Quick access</h2><div class="clean-shortcuts">${[['Academic','book'],['Discover','compass'],['Training','pen'],['Planner','cal']].map(([p,i])=>`<button data-a="go:${p}">${I(i,20)}<span>${p}</span></button>`).join('')}</div></section></div></div>`};
let cleanUndo=null;
document.addEventListener('click',e=>{const b=e.target.closest('[data-clean-filter],[data-clean-toggle],[data-clean-edit]');if(!b)return;e.stopImmediatePropagation();if(b.dataset.cleanFilter){cleanFilter=b.dataset.cleanFilter;render();return}const t=s.tasks.find(x=>String(x.id)===(b.dataset.cleanToggle||b.dataset.cleanEdit));if(!t)return;if(b.dataset.cleanEdit){const v=prompt('Edit task',t.t);if(v&&v.trim()){t.t=v.trim().slice(0,120);save();render()}return}if(!t.d){const original=document.createElement('button');original.dataset.a='fin:'+t.id;document.body.append(original);original.click();original.remove()}else{t.d=false;save();render()}},true);

document.addEventListener('click',e=>{const b=e.target.closest('.move-shortcuts button');if(!b)return;const f=b.closest('form');f.elements.date.value=adaptiveShift(b.dataset.base,Number(b.dataset.shift));},true);
const calendarProBase=V.Calendar;
let calendarResetBackup=null;
const isStudyPlanEvent=x=>x.type==='Study session'||(x.source==='planner'&&!['Exam','Assignment','Interview','Application deadline','Personal event'].includes(x.type));
V.Calendar=()=>`<div class="calendar-pro">${calendarProBase().replace('<div class="row future-actions"><button class="b" data-a="go:Planner">','<div class="row future-actions"><button class="b" data-a="go:Planner">').replace('<div class="future-calendar-options">',`<div class="calendar-quick"><button type="button" class="nowra-jump-trigger" id="nowra-jump-open">${I('cal',18)} <span>Jump to date</span></button><button class="b g" id="calendar-pro-reset">Reset study plan</button>${calendarResetBackup?'<button class="b g" id="calendar-pro-undo">Undo reset</button>':''}</div><div class="future-calendar-options">`)}</div>`;
document.addEventListener('change',e=>{if(e.target.id!=='calendar-pro-date'||!e.target.value)return;sel=e.target.value;month=plannerDate(sel);calendarView='month';render();document.getElementById('calendar-pro-date')?.focus();},true);
document.addEventListener('click',e=>{const b=e.target.closest('#calendar-pro-reset,#calendar-pro-undo');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(b.id==='calendar-pro-reset'){const items=s.events.filter(isStudyPlanEvent);if(!items.length){toast('No study sessions to reset');return;}if(!confirm(`Remove all ${items.length} study sessions across all dates? Exams, assignments and personal events will stay.`))return;calendarResetBackup=items;adaptiveUndo=[];s.events=s.events.filter(x=>!isStudyPlanEvent(x));ed=null;calendarEditing=false;save();render();toast('Study plan cleared');}else if(calendarResetBackup){const ids=new Set(s.events.map(x=>x.id));s.events.push(...calendarResetBackup.filter(x=>!ids.has(x.id)));calendarResetBackup=null;save();render();toast('Study plan restored');}},true);

function nowraDateWheel(){return '';}
function nowraWheelGo(y,m,d){const target=new Date(y,m,1);target.setDate(Math.min(d,new Date(target.getFullYear(),target.getMonth()+1,0).getDate()));sel=ld(target);month=new Date(target.getFullYear(),target.getMonth(),1);render();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-wheel-month]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();nowraWheelGo(month.getFullYear(),month.getMonth()+Number(b.dataset.wheelMonth),Number(sel.slice(-2))||1);document.querySelector(`[data-wheel-month="${b.dataset.wheelMonth}"]`)?.focus({preventScroll:true});},true);

let jumpDraft, jumpMonth, jumpDialog;
function jumpPaint(){
 const y=jumpMonth.getFullYear(),m=jumpMonth.getMonth(), count=new Date(y,m+1,0).getDate(),start=new Date(y,m,1).getDay();
 jumpDialog.querySelector('.jump-month').textContent=jumpMonth.toLocaleDateString('en-US',{month:'long',year:'numeric'});
 jumpDialog.querySelector('.jump-grid').innerHTML=['Su','Mo','Tu','We','Th','Fr','Sa'].map(x=>`<span>${x}</span>`).join('')+'<i></i>'.repeat(start)+Array.from({length:count},(_,i)=>{const v=ld(new Date(y,m,i+1));return `<button type="button" data-jump-day="${v}" aria-pressed="${v===jumpDraft}" class="${v===ld(new Date())?'is-today':''}">${i+1}</button>`}).join('')+'<i></i>'.repeat(42-start-count);
 jumpDialog.querySelector('input').value=jumpDraft;
}
function jumpOpen(){
 jumpDraft=sel;jumpMonth=plannerDate(sel);jumpDialog=document.createElement('dialog');jumpDialog.className='nowra-jump-dialog';jumpDialog.setAttribute('aria-label','Jump to date');
 jumpDialog.innerHTML=`<div class="jump-top"><div><h2>Jump to date</h2></div><button type="button" data-jump="close" aria-label="Close">×</button></div><div class="jump-nav"><button type="button" data-jump="prev" aria-label="Previous month"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><strong class="jump-month"></strong><button type="button" data-jump="next" aria-label="Next month"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div><div class="jump-grid"></div><label class="jump-direct">Go directly to a date<input type="date" aria-label="Enter date"></label><div class="jump-footer"><button type="button" data-jump="today">Today</button><button type="button" data-jump="apply">Go to date</button></div>`;
 document.body.append(jumpDialog);jumpPaint();jumpDialog.showModal();
 jumpDialog.addEventListener('close',()=>{jumpDialog.remove();document.getElementById('nowra-jump-open')?.focus({preventScroll:true});},{once:true});
 jumpDialog.addEventListener('change',e=>{if(e.target.type==='date'&&e.target.value){jumpDraft=e.target.value;jumpMonth=plannerDate(jumpDraft);jumpPaint();}});
 jumpDialog.addEventListener('click',e=>{if(e.target===jumpDialog){jumpDialog.close();return;}const b=e.target.closest('button');if(!b)return;const a=b.dataset.jump;if(b.dataset.jumpDay){jumpDraft=b.dataset.jumpDay;jumpPaint();}else if(a==='prev'||a==='next'){jumpMonth=new Date(jumpMonth.getFullYear(),jumpMonth.getMonth()+(a==='next'?1:-1),1);jumpPaint();}else if(a==='today'){jumpDraft=ld(new Date());jumpMonth=plannerDate(jumpDraft);jumpPaint();}else if(a==='close'){jumpDialog.close();}else if(a==='apply'){sel=jumpDraft;month=plannerDate(sel);calendarView='month';jumpDialog.close();render();}});
}
document.addEventListener('click',e=>{if(e.target.closest('#nowra-jump-open')){e.preventDefault();e.stopImmediatePropagation();jumpOpen();}},true);


V.More=()=>`<div class="head"><div><small>NOWRA 1.1</small><h1>More</h1><p>Your time is now.</p></div></div>${[['Learning',[['Academic','book','Academic tools'],['Discover','compass','Explore careers']]],['Personal',[['Focus','bolt','Focus Timer'],['Growth','bolt','Personal growth'],['Glory','trophy','Achievements'],['Coach','chat','Coach'],['Community','user','Community']]],['Workspace',[['Profile','user','My profile'],['Settings','gear','Settings']]]].map(([title,items])=>`<section class="card simple-goals"><h2>${title}</h2>${items.map(([p,i,n])=>`<button class="simple-choice" data-a="go:${p}">${I(i)}<span class="g">${n}</span>${I('right')}</button>`).join('')}</section>`).join('')}`;


// Single practice hub; preserve existing quiz engine and training history.
V.SkillQuiz=oldPractice;
V.Training=()=>V.Practice();
V.Practice=()=>`<header class="head"><div><small>LEARN BY DOING</small><h1>Practice Arena</h1><p>${esc(s.goal)} · Build practical skills</p></div><button class="b g" data-a="go:Journey">Career roadmap</button></header><section class="card practice-hero"><small>YOUR NEXT STEP</small><h2>Put your knowledge to work.</h2><p>Choose a lab below or test your knowledge with a career-specific quiz.</p><button class="b" data-a="go:SkillQuiz">${I('pen')} Start knowledge quiz</button></section><div class="practice-shortcuts"><button class="card" data-a="go:SkillQuiz">${I('check')}<strong>Knowledge quizzes</strong><small>Practice and review mistakes</small></button><button class="card" data-a="go:Arena">${I('trophy')}<strong>Quiz Arena</strong><small>Interactive challenges</small></button><button class="card" data-a="go:Portfolio">${I('target')}<strong>Portfolio projects</strong><small>Apply your skills</small></button></div>${careerPractice(s.goal)||'<section class="card"><p>No resources for this career yet.</p></section>'}`;


// Compact mobile learning and AI workspace.
const legacyJourney=V.Journey;
const flowOpen=new Map();
document.addEventListener("toggle",e=>{const d=e.target;if(!d.matches?.(".compact-path details[data-stage]")||!d.isConnected)return;const set=new Set([...document.querySelectorAll(".compact-path details[open]")].map(x=>Number(x.dataset.stage)));flowOpen.set(s.goal,set)},true);
V.Journey=()=>{const P=path(),next=P.findIndex((_,i)=>!s.completed[key(i)]);return `<div class="head"><div><small>LEARNING PATH</small><h1>${esc(s.goal)}</h1><p>${roadmapPercent()}% complete · ${P.length} stages</p></div><button class="b g" data-a="goalopen">Goals</button></div><div class="compact-actions"><button class="b" data-a="go:Coach">${I('chat')} AI study plan</button><button class="b g" data-a="go:Planner">Schedule</button><button class="b g" data-a="go:Certs">Certifications</button></div><section class="card compact-path">${P.map((x,i)=>{const topics=phaseTopics(x),done=topics.filter((_,j)=>s.tp?.[key(i)+'|'+j]).length;return `<details data-stage="${i}" ${(flowOpen.get(s.goal)?.has(i) ?? (i===next))?'open':''}><summary><span class="path-index">${s.completed[key(i)]?'✓':i+1}</span><span><strong>${esc(x[0])}</strong><small>${done}/${topics.length} topics · ${s.tp?.[key(i)+'|'+topics.length]?'Lab done':'Lab pending'} · ${s.completed[key(i)]?'Complete':i===next?'Up next':'Stage '+(i+1)}</small></span></summary><div class="path-content">${topics.map((t,j)=>`<label class="path-topic"><input type="checkbox" data-tp="${i}:${j}" ${s.tp?.[key(i)+'|'+j]?'checked':''}><span>${esc(t)}</span></label>`).join('')}<label class="path-topic"><input type="checkbox" data-tp="${i}:${topics.length}" ${s.tp?.[key(i)+'|'+topics.length]?'checked':''}><span>Lab: ${esc(x[3])}</span></label><div class="compact-actions"><a class="b g" href="${esc(/^https?:\/\//i.test(x[2])?x[2]:'#')}" target="_blank" rel="noopener noreferrer">Resource ↗</a><button class="b g" data-ai-topic="${esc(x[0])}">Ask AI</button></div></div></details>`}).join('')}</section>`};
V.LearningDetails=legacyJourney;
const workspace = createNowraWorkspace({
 id:rid,get:()=>s,study:isStudyPlanEvent,
 roadmap:goal=>TR[goal]||s.custom[goal]||catalogPath(),
 knownGoal:goal=>Object.hasOwn(TR,goal)||Object.hasOwn(s.custom,goal),
 validate:(rows,ids)=>pmCheck(rows,ids),
 current:()=>{try{return JSON.stringify(JSON.parse(nowraDemoStorage.getItem(storeKey)))===JSON.stringify(s)}catch{return false}},
 save:next=>{const old=s;s=next;if(save())return true;s=old;return false},
 changed:()=>{window.dispatchEvent(new Event('nowra-workspace-change'));render()}
});
const coachWorkspace = createNowraCoach({
  workspace,
  resumeView:()=>V.Resume(),
  openPlan:id=>{a35Group=id;page='PlanManager';render();window.scrollTo(0,0);},
  escape: esc,
  refresh: () => { if (page === 'Coach') render(); },
  toast,
  id: rid,
  storageKey: storeKey,
  planner: () => planSettings,
  local: () => {
    const completedTopics = [], unfinishedTopics = [];
    path().forEach((phase, index) => {
      phaseTopics(phase).forEach((topic, topicIndex) => {
        const topics = s.tp?.[key(index)+'|'+topicIndex] ? completedTopics : unfinishedTopics;
        topics.push(topic);
      });
    });
    return {
      goal: s.goal, level: s.exp, budget: s.mins, history: Array.isArray(s.chat) ? s.chat : [],
      completedTopics, unfinishedTopics, events: s.events.map(event => ({...event, study: isStudyPlanEvent(event)})),
    };
  },
  knownGoal: role => [...Object.keys(TR), ...Object.keys(s.custom || {})]
    .find(goal => goal.toLowerCase() === role.toLowerCase()),
  useGoal: role => {
    if (!chooseCareer(role)) return false;
    page = 'Coach';
    return true;
  },
  calendarCurrent: () => {
    try {
      const stored = JSON.parse(nowraDemoStorage.getItem(storeKey));
      return !stored || (stored.goal === s.goal && JSON.stringify(stored.events) === JSON.stringify(s.events));
    } catch { return false; }
  },
  saveCalendar: rows => {
    const error = pmCheck(rows, []);
    if (error) { toast(error); return false; }
    const sequenceId = rid();
    const events = rows.map((row, index) => ({
      id: rid(), title: row.title, date: row.date, time: row.time, minutes: row.minutes,
      type: 'Study session', source: 'planner', goal: s.goal, reminder: 15, notified: false,
      sequenceId, sequenceIndex: index, planName: 'AI · ' + s.goal,
    }));
    if (!a35Save([...s.events, ...events])) return false;
    a35Group = sequenceId;
    return true;
  },
});
V.Coach = () => coachWorkspace.view();
function askLive(message) { return coachWorkspace.ask(message, 'concept'); }
document.addEventListener('keydown', event => {
  if (!event.target.matches?.('#chatform textarea') || event.key !== 'Enter' || event.defaultPrevented
    || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey || event.isComposing
    || event.keyCode === 229) return;
  event.preventDefault();
  const form = event.target.form;
  const send = form?.querySelector('button[type="submit"]');
  if (send && !send.disabled && !event.repeat && event.target.value.trim()) form.requestSubmit(send);
});
document.addEventListener('click', event => {
  const button = event.target.closest('[data-ai-topic],[data-coach-milestone],[data-coach-adopt],[data-coach-save],[data-coach-retry],[data-coach-stop],[data-coach-new],[data-coach-open],[data-coach-delete],[data-coach-apply],[data-coach-cancel],[data-coach-undo],[data-coach-detach],[data-coach-conflict],[data-plan-action],[data-plan-conflict]');
  if (!button) return;
  if (button.dataset.aiTopic) {
    page = 'Coach';
    render();
    coachWorkspace.draft('Explain '+button.dataset.aiTopic+' step by step with a practical example.',{kind:'topic',title:button.dataset.aiTopic,goal:s.goal});
  } else {
    coachWorkspace.click(button);
  }
});
document.addEventListener('submit', event => {
  if (event.target.id !== 'coach-availability') return;
  event.preventDefault();
  coachWorkspace.editAvailability(event.target);
});
const aiQuick=document.createElement('button');aiQuick.className='ai-quick';aiQuick.dataset.a='go:Coach';aiQuick.setAttribute('aria-label','Chat with NOWRA');aiQuick.textContent='Chat with NOWRA';aiQuick.title='Chat with NOWRA';document.body.append(aiQuick);


// Clear, task-oriented navigation. Existing engines and storage remain intact.
const fullToday=V.Today, fullCalendar=V.Calendar, fullLearn=V.Journey;
V.Today=()=>{const t=activePriority(), e=nextCalendarEvent(), done=s.tasks.filter(x=>x.d).length;const base=fullToday();const tasks=base.slice(base.indexOf('<section class="card"><div class="between"><h2>Tasks'),base.indexOf('<div class="clean-side">'));return `<header class="head"><div><small>${new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</small><h1>Home</h1><p>One step closer to your goal.</p></div></header><section class="flow-hero"><small>YOUR NEXT STEP</small><h2>${esc(t?.t||e?.title||'Continue your learning path')}</h2><p>${t?'Your priority task':e?calendarLabel(e.date)+' · '+esc(e.time):esc(s.goal)}</p><button class="b" ${t?'data-flow-tasks':`data-a="go:${e?'Calendar':'Journey'}"`}>${t?'View tasks':e?'View schedule':'Continue learning'} →</button></section><div class="flow-progress"><span>${done} of ${s.tasks.length} tasks complete</span><strong>${roadmapPercent()}% career progress</strong></div><div id="flow-tasks">${tasks}</div><section class="card flow-next"><div><small>UPCOMING</small><h3>${esc(e?.title||'No upcoming events')}</h3><p>${e?calendarLabel(e.date)+' · '+esc(e.time):'Make time for your next lesson.'}</p></div><button class="b g" data-a="go:Calendar">Calendar</button></section>`};
V.Journey=()=>fullLearn().replace('LEARNING PATH','YOUR LEARNING PATH').replace('>Goals</button>','>Change goal</button>').replace(/<button class="b" data-a="go:Coach">.*?<\/button>/,'').replace('>Schedule</button>','>Create study plan</button>').replace('Full roadmap & resources','Detailed roadmap & resources');
V.Practice=()=>`<header class="head"><div><h1>Practice</h1><p>${esc(s.goal)} · Learn by doing</p></div></header><section class="flow-hero"><small>RECOMMENDED</small><h2>Test your knowledge</h2><p>Review what you know and find what to study next.</p><button class="b" data-a="go:SkillQuiz">Start practice quiz →</button></section><section class="card flow-menu"><h2>More ways to practice</h2>${[['Arena','trophy','Timed challenge','Quick questions against the clock'],['Portfolio','target','Projects','Build a practical portfolio']].map(([p,i,n,d])=>`<button data-a="go:${p}">${I(i,22)}<span><strong>${n}</strong><small>${d}</small></span>${I('right')}</button>`).join('')}</section>${careerPractice(s.goal)||''}`;
V.Calendar=()=>{let h=fullCalendar();h=h.replace(/<section class="card"><h2>Adaptive study schedule<\/h2>[\s\S]*?<\/section>/,m=>m.includes('adaptive-undo')?m:'');h=h.replace(/<button class="b g" data-a="go:Adaptive">Reschedule study sessions<\/button>/,'');h=h.replace(/<button class="b g" id="calendar-pro-reset">Reset study plan<\/button>/,'<details class="flow-reset"><summary>Plan options</summary><button class="b g" id="calendar-pro-reset">Reset study plan</button></details>');return h};
V.More=()=>`<header class="head"><div><h1>More</h1><p>Tools for your learning journey.</p></div></header>${[['Learning tools',[['Coach','chat','AI Coach','Ask questions or generate a plan'],['Academic','book','Academic tools','Manage college learning'],['Focus','bolt','Focus timer','Study without distractions']]],['Your account',[['Profile','user','Profile','Personal information'],['Settings','gear','Settings','Preferences and data']]],['Extras',[['Growth','bolt','Personal growth','Activity tracking'],['Glory','trophy','Achievements','XP and badges'],['Discover','compass','Explore careers','Discover new paths'],['Community','user','Community','Community tools']]]].map(([n,items])=>`<section class="card flow-menu"><h2>${n}</h2>${items.map(([p,i,t,d])=>`<button data-a="go:${p}">${I(i,22)}<span><strong>${t}</strong><small>${d}</small></span>${I('right')}</button>`).join('')}</section>`).join('')}`;
if(!aiQuick.isConnected) document.body.append(aiQuick);
document.addEventListener('click',e=>{if(e.target.closest('[data-flow-tasks]')){document.querySelector('#flow-tasks')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});document.querySelector('#taskform input')?.focus({preventScroll:true})}});


// Unified study plan manager; edits are transactional and preserve history.
const planBase=V.Planner, planCal=V.Calendar;
let pmMode='list', pmDraft=[], pmIds=[], pmUndo=null, pmError='';
const pmStudy=()=>s.events.filter(isStudyPlanEvent).sort(bySchedule);
const pmPending=()=>pmStudy().filter(x=>!adaptiveFinished(x));
const pmOverlap=(a,b)=>{let x=Date.parse(a.date+'T'+a.time),y=Date.parse(b.date+'T'+b.time);return x<y+(+b.minutes||60)*60000&&y<x+(+a.minutes||60)*60000};
function pmCheck(rows,ids){let others=s.events.filter(x=>!ids.includes(x.id));for(const x of rows){if(typeof x.title!=='string'||!x.title.trim()||!Number.isFinite(Date.parse(x.date+'T'+x.time))||!Number.isInteger(Number(x.minutes))||x.minutes<5||x.minutes>720||!/^([01]\d|2[0-3]):[0-5]\d$/.test(x.time)||Number(x.time.slice(0,2))*60+Number(x.time.slice(3))+Number(x.minutes)>1440)return 'Enter a valid title, date, time and duration.';if(others.some(y=>pmOverlap(x,y)))return 'Schedule conflict: '+x.title+'. Choose another time.';others.push(x)}return ''}
function pmRow(x,i){return `<fieldset class="pm-row"><legend>Session ${i+1}</legend><label>Topic<input name="title" required maxlength="180" value="${esc(x.title)}"></label><div class="pm-fields"><label>Date<input name="date" type="date" required value="${esc(x.date)}"></label><label>Time<input name="time" type="time" required value="${esc(x.time)}"></label><label>Minutes<input name="minutes" type="number" min="5" max="720" required value="${+x.minutes||60}"></label></div><button type="button" class="b g" data-pm="remove:${i}">Remove session</button></fieldset>`}
V.PlanManager=()=>`<header class="head"><div><h1>My study plan</h1><p>${pmPending().length} unfinished · ${pmStudy().length-pmPending().length} completed</p></div><button class="b g" data-a="go:Calendar">Calendar</button></header>${pmError?`<p role="alert" class="card">${esc(pmError)}</p>`:''}${pmMode==='edit'?`<form id="pm-edit" class="card"><h2>Edit sessions</h2><p>Changes are saved together. Completed sessions stay unchanged.</p>${pmDraft.map(pmRow).join('')}<div class="row"><button type="button" class="b g" data-pm="new">Add session</button><button class="b">Save changes</button><button type="button" class="b g" data-pm="cancel">Cancel</button></div></form>`:pmMode==='regen'?`<form id="pm-regen" class="card f2"><h2 class="w2">Regenerate schedule</h2><p class="w2">Keep your unfinished topics, but rebuild their dates and study times. Review before saving.</p><label>Start date<input type="date" name="start" min="${ld(new Date())}" value="${ld(new Date())}" required></label><label>Time<input type="time" name="time" value="18:00" required></label><label>Minutes per session<input type="number" name="minutes" min="5" max="240" value="60" required></label><label>Study days<select name="days"><option value="1,2,3,4,5">Weekdays</option><option value="0,6">Weekends</option><option value="0,1,2,3,4,5,6">Every day</option></select></label><button class="b">Preview new schedule</button><button type="button" class="b g" data-pm="cancel">Cancel</button></form>`:`<section class="card"><h2>Manage your schedule</h2><div class="row pm-actions"><button class="b" data-pm="edit">Edit plan</button><button class="b g" data-pm="regen" ${pmPending().length?'':'disabled'}>Regenerate schedule</button><button class="b g" data-pm="add">Add session</button></div>${pmUndo?'<button class="b g" data-pm="undo">Undo last plan change</button>':''}</section><section class="card"><h2>Study sessions</h2>${pmStudy().map(x=>`<div class="pm-item"><div class="g"><b>${esc(x.title)}</b><small>${esc(x.date)} · ${esc(x.time)} · ${+x.minutes||60} min</small></div>${adaptiveFinished(x)?'<span>✓ Completed</span>':`<button class="b g" data-pm="one:${esc(x.id)}">Edit</button>`}</div>`).join('')||'<p>No sessions yet.</p>'}</section><details class="card"><summary>Plan options</summary><p>Clear unfinished sessions to keep your study history, or reset everything to start fresh.</p><div class="row"><button class="b g" data-pm="delete" ${pmPending().length?'':'disabled'}>Delete unfinished sessions</button><button class="b danger" data-pm="reset-all" ${pmStudy().length?'':'disabled'}>Reset all study sessions</button></div></details>`}`;
function pmRead(){const f=document.querySelector('#pm-edit');if(!f)return;pmDraft=Array.from(f.querySelectorAll('fieldset')).map((el,i)=>({...pmDraft[i],title:el.querySelector('[name=title]').value,date:el.querySelector('[name=date]').value,time:el.querySelector('[name=time]').value,minutes:+el.querySelector('[name=minutes]').value,notified:false}))}
function pmNew(){return {id:rid(),title:'',date:ld(new Date()),time:'18:00',minutes:60,type:'Study session',source:'manual',reminder:15,notified:false}}
function pmCommit(rows,ids){if(ids.some(id=>!s.events.some(x=>x.id===id&&!adaptiveFinished(x)))){pmError='The plan changed. Cancel and reopen it.';render();return}const error=pmCheck(rows,ids);if(error){pmError=error;render();return}pmUndo={old:s.events.filter(x=>ids.includes(x.id)).map(x=>({...x})),added:rows.map(x=>x.id)};if(!a35Save(s.events.filter(x=>!ids.includes(x.id)).concat(rows))){pmUndo=null;return}pmMode='list';pmError='';render();toast('Study plan updated')}
V.Calendar=()=>planCal().replace('>Create study plan</button>',pmStudy().length?'>Manage study plan</button>':'>Create study plan</button>').replace(pmStudy().length?'data-a="go:Planner">Manage study plan':'__none__','data-a="go:PlanManager">Manage study plan').replace(/<details class="flow-reset">[\s\S]*?<\/details>/,'');
V.Planner=()=>pmStudy().length?`<section class="card"><h2>You already have a study plan</h2><p>Edit or regenerate your existing schedule instead of creating duplicates.</p><button class="b" data-a="go:PlanManager">Manage study plan</button></section>`:planBase();

function nowraResetConfirm(count){return new Promise(resolve=>{
 if(document.querySelector('.nowra-reset-overlay')){resolve(false);return;}
 const previous=document.activeElement, overlay=document.createElement('div');overlay.className='nowra-reset-overlay';
 overlay.innerHTML=`<section class="nowra-reset-dialog" role="alertdialog" aria-modal="true" aria-labelledby="nowra-reset-title" aria-describedby="nowra-reset-desc"><div class="nowra-reset-symbol">${I('trash')}</div><h2 id="nowra-reset-title">Reset study plan?</h2><p id="nowra-reset-desc">Remove all ${count} study sessions, including completed sessions. Your career progress, certifications, quizzes and other calendar events will stay.</p><div class="nowra-reset-actions"><button type="button" data-choice="cancel">Cancel</button><button type="button" data-choice="reset">Reset ${count} sessions</button></div></section>`;
 const finish=value=>{document.removeEventListener('keydown',key,true);overlay.remove();previous?.focus();resolve(value)};
 const key=e=>{if(e.key==='Escape'){e.preventDefault();finish(false)}if(e.key==='Tab'){e.preventDefault();const buttons=overlay.querySelectorAll('button');(document.activeElement===buttons[0]?buttons[1]:buttons[0]).focus()}};
 overlay.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b)finish(b.dataset.choice==='reset');else if(e.target===overlay)finish(false)});document.body.append(overlay);document.addEventListener('keydown',key,true);overlay.querySelector('button').focus();
})}
function nowraResetNotice(count){document.querySelector('.nowra-reset-notice')?.remove();const n=document.createElement('div');n.className='nowra-reset-notice';n.setAttribute('role','status');n.innerHTML=`<span>${count} study sessions removed.</span><button type="button">Undo</button><button type="button" aria-label="Dismiss">×</button>`;const backup=pmUndo;n.children[1].onclick=()=>{if(pmUndo!==backup){n.remove();toast('This reset can no longer be undone.');return}const error=pmCheck(backup.old,backup.added);if(error){toast(error);return}s.events=s.events.concat(backup.old);pmUndo=null;save();render();n.remove();toast('Study plan restored')};n.children[2].onclick=()=>n.remove();document.body.append(n);setTimeout(()=>n.remove(),12000)}
document.addEventListener('click',async e=>{let b=e.target.closest('[data-pm]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();let [a,v]=b.dataset.pm.split(':');if(a==='add'&&page==='Calendar')page='PlanManager';pmError='';if(a==='edit'||a==='one'||a==='add'){pmDraft=(a==='edit'?pmPending():a==='one'?pmPending().filter(x=>x.id===v):[]).map(x=>({...x}));pmIds=pmDraft.map(x=>x.id);if(a==='add')pmDraft.push(pmNew());pmMode='edit'}else if(a==='new'||a==='remove'){pmRead();if(a==='new')pmDraft.push(pmNew());else pmDraft.splice(+v,1)}else if(a==='regen')pmMode='regen';else if(a==='cancel')pmMode='list';else if(a==='reset-all'){const items=pmStudy();if(!items.length)return;if(!await nowraResetConfirm(items.length))return;pmUndo={old:items.map(x=>({...x})),added:[]};s.events=s.events.filter(x=>!isStudyPlanEvent(x));adaptiveUndo=[];calendarResetBackup=null;ed=null;calendarEditing=false;pmDraft=[];pmIds=[];aiDraft=[];pmMode='list';save();render();nowraResetNotice(items.length);return}else if(a==='delete'){if(confirm('Delete all unfinished study sessions? Completed sessions and other events stay.'))pmCommit([],pmPending().map(x=>x.id));return}else if(a==='undo'&&pmUndo){const error=pmCheck(pmUndo.old,pmUndo.added);if(error||s.events.some(x=>pmUndo.added.includes(x.id)&&adaptiveFinished(x))){pmError=error||'Cannot undo completed sessions.';render();return}s.events=s.events.filter(x=>!pmUndo.added.includes(x.id)).concat(pmUndo.old);pmUndo=null;save()}render()},true);
document.addEventListener('submit',e=>{const f=e.target;if(!['pm-edit','pm-regen'].includes(f.id))return;e.preventDefault();e.stopImmediatePropagation();if(f.id==='pm-edit'){pmRead();pmCommit(pmDraft,pmIds);return}const d=new FormData(f),days=String(d.get('days')).split(',').map(Number),rows=pmPending(),ids=rows.map(x=>x.id),busy=s.events.filter(x=>!ids.includes(x.id));let date=String(d.get('start'));pmDraft=[];for(const x of rows){let placed=false;for(let i=0;i<3660;i++){const y={...x,date,time:String(d.get('time')),minutes:+d.get('minutes'),notified:false};date=adaptiveShift(date,1);if(days.includes(plannerDate(y.date).getDay())&&!busy.some(z=>pmOverlap(y,z))){pmDraft.push(y);busy.push(y);placed=true;break}}if(!placed){pmError='Unable to find available dates.';render();return}}pmIds=ids;pmMode='edit';render()},true);

// Final edition: one visible route for each core workflow.
PG.splice(0,PG.length,['Today','home'],['Journey','openbook'],['Calendar','cal'],['Practice','pen'],['More','gear']);
const finalCalendar=V.Calendar, finalJourney=V.Journey, finalProfile=V.Profile, finalCoach=V.Coach;
V.Calendar=()=>`<section class="card final-plan"><div><small>STUDY PLAN</small><h2>${pmStudy().length?pmPending().length+' sessions remaining':'Build your study routine'}</h2><p>${pmStudy().length?(pmStudy().length-pmPending().length)+' completed · '+pmStudy().length+' total':'Create a schedule or add your own sessions.'}</p></div><div class="row"><button class="b" data-a="go:${pmStudy().length?'PlanManager':'Planner'}">${pmStudy().length?'Manage study plan':'Create study plan'}</button>${pmStudy().length?'':'<button class="b g" data-a="go:PlanManager">Add manually</button>'}</div></section>`+finalCalendar().replace(/<button[^>]*data-a="go:(?:Planner|PlanManager)"[^>]*>[^<]*<\/button>/g,'');
V.Journey=()=>finalJourney().replace('>Create study plan</button>',pmStudy().length?'>Manage study plan</button>':'>Create study plan</button>');
V.Profile=()=>finalProfile()+`<section class="card flow-menu"><h2>Learning tools</h2>${[['Growth','bolt','Activity & progress'],['Glory','trophy','Achievements']].map(([p,i,n])=>`<button data-a="go:${p}">${I(i)}<span>${n}</span>${I('right')}</button>`).join('')}<p>Progress is stored locally on this browser. Accounts are local profiles, not cloud accounts.</p></section>`;
V.More=V.Profile;
V.Coach=()=>finalCoach().replace('Add to calendar</button>',pmStudy().length?'Existing plan — manage in Plan</button>':'Add to calendar</button>');


// Unified visible plan actions, no duplicate reset controls.
const smoothCalendar=V.Calendar, smoothManager=V.PlanManager;
function planResetButton(){return `<button type="button" class="b plan-reset" data-pm="reset-all" ${pmStudy().length?'':'disabled'}>${I('trash')} Reset all study sessions</button>`}
V.Calendar=()=>smoothCalendar().replace(/<button[^>]*id="calendar-pro-(?:reset|undo)"[^>]*>[\s\S]*?<\/button>/g,'').replace(/<section class="card final-plan">[\s\S]*?<\/section>/,`<section class="card final-plan smooth-plan"><div><small>STUDY PLAN</small><h2>${pmStudy().length?pmPending().length+' sessions remaining':'Build your study routine'}</h2><p>${pmStudy().length?pmStudy().length+' total sessions':'Create a schedule or add sessions manually.'}</p></div><div class="smooth-actions"><button class="b" data-a="go:${pmStudy().length?'PlanManager':'Planner'}">${pmStudy().length?'Manage study plan':'Create study plan'}</button>${pmStudy().length?planResetButton():'<button class="b g" data-pm="add">Add session manually</button>'}${pmUndo?'<button class="b g" data-pm="undo">Undo last plan change</button>':''}</div></section>`);
V.PlanManager=()=>smoothManager().replace(/<details class="card"><summary>Plan options<\/summary>[\s\S]*?<\/details>/,`<section class="card smooth-plan"><h2>Plan options</h2><p>Reset removes every study session, not your career progress or other events.</p><div class="smooth-actions"><button class="b g" data-pm="delete" ${pmPending().length?'':'disabled'}>Delete unfinished sessions</button>${planResetButton()}</div></section>`);

// Modern mobile presentation layer; existing storage and actions remain intact.
const modernTodayBase=V.Today;
V.Today=()=>{const pct=Math.max(0,Math.min(100,Number(roadmapPercent())||0));let h=modernTodayBase();return h.replace('<section class="flow-hero">',`<section class="modern-career"><div><small>ACTIVE CAREER</small><h2>${esc(s.goal)}</h2><p>Roadmap progress</p><button class="b" data-a="go:Journey">Continue learning →</button></div><div class="modern-ring" style="--pct:${pct}%" aria-label="${pct}% career progress"><b>${pct}%</b></div></section><section class="flow-hero">`)};
const modernPracticeBase=V.Practice;
V.Practice=()=>modernPracticeBase().replace(/<section class="card flow-menu"><h2>More ways to practice<\/h2>[\s\S]*?<\/section>/,`<h2 class="modern-title">Practice your skills</h2><div class="modern-practice">${[['SkillQuiz','check','Knowledge quizzes','Review what you know'],['Arena','trophy','Timed challenge','Challenge yourself'],['Portfolio','target','Portfolio projects','Build practical experience']].map(([p,i,n,d])=>`<button class="card" data-a="go:${p}">${I(i,24)}<strong>${n}</strong><small>${d}</small></button>`).join('')}</div>`);
// A profile shortcut is available on every mobile screen without adding a sixth tab.



// Unified Plan screen, using the same components as Today and Practice.
V.Calendar=()=>{const y=month.getFullYear(),m=month.getMonth(),total=pmStudy().length,done=total-pmPending().length,pct=total?Math.round(done/total*100):0;const events=calendarEvents().filter(x=>x.date.startsWith(ld(new Date(y,m,1)).slice(0,7)));const selected=events.filter(x=>x.date===sel);const cells=Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>{const d=ld(new Date(y,m,i+1)),scheduled=events.filter(x=>x.date===d),n=scheduled.length;return `<button class="plan-day ${d===sel?'chosen':''} ${d===ld(new Date())?'current':''}" data-a="day:${d}" aria-pressed="${d===sel}" aria-label="${calendarLabel(d)}, ${n} events"><b>${i+1}</b><span class="plan-event-stack">${scheduled.slice(0,2).map(x=>`<span class="plan-event ${adaptiveFinished(x)?'finished':isStudyPlanEvent(x)?'study':'other'}" title="${esc(x.title)}">${adaptiveFinished(x)?'✓ ':''}${esc(x.title||'Session')}</span>`).join('')}${n>2?`<span class="plan-more">+${n-2} more</span>`:''}</span></button>`}).join('');return `<div class="unified-plan"><header class="head"><div><small>YOUR TIME / YOUR FUTURE</small><h1>Calendar<span class="verse-dot">.</span></h1><p>Make time for your next move.</p></div></header><section class="card plan-board"><div class="plan-month"><button class="b g" data-wheel-month="-1" aria-label="Previous month">${I('left')}</button><h2>${month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h2><button class="b g" data-wheel-month="1" aria-label="Next month">${I('right')}</button></div><div class="plan-tools"><div class="chips"><button class="${calendarView==='month'?'on':''}" data-a="calview:month">Month</button><button class="${calendarView==='agenda'?'on':''}" data-a="calview:agenda">Agenda</button></div><button class="b g" data-a="mt">Today</button></div><div class="plan-filter"><select id="calendar-filter" aria-label="Filter events">${[['all','All events'],['study','Study plan'],['manual','Other events']].map(([v,l])=>`<option value="${v}" ${calendarFilter===v?'selected':''}>${l}</option>`).join('')}</select><label class="plan-jump">Jump to date<input type="date" id="unified-jump" value="${sel}" aria-label="Jump to date"></label></div>${calendarView==='month'?`<div class="plan-grid-new">${['S','M','T','W','T','F','S'].map(d=>`<small>${d}</small>`).join('')}${'<span></span>'.repeat(new Date(y,m,1).getDay())}${cells}</div>`:''}<p class="plan-caption">${events.length} scheduled this month · ${events.filter(x=>x.lessonDone).length} completed</p><div class="plan-legend"><span class="study">Study</span><span class="other">Other event</span><span class="finished">Completed</span></div></section><div class="plan-agenda-head"><div><small>YOUR SCHEDULE</small><h2>${calendarView==='month'?calendarLabel(sel):'Monthly agenda'}</h2>${calendarView==='month'?`<p class="plan-day-summary">${selected.length} sessions · ${selected.reduce((a,x)=>a+(Number(x.minutes)||60),0)} min planned</p>`:''}</div><button class="b" data-a="calendaradd">+ Event</button></div>${calendarView==='month'?`<section class="card plan-agenda">${selected.map(calendarItem).join('')||'<p>No sessions scheduled. Make room for your next mission.</p>'}</section>`:monthAgenda(events)}${calendarEditor()}<section class="modern-career"><div><small>STUDY MISSION</small><h2>${total?pmPending().length+' sessions left':'Build your routine'}</h2><p>${done} of ${total} sessions complete</p><button class="b" data-a="go:${total?'PlanManager':'Planner'}">${total?'Manage study plan':'Create study plan'} →</button></div><div class="modern-ring" style="--pct:${pct}%"><b>${pct}%</b></div></section><section class="card flow-menu"><h2>Plan controls</h2><button data-pm="add">${I('pen')}<span><strong>Add study session</strong><small>Build your own schedule</small></span>${I('right')}</button>${total?planResetButton():''}${pmUndo?'<button class="b g" data-pm="undo">Undo last plan change</button>':''}</section></div>`};
document.addEventListener('change',e=>{if(e.target.id==='unified-jump'&&e.target.value){sel=e.target.value;month=new Date(sel+'T12:00');render()}});
// Track actual screen transitions, not ordinary rerenders.
const nowraBackStack=[];let nowraLastPage=page,nowraReturning=false;
const nowraOriginalRender=render;
render=function(){if(page!==nowraLastPage){if(!nowraReturning)nowraBackStack.push(nowraLastPage);nowraLastPage=page;}nowraOriginalRender();const w=document.querySelector('#main>.w');if(w&&(nowraBackStack.length||page!=='Today')){const b=document.createElement('button');b.type='button';b.className='app-back';b.setAttribute('aria-label','Go back to previous screen');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg> Back';b.addEventListener('click',()=>{nowraReturning=true;page=nowraBackStack.pop()||'Today';try{render();window.scrollTo(0,0)}finally{nowraReturning=false}});w.prepend(b);}};

V.Practice=()=>`<div class="lab-home"><header class="lab-heading"><small>NOWRA / PRACTICE LAB</small><h1>Learn by doing.</h1><p>${esc(s.goal)} · Training workspace</p></header><section class="lab-quiz"><small>01 / KNOWLEDGE CHECK</small><h2>Quiz Arena</h2><p>Review what you know at your own pace or challenge yourself against the clock.</p><div class="lab-actions"><button data-a="go:SkillQuiz">Review questions <span>→</span></button><button data-a="go:Arena">Timed quiz <span>→</span></button></div></section><section class="lab-section"><small>02 / HANDS-ON TRAINING</small><h2>Hands-on labs</h2><p>Choose a tool for your active career.</p><div class="lab-resources">${(rolePractice[s.goal]||[]).map((id,i)=>{const [name,type,desc,url]=practiceResources[id];return `<article class="lab-resource"><div class="lab-number">${String(i+1).padStart(2,'0')}</div><div><small>${esc(type)}</small><h3>${esc(name)}</h3><p>${esc(desc)}</p>${officialLink('Launch lab',url)}</div></article>`}).join('')||'<p>No labs listed for this career yet.</p>'}</div><p class="lab-note">External platforms may require an account or payment. Use only authorized training environments.</p></section><section class="lab-section"><small>03 / APPLY YOUR SKILLS</small><h2>Build projects</h2><p>Document your work, skills and results in your personal project portfolio.</p><button class="lab-primary" data-a="go:Portfolio">Open project workspace →</button></section></div>`;
const labPreviousMore=V.More;

// Consolidated Today and Practice entry points.
V.Today=()=>{const pct=Math.max(0,Math.min(100,Number(roadmapPercent())||0));return modernTodayBase().replace(/<section class="flow-hero">[\s\S]*?<\/section>/,`<section class="modern-career simple-career"><div><small>ACTIVE CAREER</small><h2>${esc(s.goal)}</h2><p>Roadmap progress</p><button class="b" data-a="go:Journey">Continue learning →</button></div><div class="modern-ring" style="--pct:${pct}%" aria-label="${pct}% career progress"><b>${pct}%</b></div></section>`).replace(/<div class="flow-progress">[\s\S]*?<\/div>/,'');};
V.Practice=()=>`<div class="lab-home simple-practice"><header class="lab-heading"><h1>Practice</h1><p>${esc(s.goal)}</p></header><section class="lab-quiz"><h2>Quiz Arena</h2><p>Five questions · 15 seconds each · Earn XP</p><button data-a="go:Arena">Start quiz <span>→</span></button></section><section class="lab-section"><h2>Hands-on labs</h2><div class="lab-resources">${(rolePractice[s.goal]||[]).map(id=>{const [name,type,desc,url]=practiceResources[id];return `<article class="lab-resource"><div><h3>${esc(name)}</h3><p>${esc(desc)}</p>${officialLink('Open lab',url)}</div></article>`}).join('')||'<p>No labs listed for this career yet.</p>'}</div><p class="lab-note">External labs may require an account or payment. Use authorized training environments only.</p></section></div>`;
V.More=()=>labPreviousMore()+`<section class="card"><h2>Career preparation</h2><button class="b g" data-a="go:Portfolio">Project portfolio</button><button class="b g" data-a="go:SkillQuiz">Self-paced review</button></section>`;
const refinedRender=render;render=function(){refinedRender();const strip=document.querySelector(".date-scale"),active=strip?.querySelector(".chosen");if(active)strip.scrollLeft=active.offsetLeft-strip.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;};

// Unified visual identity and direct feature access.
const accessLinks=(items)=>`<div class="direct-grid">${items.map(([p,i,n])=>`<button type="button" data-a="go:${p}">${I(i,22)}<span>${n}</span></button>`).join('')}</div>`;
// Experience edition: one workspace per feature, shared navigation.
const uxToday=V.Today, uxLearn=V.Journey, uxCalendar=V.Calendar, uxPractice=V.Practice;
PG.splice(0,PG.length,['Today','home'],['Journey','openbook'],['Calendar','cal'],['Practice','pen'],['More','more']);
const uxGroups=[['Journey','Certs','Careers','Roadmap','Goals','LearningDetails'],['Calendar','Planner','PlanManager','Adaptive'],['Practice','Arena','SkillQuiz','Training'],['Profile','Growth','Glory','Settings','More','Academic','Discover','Application','Community','Decision','Openings','Partners','Knowledge','Mentor','MentorExam','Focus','DiscoverOriginal','AcademicOriginal','Portfolio','AuraNotifications','AuraPreferences']];
const uxTabs=[ [['Journey','Roadmap'],['Certs','Certifications'],['Careers','Careers']], [['Calendar','Calendar'],['Planner','Study plan']], [['Practice','Labs'],['Arena','Quiz'],['SkillQuiz','Review'],['Portfolio','Projects'],['Interview','Interview']], [['Profile','Account'],['Growth','Progress'],['Glory','Awards'],['Settings','Settings'],['More','Other tools']] ];
V.Today=()=>uxToday().replace('<p>One step closer to your goal.</p>','').replace('<p>Roadmap progress</p>','');
V.Journey=()=>uxLearn();
V.Practice=()=>uxPractice();
render=function(){nowraOriginalRender();const w=document.querySelector('#main>.w');const g=uxGroups.findIndex(x=>x.includes(page));const nav=document.querySelector('#nav');if(w&&g>=0&&g<3){const bar=document.createElement('div');bar.className='ux-tabs';bar.setAttribute('aria-label','Workspace navigation');bar.innerHTML=uxTabs[g].map(([p,n])=>{const dest=p;return `<button type="button" data-a="go:${dest}" class="${page===dest?'selected':''}" ${page===dest?'aria-current="page"':''}>${n}</button>`}).join('');w.prepend(bar)}if(w&&g<0&&page!=='Today'){const back=document.createElement('button');back.className='app-back';back.dataset.a='go:Today';back.textContent='← Home';w.prepend(back)}const header=document.querySelector('#topProfile');if(header){header.setAttribute('aria-label','Profile');header.title='Profile';header.innerHTML=I('user',24);header.onclick=null}const strip=document.querySelector('.date-scale'),active=strip?.querySelector('.chosen');if(active)strip.scrollLeft=active.offsetLeft-strip.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;};
const premiumIcons={"Academic": "M22 10 12 5 2 10l10 5 10-5v6 M6 12v5c3 3 9 3 12 0v-5", "Decision": "M6 3v12 M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M18 9c0 6-4 9-9 9", "Discover": "M9 3 11 9 17 11 11 13 9 19 7 13 1 11 7 9 9 3 M19 2v6 M16 5h6", "Application": "M6 3h9l4 4v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2 M8 10h7 M8 14h5", "Community": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M22 21v-2a4 4 0 0 0-3-4 M16 3a4 4 0 0 1 0 8", "Partners": "M2 5l4 1 4-2 4 2 4-1 4 2-2 9-3 2-5-5-2 2-4-4 M2 5v9l4 2 5 5 3-1 2-2 M10 4l-4 6 3 2 4-3 6 6", "Mentor": "M3 3h13v10H7l-4 4z M19 8h2v13l-4-4h-7v-2", "Knowledge": "M3 20v-4 M9 20V9 M15 20V4 M21 20V12", "MentorExam": "M7 4H5v17h14V4h-2 M8 2h8v5H8z M8 13l3 3 5-6"};

document.addEventListener('click',e=>{if(e.target.closest('#topProfile')){e.preventDefault();e.stopImmediatePropagation();page='Profile';render();window.scrollTo(0,0)}},true);

// Accessible foreground/background pairs are defined by the shared UI theme.

const toolCatalog=[['Academic','Academic Navigator','Explore transfer pathways and education options.','Education'],['Discover','Opportunities','Browse sample scholarships and internships.','Career'],['Application','Applications','Draft an application using your experience.','Career'],['Decision','Decision simulator','Compare education or career choices.','Education'],['Community','Community','Explore sample learning groups.','Connections'],['Partners','Study partners','Save your study partner preferences.','Connections'],['Mentor','Mentor','Prepare a local mentorship request.','Connections'],['Knowledge','Knowledge progress','Review your assessment history.','Learning'],['MentorExam','Exam preparation','Practice a Linux mentor assessment.','Learning']];
V.More=()=>`<header class="head premium-tools-head"><div><h1>Other tools</h1></div></header><div class="tool-search premium-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg><input aria-label="Search tools" id="toolSearch" type="search" placeholder="Find a tool"></div>${['Education','Career','Connections','Learning'].map(group=>`<section class="tool-group premium-group" data-group="${group}"><h2>${group}</h2><div class="premium-tool-grid">${toolCatalog.filter(t=>t[3]===group).map(([id,name])=>`<button type="button" class="tool-entry" data-a="go:${id}"><span class="premium-tool-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${premiumIcons[id]}"/></svg></span><strong>${name}</strong><span class="premium-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 6 6 6-6 6"/></svg></span></button>`).join('')}</div></section>`).join('')}<p class="tool-empty" hidden>No matching tools.</p>`;
document.addEventListener('input',e=>{if(e.target.id!=='toolSearch')return;const scope=e.target.closest('#main, dialog');if(!scope)return;const q=e.target.value.toLowerCase().trim();let count=0;scope.querySelectorAll('.tool-group').forEach(g=>{let n=0;g.querySelectorAll('.tool-entry').forEach(b=>{b.hidden=!(b.textContent+" "+(toolCatalog.find(t=>"go:"+t[0]===b.dataset.a)?.[2]||"")).toLowerCase().includes(q);if(!b.hidden)n++});g.hidden=!n;count+=n});const empty=scope.querySelector('.tool-empty');if(empty)empty.hidden=!!count});
const v15Render=render;let v15Last=null,v15History=[],v15Restoring=false;
function v15Navigate(dest,back=false){if(!V[dest])dest='Today';v15Restoring=back;page=dest;try{render();window.scrollTo(0,0);document.querySelector('#main')?.scrollTo(0,0)}finally{v15Restoring=false}}
render=function(){if(v15Last!==null&&page!==v15Last&&!v15Restoring){v15History.push(v15Last);if(v15History.length>80)v15History.shift()}v15Last=page;v15Render();const w=document.querySelector('#main>.w');if(!w)return;w.querySelectorAll(':scope > .app-back').forEach(b=>b.remove());if(toolCatalog.some(t=>t[0]===page)){const tabs=w.querySelector('.ux-tabs');if(tabs)tabs.remove();const link=document.createElement('button');link.className='tool-parent';link.type='button';link.dataset.return='tools';link.textContent='Other tools';/* directory reachable through history */} };
document.addEventListener('click',e=>{const b=e.target.closest('[data-return]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const a=b.dataset.return;if(a==='back')v15Navigate(v15History.pop()|| (toolCatalog.some(t=>t[0]===page)?'More':'Today'),true);else if(a==='home'){v15History=[];v15Navigate('Today',true)}else v15Navigate('More')},true);

const moreDirectory=V.More;V.More=()=>moreDirectory()+`<section class="card flow-menu"><h2>Personal</h2>${[['Focus','bolt','Focus timer']].map(([p,i,n])=>`<button data-a="go:${p}">${I(i)}<span>${n}</span>›</button>`).join('')}</section>`;
const lastRender=render;render=function(){lastRender();aiQuick.hidden=page==='Coach'; if(!aiQuick.isConnected) document.body.append(aiQuick);};

// Explicit career selection workflow; browsing never changes the active goal.
let goalChoosing=false, goalConfirm=false, goalCerts=false;
const originalCareerView=V.Careers, originalCareerPreview=careerPreviewView;
careerPreviewView=function(){
 if(!goalChoosing)return originalCareerPreview();
 if(!careerPreview)return '<section class="card"><h2>Choose a career</h2><p>Select a role above to preview its roadmap and certifications.</p></section>';
 const name=careerPreview;
 const controls=`<div class="row future-actions"><button class="b g" data-a="goalroadmap">Roadmap</button><button class="b g" data-a="goalcerts">Certifications</button><button class="b g" data-a="goalresults">Back to careers</button></div>`;
 const action=name===s.goal?'<p>This is your current goal.</p>':`<button class="b" data-a="goalconfirm">Choose ${esc(name)}</button>`;
 const confirmation=goalConfirm?`<section class="card" role="group" aria-label="Confirm career change"><h2>Change your career goal?</h2><p>${esc(s.goal)} → ${esc(name)}</p><p>Your existing roadmap progress, certifications and study sessions will be kept. You can return to your previous career later.</p><div class="row"><button class="b g" data-a="goalreject">Keep current goal</button><button class="b" data-a="goalapply">Confirm change</button></div></section>`:'';
 let preview=goalCerts?`<section class="card"><h2 id="preview-title" tabindex="-1">${esc(name)} certifications</h2>${controls}${credentialMap(name).replace(/<button\b[^>]*data-a="(?:cert|certtask):[^"]*"[^>]*>.*?<\/button>/g,'')}${action}</section>`:originalCareerPreview().replace(/<div class="row future-actions">[\s\S]*?<\/div>/,controls+action);
 return confirmation+preview;
};
V.Careers=function(){let view=originalCareerView();if(!goalChoosing)return view;return view.replace(/<div class="head">[\s\S]*?<\/div>\s*<div class="future-split">/,`<div class="head"><div><h1>Change career goal</h1><p>Current goal: <strong>${esc(s.goal)}</strong></p><p>Explore before choosing. Nothing changes until you confirm.</p></div><button class="b g" data-a="goalcancel">Cancel / Close</button></div><div class="future-split">`).replace(/<details class="card future-custom">[\s\S]*?<\/details>/,'');};
function refreshGoalPreview(){const el=$('#career-preview');if(el){el.innerHTML=careerPreviewView();el.scrollIntoView({block:'start',behavior:'auto'});}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='goalopen'){e.preventDefault();e.stopImmediatePropagation();goalChoosing=true;goalConfirm=false;goalCerts=false;careerPreview='';careerSearch='';careerCategory='';page='Careers';render();window.scrollTo(0,0);return;}
 if(!goalChoosing)return;
 if(a.startsWith('careerpreview:')){goalConfirm=false;goalCerts=false;return;}
 if(a.startsWith('go:')||a==='nowraback'){goalChoosing=false;goalConfirm=false;goalCerts=false;return;}
 if(!['goalcancel','goalroadmap','goalcerts','goalresults','goalconfirm','goalreject','goalapply'].includes(a))return;
 e.preventDefault();e.stopImmediatePropagation();
 if(a==='goalcancel'){goalChoosing=false;goalConfirm=false;goalCerts=false;page='Journey';render();window.scrollTo(0,0);return;}
 if(a==='goalresults'){goalConfirm=false;$('#career-search')?.scrollIntoView({block:'center'});$('#career-search')?.focus();return;}
 if(a==='goalapply'){if(!goalConfirm||!careerNames().includes(careerPreview))return;if(chooseCareer(careerPreview)){goalChoosing=false;goalConfirm=false;goalCerts=false;page='Journey';render();window.scrollTo(0,0);toast('Career updated: '+s.goal);}return;}
 if(a==='goalroadmap'||a==='goalcerts'){goalCerts=a==='goalcerts';goalConfirm=false;}
 if(a==='goalconfirm')goalConfirm=true;
 if(a==='goalreject')goalConfirm=false;
 refreshGoalPreview();
},true);

// Unified workspace routing. Existing storage and feature handlers are retained.
const unifiedAliases={Goals:'Journey',Training:'Practice',Adaptive:'Calendar',LearningDetails:'Roadmap'};
const unifiedJourney=V.Journey;
V.Journey=()=>unifiedJourney().replace(/<button class="b g" data-a="go:Certs">Certifications<\/button>/,'')+`<details class="card"><summary>Advanced roadmap tools</summary><p>Career skills, custom phases and task creation.</p><button class="b g" data-a="go:Roadmap">Detailed roadmap tools</button></details><details class="card"><summary>Reset learning progress</summary><p>Reset learning progress without deleting your profile, calendar or personal tasks. Lifetime XP and earned badges stay.</p><div class="row"><button class="b g" data-a="resetgoal">Reset current goal</button><button class="b danger" data-a="resetgoals">Reset all goals</button></div></details>`;
const unifiedPractice=V.Practice;
V.Practice=()=>unifiedPractice().replace(/<section class="lab-quiz">[\s\S]*?<\/section>/,'');
const unifiedCalendar=V.Calendar;
V.Calendar=()=>unifiedCalendar().replace(/<section class="modern-career">[\s\S]*?<\/section>/,'');
const unifiedDiscover=V.Discover;
V.Discover=()=>unifiedDiscover().replace('Existing opportunity explorer & application assistant','Browse career openings');
const unifiedRender=render;
render=function(){
 if(Object.hasOwn(unifiedAliases,page))page=unifiedAliases[page];
 
 if(page==='Roadmap'&&rtab==='cert')page='Certs';
 unifiedRender();
 const w=$('#main>.w');if(!w)return;
 const tabs=w.querySelector('.ux-tabs');
 if(tabs&&page==='Roadmap'){const b=tabs.querySelector('[data-a="go:Journey"]');if(b){b.classList.add('selected');b.setAttribute('aria-current','page')}}
 if(tabs&&goalChoosing&&page==='Careers')tabs.remove();
};
// Connected learning workspace: additive state, compatible with existing profiles.
const conn=()=>s.connected||(s.connected={cert:{},attempts:[],applications:[]});
const certState=t=>conn().cert[t]?.status||(s.certs?.[t]==='done'?'passed':s.certs?.[t]==='plan'?'preparing':'not started');
let connExam='';
const connBtn=(a,t)=>`<button type="button" class="b g" data-conn="${esc(a)}">${esc(t)}</button>`;
const connMap=credentialMap;credentialMap=function(role){return connMap(role).replace(/<button class="b g" data-a="cert:([^"]*)">[^<]*<\/button>/g,(_,t)=>`<button class="b g" data-a="cert:${t}">Manage status</button>`);};
function connDialog(title){const old=document.getElementById('conn-dialog');old?.remove();const d=document.createElement('dialog');d.id='conn-dialog';d.innerHTML=`<form id="conn-cert-form"><h2>${esc(title)}</h2><label>Status<select name="status">${['not started','preparing','scheduled','passed','retake'].map(x=>`<option ${certState(title)===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Exam or completion date<input type="date" name="date" value="${esc(conn().cert[title]?.date||'')}"></label><label>Credential ID (optional)<input name="credential" value="${esc(conn().cert[title]?.credential||'')}"></label><p>Passing is self-reported; it does not verify a credential.</p><div class="row"><button type="button" class="b g" data-conn="close">Cancel</button><button class="b">Save status</button></div></form>`;document.body.append(d);d.showModal();d.querySelector('form').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));conn().cert[title]=f;s.certs=s.certs||{};s.certs[title]=f.status==='passed'?'done':f.status==='not started'?'':'plan';save();d.remove();render();};d.addEventListener('close',()=>d.remove());}
const connTitles=()=>[...new Set([...Object.keys(s.certs||{}),...Object.keys(conn().cert)])].filter(t=>certState(t)!=='not started');
V.MentorExam=()=>panel('Exam preparation','Your certification study workspace. Practice is not an official exam.',`<div class="row">${connBtn('certs','Certification center')}${connBtn('knowledge','Knowledge progress')}</div>${connTitles().map(t=>{const r=Object.values(issuerResources).find(x=>x[1]===t);return `<section class="card"><h3>${esc(t)}</h3><p>${esc(certState(t))} ${esc(conn().cert[t]?.date||'')}</p><p>${esc(r?.[3]||'Review official exam objectives and practice relevant skills.')}</p>${r?officialLink('Official objectives / issuer',r[4]):''}<div class="row">${connBtn('prep:'+t,'Practice career quiz')}${connBtn('status:'+t,'Manage status')}</div><p>Quiz results measure general career practice, not certification readiness.</p></section>`}).join('')||'<p>Choose a certification and set its status to preparing to begin.</p>'}`);
const oldArenaFinish=arenaFinish;arenaFinish=function(){if(arena&&!arena.finished){conn().attempts.push({date:new Date().toISOString(),goal:arena.scope||s.goal,cert:connExam,score:arena.score,total:arena.questions.length});connExam='';save();}return oldArenaFinish();};
V.Knowledge=()=>{const a=conn().attempts.filter(x=>x.goal===s.goal),n=a.reduce((v,x)=>v+x.total,0),c=a.reduce((v,x)=>v+x.score,0);return panel('Knowledge progress',esc(s.goal)+' · Evidence from completed practice and self-reported credentials',`<div class="row">${connBtn('exams','Exam preparation')}${connBtn('quiz','Practice quiz')}</div><h3>Quiz accuracy: ${n?Math.round(c/n*100)+'%':'Not assessed'}</h3><div class="bar"><i style="width:${n?c/n*100:0}%"></i></div><p>${a.length} completed quizzes · ${c}/${n} correct · ${roadmapPercent()}% roadmap complete</p><h3>Certification evidence</h3>${connTitles().map(t=>`<p>${esc(t)} — ${esc(certState(t))}</p>`).join('')||'<p>No tracked credentials yet.</p>'}<h3>Recent practice</h3>${a.slice(-10).reverse().map(x=>`<p>${esc(x.date.slice(0,10))} · ${x.score}/${x.total} ${x.cert?'· Preparation context: '+esc(x.cert):''}</p>`).join('')||'<p>Complete a quiz to build your history.</p>'}<p>Credentials, roadmap completion and quiz accuracy are separate evidence, not a fabricated mastery score.</p>`);};
V.Decision=()=>panel('Decision simulator','Compare career or education choices using your own estimates and priorities.',`<form id="conn-decision"><div class="conn-grid">${[1,2].map(i=>`<section><h3>Option ${i}</h3><label>Name<input required name="name${i}"></label><label>Months to finish<input required type="number" min="1" name="months${i}"></label><label>Total cost ($)<input required type="number" min="0" name="cost${i}"></label><label>Expected monthly income after completion ($)<input required type="number" min="0" name="income${i}"></label><label>Personal fit (0–10)<input required type="number" min="0" max="10" name="fit${i}"></label></section>`).join('')}</div><h3>Your priorities (0–10)</h3>${['cost','months','income','fit'].map(x=>`<label>${x}<input type="number" name="w${x}" min="0" max="10" value="5" required></label>`).join('')}<button class="b">Compare impact</button></form><div id="conn-result" aria-live="polite"></div>`);
V.Application=()=>panel('Application assistance','Prepare a tailored draft, track requirements and manage deadlines locally.',`<form id="conn-application"><label>Role or opportunity<input required name="role"></label><label>Organization<input required name="org"></label><label>Deadline<input type="date" name="date"></label><label>Requirements<textarea required name="requirements"></textarea></label><label>Your actual experience and evidence<textarea required name="experience"></textarea></label><label>Missing requirements / next steps<textarea name="gaps"></textarea></label><button class="b">Save application & draft</button></form>${conn().applications.map((a,i)=>`<section class="card"><h3>${esc(a.role)} · ${esc(a.org)}</h3><p>Deadline: ${esc(a.date||'Not set')}</p><label>Status<select data-app-index="${i}">${['Draft','Ready','Submitted','Interview','Closed'].map(x=>`<option ${a.status===x?'selected':''}>${x}</option>`).join('')}</select></label><p>Requirements: ${esc(a.requirements)}</p><p>Next steps: ${esc(a.gaps||'Review requirements')}</p><label>Editable draft<textarea data-app-draft="${i}">${esc(a.draft)}</textarea></label></section>`).join('')}<p>Drafts are local templates, not automatically submitted or verified.</p>`);
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-app-index]')){conn().applications[Number(t.dataset.appIndex)].status=t.value;save();}if(t.matches('[data-app-draft]')){conn().applications[Number(t.dataset.appDraft)].draft=t.value;save();}});
document.addEventListener('submit',e=>{if(!['conn-decision','conn-application'].includes(e.target.id))return;e.preventDefault();const f=Object.fromEntries(new FormData(e.target));if(e.target.id==='conn-application'){conn().applications.push({...f,status:'Draft',draft:`Dear ${f.org} team,\nI am applying for ${f.role}. My relevant experience is ${f.experience}. I would welcome the opportunity to discuss how my experience meets your requirements. Thank you for your consideration.`});save();render();return;}const keys=['cost','months','income','fit'],v=[1,2].map(i=>Object.fromEntries(keys.map(k=>[k,Number(f[k+i])]))),w=keys.reduce((n,k)=>n+Number(f['w'+k]),0);if(!w){$('#conn-result').textContent='Choose at least one priority.';return;}const scores=v.map(o=>keys.reduce((n,k)=>{const lo=Math.min(...v.map(x=>x[k])),hi=Math.max(...v.map(x=>x[k]));let z=hi===lo?.5:(o[k]-lo)/(hi-lo);if(['cost','months'].includes(k)&&hi!==lo)z=1-z;return n+z*Number(f['w'+k]);},0)/w*100);$('#conn-result').innerHTML=`<h3>Estimated impact</h3>${scores.map((x,i)=>`<p>${esc(f['name'+(i+1)])}: ${Math.round(x)}/100 weighted preference</p><div class="bar"><i style="width:${x}%"></i></div>`).join('')}<p>Option 2 minus option 1: ${v[1].months-v[0].months} months, $${v[1].cost-v[0].cost} cost, $${v[1].income-v[0].income}/month income.</p><p>${scores[0]===scores[1]?'Tie':esc(f['name'+(scores[0]>scores[1]?1:2)])+' better matches your stated priorities'}. Scores compare only these two options; income is an estimate, not a forecast.</p>`;});
document.addEventListener('click',e=>{const b=e.target.closest('[data-conn],[data-a^="cert:"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(b.dataset.a?.startsWith('cert:')){connDialog(b.dataset.a.slice(5));return;}const a=b.dataset.conn;if(a==='close'){document.getElementById('conn-dialog')?.close();return;}if(a.startsWith('status:')){connDialog(a.slice(7));return;}if(a.startsWith('prep:')){connExam=a.slice(5);page='Arena';}else{connExam='';page=({certs:'Certs',knowledge:'Knowledge',exams:'MentorExam',quiz:'Arena'})[a]||page;}render();window.scrollTo(0,0);},true);


IP.bell='<path d="M18 8a6 6 0 0 0-12 0c0 5-1.5 7-3 9h18c-1.5-2-3-4-3-9Z"/><path d="M10 21a2.3 2.3 0 0 0 4 0"/>';
const auraPrefs=()=>{s.aura=Object.assign({device:false,inapp:true,email:false,time:'08:00',daily:true,sessions:true,deadlines:true,seen:{}},s.aura||{});return s.aura};
function syncProfileNotifications(){
 const unread=s.alerts.filter(x=>!x.read).length;
 const profile=document.getElementById('topProfile');
 if(profile){
  profile.setAttribute('aria-label',unread?`Profile, ${unread} unread notification${unread===1?'':'s'}`:'Profile');
  profile.title=unread?`Profile · ${unread} unread notification${unread===1?'':'s'}`:'Profile';
  profile.querySelector('.profile-alert-dot')?.remove();
  if(unread)profile.insertAdjacentHTML('beforeend','<span class="profile-alert-dot" aria-hidden="true"></span>');
 }
 const notifications=document.querySelector('#main[data-page="Profile"] [data-a="go:AuraNotifications"]');
 if(notifications){
  const detail=notifications.querySelector('small');
  if(detail)detail.textContent=unread?`${unread} unread notification${unread===1?'':'s'}`:'No unread notifications';
 }
}
const auraRender=render;render=function(){auraRender();syncProfileNotifications()};
V.AuraPreferences=()=>{const p=auraPrefs();return `<header class="head"><div><h1>Notification settings</h1><p>Choose how and when NOWRA reminds you.</p></div></header><section class="card aura-panel"><h2>Reminder preferences</h2><form id="aura-form">${[['inapp','In-app alerts'],['device','Device notifications'],['email','Email reminders'],['daily','Daily task reminders'],['sessions','Study sessions'],['deadlines','Exam and application deadlines']].map(([k,t])=>`<label class="aura-option"><span>${t}</span><input type="checkbox" name="${k}" ${p[k]?'checked':''}></label>`).join('')}<label>Daily reminder time<input type="time" name="time" required value="${esc(p.time)}"></label><button class="b">Save preferences</button></form><p id="aura-status">Device alerts require permission and an open app. Email requires the Windows server and SMTP setup.</p></section>`;};
V.AuraNotifications=()=>`<header class="head"><div><h1>Notifications</h1><p>${s.alerts.filter(x=>!x.read).length} unread</p></div></header><section class="card aura-panel"><div class="between"><h2>Inbox</h2><button class="b g" id="aura-read">Mark all read</button></div>${s.alerts.slice().reverse().map(x=>`<div class="aura-message"><b>${x.read?'':'<span class="aura-unread" aria-label="Unread"></span>'}${esc(x.title)}</b><small>${esc(x.when||'')}</small><button class="b g" data-aura-open="${s.alerts.indexOf(x)}" data-a="go:${['Today','Calendar','MentorExam','Application'].includes(x.dest)?x.dest:'Calendar'}">Open</button></div>`).join('')||'<p>No notifications yet.</p>'}</section>`;

const auraSettingsBase=V.Settings;V.Settings=()=>auraSettingsBase().replace('<section class="card pref-section" aria-labelledby="pref-data">',`<section class="card pref-section"><div class="pref-heading"><h2>${I('bell',20)} Notifications</h2></div>${settingsLink('AuraPreferences','bell','Notification settings','Daily reminders, device alerts and email')}</section><section class="card pref-section" aria-labelledby="pref-data">`);
function auraDevice(t,b,id,dest){try{if(!window.NOWRA_DEMO&&auraPrefs().device&&Notification.permission==='granted'){const n=new Notification(t,{body:b,tag:id});n.onclick=()=>{window.focus();page=dest;render();n.close()}}}catch{}}
function auraCandidates(){const p=auraPrefs(),day=ld(new Date()),out=[];const add=(id,title,body,due,dest)=>{if(Number.isFinite(due))out.push({id,title,body,due,dest})};const tasks=s.tasks.filter(x=>!x.d),events=s.events.filter(x=>x.date===day&&!adaptiveFinished(x));if(p.daily&&(tasks.length||events.length))add('daily:'+day,'Your daily tasks',`${tasks.length} unfinished tasks · ${events.length} study sessions`,Date.parse(day+'T'+p.time),'Today');if(p.sessions)for(const t of tasks.filter(t=>t.time))add('task:'+t.id+':'+day+':'+t.time,'Task reminder: '+t.t,t.time,Date.parse(day+'T'+t.time),'Today');if(p.sessions)for(const x of s.events.filter(x=>!adaptiveFinished(x)))add('session:'+x.id+':'+x.date+':'+x.time,'Study session: '+x.title,x.date+' '+x.time,Date.parse(x.date+'T'+x.time)-(Number(x.reminder)||0)*60000,'Calendar');if(p.deadlines){for(const [t,r] of Object.entries(conn().cert))if(r.status==='scheduled'&&r.date)add('exam:'+t+':'+r.date,'Exam approaching: '+t,r.date,Date.parse(r.date+'T09:00')-86400000,'MentorExam');for(const a of conn().applications)if(a.date&&['Draft','Ready'].includes(a.status))add('application:'+a.org+':'+a.role+':'+a.date,'Application deadline',String(a.role||'Review your application')+' · '+a.date,Date.parse(a.date+'T09:00')-86400000,'Application');}return out.filter(x=>x.due>Date.now()-86400000&&x.due<Date.now()+31*86400000)}
let auraSync=0;function checkAura(){const p=auraPrefs(),now=Date.now(),items=auraCandidates();let changed=false;for(const k of Object.keys(p.seen)){if(p.seen[k]<now-45*86400000){delete p.seen[k];changed=true}}for(const x of items){if(x.due>now||p.seen[x.id]||(!p.inapp&&!p.device))continue;p.seen[x.id]=now;changed=true;if(p.inapp)s.alerts.push({title:x.title,when:x.body,read:false,dest:x.dest});if(p.inapp)toast(x.title+' · '+x.body);auraDevice(x.title,x.body,x.id,x.dest);}if(changed){save();syncProfileNotifications();if(page==='AuraNotifications'&&!document.activeElement?.closest('form'))render();}if(location.protocol.startsWith('http')&&now-auraSync>30000){auraSync=now;fetch('/api/reminders/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({enabled:p.email,items:p.email?items:[]})}).then(r=>{if(!r.ok)throw Error('sync');return r.json()}).then(r=>{const el=document.getElementById('aura-status');if(el&&p.email)el.textContent=r.configured?'Email scheduler connected. Delivery requires a running server.':'Email is not configured on the server.'}).catch(()=>{auraSync=0;const el=document.getElementById('aura-status');if(el&&p.email)el.textContent='Email scheduler unavailable. NOWRA will retry.'});}}
document.addEventListener('submit',async e=>{if(e.target.id!=='aura-form')return;e.preventDefault();e.stopImmediatePropagation();const f=new FormData(e.target),p=auraPrefs();for(const k of ['inapp','device','email','daily','sessions','deadlines'])p[k]=f.has(k);p.time=f.get('time');if(p.device){try{await Promise.resolve('unavailable in this demo')}catch{}}save();auraSync=0;checkAura();render();toast('Notification preferences saved');},true);
document.addEventListener('click',async e=>{const open=e.target.closest('[data-aura-open]');if(open){const item=s.alerts[Number(open.dataset.auraOpen)];if(item){item.read=true;save();}}if(e.target.closest('#aura-read')){s.alerts.forEach(x=>x.read=true);save();render()}},true);
checkReminders=checkAura;

V.Openings=()=>`<header class="head"><div><h1>Opportunities</h1><p>Find current opportunities directly from official providers.</p></div></header><section class="card"><a class="b g" href="https://www.careeronestop.org/" target="_blank" rel="noopener noreferrer">CareerOneStop</a> <a class="b g" href="https://www.usajobs.gov/" target="_blank" rel="noopener noreferrer">USAJOBS</a><p>Live listings are not connected. Track real opportunities in Application Assistance.</p><button class="b" data-a="go:Application">Application Assistance</button></section>`;
const reliableSettings=V.Settings;V.Settings=()=>reliableSettings()+`<section class="card pref-section"><h2>Restore progress</h2><p>Restore a NOWRA JSON backup to this profile. Export your current progress first.</p><label>Choose backup<input type="file" id="nowra-restore-file" accept=".json,application/json"></label><button class="b g" id="nowra-restore">Restore backup</button><p id="nowra-restore-status" role="status"></p></section>`;
document.addEventListener('click',async e=>{if(e.target.id!=='nowra-restore')return;const status=$('#nowra-restore-status'),file=$('#nowra-restore-file')?.files[0];if(!file){status.textContent='Choose a backup first.';return}try{if(file.size>5000000)throw Error('Backup is too large.');const v=JSON.parse(await file.text());if(!v||typeof v!=='object'||Array.isArray(v)||typeof v.goal!=='string'||!Array.isArray(v.tasks)||!Array.isArray(v.events)||!Array.isArray(v.alerts)||!v.completed||typeof v.completed!=='object'||!v.saved||typeof v.saved!=='object')throw Error('This is not a valid NOWRA backup.');if(!confirm('Replace current profile progress with this backup?'))return;const old=s,oldNX=NX;s=v;NX=s.nx||(s.nx={tasks:{},status:{},requests:[],groups:[],attempts:[],courses:[],mentor:{}});try{syncRoadmap();if(!save())throw Error('Unable to save restored progress.');}catch(err){s=old;NX=oldNX;throw err}applyTheme();render();toast('Backup restored');}catch(err){status.textContent=err.message||'Unable to restore backup.'}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){auraSync=0;checkAura()}});window.addEventListener('online',()=>{auraSync=0;checkAura()});

// AURA daily focus: derive recommendations from real saved records.
const aura24Today=V.Today;
V.Today=()=>{const day=ld(new Date()), pending=pmPending(), due=pending.filter(x=>x.date<=day), today=pmStudy().filter(x=>x.date===day), task=activePriority(), next=due[0]||pending[0];
const action=due.length?`<strong>${esc(due[0].title)}</strong><small>${due[0].date<day?'Overdue study session':'Scheduled today'} · ${+due[0].minutes||60} min</small><button class="b" data-aura24-session="${esc(due[0].id)}">${due[0].date<day?'Review or reschedule':'Open session'}</button>`:task?`<strong>${esc(task.t)}</strong><small>Open task</small><button class="b" data-aura24-task>View tasks</button>`:next?`<strong>${esc(next.title)}</strong><small>Next scheduled session · ${esc(next.date)}</small><button class="b" data-aura24-session="${esc(next.id)}">View session</button>`:`<strong>Choose your next learning step</strong><small>No pending study sessions</small><button class="b" data-a="go:Journey">View roadmap</button>`;
return aura24Today()+`<section class="card aura24-focus"><h2>Next action</h2>${action}<div class="aura24-metrics"><span><b>${today.filter(adaptiveFinished).length}/${today.length}</b>Today's sessions</span><span><b>${due.filter(x=>x.date<day).length}</b>Overdue sessions</span><span><b>${s.tasks.filter(x=>!x.d).length}</b>Open tasks</span></div><button class="b g" data-a="go:Growth">View activity & progress</button></section>`};
const aura24Render=render;render=function(){aura24Render();if(page==='Today'){const f=document.querySelector('.aura24-focus'),w=document.querySelector('#main>.w');if(f&&w){const head=w.querySelector('.head');if(head&&head.parentNode===w)head.after(f);else w.prepend(f)}}if(page==='More'){document.querySelectorAll('#main [data-a="go:Community"],#main [data-a="go:Partners"],#main [data-a="go:Mentor"]').forEach(x=>x.hidden=true);document.querySelectorAll('#main .premium-group[data-group="Connections"]').forEach(x=>x.hidden=true)}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-aura24-session],[data-aura24-task]');if(!b)return;if(b.hasAttribute('data-aura24-task')){document.querySelector('.clean-add')?.scrollIntoView({block:'center'});document.querySelector('.clean-add input')?.focus();return}const x=s.events.find(x=>String(x.id)===b.dataset.aura24Session);if(!x)return;sel=x.date;month=plannerDate(sel);calendarView='month';calendarFilter='all';page='Calendar';render();window.scrollTo(0,0)});


const aura27Lessons=[["Python", "Programming", "https://docs.python.org/3/tutorial/", "Variables, functions, lists, dictionaries and exceptions. Use functions to separate reusable logic.", "Build a CSV expense summarizer and test invalid input.", "Which structure maps keys to values?", "Dictionary", "Tuple", "Integer"], ["Java", "Programming", "https://dev.java/learn/", "Classes, interfaces, collections, generics and exceptions. Interfaces define behavior contracts.", "Build a library checkout application with unit tests.", "What defines a behavior contract?", "Interface", "Loop", "Literal"], ["C", "Programming", "https://www.gnu.org/software/gnu-c-manual/gnu-c-manual.html", "Pointers, arrays, structs, allocation and compilation. Check bounds and release allocated memory.", "Implement a dynamic array and test boundary cases.", "What must be released after malloc when no longer needed?", "Allocated memory", "Source file", "Compiler"], ["C++", "Programming", "https://isocpp.org/get-started", "RAII, containers, references, templates and ownership. RAII ties resource lifetime to object lifetime.", "Build a word frequency counter using standard containers.", "What ties resource lifetime to object lifetime?", "RAII", "Recursion", "Polling"], ["JavaScript", "Programming", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", "Functions, arrays, objects, promises and the DOM. Await pauses an async function until a promise settles.", "Build an accessible task list with local persistence.", "What represents an eventual asynchronous result?", "Promise", "CSS selector", "Integer literal"], ["TypeScript", "Programming", "https://www.typescriptlang.org/docs/", "Static types, unions, interfaces and narrowing. Types are checked before execution and generally erased at runtime.", "Type a small API client and handle error responses.", "What refines a union type based on a condition?", "Narrowing", "Minification", "Serialization"], ["Go", "Programming", "https://go.dev/tour/", "Packages, interfaces, goroutines and channels. Channels support communication between goroutines.", "Build a concurrent URL checker with timeouts.", "What communicates values between goroutines?", "Channel", "Struct tag", "Package name"], ["Rust", "Programming", "https://doc.rust-lang.org/book/", "Ownership, borrowing, lifetimes and Result. Ownership rules help prevent memory errors without a garbage collector.", "Build a CLI that parses a text file and handles errors.", "What type represents success or failure?", "Result", "String", "usize"], ["Kotlin", "Programming", "https://kotlinlang.org/docs/home.html", "Null safety, data classes, collections and coroutines. Nullable types require explicit handling.", "Build a small expense model with nullable fields.", "Which operator safely calls a member on a nullable value?", "?.", "++", "::"], ["Swift", "Programming", "https://www.swift.org/documentation/", "Optionals, structs, protocols and concurrency. Optional values may contain a value or nil.", "Build a SwiftUI reading list with validation.", "What represents a potentially absent value?", "Optional", "Protocol", "Loop"], ["C#", "Programming", "https://learn.microsoft.com/en-us/dotnet/csharp/", "Classes, LINQ, async/await and nullable references. LINQ provides query operations over collections.", "Build a console inventory application with tests.", "What provides query operations over collections?", "LINQ", "HTML", "DNS"], ["SQL", "Data", "https://www.postgresql.org/docs/current/tutorial.html", "SELECT, JOIN, GROUP BY, constraints and transactions. A left join preserves rows from the left table.", "Create a normalized sales database and report monthly totals.", "Which join preserves unmatched left rows?", "LEFT JOIN", "INNER JOIN", "CROSS JOIN"], ["R", "Data", "https://cran.r-project.org/manuals.html", "Vectors, data frames, missing values and statistical models. Inspect missing values before analysis.", "Analyze a public dataset and plot distributions.", "What commonly represents missing data in R?", "NA", "TRUE", "Inf"], ["Statistics", "Data", "https://www.openintro.org/book/os/", "Sampling, variance, confidence intervals and regression. Correlation alone does not establish causation.", "Compare two sample means and explain uncertainty.", "What describes spread around a mean in squared units?", "Variance", "Median", "Sample size"], ["Data visualization", "Data", "https://matplotlib.org/stable/tutorials/index.html", "Choose charts by question, label axes and avoid misleading scales. Scatter plots show relationships between numeric variables.", "Create a dashboard from a public CSV with documented units.", "Which chart shows two numeric variables?", "Scatter plot", "Pie chart", "Single KPI"], ["Data engineering", "Data", "https://airflow.apache.org/docs/", "ETL, orchestration, idempotency, data quality and lineage. Idempotent jobs can be rerun without unintended duplicate effects.", "Build a scheduled pipeline with validation and retry handling.", "What property makes reruns safe from duplicate effects?", "Idempotency", "Randomness", "Compression"], ["Machine learning", "AI & ML", "https://scikit-learn.org/stable/user_guide.html", "Train-validation-test splits, preprocessing, metrics and overfitting. Fit preprocessing on training data only.", "Train a baseline classifier and evaluate on held-out data.", "What should remain untouched until final evaluation?", "Test set", "Training set", "Feature names"], ["Deep learning", "AI & ML", "https://pytorch.org/tutorials/", "Tensors, gradients, loss functions and optimization. Backpropagation computes gradients for model parameters.", "Train a small image classifier and compare training and validation loss.", "What computes gradients through a network?", "Backpropagation", "Tokenization", "Indexing"], ["LLM engineering", "AI & ML", "https://huggingface.co/learn", "Tokenization, embeddings, retrieval, evaluation and prompt injection. Retrieval supplies relevant context but does not guarantee correctness.", "Build a document question-answering prototype with citations and evaluation cases.", "What represents text as numeric vectors?", "Embeddings", "DNS records", "HTML tags"], ["MLOps", "AI & ML", "https://mlflow.org/docs/latest/", "Experiment tracking, model versions, deployment and drift monitoring. Record dataset and model versions for reproducibility.", "Track experiments and compare metrics against a baseline.", "What records model runs and metrics?", "Experiment tracking", "CSS styling", "Port forwarding"], ["Algorithms", "CS foundations", "https://ocw.mit.edu/", "Complexity, sorting, searching, graphs and recursion. Binary search requires a sorted search space.", "Implement binary search and compare operation counts with linear search.", "What is binary search time complexity on a sorted array?", "O(log n)", "O(n squared)", "O(n!)"], ["Operating systems", "CS foundations", "https://pages.cs.wisc.edu/~remzi/OSTEP/", "Processes, threads, virtual memory, scheduling and file systems. Processes have separate virtual address spaces in typical systems.", "Observe processes and memory usage in a Linux VM.", "What maps virtual addresses to physical memory?", "Page table", "DNS cache", "Git branch"], ["Git", "CS foundations", "https://git-scm.com/book/en/v2", "Commits, branches, merges and conflict resolution. Commits record snapshots of tracked content.", "Create a branch, resolve a merge conflict and review history.", "What records a snapshot in Git?", "Commit", "Port", "Thread"], ["Web accessibility", "CS foundations", "https://www.w3.org/WAI/fundamentals/accessibility-intro/", "Semantic markup, keyboard access, labels and contrast. Native buttons support keyboard interaction.", "Build a keyboard-accessible form with explicit labels.", "What should identify a form field for assistive technology?", "Accessible label", "Background image", "Placeholder alone"], ["Networking", "CS foundations", "https://www.netacad.com/", "IP addressing, routing, DNS, TCP and UDP. DNS resolves names to records such as IP addresses.", "Inspect DNS queries and build a subnet plan.", "Which service resolves domain names?", "DNS", "SSH", "Git"], ["Security fundamentals", "CS foundations", "https://www.cisa.gov/", "Least privilege, authentication, encryption and backups. Least privilege grants only necessary access.", "Review permissions in a local lab and document improvements.", "What principle limits access to necessary permissions?", "Least privilege", "Open access", "Shared passwords"]];
const aura27Paths={"Computer Science Student": ["Algorithms", "Python", "Operating systems", "Git", "SQL", "Security fundamentals"], "Programming Student": ["Python", "Java", "Algorithms", "Git", "SQL", "Web accessibility"], "Data Science Student": ["Python", "Statistics", "SQL", "Data visualization", "Machine learning"], "AI / ML Student": ["Python", "Statistics", "Machine learning", "Deep learning", "LLM engineering", "MLOps"], "Data Engineering Student": ["Python", "SQL", "Data engineering", "Git", "Data visualization"]};
const aura27Certs={"pcep27": ["Python Institute", "PCEP – Entry-Level Python Programmer", "Certification", "Python fundamentals; check current exam objectives", "https://pythoninstitute.org/pcep"], "pcap27": ["Python Institute", "PCAP – Associate Python Programmer", "Certification", "Python programming and object-oriented concepts", "https://pythoninstitute.org/pcap"], "pl30027": ["Microsoft", "Power BI Data Analyst Associate", "Certification", "Data preparation, modeling and visualization", "https://learn.microsoft.com/en-us/credentials/certifications/power-bi-data-analyst-associate/"], "awsml27": ["AWS", "AWS Certified Machine Learning Engineer – Associate", "Certification", "ML workloads and operations; check current exam guide", "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/"], "dbt27": ["dbt Labs", "dbt Analytics Engineering Certification", "Certification", "Analytics transformations and testing", "https://www.getdbt.com/certifications/analytics-engineer-certification"]};
const aura27Routes={"Computer Science Student": ["pcep27", "pcap27"], "Programming Student": ["pcep27", "pcap27"], "Data Science Student": ["pcep27", "pl30027"], "AI / ML Student": ["pcap27", "awsml27"], "Data Engineering Student": ["pcap27", "dbt27"]};
Object.assign(issuerResources,aura27Certs);
for(const [name,topics] of Object.entries(aura27Paths)){
 const lessons=topics.map(t=>aura27Lessons.find(r=>r[0]===t));
 const phases=lessons.map(r=>[r[0],r[3].split('. ')[0],r[2],r[4]]);
 const facts=lessons.map(r=>[r[6],r[5]]); // quiz facts use definitions, not question stems
 careerCatalog[name]={group:'Student pathways',languages:topics.filter(t=>aura27Lessons.find(r=>r[0]===t)[1]==='Programming').join(', '),tools:'Git, editor, local labs',phases,facts:lessons.map(r=>[r[0],r[3]])};
 TR[name]=phases; (FIELDS['Student pathways']??={})[name]=[careerCatalog[name].facts];
 certRoutes[name]=aura27Routes[name]; industrySteps[name]=aura27Routes[name].map(id=>[id]); rolePractice[name]=['ex','fcc'];
}
if(!careerGroups.includes('Student pathways'))careerGroups.push('Student pathways');
let aura27Filter='All';
const aura27State=()=>s.aura27Knowledge??={};
V.StudyLibrary=()=>`<div class="head"><div><h1>Study library</h1><p>Learn concepts, practice skills and check understanding.</p></div><button class="b g" data-a="go:Roadmap">Roadmap</button></div><section class="card"><h2>Explore knowledge</h2><p>${Object.values(aura27State()).filter(x=>x.correct).length} of ${aura27Lessons.length} topic checks passed. A check is not proof of mastery.</p><div class="row" style="flex-wrap:wrap">${['All','Programming','Data','AI & ML','CS foundations'].map(g=>`<button class="b g" data-a27-filter="${esc(g)}" aria-pressed="${g===aura27Filter}">${esc(g)}</button>`).join('')}</div></section>${aura27Lessons.filter(r=>aura27Filter==='All'||r[1]===aura27Filter).map(r=>{const i=aura27Lessons.indexOf(r),v=aura27State()[r[0]];return `<details class="card"><summary><strong>${esc(r[0])}</strong> · ${esc(r[1])}${v?.correct?' · Check passed':''}</summary><p>${esc(r[3])}</p><h3>Practice</h3><p>${esc(r[4])}</p>${officialLink('Read documentation',r[2])}<h3>Knowledge check</h3><p>${esc(r[5])}</p><div class="row" style="flex-wrap:wrap">${[r[6],r[7],r[8]].sort((a,b)=>a.localeCompare(b)).map(a=>`<button class="b g" data-a27-answer="${i}" data-a27-value="${esc(a)}">${esc(a)}</button>`).join('')}</div><p role="status" id="a27-result-${i}">${v?(v.correct?'Correct.':'Review the concept and try again.') : ''}</p><button class="b g" data-a27-task="${i}">Add practice to tasks</button></details>`}).join('')}`;
const aura27Roadmap=V.Roadmap;V.Roadmap=()=>aura27Roadmap();
const aura27More=V.More;V.More=()=>aura27More()+`<section class="card"><h2>Study library</h2><button class="b g" data-a="go:StudyLibrary">Open study library</button></section>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-a27-filter],[data-a27-answer],[data-a27-task]');if(!b)return;if(b.hasAttribute('data-a27-filter')){aura27Filter=b.dataset.a27Filter;render();return}if(b.hasAttribute('data-a27-task')){const r=aura27Lessons[Number(b.dataset.a27Task)];if(r){addTask(r[0]+': '+r[4]);save();toast('Practice added to tasks')}return}const i=Number(b.dataset.a27Answer),r=aura27Lessons[i];if(!r)return;const prev=aura27State()[r[0]],correct=b.dataset.a27Value===r[6];aura27State()[r[0]]={correct:!!(correct||prev?.correct),attempts:(prev?.attempts||0)+1,lastCorrect:correct};save();const el=document.getElementById('a27-result-'+i);if(el)el.textContent=correct?'Correct. '+r[3]:'Not quite. Review the concept and try again.';});


const a28Routes={"Help Desk \u2192 Networking": ["Help Desk Technician", "Network Support Technician", "Network Engineer", "Senior Network Engineer", "Network Architect"], "Help Desk \u2192 Systems": ["Help Desk Technician", "IT Support Specialist", "Junior System Administrator", "System Engineer", "Senior System Engineer"], "Systems \u2192 Cloud": ["Help Desk Technician", "Junior System Administrator", "System Engineer", "Cloud Engineer", "Solutions Architect"], "Networking \u2192 Security": ["Help Desk Technician", "Network Support Technician", "Network Engineer", "SOC Analyst", "Cybersecurity Engineer", "Security Architect"], "Cloud \u2192 DevOps / SRE": ["Junior System Administrator", "Cloud Engineer", "DevOps Engineer", "Site Reliability Engineer (SRE)", "Platform Engineering Lead"], "Security operations": ["IT Support Specialist", "SOC Analyst", "Incident Response Analyst", "Cybersecurity Engineer", "Security Architect"], "Cloud security": ["Network Engineer", "Cloud Engineer", "Cloud Security Engineer", "Security Architect"], "Data engineering": ["Data Analyst", "Junior Data Engineer", "Data Engineer", "Senior Data Engineer", "Data Architect"], "Machine learning": ["Programming Student", "Data Science Student", "Data Scientist", "Machine Learning Engineer", "Senior ML Engineer"], "AI engineering": ["Programming Student", "Software Engineer", "AI Engineer", "Senior AI Engineer", "AI Architect"], "AI / ML operations": ["Data Engineer", "Machine Learning Engineer", "MLOps Engineer", "Senior ML Engineer"], "Programming \u2192 Software": ["Programming Student", "Junior Software Developer", "Software Engineer", "Senior Software Engineer", "Software Architect"]};
const a28Roles={"Help Desk Technician": ["Windows, Linux basics, tickets, DNS, customer support", "Resolve five simulated tickets and document escalation", "CompTIA A+"], "Network Support Technician": ["TCP/IP, subnetting, VLANs, DNS, DHCP", "Build and troubleshoot a two-VLAN lab", "Network+ or CCNA"], "Network Engineer": ["Routing, switching, ACLs, VPNs, monitoring", "Build a routed network with redundancy and test failures", "CCNA; Network+"], "Senior Network Engineer": ["BGP, OSPF, automation, high availability", "Design a redundant multi-site network and rollback plan", "CCNP Enterprise"], "Network Architect": ["Capacity, topology, resilience, design tradeoffs", "Write a network design with cost and failure analysis", "CCNP or advanced vendor credentials"], "IT Support Specialist": ["Endpoint management, identity, troubleshooting", "Document onboarding and endpoint recovery", "A+"], "Junior System Administrator": ["Linux, Windows Server, permissions, backups", "Deploy users, services and test backup restoration", "LFCS or RHCSA"], "System Engineer": ["Virtualization, scripting, identity, monitoring", "Automate server provisioning and recovery", "LFCS or RHCSA"], "Senior System Engineer": ["High availability, capacity, automation, disaster recovery", "Design and test a recovery runbook", "RHCE or relevant platform credentials"], "Cloud Engineer": ["IAM, VPC, compute, storage, IaC", "Deploy a least-privilege cloud lab with budget alerts", "AWS Solutions Architect Associate or Azure Administrator"], "Solutions Architect": ["Architecture, cost, resilience, security", "Compare two architectures and document tradeoffs", "Cloud architect credentials"], "SOC Analyst": ["SIEM, logs, alert triage, incident escalation", "Investigate sample logs and write a triage report", "Security+ or CySA+"], "Cybersecurity Engineer": ["Hardening, IAM, threat modeling, detection", "Harden a lab and validate security controls", "Security+; role-specific credentials"], "Security Architect": ["Risk, trust boundaries, secure design", "Produce a threat model and control architecture", "CISSP subject to experience requirements"], "DevOps Engineer": ["CI/CD, containers, IaC, Git", "Build a pipeline with tests and rollback", "CKA or cloud DevOps credentials"], "Site Reliability Engineer (SRE)": ["SLIs, SLOs, observability, incident response", "Set an SLO and test alerting and recovery", "CKA optional"], "Platform Engineering Lead": ["Internal platforms, governance, mentoring", "Design a self-service deployment platform", "Role-specific credentials optional"], "Incident Response Analyst": ["Triage, evidence handling, containment, recovery", "Run a tabletop incident and write a timeline", "CySA+ or relevant incident response training"], "Cloud Security Engineer": ["Cloud IAM, logging, network controls, policy as code", "Audit a sandbox cloud deployment and remediate findings", "Cloud security credentials"], "Data Analyst": ["SQL, statistics, visualization", "Analyze a public dataset and explain findings", "PL-300 optional"], "Junior Data Engineer": ["Python, SQL, ETL, data quality", "Build a tested batch ingestion pipeline", "Optional Python credential"], "Data Engineer": ["Orchestration, warehouses, streaming, lineage", "Build an incremental pipeline with quality checks", "dbt or cloud data credentials"], "Senior Data Engineer": ["Distributed systems, reliability, cost, governance", "Design a resilient pipeline and recovery strategy", "Role-specific cloud credentials"], "Data Architect": ["Data modeling, governance, platform design", "Compare warehouse and lakehouse architectures", "Optional architecture credentials"], "Programming Student": ["Python, Git, algorithms, debugging", "Build a tested command-line program", "PCEP optional"], "Data Science Student": ["Statistics, Python, SQL, evaluation", "Analyze a dataset with a reproducible notebook", "Optional Python credential"], "Data Scientist": ["Statistics, feature engineering, validation", "Compare baseline models using held-out data", "Optional data science credentials"], "Machine Learning Engineer": ["Model training, deployment, evaluation, monitoring", "Deploy a model API and monitor drift", "AWS ML Engineer Associate optional"], "Senior ML Engineer": ["Distributed training, reliability, model governance", "Design model rollout and rollback with evaluation gates", "Role-specific credentials optional"], "AI Engineer": ["Python, embeddings, RAG, evaluation, safety", "Build a cited retrieval assistant and evaluate failures", "Optional cloud AI credentials"], "Senior AI Engineer": ["LLM evaluation, observability, security, cost", "Build a regression evaluation suite for an AI service", "Optional role-specific credentials"], "AI Architect": ["System design, governance, model selection, risk", "Compare AI architectures with cost and safety analysis", "Optional architecture credentials"], "MLOps Engineer": ["Model registry, CI/CD, reproducibility, monitoring", "Automate model deployment and rollback", "Optional cloud ML credentials"], "Junior Software Developer": ["Git, debugging, tests, APIs", "Build a small tested API", "Optional programming credential"], "Software Engineer": ["Data structures, APIs, testing, design", "Ship a documented application with CI", "Optional role-specific credentials"], "Senior Software Engineer": ["System design, reliability, mentoring", "Design and benchmark a scalable service", "Optional role-specific credentials"], "Software Architect": ["Architecture, tradeoffs, security, maintainability", "Write architecture decision records and a prototype", "Optional architecture credentials"]};

const a28Help='Help Desk Technician';
const a28Phases=[['Endpoint fundamentals','Windows, Linux, hardware and peripherals','https://learn.microsoft.com/training/','Diagnose a simulated endpoint issue'],['Networking basics','IP, DNS, DHCP and connectivity','https://skillsforall.com/','Troubleshoot DNS and connectivity in a lab'],['Identity and security','Accounts, MFA, least privilege','https://learn.microsoft.com/training/','Create a safe account recovery checklist'],['Ticket workflow','Triage, documentation, escalation','https://www.comptia.org/','Document five simulated support tickets'],['Support portfolio','Troubleshooting and communication','https://learn.microsoft.com/training/','Write a support knowledge base article']];
careerCatalog[a28Help]={group:'IT Support',languages:'PowerShell, Bash',tools:'Windows, Linux, ticketing, network diagnostics',phases:a28Phases,facts:a28Phases.map(r=>[r[0],r[1]])};TR[a28Help]=a28Phases;(FIELDS['IT Support']??={})[a28Help]=[careerCatalog[a28Help].facts];certRoutes[a28Help]=['aplus','network'];industrySteps[a28Help]=[['aplus'],['network']];rolePractice[a28Help]=['ms','packet','bandit'];if(!careerGroups.includes('IT Support'))careerGroups.push('IT Support');
let a28Selected='';
function a28Route(){return a28Selected||Object.keys(a28Routes).find(k=>a28Routes[k].includes(s.goal))||Object.keys(a28Routes)[0]}
V.CareerPathways=()=>{const route=a28Route(),roles=a28Routes[route];return `<div class="head"><div><h1>Career pathways</h1><p>Explore possible job transitions, from entry level to advanced roles.</p></div><button class="b g" data-a="go:Careers">Career explorer</button></div><section class="card"><label>Career progression<select id="a28-route">${Object.keys(a28Routes).map(k=>`<option ${k===route?'selected':''}>${esc(k)}</option>`).join('')}</select></label><p>These are examples, not prerequisites or guaranteed promotions. You can enter at any stage if you have relevant skills and experience. Certifications are optional unless an employer requires them.</p></section>${roles.map((role,i)=>{const r=a28Roles[role];return `<section class="card a28-stage"><div class="a28-step">STEP ${i+1} OF ${roles.length}${role===s.goal?' · ACTIVE GOAL':''}</div><h2>${esc(role)}</h2><h3>Skills to develop</h3><p>${esc(r[0])}</p><h3>Practical evidence</h3><p>${esc(r[1])}</p><h3>Certification options</h3><p>${esc(r[2])}</p>${auraStageCerts(role,r[2])}<div class="row" style="flex-wrap:wrap"><button class="b g" data-a28-task="${i}">Add practice task</button>${Object.hasOwn(careerCatalog,role)?`<button class="b g" data-a28-preview="${i}">Explore skill roadmap</button>`:''}</div></section>${i<roles.length-1?'<div class="a28-arrow" aria-hidden="true">↓</div>':''}`}).join('')}<section class="card"><h2>Related pathways</h2>${Object.keys(a28Routes).filter(k=>k!==route&&a28Routes[k].some(r=>roles.includes(r))).map(k=>`<button class="b g" data-a28-route="${esc(k)}">${esc(k)}</button>`).join(' ')||'<p>Explore another route using the selector above.</p>'}</section>`};
const a28Entry=()=>`<section class="card"><h2>Career pathways</h2><p>See how roles connect, from Help Desk to networking, cloud, security, data and AI.</p><button class="b" data-a="go:CareerPathways">Explore career progression</button></section>`;
const a28Roadmap=V.Roadmap;V.Roadmap=()=>a28Roadmap();const a28Careers=V.Careers;V.Careers=()=>a28Careers()+(goalChoosing?'':a28Entry());
document.addEventListener('change',e=>{if(e.target.id==='a28-route'&&Object.hasOwn(a28Routes,e.target.value)){a28Selected=e.target.value;render()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a28-task],[data-a28-preview],[data-a28-route]');if(!b)return;if(b.hasAttribute('data-a28-route')){if(Object.hasOwn(a28Routes,b.dataset.a28Route)){a28Selected=b.dataset.a28Route;render();window.scrollTo(0,0)}return}const role=a28Routes[a28Route()][Number(b.dataset.a28Task??b.dataset.a28Preview)];if(!role)return;if(b.hasAttribute('data-a28-task')){addTask(role+': '+a28Roles[role][1]);save();toast('Practice task added');return}careerPreview=role;careerSearch='';careerCategory='';goalChoosing=false;page='Careers';render();window.scrollTo(0,0)});


function auraCertColor(issuer){return /CompTIA|Red Hat/.test(issuer)?'#C82032': /Microsoft|Azure/i.test(issuer)?'#0080FF':/Amazon|AWS/i.test(issuer)?'#FF9900':/Linux Foundation|CNCF|Cisco|Google Cloud|Python Institute/.test(issuer)?'#075A9C':/ISC2/.test(issuer)?'#176345':'#344BC4'}
function auraCertTile(issuer,title,url){return `<a class="aura-cert-tile" style="--cert-brand:${auraCertColor(issuer)};--cert-fg:${/Microsoft|Azure|Amazon|AWS/i.test(issuer)?'#11151F':'#FFFFFF'}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="Official details: ${esc(issuer+' '+title)}"><span>${esc(issuer)}</span><strong>${esc(title)}</strong></a>`}
function auraStageCerts(role,description){const ids=(industrySteps[role]||[]).flat();const matches=Object.entries(issuerResources).filter(([id,r])=>r[2]==='Certification'&&(ids.includes(id)|| (r[1].length>=3&&description.includes(r[1]))));return matches.length?`<div class="aura-cert-grid">${matches.map(([id,r])=>auraCertTile(r[0],r[1],r[4])).join('')}</div>`:''}

// Independent learning workspace; does not change active goal.
let a30Kind='career',a30Name='',a30Draft=[],a30Prefs={};
const a30Roles=()=>[...new Set([...careerNames(),...Object.keys(a28Roles)])].sort();
const a30Subjects=()=>aura27Lessons.map(r=>r[0]);
function a30Phases(name){if(a30Kind==='subject'){const r=aura27Lessons.find(x=>x[0]===name);return r?[[r[0]+' foundations',r[3],r[2],r[4]],['Guided practice',r[4],r[2],r[4]],['Review and assessment',r[5]+' Answer: '+r[6],r[2],'Explain the answer and repeat the exercise independently']]:[]}const p=roadmapFor(name);if(p.length)return p;const r=a28Roles[name];return r?[...r[0].split(',').map(t=>[t.trim(),'Study and explain '+t.trim(),'','Demonstrate '+t.trim()+' in a safe lab']),['Portfolio evidence',r[1],'',r[1]]]:[]}
function a30Certs(name){let ids=a30Kind==='career'?[...(certRoutes[name]||[]),...(industrySteps[name]||[]).flat()]:({Python:['pcep27','pcap27'],SQL:['dbt27'], 'Data engineering':['dbt27'], 'Data visualization':['pl30027'],'Machine learning':['awsml27'],'MLOps':['awsml27'],'Operating systems':['lfcs','rhcsa'],Networking:['network','ccna'],Security:['security']}[name]||[]);return [...new Set(ids)].filter(id=>issuerResources[id]?.[2]==='Certification')}
function a30View(){const names=a30Kind==='career'?a30Roles():a30Subjects();if(!names.includes(a30Name))a30Name=a30Kind==='career'&&names.includes(s.goal)?s.goal:names[0];const phases=a30Phases(a30Name),ids=a30Certs(a30Name);return `<div class="head"><div><h1>Learning roadmaps</h1><p>Explore any career or subject without changing your active goal.</p></div><button class="b g" data-a="go:CareerPathways">Career pathways</button></div><section class="card"><label>Explore<select id="a30-kind"><option value="career" ${a30Kind==='career'?'selected':''}>Career</option><option value="subject" ${a30Kind==='subject'?'selected':''}>Subject</option></select></label><label>Choose roadmap<select id="a30-name">${names.map(n=>`<option ${n===a30Name?'selected':''}>${esc(n)}</option>`).join('')}</select></label></section><section class="card"><h2>${esc(a30Name)}</h2>${phases.map((r,i)=>`<details><summary>${i+1}. ${esc(r[0])}</summary><p>${esc(r[1]||'')}</p><p>Practice: ${esc(r[3]||'Review and demonstrate the concept')}</p>${/^https?:\/\//.test(r[2]||'')?officialLink('Study resource',r[2]):''}</details>`).join('')||'<p>No milestones yet.</p>'}</section><section class="card"><h2>Certification options</h2>${ids.length?`<div class="aura-cert-grid">${ids.map(id=>{const r=issuerResources[id];return auraCertTile(r[0],r[1],r[4])}).join('')}</div>`:'<p>No specific certification mapped. Practical skills and portfolio evidence may be more useful.</p>'}${a30Kind==='career'&&a28Roles[a30Name]?`<p>${esc(a28Roles[a30Name][2])}</p>`:''}<p>Optional credentials; confirm current requirements with issuers.</p></section><section class="card"><h2>Build study plan</h2><form id="a30-form"><label>Start date<input type="date" name="date" min="${ld(new Date())}" value="${esc(a30Prefs.date||ld(new Date()))}" required></label><label>Time<input type="time" name="time" value="${esc(a30Prefs.time||'19:00')}" required></label><label>Minutes per session<input type="number" name="minutes" min="5" max="240" value="${esc(a30Prefs.minutes||45)}" required></label><label>Study days<select name="days"><option value="all" ${a30Prefs.days!=='week'?'selected':''}>Every day</option><option value="week" ${a30Prefs.days==='week'?'selected':''}>Weekdays</option></select></label><label><input type="checkbox" name="cert" ${a30Prefs.cert?'checked':''}> Include certification objective review</label><button class="b" type="submit">Preview plan</button></form>${a30Draft.length?`<h3>Preview (${a30Draft.length} sessions)</h3>${a30Draft.map(r=>`<p>${esc(r.date)} · ${esc(r.time)} · ${esc(r.title)} · ${r.minutes} min</p>`).join('')}<button class="b" id="a30-apply">Add to calendar</button> <button class="b g" id="a30-discard">Discard</button>`:''}</section>`}
V.AllRoadmaps=()=>{const h=a30View();return h.slice(0,h.indexOf('<section class="card"><h2>Build study plan</h2>'))+'<button class="b g" data-a="go:AutoPlan">Schedule this roadmap</button>'};
V.AutoPlan=()=>{const h=a30View(),start=h.indexOf('<section class="card"><label>Explore'),end=h.indexOf('<section class="card"><h2>'+esc(a30Name));return '<div class="head"><h1>Automatic plan</h1></div>'+h.slice(start,end)+h.slice(h.indexOf('<section class="card"><h2>Build study plan</h2>'))};
const a30Entry=()=>'<section class="card"><h2>All learning roadmaps</h2><p>Independent career and subject roadmaps, certification options and study plans.</p><button class="b" data-a="go:AllRoadmaps">Explore all roadmaps</button></section>';
const a30Old=V.Roadmap;V.Roadmap=()=>a30Old();const a30Lib=V.StudyLibrary;V.StudyLibrary=()=>a30Lib();const a30Path=V.CareerPathways;V.CareerPathways=()=>a30Path();
document.addEventListener('change',e=>{if(e.target.id==='a30-kind'||e.target.id==='a30-name'){if(e.target.id==='a30-kind'){a30Kind=e.target.value;a30Name=''}else a30Name=e.target.value;a30Draft=[];render()}});
document.addEventListener('submit',e=>{if(e.target.id!=='a30-form')return;e.preventDefault();const f=new FormData(e.target);a30Prefs=Object.fromEntries(f);const date=new Date(f.get('date')+'T00:00'),time=String(f.get('time')),minutes=Number(f.get('minutes'));if(!Number.isFinite(+date)||!Number.isInteger(minutes)||minutes<5||minutes>240)return;const topics=a30Phases(a30Name).map(r=>({title:r[0],url:r[2],lesson:r[1]}));if(f.has('cert'))for(const id of a30Certs(a30Name)){const r=issuerResources[id];topics.push({title:'Exam objectives: '+r[1],url:r[4],lesson:r[3]})}const sequenceId=rid();a30Draft=[];if(!topics.length){toast('No learning milestones available for this roadmap.');return}for(const [i,t] of topics.entries()){let found=false;for(let j=0;j<366;j++,date.setDate(date.getDate()+1)){if(f.get('days')==='week'&&[0,6].includes(date.getDay()))continue;const row={id:rid(),title:(a30Name+': '+t.title).slice(0,180),date:ld(date),time,minutes,type:'Study session',source:'planner',goal:a30Name,sequenceId,sequenceIndex:i,reminder:15,notified:false,url:t.url,lesson:['',t.lesson,'Review the linked material','','Demonstrate the topic independently']};const start=Date.parse(row.date+'T'+time);if(start<Date.now()||Number(time.slice(0,2))*60+Number(time.slice(3))+minutes>1440||s.events.some(x=>pmOverlap(row,x)))continue;a30Draft.push(row);date.setDate(date.getDate()+1);found=true;break}if(!found){a30Draft=[];toast('Unable to fit the plan. Choose another time.');break}}render()});
document.addEventListener('click',e=>{if(e.target.closest('#a30-discard')){a30Draft=[];render()}if(e.target.closest('#a30-apply')&&a30Draft.length){const error=pmCheck(a30Draft,[]);if(error||a30Draft.some(x=>Date.parse(x.date+'T'+x.time)<Date.now())){toast(error||'A session is now in the past. Generate again.');return}if(!a35Save([...s.events,...a30Draft]))return;a30Draft=[];page='PlanManager';render();toast('Study plan added to calendar')}});


// 3.2: shared compact workspace navigation; no changes to saved data.
const a32Row=(dest,title,sub,icon)=>`<button type="button" class="a32-row${icon?' extra-tool-row':''}" data-a="go:${dest}">${icon?`<span class="extra-tool-icon">${I(icon,20)}</span>`:''}<span class="a32-copy"><strong>${esc(title)}</strong><small>${esc(sub)}</small></span><span aria-hidden="true">›</span></button>`;
const a32Group=(title,rows)=>`<section class="card a32-list"><h2>${esc(title)}</h2>${rows.map(r=>a32Row(...r)).join('')}</section>`;
V.More=()=>`<div class="head"><h1>More</h1></div>${a32Group('Career & education',[['Academic','Academic Navigator','Degree and transfer planning'],['Application','Application assistance','Applications and deadlines'],['Discover','Opportunities','Career resources'],['Decision','Decision simulator','Compare your options']])}${a32Group('Personal',[['Growth','Progress','Activity and weekly review'],['Focus','Focus timer','Study without distractions'],['Profile','Profile','Account and preferences']])}`;
for(const p of ['AllRoadmaps','StudyLibrary','CareerPathways'])if(!uxGroups[0].includes(p))uxGroups[0].push(p);
uxTabs[0]=[['Journey','My path'],['AllRoadmaps','Explore'],['StudyLibrary','Subjects'],['Certs','Certifications']];
const a32Journey=V.Journey;V.Journey=()=>a32Journey();
const a32Growth=V.Growth;V.Growth=()=>a32Growth()+a32Group('Learning evidence',[['Knowledge','Knowledge progress','Quiz results and certifications'],['Glory','Achievements','Earned milestones']]);
const a32Render=render;render=function(){a32Render();const w=$('#main>.w');if(!w)return;const tabs=w.querySelector('.ux-tabs');if(tabs&&['Roadmap','Careers','CareerPathways'].includes(page)){const b=tabs.querySelector('[data-a="go:AllRoadmaps"]');if(b){b.classList.add('selected');b.setAttribute('aria-current','page')}}if(page==='Today'){const f=w.querySelector('.aura24-focus');if(f){const link=f.querySelector('[data-a="go:Growth"]');if(link)link.remove();}}if(page==='Growth'){w.querySelector('.head [data-a="go:Today"]')?.remove();}};


// Shared selection-first removal workspace. Selection never changes completion state.
const a33Kinds={task:'Tasks',event:'Calendar events',plan:'Study plans',project:'Projects',activity:'Activity records',course:'Courses',draft:'Draft sessions',application:'Applications'};
function a33Rows(k){const map=(a,label)=>a.map((x,i)=>({id:String(x.id??i),label:label(x),ref:x}));switch(k){case 'task':return map(s.tasks,x=>x.t);case 'event':return map(s.events,x=>x.title+' · '+x.date+' '+x.time);case 'plan':return map(pmStudy(),x=>x.title+' · '+x.date+' '+x.time+(adaptiveFinished(x)?' · Completed':''));case 'project':return map(nextData().projects,x=>x.title);case 'activity':return map(s.growthLog.filter(x=>!x.source||x.source==='manual'),x=>x.note||growthLabel(x.area));case 'course':return map(NX.courses,x=>x[0]);case 'draft':return map(pmDraft,x=>x.title||'Untitled session');case 'application':return map(conn().applications,x=>x.role+' · '+x.org);default:return []}}
let a34Undo=null;
function a34Rows(k){const rows=a33Rows(k);if(k==='event'&&page==='Calendar')return rows.filter(r=>r.ref.date===sel);if(k!=='plan')return rows.map(r=>({...r,refs:[r.ref]}));const groups=new Map();for(const r of rows){const x=r.ref,id=x.sequenceId||x.id; if(!groups.has(id))groups.set(id,{label:x.goal||x.title,refs:[]});groups.get(id).refs.push(x)}return [...groups.values()].map(r=>({...r,label:r.label+' · '+r.refs.length+' session(s)'}))}
function a33Open(k){if(k==='draft')pmRead();const rows=a34Rows(k);if(!rows.length){toast('No items to remove in this view');return}const d=document.createElement('dialog');d.className='a33-dialog';d.innerHTML=`<h2>Select ${k==='plan'?'study plans':esc(a33Kinds[k].toLowerCase())}</h2><label class="a33-option"><input type="checkbox" data-all> <span data-all-label>Select all</span></label><div class="a33-items">${rows.map((r,i)=>`<label class="a33-option"><input type="checkbox" data-index="${i}"><span>${esc(String(r.label||'Untitled'))}</span></label>`).join('')}</div><p data-review hidden></p><div class="a33-actions"><button type="button" data-cancel>Cancel</button><button type="button" data-confirm hidden disabled>Remove</button></div>`;document.body.append(d);const checks=[...d.querySelectorAll('[data-index]')],all=d.querySelector('[data-all]'),btn=d.querySelector('[data-confirm]'),review=d.querySelector('[data-review]');let confirming=false;const update=()=>{confirming=false;review.hidden=true;const n=checks.filter(c=>c.checked).length;btn.disabled=!n;btn.hidden=!n;btn.textContent='Remove ('+n+')';all.checked=n===checks.length;d.querySelector('[data-all-label]').textContent=all.checked?'Deselect all':'Select all';all.indeterminate=n>0&&n<checks.length};d.addEventListener('change',e=>{if(e.target===all)checks.forEach(c=>c.checked=all.checked);update()});d.querySelector('[data-cancel]').onclick=()=>d.close();d.addEventListener('close',()=>d.remove());btn.onclick=()=>{const selected=rows.filter((r,i)=>checks[i].checked);if(!selected.length)return;const refs=new Set(selected.flatMap(r=>r.refs));if(!confirming){confirming=true;review.hidden=false;review.textContent='Remove '+refs.size+' saved item(s)? Review your selection, then confirm.';btn.textContent='Confirm deletion';return}if(k==='draft'){pmDraft=pmDraft.filter(x=>!refs.has(x));d.close();render();return}const oldPriority=s.dailyPriority,oldEd=ed,oldUndo=pmUndo;let owner,key;if(k==='task'){owner=s;key='tasks'}else if(k==='event'||k==='plan'){owner=s;key='events'}else if(k==='project'){owner=nextData();key='projects'}else if(k==='activity'){owner=s;key='growthLog'}else if(k==='course'){owner=NX;key='courses'}else{owner=conn();key='applications'}const old=owner[key];if([...refs].some(r=>!old.includes(r))){d.close();toast('Items changed. Reopen selection.');return}owner[key]=old.filter(x=>!refs.has(x));if(k==='task'&&!s.tasks.some(x=>x.id===s.dailyPriority))s.dailyPriority='';if(key==='events'){if(!s.events.some(x=>x.id===ed))ed=null;pmUndo=null}if(!save()){owner[key]=old;s.dailyPriority=oldPriority;ed=oldEd;pmUndo=oldUndo;toast('Could not save. Nothing removed.');return}a34Undo={state:s,owner,key,after:owner[key],old,oldPriority,kind:k};d.close();render();toast(refs.size+' item(s) removed. Undo available.')};update();d.showModal();}
const a33Selector='[data-a^="del:"],[data-a^="de:"],[data-a^="growthremove:"],[data-project-delete],[data-nx^="remove:"],[data-pm^="remove:"],[data-pm="delete"],[data-pm="reset-all"],#calendar-pro-reset,[data-a33]';
function a33Kind(b){const a=b.dataset.a||'';return b.dataset.a33||(a.startsWith('del:')?'task':a.startsWith('de:')?'event':a.startsWith('growthremove:')?'activity':b.hasAttribute('data-project-delete')?'project':b.hasAttribute('data-nx')?'course':(b.dataset.pm||'').startsWith('remove:')?'draft':'plan')}
document.addEventListener('click',e=>{const b=e.target.closest(a33Selector);if(!b||b.disabled)return;e.preventDefault();e.stopImmediatePropagation();a33Open(a33Kind(b))},true);
const a33Render=render;render=function(){a33Render();const root=document.querySelector('#main');if(!root)return;const kinds=new Set();root.querySelectorAll(a33Selector).forEach(b=>{kinds.add(a33Kind(b));b.hidden=true;b.style.setProperty('display','none','important')});if(page==='Application'&&conn().applications.length)kinds.add('application');if(!kinds.size)return;const bar=document.createElement('div');bar.className='a33-bar';for(const k of kinds){const b=document.createElement('button');b.type='button';b.className='b g';b.dataset.a33=k;b.textContent='Select '+a33Kinds[k].toLowerCase();bar.append(b)}const form=root.querySelector('#pm-edit');if(form&&kinds.has('draft'))form.prepend(bar);else{const w=root.querySelector('.w')||root;const h=w.querySelector('.head');if(h&&h.parentElement===w)h.after(bar);else w.prepend(bar)}};


// 3.4: safe last-deletion undo and consolidated planning navigation.
const a34Render=render;render=function(){a34Render();const w=document.querySelector('#main>.w');if(!w)return;if(a34Undo&&a34Undo.state===s&&a34Undo.owner[a34Undo.key]===a34Undo.after){const bar=document.createElement('div');bar.className='a34-undo';bar.innerHTML='<span>Items removed</span><button type="button" class="b g" id="a34-undo">Undo</button><button type="button" class="b g" id="a34-dismiss" aria-label="Dismiss undo">×</button>';w.prepend(bar)}};
document.addEventListener('click',e=>{if(e.target.closest('#a34-dismiss')){a34Undo=null;render()}if(e.target.closest('#a34-undo')){const u=a34Undo;if(!u||u.state!==s||u.owner[u.key]!==u.after){a34Undo=null;render();return}const removed=u.old.filter(x=>!u.after.includes(x));if(u.key==='events'&&pmCheck(removed,[])){toast('Cannot restore: calendar conflict.');return}const current=u.owner[u.key];u.owner[u.key]=[...current,...removed];if(!save()){u.owner[u.key]=current;toast('Restore failed');return}a34Undo=null;render();toast('Items restored')}});
uxTabs[1]=[['Calendar','Calendar'],['PlanManager','My plans'],['Planner','Create plan']];

// 3.5: shared session management and explicit calendar status.
let a35Selected=new Set(),a35Group='',a35Draft=[];
const a35Key=x=>x.sequenceId||('legacy:'+ (x.source==='planner'?(x.goal||'Study plan'):x.id));
function a35Groups(){const g=new Map();for(const x of pmStudy()){const k=a35Key(x);if(!g.has(k))g.set(k,[]);g.get(k).push(x)}return g}
function a35Progress(xs){const n=xs.filter(adaptiveFinished).length,p=xs.length?Math.round(n/xs.length*100):0;return `<div class="a35-progress"><strong>${p}%</strong><span>${n} / ${xs.length} complete</span><progress max="100" value="${p}"></progress></div>`}
function a35Session(x,select=false){return `<article class="a35-session ${adaptiveFinished(x)?'a35-done':''}">${select?`<label class="a35-select"><input type="checkbox" data-a35-select="${esc(x.id)}" ${a35Selected.has(x.id)?'checked':''} aria-label="Select ${esc(x.title)}"></label>`:''}<div><strong>${esc(x.title)}</strong><small>${esc(x.date)} · ${esc(x.time)} · ${Number(x.minutes)||60} min · ${adaptiveFinished(x)?'Done':'To do'}</small></div><div class="row"><button class="b g" data-a35-toggle="${esc(x.id)}">${adaptiveFinished(x)?'Redo':'Mark done'}</button><button class="b g" data-a35-edit="${esc(x.id)}">Edit</button></div>${x.lesson?.steps?connectedLessonHTML(x.lesson):''}${Array.isArray(x.lesson)?lessonHTML(x).replace(/<label><input type="checkbox" data-lesson[\s\S]*?<\/label>/,''):''}${x.url&&/^https?:\/\//.test(x.url)?officialLink('Resource',x.url):''}</article>`}
V.PlanManager=()=>{const groups=a35Groups();if(!groups.has(a35Group))a35Group=groups.keys().next().value||'';const xs=groups.get(a35Group)||[];return `<div class="head"><h1>My plans</h1><button class="b" data-a="go:Planner">Create plan</button></div>${groups.size?`<section class="card"><label>Study plan<select id="a35-group">${[...groups].map(([k,v])=>`<option value="${esc(k)}" ${k===a35Group?'selected':''}>${esc(v[0].planName||v[0].goal||v[0].title)} · ${v.length} sessions</option>`).join('')}</select></label>${a35Progress(xs)}<div class="row a35-actions"><button class="b g" data-a35-action="all">Select all</button><button class="b g" data-a35-action="clear">Clear</button><button class="b g" data-a35-action="done">Mark as done</button><button class="b g" data-a35-action="redo">Redo</button><button class="b g a35-danger" data-a35-action="delete">Remove selected</button></div><p id="a35-count">${xs.filter(x=>a35Selected.has(x.id)).length} selected</p>${xs.map(x=>a35Session(x,true)).join('')}<button class="b g" data-a35-add>Add session to this plan</button></section>`:'<section class="card"><p>No study plans yet. Create one to get started.</p></section>'}`};
V.Planner=()=>`<div class="head"><h1>Create plan</h1></div><section class="card a32-list">${a32Row('AutoPlan','Automatic plan','Choose a career or subject and preview its schedule')}${'<button type="button" class="a32-row" data-a12-ai><span><strong>AI-generated plan</strong><small>Describe your goal and available time</small></span><span>›</span></button>'}<button class="a32-row" data-a35-add="new"><span><strong>Manual plan</strong><small>Choose your own topics and schedule</small></span><span>›</span></button></section>`;
function a35Save(next){const old=s.events;s.events=next;if(!save()){s.events=old;toast('Could not save changes');return false}return true}
function a35Edit(id,group){const x=s.events.find(y=>y.id===id),g=a35Groups().get(group)||[],base=x||{title:'',date:sel,time:'18:00',minutes:45};const d=document.createElement('dialog');d.className='a33-dialog';d.innerHTML=`<form><h2>${x?'Edit session':'Add study session'}</h2>${!x&&!g.length?'<label>Plan name<input name="plan" required maxlength="100"></label>':''}<label>Topic<input name="title" required maxlength="180" value="${esc(base.title)}"></label><label>Date<input name="date" type="date" required value="${esc(base.date)}"></label><label>Time<input name="time" type="time" required value="${esc(base.time)}"></label><label>Minutes<input name="minutes" type="number" min="5" max="720" required value="${Number(base.minutes)||45}"></label><p role="alert"></p><div class="row"><button type="button" class="b g">Cancel</button><button class="b">Save session</button></div></form>`;document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();d.querySelector('form').onsubmit=e=>{e.preventDefault();e.stopPropagation();const f=new FormData(e.target),seq=x?.sequenceId||g[0]?.sequenceId||(g.length?group:rid()),row={...(x||{id:rid(),source:'planner',type:'Study session',reminder:15,goal:g[0]?.goal||String(f.get('plan')||'Manual study')}),title:String(f.get('title')).trim(),date:String(f.get('date')),time:String(f.get('time')),minutes:Number(f.get('minutes')),notified:false,sequenceId:seq,planName:x?.planName||g[0]?.planName||g[0]?.goal||String(f.get('plan')||'Manual study')};const error=pmCheck([row],x?[x.id]:[]);if(error){d.querySelector('[role=alert]').textContent=error;return}if(!a35Save(s.events.filter(y=>y.id!==row.id).concat(row)))return;d.close();a35Group=seq;page='PlanManager';render();toast('Session saved')};d.showModal()}
document.addEventListener('change',e=>{if(e.target.id==='a35-group'){a35Group=e.target.value;a35Selected.clear();render()}if(e.target.hasAttribute('data-a35-select')){const id=e.target.dataset.a35Select;e.target.checked?a35Selected.add(id):a35Selected.delete(id);const c=document.querySelector('#a35-count');if(c)c.textContent=a35Selected.size+' selected'}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a35-action],[data-a35-toggle],[data-a35-edit],[data-a35-add]');if(!b)return;e.preventDefault();const xs=a35Groups().get(a35Group)||[];if(b.hasAttribute('data-a35-edit'))return a35Edit(b.dataset.a35Edit,a35Group);if(b.hasAttribute('data-a35-add'))return a35Edit('',b.dataset.a35Add==='new'?'':a35Group);const a=b.dataset.a35Action;if(a==='all'||a==='clear'){a35Selected=new Set(a==='all'?xs.map(x=>x.id):[]);render();return}const ids=new Set(b.hasAttribute('data-a35-toggle')?[b.dataset.a35Toggle]:xs.filter(x=>a35Selected.has(x.id)).map(x=>x.id));if(!ids.size){toast('Select at least one session');return}const old=s.events;let next;if(a==='delete'){if(!confirm('Remove '+ids.size+' selected study session(s)?'))return;next=old.filter(x=>!ids.has(x.id))}else next=old.map(x=>{if(!ids.has(x.id))return x;const done=a==='redo'?false:a==='done'?true:!adaptiveFinished(x);return {...x,lessonDone:done,done,completed:done}});if(!a35Save(next))return;if(a==='delete')a34Undo={state:s,owner:s,key:'events',after:next,old,kind:'plan'};if(a)a35Selected.clear();render();toast(a==='delete'?'Sessions removed':a==='redo'?'Selected sessions reopened':'Progress updated')});
const a35Calendar=V.Calendar;V.Calendar=()=>a35Calendar().replace(/<section class="card flow-menu"><h2>Plan controls<\/h2>[\s\S]*?<\/section>/,'').replace(/Make time for your next move\./,'Select a date to view its schedule.');
const a35CalendarItem=calendarItem;calendarItem=x=>isStudyPlanEvent(x)?a35Session(x):a35CalendarItem(x);
const a35Render=render;render=function(){a35Render();if(page==='Calendar'){document.querySelectorAll('.plan-day').forEach(b=>{const date=b.dataset.a?.slice(4),xs=s.events.filter(x=>x.date===date&&isStudyPlanEvent(x));if(xs.length){b.classList.add(xs.every(adaptiveFinished)?'a35-day-done':'a35-day-study');b.setAttribute('aria-label',date+', '+xs.length+' study sessions, '+xs.filter(adaptiveFinished).length+' done')}});document.querySelectorAll('.plan-event').forEach(el=>{el.classList.add('a35-highlight')})}};


let a101Field='',a101Scope='',a101Level=1,a101Count=5,a101Countdown=0;
function a101Config(){if(!FIELDS[a101Field])a101Field=Object.keys(FIELDS).find(f=>Object.hasOwn(FIELDS[f],s.goal))||Object.keys(FIELDS)[0];if(!FIELDS[a101Field][a101Scope])a101Scope=Object.hasOwn(FIELDS[a101Field],s.goal)?s.goal:Object.keys(FIELDS[a101Field])[0];}
function a101Facts(){a101Config();return [...new Map(FIELDS[a101Field][a101Scope].flatMap(g=>g.map(([term,desc],i)=>[term,desc,i<5?1:i<8?2:3])).map(x=>[x[0],x])).values()]}
function a101Pool(){const facts=a101Facts();return facts.filter(x=>x[2]===a101Level)}
const a101Arena=V.Arena;
V.Arena=()=>{if(a101Countdown)return `<section class="card a101-quiz"><h1>Get ready</h1><h2 role="status" id="a101-clock">${a101Countdown}</h2><button class="b g" id="a101-cancel">Cancel</button></section>`;if(arena&&!arena.finished)return a101Arena();a101Config();const n=a101Pool().length;return `<section class="card a101-quiz"><h1>Quiz Arena</h1>${arena?.finished?`<p>Last score: ${arena.score}/${arena.questions.length}</p>`:''}<label>Field<select id="a101-field">${Object.keys(FIELDS).map(x=>`<option ${x===a101Field?'selected':''}>${esc(x)}</option>`).join('')}</select></label><label>Scope<select id="a101-scope">${Object.keys(FIELDS[a101Field]).map(x=>`<option ${x===a101Scope?'selected':''}>${esc(x)}</option>`).join('')}</select></label><label>Question level<select id="a101-level">${['Foundations','Intermediate','Advanced'].map((x,i)=>`<option value="${i+1}" ${a101Level===i+1?'selected':''}>${x}</option>`).join('')}</select></label><label>Questions<select id="a101-count">${[5,10,15].map(x=>`<option ${a101Count===x?'selected':''}>${x}</option>`).join('')}</select></label><p>${Math.min(n,a101Count)} available questions · 15 seconds each. Level follows the existing topic ordering.</p><button class="b" id="arenaStart" ${n===0||a101Facts().length<4?'disabled':''}>Start quiz</button></section>`};
function a101Start(){clearInterval(arenaTimer);const facts=a101Facts(),pool=a101Pool();if(!pool.length||facts.length<4){toast('Not enough questions in this scope');return}connExam='';const questions=shuf(pool).slice(0,a101Count).map(f=>[f[1],shuf([f[0],...shuf(facts.filter(x=>x[0]!==f[0])).slice(0,3).map(x=>x[0])]),f[0]]);arena=null;a101Countdown=3;render();arenaTimer=setInterval(()=>{if(page!=='Arena'){clearInterval(arenaTimer);a101Countdown=0;return}if(--a101Countdown>0){const c=document.getElementById('a101-clock');if(c)c.textContent=a101Countdown;return}clearInterval(arenaTimer);arena={i:0,score:0,deadline:Date.now()+15000,finished:false,questions,scope:a101Scope};render();arenaTimer=setInterval(()=>{if(!arena||arena.finished)return;if(Date.now()>=arena.deadline)arenaNext(-1);else{const c=document.getElementById('arenaClock');if(c)c.textContent=Math.ceil((arena.deadline-Date.now())/1000)+'s'}},200)},1000)}
document.addEventListener('change',e=>{const id=e.target.id;if(!['a101-field','a101-scope','a101-level','a101-count'].includes(id))return;if(id==='a101-field'){a101Field=e.target.value;a101Scope=''}if(id==='a101-scope')a101Scope=e.target.value;if(id==='a101-level')a101Level=Number(e.target.value);if(id==='a101-count')a101Count=Number(e.target.value);render()});
document.addEventListener('click',e=>{if(e.target.closest('#a101-cancel')){clearInterval(arenaTimer);a101Countdown=0;render()}});


// v1.1: single workspace navigation and contextual selection.
uxGroups[1].push('AutoPlan');
uxTabs[1]=[['Calendar','Calendar'],['PlanManager','My plans'],['Planner','Create plan']];
let a11Selecting=false;
const a11Manager=V.PlanManager;
V.PlanManager=()=>{let h=a11Manager();h=h.replace('<button class="b" data-a="go:Planner">Create plan</button>','');h=h.replace(/<div class="row a35-actions">[\s\S]*?<p id="a35-count">[\s\S]*?<\/p>/,`<div class="a11-toolbar"><button class="b g" data-a35-action="all">Select all</button><span id="a35-count" aria-live="polite"></span><div class="a11-bulk"><button class="b g" data-a35-action="done" hidden>Mark as done</button><button class="b g" data-a35-action="redo" hidden>Redo</button><button class="b g a35-danger" data-a35-action="delete" hidden>Remove</button></div></div>`);return h};
const a11Render=render;render=function(){a11Render();const w=document.querySelector('#main>.w');if(!w)return;const tabs=w.querySelector('.ux-tabs');if(tabs){let dest=page==='AutoPlan'?'Planner':page==='Adaptive'?'PlanManager':['Roadmap','Careers','Goals','LearningDetails'].includes(page)?'Journey':page==='CareerPathways'?'AllRoadmaps':page;for(const b of tabs.querySelectorAll('button')){const on=b.dataset.a==='go:'+dest;b.classList.toggle('selected',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}}if(page==='PlanManager'){a11Selecting=a35Selected.size>0;w.classList.toggle('a11-selecting',a11Selecting);a11Sync()}else{a11Selecting=false;a35Selected.clear()}};
function a11Sync(){const xs=a35Groups().get(a35Group)||[],chosen=xs.filter(x=>a35Selected.has(x.id)),n=chosen.length;const c=document.querySelector('#a35-count');if(c)c.textContent=n?n+' selected':'';const w=document.querySelector('#main>.w');if(w){a11Selecting=n>0;w.classList.toggle('a11-selecting',a11Selecting);const add=w.querySelector('[data-a35-add]');if(add)add.hidden=a11Selecting;}const all=document.querySelector('.a11-toolbar [data-a35-action="all"],.a11-toolbar [data-a35-action="clear"]');if(all){all.textContent=n===xs.length&&n?'Deselect all':'Select all';all.dataset.a35Action=n===xs.length&&n?'clear':'all'}document.querySelectorAll('.a11-bulk button').forEach(b=>{const a=b.dataset.a35Action;const show=n>0&&(a==='delete'||(a==='done'&&chosen.some(x=>!adaptiveFinished(x)))||(a==='redo'&&chosen.some(adaptiveFinished)));b.hidden=!show;b.disabled=!show;b.style.setProperty('display',show?'':'none','important')});const bulk=document.querySelector('.a11-bulk');if(bulk)bulk.hidden=!n;}

document.addEventListener('change',e=>{if(e.target.hasAttribute('data-a35-select'))a11Sync()});

// v1.2: canonical workspace navigation and contextual controls.
uxTabs[0]=[['Journey','My path'],['AllRoadmaps','Explore'],['StudyLibrary','Subjects'],['Certs','Certifications']];
uxTabs[2]=[['Practice','Labs'],['Arena','Quiz & review']];
V.More=()=>`<div class="head"><h1>Extra tools</h1></div>${a32Group('Career & education',[['Academic','Academic Navigator','Degree and transfer planning','book'],['Discover','Opportunities','Career resources and applications','compass']])}${a32Group('Career preparation',[['Resume','Resume Generator','Create and print your resume','pen'],['Portfolio','Projects','Build and track your portfolio','brief']])}${a32Group('Study support',[['Focus','Focus timer','Study without distractions','bolt']])}`;
const a12Discover=V.Discover;V.Discover=()=>a12Discover()+a32Group('Applications',[['Application','Manage applications','Drafts, requirements and deadlines']]);
const a12Arena=V.Arena;V.Arena=()=>a12Arena()+(!a101Countdown&&(!arena||arena.finished)?`<details class="card"><summary>Knowledge review & exam preparation</summary>${a32Row('SkillQuiz','Knowledge review','Practice topics and review mistakes')}</details>`:'');
const a12Render=render;render=function(){a12Render();const w=document.querySelector('#main>.w');if(!w)return;
 const tabs=w.querySelector('.ux-tabs');if(tabs){const dest=({AutoPlan:'Planner',Adaptive:'PlanManager',Roadmap:'Journey',Goals:'Journey',LearningDetails:'Journey',Careers:'AllRoadmaps',CareerPathways:'AllRoadmaps',SkillQuiz:'Arena',Training:'Practice'})[page]||page;for(const b of tabs.querySelectorAll('button')){const active=b.dataset.a==='go:'+dest;b.className=active?'selected a12-active':'a12-inactive';b.toggleAttribute('aria-current',active);if(active)b.setAttribute('aria-current','page')}w.querySelectorAll('.app-back').forEach(b=>b.remove());}
 const tabDest=new Set([...w.querySelectorAll('.ux-tabs [data-a]')].map(b=>b.dataset.a));
 // Only remove duplicate navigation, never submit, state-changing or contextual controls.
 w.querySelectorAll('.head button[data-a],.compact-actions button[data-a],.practice-shortcuts button[data-a]').forEach(b=>{if(tabDest.has(b.dataset.a))b.remove()});
 w.querySelectorAll('.compact-actions,.practice-shortcuts').forEach(x=>{if(!x.children.length)x.remove()});
 if(page==='Journey'){w.querySelectorAll('.compact-actions [data-a="go:Coach"]').forEach(b=>b.remove());}
 if(page==='Practice'){w.querySelectorAll('.practice-hero,.practice-shortcuts,.head [data-a="go:Journey"]').forEach(x=>x.remove());}
 if(page==='PlanManager'){w.querySelectorAll('.a33-bar [data-a33="plan"],.a33-bar [data-a33="event"]').forEach(b=>b.remove());w.querySelectorAll('.a33-bar:empty').forEach(b=>b.remove());}
 if(page==='Discover'){const links=[...w.querySelectorAll('[data-a="go:Application"]')];links.slice(0,-1).forEach(b=>b.remove());}
 if(page==='Growth'){const seen=new Set();w.querySelectorAll('button[data-a^="go:"]').forEach(b=>{if(seen.has(b.dataset.a))b.remove();else seen.add(b.dataset.a)});}
 // Keep notifications, progress, and settings reachable from the profile.
 if(page==='Profile'){
  const notifications=`<section class="card profile-notifications" aria-label="Notifications">${a32Row('AuraNotifications','Notifications','No unread notifications','bell')}</section>`;
  const heading=w.querySelector(':scope > .head');
  if(heading)heading.insertAdjacentHTML('afterend',notifications);else w.insertAdjacentHTML('afterbegin',notifications);
  const missing=[['Growth','Progress','Learning evidence and achievements'],['Settings','Settings','Appearance and preferences']].filter(([d])=>!w.querySelector('[data-a="go:'+d+'"]'));
  if(missing.length)w.insertAdjacentHTML('beforeend',a32Group('Account',missing));
  syncProfileNotifications();
 }
 if(page==='PlanManager'&&a11Selecting){const xs=a35Groups().get(a35Group)||[];const all=w.querySelector('[data-a35-action="all"]');if(all){all.textContent=xs.length&&xs.every(x=>a35Selected.has(x.id))?'Deselect all':'Select all';all.dataset.a35Action=xs.length&&xs.every(x=>a35Selected.has(x.id))?'clear':'all';}const add=w.querySelector('[data-a35-add]');if(add)add.hidden=true;}
};
document.addEventListener('click',e=>{if(e.target.closest('[data-a12-ai]')){page='Coach';render();coachWorkspace.draft('Help me create or modify a study plan.');window.scrollTo(0,0)}});

// v1.2.1: shared selection-first controls for saved collections.
const a121Open=a33Open;
a33Open=function(k){a121Open(k);const d=[...document.querySelectorAll('dialog.a33-dialog')].at(-1);if(!d||!d.open||!d.querySelector('[data-index]'))return;const checks=[...d.querySelectorAll('[data-index]')],rows=a34Rows(k),all=d.querySelector('[data-all]');if(k!=='task')return;const actions=d.querySelector('.a33-actions');for(const [label,done] of [['Mark as done',true],['Redo',false]]){const b=document.createElement('button');b.type='button';b.textContent=label;actions.prepend(b);const chosen=()=>rows.filter((r,i)=>checks[i]?.checked).map(r=>r.ref);const sync=()=>{b.hidden=!chosen().some(t=>!!t.d!==done);b.disabled=b.hidden};d.addEventListener('change',sync);sync();b.onclick=()=>{const refs=new Set(chosen());const old=s.tasks;s.tasks=old.map(t=>refs.has(t)?{...t,d:done}:t);if(!save()){s.tasks=old;toast('Could not save changes');return}d.close();render();toast('Tasks updated')}}};
const a121Render=render;render=function(){a121Render();if(page==='PlanManager')a11Sync();document.querySelectorAll('.a33-bar [data-a33="task"]').forEach(b=>b.textContent='Select tasks')};

// v1.3 quality: compact selection, stable quiz lifecycle, accessible controls.
const qualityRender=render;render=function(){qualityRender();const w=document.querySelector('#main>.w');if(!w)return;for(const b of w.querySelectorAll('button[data-a35-toggle]')){b.setAttribute('aria-label',b.textContent+' '+(b.closest('article')?.querySelector('strong')?.textContent||'session'));}if(page==='PlanManager'){for(const label of w.querySelectorAll('.a35-select')){const input=label.querySelector('input');if(input)input.setAttribute('aria-label','Select '+(label.closest('article')?.querySelector('strong')?.textContent||'session'));}for(const b of w.querySelectorAll('.a11-bulk button'))if(b.hidden)b.disabled=true;}if(page!=='Arena'&&a101Countdown){clearInterval(arenaTimer);a101Countdown=0;}if(page!=='Arena'&&arena&&!arena.finished){clearInterval(arenaTimer);arena=null;}};


// Calendar: derive visual status from saved sessions on every render.
const a132Calendar=render;
render=function(){a132Calendar();if(page!=='Calendar')return;
 const visible=calendarEvents();
 document.querySelectorAll('#main .plan-day').forEach(b=>{
 const date=b.dataset.a?.slice(4), rows=visible.filter(x=>x.date===date), study=rows.filter(isStudyPlanEvent), done=study.filter(adaptiveFinished).length;
 b.classList.remove('a35-day-study','a35-day-done');
 const status=study.length?(done===study.length?'done':done?'partial':'study'):rows.length?'other':'empty';
 b.dataset.a132=status;
 b.setAttribute('aria-label',`${date}, ${study.length} study sessions, ${done} completed, ${rows.length-study.length} other events`);
 const stack=b.querySelector('.plan-event-stack');if(!stack)return;
 stack.innerHTML=rows.slice(0,2).map(x=>`<span class="a132-event" title="${esc(x.title||'Session')}">${isStudyPlanEvent(x)&&adaptiveFinished(x)?'✓ ':''}${esc(x.title||'Session')}</span>`).join('')+(rows.length>2?`<span class="a132-event">+${rows.length-2} more</span>`:'');
 if(study.length){const count=document.createElement('span');count.className='a132-count';count.textContent=done===study.length?'✓ '+done+'/'+study.length:done+'/'+study.length;stack.prepend(count)}
 });
 const legend=document.querySelector('#main .plan-legend');if(legend)legend.innerHTML='<span class="a132-key study">Planned</span><span class="a132-key partial">In progress</span><span class="a132-key done">Completed</span><span class="a132-key other">Other event</span>';
 const caption=document.querySelector('#main .plan-caption');if(caption){const rows=visible.filter(x=>x.date.startsWith(ld(new Date(month.getFullYear(),month.getMonth(),1)).slice(0,7))),study=rows.filter(isStudyPlanEvent);caption.textContent=`${study.length} study sessions · ${study.filter(adaptiveFinished).length} completed · ${rows.length-study.length} other events`}
};
function openCalendarDay(date) {
  sel = date;
  ed = null;
  calendarEditing = false;
  render();

  const dialog = document.createElement('dialog');
  dialog.className = 'a33-dialog calendar-day-dialog';
  dialog.setAttribute('aria-labelledby', 'calendar-day-title');

  function showDay() {
    const items = s.events.filter(item => item.date === date).sort(bySchedule);
    dialog.innerHTML = `<header class="calendar-day-header"><h2 id="calendar-day-title">${calendarLabel(date)}</h2><p>${items.length} ${items.length === 1 ? 'scheduled item' : 'scheduled items'}</p></header>
      <div role="alert"></div>
      ${items.map(item => `<article class="agenda-item">
        <h3>${esc(item.title)}</h3><p>${esc(item.time)} · ${esc(item.minutes || 60)} min${adaptiveFinished(item) ? ' · Completed' : ''}</p>
        <div class="calendar-day-item-actions"><button type="button" class="b g" data-edit-day="${esc(item.id)}" aria-label="Edit ${esc(item.title)}">Edit</button>
        <button type="button" class="b g danger" data-delete-day="${esc(item.id)}" aria-label="Delete ${esc(item.title)}">Delete</button></div>
      </article>`).join('') || '<p>No plans scheduled.</p>'}
      <footer class="calendar-day-actions"><button type="button" class="b g" data-close-day>Close</button><button type="button" class="b" data-add-day>Add plan</button></footer>`;
    if (dialog.open) dialog.querySelector('[data-add-day]').focus();
  }

  function updateEvents(events) {
    const previous = s.events;
    s.events = events;
    if (!save()) {
      s.events = previous;
      dialog.querySelector('[role="alert"]').textContent = 'Could not save your changes.';
      return;
    }
    render();
    showDay();
  }

  function editDay(item) {
    dialog.innerHTML = `<header class="calendar-day-header"><h2 id="calendar-day-title">${item ? 'Edit calendar item' : 'Add plan'}</h2><p>Set the details for this calendar item.</p></header>
      <form class="calendar-day-form">
        <label class="calendar-day-wide">Title<input name="title" required maxlength="180" value="${esc(item?.title || '')}"></label>
        <label class="calendar-day-wide">Date<input name="date" type="date" required value="${esc(item?.date || date)}"></label>
        <label>Time<input name="time" type="time" required value="${esc(item?.time || '18:00')}"></label>
        <label>Minutes<input name="minutes" type="number" required min="5" max="720" value="${Number(item?.minutes) || 60}"></label>
        <p role="alert" class="calendar-day-wide"></p><div class="calendar-day-actions calendar-day-wide"><button type="button" class="b g" data-back-day>Cancel</button>
        <button type="submit" class="b">${item ? 'Save changes' : 'Add plan'}</button></div>
      </form>`;
    const form = dialog.querySelector('form');
    form.elements.title.focus();
    form.onsubmit = event => {
      event.preventDefault();
      event.stopPropagation();
      const fields = new FormData(form);
      const updated = {
        ...(item || {id: rid(), source: 'planner', type: 'Study session', goal: s.goal,
          sequenceId: rid(), planName: fields.get('title').trim(), reminder: 15}),
        title: fields.get('title').trim(), date: fields.get('date'), time: fields.get('time'),
        minutes: Number(fields.get('minutes')), notified: false
      };
      const error = pmCheck([updated], item ? [item.id] : []);
      if (error) {
        form.querySelector('[role="alert"]').textContent = error;
        return;
      }
      updateEvents(s.events.filter(row => row.id !== updated.id).concat(updated));
    };
  }

  dialog.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-close-day')) dialog.close();
    if (button.hasAttribute('data-back-day')) showDay();
    if (button.hasAttribute('data-add-day')) editDay();
    if (button.dataset.editDay) {
      const item = s.events.find(row => row.id === button.dataset.editDay);
      if (item) editDay(item);
    }
    if (button.dataset.deleteDay) {
      const item = s.events.find(row => row.id === button.dataset.deleteDay);
      if (item && window.confirm(`Delete “${item.title}”?`)) {
        updateEvents(s.events.filter(row => row.id !== item.id));
      }
    }
  });
  dialog.addEventListener('close', () => {
    dialog.remove();
    document.querySelector(`.plan-day[data-a="day:${date}"]`)?.focus();
  });
  showDay();
  document.body.append(dialog);
  dialog.showModal();
}

document.addEventListener('click', event => {
  const day = event.target.closest('.plan-day[data-a^="day:"]');
  if (page !== 'Calendar' || !day) return;
  event.stopImmediatePropagation();
  openCalendarDay(day.dataset.a.slice(4));
}, true);

const blankResumeExperience = () => ({role: '', employer: '', location: '', start: '', end: '', present: false, dates: '', details: ''});
const blankResumeEducation = () => ({degree: '', school: '', location: '', start: '', end: '', gpa: '', coursework: ''});
const resumeExperienceFields = ['role', 'employer', 'location', 'start', 'end', 'dates', 'details'];
const resumeEducationFields = ['degree', 'school', 'location', 'start', 'end', 'gpa', 'coursework'];

function resumeDraft() {
  const draft = s.resume || {};
  return {
    firstName: s.firstName || '', lastName: s.lastName || '', email: '', phone: '', summary: '', skills: '',
    ...draft,
    education: typeof draft.education === 'string' ? draft.education : '',
    schools: draft.schools || [blankResumeEducation()],
    experience: draft.experience || [blankResumeExperience()],
    certificates: draft.certificates || {}
  };
}
function resumeCertifications() {
  const names = new Set([...Object.keys(s.certs || {}), ...Object.keys(s.connected?.cert || {})]);
  return [...names].filter(name => certState(name) === 'passed')
    .sort((a, b) => a.localeCompare(b))
    .filter((name, index, all) => all.findIndex(other => other.toLowerCase() === name.toLowerCase()) === index);
}
function resumeInput(label, name, value = '', type = 'text') {
  return `<label>${label}<input name="${name}" type="${type}" value="${esc(value)}"></label>`;
}
function resumeTextarea(label, name, value = '') {
  return `<label>${label}<textarea name="${name}" rows="3">${esc(value)}</textarea></label>`;
}

V.Resume = () => {
  const draft = resumeDraft();
  return `<div class="head"><h1>Resume Generator</h1></div>
    <form id="resume-form" class="card resume-form" novalidate>
      <label>First name<input name="firstName" autocomplete="given-name" required value="${esc(draft.firstName)}"></label>
      <label>Last name<input name="lastName" autocomplete="family-name" required value="${esc(draft.lastName)}"></label>
      ${resumeInput('Email', 'email', draft.email, 'email')}
      ${resumeInput('Phone', 'phone', draft.phone, 'tel')}
      ${resumeTextarea('Professional summary', 'summary', draft.summary)}
      <h2>Work experience</h2>
      ${draft.experience.map((entry, index) => `<fieldset data-resume-job><legend>Experience ${index + 1}</legend>
        ${resumeInput('Job title', 'role', entry.role)}
        ${resumeInput('Employer', 'employer', entry.employer)}
        ${resumeInput('Location', 'location', entry.location)}
        ${resumeInput('Start date', 'start', entry.start, 'month')}
        ${resumeInput('End date', 'end', entry.end, 'month')}
        <label><input type="checkbox" name="present" ${entry.present ? 'checked' : ''}> Currently working here</label>
        ${entry.dates ? resumeInput('Previous date text (clear when replacing with dates above)', 'dates', entry.dates) : '<input name="dates" type="hidden" value="">'}
        ${resumeTextarea('Achievements — one bullet per line', 'details', entry.details)}
        ${draft.experience.length > 1 ? `<button type="button" class="b g" data-resume-remove="experience:${index}">Remove experience ${index + 1}</button>` : ''}
      </fieldset>`).join('')}
      <button class="b g" type="button" data-resume-add="experience">Add experience</button>
      <h2>Education</h2>
      ${draft.education ? resumeTextarea('Previous education text (clear when replacing with entries below)', 'education', draft.education) : '<input type="hidden" name="education" value="">'}
      ${draft.schools.map((entry, index) => `<fieldset data-resume-school><legend>Education ${index + 1}</legend>
        ${resumeInput('Degree', 'degree', entry.degree)}
        ${resumeInput('School', 'school', entry.school)}
        ${resumeInput('Location', 'location', entry.location)}
        ${resumeInput('Start date', 'start', entry.start, 'month')}
        ${resumeInput('End date', 'end', entry.end, 'month')}
        ${resumeInput('GPA (optional)', 'gpa', entry.gpa)}
        ${resumeTextarea('Relevant coursework (optional)', 'coursework', entry.coursework)}
        ${draft.schools.length > 1 ? `<button type="button" class="b g" data-resume-remove="schools:${index}">Remove education ${index + 1}</button>` : ''}
      </fieldset>`).join('')}
      <button class="b g" type="button" data-resume-add="schools">Add education</button>
      ${resumeTextarea('Professional skills — one bullet per line', 'skills', draft.skills)}
      <h2>Certificates</h2>
      ${resumeCertifications().map(name => {
        const certificate = draft.certificates[name] || {};
        const date = certificate.date ?? s.connected?.cert?.[name]?.date ?? '';
        return `<fieldset data-resume-cert="${esc(name)}"><legend>${esc(name)}</legend>
          ${resumeInput('Completion date (optional)', 'date', date, 'date')}
          ${resumeTextarea('Description — one bullet per line (optional)', 'description', certificate.description)}
        </fieldset>`;
      }).join('') || '<p>Mark certifications as passed in Certifications to include them here.</p>'}
      <p role="alert" id="resume-error"></p>
      <button type="submit" class="b">Preview resume</button>
    </form>
    <div id="resume-output" hidden><div class="row"><button type="button" class="b" data-resume-print>Print / Save as PDF</button></div>
      <article id="resume-preview" tabindex="-1" aria-label="Resume preview"></article></div>`;
};

function persistResume(form) {
  const data = new FormData(form);
  const previous = s.resume;
  const draft = resumeDraft();
  const readEntries = (selector, fields) => [...form.querySelectorAll(selector)].map(fieldset =>
    Object.fromEntries(fields.map(field => [field, fieldset.querySelector(`[name="${field}"]`).value]))
  );
  const certificates = {...draft.certificates};
  for (const fieldset of form.querySelectorAll('[data-resume-cert]')) {
    certificates[fieldset.dataset.resumeCert] = {
      date: fieldset.querySelector('[name="date"]').value,
      description: fieldset.querySelector('[name="description"]').value
    };
  }
  s.resume = {
    ...draft,
    ...Object.fromEntries(['firstName', 'lastName', 'email', 'phone', 'summary', 'education', 'skills'].map(field => [field, data.get(field)])),
    experience: readEntries('[data-resume-job]', resumeExperienceFields).map((entry, index) => ({
      ...entry, present: form.querySelectorAll('[data-resume-job]')[index].querySelector('[name="present"]').checked
    })),
    schools: readEntries('[data-resume-school]', resumeEducationFields),
    certificates
  };
  if (save()) {
    form.querySelector('[role="alert"]').textContent = '';
    return true;
  }
  s.resume = previous;
  form.querySelector('[role="alert"]').textContent = 'Could not save your resume.';
  return false;
}

function resumeBullets(text) {
  const lines = String(text || '').split('\n').map(line => line.trim().replace(/^[•*-]\s+/, '')).filter(Boolean);
  return lines.length ? `<ul>${lines.map(line => `<li>${esc(line)}</li>`).join('')}</ul>` : '';
}
function resumeDate(value) {
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(value || '')) return '';
  return new Date(value.slice(0, 7) + '-01T12:00:00').toLocaleDateString('en-US', {month: 'short', year: 'numeric'});
}
function resumeDateRange(entry) {
  const dates = [resumeDate(entry.start), entry.present ? 'Present' : resumeDate(entry.end)].filter(Boolean).join(' – ');
  return dates || entry.dates || '';
}
function resumeSection(title, content) {
  return content ? `<section><h3>${title}</h3>${content}</section>` : '';
}
function showResumePreview() {
  const draft = resumeDraft();
  const jobs = draft.experience.filter(entry => [...resumeExperienceFields].some(field => String(entry[field] || '').trim()));
  const schools = draft.schools.filter(entry => resumeEducationFields.some(field => String(entry[field] || '').trim()));
  const preview = document.getElementById('resume-preview');
  preview.innerHTML = `<header><h2>${esc(draft.firstName.trim())} ${esc(draft.lastName.trim())}</h2>
    ${draft.email.trim() ? `<p>${esc(draft.email.trim())}</p>` : ''}
    ${draft.phone.trim() ? `<p>${esc(draft.phone.trim())}</p>` : ''}</header>
    ${resumeSection('Professional Summary', draft.summary.trim() ? `<p>${esc(draft.summary.trim())}</p>` : '')}
    ${resumeSection('Work Experience', jobs.map(job => `<div class="resume-entry">
      <div class="resume-entry-heading"><h4>${esc(job.role)}</h4><span>${esc(resumeDateRange(job))}</span></div>
      <p class="resume-organization">${[job.employer, job.location].filter(Boolean).map(esc).join(' – ')}</p>
      ${resumeBullets(job.details)}</div>`).join(''))}
    ${resumeSection('Education', (draft.education.trim() ? `<p>${esc(draft.education.trim())}</p>` : '') + schools.map(school => `<div class="resume-entry">
      <div class="resume-entry-heading"><h4>${esc(school.degree)}</h4><span>${esc(resumeDateRange(school))}</span></div>
      <p class="resume-organization">${[school.school, school.location].filter(Boolean).map(esc).join(' – ')}</p>
      ${resumeBullets([school.gpa ? 'GPA: ' + school.gpa : '', school.coursework ? 'Relevant Coursework: ' + school.coursework : ''].filter(Boolean).join('\n'))}</div>`).join(''))}
    ${resumeSection('Professional Skills', resumeBullets(draft.skills))}
    ${resumeSection('Certificates', resumeCertifications().map(name => {
      const certificate = draft.certificates[name] || {};
      return `<div class="resume-entry"><div class="resume-entry-heading"><h4>${esc(name)}</h4>
        <span>${esc(resumeDate(certificate.date ?? s.connected?.cert?.[name]?.date))}</span></div>
        ${resumeBullets(certificate.description)}</div>`;
    }).join(''))}`;
  preview.parentElement.hidden = false;
  preview.focus({preventScroll: true});
  preview.scrollIntoView({behavior: document.documentElement.dataset.reduceMotion === 'true' ? 'instant' : 'smooth', block: 'start'});
}

document.addEventListener('input', event => {
  const form = event.target.closest('#resume-form');
  if (!form) return;
  persistResume(form);
  document.getElementById('resume-output').hidden = true;
});

document.addEventListener('submit', event => {
  if (event.target.id !== 'resume-form') return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const form = event.target;
  if (!form.elements.firstName.value.trim() || !form.elements.lastName.value.trim()) {
    form.querySelector('[role="alert"]').textContent = 'Enter both your first and last name.';
    (!form.elements.firstName.value.trim() ? form.elements.firstName : form.elements.lastName).focus();
    return;
  }
  if (!form.reportValidity()) return;
  if (persistResume(form)) showResumePreview();
}, true);

document.addEventListener('click', event => {
  const button = event.target.closest('[data-resume-add], [data-resume-remove], [data-resume-print]');
  if (!button) return;
  if (button.hasAttribute('data-resume-print')) {
    showResumePreview();
    window.print();
    return;
  }
  const form = button.closest('form');
  if (!persistResume(form)) return;
  const adding = button.hasAttribute('data-resume-add');
  const [collection, index] = adding ? [button.dataset.resumeAdd] : button.dataset.resumeRemove.split(':');
  const previous = s.resume[collection];
  s.resume[collection] = adding ? [...previous, collection === 'schools' ? blankResumeEducation() : blankResumeExperience()]
    : previous.filter((_, position) => position !== Number(index));
  if (!save()) {
    s.resume[collection] = previous;
    form.querySelector('[role="alert"]').textContent = 'Could not save your resume.';
    return;
  }
  render();
  const selector = collection === 'schools' ? '[data-resume-school]' : '[data-resume-job]';
  document.querySelector(adding ? `#resume-form ${selector}:last-of-type input` : `[data-resume-add="${collection}"]`)?.focus();
});

// Keep the visible page in the URL so refresh restores the same destination.
const renderWithPageAddress = render;
render = function() {
  renderWithPageAddress();
  const hash = '#' + encodeURIComponent(page);
  if (location.hash !== hash) {
    try { window.history.replaceState(window.history.state, '', location.pathname + location.search + hash); }
    catch {}
  }
};
try {
  const destination = decodeURIComponent(location.hash.slice(1));
  if (Object.hasOwn(V, destination) && typeof V[destination] === 'function') page = destination;
} catch {}
render();checkReminders();setInterval(checkReminders,15000);

// Personalized quizzes are taken and scored by Practice, never by the model.
let connectedAttempt=null;
const connectedPractice=V.Practice;
V.Practice=()=>connectedPractice()+`<section class="card"><h2>Personalized practice</h2>${(s.workspace?.quizzes||[]).map(q=>`<button class="a32-row" data-personal-quiz="${esc(q.id)}">${esc(q.title)} · ${q.questions.length} questions</button>`).join('')||'<p>Ask Chat to create a quiz for your current topic or missed questions.</p>'}<button class="b g" data-connected-chat="Create a personalized practice quiz based on my learning progress and mistakes.">Ask Chat for practice</button></section>`+personalQuizView();
function personalQuizView(){
 if(!connectedAttempt)return '';
 const q=s.workspace?.quizzes.find(x=>x.id===connectedAttempt.quiz),item=q?.questions[connectedAttempt.index];
 if(!q)return '';
 if(connectedAttempt.finished)return `<section class="card"><h2>Practice results</h2><p>${connectedAttempt.score}/${q.questions.length} correct</p>${q.questions.map((x,i)=>`<p>${esc(x.prompt)}<br>${esc(x.explanation)} · ${connectedAttempt.answers[i]===x.answer?'Correct':'Review'}</p>`).join('')}<button class="b g" data-connected-chat="Help me review my latest personalized quiz mistakes.">Review with Chat</button></section>`;
 return `<section class="card"><h2>${esc(q.title)}</h2><p>Question ${connectedAttempt.index+1}/${q.questions.length}</p><h3>${esc(item.prompt)}</h3>${item.choices.map((choice,i)=>`<button class="opt" data-personal-answer="${i}">${esc(choice)}</button>`).join('')}</section>`;
}
document.addEventListener('click',event=>{
 const start=event.target.closest('[data-personal-quiz]'),answer=event.target.closest('[data-personal-answer]'),chat=event.target.closest('[data-connected-chat]');
 if(chat){page='Coach';render();coachWorkspace.draft(chat.dataset.connectedChat,{kind:chat.dataset.sourcePage||'practice',id:chat.dataset.sourceId||'',title:chat.dataset.sourceTitle||chat.dataset.sourcePage||'Practice',goal:s.goal});return;}
 if(start){connectedAttempt={id:rid(),quiz:start.dataset.personalQuiz,index:0,score:0,answers:[],finished:false};render();return;}
 if(!answer||!connectedAttempt||connectedAttempt.finished)return;
 const q=s.workspace.quizzes.find(x=>x.id===connectedAttempt.quiz);if(!q)return;
 const index=connectedAttempt.index,chosen=Number(answer.dataset.personalAnswer);
 if(!Number.isInteger(chosen)||chosen<0||chosen>3)return;
 connectedAttempt.answers.push(chosen);if(chosen===q.questions[index].answer)connectedAttempt.score++;
 connectedAttempt.index++;
 if(connectedAttempt.index===q.questions.length){
  const next=JSON.parse(JSON.stringify(s)),quiz=next.workspace.quizzes.find(x=>x.id===q.id);
  quiz.attempts.push({id:connectedAttempt.id,date:new Date().toISOString(),score:connectedAttempt.score,total:q.questions.length,answers:connectedAttempt.answers});
  next.connected ||= {cert:{},attempts:[],applications:[]};
  next.connected.attempts.push({id:connectedAttempt.id,date:new Date().toISOString(),goal:q.goal,quiz:q.id,score:connectedAttempt.score,total:q.questions.length});
  next.practiceMiss ||= {};next.practiceMiss[q.goal] ||= {};
  q.questions.forEach((x,i)=>{if(connectedAttempt.answers[i]!==x.answer)next.practiceMiss[q.goal][q.id+':'+i]={q:x.prompt,o:x.choices,a:x.choices[x.answer],e:x.explanation};});
  const old=s;s=next;if(!save()){s=old;connectedAttempt.answers.pop();connectedAttempt.index--;if(chosen===q.questions[index].answer)connectedAttempt.score--;return;}
  connectedAttempt.finished=true;
 }
 render();
});
const connectedRender=render;
render=function(){connectedRender();const w=document.querySelector('#main>.w');if(!w)return;
 if(['PlanManager','Calendar','Journey','StudyLibrary','Arena','SkillQuiz','Today','Certs'].includes(page)){
  const b=document.createElement('button');b.className='b g';b.dataset.connectedChat=page==='PlanManager'?('Help me review or modify my study plan: '+(a35Groups().get(a35Group)?.[0]?.planName||a35Group)):('Help me with my current '+page+' records.');b.dataset.sourcePage=page;b.dataset.sourceId=page==='PlanManager'?a35Group:'';b.dataset.sourceTitle=page==='PlanManager'?(a35Groups().get(a35Group)?.[0]?.planName||a35Group):page;b.textContent='Discuss with Chat';w.append(b);
 }
};

render();

window.addEventListener('storage',event=>{if(event.key!==nowraDemoStorage.eventKey(storeKey)||!event.newValue)return;try{const next=JSON.parse(event.newValue);if(next&&Array.isArray(next.events)&&Array.isArray(next.tasks)){s=next;syncRoadmap();render();}}catch{}});

function connectedLessonHTML(lesson){return '<details class="lesson-detail"><summary>View lesson</summary><p>'+esc(lesson.objective)+'</p><ol>'+lesson.steps.map(step=>{const r=lesson.resources?.find(r=>r.id===step.resourceId);return '<li>'+step.minutes+' min · '+esc(step.instructions)+(r&&/^https:\/\//.test(r.url)?' <a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a>':'')+'</li>';}).join('')+'</ol><p>Exercise: '+esc(lesson.exercise)+'</p><p>Check: '+esc(lesson.completionCheck)+'</p></details>';}
