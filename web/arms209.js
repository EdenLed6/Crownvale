'use strict';
// Weapons call a bird. A charm overrides the species, so each kit can play differently.
const birds209=[
 ['Brass owl','Ward for 1s','#ffd583',0xb26b3b,0xfecb68],
 ['Fen kite','Strike again instantly','#ffad8b',0x992e22,0xf99461],
 ['Reed jay','Slow nearby foes for 2s','#8de9fc',0x17556f,0x69cbed]
];
function familiar209(s,preview){
 const wear=heroKit(s)?.wear;
 if(!wear)return null;
 const w=preview?.slot===0?preview:heroCatalog[wear[0]],charm=preview?.slot===7?preview:heroCatalog[wear[7]];
 if(!w&&!charm)return null;
 const bird=charm?charm.set%3:[0,1,2,1,2,0][w.weapon];
 // Pair on the calling item, including mixed kits with an unrelated weapon.
 const source=charm||w;
 const paired=wear.some((id,i)=>i!==source.slot&&(i===preview?.slot?preview:heroCatalog[id])?.set===source.set);
 return {bird,source,paired,cool:paired?6:9};
}
function birdIcon209(bird){
 const ink=birds209[bird][2],wing=['#98683c','#a54632','#24647a'][bird];
 const cap=bird===2?'<path fill="#7bc0d8" d="M14 19L10 9L23 13L18 4L34 12L37 23Z"/><path fill="#164561" d="M9 18L21 20L34 10L26 20L38 16L35 24L12 23Z"/>':bird===1?'<path fill="#993928" d="M9 23Q14 7 28 11L38 20L20 16L27 21Z"/>':'';
 const face=bird===0?'<path fill="#fff2c2" d="M11 18Q21 14 24 21Q32 14 37 18L33 30L24 34L14 30Z"/>':
  '<path fill="#f7e6c2" d="M8 21L24 27L40 21L33 32L24 37L14 32Z"/><path fill="'+wing+'" d="M11 12L37 12L24 25Z"/>';
 return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#15232b" stroke="'+ink+'"/>'+
 '<path fill="'+wing+'" d="M10 33L13 18L7 8L22 14L41 8L36 19L40 32L24 43Z"/><path fill="'+ink+'" d="M7 8L24 15L41 8L37 26L24 39L11 26Z"/>'+face+cap+
 '<path fill="#1b2331" d="M10 20L22 23L20 28L15 28ZM38 20L26 23L28 28L33 28Z"/><path fill="#ffc449" stroke="#563b28" stroke-width="1" d="M20 28L24 25L28 28L24 35Z"/><path fill="#fff" d="M17 24h2v2h-2zM29 24h2v2h-2z"/></svg>';
}
function birdPanel209(s,preview){
 const c=familiar209(s,preview);
 if(!c||preview&&![0,7].includes(preview.slot))return '';
 const [name,text,color]=birds209[c.bird];
 const source=c.source.slot===7?'Charm':'Weapon';
 const status=preview&&heroKit(s).wear[preview.slot]!==preview.id?'If worn · ':'';
 return '<details class="wing209" style="--plume:'+color+'"><summary>'+birdIcon209(c.bird)+'<span><b>'+status+name+'</b><small>'+text+'</small></span><strong>'+c.cool+'s</strong></summary><div><b>'+source+' · '+c.source.name+'</b><small>Hit a foe to call your bird.</small><small>'+(c.paired?'✓ '+c.source.family+' pair · 3s faster':'Pair '+c.source.family+' gear for 6s cooldown')+'</small><small>'+(source==='Weapon'?'Wear a charm to change birds':'Charm overrides weapon')+'</small></div></details>';
}
function validWing209(j){
 return !j||j.wing209===undefined||Number.isFinite(j.wing209)&&j.wing209>0&&j.wing209<=9;
}
function landWing209(s,n){
 const j=s.journey;
 if(!j||j.wing209||j.road||j.hp<=0||n.hp<=0||n.done)return;
 const c=familiar209(s);if(!c)return;
 j.wing209=c.cool;
 if(c.bird===0)j.ward=Math.max(j.ward||0,1);
 else if(c.bird===1)j.cool=0;
 else{
  n.slow=Math.max(n.slow||0,2);
  for(const q of j.nodes)if(q!==n&&!q.done&&enemy(q)&&dist(q,n)<3.6&&
   !(q.role==='lord'&&j.found<3||q.legend&&!j.tracked)&&(!j.wild||inSight(j,q))&&(!j.rooms||clearRoom10(j,q)))q.slow=Math.max(q.slow||0,2);
 }
 if(typeof state!=='undefined'&&s===state&&typeof pins!=='undefined'){
  const mark=document.createElement('span'),[x,y]=screenAt(j.x,1.56,j.z);
  mark.className='pop wingCue209';mark.style.left=x+'px';mark.style.top=(y-40)+'px';
  mark.innerHTML=birdIcon209(c.bird)+['Ward','Strike','Slow'][c.bird];pins.append(mark);
  mark.onanimationend=()=>mark.remove();
 }
}
function mountWing209(s,obj){
 const c=familiar209(s);if(!c)return;
 const body=new T.Group(),g=new T.Group(),[, , ,coat,trim]=birds209[c.bird];
 const owl=c.bird===0,kite=c.bird===1,dark=0x202439,cream=0xffe6ae;
 blob(g,coat,0,0,0,.16,.15,.25);
 blob(g,cream,0,-.05,.09,.12,.114,.16);
 blob(g,trim,0,.113,.14,owl?.202:.143,.146,.158);
 for(const a of [-1,1]){
  if(owl)cone(g,coat,.118*a,.242,.11,.069,.135).rotation.z=-.41*a;
  blob(g,owl?cream:coat,a*.074,.138,.258,.078,.074,.048);
  blob(g,dark,.073*a,.141,.295,.042);
  box3(g,trim,.045*a,.016,-.235,.098,.038,kite?.328:.229).rotation.y=-.28*a;
 }
 cone(g,0xf6a435,0,.088,.317,.051,.124).rotation.x=1.86;
 body.add(bake(g,false));
 const wings=[-1,1].map(a=>{
  const p=new T.Group();
  box3(p,coat,.211*a,.016,-.006,.31,.078,.203).rotation.y=a*.12;
  for(let i=0;i<3;i++)box3(p,i===2?dark:trim,(.388-.039*i)*a,0,.047-i*.074,.232,.045,.067).rotation.y=a*(.25+i*.18);
  const m=bake(p,false);body.add(m);return m;
 });
 body.scale.setScalar(.81);obj.add(body);
 obj.wing209={body,wings,cool:c.cool,still:s.motion6||matchMedia('(prefers-reduced-motion: reduce)').matches};
}
function flyWing209(obj,j,t){
 const wing=obj.wing209;if(!wing)return;
 const {body,wings,cool,still}=wing;
 const strike=!still&&j.wing209>cool-.74?Math.sin((cool-j.wing209)*Math.PI/.74):0;
 const soar=still?0:Math.sin(t*3.1);
 body.position.set(-.61+strike*.22,1.28+.091*soar-.24*strike,-.32+.53*strike);
 body.rotation.x=still?0:soar*.08+strike*.54;
 const flap=still?.18:Math.sin(t*11)*.57+.14;
 wings[0].rotation.z=-flap;wings[1].rotation.z=flap;
}

