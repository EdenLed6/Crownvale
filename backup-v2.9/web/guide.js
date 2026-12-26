'use strict';
function nextStep(s){
 const q=story[s.chapter],i=s.chapter;
 const step=(text,op,pic,c,why)=>({text,op,pic,c,why});
 const build=t=>step('Build a '+structures[t][0].toLowerCase(),'plan:'+t,structures[t][1],price(t,0),structures[t][3]);
 const upgrade=t=>step('Upgrade '+structures[t][0]+' to '+(lvl(s,t)+1),'inspect:'+s.town.findIndex(b=>b.t===t&&b.l===lvl(s,t)),'build',price(t,lvl(s,t)),t==='keep'?'Raise the level cap across the kingdom.':'Unlock the next rank of weapons and armor.');
 const forge=()=>step('Forge sword rank '+(s.blade+1),'smith','sword',craftCost(s,'blade'),'+6 damage on every strike.');
 if(!q){const a=sagaNext(s);return step(a.detail,'sagas','map',null,a.text)}
 if(q[4](s))return step('Claim chapter '+(i+1)+' reward','claim','chest',null,'Take your supplies and reveal the next chapter.');
 switch(i){
  case 0:return build('mill');
  case 2:return !lvl(s,'forge')?build('forge'):!s.blade?forge():build('granary');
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
function questDetail(){
 const s=state,q=chapter(),n=s.chapter,side='<details><summary>Side tales</summary><p>'+icon('heart')+'Moon tablets '+(s.moon?'✓':'○')+'</p><p>'+icon('wolf')+'Pale King '+(s.hunts?'✓ '+s.hunts:'○')+'</p><p>'+icon('crown')+'Bell trials '+starTotal(s)+'/12</p></details>';
 const seals=(value,max)=>'<div class="sealTrack">'+Array.from({length:max},(_,i)=>'<b class="'+(value>i?'etched':'')+'"></b>').join('')+'</div>';
 if(!q){
  const r=sagaRegion(s),book=s.saga.books[r],a=sagaNext(s);
  return '<div class="folio"><small>Chronicles · '+a.chapter+'/96</small>'+seals(book.story,8)+'<h3>'+a.text+'</h3><p>'+a.detail+'</p>'+
   ['bond','city','trial','contract'].map(k=>'<p>'+icon(sagaPics[k])+sagaLabels[k]+' '+book[k].length+'/'+sagaCounts[k]+'</p>').join('')+side+'</div>';
 }
 const goals=[
  [['wood','A working sawmill',lvl(s,'mill')]],
  [['wolf','Defeat the pack leader',s.alpha]],
  [['sword','Sword I',s.blade],['food','A granary',lvl(s,'granary')]],
  [['brassKey','Break the four seals',s.seals]],
  [['stone','A quarry',lvl(s,'quarry')],['crown','Highkeep II',lvl(s,'keep')>=2]],
  [['fire','Rekindle the braziers',s.fire]],
  [['shield','A watchtower',lvl(s,'tower')],['wolf','Stables',lvl(s,'stable')]],
  [['sword','Sword II',s.blade>=2]],
  [['helm','Defeat Orrek',s.boss]],
  [['crown','Highkeep III',lvl(s,'keep')>=3]]
 ][n];
 if((n===4||n===9)&&lvl(s,'keep')<(n===4?2:3)){
  const total=n===4?2:3,found=landTotal(s);
  goals.splice(goals.length-1,0,['map','Wild keepsakes · '+found+'/'+total,found>=total]);
 }
 const clues=['The river carried off our timber.','Silver bells in the pines.','A blade for winter. Bread for the guard.','Listen to the monks at Amber Pass.','The old wall needs stone.','The northern watch has gone dark.','The guard needs eyes and swift feet.','The guard’s spears broke against stone.','A scarlet cloak at Cinder Gate.','Raise the crown above the valley.'];
 return '<div class="folio"><small>Chapter '+(n+1)+' / 10</small>'+seals(n+Number(!!complete()),10)+
 '<div class="chronicle"></div><p class="inscription">'+clues[n]+'</p>'+
 goals.map(([pic,label,done])=>'<div class="journalGoal">'+icon(pic)+label+'<b>'+(done||complete()?'✓':'○')+'</b></div>').join('')+
 '<div class="spoils">'+prices(q[5])+'<b>45 XP</b></div>'+
 (complete()?cta('claim',icon('chest')+'Claim reward'):'')+
 (n===9&&pendingRestoration(s).wood?'<details><summary>Restoration grant</summary>'+prices(pendingRestoration(s))+'</details>':'')+
 '<details><summary>Story</summary><p>'+q[2]+'</p></details>'+side+'</div>';
}
function briefing(id){
 const [name,lore,pic,req]=zones[id];if(state.chapter<req)return;
 const objective=['Pack leader','The sealed choir','Frozen beacon','Orrek'][id];
 panel(name,pic,routeTag('zone:'+id)+'<div class="tierLine">'+objective+' <b>'+icon('steel')+' +'+(id+1)+' steel</b></div>'+
  '<div class="kit">'+icon('heart')+health(state)+icon('sword')+power(state)+icon('potion')+state.potion+'</div>'+
  cta('zone:'+id,icon('map')+'Travel')+
  '<details class="fold"><summary>Rumors</summary><p>'+lore+'</p>Clear all seven rooms and both guards for 15 timber and 15 stone.</details>',false);
}
function routeMap(j){
 const here=current(j),rows=Object.values(j.rooms),left=Math.min(...rows.map(r=>r.gx)),top=Math.min(...rows.map(r=>r.gy));
 let cells='';
 for(const [k,r] of Object.entries(j.rooms)){
  const edge=Object.values(here.exits).includes(k),d=Object.keys(here.exits).find(d=>here.exits[d]===k);
  if(!r.seen&&!Object.values(r.exits).some(t=>j.rooms[t].seen))continue;
  const label=k===j.room?'You':r.seen?'●':'?';
  const tile=btn(edge?'door:'+d:'status',label,'cell '+(k===j.room?'you':r.seen?'known':'fog'),label,!edge);
  cells+='<div style="grid-area:'+(r.gy-top+1)+' / '+(r.gx-left+1)+'">'+tile+'</div>';
 }
 return '<div class="mapgrid" style="grid-template-columns:repeat('+(Math.max(...rows.map(r=>r.gx))-left+1)+',1fr);grid-auto-rows:49px">'+cells+'</div>';
}
function mapPanel(){
 if(state.journey?.saga)return sagaMap(state.journey);
 const j=state.journey,h=directionHint(j);
 const bonus=j.oath?(j.broken?'Oath broken · Base reward only':oaths[j.id][1]):{guard:'Ward · 30% less enemy damage',steel:'Keen edge · +7 damage',forage:'Forager · +3 per harvest'}[j.boon]||'Visit a camp to choose a blessing.';
 panel(zones[j.id][0],'map','<div class="rank">'+(j.trial?'Trial '+j.trial:zones[j.id][0])+' · '+visited(j)+'/7 rooms · '+(j.rune?'Key found':'No key')+'</div>'+ 
 routeMap(j)+'<p class="small">'+bonus+'</p><h3>Quest</h3><p>'+(complete()?'Reward waiting in town':chapter()?.[1]||'The kingdom is restored')+'</p>'+
 '<div class="kit">'+icon('sword')+(power(state)+(j.tracked?5:0)+(j.boon==='steel'?7:0))+icon('potion')+state.potion+' · '+j.xp+' XP</div>'+prices(j.loot)+cta('close','Resume')+cta('leave','Return to town',''),false);
}
function campPanel(){
 panel('The firekeeper','fire','<h3>One blessing per run</h3>'+
 row('pledge:steel','sword','Edge','+7 attack')+row('pledge:guard','shield','Ward','Full heal · 30% less damage')+row('pledge:forage','wood','Forage','+3 per harvest'),false);
}
function roomDoor(d){
 const j=state.journey,why=barred(j,d);
 if(why)return toast(why);
 closePanel();goal={...gateAt(d),door:d};tone(294,.15);
}
function enterRoom(d){
 const j=state.journey;
 if(!passage(j,d))return;
 cancelControls();focus={x:0,z:0};zoom=1;
 convoy(state);const medal=awardTrial(state);save();rebuild();screen();if(medal){fanfare();toast('All seven rooms · Trial star earned')}tone(220,.24,'triangle');tone(330,.27,'sine',.09);
 canvas.classList.remove('unveil');void canvas.offsetWidth;canvas.classList.add('unveil');
}
function doorMarkers(j){
 const r=current(j);
 for(const [d,key] of Object.entries(r.exits)){
  const room=j.rooms[key],lock=!!barred(j,d)&&room.seen;
  const label=lock?'Locked':room.seen?'●':'?';
  const el=document.createElement('button');
  el.className='gate '+(lock?'shut':'');
  el.dataset.do='door:'+d;el.setAttribute('aria-label',compass[d]+' · '+label);
  el.innerHTML='<b>'+({N:'↑',S:'↓',W:'←',E:'→'}[d])+'</b><span>'+label+'</span>';
  pins.append(el);pinList.push({el,n:gateAt(d),y:.3,door:true});
 }
}
function updateRoomHUD(j){
 const a=directionHint(j),bar=document.querySelector('.area'),msg=bar.querySelector('span');
 const cue=j.oath?(j.broken?'Oath broken':j.counter>0?'Counter!':oaths[j.id][0]):'';
 const title=bar.querySelector('strong');
 const choice=sagaCanDecide(j),caption=choice?'Tactics':cue||(j.saga?sagaBooks[j.saga.region].name:zones[j.id][0])+' · '+visited(j)+'/'+Object.keys(j.rooms).length;
 if(title.textContent!==caption)title.textContent=caption;
 if(j.saga)sagaCircuitHUD(j);
 const task=combatCue(j)||(j.saga&&current(j).circuit&&sagaCircuitProgress(current(j))<6?'Gate · Gold → ★ · '+sagaCircuitProgress(current(j))+'/6':
  j.cleared&&j.trial&&!j.medal?a.text:j.cleared?'Secured':j.saga?(a.d?a.text.split(' · ').slice(1).join(' · '):a.op==='sagaCross'?'Choose next road':a.text):
  j.legend&&!j.tracked?'Follow the tracks':!j.rune?'Find the brass key':j.legend?'Hunt the Pale King':'Find the sanctum');
 if(msg.textContent!==task)msg.textContent=task;
 const stamp=j.room+':'+a.op+':'+!!threat(j);
 if(bar.dataset.stamp!==stamp){bar.dataset.stamp=stamp;makePins()}
}
function privacyPanel(){
 panel('Privacy','shield','<p>Crownvale stores progress, settings and equipment on this device. The game has no account, ads, analytics SDK or tracking. No personal data is transmitted by the Android game.</p><p>New Game erases the local kingdom after confirmation. Clearing app data or uninstalling also removes local progress.</p><p>For privacy inquiries, use the developer contact in the Crownvale store listing.</p><h3>Credits</h3><p>Music, effects and ambience · Sound<br>Three.js · MIT<br>Cinzel and Nunito · SIL Open Font License</p>'+cta('licenses','Read licenses',''));
}

function showLicenses(){document.querySelector('.legal').textContent="The MIT License\n\nCopyright © 2010-2023 three.js authors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in\nall copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN\nTHE SOFTWARE.\n\nCopyright 2020 The Cinzel Project Authors (https://github.com/NDISCOVER/Cinzel)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded,\nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n\nCopyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito) Nunito-Italic[wght].ttf: Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded,\nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n"}
function townFocus(){
 const a=nextStep(state),isUpgrade=a.op.startsWith('inspect:');
 const b=state.town[isUpgrade?Number(a.op.split(':')[1]):a.op==='smith'?state.town.findIndex(b=>b.t==='forge'):0];
 const tag=document.createElement('button');
 const cap=lockReason(state,b.t,b.l);
 const ready=!cap&&state.domain.bars>=refineNeeded(b)&&canPay(state,price(b.t,b.l));
 tag.className='banner'+(isUpgrade||a.op==='smith'?' active':'');
 tag.dataset.do='inspect:'+state.town.indexOf(b);
 tag.setAttribute('aria-label','Manage '+structures[b.t][0]+' level '+b.l);
 tag.innerHTML='<span>'+b.l+'</span>'+structures[b.t][0]+(ready?'<b>↑</b>':'');
 pins.append(tag);pinList.push({el:tag,n:b,y:b.t==='keep'?5.92:3.17,banner:true});
}
function captureVitals(j){
 const h=health(state);
 const values={health:j.hp+' / '+h,dose:'Heal '+state.potion,roll:j.roll>0?j.roll.toFixed(1):'Dodge'};
 for(const key in values)if($(key).textContent!==values[key])$(key).textContent=values[key];
 const pct=j.hp/h*100+'%';if($('life').style.width!==pct)$('life').style.width=pct;
}
