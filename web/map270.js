'use strict';
// Each condition points to an existing room. Accomplishments can be earned in any order.
const steps270=[
 [['Read the wolf tracks','tracks'],['Defeat a sentry','sentry'],['Raid the guarded vault','vaultGuard','vaultChest']],
 [['Find the abbey fire','camp'],['Unlock the archive','cache'],['Recover both coffers','cache','vaultChest']],
 [['Scout three rooms','survey'],['Retrieve the brass key','key'],['Secure the pass','sentry','vaultGuard']],
 [['Find the armoury','stores'],['Arm the sentry post','cache','camp'],['Take the prison keys','key','vaultGuard']]
];
const stepTargets270={
 tracks:['entry','track','Read the tracks'],camp:['camp','','Find the camp'],stores:['cache','','Reach the armoury'],
 cache:['cache','chest','Open the coffer'],vaultChest:['vault','chest','Open the vault chest'],
 sentry:['hunt','enemy','Defeat the sentry'],vaultGuard:['vault','enemy','Defeat the vault guard'],
 key:['trial','rune','Take the brass key']
};
function needStep270(j){
 const row=steps270[j.id][j.step270-1];
 for(let k=1;k<row.length;k++){
  const req=row[k];
  if(req==='survey'){
   if(visited(j)<3)return {room:['camp','cache','hunt'].find(key=>!j.rooms[key].seen),text:'Explore '+visited(j)+'/3 rooms'};
   continue;
  }
  const [room,type,text]=stepTargets270[req],r=j.rooms[room];
  if(!type){if(!r.seen)return {room,text};continue}
  const nodes=room===j.room?j.nodes:r.nodes;
  const index=nodes.findIndex(n=>type==='enemy'?enemy(n):n.t===type);
  if(index<0||!nodes[index].done)return {room,index,text};
 }
 return null;
}
const stepXp270=n=>10*n+5;
function stepTitle270(j){
 return 'Level '+j.step270+(j.stepWon270?' won · +'+stepXp270(j.step270)+' XP':' · '+steps270[j.id][j.step270-1][0]);
}
function stepHint270(j){
 const goal=!j.stepWon270&&needStep270(j);
 if(!goal)return {text:'Return with your reward',op:'leave',label:'Return home'};
 const d=pathTo(j,goal.room);
 if(d)return {text:compass[d]+' · '+goal.text,op:'door:'+d,label:'Go '+compass[d].toLowerCase(),d};
 return {text:goal.text,op:'target:'+goal.index,label:goal.text};
}
function validSteps270(s){
 const a=s.steps270;
 if(a!==undefined&&(!Array.isArray(a)||a.length!==4||!steps270.every((_,i)=>Number.isInteger(a[i])&&a[i]>=0&&a[i]<=3)))return false;
 const j=s.journey;
 if(!validTrial280(s,j))return false;
 if(j?.step270===undefined)return j?.stepWon270===undefined;
 const n=j.step270;
 if(!Number.isInteger(n)||n<1||n>3||!Number.isInteger(j.id)||!steps270[j.id]||!j.rooms||j.legend||j.saga||j.wild||j.trial||j.oath||j.expanse!=null)return false;
 if(j.stepWon270!==undefined&&typeof j.stepWon270!=='boolean')return false;
 return (a?.[j.id]||0)===(j.stepWon270?n:n-1)&&!(j.stepWon270&&j.road);
}
function startStep270(s,id){
 if(!Number.isInteger(id)||!steps270[id]||s.journey)return false;
 const rank=(s.steps270?.[id]||0)+1;
 if(rank>3||!depart(s,id))return false;
 s.journey.step270=rank;
 return true;
}
function tickSteps270(s,j){
 if(!j?.step270||s.journey!==j||j.stepWon270||j.hp<=0||j.road||!validSteps270(s)||needStep270(j))return false;
 s.steps270??=[0,0,0,0];
 s.steps270[j.id]=j.step270;j.stepWon270=true;
 loot(s,cost(),stepXp270(j.step270));
 if(typeof state!=='undefined'&&state===s)stopGather('');
 return true;
}
function renderStep270(j){
 if(!j.step270||j.road)return;
 const area=hud.querySelector('.area');
 if(!area)return;
 area.setAttribute('aria-label',stepTitle270(j)+' · '+stepHint270(j).text);
 if(j.stepWon270)area.dataset.do='leave';
}
function levelPane270(s,id){
 const done=s.steps270?.[id]||0,stars=medals(s)[id],tier=stars+1;
 const [title,,goal,pic,chapter]=oaths[id],rank=done+1;
 const name=done<3?'Level '+rank+' · '+steps270[id][done][0]:stars<3?'Level '+(3+tier)+' · Bell trial':'All levels won';
 const bar=Array.from({length:6},(_,k)=>'<b class="'+(k<3?k<done?'earned':'':k<3+stars?'earned':'')+'">'+(k<3?k+1:'★')+'</b>').join('');
 const entry=(op,pic,main,cost,off)=>btn(op,icon(pic)+'<span>'+main+'<small>'+cost+'</small></span>'+(off?icon('lock'):'›'),'launch270','',off);
 const quest=done<3?entry('step270:'+id,'map','Start level '+rank,'+'+stepXp270(rank)+' XP · Return after the goal',false):'';
 const after=stars===3?'All 3 stars earned':s.chapter<story.length?'Finish chapter '+story.length:starRoutes280[id][stars][0]+' · 80 XP';
 const challenge=entry('previewTrial15:'+id,'crown','Bell trial · '+(stars===3?'★★★':'Level '+(3+tier)),after,stars===3||s.chapter<story.length);
 const food=s.chapter>=chapter&&s.food<18?entry('market','food','Buy provisions','Need '+(18-s.food)+' more food',false):'';
 const pledge=entry('oathBrief:'+id,pic,title+(s.writs?.[id]?' ✓':'')+' · Optional',s.chapter<chapter?'Finish chapter '+chapter:goal+' · 18 food',s.chapter<chapter);
 return '<div class="levels270"><div id="steps270" data-zone="'+id+'"><div class="bars270" aria-label="'+(done+stars)+' of 6 won">'+bar+'</div>'+
  '<h3>'+zones[id][0]+'</h3><small>'+name+'</small>'+quest+challenge+pledge+food+
  '<div class="metal270">'+ledgerIcon('ore')+' Trials &amp; oaths · 3 ore on clear<br>Smithy · 3 ore → 1 ingot</div></div></div>';
}
function showLevels270(id){
 if(!Number.isInteger(id)||!zones[id]||state.chapter<zones[id][3]||state.journey)return;
 const nav=zones.map(([name,,pic,gate],i)=>{
  const locked=state.chapter<gate;
  return '<button type="button" data-do="district281:'+i+'" aria-pressed="'+(id===i)+'"'+(locked?' disabled':'')+'>'+
   icon(locked?'lock':pic)+'<span>'+name+(locked?' · Ch. '+gate:'')+'</span></button>';
 }).join('');
 const body='<nav class="districts281">'+nav+'</nav>'+levelPane270(state,id);
 const current=modal.querySelector('.board281');
 if(current)current.innerHTML=body;
 else panel('Local challenges','crown','<section class="board281">'+body+'</section>',false);
}
function actionMap270(op,arg,i){
 const board=modal.querySelector('#steps270');
 if(op==='levels270'){
  const zone=worldReturn?.selection;
  showLevels270(arg!==undefined?i:/^zone:[0-3]$/.test(zone)&&state.chapter>=zones[+zone[5]][3]?+zone[5]:0);
  return true;
 }
 if(op==='district281'){
  if(board){
   showLevels270(i);
   const entry=paneHistory.at(-1);
   if(entry?.page==='levels270')entry.a='levels270:'+modal.querySelector('#steps270').dataset.zone;
  }
  return true;
 }
 if(op==='step270'){
  if(board&&board.dataset.zone===arg&&board.querySelector('[data-do^="step270:"]')&&startStep270(state,i))startRoad();
  return true;
 }
 return false;
}