// Wounded enemies fall back toward a living ally. The ally crosses the flank once.
// Both timers are bounded and persist through a mid-fight save.
function validPack209(b){
 const q=b.relay209;
 return q===undefined||b.boss===-1&&b.tier>=3&&Number.isFinite(q)&&q>=-1.6&&q<=1.35;
}
function relay209(j,n,dt,visible,drift,speed){
 const b=n.beast;
 if(b.boss!==-1||b.tier<3||j.deep6?.below||j.under43||j.formation7?.volley)return false;
 if(b.relay209===undefined&&visible&&n.hp<n.max*.4&&n.hp>0&&n.open<=0&&n.slow<=0){
  let mate,near=9;
  for(const q of j.nodes){
   if(q===n||q.done||q.wind||q.beast?.boss!==-1||q.beast.tier<3||q.beast.relay209!==undefined||q.hp<q.max*.5)continue;
   const gap=dist(n,q);
   if(gap<1||gap>=near||dist(j,q)>10||dist(j,q)<dist(j,n)+.6)continue;
   if(!bestiarySight({...j,x:q.x,z:q.z},n))continue;
   mate=q;near=gap;
  }
  if(mate){
   b.relay209=1.35;mate.beast.relay209=-1.6;mate.beast.alarm=4;
   if(typeof state!=='undefined'&&state.journey===j&&typeof pop==='function')pop(n,'Reinforcements');
  }
 }
 const t=b.relay209;
 if(!t)return false;
 if(n.open>0||n.slow>0){b.relay209=0;return false}
 b.relay209=t>0?Math.max(0,t-dt):Math.min(0,t+dt);
 if(t>0){
  const mate=j.nodes.find(q=>q.beast?.relay209<0&&!q.done&&dist(q,n)<9);
  if(!mate||dist(j,n)>5||dist(mate,n)<1)return false;
  drift(mate.x-n.x,mate.z-n.z,speed*1.16);
 }else{
  if(dist(j,n)<2.4)return false;
  const side=b.variant%2===0?1:-1,x=j.x-n.x,z=j.z-n.z;
  drift(x+z*side*.53,z-x*side*.53,speed*1.36);
 }
 return true;
}

