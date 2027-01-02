'use strict';
// One continuous stretch of Briarwood. Position, threats and moving objectives survive a cold start.
const sites280=[
 [[-3,6,'Inn','Ask'],[3,2,'Boot print','Examine'],[7,-4,'Shawl','Follow'],[3,-10,'Nell','Rescue'],[0,10,'Village','Return']],
 [[-7,-6,'Signed orders','Steal'],[6,-7,'Captain','Strike'],[0,10,'Ferry','Escape']],
 [[0,8,'Wagons','Depart'],[0,-11,'Outpost','Unload']],
 [[-4,5,'Sick reeds','Sample'],[4,-3,'Flask','Sample'],[-1,-10,'Alchemist','Talk']],
 [[-4,1,'West pass','Build'],[4,1,'East pass','Build'],[0,5,'Gate','Signal']]
];
const rewards280=[65,95,100,80,120];
const valePoint280=([x,z,name,verb])=>({x,z,name,verb});
const valeEnemy280=(x,z,kind='sentry',hp=32)=>({x,z,kind,hp,max:hp,wind:0,cool:.6,alert:0,angle:0});
const valeInside280=p=>p&&Number.isFinite(p.x)&&Math.abs(p.x)<=16&&Number.isFinite(p.z)&&Math.abs(p.z)<=16;
function validValeQuest280(s){
 const a=s.vale280,j=s.journey,v=j?.vale280;
 const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max;
 if(a!==undefined&&(!a||!Array.isArray(a.ends)||a.ends.length!==5||a.ends.some(e=>![-1,0,1].includes(e))))return false;
 if(v===undefined)return true;
 if(!v||!int(v.id,4)||j.id!==0||j.wild||j.rooms||j.trial||j.oath||j.saga||j.legend||j.expanse!=null||!valeInside280(j))return false;
 const finite=(n,m)=>Number.isFinite(n)&&n>=0&&n<=m;
 if(!int(v.phase,[4,2,2,3,3][v.id])||!int(v.bits,3)||![-1,0,1].includes(v.choice)||!int(v.wave,3)||!finite(v.time,1e7)||!finite(v.clock,1e7)||
  !finite(v.gate,100)||!finite(v.alarm,100)||!finite(v.progress,1)||typeof v.ready!=='boolean'||typeof v.failed!=='boolean'||v.ready&&v.failed)return false;
 if(!Array.isArray(v.carts)||v.carts.length!==2||!v.carts.every(p=>valeInside280(p)&&finite(p.hp,70))||
    !Array.isArray(v.foes)||v.foes.length>10||!v.foes.every(n=>valeInside280(n)&&['captain','sentry','wolf','raider','mage'].includes(n.kind)&&
     finite(n.hp,n.max)&&finite(n.max,300)&&finite(n.cool,4)&&finite(n.alert,10)&&finite(n.wind,2)&&Number.isFinite(n.angle)))return false;
 if(![j.face,j.cool,j.immune,j.swing,j.evade].every(Number.isFinite)||!valeInside280(v.nell))return false;
 if(!finite(j.hp,1000000)||!j.hp||!Array.isArray(j.nodes)||j.nodes.length!==1||j.nodes[0]?.t!=='camp'||!j.nodes[0].done)return false;
 if(v.id===1){
  if(v.foes.length!==4||v.foes[0].kind!=='captain'||v.foes.slice(1).some(n=>n.kind!=='sentry'))return false;
  if((v.phase>0)!==(v.choice>=0)||v.choice===0&&v.foes[0].hp>0)return false;
 }else if(v.id===3){
  const mage=v.foes.find(n=>n.kind==='mage');
  if(!mage||v.phase>1&&v.bits!==3)return false;
  if(v.phase<2&&v.phase!==[0,1,1,2][v.bits]||v.ready&&(v.choice<0||!!mage.hp!==(v.choice===0)))return false;
 }else if(v.choice!==-1)return false;
 if(v.id===4&&(v.phase>0&&(v.bits!==3||!v.wave)||v.ready&&(!v.gate||v.wave!==3||v.clock<12)))return false;
 if(v.ready){
  if(v.phase!==[4,2,2,3,3][v.id]||j.road)return false;
  if(v.id===0&&(dist(j,v.nell)>2.81||dist(j,valePoint280(sites280[0][4]))>2.46))return false;
  if(v.id===1&&dist(j,valePoint280(sites280[1][2]))>2.46)return false;
  if(v.id===2&&(v.wave!==3||v.progress!==1||!v.carts.some(p=>p.hp>0)))return false;
 }
 return true;
}
function createVale280(s,id){
 if(s.journey||!Number.isInteger(id)||!sites280[id])return false;
 const foes=[
  ()=>[valeEnemy280(-2,-5,'wolf',26),valeEnemy280(6,-8,'wolf',26)],
  ()=>[valeEnemy280(6,-7,'captain',66),valeEnemy280(-3,0),valeEnemy280(3,-3),valeEnemy280(-6,-8)],
  ()=>[],
  ()=>[valeEnemy280(-1,-10,'mage',74),valeEnemy280(2,0,'wolf',32)],
  ()=>[]
 ][id]();
 const v={id,phase:0,bits:0,choice:-1,time:0,clock:0,progress:0,gate:100,wave:0,alarm:0,foes,
  carts:[{x:-.9,z:8,hp:70},{x:.9,z:9.6,hp:70}],nell:{x:3,z:-10},ready:false,failed:false};
 s.journey={id:0,vale280:v,x:0,z:id===4?5:10,face:Math.PI,legend:false,hp:health(s),kills:0,xp:0,loot:cost(),cool:0,immune:0,evade:0,swing:0,startLevel:level(s),
  agility:rankOf(s,'grace'),nodes:[{t:'camp',x:0,z:10,done:true}],order:[],lights:[false,true,false,false,true],boon:'',rune:false,turns:0};
 return true;
}
function valleyOffer280(s){
 const n=s.vale280?.ends?.filter(e=>e>=0).length||0;
 return btn('vale:open',icon('quest')+'<span>Briarwood stories<small>'+n+'/5 · '+(s.vale280?.ends?.[0]>=0?'Explore the valley':'Nell · Village inn')+'</small></span>›','valeDoor280');
}
function valeList280(){
 const sites=[
  ['Rescue Nell',22,48,'<path fill="#f9da92" d="M-19-7h38v24h-38z"/><path fill="#ae472a" d="M-24-6l9-16h24L23-6z"/><path fill="#60332b" d="M-4 17V6q5-7 10 0v11M-14 1h4v7h-4m22-7h4v7h-4"/><path fill="#ffe18e" d="M8-5v-17l7-7 7 7v17z"/><path d="M13-13v-5h4v5z"/>'],
  ['Stop the captain',26,17,'<path fill="#af3f2f" d="M-24 14L-6-12 4 14zm18-26l16-3L24 8 4 14z"/><path fill="#331e2a" d="M-12 14l5-15 4 15z"/><path d="M-6-12v-17m0 2 16 3-16 7" fill="#be3726"/>'],
  ['Guard carts',30,81,'<path fill="#c58444" d="M-19-5h37v15h-37z"/><path fill="#ffe8b8" d="M-22-4q0-16 9-16h22q10 0 10 16zm14-16q8 2 7 16"/><circle r="6" cx="-12" cy="10"/><circle r="6" cx="12" cy="10"/><path d="M-14 10h4m20 0h4" stroke="#f5d58c"/>'],
  ['Trace poison',76,66,'<path d="M-5-19v13L-17 9q-3 8 5 8h24q8 0 5-8L5-6v-13zm-3 0h16" fill="#e5ecce"/><path d="M-9 3h18l6 9q1 3-4 3h-22q-4 0-4-3z" fill="#a04891"/><circle r="3" cy="-26" cx="5" fill="#874487"/>'],
  ['Hold the gate',75,23,'<path fill="#9c9780" d="M-22-16h11v13h22v-13h11v32H-22z"/><path fill="#a84a34" d="M-26-15l9-14 10 14zm33 0 10-14 10 14z"/><path fill="#4e332e" d="M-6 16V6q6-9 12 0v10zm-12-25h3v6h-3zm33 0h3v6h-3z"/>']
 ];
 const trees=Array.from({length:80},(_,i)=>{
  const x=5+(i*73)%290,y=9+(i*i*13+i*29)%382;
  if(sites.some(([,a,b])=>Math.abs(x-3*a)<33&&Math.abs(y-4*b)<37)||Math.abs(x-158)<26)return '';
  return '<path transform="translate('+x+' '+y+')" fill="'+['#758047','#51693e','#8b863e'][i%3]+'" stroke="#565533" d="M0 4v5M-5 4 0-9 5 4z"/>';
 }).join('');
 const road='M84 399Q110 354 90 324T66 192Q122 140 78 68M65 192Q140 203 225 92M90 324Q130 248 228 264';
 const map='<svg viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="valePaper"><stop stop-color="#e1d398"/><stop offset="1" stop-color="#bc9b58"/></radialGradient></defs>'+
  '<rect width="300" height="400" fill="url(#valePaper)"/><path fill="#8e9b5e" d="M0 47Q86 28 106 63T85 184Q38 228 44 263L0 298ZM300 241Q161 308 204 354L300 388Z"/>'+
  '<path fill="#8b775b" stroke="#5b4734" d="M0 61 37 15 63 43 100 11 146 63 186 13 215 36 258 3 300 59V0H0Z"/><path fill="#ebe1bb" d="M19 36l18-21 16 18-15-6-4 7-5-5zM75 33l25-22 24 27-15-6-5 5-5-13zM232 24l26-21 20 26-18-10-6 7-7-9z"/>'+trees+
  '<g fill="none"><path d="M136-5C207 119 73 140 192 237S127 335 172 411" stroke="#4d8581" stroke-width="16"/><path d="M136-5C207 119 73 140 192 237S127 335 172 411" stroke="#95c4b2" stroke-width="3"/>'+
  '<path stroke="#835737" stroke-width="8" d="'+road+'"/><path stroke="#f4db9c" stroke-width="5" d="'+road+'"/><path stroke="#7f5132" stroke-width="14" d="M122 170l26-14M170 267l34-5"/><path stroke="#d9ab68" stroke-width="10" stroke-dasharray="3 1" d="M122 170l26-14M170 267l34-5"/></g></svg>';
 panel('Briarwood','map','<div class="valeMap281">'+map+sites.map(([label,x,y,art],i)=>{
  const won=state.vale280?.ends?.[i]>=0;
  return '<button type="button" style="left:'+x+'%;top:'+y+'%" data-do="vale:brief:'+i+'" aria-label="'+valeStories280[i].title+(won?' · Replay':'')+'"><svg aria-hidden="true" viewBox="-30 -31 60 53" stroke="#432921" stroke-width="2" stroke-linejoin="round" fill="#462a25">'+art+'</svg><span>'+(won?'✓ ':'')+label+'</span></button>';
 }).join('')+'</div>',false);
}
function valeBrief280(id){
 const a=valeStories280[id],won=state.vale280?.ends?.[id]>=0;
 if(!a)return;
 const options=won?'<small>Replay · Your first ending and rewards stay saved.</small>':
  a.ends.map(e=>'<div class="valePay280">'+e.label+prices(e.pay)+'</div>').join('');
 panel(a.title,a.pic,(id===0?'<small>Briarwood · Village inn</small>':'')+'<p>'+a.blurb+'</p><h3>'+a.goal+'</h3>'+options+cta('vale:start:'+id,'Set out'+(won?'':' · +'+rewards280[id]+' XP')),false);
}
function nextVale280(j){
 const v=j.vale280,id=v.id,p=v.phase,at=i=>valePoint280(sites280[id][i]);
 const nearest=items=>items.sort((a,b)=>dist(j,a)-dist(j,b))[0];
 if(v.ready||v.failed)return null;
 if(id===0)return at(p);
 if(id===1)return p?at(2):nearest([at(0),{...at(1),x:v.foes[0].x,z:v.foes[0].z,verb:v.alarm<40?'Ambush':'Focus'}]);
 if(id===2)return !p?at(0):v.progress===1?at(1):{...nearest(v.carts.filter(c=>c.hp>0)),name:'Wagon',verb:'Mend'};
 if(id===3||id===4){
  if(v.bits!==3)return nearest([0,1].filter(i=>!(v.bits&1<<i)).map(at));
  if(id===3&&p===2||id===4&&!p)return at(2);
 }
 return null;
}
function valeTask280(j){
 const v=j.vale280,p=v.phase,id=v.id;
 if(v.ready)return 'Mission complete';
 if(v.failed)return 'Defeat';
 if(id===0)return ['Ask at the village inn','Find Nell’s prints','Follow the red wool','Reach Nell’s shelter','Lead Nell home'][p];
 if(id===1)return p?'Escape to the ferry':'Steal orders or kill the captain';
 if(id===2)return !p?'Start the caravan':v.progress===1?'Unload at the outpost':'Guard the wagons · '+Math.round(v.progress*100)+'%';
 if(id===3)return v.bits!==3?'Trace the spills · '+p+'/2':p===2?'Parley or attack':'Defeat the alchemist';
 return !p?(v.bits===3?'Sound the horn':'Barricade the passes · '+(v.bits?1:0)+'/2'):'Hold the gate · Wave '+v.wave+'/3';
}
function valeStrikeTarget280(j){
 const v=j.vale280;
 return v.foes.filter(n=>n.hp>0&&!(n.kind==='mage'&&v.phase<2)).filter(n=>dist(j,n)<2.5).sort((a,b)=>dist(a,j)-dist(b,j))[0];
}
function endVale280(j,success){
 const v=j.vale280;
 if(v.ready||v.failed)return;
 v.ready=success;v.failed=!success;j.hp=Math.max(1,j.hp);j.walk=false;
 goal=null;cancelControls();save();screen();
 if(success)fanfare();else soundCue('hurt');
 valeResult280(j);
}
function valeResult280(j){
 const v=j.vale280,a=valeStories280[v.id],won=state.vale280?.ends?.[v.id]>=0;
 if(v.failed)return panel('Defeat','shield','<p>'+(v.id===4&&!v.gate?'The gate fell.':v.id===2&&!v.carts.some(c=>c.hp)?'Both wagons were lost.':'You fell in battle.')+'</p>'+cta('vale:retry','Try again')+cta('vale:home','Return home',''),false);
 const outcomes=a.ends.map((e,i)=>v.choice>=0&&v.choice!==i?'':btn('vale:win:'+i,'<b>'+e.label+'</b><small>'+e.result+'</small>'+(won?'':prices(e.pay)),'valeEnding280')).join('');
 panel('Victory','crown','<h3>'+a.title+'</h3>'+(won?'<small>Replay · Original ending kept</small>':'<p>+'+rewards280[v.id]+' XP · '+(v.choice<0?'Choose the outcome':'Return with the news')+'</p>')+outcomes,false);
}
function payVale280(s,j,i){
 if(j!==s.journey||!j?.vale280?.ready||!validValeQuest280(s)||![0,1].includes(i))return false;
 const v=j.vale280;
 if(v.choice>=0&&i!==v.choice)return false;
 s.vale280??={ends:[-1,-1,-1,-1,-1]};
 if(s.vale280.ends[v.id]<0){
  s.vale280.ends[v.id]=i;
  give(s,valeStories280[v.id].ends[i].pay);
  s.xp+=rewards280[v.id];
 }
 s.journey=null;return true;
}
function valePause280(){
 const j=state.journey,v=j.vale280,a=valeStories280[v.id];
 if(v.ready||v.failed)return valeResult280(j);
 panel(a.title,a.pic,'<h3>'+valeTask280(j)+'</h3><small>'+a.blurb+'</small>'+cta('close','Continue')+cta('vale:retreat','Abandon trip',''),false);
}
function valeAction280(a){
 const [,op,x]=a.split(':'),s=state,j=s.journey,id=+x;
 if(!j){
  if(op==='open')return valeList280();
  if(op==='brief')return valeBrief280(id);
  if(op==='start'&&createVale280(s,id))return startRoad();
  return;
 }
 const v=j.vale280;
 if(!v||j.road)return;
 if(op==='pause')return valePause280();
 if(op==='win'&&payVale280(s,j,id)||op==='home'&&v.failed||op==='retreat'&&!v.ready){
  s.journey=null;cancelControls();recenter();refresh();return;
 }
 if(op==='retry'&&v.failed){s.journey=null;createVale280(s,v.id);return refresh()}
 if(!modal.hidden||v.ready||v.failed)return;
 if(op==='roll'&&!j.evade){
  j.evade=2;j.immune=.48;
  const d=stick||{x:Math.sin(j.face),z:Math.cos(j.face)};
  for(let k=0;k<8;k++)valeStep280(j,d,.24);
  goal=null;soundCue('gear');
 }
 if(op==='hit')strikeVale280(j);
 if(op==='use'){
  const target=nextVale280(j);
  if(target&&dist(j,target)<=2.45)useVale280(j,target);
 }
}
function sendWave280(j){
 const v=j.vale280;
 v.wave++;v.clock=0;
 const count=v.id===2?2:v.wave+1;
 v.foes=v.foes.filter(n=>n.hp>0);
 for(let k=0;k<count;k++){
  const sign=(k+v.wave)%2?-1:1;
  v.foes.push(valeEnemy280(sign*(v.id===2?5:3+k%2),v.id===2?v.carts[0].z-3-k:-8-k,'raider',22+v.wave*4));
 }
}
function useVale280(j,target){
 const v=j.vale280;
 goal=null;
 switch(v.id){
 case 0:
  if(v.phase===4){
   if(dist(v.nell,j)>2.8){toast('Wait for Nell');return}
   return endVale280(j,true);
  }
  toast(['Innkeeper · She ran east.','Fresh prints lead upriver.','Red wool by the northern shelter.','Nell · Take me home.'][v.phase++]);break;
 case 1:
  if(v.phase){v.phase=2;return endVale280(j,true)}
  if(target.name==='Captain')return strikeVale280(j,true);
  v.choice=1;v.phase=1;v.alarm=100;toast('Orders seized · Run for the ferry');break;
 case 2:
  if(!v.phase){v.phase=1;sendWave280(j)}
  else if(v.progress===1){v.phase=2;return endVale280(j,true)}
  else if(!j.cool&&v.carts.some(c=>c.hp>0&&c.hp<70&&dist(c,j)<2.45)){
   const cart=v.carts.filter(c=>c.hp>0&&c.hp<70&&dist(c,j)<2.45).sort((a,b)=>a.hp-b.hp)[0];
   cart.hp=Math.min(70,cart.hp+14);j.cool=1.6;pop(j,'+14');
  }
  break;
 case 3:
  if(v.bits!==3){v.bits|=target.name==='Flask'?2:1;v.phase++;toast(v.phase===1?'A second spill upstream':'Both samples point to the hut')}
  else if(v.phase===2){v.phase=3;v.choice=0;return endVale280(j,true)}
  break;
 case 4:
  if(v.bits!==3){v.bits|=target.name==='West pass'?1:2;toast('Barricade raised')}
  else if(!v.phase){v.phase=1;sendWave280(j)}
 }
 soundCue('gear');save();paintValeHUD280(j);
}
function strikeVale280(j,captain=false){
 const v=j.vale280;
 if(j.cool)return;
 const n=captain?v.foes.find(n=>n.kind==='captain'):valeStrikeTarget280(j);
 if(!n||!n.hp||dist(j,n)>2.5)return;
 j.face=Math.atan2(n.x-j.x,n.z-j.z);j.swing=.26;j.cool=.43;
 const damage=Math.min(34,14+Math.floor(power(state)*.36))+(n.kind==='captain'&&v.alarm<40?32:0);
 n.hp=Math.max(0,n.hp-damage);n.alert=6;pop(n,'-'+damage);tone(115,.11,'triangle');
 if(n.kind==='mage')v.phase=3;
 if(n.kind==='sentry'||n.kind==='captain')v.alarm=100;
 if(!n.hp){
  if(n.kind==='captain'&&!v.phase){v.phase=1;v.choice=0;toast('Captain down · Escape')}
  if(n.kind==='mage'){v.choice=1;return endVale280(j,true)}
 }
 paintValeHUD280(j);
}

