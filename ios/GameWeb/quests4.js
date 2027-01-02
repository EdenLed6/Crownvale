'use strict';
const ledger4={
 wood:['Timber','Sawmill or fallen logs','Construction'],
 stone:['Stone','Quarry or rubble','Construction'],
 food:['Food','Windmill or provisions','Potions and training'],
 gold:['Gold','Bazaar or chests','Trade and upgrades'],
 steel:['Starsteel','Dungeon victories','Advanced equipment'],
 ore:['Iron ore','Frontiers, oaths, trials and sagas','Smelt at the Smithy'],
 bars:['Iron ingots','Smithy · 3 ore per ingot','Higher building tiers'],
 ink:['Insight','Frontiers and first trail wins','Research']
};
function ledgerIcon(k){
 const sign={
 ore:'<path d="M3 24 7 11 17 5 27 10 30 23 21 28 9 28Z" fill="#815041" stroke="#251b28" stroke-width="2"/><path d="M7 11 17 5 20 13 11 20Z" fill="#f2b785"/><path d="M20 13 27 10 24 21 11 20Z" fill="#cd7246"/><path d="M5 22 13 13 19 12 17 17 10 24Z" fill="#ffc691"/>',
 bars:'<path d="M2 19 6 11 20 6 28 10 31 19 14 27Z" fill="#91bbd1" stroke="#22182a" stroke-width="2"/><path d="M6 11 20 6 28 10 14 16Z" fill="#e9f7ff"/><path d="M14 16 28 10 30 19 14 26Z" fill="#60829b"/>',
 ink:'<path d="M5 19 12 14 11 11H21L20 14 27 19 25 28H7Z" fill="#9c7ae8" stroke="#edd9ff" stroke-width="1.5"/><path d="M10 20H22V26H10Z" fill="#442267"/><path d="M14 15Q14 3 29 2Q27 11 14 15" fill="#fff3c4"/>'
 }[k];
 return sign?'<i><svg viewBox="0 0 32 32">'+sign+'</svg></i>':icon(k);
}
function stockBar(){
 const labels=Object.keys(ledger4);
 return btn('stock',labels.map(k=>'<span class="stat" data-stock="'+k+'">'+ledgerIcon(k)+'<b>'+short(stockCount(k))+'</b></span>').join(''),'frame resources',labels.map(k=>ledger4[k][0]+' '+stockCount(k)).join(', '));
}
function stockPanel(){
 panel('Stores','chest','<div class="stockGrid">'+Object.entries(ledger4).map(([k,[label,from,use]])=>
  '<div class="stockEntry" data-good="'+k+'">'+ledgerIcon(k)+'<span><strong>'+label+'</strong><small>'+from+'</small><small>'+use+'</small></span>'+stockModel15(k)+'<b>'+stockCount(k).toLocaleString('en-US')+'</b></div>').join('')+'</div>',false);
 if(typeof stockOverview10==='function')stockOverview10();
}


