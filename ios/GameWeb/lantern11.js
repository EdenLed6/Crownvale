'use strict';
// Crossing two different regions changes both roads. No accept dialog or expiring tasks.
const lanterns11=[
 ['wood',0,'The hart’s pardon','The stag knows which tracks are fresh.','Read all tracks before your first kill','Rangers return to the timber line.'],
 ['coast',6,'Safe passage','A deckhand recognises the castaway’s flag.','Take Shelter before rescuing the pilot','A ferry returns to the reef.'],
 ['dunes',8,'The sun dial','The orrery has a missing lens.','Align all prisms without opening a cache','The glassmakers share their charts.'],
 ['frost',2,'Warm embers','A caravan needs a signal above the snow.','Light all shelters with 75% health','A stove glows in the high pass.'],
 ['ember',3,'A clean pour','The smith needs a sample before the rock cools.','Open a stone cache before the first vent','Kilns cast new carriage wheels.'],
 ['marsh',5,'The reed choir','A ferryman hears three voices in the bog.','Cleanse two springs before opening any cache','Pilgrims can drink from the marsh.'],
 ['peaks',15,'Letters in the wind','A courier is trapped above the clouds.','Take Wind and read all three signs','The couriers fly a blue flag.'],
 ['hollow',14,'Dry feet','The lower wheels need a survey before the flood.','Chart 30% before draining the last lock','A dry towpath joins the mills.'],
 ['thorn',18,'Giant tracks','The twin beasts fled a much larger predator.','Defeat all three guards at risk 3 or above','Drovers bring their herds home.'],
 ['isles',7,'The salt ledger','A stolen cargo list points inland.','Open three different caches before the last seam','An honest convoy replaces the smugglers.'],
 ['ash',12,'False colours','A stolen watchword could open the rampart.','Take two posts before defeating a foe','The night watch opens the eastern road.'],
 ['veil',19,'A crown of lamps','The final oath must be witnessed by lamplight.','Take Lantern and defeat the boss','Names of the missing are read at dusk.']
];
function lampIndex11(key){return lanterns11.findIndex(([w,i])=>key==='wild:'+w||key==='land:'+i)}
function lampLit11(s,key){
 const i=lampIndex11(key);
 return i>=0&&!!(s.lamps11&(1<<i));
}
function lampQuest11(s,i){
 const row=lanterns11.find(([w,n])=>n===i);
 return row&&s.explorations?.[row[0]]&&!lampLit11(s,'land:'+i)?row:null;
}
function lampCheck11(s,j){
 if(!j||j.expanse==null||j.road||j.under43||j.deep6?.below||j.hp<=0||j.lit11||!lampQuest11(s,j.expanse))return;
 const boon=j.land42?.boon,done=j.found;
 const caches=()=>j.nodes.filter(n=>n.stash&&n.done&&!n.spentBefore);
 const goals={
  0:()=>done===3&&!j.kills,6:()=>boon===2&&done<2,8:()=>done===3&&!caches().length,
  2:()=>done===3&&j.hp>=Math.ceil(.75*health(s)),3:()=>!done&&caches().some(n=>n.t==='stone'),
  5:()=>done>=2&&!caches().length,15:()=>boon===0&&done===3,14:()=>done<3&&exploration(j)>=30,
  18:()=>j.tier>=3&&done===3,7:()=>done<3&&caches().length>=3,
  12:()=>done>=2&&!j.kills,19:()=>boon===1&&j.cleared
 };
 if(goals[j.expanse]())j.lit11=1;
}
function lampMet11(j){
 return !!j.lit11&&(j.expanse===6?j.found>=2:j.expanse===14?j.found===3:true);
}
function settleLamp11(s,j,fell){
 if(!j||j.expanse==null||j.road||j.under43||fell||j.hp<=0||!lampMet11(j))return '';
 const q=lampQuest11(s,j.expanse);
 if(!q)return '';
 s.lamps11=(s.lamps11||0)|(1<<lanterns11.indexOf(q));
 s.xp+=40;j.xp=(j.xp||0)+40;
 recordDeed(s,q[2]+' · +40 XP');
 return '<div class="lampReceipt11">'+icon('fire')+'<div><strong>'+q[2]+' · +40 XP</strong><small>'+q[5]+' Both rides shortened.</small></div></div>';
}
function lampCard11(s,j){
 if(j.under43)return '';
 const q=lampQuest11(s,j.expanse);
 if(!q)return '';
 return '<div class="lampReceipt11">'+icon('fire')+'<div><strong>'+q[2]+' · +40 XP</strong><small>'+(lampMet11(j)?'✓ Return alive to light both roads':q[4]+' · Return alive')+'</small></div></div>';
}
function lampJournal11(s){
 const rows=lanterns11.filter(([key])=>s.explorations?.[key]);
 if(!rows.length)return '';
 const lit=rows.filter(([w])=>lampLit11(s,'wild:'+w)).length;
 return '<details class="lampBook11"><summary>'+icon('fire')+'Lantern roads · '+lit+'/'+rows.length+'</summary><small>Return alive for +40 XP and shorter rides on both roads.</small>'+rows.map(([w,n,name,clue,task,end])=>{
  const on=lampLit11(s,'land:'+n);
  return '<div class="lampEntry11"><strong>'+(on?'✓ ':'')+name+'</strong><small>'+wildRegions[w].name+' → '+regions23[n].name+'</small>'+(on?end:clue+'<b>'+task+'</b>')+'</div>';
 }).join('')+'</details>';
}
function mountLamps11(s){
 if(s.journey||!s.lamps11)return;
 const site=s.town[0],group=new T.Group();
 // Paired lanterns hang on the keep. The player owns all ground around it.
 for(let i=0;i<12;i++)if(s.lamps11&(1<<i)){
  const x=((i%6)-2.5)*.52,y=i<6?1.95:1.34;
  box3(group,0x422838,x,y+.15,2.19,.045,.27,.17);
  box3(group,0x503546,x,y,2.27,.28,.08,.26);
  box3(group,i<6?0xffc354:0x65efd6,x,y-.15,2.27,.22,.23,.22);
  box3(group,0x45282b,x,y-.28,2.27,.28,.055,.26);
 }
 const obj=bake(group,false);obj.position.set(site.x,0,site.z);
 obj.name='Lantern roads';root3.add(obj);cityScenery.push(obj);
}
function validLamps11(s){
 if(s.lamps11!==undefined&&(!Number.isInteger(s.lamps11)||s.lamps11<0||s.lamps11>=4096||
  lanterns11.some(([w],i)=>(s.lamps11&(1<<i))&&!s.explorations?.[w])))return false;
 const j=s.journey;
 return !j||j.lit11===undefined||j.lit11===1&&!j.under43&&!!lampQuest11(s,j.expanse);
}
