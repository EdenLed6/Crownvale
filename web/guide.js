'use strict';
function nextStep(s){
 const q=story[s.chapter],i=s.chapter;
 const step=(text,op,pic,c,why)=>({text,op,pic,c,why});
 const build=t=>step('Build a '+structures[t][0].toLowerCase(),'plan:'+t,structures[t][1],price(t,0),structures[t][3]);
 const upgrade=t=>step('Upgrade '+structures[t][0]+' to '+(lvl(s,t)+1),'inspect:'+s.town.findIndex(b=>b.t===t&&b.l===lvl(s,t)),'build',price(t,lvl(s,t)),t==='keep'?'Raise the level cap across the kingdom.':'Raise the sword and mail level cap.');
 const forge=()=>step('Forge sword level '+(s.blade+1),'smith','sword',craftCost(s,'blade'),'+6 damage on every strike.');
 if(!q){const a=sagaNext(s);return step(a.detail,'sagas','map',null,a.text)}
 if(q[4](s))return step('Claim chapter '+(i+1)+' reward','claim','chest',null,'Take your supplies and reveal the next chapter.');
 switch(i){
  case 0:return build('mill');
  case 2:return s.blade?build('granary'):!lvl(s,'forge')?build('forge'):forge();
  case 4:return !lvl(s,'quarry')?build('quarry'):upgrade('keep');
  case 6:return !lvl(s,'tower')?build('tower'):build('stable');
  case 7:return !lvl(s,'forge')?build('forge'):lvl(s,'forge')<2?upgrade('forge'):forge();
  case 9:return upgrade('keep');
 }
 const id={1:0,3:1,5:2,8:3}[i];
 return step('Enter '+zones[id][0],'brief:'+id,'map',null,q[1]);
}
const supplyNames={steel:'starsteel',wood:'timber',stone:'stone',food:'food',gold:'gold'};
function shortages(c){
 return c?[...goods,'steel'].filter(g=>c[g]>(state[g]||0)).map(g=>(c[g]-(state[g]||0))+' '+supplyNames[g]).join(', '):'';
}
function affordText(c){
 const missing=shortages(c);
 return missing?'<p class="missing">Need '+missing+'</p>'+(c.steel>(state.steel||0)?cta('steel','Earn starsteel'):'')+'<div class="split">'+cta('market','Trade','')+cta('travel','Gather','')+'</div>':'';
}
function trailBar(){
 const j=state.journey,a=nextStep(state);
 const task=j?.rooms?directionHint(j).text:a.text;
 return j?btn('status',icon('map')+task,'trail'):taskRibbon();
}
// A tracked quest describes a place to search. Travel and purchases remain player actions.
function journalGoals(s){
 const n=s.chapter;
 if(n>=story.length)return [];
 const goals=[
  [['wood','Build a sawmill',lvl(s,'mill')]],
  [['wolf','Defeat the pack leader',s.alpha]],
  [['fire','Build a Smithy',lvl(s,'forge')||s.blade],['sword','Forge a steel sword',s.blade],['food','Build a granary',lvl(s,'granary')]],
  [['brassKey','Break the four seals',s.seals]],
  [['stone','Build a quarry',lvl(s,'quarry')],['crown','Raise Highkeep to II',lvl(s,'keep')>=2]],
  [['fire','Light every brazier',s.fire]],
  [['bow','Build a watchtower',lvl(s,'tower')],['wolf','Build stables',lvl(s,'stable')]],
  [['fire',lvl(s,'forge')?'Raise Smithy to II':'Build a Smithy',lvl(s,'forge')>=2],['sword','Forge steel sword II',s.blade>=2]],
  [['helm','Defeat Orrek',s.boss]],
  [['crown','Raise Highkeep to III',lvl(s,'keep')>=3]]
 ][n];
 if(n===4||n===9){
  const total=n===4?2:3,found=landTotal(s);
  if(lvl(s,'keep')<total)goals.splice(goals.length-1,0,['map','Wild keepsakes · '+found+'/'+total,found>=total]);
 }
 return goals;
}
function questGuide(s,key=s.trackedQuest){
 const n=s.chapter,q=story[n],stars=starTotal(s);
 if(typeof guardKey161==='function'&&guardKey161(key))return guardGuide161(s,key);
 if(typeof orderId41==='function'&&orderId41(key))return orderGuide41(s,key);
 if(/^case[0-2]$/.test(key))return caseGuide(s,+key.slice(4));
 const side=(pic,title,progress,tool,lock='',done=false)=>({key,pic,title,progress,where:tool==='tales'?'World › Tales':'World › Local challenges',tool,lock,done});
 if(key==='moon')return side('heart','The ninth stone',s.tiles.includes(0)||s.moon?s.tiles.filter(Boolean).length+'/9':'Check','tales','',s.moon);
 if(key==='pale')return side('wolf','Hunt the Pale King',Math.min(s.hunts,1)+'/1','tales',n<2?'Finish ch. 2':'',s.hunts>0);
 if(key==='bells')return side('crown','Win trial stars',stars+'/12','trials',n<10?'Finish ch. 10':'',stars>=12);
 const guide={key:'main',pic:'map',tool:'',areas:[],lock:'',done:false};
 if(!q){
  const a=sagaNext(s),r=sagaRegion(s),book=s.saga.books[r];
  const gate=r>=4&&lvl(s,'keep')<r;
  const target=book.story<8?sagaLock(s,r,'story',book.story):'';
  return {...guide,pic:gate?'crown':'quest',title:gate?'Raise Highkeep to '+r:target||a.text,progress:a.chapter===96?'96/96':book.story+'/8',
   where:gate?'City › Highkeep':'World › Sagas',tool:gate?'':'sagas',done:a.chapter===96};
 }
 const goals=journalGoals(s),ready=!!q[4](s),count=goals.filter(g=>g[2]).length;
 const [pic,title]=goals.find(g=>!g[2])||['chest','Claim reward'];
 const g={...guide,pic,title,progress:count+'/'+goals.length};
 if(ready)return {...g,ready:true,pic:'chest',title:'Claim reward',progress:goals.length+'/'+goals.length,where:q[0]};
 const zone={1:0,3:1,5:2,8:3}[n];
 if(zone!=null)return {...g,where:'World › '+zones[zone][0],areas:['zone:'+zone]};
 if(pic==='map'){
  const areas=['wood','coast','dunes'].filter(k=>!s.explorations?.[k]).map(k=>'wild:'+k);
  return {...g,title:'Earn keepsakes',progress:landTotal(s)+'/'+(n===4?2:3),where:'World › Wild lands',areas};
 }
 const step=nextStep(s);
 const [action,value]=step.op.split(':'),building=s.town[+value];
 const pending=s.jobs16?.queue.find(j=>action==='plan'?j.kind==='build'&&j.t===value:
  action==='inspect'&&j.kind==='upgrade'&&j.x===building?.x&&j.z===building?.z);
 if(pending)return {...g,title:structures[pending.t][0]+' · '+pending.level,where:'Work › '+(pending.hands?'In progress':'Queued')};
 if(step.op==='smith')return {...g,title:'Forge steel sword '+(s.blade+1),where:'Craft › Arms'};
 if(step.op.startsWith('inspect:'))return {...g,where:'City › '+structures[s.town[+step.op.split(':')[1]].t][0]};
 return {...g,title:step.text,where:'Build › '+(n===6?'Defense':'Industry')};
}
function activeQuest(s){
 const g=questGuide(s);
 return g.key!=='main'&&(g.done||g.lock)?questGuide(s,'main'):g;
}
function questRibbon(s){
 const g=objective260(s);
 const label=g.key==='main'?(story[s.chapter]?'Chapter '+(s.chapter+1):'Saga'):category161(g);
 return btn('quest',icon(g.pic)+'<span><small class="tracking">'+label+' · '+g.progress+(g.key==='main'&&story[s.chapter]?' goals':'')+'</small><strong>'+escapeVale(g.action)+'</strong>'+escapeVale(g.where)+'</span><b><em>'+g.progress+'</em><svg aria-hidden="true" width="13" height="19" viewBox="0 0 12 18"><path fill="currentColor" d="M1 1h10v16l-5-4-5 4Z"/></svg></b>','frame quest '+(g.ready?'ready':''));
}
function bindQuestTracker(){
 const journal=modal.querySelector('.folio');
 bindJobs41(journal);

 if(typeof bindTrace9==='function')bindTrace9(modal);
 const judgment=modal.querySelector('[data-do="judgment:watch"]')?.parentElement;
 if(judgment){
  const panel=judgment.closest('.card');
  const list=panel.querySelector('.folio');
  const title=judgment.previousElementSibling.previousElementSibling;
  const queue=document.createElement('section');queue.className='sentence15';
  for(const el of [title,title.nextElementSibling,judgment])queue.append(el);
  list.after(queue);
  list.querySelector('.sideQuests')?.before(queue);
  for(const b of judgment.querySelectorAll('button')){
   const command=b.dataset.do;delete b.dataset.do;
   b.dataset.sentence15=command;
   b.onclick=()=>{
    for(const q of judgment.querySelectorAll('button'))q.setAttribute('aria-pressed',q===b);
    queue.querySelector('.seal15')?.remove();
    const seal=document.createElement('button');seal.className='cta primary seal15';seal.dataset.do=command;
    seal.textContent='Seal decision · '+b.innerText.split('\n')[0];queue.append(seal);
   };
  }
 }
 bindJournal161(journal);
}
function questDetail(){
 const s=state,q=chapter(),n=s.chapter,active=activeQuest(s).key;
 const track=key=>jobButton41(s,questGuide(s,key));
 const recent=typeof travelLedger11==='function'?travelLedger11(s):'';
 const nearby=(typeof taleJournal11==='function'?taleJournal11(s):'')+(typeof traceBook9==='function'?traceBook9(s):'')+(typeof storyBook5==='function'?storyBook5(s):'')+(typeof echoBoard43==='function'?echoBoard43(s):'');
 const region=sagaRegion(s);
 const earlier=acceptedGuides161(s).filter(g=>g.order&&g.r!==region).map(g=>jobButton41(s,g)).join('');
 const projects=(typeof lampJournal11==='function'?lampJournal11(s):'')+(typeof fieldbook5==='function'?fieldbook5(s):'')+jobsBoard41(s,region);
 const group=(name,title,content)=>content?'<details class="'+name+'15 group15" open><summary>'+title+'</summary>'+content+'</details>':'';
 const board=guardOffers161(s)+group('projects','Projects',projects)+group('nearby','Nearby stories',nearby)+recent;
 const index=earlier?'<section class="earlier161">Other provinces'+earlier+'</section>':'';
 const focusSide=sideKeys161.includes(active);
 const locked161=sideKeys161.filter(k=>questGuide(s,k).lock);
 const side='<details class="sideQuests" '+(focusSide?'open':'')+'><summary>Side quests</summary>'+sideKeys161.filter(k=>!locked161.includes(k)).map(track).join('')+'</details>'+
  (locked161.length?'<details class="offer161 locked161"><summary>Locked · '+locked161.length+'</summary>'+locked161.map(track).join('')+'</details>':'');
 const seals=(value,max)=>'<div class="sealTrack">'+Array.from({length:max},(_,i)=>'<b class="'+(value>i?'etched':'')+'"></b>').join('')+'</div>';
 if(!q){
  const r=sagaRegion(s),book=s.saga.books[r],a=sagaNext(s);
  return '<div class="folio">'+tabs161()+questNote(s)+pinStrip41(s)+'<small>'+sagaBooks[r].name+' · '+book.story+'/8</small>'+seals(book.story,8)+track('main')+'<h3>'+a.text+'</h3><p>'+a.detail+'</p>'+
   index+side+board+'</div>';
 }
 const goals=journalGoals(s),current=goals.findIndex(g=>!g[2]);
 const clues=['The river carried off our timber.','Silver bells in the pines.','A blade for winter. Bread for the guard.','Listen to the monks at Amber Pass.','Each keepsake comes from a different wild land.','The northern watch has gone dark.','The guard needs eyes and swift feet.','The guard’s spears broke against stone.','A scarlet cloak at Cinder Gate.','Bring home the last wild keepsake.'];
 return '<div class="folio">'+tabs161()+questNote(s)+pinStrip41(s)+'<small class="chapter161">'+(n+1)+'/10 · '+q[0]+'</small>'+seals(n+Number(!!complete()),10)+
 '<div class="chronicle">'+(typeof illumination8==='function'?illumination8(n):'')+'</div>'+track('main')+
 (goals.length>1?goals.map(([pic,label,done],i)=>i===current&&pic!=='map'&&!complete()?'':'<div class="journalGoal">'+icon(pic)+label+'<b>'+(done||complete()?'✓':'0/1')+'</b></div>').join(''):'')+
 (complete()?cta('claim',icon('chest')+'Claim reward · +45 XP'):'<div class="spoils chapterGifts15">'+icon('chest')+'<span>On completion</span>'+prices(q[5])+'<b>+45 XP</b></div>')+index+side+board+
 (n===9&&pendingRestoration(s).wood?'<details><summary>Restoration grant</summary>'+prices(pendingRestoration(s))+'</details>':'')+
 '<details class="chapterDetails260"><summary>Story</summary><p class="inscription">'+clues[n]+'</p><p>'+q[2]+'</p></details></div>';
}
function briefing(id){
 const [name,lore,pic,req]=zones[id];if(state.chapter<req)return;
 const objective=['Pack leader','The sealed choir','Frozen beacon','Orrek'][id];
 panel(name,pic,routeTag('zone:'+id)+'<div class="tierLine">'+objective+' <b>'+icon('steel')+' +'+(id+1)+' steel</b></div>'+
  '<div class="kit">'+icon('heart')+health(state)+icon('sword')+power(state)+icon('potion')+state.potion+'</div>'+
  cta('zone:'+id,icon('map')+'Travel')+
  '<details class="fold"><summary>Rumors</summary><p>'+lore+'</p>Clear all seven rooms and both guards for 15 timber and 15 stone.</details>',false);
}
function routeMap(j){return adventureChart(j)}
function roomObjective(j){
 if(j.rule280)return starHint280(j).text;
 if(j.step270)return stepHint270(j).text;
 if(j.cleared)return j.trial&&!j.medal?'Explore all seven rooms':'Secured';
 const foe=threat(j),boss=foe&&bossName41(j,foe);
 return boss?'Defeat '+boss:j.legend&&!j.tracked?'Follow the tracks':!j.rune?'Find the brass key':missionTitle41(j);
}
function mapPanel(){
 if(state.journey?.saga)return sagaMap(state.journey);
 const j=state.journey;
 const bonus=j.oath?(j.broken?'Oath broken · Base reward only':oaths[j.id][1]):{guard:'Ward · 30% less enemy damage',steel:'Keen edge · +7 damage',forage:'Forager · +3 per harvest'}[j.boon]||'Visit a camp to choose a blessing.';
 panel(j.legend?'Pale King':zones[j.id][0],'map','<div class="rank">'+(j.trial?'Trial '+j.trial:zones[j.id][0])+' · '+visited(j)+'/7 rooms · '+(j.rune?'Key found':'No key')+'</div>'+ 
 routeMap(j)+trailList161(state,j)+(j.branch10?'<p class="small">'+branchResult10(j)+'</p>':branchOptions10(state,j).length?cta('approach10',icon('map')+'Inspect crossing',''):'')+(j.step270?'<h3>'+stepTitle270(j)+'</h3>':missionSteps(j))+lootMark41(j)+'<p class="small">'+bonus+'</p><h3>Quest</h3><p>'+roomObjective(j)+'</p>'+
 findBadge(j.fieldFind)+'<div class="kit">'+icon('sword')+(power(state)+(j.tracked?5:0)+(j.boon==='steel'?7:0)+(j.fieldFind==='armory'?3:0))+icon('potion')+state.potion+' · '+j.xp+' XP</div>'+prices(j.loot)+cta('close','Resume')+cta('leave','Return to town',''),false);
 bindAdventureChart(j);
}
function campPanel(){
 panel('The firekeeper','fire','<h3>One blessing per run</h3>'+
 row('pledge:steel','sword','Edge','Attack '+power(state)+' → '+(power(state)+7))+row('pledge:guard','shield','Ward','Heal '+(health(state)-state.journey.hp)+' HP · 30% less damage')+row('pledge:forage','wood','Forage','+3 per harvest'),false);
}
function roomDoor(d){
 const j=state.journey,why=barred(j,d);
 if(why)return toast(why);
 closePanel();goal={...gateAt(d),door:d};tone(294,.15);
}
function enterRoom(d){
 const j=state.journey;
 const automated10=autoGather?.run,crossing=keepExit42(j,d);
 if(!passage(j,d))return;
 startCross42(crossing);
 const moving=stickId!=null&&hud.querySelector('.stick')?.hasPointerCapture(stickId)||keys.size;
 if(moving){stopGather();goal=null;buttonHeld=false;attackId=null;secondary.clear()}
 else cancelControls();
 focus={x:0,z:0};
 convoy(state);const medal=j.rule280?tickTrial280(state):awardTrial(state);save();rebuild();
 if(moving){watchControls();makePins();fieldHUD()}else screen();
 showCross42(crossing);
 if(!automated10&&modal.hidden&&typeof firstDuel10==='function')firstDuel10(j);
 if(medal){fanfare();toast(j.rule280?'Trial star earned':'All seven rooms · Trial star earned')}tone(220,.24,'triangle');tone(330,.27,'sine',.09);

}
function doorMarkers(j){
 for(const d of Object.keys(current(j).exits)){
  if(!visiblePassage(j,d))continue;
  const el=document.createElement('button');
  el.className='gate';el.dataset.do='door:'+d;
  el.setAttribute('aria-label',compass[d]+' passage');
  const [x,z]=cardinal[d];
  pins.append(el);pinList.push({el,n:{x:x*5.35,z:z*5.35},y:.24,door:true});
 }
}
function updateRoomHUD(j){
 const a=directionHint(j),bar=document.querySelector('.area'),msg=bar.querySelector('span');
 const cue=j.oath?(j.broken?'Oath broken':j.counter>0?'Counter!':oaths[j.id][0]):'';
 const title=bar.querySelector('strong');
 const caption=j.rule280?'★ '+j.trial+' · '+starRoute280(j)[0]:j.step270?(j.stepWon270?stepTitle270(j):zones[j.id][0]+' · Level '+j.step270):trailCaption161(j,cue||(j.legend?'Pale King':j.saga?sagaBooks[j.saga.region].name:zones[j.id][0])+' · '+visited(j)+'/'+Object.keys(j.rooms).length);
 if(title.textContent!==caption){title.textContent=caption;hudBounds=null}
 if(j.saga)sagaCircuitHUD(j);
 const task=combatCue(j)||(j.rule280||j.step270?a.text:j.saga&&current(j).circuit&&sagaCircuitProgress(current(j))<6?'Gate · Gold → ★ · '+sagaCircuitProgress(current(j))+'/6':
  j.cleared&&j.trial&&!j.medal?a.text:j.cleared?secured41(j):j.saga?(a.d?a.text.split(' · ').slice(1).join(' · '):a.op==='sagaCross'?'Choose next road':a.text):
  roomObjective(j));
 if(msg.textContent!==task){msg.textContent=task;hudBounds=null}
 const stamp=j.room+':'+a.op+':'+!!threat(j);
 if(bar.dataset.stamp!==stamp){bar.dataset.stamp=stamp;makePins()}
}
function privacyPanel(){
 panel('Privacy','shield','<p>Offline guest · This build stores your kingdom, recent trips, settings and recovery copies locally. No online account, ads, analytics SDK or tracking. Support opens separately in your browser. No save or diagnostics are attached.</p><p>New game resets progress. Clearing app storage removes local saves. Exported codes and clipboard copies are separate. Keep them private.</p>'+support151()+'<h3>Credits</h3><p>Music and effects · Sound<br>Weather · Procedural synthesis<br>Three.js · MIT<br>Cinzel and Nunito · SIL Open Font License</p>'+cta('licenses','Read licenses',''));
}

