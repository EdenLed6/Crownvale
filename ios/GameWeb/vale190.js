'use strict';
// A single survey site per seeded surface. Never store a discovered map coordinate.
const pieces190=[
 ['Stag whistle','Its last note summons the miller’s missing hounds.'],
 ['Firefly flask','Under moonlight a second trail glows in the glass.'],
 ['Bone crampon','Scratched inside is the name of a child guide.'],
 ['Glass rose','The potter hid his kiln mark under the last petal.'],
 ['Amber dial','It tells the tide on a plain of sand.'],
 ['Reed crown','The marsh elected its ferrymen by lot.'],
 ['Salt compass','Its needle turns toward the lost quay.'],
 ['Silver tally','Every cut records a miner who reached daylight.'],
 ['Sun lens','Hold it over water and a buried tower appears.'],
 ['Painted brick','A thumbprint outlived the palace.'],
 ['Raven glove','The enemy sent letters home on our birds.'],
 ['Marble key','It fits the lock on an empty grave.'],
 ['Gate seal','Two rival houses struck it with a single die.'],
 ['Shepherd’s bell','A knot of red wool still muffles the clapper.'],
 ['Flood gauge','The oldest waterline lies above today’s roofs.'],
 ['Silk vane','The first sky pilots mapped winds in thread.'],
 ['Seed locket','A thorn has split its silver hinge.'],
 ['Truce pennant','Both captains signed in charcoal.'],
 ['Oak spindle','The giant’s loom once wove sails for river boats.'],
 ['Empty circlet','Its stones were sold to feed the city.']
];
const sites190=new WeakMap();
function digSite190(j){
 if(!j||j.wild!=='expanse'||j.expanse==null||j.under43||j.deep6?.below||!j.grid)return -1;
 if(!sites190.has(j)){
  const {list,dist}=fieldFlood(j.grid,fieldId(0,12));
  const choices=list.filter(k=>dist[k]>=7&&adj23(k).filter(a=>j.grid[a]).length>=2);
  const pool=choices.length?choices:list.slice(1);
  sites190.set(j,pool[(Math.imul(j.seed,31)+j.expanse*97>>>0)%pool.length]??-1);
 }
 return sites190.get(j);
}
function digTarget190(j){return ((Math.imul(j.seed,16807)+j.expanse*19)>>>0)%12}
function validVale190(s){
 const a=s.relics190,d=s.journey?.dig190;
 const notes=s.diary190;
 if(notes!==undefined&&(!Array.isArray(notes)||notes.length>6||!notes.every(n=>Array.isArray(n)&&n.length===6&&n[2]<=n[3]&&n.every((v,k)=>Number.isSafeInteger(v)&&v>=0&&v<=[Number.MAX_SAFE_INTEGER,2,24,24,24,20][k]))))return false;
 if(a!==undefined&&(!Number.isInteger(a)||a<0||a>=1048576))return false;
 if(d===undefined)return true;
 const j=s.journey;
 return j.wild==='expanse'&&!j.under43&&Number.isInteger(j.expanse)&&!!pieces190[j.expanse]&&Array.isArray(d)&&d.length>0&&d.length<=5&&new Set(d).size===d.length&&d.every(n=>Number.isInteger(n)&&n>=0&&n<12)&&!d.slice(0,-1).includes(digTarget190(j));
}
function hasPiece190(s,j){return !!(s.relics190&(1<<j.expanse))}
function atSite190(s,j){
 const k=digSite190(j);
 return k>=0&&!hasPiece190(s,j)&&!j.road&&j.hp>0&&j.fog?.[k]&&dist(j,fieldPoint(k))<3.6&&bestiarySight(j,fieldPoint(k));
}
function digHit190(s,j,n){
 if(!atSite190(s,j)||!Number.isInteger(n)||n<0||n>11)return false;
 const d=j.dig190||[];
 if(d.length>=5||d.includes(digTarget190(j))||d.includes(n))return false;
 j.dig190=d.concat(n);return true;
}
function digBody190(j){
 const d=j.dig190||[],t=digTarget190(j);
 if(d.includes(t))return '<strong>'+icon('gem')+pieces190[j.expanse][0]+'</strong><small>Return alive · +45 XP</small>';
 if(d.length===5)return '<strong>Soil collapsed</strong><small>Try again next visit</small>';
 const cells=Array.from({length:12},(_,i)=>{
  const used=d.includes(i),x=Math.sign(t%4-i%4),y=Math.sign(Math.floor(t/4)-Math.floor(i/4));
  const arrow=['↖','↑','↗','←','','→','↙','↓','↘'][4+y*3+x];
  return '<button type="button" '+(used?'disabled':'data-do="dig190:'+i+'"')+' aria-label="Plot '+(i+1)+(used?' '+arrow:'')+'">'+(used?arrow:'✧')+'</button>';
 });
 return '<strong>'+icon('gem')+'Buried relic · '+(5-d.length)+' digs</strong><small>Tap soil · Follow the arrows</small><div class="earth190">'+cells.join('')+'</div>';
}
function digCard190(s,j){
 if(j.dig190?.includes(digTarget190(j))||atSite190(s,j))return '<section class="dig190">'+digBody190(j)+'</section>';
 const k=digSite190(j);
 return k>=0&&!hasPiece190(s,j)&&j.fog[k]?'<small class="clue190">✧ Buried relic · Approach the gold star</small>':'';
}
function excavation190(j,arg){
 const box=modal.querySelector('.dig190');
 if(!j||modal.hidden||!box||!/^([0-9]|1[01])$/.test(arg)||!digHit190(state,j,+arg))return;
 save();box.innerHTML=digBody190(j);soundCue(+arg===digTarget190(j)?'gear':'tap');
}
function returnVale190(s,j,fell){
 if(fell||j.hp<=0||j.road||j.under43||j.wild!=='expanse'||!pieces190[j.expanse]||!j.dig190?.includes(digTarget190(j))||hasPiece190(s,j))return '';
 s.relics190=(s.relics190||0)|(1<<j.expanse);
 const [name,lore]=pieces190[j.expanse],set=15<<(4*Math.floor(j.expanse/4)),full=(s.relics190&set)===set;
 s.xp+=45;if(full){s.steel+=5;s.seals+=2}
 return '<div class="haul174">'+icon('gem')+name+' · +45 XP'+(full?' · Set complete · +5 steel · +2 seals':'')+'<small>'+lore+'</small></div>';
}
function museum190(s){
 if(!s.relics190)return '';
 const cards=pieces190.flatMap(([name,lore],i)=>hasPiece190(s,{expanse:i})?['<article>'+icon(regions23[i].pic)+'<strong>'+name+'</strong><small>'+regions23[i].name+' · '+lore+'</small></article>']:[]);
 return '<details class="museum190"><summary>Recovered relics · '+cards.length+'/20</summary>'+cards.join('')+'</details>';
}
function digVisual190(s,j){
 const k=digSite190(j);if(k<0||hasPiece190(s,j))return;
 const p=fieldPoint(k),g=new T.Group(),y=j.land42?landRise42(j,p):0;
 for(let i=0;i<5;i++){const a=i*1.257;box3(g,i%2?0x725037:0xae8054,.44*Math.cos(a),.13,.44*Math.sin(a),.33,.22,.28)}
 cone(g,0xffcf4a,0,.44,0,.24,.72);const obj=bake(g,false);obj.position.set(p.x,y,p.z);root3.add(obj);
 return t=>{obj.visible=!!j.fog[k]&&dist(j,p)<sight(j)&&!j.dig190?.includes(digTarget190(j));if(obj.visible)obj.rotation.y=t*.8};
}
function digChart190(el,j,mini){
 const k=digSite190(j);
 if(mini)el.closest('button')?.classList.toggle('spark190',!!atSite190(state,j)&&!j.dig190?.includes(digTarget190(j)));
 if(k<0||!j.fog[k]||hasPiece190(state,j)||j.dig190?.includes(digTarget190(j))||!trailCharts.get(j)?.map)return;
 const {pos}=trailCharts.get(j).map,[x,y]=pos(fieldPoint(k)),[px,py]=pos(j),c=el.getContext('2d');
 c.save();if(mini){c.translate(160,160);c.scale(2.55,2.55);c.translate(-px,-py)}
 c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2.6:7;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}
 c.closePath();c.strokeStyle='#633210';c.lineWidth=2;c.stroke();c.fillStyle='#ffe066';c.fill();c.restore();
}

