'use strict';
// The Ash Registry. Decisions change subsequent contracts, control and the final charter.
const acts190=['A stolen census','The salt blockade','The registry below','The vacant throne','The last writ'];
const writs190=[
 // title, incident, cooperative response, military response, corresponding field rules
 ['The missing names','A burned ledger lists living families as dead.','Hide the census keeper','Find the stolen stamps',0,2],
 ['The winter boats','Children cross the ice under false names.','Guide the last boat','Hold the ice steps',3,1],
 ['The molten seal','A casting house is copying the royal mark.','Trace each mould','Break the false seal',2,6],
 ['The bell of exile','The bell tolls before the deportation order arrives.','Carry a stay of exile','Seize the bailiff',5,7],
 ['Tithe of salt','Pale wagons trade grain for prison papers.','Open the free stalls','Trap the collectors',1,4],
 ['The dry spring','A chain of wells now belongs to one judge.','Read the watermark','Break the sluice lock',2,6],
 ['The mutiny','A pilot cuts a grain ship loose at midnight.','Keep her lantern lit','Intercept the launch',3,5],
 ['The sinking road','Troops block the tunnels used by the bakers.','Lift the blockade','Send relief wagons',7,0],
 ['The glass witness','A prism holds the true register in its facets.','Arrange the prisms','Guard the glass',6,1],
 ['The lost mason','The registry maker was walled in with his plans.','Pass his testimony','Recover his maps',5,2],
 ['The spared scout','A deserter can identify the masked judge.','Escort the scout','Scatter the ambush',3,4],
 ['The court of bones','The judge has hidden the original writ in a grave.','Bring out the folios','Unseat the keeper',0,7],
 ['The silent standard','An empty suit of armor sits on the throne.','Hold a public hearing','Take the sentries',1,4],
 ['A cavalry of reeds','False riders lure villagers off the safe road.','Mark the escape route','Catch the riders',0,5],
 ['The drowned charter','Flood water reveals a second royal signature.','Keep the ink dry','Match both seals',3,6],
 ['No king above','The judge claims a mandate from the mountain court.','Prove the court empty','End the regency',2,7],
 ['A thorn in the book','Every name that returns grows a root in the archive.','Cut the binding spell','Stop the torch bearers',6,4],
 ['Stand or scatter','An unpaid regiment has surrounded the scribes.','Pay the runners','Protect the press',5,1],
 ['The giants remember','The old oath survives in a song carved in oak.','Save the last singers','Follow the oak tablets',0,2],
 ['No name for a crown','The judge strikes out the name of the kingdom.','Carry the true ledger','Break his court',3,7]
];
const tasks190=[
 ['Relay','Light three waystones','fire'],['Vigil','Hold a stone for 4s unhurt','shield'],
 ['Survey','Chart 30% and reach the stone','map'],['Dry pages','Two stones · A hit resets the crossing','quest'],
 ['Break ranks','Defeat two foes and reach the stone','sword'],['Runners','Two stones · Beat the courier clock','food'],
 ['Cipher','Reach the stone · Tap map to mend seal','gem'],['Judgment','Defeat the local warden','crown']
];
const claims190=[
 ['Unclaimed','map',''],['Commons','wood','+1.5 sight'],['Wardens','shield','-2 terrain damage'],
 ['Ash Court','fire','One extra patrol · Clear to free']
];
const ink190=['#ad9178','#60ddae','#95bcff','#fa9379'];
function chronicleOpen190(s){return !!(s.chronicle190||s.chapter>=2||s.outlands?.some(v=>v>0))}
function dispatch190(s){
 if(!chronicleOpen190(s))return;
 const v=s.chronicle190,n=v?.record.length||0;
 if(n===20)return;
 const [title,story,left,right,peace,war]=writs190[n];
 const prior=v?.record.at(-1);
 const act=Math.floor(n/4),offset=act*4;
 // Whoever received the previous seal can change the next line of march.
 const choices=[0,1].map(side=>{
  const i=offset+(n%4+(side?(prior===1?3:1):0))%4;
  const job=side?war:peace;
  return {i,side,job,label:side?right:left,risk:act+1};
 });
 return {title,story,n,act,choices};
}
function arm190(s,n,i){
 if(s.journey||s.front16)return false;
 const d=dispatch190(s);
 if(!d||d.n!==n||!d.choices.some(c=>c.i===i))return false;
 const v=s.chronicle190??={record:[],plan:-1,lands:Array(20).fill(0)};
 v.plan=v.plan===i?-1:i;
 return true;
}
function ending190(s){
 const record=s.chronicle190?.record;
 if(record?.length!==20)return '';
 const count=record.filter(Boolean).length;
 if(count<8)return 'The Free Roll · Families choose their own names';
 if(count>12)return 'The Iron Archive · The guard keeps the seal';
 return record.at(-1)?'The Shared Seal · A captain answers to each council':'The Open Court · Every family holds a key';
}
function chronicleGuide190(s){
 const d=dispatch190(s);if(!d)return null;
 const plan=s.chronicle190?.plan??-1;
 const chosen=d.choices.find(c=>c.i===plan);
 return {key:'chronicle190',pic:'crown',title:d.title,progress:(d.n+1)+'/20',where:chosen?chosen.label:acts190[d.act],minRisk:d.act+1,
  areas:(chosen?[chosen]:d.choices).map(c=>'land:'+c.i)};
}
function chronicleNote190(s){
 const d=dispatch190(s);
 if(!d)return ending190(s)?'<div class="note190">'+icon('crown')+ending190(s)+'</div>':'';
 const plan=s.chronicle190?.plan??-1;
 return '<details class="note190"><summary>'+icon('crown')+d.title+' · '+(d.n+1)+'/20</summary><p>'+d.story+'</p>'+
 d.choices.map(c=>'<p>'+icon(claims190[c.side+1][1])+regions23[c.i].name+' · '+c.label+(c.i===plan?' ✓':'')+'</p>').join('')+'</details>';
}
function chronicleOffer190(s,i,tier,open=false){
 const v=s.chronicle190,d=dispatch190(s),c=d?.choices.find(o=>o.i===i),owner=v?.lands[i]||0;
 const [realm,mark,effect]=claims190[owner];
 const flag=owner?'<div class="flag190" style="--ink:'+ink190[owner]+'">'+glyph(mark)+realm+' · '+effect+'</div>':'';
 if(!c)return flag;
 const on=v?.plan===i,other=d.choices[1-c.side],low=tier<c.risk;
 const chosen=claims190[c.side+1],skipped=regions23[other.i].name;
 const previous=v?.record.at(-1),reason=d.n===0?'':previous?'Wardens moved the line west':'Commons opened an eastern trail';
 return '<details class="offer190"'+(open?' open':'')+' style="--ink:'+ink190[c.side+1]+'"><summary>'+glyph('crown')+(d.n+1)+'/20 · '+d.title+(on?low?' · Risk '+c.risk+'+':' ✓':'')+'</summary>'+
 '<section><small>'+acts190[d.act]+(reason?' · '+reason:'')+'</small><p>'+d.story+'</p>'+
 '<div class="seals190">'+d.choices.map(o=>'<span class="'+(i===o.i?'here190':'')+'">'+glyph(claims190[o.side+1][1])+'<strong>'+regions23[o.i].name+'</strong>'+o.label+'</span>').join('')+'</div>'+
 '<b>'+glyph(tasks190[c.job][2])+tasks190[c.job][1]+'</b><small>Return alive · +'+(45+c.risk*15)+' XP · '+glyph(c.side?'steel':'gem')+'+'+c.risk+'</small>'+
 '<small>Win · '+chosen[0]+' gain '+regions23[i].name+' · Court takes '+skipped+'</small>'+
 btn('chronicle190:arm-'+d.n+'-'+i,(on?'✓ Armed · Remove':v?.plan>=0?'Switch to ':'Back ')+(on?'':chosen[0]),'pledge190')+
 (low?'<b class="risk190">Needs risk '+c.risk+'+ on surface</b>':'')+'</section></details>'+flag;
}
function stampChronicle190(s,places){
 const v=s.chronicle190;if(!v)return;
 for(const [n,[key]] of places.entries()){
  if(!key.startsWith('land:'))continue;
  const i=+key.slice(5),k=v.lands[i],pin=modal.querySelector('.cvPin[data-index="'+n+'"]');
  if(!pin)continue;
  pin.classList.toggle('pledged190',v.plan===i);
  if(!k)continue;
  pin.dataset.owner190=k;pin.style.setProperty('--ink',ink190[k]);
  pin.querySelector('.cvRibbon')?.insertAdjacentHTML('beforeend','<span class="owner190" aria-hidden="true">'+['','✿','✦','×'][k]+'</span>');
  pin.setAttribute('aria-label',pin.getAttribute('aria-label')+', '+claims190[k][0]);
 }
}

