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
function trialsPanel(){
 const s=state;
 panel('Bell trials','crown','<div class="trialRun15">'+icon('map')+' All 7 rooms · '+icon('sword')+' Clear sanctum · One trip</div>'+
 zones.map(([name,,,req],id)=>{
  const n=medals(s)[id];
  return row('previewTrial15:'+id,'crown',name+' · '+'★'.repeat(n)+'☆'.repeat(3-n),n===3?'Mastered':routeInfo('zone:'+id).seconds+'s · Tier '+(n+1)+' · +'+35*(n+1)+'% HP · +'+4*(n+1)+' damage',n>=3||s.chapter<10);
 }).join(''));
}
function trialPreview15(id){
 const n=medals(state)[id]+1;
 if(state.chapter<10||state.journey||!zones[id]||n>3)return;
 panel(zones[id][0],'crown','<div class="trialRun15">'+icon('crown')+' Star '+n+'/3 · +'+35*n+'% HP · +'+4*n+' damage</div><div class="rooms15">'+Array.from({length:7},(_,i)=>'<b>'+(i+1)+'</b>').join('')+'</div><p>Visit every room and clear the sanctum in one trip.</p>'+routeTag('zone:'+id)+cta('trial:'+id,'Prepare trial'),false);
}
function trialStart(s,id){
 if(s.chapter!==story.length||medals(s)[id]>=3||!depart(s,id))return false;
 const j=s.journey,rank=medals(s)[id]+1;
 j.trial=rank;
 for(const r of Object.values(j.rooms))for(const n of r.nodes)if(enemy(n)){
  n.hp=n.max=Math.ceil(n.max*(1+.35*rank));n.damage+=rank*4;
 }
 return true;
}
function awardTrial(s){
 const j=s.journey;
 if(!j?.trial||j.medal||!j.cleared||visited(j)!==7)return false;
 s.medals??=[0,0,0,0];s.medals[j.id]=j.trial;j.medal=true;
 loot(s,cost(20,20,10,25),80);return true;
}
function trialHint(j){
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
 panel('Royal oaths','shield','<div class="rank">'+(state.food>=18?'Supplied ':'Available ')+state.food+'/18 food'+(state.chapter<2?' · Finish chapter 2':'')+'</div><small>Elite foes · +40% health · +7 damage</small>'+
 oaths.map(([name,info,prompt,pic,chapter],id)=>row('oathBrief:'+id,pic,name+(state.writs?.[id]?' ✓':''),state.chapter<chapter?'Finish chapter '+chapter:prompt+prices(oathPay(id)),state.chapter<chapter)).join('')+((state.food<18&&state.chapter>=2)?cta('market','Buy provisions',''):''));
}
function oathBrief(id){
 const [name,info,prompt,pic]=oaths[id];
 panel(name,pic,routeTag('zone:'+id)+'<div class="rank">'+zones[id][0]+' · Elite · +40% HP · +7 damage</div><p>'+info+'</p><h3>Bonus</h3>'+prices(oathPay(id))+'<small>Extra on victory. Full food refund until the first step.</small>'+cta('swear:'+id,'Pledge 18 food','primary',state.food<18)+cta('oaths','Other oaths',''));
}