function questNote(s){
 const g=activeQuest(s);
 if(g.order)return '<section class="questNote"><b>★ '+g.title+'</b><span>'+g.where+'</span><small>'+sagaBooks[g.r].name+' · +1 seal · +'+g.xp+' XP</small></section>';
 if(g.key==='main')return '';
 if(g.guard)return '<section class="questNote"><b>★ '+g.title+' · '+g.progress+'</b><span>'+g.where+'</span><small>+'+g.xp+' XP</small></section>';
 const tip={pale:'World › Tales › Pale King. Regular Briarwood gives no credit.',moon:'Tales › The ninth stone. Fill all nine slots so every line totals 15.',bells:'Trials › Complete the marked goal to earn a star.'}[g.key];
 const quest=g.key==='main'?story[s.chapter]?.[0]||g.title:g.title;
 const goal=g.key.startsWith('case')?caseHint(s,+g.key.slice(4)):tip||g.where+' · '+g.title;
 const reward={pale:'65 XP · Pale Fang · +4 attack',moon:'85 XP · Moonstone · +15 HP',bells:'6 starsteel per trial victory'}[g.key]||'';
 return '<section class="questNote"><b>★ '+quest+' · '+g.progress+'</b><span>'+goal+'</span>'+(reward?'<small>'+reward+'</small>':'')+'</section>';
}
function matchingGoals41(s,j){
 if(j?.vale280)return [];
 const tracked=typeof guides41==='function'?guides41(s):[activeQuest(s)];
 return tracked.filter(g=>typeof questMatches161==='function'?questMatches161(s,g,j):goalCounts41(s,j,g));
}
function missionCredit(s,j){return matchingGoals41(s,j).length>0}
function goalCounts41(s,j,g){
 if(g.order)return orderMatches41(g,j);
 if(g.key==='pale')return !!j.legend;
 if(g.key==='bells')return !!j.trial;
 if(g.key!=='main'||g.ready)return false;
 if(g.tool==='sagas'){
  const r=sagaRegion(s),b=s.saga.books[r];
  if(sagaSeals(s,r)<b.story){
   const m=j.saga||j.commission;
   return !!m&&m.region===r&&m.kind!=='story'&&!sagaDone(s,r,m.kind||'contract',m.index);
  }
  return !!j.saga&&j.saga.kind==='story'&&j.saga.region===r;
 }
 if(j.expanse!=null||j.saga)return false;
 return g.areas.includes(j.wild?'wild:'+j.wild:'zone:'+j.id);
}
function journeyMark(s,j){
 const goals=matchingGoals41(s,j),match=goals.length>0,g=goals[0]||activeQuest(s);
 if(!match&&!j.under43&&!j.hunt&&typeof routeProjects13==='function'&&routeProjects13(s,trailKey(j)).length)return '';
 if(!match&&j.expanse!=null&&!j.under43&&s.trace9){
  const t=s.trace9;
  if(t.focus===j.expanse||t.relay===j.expanse)return '<div class="questTrip credited">★ '+(t.focus===j.expanse?'Case · '+chronicles9[j.expanse][0]:'Courier')+'</div>';
 }
 if(!match&&g.key==='main'&&!(g.areas.length||g.tool))return '';
 const aim=g.key==='pale'?'Tales › Pale King':g.key==='moon'?'Tales › Ninth stone':g.key.startsWith('case')?'Tales › '+g.title:g.where;
 return '<div class="questTrip '+(match?'credited':'')+'">'+(match?'★ Tracked · '+goals.map(goal=>goal.title+(goal.order?' '+goal.progress:'')).join(' · '):'Different trip · '+aim)+'</div>';
}
function missionSteps(j){
 if(j.rule280)return '<div class="questSteps"><span class="'+(j.medal?'met':'')+'">'+starHint280(j).text+'</span></div>';
 const end=j.legend?'Pale King':['Pack leader','Seals','Braziers','Orrek'][j.id];
 const steps=[...(j.legend?[['Tracks',j.tracked]]:[]),['Key',j.rune],[end,j.cleared||j.trophy],...(j.trial?[['7 rooms',visited(j)===7]]:[])];
 return '<div class="questSteps">'+steps.map(([name,ok])=>'<span class="'+(ok?'met':'')+'">'+(ok?'✓ ':'○ ')+name+'</span>').join('')+'</div>';
}
function guideTales(){
 const tracked=typeof guides41==='function'?guides41(state):[activeQuest(state)];
 let first;
 for(const {key} of tracked){
  const op=key==='moon'?'nine':key==='pale'?'legend':key.startsWith('case')?'inquiry:'+key.slice(4):'';
  const el=op&&modal.querySelector('[data-do="'+op+'"]');
  if(el){first??=el;el.classList.add('questMatch');el.lastElementChild.textContent='★'}
 }
 first?.scrollIntoView({block:'nearest'});
}


