'use strict';
// The same polygons drive WebGL and collision. Coordinates are relative to the locked aim.
// Each warden chooses a pair of shapes, with a final response at critical health.
const pulseTiles190=[
 ['Thorns',[[0,0,1.22],[2.6,0,.99],[-2.6,0,.99]]],
 ['Frost',[[0,0,1.08],[0,2.5,1.15],[0,-2.5,1.15]]],
 ['Kiln',[[0,0,1.43],[2.05,-1.55,.98],[-2.05,-1.55,.98]]],
 ['Reef',[[0,0,1.16],[-1.92,1.92,1.27],[1.92,-1.92,1.27]]],
 ['Graves',[[0,0,.94],[1.9,0,.85],[-1.9,0,.85],[0,1.9,.85],[0,-1.9,.85]]],
 ['Comets',[[0,0,1.18],[1.8,1.8,1.08],[-1.8,-1.8,1.08]]],
 ['Geyser',[[0,0,1.65],[0,-3.16,1.14]]],
 ['Spires',[[0,0,1.03],[-2.18,1.2,1.2],[2.18,1.2,1.2],[0,-2.38,1.16]]]
];
const pulsePolys190=pulseTiles190.map(([,tiles])=>tiles.map(([x,z,r])=>{
 const p=[];
 for(let i=0;i<8;i++)p.push([x+r*Math.cos(i*Math.PI/4),z+r*Math.sin(i*Math.PI/4)]);
 return p;
}));
function pattern190(b){
 const k=b.region+20*b.boss,first=k%8,second=(first+1+Math.floor(k/8))%8;
 return b.phase===2?first:b.pulse190===1?second:(second+3+b.boss)%8;
}
function pulseContact190(j,n){
 const [x,z]=duelNear43(j,n);
 for(const poly of pulsePolys190[pattern190(n.beast)]){
  let inside=true;
  for(let i=0;i<8;i++){
   const [a,b]=poly[i],[c,d]=poly[(i+1)%8];
   if((x-a)*(d-b)>(z-b)*(c-a)+1e-8){inside=false;break}
  }
  if(inside)return true;
 }
 return false;
}
const pulseMeshes190=new Map();
function drawPulse190(n,ring){
 const b=n.beast,key=pattern190(b);
 if(!pulseMeshes190.has(key)){
  const fill=[],edge=[];
  for(const poly of pulsePolys190[key]){
   const x=(poly[0][0]+poly[4][0])*.5,z=(poly[0][1]+poly[4][1])*.5;
   const inner=([u,v])=>[u+.105*(x-u),v+.105*(z-v)];
   for(let i=0;i<8;i++){
    const a=poly[i],c=poly[(i+1)%8],d=inner(c),e=inner(a);
    const triangle=(out,p,q,r)=>out.push(p[0],-p[1],0,r[0],-r[1],0,q[0],-q[1],0);
    triangle(fill,[x,z],a,c);triangle(edge,a,c,d);triangle(edge,a,d,e);
   }
  }
  const mesh=data=>new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(data,3));
  pulseMeshes190.set(key,[mesh(fill),mesh(edge)]);
 }
 const [body,border]=pulseMeshes190.get(key);
 ring.geometry=body;ring.children[0].geometry=border;
 ring.scale.setScalar(1);ring.children[0].scale.setScalar(1);
 ring.rotation.set(-Math.PI/2,0,n.face);
 const j=state.journey,rise=j?.land42?landRise42(j,{x:b.aimX,z:b.aimZ}):0;
 ring.position.set(b.aimX,.246+rise,b.aimZ);
}
function validPulse190(n){
 const b=n.beast;
 if(b.reply190===undefined&&b.pulse190===undefined)return true;
 if(b.boss<0||b.tier<4||b.phase<2||n.done)return false;
 if(b.reply190!==undefined&&!(Number.isFinite(b.reply190)&&b.reply190>0&&b.reply190<=2.1))return false;
 return b.pulse190===undefined||Number.isInteger(b.pulse190)&&b.pulse190>0&&b.pulse190<b.phase&&
  b.turn===1&&b.code==='Z'&&b.form43===undefined&&b.swipe14===undefined&&
  n.wind>0&&n.windTotal===pulseTime190(b)&&n.force===pulseForce190(n);
}
function clearPulse190(b){delete b.pulse190;delete b.reply190}
function pulseTime190(b){return b.pulse190===2?1.28:b.tier===5?1.46:1.62}
function pulseForce190(n){return Math.round(n.damage*(n.beast.pulse190===2?.33:.44))}
function pulseNext190(s,n,avoided){
 const b=n.beast,j=s.journey;
 if(b.boss<0||b.tier<4||j.tier<4||j.under43||j.deep6?.below||j.formation7?.volley||
    b.phase<2||b.turn!==1||j.hp<=0||n.done||!inSight(j,n))return;
 const step=(b.pulse190||0)+1;
 if(step===1&&!(typeof terrainWards42!=='undefined'&&Object.hasOwn(terrainWards42,b.code)))return;
 const reply=avoided&&!autoArms179();
 if(reply){
  b.reply190=2.1;
  j.cool=0;
  j.sightBuff=Math.max(j.sightBuff||0,2.1);
 }else delete b.reply190;
 if(step===b.phase){
  delete b.pulse190;
  if(reply)n.rest=Math.max(n.rest,1.38);
  return;
 }
 b.pulse190=step;
 b.code='Z';b.aimX=j.x;b.aimZ=j.z;
 n.face=Math.atan2(j.x-n.x,j.z-n.z);
 n.range=5.9;n.force=pulseForce190(n);
 n.wind=n.windTotal=pulseTime190(b);
 n.moveName=pulseTiles190[pattern190(b)][0]+' '+step+'/'+(b.phase-1);
 n.walk=false;
 // Guards close ranks around the locked aim. No attacks or movement through fog.
 for(const q of j.nodes)if(q!==n&&q.beast?.boss===-1&&!q.done&&dist(q,n)<5.8&&inSight(j,q))q.beast.alarm=Math.max(q.beast.alarm||0,3);
}
function screenLord190(j,n,d,sn,cs,drift,speed){
 if(j.found<3||n.beast.boss>=0||n.slow>0||n.open>0||d>6)return false;
 const lord=j.nodes.find(m=>m.beast?.pulse190&&!m.done&&m.wind>0);
 if(!lord||!inSight(j,lord)||!bestiarySight({...j,x:lord.x,z:lord.z},n))return false;
 const side=n.beast.variant%2?1:-1;
 const x=(lord.x+j.x)*.5+cs*side*1.1,z=(lord.z+j.z)*.5-sn*side*1.1;
 drift(x-n.x,z-n.z,speed*.84);
 return true;
}
const finishers190=['Reversal','Break','Sweep','Pierce','Flurry','Surge'];
function counterPulse190(s,n,damage){
 const j=s.journey,b=n.beast;
 if(!b?.reply190||!s.hero||damage<=1||autoArms179()||n.done||!inSight(j,n))return damage;
 const w=heroWeapon(s);
 if(b.pulse190){
  n.wind=0;n.rest=Math.max(n.rest,1.46);
  if(typeof state!=='undefined'&&s===state)soundtrack.foil179('block');
 }
 clearPulse190(b);
 if(w===0)j.ward=Math.max(j.ward||0,1.7);
 if(w===1)n.open=Math.max(n.open||0,3.1);
 if(w===2)for(const q of j.nodes)if(q!==n&&q.beast&&!q.done&&q.beast.boss<0&&dist(q,n)<=4&&inSight(j,q))q.slow=Math.max(q.slow||0,3);
 if(w===3)j.roll=0;
 if(w===4)j.haste=Math.max(j.haste||0,1.54);
 if(w===5){const cap=heroStats(s).stamina;j.stamina=Math.min(cap,(j.stamina??cap)+16)}
 if(typeof state!=='undefined'&&s===state)pop(n,finishers190[w]+' +25%');
 return Math.round(damage*1.25);
}