function skyline190(i){
 const [sky,far,near,sun]=[
 ['#69afb0','#426b75','#193d40','#ffdf9e'],['#b28bc2','#765579','#332841','#ffe5c6'],
 ['#8bb2d8','#597b96','#27485c','#fff3c2'],['#f09765','#a44e47','#492637','#ffe291'],
 ['#e7b863','#bb7043','#5f423a','#ffefae'],['#75b7a1','#477c74','#233a40','#ffe2a4'],
 ['#69abc6','#4b708f','#234560','#fff1c0']
 ][i%7];
 const shape=i%7,rock=[2,3,6].includes(shape),woods=[0,1,5].includes(shape);
 const mountain=rock?'M0 62L69 17 94 37 143 7 193 48 245 21 310 56 360 33V90H0Z':'M0 53Q66 5 151 46T293 37L360 23V90H0Z';
 const tower=(x,y,w)=>'<path transform="translate('+x+' '+y+') scale('+w+')" fill="'+near+'" d="M0 39V0H18V39ZM-3 0L9 -20 21 0Z"/><path fill="'+sun+'" d="M'+(x+6*w)+' '+(y+5*w)+'h3v7h-3z"/>';
 const line=Array.from({length:13},(_,n)=>{
  const x=n*29,h=8+(i*17+n*13)%24,y=69-h;
  if(woods||shape===2)return '<path fill="'+near+'" d="M'+x+' '+y+'l-8 15h4l-10 16h28l-10 -16h4Z"/>';
  if(shape===6)return '<path fill="'+near+'" d="M'+x+' '+(y+13)+'l-14 14 28 0Z"/>';
  return '<rect fill="'+near+'" x="'+x+'" y="'+(y+12)+'" width="23" height="36"/>';
 }).join('');
 return '<svg class="sky190" aria-hidden="true" viewBox="0 0 360 80" preserveAspectRatio="xMidYMid slice">'+
  '<path fill="'+sky+'" d="M0 0h360v80H0z"/><circle fill="'+sun+'" r="17" cx="'+(216+(i*13)%50)+'" cy="29"/><path fill="'+far+'" d="'+mountain+'"/>'+
  (shape===2?'<path fill="#e4eee8" d="M105 30L143 7 175 34 146 23 139 31 135 20Z"/>':'')+
  '<path stroke="'+near+'" stroke-width="1.5" fill="none" d="M169 19q4 -3 8 2q3 -5 8 -4M192 12q3 -3 6 1q2 -3 6 -3"/>'+
  line+tower(274,36,.93)+tower(292,26,1.2)+tower(314,39,.83)+'<path d="M0 65Q94 44 163 67T360 53V80H0Z" fill="'+near+'"/></svg>';
}
function itinerary190(parent,g,j){
 const sheet=parent.querySelector('[data-destination]'),body=sheet?.querySelector('.atlasScroll91');
 if(!body)return;
 sheet.classList.add('itinerary190');
 const region=j.expanse??(j.wild?5:1),head=sheet.querySelector('.worldHead');
 // Keep the first and last navigation buttons in their grid slots.
 head.querySelector('h2').insertAdjacentHTML('afterbegin',skyline190(region));
 const unrelated=body.querySelector(':scope>.questList161 .else161');
 if(unrelated&&unrelated.textContent.includes('Travel optional')){
  const row=unrelated.closest('.questList161');
  if(row.children.length===1){row.classList.add('townElse190');body.append(row)}
 }
 const offer=body.querySelector('button.offer209'),reward=body.querySelector('.pay11');
 if(offer&&reward){
  (body.querySelector('.why11')||reward).after(offer);
  offer.querySelector('small')?.prepend('Side path · ');
 }
 const extra=body.querySelector(':scope>.cargo14');
 if(extra){
  const fold=document.createElement('details');fold.className='take190';
  fold.innerHTML='<summary>'+icon('bag')+'Supplies on clear</summary>';extra.before(fold);fold.append(extra);
 }
 if(j.expanse!=null&&!j.under43&&typeof treaty209==='function'){
  const target=body.querySelector('.pay11')||body.firstElementChild;
  target?.insertAdjacentHTML('afterend',treaty209(state,j.expanse));
 }
 if(typeof tripLabel219==='function')tripLabel219(sheet,j);
 const chosen=body.querySelector('.riskLevels');
 if(chosen&&body.querySelector('.danger15'))chosen.setAttribute('aria-label','Danger level and additional ore');
}
function course190(root){
 const stamp=root.querySelector('.chapter161');
 (stamp||root.firstElementChild)?.classList.add('course190');
 if(stamp)stamp.insertAdjacentHTML('afterbegin',icon('crown'));
 for(const e of root.querySelectorAll('.journalGoal'))e.classList.add('next190');
}
function townSkin190(){
 const b=hud.querySelector('.quest');
 if(!b)return;
 b.classList.add('ribbon190');
 const t=b.querySelector('.tracking'),g=activeQuest(state);
 if(t&&g.key==='main'&&story[state.chapter]){
  const ratio=String(g.progress).match(/(\d+)\/(\d+)/);
  if(ratio)t.style.setProperty('--steps190',(100*ratio[1]/Math.max(+ratio[2],1))+'%');
 }
}

