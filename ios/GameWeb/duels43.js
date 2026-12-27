'use strict';
// Offsets are metres across and along the locked aim, measured from the
// hero's position at cast time. A broken line offers a gap for a counter.
const duels43=[
 ['Briar fork',[[0,0,.74,3.45],[3.28,0,.61,3.45],[-3.28,0,.61,3.45]],[1.96,-.52]],
 ['Web',[[0,0,3.5,.56],[0,-2.03,.56,1.47],[0,2.03,.56,1.47]],[-1.52,-1.52]],
 ['Ice shelf',[[0,.94,3.36,1.6],[2.54,-1.92,.82,1.26],[-2.54,-1.92,.82,1.26]],[0,-1.91]],
 ['Bellows',[[0,-.74,3.24,1.44],[0,3.16,3.24,.45]],[-.26,1.73]],
 ['Split fang',[[0,0,.63,2.12],[-1.94,1.5,1.31,.62],[1.94,-1.5,1.31,.62]],[-1.76,-.47]],
 ['Undertow',[[.9,0,1.65,3.38],[-1.95,-2.71,1.2,.67],[-1.95,2.71,1.2,.67]],[-1.95,.29]],
 ['Salt wave',[[0,0,3.65,.63],[-2.86,-1.94,.79,1.31],[2.86,1.94,.79,1.31]],[1.01,-1.69]],
 ['Portcullis',[[0,0,1.23,1.23],[0,-3.19,3.5,.51],[0,3.19,3.5,.51]],[2.34,.11]],
 ['Starfall',[[0,0,.96,.96],...[-1,1].flatMap(d=>[-1,1].map(e=>[d*2.35,e*2.35,.99,.99]))],[0,-2.06]],
 ['Fissure',[[0,0,.62,.62],[-1.54,-1.54,.92,.92],[1.54,1.54,.92,.92],[0,-1.91,.62,1.29],[0,1.91,.62,1.29]],[1.57,-1.21]]
].map(([name,rects,[x,z]])=>[name,rects,x,z]);
// Two different three-phase sequences for each region in bestiary order.
const duelOrders43=[
 ['047','485'],['184','159'],['279','268'],['398','327'],['408','473'],
 ['561','543'],['652','630'],['729','704'],['819','872'],['792','965'],
 ['414','037'],['187','838'],['732','276'],['946','051'],['586','615'],
 ['864','698'],['018','491'],['724','978'],['297','046'],['749','893']
];
// Snare, pack call, repel, sweep, leech, pull, gust, guard, frost and quake.
// Reuse the normal effects so a parry or a dodge works on either form.
const duelMoves43='NOKSDLFGIQ';
function duelChoice43(b){
 if(b.boss<0||b.turn%4!==(b.phase===1?0:1))return -1;
 return Number(duelOrders43[b.region][b.boss][b.phase-1]);
}
function duelNear43(j,n){
 const b=n.beast,dx=j.x-b.aimX,dz=j.z-b.aimZ,s=Math.sin(n.face),c=Math.cos(n.face);
 return [dx*c-dz*s,dx*s+dz*c];
}
function duelThreat43(j,n){
 const [a,d]=duelNear43(j,n);
 return duels43[n.beast.form43][1].some(([x,z,w,h])=>Math.abs(x-a)<=w&&Math.abs(z-d)<=h);
}
const starSize43=.86;
function armDuel43(j,n,index){
 const [, ,x,z]=duels43[index],b=n.beast;
 // Never paint an invitation in a wall. Try quarter turns if a bank
 // cuts through the direct route. Fall back to the regular attack.
 const face=Math.atan2(j.x-n.x,j.z-n.z);
 // Include the far tip of the star in the shortest weapon's counter reach.
 const limit=j.grid?Math.min(5,sight(j)-.1,sight({...j,clock:j.clock+1.94})-.1):5;
 for(let k=0;k<4;k++){
  const theta=face+k*Math.PI/2,s=Math.sin(theta),c=Math.cos(theta),dx=x*c+z*s,dz=z*c-x*s;
  if(j.grid){
   if(Math.hypot(j.x+dx-n.x,j.z+dz-n.z)>limit)continue;
   let clear=true;
   for(let t=1;t<=12&&clear;t++){
    const ax=j.x+dx*t/12,az=j.z+dz*t/12;
    for(const a of [-.39,.39])for(const d of [-.39,.39])if(!j.grid[fieldCell(ax+a,az+d)])clear=false;
    if(!bestiarySight({...j,x:ax,z:az},n))clear=false;
   }
   if(!clear)continue;
  }
  bestiaryWind(j,n,duelMoves43[index]);b.form43=index;
  n.face=theta;n.wind=n.windTotal=1.94-.046*b.tier-.09*(b.phase-1);
  n.moveName=duels43[index][0]+' → ★';
  return true;
 }
 return false;
}
function onStar43(j,n){
 const [,,x,z]=duels43[n.beast.form43],[a,d]=duelNear43(j,n);
 return Math.abs(a-x)+Math.abs(d-z)<=starSize43;
}
function tapStar43(j,x,y){
 if(j.hp<=0||j.road)return false;
 for(const {n,ring} of actors){
  if(!n.wind||n.done||!ring?.visible||!j.nodes.includes(n))continue;
  if(ring.userData.ward174?.visible){
   const spot=wardStep174(j,n);
   if(!spot)continue;
   const pt=ring.userData.ward174.getWorldPosition(new T.Vector3()).project(cam),rect=canvas.getBoundingClientRect();
   if(Math.hypot(rect.left+(1+pt.x)*rect.width/2-x,rect.top+(1-pt.y)*rect.height/2-y)<=26){
    goal={...spot};return true;
   }
  }
  if(n.beast?.form43===undefined||!ring.userData.star43?.visible)continue;
  const [,,a,d]=duels43[n.beast.form43],point=ring.localToWorld(new T.Vector3(a,-d,.022));
  const screen=point.clone().project(cam),bounds=canvas.getBoundingClientRect();
  const dx=bounds.left+(1+screen.x)*bounds.width/2-x,dy=bounds.top+(1-screen.y)*bounds.height/2-y;
  if(Math.hypot(dx,dy)>24&&Math.abs(dx)+Math.abs(dy)>starSize43*bounds.width*cam.projectionMatrix.elements[0]/2)continue;
  goal={x:point.x,z:point.z};return true;
 }
 return false;
}
function resolveDuel43(s,n,contact){
 const b=n.beast,j=s.journey,win=!contact&&j.hp>0&&onStar43(j,n);
 delete b.form43;
 if(!win)return;
 n.open=2.2;j.cool=0;j.counter=2.2;j.tempo42=0;
 j.sightBuff=Math.max(2.2,j.sightBuff||0);
 if(typeof pop==='function'&&typeof state!=='undefined'&&s===state)pop(j,'★ Counter');
}
// Single static draw mesh per pattern plus the border and star. The danger
// check above uses precisely the same four edges as each rendered rectangle.
const duelMesh43=new Map();
let starMat43;
function drawDuel43(n,ring){
 const b=n.beast,id=b.form43,[,rects,px,pz]=duels43[id];
 if(!duelMesh43.has(id)){
  const fill=[],trim=[],star=[];
  const quad=(out,a,b,c,d)=>out.push(...a,...b,...c,...a,...c,...d);
  const rect=(out,x,y,w,h)=>quad(out,[x-w,y-h,0],[x+w,y-h,0],[x+w,y+h,0],[x-w,y+h,0]);
  for(const [x,z,w,h] of rects){
   rect(fill,x,-z,w,h);
   for(const side of [-1,1]){
    rect(trim,x+side*(w-.045),-z,.045,h);
    rect(trim,x,-z+side*(h-.045),w-.09,.045);
   }
  }
  for(let i=0;i<4;i++){
   const pt=(m,r)=>[px+r*Math.cos(m*Math.PI/2),-pz+r*Math.sin(m*Math.PI/2),.022];
   quad(star,pt(i,starSize43),pt(i+1,starSize43),pt(i+1,.71),pt(i,.71));
   quad(star,pt(i+.5,.14),pt(i,.52),pt(i-.5,.14),pt(i,0));
  }
  const geo=arr=>new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(arr,3));
  duelMesh43.set(id,[geo(fill),geo(trim),geo(star)]);
 }
 const [body,edge,star]=duelMesh43.get(id);
 if(!ring.userData.star43){
  starMat43??=new T.MeshBasicMaterial({color:0xfff39f,side:T.DoubleSide});
  ring.userData.star43=new T.Mesh(star,starMat43);
  ring.add(ring.userData.star43);
 }
 const mark=ring.userData.star43;
 mark.geometry=star;mark.visible=true;
 ring.geometry=body;ring.children[0].geometry=edge;
 ring.scale.setScalar(1);ring.children[0].scale.setScalar(1);
 ring.rotation.set(-Math.PI/2,0,n.face);
 const rise=typeof landRise42==='function'&&typeof state!=='undefined'?landRise42(state.journey,{x:b.aimX,z:b.aimZ}):0;
 ring.position.set(b.aimX,.255+rise,b.aimZ);
}

