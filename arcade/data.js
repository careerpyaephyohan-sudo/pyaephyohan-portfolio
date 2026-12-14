/* Original Overdrive game data. No network, accounts, or external runtime libraries. */
window.Overdrive = (() => {
  const ships = [
    {id:'phantom', name:'PHANTOM', role:'Stealth fighter', color:'#91dcff', description:'Silver armor. Surgical precision.', weapon:'Twin precision lasers · balanced handling · reactive shield', speed:330, acceleration:12, damage:15, fireRate:.19, hull:100, shield:70, cannons:2, size:78, engines:[-8,8], ratings:[78,72,70,72]},
    {id:'velocity', name:'VELOCITY', role:'Interceptor', color:'#ffa566', description:'Built to break the horizon.', weapon:'Rapid pulse cannons · sharp acceleration · extended boost', speed:435, acceleration:17, damage:10, fireRate:.105, hull:75, shield:45, cannons:2, size:76, engines:[-6,6], ratings:[100,64,45,100]},
    {id:'titan', name:'TITAN', role:'Heavy destroyer', color:'#c49aff', description:'Hold the line. Break the fleet.', weapon:'Four heavy cannons · reinforced hull · stronger energy barrier', speed:250, acceleration:7, damage:22, fireRate:.29, hull:155, shield:100, cannons:4, size:88, engines:[-13,0,13], ratings:[52,100,100,48]}
  ];
  const enemies = {
    hunter:{name:'Hunter Drone',hp:44,speed:78,size:66,score:120,fireRate:1.8,color:'#ff8069',pattern:'aim'},
    destroyer:{name:'Armored Destroyer',hp:155,speed:37,size:105,score:320,fireRate:2.5,color:'#ffc06a',pattern:'spread'},
    void:{name:'Void Phantom',hp:66,speed:57,size:78,score:210,fireRate:2,color:'#cc8eff',pattern:'phase'},
    swarm:{name:'Alien Swarm',hp:23,speed:114,size:48,score:65,fireRate:3.5,color:'#8fedb4',pattern:'dive'},
    carrier:{name:'Missile Carrier',hp:110,speed:41,size:90,score:260,fireRate:3,color:'#f2adff',pattern:'missile'},
    omega:{name:'Omega Mothership',hp:2100,speed:23,size:245,score:5000,fireRate:1.4,color:'#ff596f',pattern:'boss'}
  };
  const environments = [
    {name:'Deep Space',subtitle:'The silent frontier',colors:['#040a17','#123450','#34789b'],planet:'#4181a5',star:'#aee5ff'},
    {name:'Asteroid Belt',subtitle:'Navigate the broken worlds',colors:['#100d17','#45342b','#98613d'],planet:'#8d6958',star:'#ffe0b1'},
    {name:'Purple Nebula',subtitle:'Signals in the violet dust',colors:['#09091b','#46285d','#634690'],planet:'#9976b9',star:'#ddc2ff'},
    {name:'Frozen Planet',subtitle:'Beyond the cryosphere',colors:['#06101c','#254e69','#4e9da3'],planet:'#9ed2e5',star:'#d0fbff'},
    {name:'Solar Storm',subtitle:'Ride the corona',colors:['#160c14','#613122','#a85828'],planet:'#e8944f',star:'#ffdc99'},
    {name:'Alien Territory',subtitle:'The last transmission',colors:['#080c1b','#24344d','#285559'],planet:'#527c74',star:'#a5ffdf'}
  ];
  const items = [
    {id:'shield',name:'Energy Shield',rarity:'Common',description:'Restores 25 shield and adds one barrier charge.'},
    {id:'boost',name:'Hyper Boost',rarity:'Common',description:'Adds a boost charge. Move faster and phase through danger.'},
    {id:'freeze',name:'Time Freeze',rarity:'Rare',description:'Adds a charge that slows enemies and their weapons.'},
    {id:'triple',name:'Triple Shot',rarity:'Rare',description:'Adds two projectiles to each volley for 12 seconds.'},
    {id:'emp',name:'EMP Blast',rarity:'Rare',description:'Adds an EMP charge. Damage the fleet and erase projectiles.'},
    {id:'repair',name:'Repair Kit',rarity:'Common',description:'Repairs 30 hull points immediately.'},
    {id:'missile',name:'Homing Missile',rarity:'Epic',description:'Activates an automatic missile launcher for 18 seconds.'},
    {id:'magnet',name:'Energy Magnet',rarity:'Rare',description:'Attracts supplies from farther away for 18 seconds.'},
    {id:'multiplier',name:'Score Multiplier',rarity:'Rare',description:'Doubles score earned for 15 seconds.'},
    {id:'plasma',name:'Plasma Cannon',rarity:'Epic',description:'Amplifies damage and projectile size for 12 seconds.'},
    {id:'quantum',name:'Quantum Shield',rarity:'Epic',description:'Refills shield and grants an eight-second barrier.'},
    {id:'core',name:'Overdrive Core',rarity:'Legendary',description:'Refills energy, accelerates weapons, and grants a brief barrier.'}
  ];
  const upgrades = [
    {id:'damage',name:'Calibrated optics',icon:'plasma',description:'+20% weapon damage',apply:s=>{s.damage*=1.2;}},
    {id:'fireRate',name:'Rapid induction',icon:'boost',description:'15% shorter weapon interval',apply:s=>{s.fireRate=Math.max(.055,s.fireRate*.85);}},
    {id:'projectiles',name:'Split-shot array',icon:'triple',description:'+1 projectile per volley',apply:s=>{s.extraShots++;}},
    {id:'shield',name:'Reinforced barrier',icon:'quantum',description:'+25 maximum shield, refill 25',apply:s=>{s.maxShield+=25;s.shield=Math.min(s.maxShield,s.shield+25);}},
    {id:'missile',name:'Sentinel launcher',icon:'missile',description:'Permanent automatic homing missiles',apply:s=>{s.launchers++;}},
    {id:'speed',name:'Vector thrusters',icon:'boost',description:'+12% movement speed',apply:s=>{s.speed*=1.12;}},
    {id:'regen',name:'Nanite weave',icon:'repair',description:'Regenerate 1 hull per second',apply:s=>{s.regen++;}},
    {id:'magnet',name:'Graviton intake',icon:'magnet',description:'+80 supply attraction radius',apply:s=>{s.magnet+=80;}},
    {id:'cooldown',name:'Thermal recovery',icon:'freeze',description:'18% shorter ability cooldowns',apply:s=>{s.cooldownScale*=.82;}},
    {id:'crit',name:'Critical resonance',icon:'core',description:'+12% chance to deal double damage',apply:s=>{s.crit=Math.min(.8,s.crit+.12);}}
  ];
  const rarities=[{name:'Common',weight:55,color:'#aebed3'},{name:'Rare',weight:28,color:'#88c9ff'},{name:'Epic',weight:13,color:'#c49aff'},{name:'Legendary',weight:4,color:'#ffcf7b'}];
  const achievements=[
    {id:'first',name:'First contact',text:'Destroy your first enemy.',test:p=>p.kills>=1},
    {id:'ace',name:'Fleet breaker',text:'Destroy 100 enemies across missions.',test:p=>p.kills>=100},
    {id:'sector',name:'Past the frontier',text:'Complete a sector.',test:p=>p.sectors>=1},
    {id:'boss',name:'Kingslayer',text:'Defeat an Omega Mothership.',test:p=>p.bosses>=1},
    {id:'combo',name:'In the flow',text:'Reach a ×5 combat combo.',test:p=>p.combo>=5},
    {id:'collector',name:'Salvage specialist',text:'Collect 20 supplies.',test:p=>p.items>=20},
    {id:'victory',name:'Overdrive',text:'Complete the six-sector campaign.',test:p=>p.wins>=1},
    {id:'explorer',name:'Test pilot',text:'Launch a mission with all three ships.',test:p=>p.ships.length===3}
  ];
  return {ships,enemies,environments,items,upgrades,rarities,achievements};
})();