function showLicenses(){document.querySelector('.legal').textContent="The MIT License\n\nCopyright © 2010-2023 three.js authors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in\nall copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN\nTHE SOFTWARE.\n\nCopyright 2020 The Cinzel Project Authors (https://github.com/NDISCOVER/Cinzel)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded,\nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n\nCopyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito) Nunito-Italic[wght].ttf: Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded,\nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n"}
function townFocus(){
 const target=siteTarget260(state);
 const b=target||state.town[0];
 const tag=document.createElement('button');
 const cap=lockReason(state,b.t,b.l);
 const ready=!cap&&state.domain.bars>=refineNeeded(b)&&canPay(state,price(b.t,b.l));
 tag.className='banner'+(target?' active questSite260':'');
 tag.dataset.do='inspect:'+state.town.indexOf(b);
 tag.setAttribute('aria-label','Manage '+structures[b.t][0]+' level '+b.l);
 tag.innerHTML=(target?glyph('crown'):'')+'<em class="nameplate151"><span>'+b.l+'</span>'+structures[b.t][0]+(ready?'<b>↑</b>':'')+'</em>';
 if(typeof portrait190==='function')tag.querySelector('.nameplate151').insertAdjacentHTML('beforeend',portrait190(state,b.t));
 pins.append(tag);pinList.push({el:tag,n:b,y:b.t==='keep'?5.92:3.17,banner:true});
}
function captureVitals(j){
 const h=health(state);
 const values={health:j.hp+' / '+h,dose:'Heal ×'+state.potion,roll:j.roll>0?j.roll.toFixed(1):'Dodge'};
 for(const key in values)if($(key).textContent!==values[key])$(key).textContent=values[key];
 const pct=j.hp/h*100+'%';if($('life').style.width!==pct)$('life').style.width=pct;
}

