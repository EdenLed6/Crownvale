'use strict';
// The inscription fixes the orientation. The player can deselect and replace any loose tablet.
const fixedTablets=[8,0,0,3,0,0,0,9,0];
const linesOfNine=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function solvedNine(v){
 return v.length===9&&new Set(v).size===9&&v.every((n,i)=>Number.isInteger(n)&&n>=1&&n<=9&&(!fixedTablets[i]||n===fixedTablets[i]))&&linesOfNine.every(line=>line.reduce((a,i)=>a+v[i],0)===15);
}
function setTablet(s,i,n){
 if(s.moon||!Number.isInteger(i)||fixedTablets[i]||i<0||i>=9||!Number.isInteger(n)||n<0||n>9||n&&s.tiles.includes(n))return false;
 s.tiles[i]=n;return true;
}
function winNine(s){
 if(s.moon||!solvedNine(s.tiles))return false;
 s.moon=true;s.xp+=85;give(s,cost(18,18,8,10));return true;
}
function sidePanel(){
 const s=state;
 panel('Tales of the Vale','quest','<p>Travelers bring their own troubles to Highkeep. These tales can be completed alongside the royal campaign.</p>'+
 row('nine','heart','The ninth stone',s.moon?'Solved · Moonstone equipped':'Solve the mason’s square for a permanent +15 health.')+
 row('legend','wolf','Hunt the pale king',s.chapter<2?'Complete chapter 2 to unlock.':s.hunts?'Wins · '+s.hunts+' · Pale Fang +4 damage':'First victory · +4 damage forever',s.chapter<2),false);
}
let selected=-1;
function ninePanel(hint=false){return puzzleUI.nine(hint)}
function legendPanel(){
 const s=state;
 if(s.chapter<2)return;
 const wolf=monster(0,0,0,true,s.hunts+1);
 panel('The pale king','wolf',routeTag('zone:0')+
 '<div class="huntPreview">'+icon('wolf')+(s.hunts?'Rematch':'Wolf')+icon('heart')+wolf.hp+icon('sword')+wolf.damage+'</div>'+
 '<div class="note">Read the tracks. A brass key opens the den. Dodge when the Pale King lunges.</div>'+
 '<p>'+(s.hunts?'Pale Fang active · +4 damage':'First victory grants the Pale Fang, a permanent +4 damage.')+'</p>'+
 cta('startHunt','Enter the hunting grounds')+cta('tales','Back',''),false);
}
function endLegend(s,n){
 if(!n.legend)return;
 s.hunts++;s.journey.trophy=true;
 loot(s,cost(10,13,5,Math.min(18,s.hunts*6)),65);
}
function findBadge(kind){
 if(kind==='armory')return '<div class="kit">'+icon('sword')+'Short sword · +3 attack this run</div>';
 if(kind==='archive')return '<div class="kit">'+icon('shield')+'Field manual · -2 enemy damage this run</div>';
 return '';
}
function lockPanel(){
 const j=state.journey,n=j.nodes.find(n=>n.t==='chest'),site=chestSite(j);
 const reserve=goods.includes(n?.reserve)?'<div class="kit">'+icon(n.reserve)+'+'+(2+j.id)+' secured</div>':'';
 panel(site==='archive'?'Archivist’s chest':site==='armory'?'Weapon locker':'Supply chest','chest',(j.fieldFind?'':findBadge(site))+reserve+
  '<p>Roll + level ≥ 13 · 7 gold</p><p>Miss · 1 gold<br>Natural 20 · +2 tonics</p>'+cta('pickLock','Pick the lock · d20')+cta('safeGold','Take 3 gold',''));
}
function resolveChest(risk){
 const s=state,j=s.journey,n=j.nodes.find(n=>n.t==='chest'),roll=Math.floor(Math.random()*20)+1,bonus=level(s);
 if(!n||n.done)return;
 const prior=j.fieldFind,c=harvest(s,n,risk?roll:null);
 if(!c)return;
 save();fieldHUD();tone(865,.26);
 panel('Supplies recovered','gold',(!prior?findBadge(j.fieldFind):'')+(risk?'<p>'+roll+' + '+bonus+' = '+(roll+bonus)+'</p><p>'+(roll+bonus>=13?'The false bottom slides open.':'The pick snaps.')+(roll===20?' +2 tonics':'')+'</p>':'')+prices(c)+cta('close','Take the loot'));
}