// The always-on pair bonus and the manual counter benefit are alternatives.
// Neither consumes the fitted relics. Swapping a relic restores passive mode.
const arts43=[
 'Heal 6% below half HP','+35% at 3 m or more','Reset dodge','Ward for 2s','Art timers -1.5s',
 'Slow nearby foes for 3s','+30% within 2 m','Recover 20 stamina','Guard for 0.8s','+45% vs foes below 30% HP'
];
function chooseBond43(s,a){
 const k=relicKit42(s);
 if(s.journey||relicPair42(k)<0||!['bond43:passive','bond43:counter'].includes(a))return false;
 const modes=s.armory42.modes43??=[false,false,false];
 modes[s.hero.active]=a==='bond43:counter';
 return true;
}
function bondPanel43(s,pair){
 const selected=!!s.armory42.modes43?.[s.hero.active];
 const option=(id,label,desc,active)=>'<button type="button" aria-pressed="'+active+'" data-do="bond43:'+id+'"><b>'+(active?'✓ ':'')+label+'</b><small>'+desc+'</small></button>';
 return relics42[pair*2][1]+'<div class="duelMode43">'+option('passive','Always',bonds42[pair],!selected)+
  option('counter','Counter',arts43[pair],selected)+'</div>';
}
function bondCounter43(s,n,damage){
 if(!s.armory42?.modes43?.[s.hero.active])return damage;
 const j=s.journey;
 switch(relicPair42(relicKit42(s))){
  case 0:if(j.hp>0&&heroCanHeal(s)&&j.hp<health(s)*.5)j.hp+=Math.ceil(health(s)*.06);break;
  case 1:if(dist(j,n)>=3)damage*=1.35;break;
  case 2:j.roll=0;break;
  case 3:j.ward=Math.max(j.ward||0,2);break;
  case 4:if(j.heroCD)j.heroCD=j.heroCD.map(v=>Math.max(0,v-1.5));break;
  case 5:
   for(const q of j.nodes)if(!q.done&&enemy(q)&&dist(q,j)<=3&&(!j.wild||inSight(j,q))&&(!q.legend||j.tracked))q.slow=Math.max(3,q.slow||0);
   break;
  case 6:if(dist(j,n)<=2)damage*=1.3;break;
  case 7:{
   const cap=heroStats(s).stamina;
   j.stamina=Math.min(cap,(j.stamina??cap)+20);
   break;
  }
  case 8:j.guard=Math.max(j.guard||0,.8);break;
  case 9:if(n.hp<n.max*.3)damage*=1.45;break;
 }
 return damage;
}
