'use strict';
// Only the known bank can be routed. The next lookout is a safe visited cell
// that touches unseen mist. Its neighbors are revealed by normal vision.
function scoutRoute43(a){
 const {j,side,open,point,field,cell}=a;
 if(!j.wild||!state.path42?.scout||!open[cell(j)])return false;
 const tried=a.lookouts??=new Set(),todo=[cell(j)],seen=new Uint8Array(open.length);
 const fog=field?j.fog:j.fog.flat();
 seen[todo[0]]=1;
 for(let i=0;i<todo.length;i++){
  const k=todo[i];
  let border=false;
  for(const next of [k+1,k-1,k+side,k-side]){
   if(next<0||next>=open.length||Math.abs(k%side-next%side)>1)continue;
   if(!fog[next])border=true;
   if(!seen[next]&&open[next]){seen[next]=1;todo.push(next)}
  }
  if(!border||tried.has(k)||dist(point(k),j)<.04)continue;
  if(walkRoute41(a,[{...point(k),scout:true}],0,true)){
   tried.add(k);return true;
  }
 }
 return false;
}

// Expeditions rotate four optional field skills independently of the warden.
// Sites live outside j.nodes so they never intercept attacks, steering or loot.
const fronts43=[
 ['Keep the flame','fire','Carry fire to the brazier. Avoid red ground.'],
 ['The bell road','bell','Ring the numbered bells in the order shown.'],
 ['Dowsing','search','Lift the rod. Follow its signal to buried silver.'],
 ['Sky watch','map','Match each lens when the two stars meet.']
];
const places43=['Hart lodge','Wick hollow','Icebound refuge','Cinder court','The salt caravan','Heron pier','The reef pilots','Silver hall','Glassmakers','The old kiln','Night patrol','The mourners','Eastwatch','The drovers','Flood ward','Cloud mill','Briar court','The truce camp','Stonebound hall','The exile court'];
const steps43=[2,3,2,2];
const favors43=['Clear hazards','Heal 40 HP','+2 per cache','+3 sight'];
function frontIcon43(mode){
 if(mode!==1)return icon(fronts43[mode][1]);
 return '<i><svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#432426" stroke-width="2" fill="#ffb943"><circle cx="20" cy="6" r="4"/><circle cx="20" cy="31" r="5"/><path d="M4 31 Q10 25 10 19 A10 11 0 0 1 30 19 Q30 25 36 31Z"/></g><path d="M13 20Q13 13 18 13M10 28H27" stroke="#fff3b0" stroke-width="3" fill="none"/></svg></i>';
}
function installFront43(j,list){
 const mode=(j.expanse+j.run)%4,start=fieldId(0,12),sites=[],rng=roll23(j.seed^0x9c33bc);
 const busy=[...j.hazards,j.land42.cache,start,...j.nodes.map(n=>fieldCell(n.x,n.z)),...routeLand42(j.expanse,j.seed).gates.map(g=>g.cell)];
 // The torch must have at least one entirely safe route between its braziers.
 const safe=j.grid.slice();
 for(const k of j.hazards)safe[k]=0;
 const reach=fieldFlood(safe,start).dist;
 const separated=(k,p,d)=>Math.hypot(k%29-p%29,Math.floor(k/29)-Math.floor(p/29))>=d;
 const count=steps43[mode];
 for(let i=0;i<count;i++){
  const pool=list.filter(k=>j.grid[k]===1&&(!i?reach[k]>=2&&reach[k]<=8:mode!==0||reach[k]>=0)&&
   !busy.includes(k)&&sites.every(p=>separated(k,p,4)));
  const far=pool.filter(k=>busy.every(p=>separated(k,p,2))&&(i===0||reach[k]>=(i+1)*5));
  const options=far.length?far:pool;
  if(!options.length)return;
  sites.push(options[Math.floor(rng()*options.length)]);
 }
 j.front43={mode,sites,step:0,done:false,paid:false};
}
function validFront43(j){
 const f=j.front43;
 if(f===undefined)return true;
 if(!f||f.mode!==(j.expanse+j.run)%4||!Number.isInteger(f.step)||f.step<0||f.step>steps43[f.mode]||
  f.spent!==undefined&&(f.spent!==true||!f.done||f.mode===0&&j.hazards.length)||
  f.done!==(f.step===steps43[f.mode])||f.paid!==!!(f.done&&j.cleared))return false;
 const a=f.sites;
 return Array.isArray(a)&&a.length===steps43[f.mode]&&new Set(a).size===a.length&&
  a.every(k=>Number.isInteger(k)&&k>=0&&k<841&&j.grid[k]===1&&!j.hazards.includes(k));
}
function bellOrder43(j){
 return [[0,1,2],[0,2,1],[1,2,0],[1,0,2],[2,0,1],[2,1,0]][j.seed%6];
}
function frontGuide43(j){
 const f=j.front43;
 if(f.spent)return '✓ '+favors43[f.mode];
 if(f.done)return f.paid?'✓ +1 insight':'✓ +1 insight on victory';
 if(f.mode===1)return 'Ring '+bellOrder43(j).slice(f.step).map(i=>i+1).join(' → ');
 if(f.mode===2&&f.step)return 'Silver · '+Math.round(dist(j,fieldPoint(f.sites[1])))+' m';
 if(f.mode===0&&f.step)return 'Keep off red ground';
 return fronts43[f.mode][2];
}
function frontCard43(j){
 const f=j.front43,[name]=fronts43[f.mode];
 const k=f.sites[f.mode===1?bellOrder43(j)[f.step]:f.step];
 const direction=f.done||f.mode===2&&f.step?'':heading(j,fieldPoint(k));
 const opt=canTrade43(j)?'<details class="favor43"><summary>Trade reward · '+favors43[f.mode]+'</summary>'+cta('policy42:spend43','Give up +1 insight · '+favors43[f.mode])+'</details>':'';
 return '<div class="extra43">'+frontIcon43(f.mode)+'<div><b>Side trail · '+name+'</b><small>'+frontGuide43(j)+'</small></div><b>'+direction+'<br>'+(f.done?'✓':f.step+'/'+f.sites.length)+'</b></div>'+opt;
}
function canTrade43(j){
 const f=j.front43;
 return j===state.journey&&f.done&&!f.spent&&!f.paid&&!j.cleared&&j.hp>0&&!j.road&&
  (f.mode===0?j.hazards.length>0:f.mode===1?j.hp<health(state):f.mode===2?j.nodes.some(n=>n.stash&&!n.done):true);
}
function tradeFront43(j){
 if(modal.hidden||!modal.querySelector('.favor43')?.open||!canTrade43(j))return false;
 const f=j.front43;
 f.spent=true;
 if(f.mode===0)j.hazards=[];
 if(f.mode===1)j.hp=Math.min(health(state),j.hp+40);
 if(f.mode===3)surveyField(j);
 save();soundCue('gear');closePanel();toast(favors43[f.mode]);return true;
}
function lens43(j){
 const phase=(j.clock*(.33+.018*j.tier)+j.front43.step*.5)%1;
 return Math.abs(phase-.5)<.16;
}
function frontAt43(j){
 const f=j.front43;
 if(!f||f.done||j.road||j.hp<=0)return -1;
 return f.sites.findIndex(k=>{
  const p=fieldPoint(k);return dist(j,p)<=1.84&&bestiarySight(j,p);
 });
}
function frontPrompt43(j){
 const f=j.front43,i=frontAt43(j);
 if(f.done)return;
 if(f.mode===2&&f.step&&i!==1)return j.clock%5<3?{hint:frontGuide43(j)}:null;
 if(i<0)return;
 if(f.mode===1)return {label:'Ring '+(i+1),hint:frontGuide43(j)};
 if(i!==f.step)return {hint:fronts43[f.mode][0]+' · '+heading(j,fieldPoint(f.sites[f.step]))};
 if(f.mode===3)return {label:'Align',hint:lens43(j)?'★ Match now ★':'☆ Wait for ★'};
 if(f.mode===0)return {label:i?'Kindle':'Lift',hint:i?'Light the brazier':'Carry fire · Avoid red ground'};
 return {label:i?'Dig':'Dowse',hint:i?'Silver beneath you':'Track buried silver'};
}
function frontTick43(j){
 const f=j.front43;
 if(f.mode===0&&f.step===1&&!j.cleared&&j.hazards.includes(fieldCell(j.x,j.z))){
  f.step=0;toast('Flame lost · Relight at the torch');save();
 }
}
function payFront43(s,j){
 const f=j.front43;
 if(s.journey!==j||!j.cleared||!f.done||f.paid)return false;
 f.paid=true;
 if(!f.spent){s.domain.ink++;j.insight=(j.insight||0)+1}
 loot(s,cost(),10+5*j.tier);
 recordDeed(s,places43[j.expanse]+' · '+fronts43[f.mode][0]+' · '+(f.spent?favors43[f.mode]:'+1 insight'));
 return true;
}
function useFront43(j){
 if(j!==state.journey)return false;
 const f=j.front43,i=frontAt43(j);
 if(i<0)return false;
 if(f.mode===1){
  if(i!==bellOrder43(j)[f.step]){
   f.step=0;toast(frontGuide43(j));save();return true;
  }
 }else if(i!==f.step)return false;
 if(f.mode===3&&!lens43(j)){toast('Wait for ★');return true}
 f.step++;
 f.done=f.step===f.sites.length;
 if(f.done){
  payFront43(state,j);
 }
 const next=f.done||f.mode===2?'':' · '+heading(j,fieldPoint(f.sites[f.mode===1?bellOrder43(j)[f.step]:f.step]));
 toast(frontGuide43(j)+next+(canTrade43(j)?' · Map to trade':''));soundCue('gear');save();fieldHUD();return true;
}
function frontSiteVisible43(j,i){
 const f=j.front43;
 return !f.done&&(f.mode===1||i===f.step)&&(f.mode!==2||i===0||dist(j,fieldPoint(f.sites[i]))<2.6);
}
function chartFront43(c,map,j,mini){
 const f=j.front43;
 if(f.done)return;
 c.save();
 f.sites.forEach((k,i)=>{
  if(!j.fog[k]||!frontSiteVisible43(j,i))return;
  const [x,y]=map.pos(fieldPoint(k)),r=mini?4.5:7;
  chartCircle(c,x,y,r,'#112934','#97ffec',1.5);
  c.fillStyle='#cefff6';c.textAlign='center';c.font='bold '+(mini?7:11)+'px Nunito';
  c.fillText(f.mode===1?String(i+1):'✦',x,y+r*.53);
 });
 c.restore();
}
function frontModels43(j){
 const f=j.front43,green=0x79ffda,brass=0xe6ad5e;
 const models=f.sites.map((k,i)=>{
  const p=fieldPoint(k),group=new T.Group();
  post(group,0x514038,0,.13,0,.66,.26);post(group,brass,0,.29,0,.59,.09);
  if(f.mode===1){
   for(const d of [-1,1])post(group,0x77472e,d*.53,.97,0,.09,1.3);
   box3(group,brass,0,1.6,0,1.4,.16,.19);
   for(let q=0;q<=i;q++){
    const x=(q-i/2)*.34;
    cone(group,green,x,1.17,0,.17,.58);
    blob(group,brass,x,.83,0,.067,.08,.068);
   }
  }else if(f.mode===3){
   post(group,0x725a46,0,.77,0,.13,1);
   for(let q=0;q<8;q++)box3(group,brass,.51*Math.sin(q*.785),1.52+.51*Math.cos(q*.785),0,.19,.43,.16).rotation.z=-q*.785+Math.PI/2;
  }else if(f.mode===2){
   for(const d of [-1,1])box3(group,green,d*.2,.92,0,.12,1.25,.12).rotation.z=-d*.35;
  }else{
   post(group,0x633725,0,.76,0,.18,1.1);
   post(group,brass,0,1.25,0,.42,.26);
   if(!i)cone(group,0xff983c,0,1.84,0,.33,1.02);
  }
  const obj=bake(group,false);
  obj.position.set(p.x,landRise42(j,p),p.z);root3.add(obj);
  const gem=new T.Group();
  piece3(gem,floretGeo,green,0,0,0,.19,.36,.19);
  const light=bake(gem,false);root3.add(light);
  return {p,obj,light};
 });
 return (t,active)=>{
  for(let i=0;i<models.length;i++){
   const {obj,p,light}=models[i];
   light.visible=obj.visible=frontSiteVisible43(j,i)&&dist(j,p)<sight(j)&&bestiarySight(j,p);
   if(!obj.visible)continue;
   const lens=f.mode===3&&lens43(j);
   light.position.set(p.x,obj.position.y+(lens?1.52:2.51)+(active&&!lens?.10*Math.sin(t*4):0),p.z);
   light.rotation.y=active?t*1.7:0;
  }
 };
}