// Actors share a walkable field. The water slows walkers, and they can wade through at any point.
function valeStep280(n,d,step){
 const len=Math.hypot(d.x,d.z);
 if(!len)return;
 const stride=Math.min(step,len);
 n.x=clamp(n.x+stride*d.x/len,-13,13);n.z=clamp(n.z+stride*d.z/len,-13,13);
 n.face=Math.atan2(d.x,d.z);n.walk=true;
}
function goVale280(n,p,speed){
 valeStep280(n,{x:p.x-n.x,z:p.z-n.z},speed);
}
const stream280=z=>Math.sin(z*.36)*2.15;
function moveFoe280(j,n,index,dt){
 const v=j.vale280;
 if(!n.hp)return;
 n.cool=Math.max(0,n.cool-dt);n.alert=Math.max(0,n.alert-dt);
 const patrol=v.id===1,mage=n.kind==='mage',beast=n.kind==='wolf',siege=v.id===4;
 if(mage&&v.phase<3)return;
 let target=j;
 if(patrol){
  const visible=dist(j,n)<5.1&&Math.cos(n.angle-Math.atan2(j.x-n.x,j.z-n.z))>.62;
  if(visible||dist(j,n)<1.7)v.alarm=Math.min(100,v.alarm+dt*83);
  if(v.alarm>=100)n.alert=5;
  if(!n.alert){
   const a=v.time*.7+index*1.83;
   if(index===0)n.angle=v.time*.7;
   else{
    const pos=[null,[-3,0],[4,-3],[-6,-9]][index];
    goVale280(n,{x:pos[0]+Math.cos(a)*2.1,z:pos[1]+Math.sin(a)*1.8},dt*2);
    n.angle=n.face;
   }
   return;
  }
 }else if(beast&&!n.alert&&dist(j,n)>4.4)return;
 if(n.kind==='raider'&&dist(n,j)>2.8&&!n.alert){
  target=siege?valePoint280(sites280[4][2]):v.carts.filter(c=>c.hp).sort((a,b)=>dist(a,n)-dist(b,n))[0];
  if(!target)return;
 }
 const radius=mage?4.1:1.65;
 if(n.wind>0){
  n.wind=Math.max(0,n.wind-dt);
  if(!n.wind){
   if(dist(n,target)<radius+.32){
    if(target===j){
     if(!j.immune){
      const damage=Math.max(5,(mage?20:beast?10:14)-Math.min(8,state.coat));
      j.hp=Math.max(0,j.hp-damage);j.hit=.18;pop(j,'-'+damage);tone(66,.16,'triangle');
     }
    }else if(siege)v.gate=Math.max(0,v.gate-10);
    else target.hp=Math.max(0,target.hp-12);
   }
   n.cool=.97;
  }
 }else if(dist(n,target)>radius-.32){
  const speed=siege&&Math.abs(n.z-1)<1.2?.55:patrol?2.6:beast?3.6:2.15;
  goVale280(n,target,dt*speed);n.angle=n.face;
 }else if(!n.cool)n.wind=mage?.9:.62;
}
function tickVale280(s,j,dt){
 const v=j.vale280;
 if(v.failed||v.ready)return;
 v.time+=dt;
 for(const k of ['cool','swing','immune','evade','hit'])j[k]=Math.max(0,(j[k]||0)-dt);
 const key=k=>Number(keys.has(k)),d=stick||direction(key('d')-key('a')+key('arrowright')-key('arrowleft'),key('s')-key('w')+key('arrowdown')-key('arrowup'));
 const speed=v.id===3&&Math.abs(j.x-stream280(j.z))<1.12?2.65:5.3;
 j.walk=false;
 if(d){goal=null;valeStep280(j,d,speed*dt)}
 else if(goal){
  const t=goal.valeActor||goal;
  if(t.hp===0||dist(j,t)<(goal.valeActor?1.42:.08))goal=null;
  else goVale280(j,t,dt*speed);
 }
 if(v.id===0&&v.phase===4&&dist(j,v.nell)>1.05)goVale280(v.nell,j,dt*5);
 if(v.id===2&&v.phase===1){
  v.progress=Math.min(1,v.progress+dt/24);
  v.carts.forEach((c,i)=>{
   if(!c.hp)return;
   c.z=8+i*1.6-19*v.progress;c.x=(i?.9:-.9)+2*Math.sin((c.z-8)*.27);
  });
  if(v.wave<3&&v.progress>=v.wave*.34)sendWave280(j);
 }
 if(v.id===4&&v.phase>0){
  v.clock+=dt;
  if(v.clock>12){
   if(v.wave===3){v.phase=3;return endVale280(j,true)}
   sendWave280(j);
  }
 }
 for(let i=0;i<v.foes.length;i++)moveFoe280(j,v.foes[i],i,dt);
 if(v.id===1&&v.alarm<100)v.alarm=Math.max(0,v.alarm-dt*9);
 if(!j.hp||!v.gate||!v.carts.some(c=>c.hp))return endVale280(j,false);
 if(keys.has(' ')&&!j.cool)strikeVale280(j);
 focus.x=j.x;focus.z=j.z;updateCam();paintValeHUD280(j);
 if(performance.now()-lastSave>2700)save();
}
function tapVale280(j,x,y,p){
 if(!p||j.vale280.ready||j.vale280.failed)return;
 const v=j.vale280,t=nextVale280(j);
 const choices=[...(t?[t]:[]),...v.foes.filter(n=>n.hp)];
 if(v.id===1&&!v.phase)choices.push(valePoint280(sites280[1][0]),valePoint280(sites280[1][1]));
 if([3,4].includes(v.id)&&v.bits!==3)for(let i=0;i<2;i++)if(!(v.bits&1<<i))choices.push(valePoint280(sites280[v.id][i]));
 const measure=n=>{const a=screenAt(n.x,.67,n.z);return Math.hypot(a[0]-x,a[1]-y)};
 const near=choices.sort((a,b)=>measure(a)-measure(b))[0];
 goal=near&&measure(near)<32?{valeActor:near}:{x:clamp(p.x,-13,13),z:clamp(p.z,-13,13)};
}
