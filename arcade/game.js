/* Simulation and lifecycle. No arbitrary code execution or remote services. */
(() => {
  const D=Overdrive, R=D.renderer, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), rand=(a,b)=>a+Math.random()*(b-a);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),touch=matchMedia('(pointer: coarse)');
  const defaults={quality:'high',reducedMotion:reduced.matches,reducedEffects:false,autoFire:true,audio:false,sfxVolume:65,musicVolume:25};
  const emptyRecord=()=>({best:0,kills:0,sectors:0,bosses:0,combo:1,items:0,wins:0,ships:[],achievements:[],tutorialSeen:false});
  const G={screen:'home',selectedShip:0,previewShip:0,skin:'standard',mode:'campaign',settings:{...defaults},record:emptyRecord(),run:null,scale:1,keys:{},pointer:null,particleBudget:180,performance:{frames:[],simulation:[],render:[],adaptations:0},ready:false,closed:false};
  let raf=0,last=0,clock=0,renderLast=0,hudTime=0,noticeTimer=0,noticeText='',slowFrames=0,ro=null;
  const controller=new AbortController();G.signal=controller.signal;
  function load(){try{const data=JSON.parse(localStorage.getItem('pph-overdrive-v3')||'null');if(data?.v===3){G.record={...emptyRecord(),...data.record};G.settings={...defaults,...data.settings};G.selectedShip=clamp(Number(data.ship)||0,0,2);G.skin=['standard','arctic','eclipse'].includes(data.skin)?data.skin:'standard';G.mode=['campaign','endless','survival'].includes(data.mode)?data.mode:'campaign';}else G.record.best=Math.max(0,Number(localStorage.getItem('pph-asteroid-best-v2'))||0);}catch{document.getElementById('storage-notice').hidden=false;}
    for(const key of ['best','kills','sectors','bosses','combo','items','wins'])G.record[key]=clamp(Number(G.record[key])||0,0,1e12);
    for(const key of ['ships','achievements'])if(!Array.isArray(G.record[key]))G.record[key]=[];
    G.record.ships=G.record.ships.filter(x=>D.ships.some(s=>s.id===x));G.record.achievements=G.record.achievements.filter(x=>D.achievements.some(a=>a.id===x));
    if(!['low','medium','high'].includes(G.settings.quality))G.settings.quality='high';for(const key of ['reducedMotion','reducedEffects','autoFire','audio'])G.settings[key]=!!G.settings[key];for(const key of ['sfxVolume','musicVolume'])G.settings[key]=clamp(Number(G.settings[key])||0,0,100);G.previewShip=G.selectedShip;
    if(!skinUnlocked(G.skin))G.skin='standard';
  }
  function save(){try{localStorage.setItem('pph-overdrive-v3',JSON.stringify({v:3,record:G.record,settings:G.settings,ship:G.selectedShip,skin:G.skin,mode:G.mode}));}catch{document.getElementById('storage-notice').hidden=false;}}
  function skinUnlocked(skin){return skin==='standard'||skin==='arctic'&&G.record.sectors>=2||skin==='eclipse'&&G.record.bosses>=1;}
  function notify(text){noticeText=text;clearTimeout(noticeTimer);D.ui?.notice(text,true);noticeTimer=setTimeout(()=>D.ui?.notice(text,false),3000);}
  function achievementCheck(){for(const a of D.achievements){if(!G.record.achievements.includes(a.id)&&a.test(G.record)){G.record.achievements.push(a.id);notify('Achievement unlocked / '+a.name);audio.effect('collect');}}save();}
  const audio={ctx:null,sfx:null,music:null,hum:[],nextNote:0,note:0,lastShot:0,
    unlock(){if(!G.settings.audio)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!this.ctx){this.ctx=new AC();this.sfx=this.ctx.createGain();this.music=this.ctx.createGain();this.sfx.connect(this.ctx.destination);this.music.connect(this.ctx.destination);}if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});this.levels();}catch{notify('Audio unavailable in this browser. Flight systems remain online.');}},
    levels(){if(this.ctx){this.sfx.gain.setTargetAtTime(G.settings.audio?G.settings.sfxVolume/100*.3:0,this.ctx.currentTime,.05);this.music.gain.setTargetAtTime(G.settings.audio?G.settings.musicVolume/100*.16:0,this.ctx.currentTime,.1);}},
    tone(freq,duration=.12,type='sine',gain=.2,end=0,music=false){if(!G.settings.audio||!this.ctx||this.ctx.state!=='running')return;const t=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain(),f=this.ctx.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(freq,t);if(end)o.frequency.exponentialRampToValueAtTime(Math.max(25,end),t+duration);f.type='lowpass';f.frequency.value=type==='sawtooth'?2400:4000;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,gain),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(f);f.connect(g);g.connect(music?this.music:this.sfx);o.start();o.stop(t+duration+.02);o.onended=()=>{o.disconnect();f.disconnect();g.disconnect();};},
    effect(kind){if(!G.settings.audio||!this.ctx)return;const t=this.ctx.currentTime;if(kind==='shot'){if(t-this.lastShot<.08)return;this.lastShot=t;this.tone(1300,.07,'sawtooth',.12,260);}else if(kind==='explosion'){this.tone(125,.35,'sawtooth',.45,30);this.tone(70,.4,'triangle',.35,25);}else if(kind==='shield')this.tone(370,.3,'sine',.35,900);else if(kind==='collect'){this.tone(600,.2,'sine',.3,1200);this.tone(900,.25,'triangle',.17,1500);}else if(kind==='boss')this.tone(65,.8,'sawtooth',.35,110);else if(kind==='boost')this.tone(95,.45,'sawtooth',.25,750);else if(kind==='hit')this.tone(210,.09,'triangle',.18,80);else this.tone(700,.06,'sine',.16,500);},
    update(dt){if(!G.settings.audio||G.screen!=='playing'||!this.ctx)return;if(!this.hum.length){for(const freq of [55,82.4]){const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='sine';o.frequency.value=freq;g.gain.value=.12;o.connect(g);g.connect(this.music);o.start();this.hum.push({o,g});}}this.nextNote-=dt;if(this.nextNote<=0){this.nextNote=1.6;this.tone([164.8,220,246.9,196,130.8,164.8][this.note++%6],1.4,'sine',.12,0,true);}},
    hush(){if(this.ctx&&this.music){this.music.gain.setTargetAtTime(0,this.ctx.currentTime,.03);}for(const {o,g} of this.hum){try{o.stop();o.disconnect();g.disconnect();}catch{}}this.hum=[];this.nextNote=0;},
    close(){this.hush();if(this.ctx){this.ctx.close().catch(()=>{});this.ctx=null;}}
  };
  function resize(){const oldW=R.width,oldH=R.height;R.resize(G.settings);G.scale=clamp(Math.min(R.width/1050,R.height/760),.64,1.16);if(G.run){const r=G.run;r.x=clamp(r.x/oldW*R.width,25,R.width-25);r.y=clamp(r.y/oldH*R.height,topBound(),bottomBound());r.targetX=r.x;r.targetY=r.y;for(const key of ['enemies','rocks','pickups','bullets','enemyBullets','particles','numbers'])for(const item of r[key]){item.x=item.x/oldW*R.width;item.y=item.y/oldH*R.height;}}G.particleBudget=G.settings.quality==='low'?45:G.settings.quality==='medium'?100:180;requestDraw();}
  function topBound(){return R.width<580?185:R.height<580?118:155;}
  function bottomBound(){return Math.max(topBound()+25,R.height-(R.width<580?155:R.height<580?95:130));}
  function resetInput(){G.keys={};G.pointer=null;}
  function changeScreen(screen){resetInput();G.screen=screen;if(screen!=='playing'){clearTimeout(noticeTimer);D.ui?.notice('',false);}if(screen!=='playing')audio.hush();D.ui?.show(screen);if(screen==='playing')last=performance.now();requestDraw();}
  function start(){if(!G.ready)return;audio.unlock();const s=D.ships[G.selectedShip];G.previewShip=G.selectedShip;
    const r={x:R.width*.5,y:bottomBound()-20,targetX:R.width*.5,targetY:bottomBound()-20,vx:0,vy:0,hull:s.hull,maxHull:s.hull,shield:s.shield,maxShield:s.shield,energy:100,damage:s.damage,fireRate:s.fireRate,speed:s.speed,extraShots:0,launchers:0,regen:0,magnet:65,cooldownScale:1,crit:.03,fireTimer:0,missileTimer:1,sector:1,sectorTime:0,time:0,kills:0,score:0,combo:1,comboKills:0,comboTime:0,spawnTimer:1.8,rockTimer:3,pickupTimer:6,bossSpawned:false,bossDefeated:false,invincible:2,shieldImpact:0,shake:0,slowMotion:0,effects:{shield:0,boost:0,freeze:0,triple:0,emp:0,missile:0,magnet:0,multiplier:0,plasma:0,quantum:0,core:0},inventory:{shield:2,boost:2,freeze:2,emp:1},cooldowns:{shield:0,boost:0,freeze:0,emp:0},enemies:[],rocks:[],pickups:[],bullets:[],enemyBullets:[],particles:[],numbers:[],build:[],upgradeChoices:[],tutorial:G.record.tutorialSeen?-1:0,tutorialOrigin:R.width*.5,resultSaved:false,warning:0};
    G.run=r;if(!G.record.ships.includes(s.id))G.record.ships.push(s.id);achievementCheck();G.performance.frames=[];G.performance.simulation=[];G.performance.render=[];G.performance.adaptations=0;changeScreen('playing');notify(r.tutorial>=0?'Flight training / Your first mission starts here.':'Launch confirmed / '+s.name+' online.');D.ui?.tutorial();audio.effect('boost');
  }
  function finishTutorial(){if(!G.run)return;G.run.tutorial=-1;G.record.tutorialSeen=true;save();D.ui?.tutorial();notify('Flight training complete / Hostile signatures detected.');}
  function tutorialStep(step){const r=G.run;if(r&&r.tutorial===step){r.tutorial++;if(r.tutorial>2)finishTutorial();else D.ui?.tutorial();}}
  function burst(x,y,color,count=15,size=2){const r=G.run;if(!r)return;const budget=G.settings.reducedEffects?25:G.particleBudget;const n=Math.min(count,Math.max(0,budget-r.particles.length));for(let i=0;i<n;i++){const a=rand(0,Math.PI*2),v=rand(30,160)*G.scale;r.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand(.25,.75),max:.75,size:rand(.8,size),color,angle:a});}if(r.particles.length<budget)r.particles.push({x,y,vx:0,vy:0,life:.5,max:.5,size:12*G.scale,kind:'ring',color});}
  function number(x,y,text,color='#d0eaff'){if(G.settings.reducedMotion||G.settings.reducedEffects)return;const r=G.run;if(r.numbers.length<25)r.numbers.push({x,y,text:String(text),color,life:1});}
  function spawnEnemy(type,x=rand(.12,.88)*R.width,y=-70){const r=G.run,sp=D.enemies[type],factor=1+(r.sector-1)*.14+(G.mode==='survival'?.2:0);const e={type,x,y,baseX:x,vx:0,age:0,hp:sp.hp*factor,maxHp:sp.hp*factor,size:sp.size*G.scale,speed:sp.speed*G.scale*(1+Math.min(r.sector,12)*.025),fire:sp.fireRate+rand(.3,1.1),charge:0,hit:0,phase:rand(0,6),burst:0};r.enemies.push(e);return e;}
  function spawnRock(){const r=G.run,size=rand(38,82)*G.scale;r.rocks.push({x:rand(size,R.width-size),y:-size,size,hp:size*.8,angle:rand(0,6),spin:rand(-.6,.6),speed:rand(48,95)*G.scale,texture:Math.floor(rand(0,7))});}
  function spawnPickup(id,x=rand(.15,.85)*R.width,y=-25){G.run.pickups.push({id,x,y,size:34*G.scale,age:0});}
  function collect(id){const r=G.run;if(!r)return;G.record.items++;if(id==='shield'){r.inventory.shield++;r.shield=Math.min(r.maxShield,r.shield+25);}else if(['boost','freeze','emp'].includes(id))r.inventory[id]++;else if(id==='repair')r.hull=Math.min(r.maxHull,r.hull+30);else if(id==='quantum'){r.shield=r.maxShield;r.effects.quantum=8;}else if(id==='core'){r.energy=100;r.effects.core=10;r.effects.shield=Math.max(3,r.effects.shield);}else r.effects[id]=Math.max(r.effects[id],['magnet','missile'].includes(id)?18:id==='multiplier'?15:12);burst(r.x,r.y,'#a1f4d5',14);audio.effect('collect');notify(D.items.find(i=>i.id===id).name+' / '+D.items.find(i=>i.id===id).description);achievementCheck();D.ui?.hud();}
  function activate(id){const r=G.run;if(!r||G.screen!=='playing'||r.inventory[id]<1||r.cooldowns[id]>0)return false;const costs={shield:15,boost:20,freeze:25,emp:40};if(r.energy<costs[id]){notify('Insufficient energy / Wait for the core to recharge.');return false;}r.inventory[id]--;r.energy-=costs[id];r.cooldowns[id]={shield:10,boost:9,freeze:14,emp:18}[id]*r.cooldownScale;
    if(id==='shield'){r.effects.shield=D.ships[G.selectedShip].id==='titan'?7:5;r.shield=Math.min(r.maxShield,r.shield+15);audio.effect('shield');tutorialStep(2);}
    if(id==='boost'){r.effects.boost=D.ships[G.selectedShip].id==='velocity'?5:3.5;audio.effect('boost');}
    if(id==='freeze'){r.effects.freeze=5;audio.effect('shield');}
    if(id==='emp'){r.effects.emp=1;r.enemyBullets=[];for(const e of [...r.enemies])damageEnemy(e,160,false);burst(r.x,r.y,'#9affe0',35);audio.effect('explosion');}
    notify({shield:'Energy barrier active',boost:'Hyper boost / Phasing enabled',freeze:'Temporal field / Enemies slowed',emp:'EMP discharged / Hostile projectiles cleared'}[id]);D.ui?.hud();return true;
  }
  function fire(){const r=G.run;if(!r||r.fireTimer>0||G.screen!=='playing')return;const ship=D.ships[G.selectedShip],count=Math.min(9,ship.cannons+r.extraShots+(r.effects.triple>0?2:0)),core=r.effects.core>0;
    r.fireTimer=r.fireRate*(core?.55:1);for(let i=0;i<count;i++){const off=(i-(count-1)/2),vx=off*18*G.scale,crit=Math.random()<r.crit;r.bullets.push({x:r.x+off*11*G.scale,y:r.y-ship.size*G.scale*.3,vx,vy:-740*G.scale,damage:r.damage*(r.effects.plasma>0?1.7:1)*(crit?2:1),kind:r.effects.plasma>0?'plasma':ship.id==='titan'?'heavy':ship.id==='velocity'?'pulse':'laser',color:ship.color,crit,size:r.effects.plasma>0?8:4,life:2});}audio.effect('shot');tutorialStep(1);
  }
  function launchMissile(){const r=G.run,target=r.enemies.find(e=>e.y>0);if(!target)return;r.bullets.push({x:r.x,y:r.y-20,vx:0,vy:-250*G.scale,damage:r.damage*4,kind:'missile',color:'#ffc495',size:9,life:3,target});}
  function enemyFire(e){const r=G.run,sp=D.enemies[e.type];if(e.y<45||e.y>r.y-45)return;const angle=Math.atan2(r.y-e.y,r.x-e.x),n=e.type==='omega'?7:e.type==='destroyer'?3:e.type==='carrier'?2:1,speed=(e.type==='swarm'?140:170)*G.scale*(1+Math.min(r.sector,9)*.04);
    for(let i=0;i<n;i++){const spread=(i-(n-1)/2)*(e.type==='omega'?.18:.16);r.enemyBullets.push({x:e.x+(e.type==='carrier'?(i?1:-1)*20:0)*G.scale,y:e.y+e.size*.3,vx:Math.cos(angle+spread)*speed,vy:Math.sin(angle+spread)*speed,homing:e.type==='carrier',life:7,size:(e.type==='omega'?7:5)*G.scale,damage:e.type==='omega'?24:e.type==='destroyer'?20:12,color:sp.color});}e.burst++;if(e.type==='omega'&&e.burst%3===0&&r.enemies.length<9){spawnEnemy('swarm',Math.max(30,e.x-e.size*.36),e.y+30);spawnEnemy('swarm',Math.min(R.width-30,e.x+e.size*.36),e.y+30);}audio.effect(e.type==='omega'?'boss':'hit');}
  function award(amount){const r=G.run;r.score+=Math.round(amount*r.combo*(r.effects.multiplier>0?2:1));G.record.best=Math.max(G.record.best,Math.floor(r.score));}
  function damageEnemy(e,damage,crit){const r=G.run;if(!r.enemies.includes(e))return;e.hp-=damage;e.hit=.09;number(e.x,e.y,Math.round(damage),crit?'#ffdc91':'#c5e6ff');if(e.hp>0){audio.effect('hit');return;}r.enemies.splice(r.enemies.indexOf(e),1);r.kills++;G.record.kills++;r.comboKills++;r.comboTime=4;r.combo=Math.min(8,1+Math.floor(r.comboKills/4));G.record.combo=Math.max(G.record.combo,r.combo);award(D.enemies[e.type].score);burst(e.x,e.y,D.enemies[e.type].color,e.type==='omega'?100:28,e.type==='omega'?6:3);audio.effect('explosion');r.shake=G.settings.reducedMotion?0:e.type==='omega'?5:1.5;if(r.comboKills%4===0)number(e.x,e.y-20,'×'+r.combo+' COMBO','#ffdeac');
    if(e.type==='omega'){G.record.bosses++;r.bossDefeated=true;r.slowMotion=G.settings.reducedMotion?0:1.4;r.enemyBullets=[];spawnPickup('core',e.x,e.y);notify('Omega destroyed / Sector secured.');}
    else if(Math.random()<.19){const available=D.items.filter(i=>i.rarity!=='Legendary'&&(i.rarity!=='Epic'||r.sector>1));spawnPickup(available[Math.floor(Math.random()*available.length)].id,e.x,e.y);}
    if(e.type==='void'){for(let i=0;i<3;i++)burst(e.x+Math.cos(i*2.1)*20,e.y+Math.sin(i*2.1)*20,'#c28fff',7,2);}
    if(e.type==='carrier'){for(const side of [-1,1])burst(e.x+side*e.size*.3,e.y+15,'#ffd296',10,4);}
    if(e.type==='destroyer')burst(e.x,e.y,'#9bacc5',14,5);
    if(e.type==='swarm')burst(e.x,e.y,'#a4ffc5',7,1.5);
    achievementCheck();
  }
  function hitPlayer(damage){const r=G.run;if(r.invincible>0||r.effects.boost>0)return;if(r.effects.shield>0||r.effects.quantum>0){r.shieldImpact=.4;burst(r.x,r.y,'#9edaff',8);audio.effect('shield');return;}const absorbed=Math.min(r.shield,damage);r.shield-=absorbed;r.hull-=damage-absorbed;r.invincible=.8;r.shieldImpact=.3;r.comboKills=0;r.combo=1;r.shake=G.settings.reducedMotion?0:3;audio.effect(absorbed?'shield':'hit');burst(r.x,r.y,absorbed?'#9edaff':'#ffbd91',12);if(r.hull<=0)end(false);}
  function rarity(){const roll=Math.random()*100;let total=0;for(const r of D.rarities){total+=r.weight;if(roll<total)return r;}return D.rarities[0];}
  function chooseUpgrades(){const r=G.run;const available=D.upgrades.filter(u=>!(u.id==='fireRate'&&r.fireRate<=.055001||u.id==='crit'&&r.crit>=.8||u.id==='projectiles'&&D.ships[G.selectedShip].cannons+r.extraShots>=9||u.id==='missile'&&r.launchers>=4));return Array.from({length:3},()=>{const i=Math.floor(Math.random()*available.length),base=available.splice(i,1)[0],tier=rarity();return {id:base.id,rarity:tier.name,color:tier.color,rank:D.rarities.indexOf(tier)+1};});}
  function applyUpgrade(choice){const r=G.run;if(G.screen!=='upgrade'||!r.upgradeChoices.includes(choice))return false;const upgrade=D.upgrades.find(u=>u.id===choice.id);for(let i=0;i<choice.rank;i++)upgrade.apply(r);r.build.push({id:choice.id,rarity:choice.rarity,rank:choice.rank});r.upgradeChoices=[];r.sector++;r.sectorTime=0;r.bossSpawned=false;r.bossDefeated=false;r.spawnTimer=2;r.invincible=2;r.pickups=[];r.rocks=[];r.enemies=[];r.enemyBullets=[];r.bullets=[];r.particles=[];changeScreen('playing');notify('Sector '+String(r.sector).padStart(2,'0')+' / '+D.environments[(r.sector-1)%6].name);audio.effect('collect');return true;}
  function completeSector(){const r=G.run;G.record.sectors++;r.shield=Math.min(r.maxShield,r.shield+20);r.energy=Math.min(100,r.energy+30);if(G.mode==='campaign'&&r.sector===6){G.record.wins++;achievementCheck();end(true);return;}r.upgradeChoices=chooseUpgrades();achievementCheck();changeScreen('upgrade');audio.effect('collect');}
  function end(victory){const r=G.run;if(!r||r.resultSaved)return;r.resultSaved=true;r.victory=victory;G.record.best=Math.max(G.record.best,Math.floor(r.score));save();changeScreen('result');audio.effect(victory?'collect':'explosion');}
  function pause(){if(G.screen!=='playing')return;changeScreen('pause');save();}
  function resume(){if(G.run&&G.screen!=='playing'){audio.unlock();changeScreen('playing');}}
  function update(dt){
    const r=G.run;if(!r)return;let sim=dt;if(r.slowMotion>0){r.slowMotion=Math.max(0,r.slowMotion-dt);sim*=.35;}r.time+=sim;r.fireTimer=Math.max(0,r.fireTimer-sim);r.invincible=Math.max(0,r.invincible-sim);r.shieldImpact=Math.max(0,r.shieldImpact-sim);r.shake=Math.max(0,r.shake-dt*8);r.warning=Math.max(0,r.warning-dt);
    for(const id of Object.keys(r.effects))r.effects[id]=Math.max(0,r.effects[id]-sim);for(const id of Object.keys(r.cooldowns))r.cooldowns[id]=Math.max(0,r.cooldowns[id]-sim);
    r.energy=Math.min(100,r.energy+sim*6);r.hull=Math.min(r.maxHull,r.hull+sim*r.regen);r.shield=Math.min(r.maxShield,r.shield+sim*.65);r.comboTime-=sim;if(r.comboTime<=0){r.comboKills=0;r.combo=1;}
    let dx=(G.keys.arrowright||G.keys.d?1:0)-(G.keys.arrowleft||G.keys.a?1:0),dy=(G.keys.arrowdown||G.keys.s?1:0)-(G.keys.arrowup||G.keys.w?1:0);if(dx&&dy){dx*=Math.SQRT1_2;dy*=Math.SQRT1_2;}
    const speed=r.speed*G.scale*(r.effects.boost>0?1.7:1),accel=D.ships[G.selectedShip].acceleration;
    if(G.pointer){const xx=G.pointer.x-r.x,yy=G.pointer.y-r.y,dist=Math.hypot(xx,yy);dx=dist>3?xx/dist*Math.min(1,dist/40):0;dy=dist>3?yy/dist*Math.min(1,dist/40):0;}
    r.vx+=(dx*speed-r.vx)*Math.min(1,sim*accel);r.vy+=(dy*speed-r.vy)*Math.min(1,sim*accel);r.x=clamp(r.x+r.vx*sim,25*G.scale,R.width-25*G.scale);r.y=clamp(r.y+r.vy*sim,topBound(),bottomBound());if(Math.abs(r.x-r.tutorialOrigin)>25*G.scale)tutorialStep(0);
    if(G.settings.autoFire||G.keys[' ']||G.keys.fire)fire();r.missileTimer-=sim;if(r.missileTimer<=0&&(r.launchers>0||r.effects.missile>0)){r.missileTimer=Math.max(.55,2.5/(r.launchers+1));launchMissile();}
    const enemyTime=sim*(r.effects.freeze>0?.22:1),difficulty=1+Math.min(r.sector-1,18)*.13;
    if(r.tutorial<0){r.sectorTime+=sim;r.spawnTimer-=enemyTime;r.rockTimer-=enemyTime;r.pickupTimer-=sim;
      const bossSector=r.sector%3===0;
      if(bossSector&&r.sectorTime>24&&!r.bossSpawned){r.bossSpawned=true;r.warning=3;spawnEnemy('omega',R.width*.5,-130);audio.effect('boss');notify('Omega Mothership / Watch for charged attacks.');}
      if(r.spawnTimer<=0&&r.sectorTime<28&&!r.bossSpawned&&r.enemies.length<12){r.spawnTimer=Math.max(.6,2.1/difficulty)*(G.mode==='survival'?.7:1);const types=['hunter','swarm'];if(r.sector>=2)types.push('destroyer','void');if(r.sector>=3)types.push('carrier');const type=types[Math.floor(Math.random()*types.length)];const x=rand(.12,.88)*R.width;spawnEnemy(type,x);if(type==='swarm'&&R.width>400)spawnEnemy(type,clamp(x+65*G.scale,30,R.width-30),-100);}
      if(r.rockTimer<=0){r.rockTimer=(r.sector%6===2?1.8:4)/difficulty;if(r.rocks.length<9)spawnRock();}
      if(r.pickupTimer<=0){r.pickupTimer=8;const choices=D.items.filter(i=>i.rarity==='Common'||r.sector>1);spawnPickup(choices[Math.floor(Math.random()*choices.length)].id);}
      if(r.sectorTime>=34&&(!bossSector||r.bossDefeated)&&r.enemies.length===0){completeSector();return;}
    }
    for(const e of [...r.enemies]){e.age+=enemyTime;e.hit=Math.max(0,e.hit-dt);const sp=D.enemies[e.type];e.fire-=enemyTime;e.charge=clamp((.65-e.fire)/.65,0,1);
      if(e.type==='omega'){const target=Math.min(R.height*.32,Math.max(topBound()+65*G.scale,e.size*.52));e.y=Math.min(target,e.y+105*G.scale*enemyTime);e.x=R.width*.5+Math.sin(e.age*.6)*R.width*.26;}
      else if(e.type==='void'){e.y+=e.speed*enemyTime;e.x=clamp(e.baseX+Math.sin(e.age*1.7+e.phase)*80*G.scale,e.size*.4,R.width-e.size*.4);}
      else if(e.type==='hunter'){e.y+=e.speed*enemyTime;e.x+=clamp(r.x-e.x,-50,50)*enemyTime*.35;}
      else if(e.type==='swarm'){e.y+=e.speed*enemyTime;e.x=clamp(e.baseX+Math.sin(e.age*3+e.phase)*35*G.scale,15,R.width-15);}
      else{e.y+=e.speed*enemyTime;if(e.y>R.height*.45&&e.age<5)e.y-=e.speed*enemyTime*.75;}
      if(e.fire<=0){e.fire=sp.fireRate/(1+Math.min(r.sector,10)*.03);enemyFire(e);}
      if(e.y>R.height+e.size){r.enemies.splice(r.enemies.indexOf(e),1);r.comboKills=0;r.combo=1;}
      else if(Math.hypot(e.x-r.x,e.y-r.y)<e.size*.27+17*G.scale){hitPlayer(e.type==='omega'?50:30);if(e.type!=='omega')damageEnemy(e,999,false);}
    }
    for(const b of [...r.bullets]){b.life-=sim;if(b.kind==='missile'){const target=b.target&&r.enemies.includes(b.target)?b.target:r.enemies[0];if(target){const a=Math.atan2(target.y-b.y,target.x-b.x),v=450*G.scale;b.vx+=(Math.cos(a)*v-b.vx)*Math.min(1,sim*5);b.vy+=(Math.sin(a)*v-b.vy)*Math.min(1,sim*5);}}b.x+=b.vx*sim;b.y+=b.vy*sim;
      let hit=false;for(const e of [...r.enemies])if(Math.hypot(b.x-e.x,b.y-e.y)<e.size*.33+b.size*G.scale){damageEnemy(e,b.damage,b.crit);hit=true;break;}
      if(!hit)for(const rock of [...r.rocks])if(Math.hypot(b.x-rock.x,b.y-rock.y)<rock.size*.4){rock.hp-=b.damage;if(rock.hp<=0){r.rocks.splice(r.rocks.indexOf(rock),1);burst(rock.x,rock.y,'#d5bfa7',20);award(30);}hit=true;break;}
      if(hit||b.life<=0||b.y<-35||b.x<-30||b.x>R.width+30)r.bullets.splice(r.bullets.indexOf(b),1);
    }
    for(const b of [...r.enemyBullets]){b.life-=sim;if(b.homing&&b.life>4){const a=Math.atan2(r.y-b.y,r.x-b.x),speed=190*G.scale;b.vx+=(Math.cos(a)*speed-b.vx)*enemyTime*.9;b.vy+=(Math.sin(a)*speed-b.vy)*enemyTime*.9;}b.x+=b.vx*enemyTime;b.y+=b.vy*enemyTime;if(Math.hypot(b.x-r.x,b.y-r.y)<16*G.scale+b.size){hitPlayer(b.damage);b.life=0;}if(b.life<=0||b.y>R.height+30||b.x<-50||b.x>R.width+50)r.enemyBullets.splice(r.enemyBullets.indexOf(b),1);}
    for(const rock of [...r.rocks]){rock.y+=rock.speed*enemyTime;rock.angle+=rock.spin*enemyTime;if(Math.hypot(rock.x-r.x,rock.y-r.y)<rock.size*.36+16*G.scale){hitPlayer(26);rock.hp=0;burst(rock.x,rock.y,'#b4ad9c',18);}if(rock.y>R.height+80||rock.hp<=0)r.rocks.splice(r.rocks.indexOf(rock),1);}
    for(const item of [...r.pickups]){item.age+=sim;item.y+=43*G.scale*sim;const dist=Math.hypot(item.x-r.x,item.y-r.y),radius=r.magnet+(r.effects.magnet>0?200:0);if(dist<radius*G.scale){item.x+=(r.x-item.x)*sim*4;item.y+=(r.y-item.y)*sim*4;}if(dist<27*G.scale){collect(item.id);r.pickups.splice(r.pickups.indexOf(item),1);}else if(item.y>R.height+30||item.age>22)r.pickups.splice(r.pickups.indexOf(item),1);}
    for(const p of [...r.particles]){p.x+=p.vx*sim;p.y+=p.vy*sim;p.vx*=Math.max(0,1-sim*2);p.vy*=Math.max(0,1-sim*2);p.life-=sim;if(p.life<=0)r.particles.splice(r.particles.indexOf(p),1);}
    for(const n of [...r.numbers]){n.y-=22*sim;n.life-=sim;if(n.life<=0)r.numbers.splice(r.numbers.indexOf(n),1);}audio.update(dt);
  }
  function frame(now){raf=0;if(G.closed||document.hidden||!G.ready)return;const raw=last?Math.max(0,(now-last)/1000):.016;last=now;const dt=Math.min(.04,raw);clock+=dt;
    
    const playing=G.screen==='playing',menu=['home','hangar'].includes(G.screen),animate=playing||menu&&!G.settings.reducedMotion;
    if(playing){const begin=performance.now();update(dt);const end=performance.now();G.performance.simulation.push(end-begin);if(raw>0&&raw<.2){G.performance.frames.push(raw*1000);if(raw>.023)slowFrames++;else slowFrames=Math.max(0,slowFrames-1);if(slowFrames>70&&G.particleBudget>35){G.particleBudget=Math.max(35,Math.floor(G.particleBudget*.7));G.performance.adaptations++;slowFrames=0;}}}
    if(playing||now-renderLast>32||!animate){const begin=performance.now();R.draw(G,G.settings.reducedMotion&&!playing?0:clock,dt);G.performance.render.push(performance.now()-begin);renderLast=now;}
    if(playing){hudTime+=dt;if(hudTime>.09){D.ui?.hud();hudTime=0;}}
    for(const list of Object.values(G.performance))if(Array.isArray(list)&&list.length>1800)list.splice(0,list.length-1800);
    if(animate)raf=requestAnimationFrame(frame);
  }
  function requestDraw(){if(!raf&&!G.closed&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame);}}
  async function init(){load();await R.init(document.getElementById('space-racer-canvas'));G.ready=true;resize();D.ui?.refresh();changeScreen('home');ro=new ResizeObserver(resize);ro.observe(document.getElementById('game-shell'));
    addEventListener('blur',()=>{resetInput();if(G.screen==='playing')pause();},{signal:G.signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;audio.hush();if(G.screen==='playing')pause();save();}else requestDraw();},{signal:G.signal});
    addEventListener('pagehide',destroy,{once:true,signal:G.signal});
  }
  function destroy(){if(G.closed)return;save();G.closed=true;clearTimeout(noticeTimer);if(raf)cancelAnimationFrame(raf);raf=0;audio.close();ro?.disconnect();controller.abort();resetInput();}
  function settingsChanged(){save();audio.levels();if(!G.settings.audio)audio.hush();resize();}
  Object.assign(G,{init,start,pause,resume,end,changeScreen,requestDraw,settingsChanged,save,notify,audio,activate,collect,skinUnlocked,finishTutorial,applyUpgrade,destroy,resetInput});
  D.game=G;
  // Explicit QA entry point only; normal play never skips progression or grants rewards.
  if(new URLSearchParams(location.search).get('qa')==='1')G.qa={step:dt=>{if(G.screen==='playing')update(dt);D.ui?.hud();},spawn:spawnEnemy,pickup:spawnPickup,damage:damageEnemy,hit:hitPlayer,completeSector,roll:chooseUpgrades,upgrades:()=>{G.run.upgradeChoices=chooseUpgrades();changeScreen('upgrade');},stats:()=>({screen:G.screen,run:G.run,record:G.record,performance:G.performance})};
})();