// One marker on the next relevant control. Never change focus or open a panel.
function lead17(){
 const s=state,g=activeQuest(s);
 let action='';
 if(townEditor){
  const e=townEditor;
  if(e.page!=='build'||e.offer||g.key!=='main'||s.chapter!==0)return;
  if(placement)action=placement.t==='mill'?'put':'';
  else if(e.undo.length&&(lvl(s,'mill')||booked16(s,'mill')))action='doneBuild';
  else if(!lvl(s,'mill')&&!booked16(s,'mill'))action='plan:mill';
 }else if(g.ready)action='quest';
 else if(g.areas?.length||g.tool)action='travel';
 else if(g.key==='main'){
  const op=nextStep(s).op.split(':')[0];
  if(g.where?.startsWith('Work'))action='jobs16';
  else if(op==='plan')action='build';
  else if(op==='smith')action='catalog';
 }
 if(!action)return;
 const el=hud.querySelector('.nav [data-do="'+action+'"],.cityServices [data-do="'+action+'"],.workshop [data-do="'+action+'"]');
 if(el&&!el.disabled)el.classList.add('guide17');
}
function lesson17(s){
 if(s.domain.known.length||s.domain.ink<1||s.jobs16?.queue.some(j=>j.kind==='study'))return '';
 const text=lvl(s,'academy')?'Research › Seed bank · Baker +1 food per win':booked16(s,'academy')?'Academy underway · Research next':'Build › Lore › Academy';
 return '<div class="lesson17">'+icon('codex')+'<span>First discovery · '+text+'</span></div>';
}