// Keep the standard warning shapes so guard, Auto and the drawn danger agree.
// The third attack at 65% and fourth at 30% each offer a different response.
const orders209=[
 ['E','Inside ring',1.69],['A','Hit to break',1.9],['C','Dodge charge',1.64],['L','Break the hook',1.56]
];
function planOrder209(j,n){
 const b=n.beast;
 if(b.tier<3||b.boss<0||b.phase<2||b.turn!==b.phase||j.under43||j.deep6?.below||j.formation7?.volley)return -1;
 return (b.region+b.boss*2+b.phase-2)%4;
}
function order209(n){
 const b=n.beast;
 if(b.boss<0||b.tier<3||b.phase<2||b.turn!==b.phase+1)return -1;
 const i=(b.region+b.boss*2+b.phase-2)%4;
 return b.code===orders209[i][0]&&n.moveName===orders209[i][1]?i:-1;
}
function openOrder209(j,n,d){
 const i=planOrder209(j,n);if(i<0)return false;
 const [code,label,time]=orders209[i];
 if(d>bestiaryMoves[code][2])return false;
 bestiaryWind(j,n,code);n.moveName=label;n.wind=n.windTotal=time;
 return true;
}
function breakOrder209(j,n){
 if(!n.wind||!n.beast||order209(n)!==1)return;
 n.wind=0;n.open=2;n.rest=1.5;
 if(typeof state!=='undefined'&&state.journey===j&&typeof soundtrack!=='undefined')soundtrack.foil179('block');
}
function settleOrder209(s,n,hit,contact,guard){
 const j=s.journey;
 const i=order209(n);if(i<0)return;
 const b=n.beast;
 if(i===0){
  if(dist(n,j)<bestiaryMoves.E[5]){n.open=2.4;j.haste=Math.max(j.haste||0,1.55)}
  else if(hit)n.hp=Math.min(n.max,n.hp+Math.min(hit,Math.ceil(n.max*.04)));
 }else if(i===1){
  if(hit)j.stamina=Math.max(0,(j.stamina??heroStats(s).stamina)-18);
 }else if(i===2){
  if(!hit){n.open=2.15;n.rest=2;if(guard)delete b.lunge}
 }else if(guard||!contact){
  // Reversing a hook pins support. The ordinary hook still pulls a player who takes the hit.
  n.open=1.6;
  for(const q of j.nodes)if(!q.done&&q.beast?.boss===-1&&dist(n,q)<5.2&&inSight(j,q)){
   q.slow=Math.max(3,q.slow||0);if(q.beast.relay209!==undefined)q.beast.relay209=0;
  }
 }else if(hit)bestiarySignal(j,n);
}