function validChronicle190(s){
 const v=s.chronicle190,j=s.journey,q=j?.march190;
 const bounded=(x,hi)=>Number.isInteger(x)&&x>=0&&x<=hi;
 if(j?.common190!==undefined&&(j.common190!==true||j.under43||v?.lands?.[j.expanse]!==1))return false;
 if(v===undefined)return q===undefined;
 if(!v||!Array.isArray(v.record)||v.record.length>20||v.record.some(k=>!bounded(k,1))||
    !Array.isArray(v.lands)||v.lands.length!==20||v.lands.some(k=>!bounded(k,3)))return false;
 const d=dispatch190(s),choice=d?.choices.find(c=>c.i===v.plan);
 if(!choice&&v.plan!==-1)return false;
 if(q===undefined)return true;
 return !!q&&!!choice&&j.expanse===v.plan&&j.wild==='expanse'&&!j.under43&&j.tier>=choice.risk&&
  q.n===d.n&&q.job===choice.job&&bounded(q.step,2)&&q.step<wayCount190(q.job)&&typeof q.done==='boolean'&&
  Array.isArray(q.sites)&&q.sites.length===3&&new Set(q.sites).size===3&&q.sites.every(k=>bounded(k,840)&&!!j.grid?.[k])&&
  Number.isFinite(q.hp)&&q.hp>=0&&Number.isFinite(q.hold)&&q.hold>=0&&q.hold<=4&&
  Number.isFinite(q.left)&&q.left>=0&&q.left<=60&&bounded(q.slip,3);
}
function wayCount190(job){return job===0?3:job===3||job===5?2:1}
function installMarch190(s,j){
 if(!(s.chronicle190?.plan>=0)||s.chronicle190.plan!==j.expanse||j.under43)return;
 const d=dispatch190(s),chosen=d?.choices.find(c=>c.i===j.expanse);
 if(!chosen||j.tier<chosen.risk)return;
 const busy=new Set([...j.hazards,...j.nodes.map(n=>fieldCell(n.x,n.z)),...(j.relief189?.sites||[]),...(j.season5?.sites||[]),...(j.front43?.sites||[])]);
 if(typeof digSite190==='function')busy.add(digSite190(j));
 const f=fieldFlood(j.grid,fieldCell(j.x,j.z));
 const free=f.list.filter(k=>j.grid[k]===1&&!busy.has(k)&&f.dist[k]>=4);
 if(free.length<3)return;
 const sites=[.18,.48,.77].map(x=>free[Math.floor(free.length*x)]);
 j.march190={n:d.n,job:chosen.job,sites,step:0,done:false,hp:j.hp,hold:0,left:60,slip:0};
}
function nearMarch190(j){
 const q=j.march190;
 if(!q||q.done||j.deep6?.below||j.road)return false;
 const point=fieldPoint(q.sites[q.step]);
 return dist(j,point)<2.15&&bestiarySight(j,point);
}
function lock190(j){
 const q=j.march190;
 return ((j.seed%3)+q.n+q.slip)%3;
}
function setDial190(j,i){
 if(j.march190?.job!==6||!nearMarch190(j)||![0,1,2].includes(i))return false;
 const q=j.march190;
 if(i===lock190(j))q.done=true;
 else q.slip=(q.slip+1)%3;
 return q.done;
}
function tickMarch190(j,dt){
 const q=j.march190;
 if(!q||q.done||j.hp<=0||j.road||j.deep6?.below)return;
 const hit=j.hp<q.hp;
 q.hp=j.hp;
 if(q.job===7){q.done=!!j.cleared;return}
 if(q.job===3&&q.step&&hit||q.job===5&&q.step&&(q.left=Math.max(0,q.left-dt))<=0){
  q.step=0;q.left=60;
  if(typeof state!=='undefined'&&j===state.journey)toast(q.job===5?'Courier late · Back to the start':'Lost the pages · Return for a copy');
  return;
 }
 if(!nearMarch190(j)||hit&&q.job===1){q.hold=0;return}
 if(q.job===1&&(q.hold=Math.min(4,q.hold+dt))<4)return;
 if(q.job===2&&exploration(j)<30||q.job===4&&j.kills<2||q.job===6)return;
 if(q.step+1>=wayCount190(q.job))q.done=true;
 else q.step++;
 if(typeof state!=='undefined'&&j===state.journey){soundCue('gear');toast(q.done?'Seal earned · Return alive':'Waystone '+q.step+' · Next stone')}
}
const compass190=new WeakMap();
function marchHint190(j){
 const q=j.march190;
 if(q.done)return '✓ Seal · Return alive';
 if(q.job===7)return j.found<3?'Sites · '+j.found+'/3':'Defeat warden';
 if(q.job===2&&exploration(j)<30)return 'Survey · '+exploration(j)+'/30%';
 if(q.job===4&&j.kills<2)return 'Defeat · '+j.kills+'/2';
 if(nearMarch190(j)){
  if(q.job===6)return 'Cipher · Tap map';
  if(q.job===1)return 'Hold · '+Math.ceil(4-q.hold)+'s';
 }
 const end=q.sites[q.step],cell=fieldCell(j.x,j.z);
 if(compass190.get(q)?.key!==end*841+cell){
  const f=fieldFlood(j.grid,end);
  const next=adj23(cell).find(k=>f.dist[k]===f.dist[cell]-1);
  compass190.set(q,{key:end*841+cell,label:heading(fieldPoint(cell),fieldPoint(next??end))+' '+f.dist[cell]});
 }
 const prefix=q.job===5&&q.step?Math.ceil(q.left)+'s':q.job===3&&q.step?'No hits':'Seal';
 return prefix+' · '+compass190.get(q).label;
}
function marchCard190(j){
 const q=j.march190,[name,pic]=[writs190[q.n][0],tasks190[q.job][2]];
 let dial='';
 if(q.job===6&&nearMarch190(j)){
  const key=lock190(j),patterns=['🌙','✦','☀'];
  const order=[(key+1)%3,(key+2)%3,key,(key+1)%3,(key+2)%3];
  dial='<div class="dials190"><b>'+order.map(k=>patterns[k]).join('  ')+'  ?</b>'+
   patterns.map((x,i)=>btn('chronicle190:key-'+q.n+'-'+q.slip+'-'+i,x,'','Rune '+(i+1))).join('')+'</div>';
 }
 const goal=q.done||dial?'':tasks190[q.job][1]+(wayCount190(q.job)>1?' · '+q.step+'/'+wayCount190(q.job):'');
 return '<section class="march190"><strong>'+icon(pic)+name+'</strong><small>'+goal+'</small>'+dial+'<b>'+(dial?'Choose the missing rune':marchHint190(j))+'</b></section>';
}
function chronicleAction190(arg){
 if(modal.hidden||typeof arg!=='string'||!/^(?:arm-\d{1,2}-\d{1,2}|key-\d{1,2}-[0-2]-[0-2])$/.test(arg))return;
 const button=modal.querySelector('[data-do="chronicle190:'+arg+'"]');
 if(!button)return;
 const [op,n,k,i]=arg.split('-'),j=state.journey;
 if(op==='key'){
  const q=j?.march190;
  if(!button.closest('.dials190')||!q||q.n!==+n||q.slip!==+k||!nearMarch190(j))return;
  const matched=setDial190(j,+i);save();soundCue(matched?'gear':'tap');
  button.closest('.march190').outerHTML=marchCard190(j);
  return;
 }
 const el=button.closest('.offer190[open]');
 if(!el||j||atlas23.selection!=='land:'+k||atlas23.under43||!arm190(state,+n,+k))return;
 save();soundCue('gear');
 el.outerHTML=chronicleOffer190(state,+k,atlas23.tier,true).replace(/<div class="flag190".*?<\/div>$/,'');
 for(const pin of modal.querySelectorAll('.cvPin'))pin.classList.toggle('pledged190',state.chronicle190.plan===+pin.dataset.index);
}
function returnChronicle190(s,j,fell){
 const v=s.chronicle190,q=j?.march190;
 if(!v||!j||j.expanse==null||j.under43||j.road||j.deep6?.below||fell||j.hp<=0)return '';
 const i=j.expanse;
 if(!q){
  if(v.lands[i]!==3||!j.cleared)return '';
  v.lands[i]=0;
  return '<p>✓ '+regions23[i].name+' free · Court patrol withdrawn</p>';
 }
 const d=dispatch190(s),c=d?.choices.find(o=>o.i===i);
 if(j.wild!=='expanse'||!q.done||!c||v.plan!==i||d.n!==q.n||j.tier<c.risk||q.job!==c.job)return '';
 v.record.push(c.side);v.plan=-1;
 const lost=d.choices[1-c.side].i;
 v.lands[i]=1+c.side;v.lands[lost]=3;
 // The Court follows the abandoned road. It never removes another allied settlement.
 const adjacent=[lost-4,lost+4,...(lost%4?[lost-1]:[]),...(lost%4<3?[lost+1]:[])];
 const next=adjacent.find(k=>v.lands[k]===0);
 if(next!=null)v.lands[next]=3;
 const xp=45+c.risk*15;
 s.xp+=xp;if(c.side)s.steel+=c.risk;else s.domain.ink+=c.risk;
 const ending=ending190(s);
 const result=ending||d.title+' · '+claims190[c.side+1][0];
 recordDeed(s,result);
 return '<div class="report190"><strong>✓ '+result+'</strong><small>'+regions23[i].name+' · '+claims190[c.side+1][2]+'</small>'+
 '<small>Court took '+regions23[lost].name+(next!=null?' + '+regions23[next].name:'')+'</small>'+
 '<b>'+icon(c.side?'steel':'gem')+'+'+c.risk+' · +'+xp+' XP</b></div>';
}

