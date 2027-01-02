'use strict';
const paths={
 valor:['Swordcraft','sword',3,'damage'],
 grace:['Footwork','shield',-.2,'s dodge cooldown'],
 supply:['Woodcraft','axe',2,'per harvest']
};
const rankOf=(s,k)=>s.training?.[k]||0;
const unspent=s=>Math.max(0,Math.min(6,level(s)-1)-Object.keys(paths).reduce((n,k)=>n+rankOf(s,k),0));
const tuition=(s,k)=>cost(0,0,18+rankOf(s,k)*12,12+rankOf(s,k)*12);
function train(s,k){
 if(s.journey||!lvl(s,'barracks')||!Object.hasOwn(paths,k)||!unspent(s)||rankOf(s,k)>=2||!pay(s,tuition(s,k)))return false;
 s.training??={};s.training[k]=rankOf(s,k)+1;return true;
}
function trainingPanel(){
 const s=state;hrPage={...hrFresh(),site:'barracks'};
 stationView('barracks','service',trainingTabs('train')+'<div class="trainingOptions">'+
 '<div class="tierLine">'+icon('helm')+' Hero '+level(s)+'<b>'+unspent(s)+' level points</b></div>'+
 (level(s)<7?'<small>Next level point in '+(45*level(s)**2-s.xp)+' XP</small>':'')+inventory()+
 Object.entries(paths).map(([k,[name,pic,step,unit]])=>{
  const r=rankOf(s,k),boost=n=>Number(((k==='grace'?1.8:0)+step*n).toFixed(1));
  const note=boost(r)+(r<2?' → '+boost(r+1):'')+(k==='grace'?'':' ')+unit;
  return row('train:'+k,pic,name+' · '+r+'/2',note+(r===2?'<br>Mastered':'<br>Rank '+(r+1)+' · '+prices(tuition(s,k),true)),!unspent(s)||r===2||!canPay(s,tuition(s,k)));
 }).join('')+'</div>');
}
const medals=s=>s.medals||[0,0,0,0];
// Existing seven-room attempts keep their original contract. New stars use the same medal ledger.
const starRoutes280=[
 [['Warn the hunters','paw','camp'],['Recover the stolen stores','vault','chest','exit'],['Hunt the pack leader','paw','key','lord']],
 [['Recover the abbey charter','key','chest'],['Relight the abbey','hearth','key','seals'],['Reunite the archives','chest','vault','key','seals']],
 [['Stock the refuge','food','camp'],['Raise the beacon','fuel','key','fire'],['Bring the flame home','vaultGuard','key','fire','exit']],
 [['Turn back the vanguard','guard','exit'],['Strip the armouries','vaultGuard','vault','chest','camp'],['Break the siege','guard','vaultGuard','key','king']]
];
const starTargets280={
 paw:['entry','track','Read the tracks'],camp:['camp','','Reach camp'],exit:['entry','return','Return to the entrance'],
 chest:['cache','chest','Open the store chest'],vault:['vault','chest','Open the vault coffer'],
 key:['trial','rune','Take the brass key'],guard:['hunt','enemy','Defeat the sentry'],vaultGuard:['vault','enemy','Defeat the vault guard'],
 fuel:['camp','wood','Take firewood from camp'],food:['entry','food','Gather provisions'],hearth:['camp','camp','Choose a blessing'],
 lord:['lair','enemy','Defeat the pack leader'],king:['lair','enemy','Defeat Orrek'],
 seals:['lair','shrine','Break the four seals'],fire:['lair','shrine','Light all braziers']
};
function starRoute280(j){return starRoutes280[j.id][j.trial-1]}
function starGoal280(j){
 if(j.medal)return null;
 const route=starRoute280(j);
 for(let i=1;i<route.length;i++){
  const [room,type,text]=starTargets280[route[i]],r=j.rooms[room];
  if(!type){if(!r.seen)return {room,text};continue}
  if(type==='return'){if(j.room!==room)return {room,text};continue}
  const nodes=j.room===room?j.nodes:r.nodes;
  const index=nodes.findIndex(n=>type==='enemy'?enemy(n):n.t===type);
  if(index<0||!nodes[index].done)return {room,index,text};
 }
 return null;
}
function starHint280(j){
 const target=starGoal280(j);
 if(!target)return {text:'Star earned · Return home',op:'leave',label:'Return home'};
 const d=pathTo(j,target.room);
 if(d)return {text:compass[d]+' · '+target.text,op:'door:'+d,label:'Go '+compass[d].toLowerCase(),d};
 return {text:target.text,op:'target:'+target.index,label:target.text};
}
function validTrial280(s,j){
 if(j?.rule280===undefined)return true;
 return j.rule280===1&&Number.isInteger(j.id)&&!!starRoutes280[j.id]&&Number.isInteger(j.trial)&&j.trial>0&&j.trial<=3&&
  Array.isArray(s.medals||[])&&(s.medals?.[j.id]||0)===j.trial-(j.medal?0:1)&&s.chapter===story.length&&
  !!j.rooms&&!j.step270&&!j.legend&&!j.saga&&!j.oath&&!j.wild&&j.expanse==null&&
  (j.medal===undefined||typeof j.medal==='boolean')&&!!j.cleared===!!j.medal&&!(j.medal&&j.road);
}
function tickTrial280(s){
 const j=s.journey;
 if(!j?.rule280||j.medal||j.road||j.hp<=0||!validTrial280(s,j)||starGoal280(j))return false;
 j.cleared=true;
 if(!awardTrial(s)){j.cleared=false;return false}
 awardSteel(s,j);s.victories=(s.victories||0)+1;
 if(!j.id&&j.rooms.lair.nodes.some(n=>enemy(n)&&n.done))s.alpha=true;
 convoy(s);
 if(typeof state!=='undefined'&&s===state&&typeof stopGather==='function')stopGather('');
 return true;
}
function clearPay290(id,trial=false){
 return '+'+steelYield({id,trial})+' starsteel · 3 ore · '+(trial?80:25)+' XP';
}
function trialsPanel(){
 const s=state;
 panel('Bell trials','crown','<div class="trialRun15">'+icon('crown')+' One objective per star</div>'+
 zones.map(([name],id)=>{
  const n=medals(s)[id],tier=n+1;
  const status=n===3?'Mastered':s.chapter<story.length?'Finish chapter '+story.length:
   routeInfo('zone:'+id).seconds+'s · Tier '+tier+' · +'+35*tier+'% HP · +'+4*tier+' damage';
  return row('previewTrial15:'+id,'crown',name+' · '+'★'.repeat(n)+'☆'.repeat(3-n),status,n>=3||s.chapter<story.length);
 }).join(''));
}
function trialPreview15(id){
 const n=medals(state)[id]+1;
 if(state.chapter<story.length||state.journey||!zones[id]||n>3)return;
 const route=starRoutes280[id][n-1],steps=route.slice(1).map(k=>starTargets280[k][2]).join(' · ');
 panel(zones[id][0],'crown','<div class="trialRun15">'+icon('crown')+' Star '+n+'/3 · +'+35*n+'% HP · +'+4*n+' damage</div><h3>'+route[0]+'</h3><p>'+steps+'</p><b>'+clearPay290(id,true)+'</b>'+routeTag('zone:'+id)+cta('trial:'+id,'Prepare trial'),false);
}
function trialStart(s,id,local=false){
 if(s.chapter!==story.length||medals(s)[id]>=3||!depart(s,id))return false;
 const j=s.journey,rank=medals(s)[id]+1;
 j.trial=rank;
 if(local)j.rule280=1;
 for(const r of Object.values(j.rooms))for(const n of r.nodes)if(enemy(n)){
  n.hp=n.max=Math.ceil(n.max*(1+.35*rank));n.damage+=rank*4;
 }
 return true;
}
function awardTrial(s){
 const j=s.journey;
 if(!j?.trial||j.medal||!j.cleared||(j.rule280?j.road||j.hp<=0||medals(s)[j.id]!==j.trial-1||starGoal280(j):visited(j)!==7))return false;
 s.medals??=[0,0,0,0];s.medals[j.id]=j.trial;j.medal=true;
 loot(s,cost(20,20,10,25),80);return true;
}
function trialHint(j){
 if(j.rule280)return threat(j)&&!j.medal?null:starHint280(j);
 // A revealed frontier keeps the player from needing to memorize the whole map.
 if(!j.trial||j.medal||!j.cleared||visited(j)===7)return null;
 const next=Object.keys(j.rooms).find(k=>!j.rooms[k].seen);
 const d=pathTo(j,next);
 return {text:compass[d]+' • Explore all 7 rooms',op:'door:'+d,label:'Go '+compass[d].toLowerCase(),d};
}

