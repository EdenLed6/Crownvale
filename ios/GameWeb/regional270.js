'use strict';
// Each brief has one finish condition. Optional traditional expeditions remain on the same commission.
const forms270=[
 ['Investigation','quest','Interview the witnesses. Name the thief.'],
 ['Tracking','wolf','Follow the paw prints to the den.'],
 ['Rescue','heart','Reach the prisoner, then bring them to the boat.'],
 ['Infiltration','helm','Slip past the sentry to the tower.'],
 ['Ambush','sword','Catch the captain from an adjacent grove.'],
 ['Survival','fire','Gather wood and food, then reach camp before night.'],
 ['Escort','house','Secure the next crossing for the grain cart.'],
 ['Siege','citadel','Break both towers. Cool the ram before the gate.'],
 ['Defense','shield','Intercept three raids before two houses fall.'],
 ['Diplomacy','crown','Earn both clans’ trust without exhausting your purse.'],
 ['Treasure','chest','Count roads from each landmark. Two digs.'],
 ['Expedition','map','Survey both beacons, then reach the summit.'],
 ['Sabotage','brassKey','Cut power to the gate. Switches flip nearby lights.'],
 ['Settlement','build','Place a mill, a well and a home beside both.'],
 ['Mystery','codex','Rebuild the order of events from the witnesses.']
];
const roads270=[[1,3],[0,2,4],[1,5],[0,4,6],[1,3,5,7],[2,4,8],[3,7],[4,6,8],[5,7]];
const stops270=['Quay','Hill','Tower','Ford','Square','Gate','Camp','Mill','Grove'];
const pins270=['map','stone','citadel','food','gold','shield','fire','wood','wolf'];
const card270=(r,k,i)=>r+':'+k+':'+i;
function style270(s,r,k,i){
 const seed=(r*7+i*4+({story:2,bond:0,contract:3,trial:8,city:13})[k])%15;
 const recent=s.routes270?.recent||[];
 for(let n=0;n<15;n++){
  const type=(seed+n)%15;
  if(!recent.includes(type))return type;
 }
 return seed;
}
function order270(s,r,k,i,choice=-1){
 if(!sagaAddress(r,k,i)||sagaLock(s,r,k,i)||sagaDone(s,r,k,i))return null;
 if(k==='story'&&i===7?![0,1].includes(choice):choice!==-1)return null;
 return {r,k,i,choice,type:style270(s,r,k,i),moves:[]};
}
const distance270=(a,b)=>Math.abs(a%3-b%3)+Math.abs(Math.floor(a/3)-Math.floor(b/3));
function field270(o){
 const seed=o.r*13+o.i*5+o.type,hard=Math.min(2,Math.floor(o.r/4));
 const q={pos:6,turn:0,marks:[],lost:false,win:false,banner:'',seed,hard,options:[],names:stops270.slice(),pics:pins270.slice()};
 const path=[0,1,2,5,8,7,6,3],at=n=>path[(n+seed)%8];
 const wagon=seed%2?[6,7,4,5,2]:[6,3,4,1,2];
 const clues=['Seal','Horse','Bell','Flood'];
 const order=clues.map((_,i)=>(i*(seed%2?3:1)+seed)%4);
 const culprit=[0,4,8][seed%3],answer=[1,3,4,5,6,7,8][seed%7];
 const sw=[1,3,4,5,7],lights=n=>sw.filter((_,i)=>n&(1<<i));
 const flip=(mask,id)=>sw.reduce((m,t,i)=>distance270(t,id)<=1?m^(1<<i):m,mask);
 let power=[1,3,5,7].slice(0,2+hard).reduce(flip,0);
 let heat=0,damage=0,faith=[0,0],coins=5-hard,guard=0;
 const set=(id,name,pic)=>{q.names[id]=name;q.pics[id]=pic};
 const mark=n=>{if(!q.marks.includes(n))q.marks.push(n)};
 const tagged=(ids,name,pic)=>ids.forEach(id=>set(id,name,pic));
 const select=(ids,task,hint='')=>{q.options=ids;q.task=task;q.hint=hint};
 const walk=(task,hint,wait=false)=>select([...roads270[q.pos],...(wait?[q.pos]:[])],task,hint);
 // Replay only a bounded action history. No score or inventory comes from the save payload.
 for(let turn=0;turn<=o.moves.length;turn++){
  if(q.win||q.lost)return turn===o.moves.length?q:null;
  q.names=stops270.slice();q.pics=pins270.slice();q.turn=turn;
  const n=o.moves[turn],has=turn<o.moves.length;
  const valid=()=>has&&q.options.includes(n);
  switch(o.type){
   case 0:{
    const suspects=[0,4,8],witnesses=[1,5];
    const traits=['Red cloak','Blue hood','Red hood'];
    suspects.forEach((p,i)=>set(p,traits[i],'helm'));
    tagged(witnesses,'Witness','quest');
    const words=traits[seed%3].split(' ');
    const notes=q.marks.map(id=>id===1?words[0]:'Wore a '+words[1]).join(' · ');
    select(turn<2?witnesses.filter(p=>!q.marks.includes(p)):suspects,turn<2?'Question witnesses':'Name the thief',notes);
    if(valid()){if(turn<2)mark(n);else if(n===culprit)q.win=true;else q.lost=true}
    break;
   }
   case 1:{
    const route=[at(0),at(1),4,at(5),at(6)],wanted=route[turn];
    const signs=['Oak','Ash','Pine'];
    const choices=[wanted,(wanted+2)%9,(wanted+4)%9].sort((a,b)=>a-b);
    choices.forEach((p,i)=>set(p,signs[i],'wolf'));
    select(choices,'Follow the tracks',signs[choices.indexOf(wanted)]+' · '+(turn+1)+'/5');
    if(valid()){q.pos=n;mark(n);q.lost=n!==wanted;q.win=!q.lost&&turn===4}
    break;
   }
   case 2:{
    const cell=seed%2?8:2;
    set(cell,'Prisoner','heart');set(0,'Boat','map');set(4,'Fire','fire');
    const rescued=q.marks.includes(cell);
    walk(rescued?'Lead them to the boat':'Reach the prisoner','Avoid fire · '+(9-hard-turn)+' moves');
    if(valid()){q.pos=n;mark(n);q.win=rescued&&n===0;q.lost=!q.win&&(n===4||turn+1>=9-hard)}
    break;
   }
   case 3:{
    const patrol=[1,4,7,4],idx=(turn+seed)%4;
    set(2,'Tower','citadel');set(patrol[idx],'Guard','helm');
    set(patrol[(idx+1)%4],'Next','sword');set(q.pos,'Wait','shield');
    walk('Slip into the tower','Avoid Guard and Next · '+(12-turn)+' moves',true);
    if(valid()){q.pos=n;q.win=n===2;q.lost=!q.win&&([patrol[idx],patrol[(idx+1)%4]].includes(n)||turn===11)}
    break;
   }
   case 4:{
    const captain=at(turn),bushes=[1,7,3,5];
    tagged(bushes,'Hide','wood');set(captain,'Captain','helm');set(at(turn+1),'Next','sword');
    const ready=bushes.includes(q.pos)&&roads270[q.pos].includes(captain);
    select(ready?[...bushes,captain]:bushes,ready?'Strike the captain':'Choose cover near his next stop','Captain moves clockwise · '+(9-turn)+' turns');
    if(valid()){q.win=n===captain&&ready;q.pos=n;q.lost=!q.win&&(turn===8||n===at(turn+1))}
    break;
   }
   case 5:{
    const a=seed%2?0:8,b=seed%2?5:1;
    set(a,'Timber','wood');set(b,'Bread','food');set(2,'Shelter','fire');
    walk('Stock the shelter',(q.marks.includes(a)?'Wood ✓':'Wood')+' · '+(q.marks.includes(b)?'Food ✓':'Food')+' · '+(9-hard-turn)+' steps');
    if(valid()){q.pos=n;mark(n);q.win=n===2&&[a,b].every(i=>q.marks.includes(i));q.lost=!q.win&&turn===8-hard}
    break;
   }
   case 6:{
    const next=wagon[turn+1],hazard=(seed+turn*2)%3;
    const names=['Broken bridge','Bandits','Starving crew'];
    set(0,'Repair','wood');set(4,'Defend','shield');set(8,'Feed','food');
    select([0,4,8],names[hazard]+' at '+stops270[next],'Cart '+turn+'/4 · '+(2-damage)+' wheels');
    if(valid()){q.pos=next;mark(wagon[turn]);if(n!==[0,4,8][hazard])damage++;q.lost=damage>=2;q.win=!q.lost&&turn===3}
    break;
   }
   case 7:{
    set(0,'West','citadel');set(2,'East','citadel');set(1,'Gate','shield');set(7,'Cool','food');
    select([0,1,2,7].filter(p=>!q.marks.includes(p)),q.marks.length<2?'Break both towers':'Breach the gate','Ram heat '+heat+'/2 · Cool before 3');
    if(valid()){
     if(n===7)heat=0;
     else if(++heat>2||n===1&&q.marks.length<2)q.lost=true;
     else if(n===1)q.win=true;else mark(n);
     if(!q.win&&turn>=8)q.lost=true;
    }
    break;
   }
   case 8:{
    const enemy=[1,3,5,7][(seed+turn*3)%4];
    const homes=roads270[enemy].filter(p=>p!==4);
    const target=homes[(seed+turn)%2];
    tagged([0,2,6,8],'Home','house');set(enemy,'Raider','wolf');
    select([0,2,6,8],'Block the raid on '+stops270[target],guard+'/3 blocked · '+(2-damage)+' houses left');
    for(const id of homes)set(id,stops270[id],'house');
    if(valid()){q.pos=n;if(n===target)guard++;else damage++;q.lost=damage>=2;q.win=guard===3}
    break;
   }
   case 9:{
    set(0,'Foresters','wood');set(2,'Miners','stone');set(4,'Pact','quest');set(7,'Truce','shield');
    select([0,2,4,7],'Win both clans · 3 each','Wood '+faith[0]+' · Stone '+faith[1]+' · '+coins+' coins');
    q.banner='Gifts cost 1 for +2 trust. Pact costs 2 for +1 each. A truce shares trust.';
    if(valid()){
     if(n===7){if(faith[0]!==faith[1]){const lead=faith[0]>faith[1]?0:1;faith[lead]--;faith[1-lead]++}}
     else if(n===4){coins-=2;faith=faith.map(v=>v+1)}
     else{coins--;faith[n/2]+=2}
     q.win=coins>=0&&Math.min(...faith)>=3;q.lost=!q.win&&(coins<0||turn>=6||!coins&&faith[0]+faith[1]<6);
    }
    break;
   }
   case 10:{
    set(0,'Oak','wood');set(2,'Keep','citadel');
    const spots=stops270.map((_,i)=>i).filter(i=>i!==0&&i!==2&&!q.marks.includes(i));
    select(spots,'Dig for the lost cache','Oak '+distance270(answer,0)+' roads · Keep '+distance270(answer,2)+' roads');
    if(valid()){mark(n);q.win=n===answer;q.lost=!q.win&&turn===1}
    break;
   }
   case 11:{
    const towers=seed%2?[0,8]:[3,5];
    tagged(towers,'Beacon','fire');set(2,'Summit','stone');
    walk('Survey both beacons',towers.filter(i=>q.marks.includes(i)).length+'/2 · End at summit · '+(10-hard-turn)+' steps');
    if(valid()){q.pos=n;mark(n);q.win=n===2&&towers.every(i=>q.marks.includes(i));q.lost=!q.win&&turn===9-hard}
    break;
   }
   case 12:{
    sw.forEach(id=>set(id,lights(power).includes(id)?'On':'Off',lights(power).includes(id)?'fire':'stone'));
    select(sw,'Extinguish the signal','Flip a post and its neighbours · '+(7-turn)+' moves');
    if(valid()){power=flip(power,n);q.win=!power;q.lost=!q.win&&turn===6}
    break;
   }
   case 13:{
    const forest=[0,2,6],river=[4,8];
    tagged(forest,'Forest','wood');tagged(river,'River','food');
    q.marks.forEach((v,i)=>set(v,i?'Well':'Mill',i?'food':'build'));
    select((turn===0?forest:turn===1?river:[0,1,2,3,4,5,6,7,8]).filter(i=>!q.marks.includes(i)),['Build a mill in the forest','Dig a well by the river','Place a home beside both'][turn],'One road to each service');
    if(valid()){if(turn<2)mark(n);else {q.win=q.marks.every(p=>distance270(p,n)===1);q.lost=!q.win}}
    break;
   }
   case 14:{
    const ids=[0,2,6,8],choices=ids.filter(i=>!q.marks.includes(i));
    ids.forEach((p,i)=>set(p,['Seal','Horse','Bell','Flood'][i],['quest','wolf','crown','food'][i]));
    const labels=order.map(i=>q.names[ids[i]]);
    select(choices,'Reconstruct the night',turn+'/4 events');
    q.banner=[1,0,2].map(i=>labels[i]+' before '+labels[i+1]).join(' · ');
    if(valid()){mark(n);if(turn===3){q.win=q.marks.every((v,i)=>v===ids[order[i]]);q.lost=!q.win}}
    break;
   }
  }
  if(has&&!q.options.includes(n))return null;
 }
 return q;
}

