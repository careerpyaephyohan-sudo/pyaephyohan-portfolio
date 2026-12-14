/* Canvas renderer: original SVG sprites plus cached procedural environments. */
(() => {
  const D=Overdrive, TAU=Math.PI*2;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const layer=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  let canvas,c,w=1200,h=800,dpr=1,sky=[],planets=[],rocks=[],stars=[],sprite={},clock=0;
  function rand(a,b){return a+Math.random()*(b-a);}
  function makePlanet(env){
    const p=layer(512,512),x=p.getContext('2d');x.save();x.beginPath();x.arc(256,256,231,0,TAU);x.clip();
    const g=x.createRadialGradient(150,120,8,270,280,310);g.addColorStop(0,'#d3e5ed');g.addColorStop(.3,env.planet);g.addColorStop(1,'#060d1b');x.fillStyle=g;x.fillRect(0,0,512,512);
    for(let i=0;i<160;i++){const y=rand(20,490),xx=rand(10,500);x.fillStyle=i%3?'#050e2019':'#d4efff22';x.beginPath();x.ellipse(xx,y,rand(10,110),rand(2,12),-.25,0,TAU);x.fill();}
    const shade=x.createLinearGradient(30,50,430,400);shade.addColorStop(0,'#ffffff00');shade.addColorStop(.4,'#08102710');shade.addColorStop(.72,'#020713bb');shade.addColorStop(1,'#020712');x.fillStyle=shade;x.fillRect(0,0,512,512);x.restore();x.strokeStyle=env.star+'55';x.lineWidth=2;x.beginPath();x.arc(256,256,232,0,TAU);x.stroke();return p;
  }
  function makeSky(env){
    const p=layer(1024,768),x=p.getContext('2d');x.fillStyle=env.colors[0];x.fillRect(0,0,1024,768);
    for(let i=0;i<16;i++){const xx=rand(0,1024),yy=rand(0,768),r=rand(100,360);const g=x.createRadialGradient(xx,yy,0,xx,yy,r);g.addColorStop(0,env.colors[1]+(i%2?'50':'80'));g.addColorStop(.45,env.colors[2]+'12');g.addColorStop(1,env.colors[0]+'00');x.fillStyle=g;x.fillRect(xx-r,yy-r,r*2,r*2);}
    if(env.name==='Purple Nebula'){
      for(let i=0;i<9;i++){x.strokeStyle=i%2?'#b985c015':'#6244bd22';x.lineWidth=22+i*12;x.beginPath();x.moveTo(-80,600-i*20);x.bezierCurveTo(200,200+i*30,600,680-i*25,1120,80+i*32);x.stroke();}
    }
    if(env.name==='Solar Storm'){
      for(let i=0;i<18;i++){x.strokeStyle=i%2?'#ffbd6b18':'#c46b4a22';x.lineWidth=1+i%4;x.beginPath();x.ellipse(850,160,210+i*6,200+i*9,-.4,i*.23,i*.23+1.5);x.stroke();}
    }
    if(env.name==='Alien Territory'){
      x.save();x.translate(850,230);x.rotate(.4);x.strokeStyle='#89f9db22';x.lineWidth=2;for(let i=0;i<3;i++){x.beginPath();x.ellipse(0,0,160+i*30,35+i*7,0,0,Math.PI*2);x.stroke();}for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(Math.cos(a)*195,Math.sin(a)*35);x.lineTo(Math.cos(a)*218,Math.sin(a)*48);x.stroke();}x.restore();
    }
    for(let i=0;i<2500;i++){x.fillStyle=i%3?'#90b4cf09':'#ffffff07';x.fillRect(rand(0,1024),rand(0,768),rand(1,3),1);}return p;
  }
  function makeRock(){
    const p=layer(128,128),x=p.getContext('2d'),points=Array.from({length:14},(_,i)=>({a:i*TAU/14,r:rand(43,57)}));x.save();x.beginPath();points.forEach(({a,r},i)=>{const xx=64+Math.cos(a)*r,yy=64+Math.sin(a)*r;i?x.lineTo(xx,yy):x.moveTo(xx,yy);});x.closePath();x.clip();const g=x.createLinearGradient(10,0,110,120);g.addColorStop(0,'#b8b5ad');g.addColorStop(.35,'#69666b');g.addColorStop(1,'#171b2c');x.fillStyle=g;x.fillRect(0,0,128,128);
    for(let i=0;i<140;i++){x.fillStyle=i%2?'#0c12201a':'#ddd2bf18';x.beginPath();x.ellipse(rand(4,124),rand(4,124),rand(1,7),rand(1,4),rand(0,TAU),0,TAU);x.fill();}
    for(let i=0;i<12;i++){const xx=rand(15,110),yy=rand(14,115),rr=rand(3,13),g=x.createRadialGradient(xx-rr*.4,yy-rr*.3,0,xx,yy,rr);g.addColorStop(0,'#171a24');g.addColorStop(.65,'#34333b');g.addColorStop(.85,'#8d8781');g.addColorStop(1,'#66616700');x.fillStyle=g;x.beginPath();x.ellipse(xx,yy,rr,rr*.8,.3,0,TAU);x.fill();}x.restore();return p;
  }
  async function init(el){
    canvas=el;c=canvas.getContext('2d',{alpha:false});
    sky=D.environments.map(makeSky);planets=D.environments.map(makePlanet);rocks=Array.from({length:7},makeRock);
    const names=[...D.ships.flatMap(s=>['standard','arctic','eclipse'].map(k=>s.id+'-'+k)),...Object.keys(D.enemies),...D.items.map(i=>'item-'+i.id)];
    await Promise.all(names.map(name=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{const size=name.startsWith('item-')?128:name.includes('-')?768:512;const p=layer(size,size);p.getContext('2d').drawImage(img,0,0,size,size);sprite[name]=p;resolve();};img.onerror=()=>reject(new Error('Could not load artwork: '+name));img.src='art/'+name+'.svg';})));
  }
  function resize(settings){const rect=canvas.getBoundingClientRect();w=Math.max(280,rect.width);h=Math.max(300,rect.height);dpr=Math.min(devicePixelRatio||1,settings.quality==='low'?1.25:settings.quality==='medium'?1.5:2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);c.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:180},()=>({x:Math.random(),y:Math.random(),z:rand(.2,1),r:rand(.45,1.4)}));}
  function halo(x,y,r,color,alpha=.2){c.save();const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();}
  function backdrop(env,time,run,settings){
    c.drawImage(sky[env],0,0,w,h);const e=D.environments[env],portrait=w<600;
    const px=w*(portrait?.83:.77)+Math.sin(time*.015)*w*.015,py=h*(portrait?.22:.28),size=Math.min(w*.6,h*.75,660);
    c.save();c.globalAlpha=run?.24:.52;c.drawImage(planets[env],px-size/2,py-size/2,size,size);
    if(env===3){c.strokeStyle='#a4d6e93a';c.lineWidth=size*.025;c.beginPath();c.ellipse(px,py,size*.69,size*.16,-.26,0,TAU);c.stroke();}c.restore();
    const count=settings.quality==='low'?65:settings.quality==='medium'?110:180;
    if(env===1){c.save();c.globalAlpha=.28;for(let i=0;i<17;i++){const xx=(i*131+time*2)%(w+80)-40,yy=(h*.18+i*73+time*3)%(h+80)-40,size=12+i%5*6;c.drawImage(rocks[i%7],xx,yy,size,size);}c.restore();}
    if(env===3){const moon=Math.min(w*.1,90);c.save();c.globalAlpha=.35;c.drawImage(planets[3],w*.16,h*.2,moon,moon);c.restore();}
    c.fillStyle=e.star;
    for(let i=0;i<count;i++){const s=stars[i],yy=(s.y*h+time*(run?18:3)*s.z)%h,xx=(s.x*w+Math.sin(time*.01)*10*s.z)%w;c.globalAlpha=.25+s.z*.5;c.fillRect(xx,yy,s.r,run?1+s.z*2:s.r);}c.globalAlpha=1;
    if(settings.quality!=='low'){c.save();c.globalAlpha=.04;c.fillStyle=e.star;for(let i=0;i<14;i++){const x=(i*107+time*3)%w,y=(i*163+time*(run?9:1))%h;c.beginPath();c.ellipse(x,y,2+i%3,1,0,0,TAU);c.fill();}c.restore();}
    const shade=c.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#050b1666');shade.addColorStop(.4,'#050b1600');shade.addColorStop(1,'#040914aa');c.fillStyle=shade;c.fillRect(0,0,w,h);
  }
  function engine(x,y,size,color,time,strong=false,settings={}){
    c.save();c.translate(x,y);const len=size*(strong?1.2:.55)*(1+Math.sin(time*36)*.12);const g=c.createLinearGradient(0,0,0,len);g.addColorStop(0,'#ecfaff');g.addColorStop(.2,color);g.addColorStop(1,color+'00');c.fillStyle=g;c.beginPath();c.moveTo(-size*.08,0);c.bezierCurveTo(-size*.1,len*.4,-size*.025,len*.8,0,len);c.bezierCurveTo(size*.025,len*.8,size*.1,len*.4,size*.08,0);c.fill();c.fillStyle='#fff4';c.fillRect(-size*.025,0,size*.05,len*.35);if(!settings.reducedEffects)halo(0,3,size*.27,color,.2);c.restore();
  }
  function player(ship,skin,x,y,size,time,settings,state){
    const color=skin==='arctic'?'#91ffec':skin==='eclipse'?'#ff83b5':ship.color;
    c.save();c.translate(x,y);c.rotate(settings.reducedMotion?0:clamp((state?.vx||0)*.00045,-.16,.16));
    for(const ex of ship.engines)engine(ex*size/78,size*.38,size*.45,color,time,!!state?.effects?.boost,settings);
    c.drawImage(sprite[ship.id+'-'+skin],-size/2,-size/2,size,size);
    if(state&&state.hull/state.maxHull<.35){halo(-size*.12,size*.1,size*.17,'#ff9054',.35);if(!settings.reducedEffects){c.strokeStyle='#ffc18c';c.beginPath();c.moveTo(-10,10);c.lineTo(-14,16);c.lineTo(-8,20);c.stroke();}}
    if(state&&(state.effects.shield>0||state.effects.quantum>0||state.shieldImpact>0)){const pulse=1+Math.sin(time*5)*.025;c.strokeStyle=color;c.globalAlpha=state.shieldImpact>0?.9:.5;c.lineWidth=1.5;c.beginPath();c.ellipse(0,0,size*.57*pulse,size*.64*pulse,0,0,TAU);c.stroke();c.globalAlpha=.18;c.fillStyle=color;c.fill();c.globalAlpha=.7;c.beginPath();c.ellipse(0,0,size*.6,size*.61,time*.25,.2,1.7);c.stroke();}
    if(state?.invincible>0){c.globalAlpha=.3;c.strokeStyle='#ffcca0';c.beginPath();c.arc(0,0,size*.45,0,TAU);c.stroke();}c.restore();
  }
  function enemy(e,time,settings){
    const sp=D.enemies[e.type],size=e.size;c.save();c.translate(e.x,e.y);c.rotate(Math.sin(e.age*2)* (e.type==='swarm'?.25:.04));if(e.type==='void')c.globalAlpha=.6+Math.sin(e.age*3)*.25;
    c.drawImage(sprite[e.type],-size/2,-size/2,size,size);if(e.hit>0){c.globalCompositeOperation='screen';c.globalAlpha=.4;c.fillStyle=sp.color;c.beginPath();c.ellipse(0,0,size*.29,size*.32,0,0,TAU);c.fill();c.globalCompositeOperation='source-over';}c.globalAlpha=1;
    const damage=1-e.hp/e.maxHp;if(damage>.35){c.strokeStyle='#ffad80';c.globalAlpha=.7;c.beginPath();c.moveTo(size*.13,-size*.1);c.lineTo(size*.21,size*.02);c.lineTo(size*.12,size*.1);if(damage>.68){c.moveTo(-size*.24,0);c.lineTo(-size*.13,size*.15);c.lineTo(-size*.2,size*.28);}c.stroke();c.globalAlpha=1;}
    if(e.type==='omega'){for(const side of [-1,1]){c.save();c.translate(side*size*.3,size*.05);c.rotate(Math.sin(time*2)*.2);c.fillStyle='#8491a7';c.strokeStyle='#1d293c';c.lineWidth=3;c.beginPath();c.roundRect(-size*.024,-size*.04,size*.048,size*.2,3);c.fill();c.stroke();c.fillStyle=sp.color;c.fillRect(-size*.012,size*.13,size*.024,size*.045);c.restore();}}
    if(!settings.reducedEffects)halo(0,size*.16,size*.17,sp.color,.2+Math.sin(time*5)*.08);
    if(e.charge>.01){c.strokeStyle=sp.color;c.lineWidth=1;c.setLineDash([3,7]);c.globalAlpha=.25;c.beginPath();c.moveTo(0,size*.35);c.lineTo(0,size*.65);c.stroke();c.setLineDash([]);c.globalAlpha=1;halo(0,size*.29,size*.2,sp.color,.35*e.charge);}
    c.restore();
    if(e.type!=='omega'&&damage>0){c.fillStyle='#28344a';c.fillRect(e.x-size*.25,e.y-size*.55,size*.5,2);c.fillStyle=sp.color;c.fillRect(e.x-size*.25,e.y-size*.55,size*.5*e.hp/e.maxHp,2);}
  }
  function preview(G,time){
    const ship=D.ships[G.previewShip??G.selectedShip];let x,y,size;
    if(G.screen==='hangar'){const el=document.querySelector('.hangar-preview'),r=el.getBoundingClientRect();x=r.x+r.width/2;y=r.y+r.height*.43;size=Math.min(r.width*.68,r.height*1.08,410);}
    else{const portrait=w<580;x=w*(portrait?.55:.74);y=h*(portrait?.23:.38);size=portrait?Math.min(205,w*.6):Math.min(w*.32,h*.51,450);}
    const bob=G.settings.reducedMotion?0:Math.sin(time*1.2)*6;
    halo(x,y+size*.1,size*.8,ship.color,.08);c.save();c.strokeStyle=ship.color+'22';c.lineWidth=1;c.beginPath();c.ellipse(x,y+size*.43,size*.55,size*.13,0,0,TAU);c.stroke();c.beginPath();c.ellipse(x,y+size*.43,size*.69,size*.17,0,.3,TAU-.4);c.stroke();c.restore();
    player(ship,G.skin,x,y+bob,size,time,G.settings);c.save();c.strokeStyle=ship.color+'4a';c.lineWidth=1;c.beginPath();c.moveTo(x+size*.34,y-size*.05);c.lineTo(x+size*.52,y-size*.14);c.lineTo(x+size*.61,y-size*.14);c.stroke();c.restore();
  }
  function draw(G,time,dt){
    clock=time;const r=G.run,active=G.screen==='playing'||G.screen==='pause'||G.screen==='upgrade'||G.screen==='result';const env=r&&active?(r.sector-1)%6:0;
    c.setTransform(dpr,0,0,dpr,0,0);backdrop(env,time,G.screen==='playing',G.settings);
    if(!active||!r){if(['home','hangar'].includes(G.screen))preview(G,time);return;}
    c.save();if(!G.settings.reducedMotion&&r.shake>0&&G.screen==='playing')c.translate(Math.sin(time*72)*r.shake,Math.cos(time*65)*r.shake*.55);
    for(const rock of r.rocks){c.save();c.translate(rock.x,rock.y);c.rotate(rock.angle);c.drawImage(rocks[rock.texture],-rock.size/2,-rock.size/2,rock.size,rock.size);c.restore();}
    for(const item of r.pickups){const bob=G.settings.reducedMotion?0:Math.sin(time*3+item.x)*3;halo(item.x,item.y,item.size,'#94caff',.08);c.drawImage(sprite['item-'+item.id],item.x-item.size/2,item.y-item.size/2+bob,item.size,item.size);}
    for(const e of r.enemies)enemy(e,time,G.settings);
    for(const b of r.bullets){c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy,b.vx)+Math.PI/2);if(b.kind==='missile'){c.drawImage(sprite['item-missile'],-7,-10,14,20);c.fillStyle='#ffc18c66';c.fillRect(-2,9,4,16);}else{c.strokeStyle=b.color;c.lineWidth=b.kind==='plasma'?5:b.kind==='heavy'?4:2;c.lineCap='round';if(!G.settings.reducedEffects){c.shadowColor=b.color;c.shadowBlur=7;}c.beginPath();c.moveTo(0,6);c.lineTo(0,b.kind==='plasma'?-18:b.kind==='heavy'?-15:b.kind==='pulse'?-8:-12);c.stroke();c.strokeStyle='#f0fcff';c.lineWidth=1;c.beginPath();c.moveTo(0,3);c.lineTo(0,-10);c.stroke();}c.restore();}
    for(const b of r.enemyBullets){c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy,b.vx)+Math.PI/2);c.fillStyle=b.color;if(b.homing)c.drawImage(sprite['item-missile'],-6,-9,12,18);else{c.beginPath();c.ellipse(0,0,b.size*.5,b.size,0,0,TAU);c.fill();c.fillStyle='#fff4';c.fillRect(-1,-b.size,2,b.size*1.6);}c.restore();}
    const ship=D.ships[G.selectedShip];player(ship,G.skin,r.x,r.y,ship.size*G.scale,time,G.settings,r);
    const max=G.settings.reducedEffects?35:G.particleBudget;
    for(let i=Math.max(0,r.particles.length-max);i<r.particles.length;i++){const p=r.particles[i];c.globalAlpha=clamp(p.life/p.max,0,1);c.fillStyle=p.color;c.beginPath();if(p.kind==='ring'){c.strokeStyle=p.color;c.lineWidth=1.5;c.arc(p.x,p.y,p.size*(1+(1-p.life/p.max)*3),0,TAU);c.stroke();}else{c.ellipse(p.x,p.y,p.size,p.size*.55,p.angle||0,0,TAU);c.fill();}}c.globalAlpha=1;
    if(!G.settings.reducedMotion){c.font='11px ui-monospace,monospace';c.textAlign='center';for(const n of r.numbers){c.globalAlpha=clamp(n.life,0,1);c.fillStyle=n.color;c.fillText(n.text,n.x,n.y);}c.globalAlpha=1;}
    if(r.effects.emp>0){c.strokeStyle='#9affdf';c.lineWidth=2;c.globalAlpha=r.effects.emp;c.beginPath();c.arc(r.x,r.y,(1-r.effects.emp)*Math.max(w,h),0,TAU);c.stroke();c.globalAlpha=1;}
    c.restore();
    if(G.screen!=='playing'){c.fillStyle='#03081466';c.fillRect(0,0,w,h);}
  }
  D.renderer={init,resize,draw,get width(){return w;},get height(){return h;},get sprites(){return sprite;}};
})();