function marchChart190(el,j,mini){
 const q=j.march190;
 if(!el||!q||q.done||q.job===7||j.deep6?.below||!trailCharts.get(j)?.map)return;
 const k=q.sites[q.step];
 if(!j.fog[k])return;
 const c=el.getContext('2d'),{pos}=trailCharts.get(j).map,[px,py]=pos(j),[x,y]=pos(fieldPoint(k));
 c.save();
 if(mini){c.translate(160,160);c.scale(2.55,2.55);c.translate(-px,-py)}
 chartLine(c,[[x-6,y-4],[x-4,y+4],[x+4,y+4],[x+6,y-4],[x+2,y-1],[x,y-6],[x-2,y-1],[x-6,y-4]],'#3b230f',2,'#ffe386');
 c.restore();
}
function marchScene190(s,j){
 const owner=s.chronicle190?.lands[j.expanse],q=j.march190;
 if(!q&&!owner)return;
 const floor=p=>j.land42?landRise42(j,p):0;
 const model=g=>{const o=bake(g,false);root3.add(o);return o};
 let camp,stone;
 if(owner){
  const o=new T.Group(),hue=[0,0x2ea67c,0x526bce,0xb74239][owner];
  post(o,0x75452e,0,1.22,0,.07,2.44);
  for(let k=0;k<3;k++)box3(o,hue,.36+.22*k,2.08-.13*k,0,.48,.55,.08);
  for(const x of [-.64,.64]){
   if(owner===1){box3(o,0xc98942,x,.22,0,.45,.44,.54);cone(o,0xcfe68f,x,.6,.03,.3,.36)}
   else if(owner===2){box3(o,0x727585,x,.44,0,.52,.88,.75);box3(o,0xc7cdd7,x,.86,0,.71,.15,.85)}
   else{post(o,0x714130,x,.39,0,.14,.78);cone(o,0x2a2231,x,.95,0,.19,.44)}
  }
  camp=model(o);const p={x:1.6,z:29.3};camp.position.set(p.x,floor(p),p.z);
 }
 if(q&&q.job!==7){
  const g=new T.Group();
  for(let k=0;k<8;k++){
   const a=k*Math.PI/4;
   box3(g,0xd7a549,.72*Math.sin(a),.06,.72*Math.cos(a),.39,.13,.19).rotation.y=a;
  }
  box3(g,0x647180,0,.56,0,.52,1.12,.52);
  box3(g,0xfce79a,0,1.18,0,.72,.18,.72);
  for(const x of [-.24,0,.24])cone(g,0xffbe42,x,1.42,0,.14,x===0?.65:.43);
  stone=model(g);
 }
 return t=>{
  if(camp)camp.visible=dist(j,camp.position)<sight(j)&&bestiarySight(j,camp.position);
  if(!stone)return;
  const p=fieldPoint(q.sites[q.step]);
  stone.visible=!q.done&&dist(j,p)<sight(j)&&bestiarySight(j,p);
  if(stone.visible){stone.position.set(p.x,floor(p),p.z);if(!s.motion6)stone.rotation.y=t*.65}
 };
}

// Scroll only the map sheet. Keep the footer and the location of the chosen pin stable.
if(typeof document!=='undefined')document.addEventListener('toggle',e=>{
 const el=e.target;
 if(!el.open||!el.matches?.('.offer190'))return;
 const sheet=el.closest('.atlasScroll91');
 if(!sheet)return;
 const area=sheet.getBoundingClientRect(),rect=el.getBoundingClientRect();
 if(rect.top<area.top||rect.bottom>area.bottom)sheet.scrollTop+=rect.top-area.top;
},true);