const caseNames=['The empty bed','A bell under water','The ash courier'];
const casePlaces=['Hearth Inn','Ferry house','West watch'];
function caseRecord(s,i){return s.inquiries?.[i]||{mask:0,room:0,choice:0}}
const clueCount=c=>c.mask.toString(2).split('1').length-1;
function caseXP270(s,i){
 return 75+i*25+(typeof companionInsight270==='function'?companionInsight270(s):0);
}
function caseGuide(s,i){
 const c=caseRecord(s,i);
 if(!i&&c.trail270&&!c.choice)return {key:'case0',pic:'heart',title:caseNames[0],where:'World › '+trailPlace270(c),landmark:trailPlace270(c),tool:'tales',phase:'✓ 6/6 clues',progress:trailCount270(c),done:false};
 return {key:'case'+i,pic:['heart','brassKey','fire'][i],title:caseNames[i],where:'World › Tales › '+casePlaces[i],tool:'tales',progress:c.choice?'Solved':(i===0?'Clues ':'')+clueCount(c)+'/6',done:!!c.choice};
}
function caseCaption290(s,i){
 const g=caseGuide(s,i);
 const place=g.landmark||casePlaces[i];
 return [i===0?'Kit':'',place,g.phase,g.progress,g.done?'':caseXP270(s,i)+' XP'].filter(Boolean).join(' · ');
}
function caseList(s){
 return '<h3>Investigations</h3>'+(typeof entryTales189==='function'?entryTales189(s):'')+(typeof wakeEntry42==='function'?wakeEntry42(s):'')+caseNames.map((title,i)=>{
  const g=caseGuide(s,i);
  const choice=row('inquiry:'+i,g.pic,title,caseCaption290(s,i));
  return i===0?choice.replace(icon(g.pic),badge15('quilt')):choice;
 }).join('');
}
function caseHint(s,i){
 const c=caseRecord(s,i);
 if(!i&&c.trail270&&!c.choice)return trailPlace270(c)+' · '+trailCount270(c)+' · '+trailAction270(c);
 return 'Tales › '+casePlaces[i]+' · '+(c.mask===63?'Make a deduction':clueCount(c)+'/6 clues · '+caseXP270(s,i)+' XP');
}
function validCases(records){
 return Array.isArray(records)&&records.length===3&&records.every((c,i)=>c&&(c.award270===undefined||c.choice&&[75+i*25,80+i*25,85+i*25].includes(c.award270))&&(c.trail270===undefined||!i&&c.mask===63&&typeof validTrail270==='function'&&validTrail270(c.trail270))&&Number.isInteger(c.mask)&&c.mask>=0&&c.mask<=63&&
  [0,1].includes(c.room)&&[0,1,2].includes(c.choice)&&(!c.choice||c.mask===63));
}