const oaths=[
 ['Ironwood','Break the pack leader’s armor. A timed dodge opens a short window to deal full damage.','Counter after a dodge','wood',2],
 ['Copper tithe','Defeat the guards in the hunt and the vault. Take the brass key, then solve the seals.','Slay both guards','stone',4],
 ['Ashless flame','Cross the traps and light the shrine without taking damage. A single wound breaks the oath.','Take no damage','gold',6],
 ['The empty flask','Face Orrek without tonics or camp blessings. His guard breaks after a timed dodge.','Counter · No healing','steel',9]
];
function swear(s,id){
 if(!Number.isInteger(id)||!oaths[id]||s.chapter<oaths[id][4]||s.food<18||!depart(s,id))return false;
 const j=s.journey;s.food-=18;j.oath=true;
 for(const r of Object.values(j.rooms))for(const n of r.nodes)if(enemy(n)){
  n.hp=n.max=Math.ceil(n.max*1.4);n.damage+=7;
  if(n.elite)n.armored=true;
 }
 return true;
}
function oathPay(id){
 const reward=cost();const metal=id===3?5:2;
 if(id<3)reward[oaths[id][3]]=[45,45,25][id];
 return {...reward,steel:metal};
}
function oathAward(s){
 const j=s.journey;
 if(!j?.oath||!j.cleared||j.oathReward||j.broken)return false;
 if(j.id===1&&['hunt','vault'].some(k=>j.rooms[k].nodes.some(n=>enemy(n)&&!n.done)))return false;
 const reward=oathPay(j.id);
 j.oathReward=true;s.writs??=[0,0,0,0];s.writs[j.id]++;
 s.steel+=reward.steel;j.steelEarned+=reward.steel;
 loot(s,reward,60);return true;
}
function oathBoard(){
 const pledges=oaths.map(([name,,prompt,pic,chapter],id)=>row('oathBrief:'+id,pic,name+(state.writs?.[id]?' ✓':''),
  state.chapter<chapter?'Finish chapter '+chapter:prompt+prices(oathPay(id)),state.chapter<chapter)).join('');
 const buy=state.food<18&&state.chapter>=2?cta('market','Buy provisions',''):'';
 panel('Royal oaths','shield','<div class="rank">18 food per oath · '+state.food+' stored</div><small>Elite foes · +40% health · +7 damage</small>'+
  pledges+buy+row('levels270','map','Local challenges','Short levels · Trials · Oaths'));
}
function oathBrief(id){
 const [name,info,,pic]=oaths[id];
 panel(name,pic,routeTag('zone:'+id)+'<div class="rank">'+zones[id][0]+' · Elite · +40% HP · +7 damage</div><p>'+info+'</p>'+
  '<h3>Dungeon clear</h3><b>'+clearPay290(id)+'</b><h3>Oath kept · Bonus +60 XP</h3>'+prices(oathPay(id))+
  '<small>Refund until your first step.</small>'+cta('swear:'+id,'Pledge 18 food','primary',state.food<18));
}