function portrait190(s,t){
 if(typeof people190==='undefined')return '';
 const i=people190.findIndex(p=>p.site===t);if(i<0)return '';
 const p=people190[i],bond=s.citizens190?.[i];
 const skin=['#bc7851','#f4c18d','#9c6349','#efad77','#8b5440','#f4ba86','#d0986a','#754230'][i];
 const hair=['#612b2a','#513137','#342539','#aa6836','#322d40','#7b4230','#745765','#342835'][i];
 return '<svg aria-hidden="true" class="portrait190" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="'+p.hue+'" stroke="#ffd481" stroke-width="2"/><path fill="#241d31" d="M7 35q13-19 30 0q-14 13-30 0"/><path fill="#e8c981" d="M13 29l9 10 9-10-9 4z"/><path fill="'+skin+'" d="M12 14h20v8q-1 9-10 10-9-2-10-10z"/><path fill="'+hair+'" d="'+(i%2?'M10 23Q5 4 23 5q14 1 11 19l-6-10q-9 5-15 3z':'M10 25Q6 3 23 6q13-1 11 19L27 13l-2 6-7-5-5 9z')+'"/><path stroke="#271928" stroke-width="2.5" d="M18 21v3m8-3v3"/><path d="M20 27q2 2 5 0" stroke="#66312c" stroke-width="1.4" fill="none"/>'+(bond?.ready?'<circle cx="35" cy="8" r="7" fill="#a02a22" stroke="#ffe39e"/><path stroke="white" stroke-width="2" d="M35 4v5m0 1v2"/>':'')+'</svg>';
}
function reflect190(s,rating){
 const m=Math.floor((s.activeMs||0)/60000),a=s.diary190??=[];
 if(a.at(-1)?.[0]===m)a.pop();
 const visits=s.recent189||[],unique=new Set(visits.map(v=>v.split('/')[0])).size;
 a.push([m,rating,unique,visits.length,(s.citizens190||[]).reduce((n,f)=>n+f.vows.length,0),pieces190.filter((_,expanse)=>hasPiece190(s,{expanse})).length]);
 if(a.length>6)a.shift();
}
function reflection190(s){
 const a=s.diary190?.at(-1);
 const next=[1,10,25,50,100,200].find(n=>n*3600000>(s.activeMs||0));
 return '<small>'+(a?a[2]+' places in '+a[3]+' trips · '+a[4]+' promises · '+a[5]+' relics':'Rate a visit to record recent variety')+(next?' · Next review '+next+'h':'')+'</small>';
}