const investigations=[
 {
  opener:'At dawn, Mara finds a knife cut in the quilt. Her son Kit is gone.',
  sites:['Hearth Inn','Mill landing'],
  clues:[
   ['bed','The quilt','A blue wool thread caught on the cut. Kit wears green.'],
   ['window','The latch','Still bolted inside. Wet flour on the sill came from a sleeve.'],
   ['woman','Mara','“He whistles three notes when he needs me. I heard them below the floor.”'],
   ['sack','The flour sack','The inn cellar and the old wheelhouse share a grain chute.'],
   ['boat','The ferryman','“My skiff has been chained since last frost.”'],
   ['wheel','The wheel','Three notes, a pause, then three more. A blue cloak turns inside the loft.']
  ],
  ask:'Where did the kidnapper take Kit?',
  leads:['Across the lake','Through the grain chute','Out the bedroom window'],answer:1,
  doubts:['The ferry chain is frozen in place.','','Who could have bolted the window again?'],
  reveal:'Kit whistles back through the chute. A smuggler is tying his boat loose below the loft.',
  endings:[['Signal the millers','The millers block the waterway. Kit climbs down into his mother’s arms.','wood',28],['Climb the wheel','You carry Kit out under the cloak. Mara gives you her late husband’s field notes.','ink',2]]
 },
 {
  opener:'Each midnight a bell rings beneath the ferry. The next morning another passenger has vanished.',
  sites:['Ferry house','Sunken chapel'],
  clues:[
   ['ledger','Passenger roll','Only the names written in red have disappeared. Each paid for the late ferry.'],
   ['bell','Signal bell','There is no clapper. A thin copper wire runs through the floor.'],
   ['man','The keeper','“One toll means board. Two means wait. The drowned ring three.”'],
   ['altar','Offering bowl','Three red tickets lie under a dry bowl. The ink is fresh.'],
   ['chain','Bell rope','A copper wire pulls the chapel bell whenever a weight falls.'],
   ['water','The grate','Beneath the grate, three prisoners whisper about a clerk who sells their names.']
  ],
  ask:'What singles out the missing passengers?',
  leads:['The first bell','Crossing at high tide','A red night ticket'],answer:2,
  doubts:['The first bell calls everyone aboard.','The tickets are marked before the tide changes.',''],
  reveal:'The clerk returns with a red pen. A counterweight starts to fall over the flooded cells.',
  endings:[['Cut the wire','The bell stays silent. You lead the passengers up the belfry while the clerk flees.','ore',6],['Ring the warning','The keeper hears two tolls and locks the pier. The watch frees the captives.','gold',18]]
 },
 {
  opener:'Two identical royal orders reach West Watch. One commands an attack. The other orders a retreat.',
  sites:['West watch','Scribe’s den'],
  clues:[
   ['banner','Banner','The king’s hawk faces the setting sun. Its left wing bears a silver cut.'],
   ['scroll','Orders','The attack order smells of burnt honey. The retreat order smells of pine.'],
   ['guard','The sentry','“The messenger who rode furthest left fresh snow in the stable.”'],
   ['candle','Sealing wax','Royal wax comes from mountain pines. Cheap copies use honey and lampblack.'],
   ['stamp','False seal','A carved hawk with two perfect wings lies in a pool of black wax.'],
   ['letter','Draft','Under the ash is a rehearsal of the command to attack. The signature has been traced.']
  ],
  ask:'Which order should the guard obey?',
  leads:['Retreat','Attack','Split the company'],answer:0,
  doubts:['','Check which wax the crown uses.','Only one order carries genuine wax.'],
  reveal:'The pass is mined. The captain starts the retreat and asks what to do with the false seal.',
  endings:[['Expose the forger','Your evidence clears the royal courier. The armorer melts the counterfeit seal.','steel',3],['Feed a false report','The courier plants a decoy order. The ambushers abandon their stores.','bars',2]]
 }
];
function caseFiles(s){
 return s.inquiries??=[0,1,2].map(()=>({mask:0,room:0,choice:0}));
}
function resolveCase(s,i,choice){
 if(s.journey||!Number.isInteger(i)||!investigations[i]||![1,2].includes(choice))return false;
 const c=caseRecord(s,i);
 if(c.mask!==63||c.choice||c.trail270&&c.trail270.step!==4)return false;
 const [name,,k,n]=investigations[i].endings[choice-1];
 c.choice=choice;
 const wallet=Object.hasOwn(s.domain,k)?s.domain:s;
 const xp=caseXP270(s,i);
 wallet[k]+=n;s.xp+=xp;c.award270=xp;
 if(c.trail270){
  const [stock,amount]=rescueBonus270(c.trail270.way);
  s[stock]+=amount;
 }
 if(s.trackedQuest==='case'+i)s.trackedQuest='main';
 if(typeof updateJobs41==='function')updateJobs41(s);
 recordDeed(s,caseNames[i]+' · '+name);
 return true;
}
function dossierArt(i,room,record){
 const id=i*2+room,outside=id===1||id===4;
 const palette=['#c26b38','#375866','#704737','#24455b','#713849','#575162'][id];
 let floor='',walls='';
 for(let y=18;y<155;y+=16)for(let x=(y%32===18?-17:0);x<320;x+=34)walls+='<rect x="'+x+'" y="'+y+'" width="33" height="15" rx="2" fill="'+((x+y)%3?'#ffe69c':'#110f22')+'" opacity=".08"/>';
 for(let n=-6;n<=6;n++)floor+='<path d="M'+(160+n*31)+' 146l'+n*21+' 80" stroke="#130f1a" opacity=".48"/>';
 const sparks=Array.from({length:15},(_,n)=>'<circle cx="'+((n*113+32)%320)+'" cy="'+(n*87%185+10)+'" r="'+(n%2?.7:1.4)+'" fill="#ffe39e" opacity=".55"/>').join('');
 const positions=room?[[54,134],[261,151],[163,72]]:[[67,154],[232,67],[245,166]];
 const objects=positions.map(([x,y],k)=>'<g transform="translate('+x+' '+y+')">'+dossierProp(investigations[i].clues[room*3+k][0])+'</g>').join('');
 return `<div class="clueView"><svg viewBox="0 0 320 224" aria-hidden="true"><defs>
 <linearGradient id="twilight" x2="0" y2="1"><stop stop-color="#162536"/><stop offset="1" stop-color="${palette}"/></linearGradient>
 <radialGradient id="lantern"><stop stop-color="#ffc054" stop-opacity=".55"/><stop offset="1" stop-color="#f9a644" stop-opacity="0"/></radialGradient>
 </defs><rect width="320" height="224" fill="url(#twilight)"/>
 ${outside?'<circle cx="81" cy="40" r="22" fill="#ffe1ab"/><path fill="#314154" d="M0 85 60 46 95 68 190 32 320 94V155H0Z"/><path fill="#142b39" d="M0 57 85 97 180 65 243 80 320 38V166H0Z"/><path fill="#397181" d="M0 125H320V192H0Z"/><path stroke="#6db2bc" d="M13 136h50m27 6h55m92-9h45M59 151h80m64 7h44"/>':walls}
 <path fill="#35242a" d="M0 146H320V224H0Z"/><path fill="#a56840" opacity=".39" d="M0 162H320V182H0ZM0 184H320V209H0Z"/>${floor}
 <path d="M0 0H320V11H0ZM7 0H19V160H7ZM301 0H313V160H301ZM0 15 47 0 12 40ZM320 15 273 0 308 40Z" fill="#221926"/>
 ${outside?'':'<path d="M74 11V50M54 55H94M57 50V62M90 50V62" stroke="#221623" stroke-width="5"/><circle cx="74" cy="57" r="99" fill="url(#lantern)"/><path fill="#ffdc76" d="M54 52q-4-5 3-12 5 6 2 12ZM87 52q-3-5 3-11 5 7 2 11Z"/><path d="M106 146V74C106 20 190 20 190 74V146" fill="#191524" stroke="#8a6449" stroke-width="8"/><path d="M113 146V78Q147 24 184 78V146" fill="#573532"/><path stroke="#2a1923" stroke-width="6" d="M115 85h68m-68 42h68"/>'}
 ${objects}${sparks}</svg>`+positions.map(([x,y],k)=>{
  const idx=room*3+k,seen=record.mask>>idx&1;
  return '<button data-proof="'+idx+'" class="'+(seen?'found':'')+'" style="left:'+x/3.2+'%;top:'+y/2.24+'%" aria-label="'+(seen?investigations[i].clues[idx][1]:'Inspect '+(k+1))+'"><b>'+(seen?'✓':'✦')+'</b></button>';
 }).join('')+'</div>';
}