function validRegional270(s){
 const a=s.routes270;
 if(a===undefined)return true;
 if(!a||!Array.isArray(a.recent)||a.recent.length>5||new Set(a.recent).size!==a.recent.length||
    a.recent.some(n=>!Number.isInteger(n)||!forms270[n]))return false;
 const o=a.active;
 if(o===null)return true;
 if(!o||typeof o.k!=='string'||!sagaAddress(o.r,o.k,o.i)||o.type!==style270(s,o.r,o.k,o.i)||
   !Array.isArray(o.moves)||o.moves.length>12||o.moves.some(n=>!Number.isInteger(n)))return false;
 if(o.k==='story'&&o.i===7?![0,1].includes(o.choice):o.choice!==-1)return false;
 const q=field270(o);
 return !!q&&!q.win;
}
function same270(o,r,k,i){
 return !!o&&o.r===r&&o.k===k&&o.i===i;
}
function clearOrder270(s,r,k,i){
 if(same270(s.routes270?.active,r,k,i))s.routes270.active=null;
}
function routeButton270(s,r,k,i,choice=-1){
 const o=order270(s,r,k,i,choice);
 if(!o)return '';
 const [title,pic,goal]=forms270[o.type],active=s.routes270?.active;
 const resume=same270(active,r,k,i)&&active.choice===choice;
 return btn('regional270:start:'+card270(r,k,i)+':'+choice,icon(pic)+'<span><strong>'+(resume?'Resume · ':'')+title+'</strong><small>'+goal+'</small></span><b>+60 XP</b>','route270');
}
function resume270(s){
 const o=s.routes270?.active;
 return o?routeButton270(s,o.r,o.k,o.i,o.choice):'';
}
function regionalLead270(s,r){
 const o=s.routes270?.active,m=sagaRecommend(s,r,false);
 const next=m&&!same270(o,r,m.kind,m.index)?routeButton270(s,r,m.kind,m.index):'';
 const context=next?'<small>'+(m.kind==='story'?'Episode '+(m.index+1):'Earn 1 seal')+' · '+m.title+'</small>':'';
 return (o?.r===r?resume270(s):'')+context+next;
}
function localContract270(s,key){
 if(s.chapter<2||!(/^(zone:[0-3]|land:\d+)$/.test(key)))return '';
 const r=sagaRegion(s),zone=key.startsWith('zone:'),id=+key.split(':')[1];
 const i=sagaList(s,r,'contract').find(i=>zone?i%4===id:fieldOrder(r,i).land===id);
 if(i===undefined)return '';
 return '<details class="local270"><summary>'+routeInfo(key).name+' · '+forms270[style270(s,r,'contract',i)][0]+'</summary>'+routeButton270(s,r,'contract',i)+prices(sagaPay(s,sagaJob(s,r,'contract',i)))+'</details>';
}
function routeBackground270(o,q,points){
 const palette=[['#425f48','#223e36','#91af70'],['#85643f','#553d30','#d59043'],['#526e7d','#233b52','#cadaee'],['#744948','#3f2936','#cd7556']][o.r%4];
 const ink=palette[1];
 let trees='',paths='';
 for(let i=0;i<30;i++){
  const x=(i*71+q.seed*13)%302,y=(i*i*13+q.seed*53)%258;
  const h=8+i%9;
  trees+='<path transform="translate('+x+' '+y+')" d="M-6 4L0 -'+h+'L6 4H1V7H-1V4Z" fill="'+ink+'"/><path transform="translate('+x+' '+y+')" d="M0 -'+h+'L6 4H0Z" fill="'+palette[2]+'" opacity=".4"/>';
 }
 roads270.forEach((adj,v)=>adj.forEach(w=>{
  if(w<=v)return;
  const d='M'+points[v]+' L'+points[w],lit=(v===q.pos||w===q.pos)&&[2,3,5,11].includes(o.type);
  paths+='<path d="'+d+'" stroke="'+ink+'" stroke-width="6"/><path d="'+d+'" stroke="'+(lit?'#ffde87':'#d5b88d')+'" stroke-width="'+(lit?4:2)+'" stroke-dasharray="5 3"/>';
 }));
 return '<svg viewBox="0 0 300 264" aria-hidden="true"><rect width="300" height="264" fill="'+palette[0]+'"/><path d="M-5 111Q72 65 115 135T177 276H0Z" fill="'+ink+'" opacity=".38"/><path d="M-10 82Q100 57 103 123T202 181Q279 159 312 222" fill="none" stroke="#96cbbe" stroke-width="10" opacity=".65"/>'+trees+([0,1,6,9,14].includes(o.type)?'':paths)+'</svg>';
}
function routePanel270(o){
 const q=field270(o),[title,pic,goal]=forms270[o.type];
 const points=[[44,52],[142,37],[251,49],[53,128],[153,124],[247,143],[44,215],[151,227],[255,223]];
 const scenes={
  0:[0,1,4,5,8],1:q.options,6:[0,4,8],7:[0,1,2,7],8:[0,2,6,8,q.pics.indexOf('wolf')],9:[0,2,4,7],12:[1,3,4,5,7],14:[0,2,6,8]
 };
 const moving=[2,3,5,11].includes(o.type);
 const pins=points.map(([x,y],n)=>{
  if(scenes[o.type]&&!scenes[o.type].includes(n))return '';
  const here=n===q.pos&&moving;
  if([1,6].includes(o.type)){x=52+scenes[o.type].indexOf(n)*98;y=167}
  if(o.type===0){[x,y]=[[52,191],[102,67],[150,191],[202,67],[248,191]][scenes[0].indexOf(n)]}
  if(o.type===9){[x,y]=[[78,59],[222,59],[78,200],[222,200]][scenes[9].indexOf(n)]}
  if(!scenes[o.type]&&o.r%2)x=300-x;
  const checked=q.marks.includes(n)&&[0,5,7,10,11,13,14].includes(o.type);
  const tag=checked?(o.type===14?q.marks.indexOf(n)+1:'✓'):'';
  return '<div style="left:'+x/3+'%;top:'+y/2.64+'%">'+btn('regional270:move:'+n,icon(q.pics[n])+'<span>'+tag+' '+q.names[n]+'</span>',here?'here270':'',(here?'Here · ':'')+q.names[n],!q.options.includes(n)||q.lost)+'</div>';
 }).join('');
 const msg=q.lost?'Try another route':q.task;
 const footer=q.lost?cta('regional270:retry','Retry · No cost'):btn('close','Save & close','cta');
 panel(title,pic,'<section class="mission270"><div class="brief270"><small>'+sagaBooks[o.r].name+' · '+sagaJob(state,o.r,o.k,o.i).title+'</small><strong>'+msg+'</strong><span>'+(q.lost?goal:[1,6].includes(o.type)?'Choose below':q.hint)+'</span>'+(q.banner?'<b>'+q.banner+'</b>':'')+'</div><div class="land270">'+routeBackground270(o,q,points.map(([x,y])=>[!scenes[o.type]&&o.r%2?300-x:x,y]))+([1,6].includes(o.type)?'<div class="cart270">'+icon(o.type===6?'house':'wolf')+'<b>'+q.hint+'</b></div>':'')+pins+'</div>'+footer+'</section>',false);
}
function awardOrder270(s,o){
 if(!o||s.journey||s.routes270?.active!==o||
    !order270(s,o.r,o.k,o.i,o.choice)||o.type!==style270(s,o.r,o.k,o.i)||!field270(o)?.win)return null;
 const m=sagaJob(s,o.r,o.k,o.i);m.choice=o.choice;
 const pay=sagaPay(s,m);
 give(s,pay);s.steel+=pay.steel;s.xp+=60;
 recallSaga189(s,m);
 s.saga.recent=[m.objective,...(s.saga.recent||[])].slice(0,4);
 s.routes270.recent=[o.type,...s.routes270.recent].slice(0,5);
 finishBook270(s,m);
 return pay;
}
function regionalAction270(a){
 const [,op,x,k,i,c]=a.split(':'),s=state,active=s.routes270?.active;
 if(s.journey)return;
 if(op==='start'||op==='replace'){
  const o=order270(s,+x,k,+i,+c);
  if(!o)return;
  if(same270(active,o.r,k,o.i)&&active.choice===o.choice)return routePanel270(active);
  if(op==='start'&&active?.moves.length&&!field270(active).lost){
   return panel('Switch quest?',forms270[active.type][1],'<p>Switching resets the moves in '+forms270[active.type][0]+'.</p>'+resume270(s)+cta(a.replace(':start:',':replace:'),'Switch to '+forms270[o.type][0]),false);
  }
  s.routes270??={active:null,recent:[]};
  s.routes270.active=o;
 }else{
  if(!active||!order270(s,active.r,active.k,active.i,active.choice))return;
  const q=field270(active);
  if(op==='retry'&&q.lost)active.moves=[];
  else if(op==='move'&&!q.lost&&q.options.includes(+x)){
   active.moves.push(+x);
   if(field270(active).win){
    const pay=awardOrder270(s,active);
    save();screen();fanfare();
    const name=sagaJob(s,active.r,active.k,active.i).title;
    const book=s.saga.books[active.r],story=sagaBooks[active.r];
    const impact=active.k==='bond'&&book.bond.length===2?story.friend+' joined you':active.k==='city'?story.projects[active.i]+' restored':active.k==='story'&&book.story===8?(book.choice?story.right:story.left):book.story===8?'Region complete':sagaSeals(s,active.r)>=book.story?'Episode '+(book.story+1)+' open':'Earn one seal for episode '+(book.story+1);
    return panel('Quest complete','crown','<section class="won270"><h3>'+name+'</h3><strong>+60 XP · '+(active.k==='story'?'Episode complete':'Seal earned')+'</strong><p>'+impact+'</p>'+prices(pay)+cta('close','Done')+'</section>',false);
   }
  }else return;
 }
 save();routePanel270(s.routes270.active);
}
