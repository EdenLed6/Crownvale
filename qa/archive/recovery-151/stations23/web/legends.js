'use strict';
// The inscription fixes the orientation. The player can deselect and replace any loose tablet.
const fixedTablets=[8,0,0,3,0,0,0,9,0];
const linesOfNine=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function solvedNine(v){
 return v.length===9&&new Set(v).size===9&&v.every((n,i)=>Number.isInteger(n)&&n>=1&&n<=9&&(!fixedTablets[i]||n===fixedTablets[i]))&&linesOfNine.every(line=>line.reduce((a,i)=>a+v[i],0)===15);
}
function setTablet(s,i,n){
 if(s.moon||fixedTablets[i]||i<0||i>=9||!Number.isInteger(n)||n<0||n>9||n&&s.tiles.includes(n))return false;
 s.tiles[i]=n;return true;
}
function winNine(s){
 if(s.moon||!solvedNine(s.tiles))return false;
 s.moon=true;s.xp+=85;give(s,cost(18,18,8,10));return true;
}
function sidePanel(){
 const s=state;
 panel('Tales of the Vale','quest','<p>Travelers bring their own troubles to Highkeep. These tales can be completed alongside the royal campaign.</p>'+
 row('nine','gem','The ninth stone',s.moon?'Solved · Moonstone equipped':'Solve the mason’s square for a permanent +15 health.')+
 row('legend','wolf','Hunt the pale king',s.chapter<2?'Complete chapter 2 to unlock.':'Hunt rank '+(s.hunts+1)+' · '+(s.hunts?'Pale fang equipped. The pack grows stronger.':'Defeat a legendary wolf for a permanent +4 damage.'),s.chapter<2)+
 cta('quest','Royal campaign',''));
}
let selected=-1;
function ninePanel(hint=false){return puzzleUI.nine(hint)}
function legendPanel(){
 const s=state;
 if(s.chapter<2)return;
 panel('The pale king','wolf',routeTag('zone:0')+'<h3>Hunt rank '+(s.hunts+1)+'</h3><p>“Look for the prints under the entrance arch,” whispers Una. “He only shows himself to a hunter who can follow a trail.”</p><div class="note">Read the tracks, then head north. The pale king is quick. Dodge before his attack lands. Bring steel and tonics.</div><p>'+(s.hunts?'The pack remembers your blade. Earn more gold and experience.':'First victory grants the Pale Fang, a permanent +4 damage.')+'</p>'+cta('startHunt','Enter the hunting grounds')+cta('tales','Back',''));
}
function endLegend(s,n){
 if(!n.legend)return;
 s.hunts++;s.journey.trophy=true;
 loot(s,cost(10,13,5,Math.min(18,s.hunts*6)),65);
}
function lockPanel(){
 panel('The smuggler’s lock','chest','<p>A scorpion is carved on the lid. You hear a spring under the latch. Take the loose coins or risk a roll to open the hidden drawer.</p><p>Roll a twenty-sided die and add your level. Reach 13 for 7 gold. A natural 20 also grants two tonics.</p>'+cta('pickLock','Pick the lock · d20')+cta('safeGold','Take 3 gold',''));
}
function resolveChest(risk){
 const s=state,j=s.journey,n=j.nodes.find(n=>n.t==='chest'),roll=Math.floor(Math.random()*20)+1,bonus=level(s);
 if(!n||n.done)return;
 const c=harvest(s,n,risk?roll:null);
 if(!c)return;
 save();fieldHUD();tone(865,.26);
 panel('Smuggler’s gold','gold',(risk?'<h3>Dexterity check · 13</h3><p>You rolled '+roll+' + '+bonus+' for your level.</p><p>'+(c.gold===7?'The false bottom slides open.':'The pick snaps. You salvage a few coins.')+(roll===20?' A perfect roll reveals two tonics.':'')+'</p>':'<p>You pocket the coins. The trap stays armed.</p>')+prices(c)+cta('close','Take the loot'));
}