function dossierProp(name){
 const paper='<path fill="#ecd69e" d="M-37-16 26-26 39 11-20 22Z"/><path stroke="#90623a" stroke-width="2" d="M-22-8 18-15M-17-1 23-8M-14 5 16 0"/><circle cx="21" cy="6" r="6" fill="#b83232"/>';
 const table='<path fill="#38212a" d="M-38 0H38L36 46H27L25 12H-24L-26 46H-36Z"/><path fill="#96603d" d="M-52 2-42-19H42L52 2Z"/>';
 if(['woman','man','guard'].includes(name)){
  const cloak={woman:'#2d8376',man:'#9d5733',guard:'#96344a'}[name];
  return '<ellipse cy="23" rx="28" ry="7" fill="#140d22" opacity=".5"/><path fill="'+cloak+'" d="M-24 22-15-16-2-25 16-17 25 22Z"/><path fill="#201d30" d="M-9-18 8-18 14 21H-11Z"/><path fill="#ebbd6d" d="M-14-16 3-6 17-18 2-2Z"/><circle cy="-34" r="14" fill="#f1ac75"/><path fill="'+(name==='guard'?'#93a5b6':'#41212a')+'" d="M-18-22Q-22-58 2-54Q22-53 16-22L10-39-7-41Z"/><path stroke="#44212c" stroke-width="3" d="M-8-32h3m8 0h3"/>';
 }
 return ({
 bed:'<path fill="#341e22" d="M-51-49H-35V23H-51ZM42-30H54V29H42Z"/><path fill="#c7996c" d="M-50-26H46V8H-50Z"/><rect x="-44" y="-35" width="41" height="16" rx="7" fill="#fff1c2"/><path fill="#365d51" d="M-12-32 42-28 46 15H-5Z"/><path d="m10-27 9 13-6 10 10 11" fill="none" stroke="#acdfee" stroke-width="3"/>',
 window:'<rect x="-34" y="-36" width="68" height="76" rx="20" fill="#6b9fa9" stroke="#271820" stroke-width="7"/><path stroke="#32212a" stroke-width="5" d="M0-38V37M-34 5H34"/><path stroke="#f1cc84" stroke-width="4" d="M-11 8H13"/>',
 sack:'<path fill="#c8915a" d="M-17-36H17L10-24Q43 22 19 29H-24Q-41 11-11-24Z"/><path stroke="#412222" stroke-width="4" d="M-15-23H15"/><path fill="#fff2bd" d="M-24 19-7 5 30 20Z"/>',
 boat:'<path fill="#845038" d="M-52-17Q-2-7 42-22L26 8H-32Z"/><path stroke="#f0bc73" stroke-width="4" fill="none" d="M-52-17Q-2-7 42-22"/><path stroke="#362733" stroke-width="5" d="M-10-16 21 21"/>',
 wheel:'<circle r="42" fill="#131827" stroke="#ac774f" stroke-width="10"/><path stroke="#8a5636" stroke-width="6" d="M0-41V41M-41 0H41M-29-29 29 29M29-29-29 29"/><circle r="10" fill="#cb9a63"/>',
 ledger:table+paper,letter:paper,scroll:table+paper,
 bell:'<path fill="#dda843" d="M-28 21Q-19 14-19-12C-17-41 18-41 19-12Q18 14 29 21Z"/><path stroke="#603b25" stroke-width="5" d="M-23 14H24M0-54V-28"/>',
 altar:table+'<path fill="#bf9860" d="M-29-23H27L14-7H-15Z"/><path stroke="#df664d" stroke-width="6" d="M6 2H30"/>',
 chain:Array.from({length:7},(_,k)=>'<ellipse cx="'+(k%2*5)+'" cy="'+(k*14-65)+'" rx="6" ry="10" stroke="#ac8567" stroke-width="4" fill="none"/>').join(''),
 water:'<path fill="#142330" d="M-45 18Q-42-51 0-48Q41-52 45 18Z" stroke="#756a67" stroke-width="7"/><path stroke="#927d68" stroke-width="6" d="M-22-39V19M0-45V19M22-39V19"/><path stroke="#59b9c9" stroke-width="4" d="M-48 24H47"/>',
 banner:'<path stroke="#46212a" stroke-width="5" d="M0-110V34"/><path fill="#ab2945" d="M0-108H61L47-87 61-61H0Z"/><path fill="#ffe198" d="M6-94 30-88 48-102 42-80 20-72Z"/>',
 candle:table+'<path stroke="#f4c582" stroke-width="13" d="M0-6V-36"/><circle cy="-49" r="43" fill="url(#lantern)"/><path fill="#ffed95" d="M-4-40Q-11-46 3-61Q11-47 4-40Z"/>',
 stamp:table+'<path fill="#c8844f" d="M-19 0H19L5-18Q16-45 0-45Q-16-45-5-18Z"/><ellipse cy="4" rx="21" ry="6" fill="#211926"/>'
 })[name];
}
function casePanel(i){
 if(state.journey||!Number.isInteger(i)||!investigations[i])return;
 const s=state,story=investigations[i],c=caseFiles(s)[i];
 const prize=([,,k,n])=>ledgerIcon(k)+'+'+n+' '+ledger4[k][0];
 const card=(body)=>{
  const g=caseGuide(s,i),place=!i&&c.trail270?trailPlace270(c):casePlaces[i];
  const phase=i||c.choice?'':g.phase?g.phase+' · '+g.progress:'Kit · Clues → Rescue';
  const identity='<div class="caseIdentity15">'+(i===0?badge15('quilt'):icon(g.pic))+place+'</div>';
  panel(caseNames[i],g.pic,'<section class="dossier">'+(phase?'<div class="caseTop290">'+identity+'<span>'+phase+'</span></div>':identity)+body+'</section>',false);
  return modal.querySelector('.dossier');
 };
 if(!i&&c.trail270&&c.trail270.step<4){trailScenePanel270(s,c,card,finish);return}
 if(c.choice){
  const ending=story.endings[c.choice-1];
  const recap=!i&&c.trail270?'<p>'+(c.award270?rescueBonus270(c.trail270.way)[2]+' · ':'')+'Kit is home. The toll keeper sold the smugglers a list of names.</p>':'';
  const oldCase=!i&&!c.trail270;
  const root=card('<h3>✓ Case solved</h3><p>'+ending[1]+'</p><div class="resolution">'+prize(ending)+' · '+ (c.award270||75+25*i)+' XP</div>'+recap+(typeof threads5!=='undefined'?'<p>'+icon(threads5[i][2])+'Journal › Personal stories · '+threads5[i][1]+'</p>':'')+(oldCase?'<button class="cta" data-recall270>Recall the rescue</button>':'')+cta('close','Done'));
  if(oldCase)root.querySelector('[data-recall270]').onclick=()=>{
   if(state===s&&root.isConnected&&trailStart270(s)){
    save();casePanel(0);
   }
  };
  return;
 }
 if(!i&&c.trail270){trailScenePanel270(s,c,card,finish);return}
 const root=card('<div class="caseLocations">'+story.sites.map((site,n)=>'<button data-room="'+n+'" aria-pressed="'+(n===c.room)+'">'+site+' <b>'+clueCount({mask:(c.mask>>(n*3))&7})+'/3</b></button>').join('')+'</div>'+
  dossierArt(i,c.room,c)+'<div class="finding" role="status">'+story.opener+'</div><div class="notes4"></div><button class="cta primary" data-solve>Compare clues</button>');
 const notes=root.querySelector('.notes4'),lead=root.querySelector('.finding'),solve=root.querySelector('[data-solve]');
 function record(){
  root.classList.toggle('firstClue15',c.mask===0);
  for(const tab of root.querySelectorAll('[data-room]'))tab.querySelector('b').textContent=((c.mask>>(3*tab.dataset.room))&7)===7?'✓ 3/3':clueCount({mask:(c.mask>>(tab.dataset.room*3))&7})+'/3';
  notes.innerHTML=story.clues.map(([,title],k)=>c.mask>>k&1?'<button data-note="'+k+'">'+title+'</button>':'<button disabled aria-label="Undiscovered clue">◇</button>').join('');
  solve.disabled=c.mask!==63;
  solve.textContent=solve.disabled?'Clues · '+clueCount(c)+'/6':'Compare clues';
 }
 function choose(){
  const d=card('<h3>'+story.ask+'</h3><div class="evidence">'+story.clues.map(([,title],n)=>'<button type="button" data-evidence15="'+n+'" aria-pressed="'+(n===0)+'">'+title+'</button>').join('')+'</div><p class="evidenceLine15">'+story.clues[0][2]+'</p><p role="status"></p>'+
   story.leads.map((t,n)=>'<button class="cta" data-answer="'+n+'">'+t+'</button>').join(''));
  d.onclick=e=>{
   const tab=e.target.closest('[data-evidence15]');
   if(tab){
    for(const button of d.querySelectorAll('[data-evidence15]'))button.setAttribute('aria-pressed',button===tab);
    d.querySelector('.evidenceLine15').textContent=story.clues[+tab.dataset.evidence15][2];return;
   }
   const b=e.target.closest('[data-answer]');if(!b||!d.isConnected)return;
   const n=+b.dataset.answer;
   if(n!==story.answer){d.querySelector('[role=status]').textContent=story.doubts[n];b.disabled=true;return}
   if(!i&&trailStart270(s)){save();screen();trailScenePanel270(s,c,card,finish);return}
   finish();
  };
 }
 function finish(){
   let chosen=0;
   const reveal=c.trail270?'Kit slips out. The camp ledger bears the toll keeper’s seal. At the mill, a boat blocks the way.':story.reveal;
   const final=card((c.trail270?'<div class="trail270">'+trailScene270(c.trail270)+'</div>':'')+'<p>'+reveal+'</p>'+(!i&&c.trail270?'<p>'+rescueBonus270(c.trail270.way)[2]+'</p>':'')+'<strong>Choose once · +'+caseXP270(s,i)+' XP</strong>'+story.endings.map(([name],k)=>'<button data-fate="'+(k+1)+'" class="cta">'+name+'<small>'+prize(story.endings[k])+'</small></button>').join('')+'<p class="fate15" role="status"></p><button disabled data-seal15 class="cta primary">Seal decision</button>');
   final.onclick=event=>{
    const fate=event.target.closest('[data-fate]');
    if(!final.isConnected||state!==s)return;
    if(fate){
     chosen=+fate.dataset.fate;
     for(const choice of final.querySelectorAll('[data-fate]'))choice.setAttribute('aria-pressed',choice===fate);
     final.querySelector('.fate15').textContent=story.endings[chosen-1][1];
     const seal=final.querySelector('[data-seal15]');
     seal.disabled=false;
     seal.scrollIntoView({block:'nearest'});
     return;
    }
    if(!event.target.closest('[data-seal15]')||!chosen||!resolveCase(s,i,chosen))return;
    save();screen();fanfare();casePanel(i);
   };
 }
 root.onclick=e=>{
  const b=e.target.closest('button');if(!root.isConnected||!b||state!==s)return;
  if(b===solve){if(c.mask===63)choose();return}
  if(b.hasAttribute('data-room')){c.room=+b.dataset.room;save();casePanel(i);return}
  const n=Number(b.dataset.proof??b.dataset.note);
  if(!story.clues[n])return;
  if(!(c.mask>>n&1)){
   if(Math.floor(n/3)!==c.room)return;
   c.mask|=1<<n;save();screen();soundCue('rune');
   b.classList.add('found');b.querySelector('b').textContent='✓';b.setAttribute('aria-label',story.clues[n][1]);
   root.querySelector('[data-room="'+c.room+'"] b').textContent=clueCount({mask:(c.mask>>(c.room*3))&7})+'/3';record();
  }
  lead.innerHTML='<b>'+story.clues[n][1]+'</b> · '+story.clues[n][2];
 };
 record();save();
}

