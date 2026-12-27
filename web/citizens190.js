'use strict';
// A resident belongs to a trade, not a plot index. Duplicate shops share the same family story.
const people190=[
 ['keep','Iva','Steward','#2f7d86','crown','quest','gem',[
  ['The empty throne','Someone pressed my seal into wolf wax.','zone:0','Open court','Silent guard'],
  ['An ear at the gate','The witness saw a red banner in the smoke.',12,10,'Grant asylum','Call a trial'],
  ['Crown of names','The missing names were carved under a shield.',17,19,'Free council','Crown watch']]],
 ['farm','Perrin','Baker','#b66033','food','fire','wood',[
  ['The last loaf','My yeast has turned blue. Follow the flour sacks.','wild:wood','Feed the mill','Send bread'],
  ['The black harvest','A sister grows grain in the flooded fields.',5,0,'Plant rice','Store grain'],
  ['Wedding bells','She wants one final cake for the empty seats.',16,13,'Hold a feast','Save the seed']]],
 ['market','Nessa','Dyer','#9a4775','gold','gem','chest',[
  ['Drowned silk','My blue cloth washed up with a mark from home.','wild:coast','Sell the dye','Find the crew'],
  ['Salt and silver','A trader claims my pattern as his ransom.',4,6,'Trade cloth','Read the sail'],
  ['The cloud loom','Only a loom above the fog can match this thread.',15,8,'Teach guilds','Weave sails']]],
 ['tavern','Cato','Innkeeper','#9c503f','quest','food','gold',[
  ['No room at dawn','A girl left a bag beneath a cold hearth.',1,'Take her in','Find family'],
  ['The crooked key','The key opens a door no guest remembers.','zone:1',9,'Open a cellar','Seal the inn'],
  ['The guest book','Her real name is written under the water.',14,11,'Hide her name','Restore her name']]],
 ['forge','Oren','Founder','#536894','fire','sword','shield',[
  ['Iron promise','A mercenary returned a blade without its hilt.',3,'Recast steel','Forge a guard'],
  ['The broken mold','The mold holds a letter from the last smith.',7,2,'Arm a scout','Bar the pass'],
  ['Hammerfall','The old smith left a hammer as tall as a tower.',18,'zone:3','Build a press','Ring the bell']]],
 ['alchemist','Lys','Apothecary','#367868','potion','gem','heart',[
  ['Blue fever','The antidote grows where winter never ends.',2,'Heal riders','Keep samples'],
  ['The rash','The cure leaves a trail of bright petals.',16,5,'Grow a ward','Bottle it'],
  ['What the well remembers','The well reflects a face I thought I buried.',14,15,'Free the spring','Preserve tears']]],
 ['quarry','Rusk','Mason','#886342','stone','axe','chest',[
  ['A singing stone','The rock sings whenever a lantern goes out.',7,'Cut stairs','Carve a face'],
  ['Names in the dust','A name beneath the rock belongs to my father.',8,11,'Dig a tunnel','Make a shrine'],
  ['Last arch','An arch drawn in soot leads to a buried city.',9,18,'Raise an arch','Raise a tomb']]],
 ['archive','Edda','Archivist','#635388','quest','map','crown',[
  ['A map of smoke','One coast vanishes from the map every night.',6,'Publish it','Hide a route'],
  ['Crow prints','The tracks stop at a watch post with no doors.',10,12,'Warn the court','Watch the gate'],
  ['The last leaf','The final page bears the seal of a fallen house.',19,17,'Keep the law','Write a charter']]]
].map(([site,name,trade,hue,a,b,c,stories])=>({site,name,trade,hue,icons:[a,b,c],stories}));
const bondTitles190=['Stranger','Neighbor','Friend','Kin'];
const emptyBond190=()=>({found:0,ready:false,vows:''});
function validCitizens190(s){
 const rows=s.citizens190;
 if(rows===undefined)return true;
 return Array.isArray(rows)&&rows.length===people190.length&&rows.every(d=>d&&typeof d.vows==='string'&&/^[12]{0,3}$/.test(d.vows)&&
  Number.isInteger(d.found)&&d.found>=0&&d.found<=2&&typeof d.ready==='boolean'&&(!d.ready||d.found===2)&&(d.vows.length!==3||!d.found));
}
function task190(s,i){
 const p=people190[i],d=s.citizens190?.[i]||emptyBond190(),n=d.vows.length;
 if(!p||n===3)return null;
 const a=p.stories[n],branch=d.vows.endsWith('2')?1:0,dest=a[2+branch],key=typeof dest==='number'?'land:'+dest:dest;
 const first=(i+n+branch)%3,sequence=[first,(first+2-branch)%3];
 return {key,sequence,n,title:a[0],hint:a[1],choices:a.slice(-2),d};
}
function favors190(i,n){
 return [[['wood','stone'],['food','gold'],['gold','wood'],['food','stone'],['stone','gold'],['food','wood'],['stone','food'],['wood','gold']][i],
  ['ink','alloy'],['steel','potion']][n];
}
function favorAmount190(k){return goods.includes(k)?k==='gold'?3:6:1}
function favorText190(k){
 return icon(({alloy:'stone',ink:'gem'})[k]||k)+'+'+favorAmount190(k)+' '+({alloy:'ore',ink:'insight',steel:'steel',potion:'tonic'}[k]||k);
}
function advance190(s,i,op,value){
 const q=task190(s,i);
 if(!q||s.journey||!lvl(s,people190[i].site))return false;
 const d=q.d;
 if(op==='item'){
  if(d.ready||d.found>=2||value!==q.sequence[d.found])return false;
  s.citizens190??=people190.map(emptyBond190);
  s.citizens190[i].found++;
  return true;
 }
 if(op!=='gift'||!d.ready||![1,2].includes(value))return false;
 const k=favors190(i,q.n)[value-1];
 if(k==='ink')s.domain.ink++;else if(k==='alloy')s.domain.ore++;else s[k]=(s[k]||0)+favorAmount190(k);
 s.xp+=40+q.n*30;
 d.found=0;d.ready=false;d.vows+=String(value);
 return true;
}
function citizenGuides190(s){
 const list=[];
 (s.citizens190||[]).forEach((d,i)=>{
  if(d.found!==2||d.ready)return;
  const q=task190(s,i);
  list.push({key:'resident190_'+i,title:q.title,where:routeInfo(q.key,s).name,progress:'1/2',pic:'quest',areas:[q.key]});
 });
 return list;
}
function place190(key){
 return key.startsWith('land:')?'Surface':key.startsWith('wild:')?'Wild lands':'Dungeon';
}
function citizenPreview190(s,key){
 const blocked=key.startsWith('land:')&&typeof atlas23!=='undefined'&&atlas23.under43;
 const hint=blocked?'No credit · Surface only':place190(key)+' · Win and return';

 return (typeof fairPreview209==='function'?fairPreview209(s,key,blocked):'')+citizenGuides190(s).filter(g=>g.areas[0]===key).map(g=>'<div class="hint189'+(blocked?' warn':'')+'">'+icon('heart')+'<div>'+g.title+'<small>'+hint+'</small></div></div>').join('');
}
function citizenJournal190(s){
 const rows=(s.citizens190||[]).map((d,i)=>{
  if(!d.found)return '';
  const p=people190[i],q=task190(s,i);
  return '<div class="case189note">'+icon(p.icons[0])+'<span><b>'+q.title+'</b><small>'+p.name+' · '+(d.found===2&&!d.ready?place190(q.key)+' · Win · '+routeInfo(q.key,s).name:(lvl(s,p.site)?'':'Rebuild ')+structures[p.site][0])+'</small></span><strong>'+(d.ready?'✓':d.found===1?'0/2':'1/2')+'</strong></div>';
 }).filter(Boolean);
 return rows.length?'<details class="residentLog190"><summary>Neighbors · '+rows.length+'</summary>'+rows.join('')+'</details>':'';
}
function citizenReturn190(s,j,won){
 const fair=(typeof shipment209==='function'?shipment209(s,j,won):'')+(typeof shiftGuild219==='function'?shiftGuild219(s,j,won):'');
 if(!s.citizens190||!j||!won||j.familyPaid190||j.hp<=0||j.road||j.under43||j.deep6?.below||j.saga||j.trial||j.legend)return fair;
 const key=trailKey(j),rows=[];
 s.citizens190.forEach((d,i)=>{
  const p=people190[i];
  if(!lvl(s,p.site))return;
  if(d.found===2&&!d.ready&&task190(s,i).key===key){
   d.ready=true;rows.push(p.name+' · '+structures[p.site][0]+' ✓');
  }
  // A completed household sends its chosen gift only from its own last destination.
  if(d.vows.length===3){
   const dest=p.stories[2][d.vows[1]==='1'?2:3];
   if(key!==(typeof dest==='number'?'land:'+dest:dest))return;
   const k=favors190(i,2)[Number(d.vows[2])-1];
   s[k]=(s[k]||0)+1;rows.push(p.name+' · '+favorText190(k));
  }
 });
 if(rows.length)j.familyPaid190=true;
 return fair+rows.map(r=>'<p>'+r+'</p>').join('');
}

function citizenDoor190(s,t){
 const i=people190.findIndex(p=>p.site===t);
 if(i<0)return '';
 const p=people190[i],d=s.citizens190?.[i]||emptyBond190();
 return btn('citizen190:door-'+i,(typeof portrait190==='function'?portrait190(s,t):icon(p.icons[0]))+'<span>'+p.name+' · '+p.trade+'<small>'+bondTitles190[d.vows.length]+(d.ready?' · Reward ready':d.found?' · '+task190(s,i).title:'')+'</small></span><b>Enter ›</b>','door190','Enter '+p.name+'’s '+structures[t][0]);
}
function inside190(s,i,q){
 const p=people190[i],skin=['#bc7851','#ffbd7c','#9c6349','#d89862','#7e4735','#e4a778','#c59169','#ce855b'][i];
 const ink=['#572636','#59301c','#402635','#976c44','#252539','#a2472d','#8f7563','#2d2030'][i];
 const mantle=['#b59476','#9a6742','#8a4856','#7d4536','#776560','#4e5360','#666573','#60322c'][i];
 const evening=Math.floor((s.activeMs||0)/120000)%2;
 const goods=[
  '<path d="M12 0h52v88l-26 21L12 88zm212 0h52v88l-26 21-26-21" fill="'+p.hue+'"/><path fill="#ffc662" d="M22 26l9 8 7-15 8 15 8-8-5 21H27zm212 0l9 8 7-15 8 15 8-8-5 21h-22z"/>',
  '<path d="M0 162V86a49 49 0 0 1 98 0v76" fill="#452732" stroke="#a96944" stroke-width="9"/><path class="flame190" d="M21 148Q4 130 34 95l3 29q13-8 13-44 46 47 21 68" fill="#ff9e32"/><path d="M28 149l15-23 8 12 7-24 8 35" fill="#ffe288"/>',
  '<path d="M0 1h288v35Q265 65 240 36q-24 30-48 0-24 30-48 0-24 30-48 0-24 30-48 0Q23 66 0 36" fill="'+p.hue+'"/><path d="M48 1v35q24 30 48 0V1m48 0v35q24 30 48 0V1m48 0v35q24 30 48 0V1" fill="#f8cd7c"/>',
  '<g stroke="#492e29" stroke-width="6" fill="#af6335"><rect x="-3" y="45" width="88" height="97" rx="21"/><rect x="211" y="34" width="80" height="99" rx="16"/><path d="M0 65H84M0 122h84m127-69h80m-80 59h80"/></g>',
  '<path d="M12 0v61l9 10 6 41 9-41 9-10V0m190 0v47l20 44 19-44V0" fill="#bdb7ad" stroke="#362935" stroke-width="5"/><path d="M4 39h52m173-7h53" stroke="#d79e39" stroke-width="10"/>',
  '<g fill="#89be67"><path d="M0 0h68Q3 88 51 117Q4 132 0 0m216 0q24 73 66 80l6-80"/><circle cx="46" cy="86" r="13"/><circle cx="262" cy="76" r="19"/></g><path d="M17 0q53 67 20 86m204-86q-11 55 47 65" fill="none" stroke="#345840" stroke-width="6"/>',
  '<path d="M6 0h63v197H6zm208 0h63v197h-63" fill="#514350" stroke="#a79889" stroke-width="5"/><path d="M0 30h76M0 68h76M0 104h76M210 36h78m-78 41h78m-78 42h78" stroke="#30242d" stroke-width="6"/>',
  '<path d="M0 0h84v145H0zm207 0h81v145h-81" fill="#31222d"/>'+Array.from({length:36},(_,k)=>'<rect x="'+((k%6)*13+(k>17?210:4))+'" y="'+(Math.floor(k%18/6)*44+10+k%5*2)+'" width="11" height="'+(38-k%5*2)+'" fill="'+['#964733','#445865','#b47a39','#5a8857'][k%4]+'"/>').join('')
 ][i];
 const art='<svg class="back190" viewBox="0 0 288 212" preserveAspectRatio="none" aria-hidden="true">'+
 '<rect width="288" height="212" fill="'+mantle+'"/><path stroke="#291924" stroke-width="8" opacity=".38" d="M0 28h288M0 74h288M0 120h288M0 166h288"/>'+
 '<path d="M94 124V63Q94 32 144 8Q194 32 194 63V124Z" stroke="#432737" stroke-width="9" fill="'+(evening?'#615284':'#7fc9cb')+'"/><circle cx="119" cy="55" r="12" fill="#fff3bd"/><path d="M98 106l33-29 20 19 21-31 18 18v31H98" fill="'+(evening?'#33385c':'#478477')+'"/><path d="M144 15v109M96 68h96" stroke="#563432" stroke-width="7"/>'+goods+(typeof roomLight209==='function'?roomLight209(s,i):'')+
 '<path d="M0 106h78v8H0m204-14h84v8h-84" fill="#43251f"/><path d="M0 98h78v6H0m204-12h84v6h-84" fill="#e2ab61"/>'+
 '<g class="host190"><path d="M100 163q4-50 44-50t44 50" fill="'+p.hue+'" stroke="#432638" stroke-width="5"/><path d="M128 118l16 24 16-24" fill="#ffddad"/>'+
 '<rect x="115" y="65" width="58" height="60" rx="23" fill="'+skin+'" stroke="#442633" stroke-width="3"/><path d="M113 111Q95 50 142 53Q184 52 175 94L156 73Q142 92 119 85v26Z" fill="'+ink+'"/>'+
 (i%3===1?'<path d="M114 99q27 27 60-1-1 39-30 40-31-7-30-39" fill="'+ink+'"/>':'<path d="M137 113q7 6 14 0" fill="none" stroke="#693535" stroke-width="3"/>')+
 '<path d="M129 94v6m29-6v6" stroke="#311c24" stroke-width="5" stroke-linecap="round"/>'+
 (i===0?'<path d="M116 71l-6-20 15 6 9-16 8 17 17-8-5 19" fill="#ffd46a"/>':i%2?'<path d="M113 67q26-51 56 0" fill="'+p.hue+'" stroke="#e5be76" stroke-width="6"/>':'<path d="M116 68q27-13 54 1" stroke="'+p.hue+'" stroke-width="9" fill="none"/>')+
 '<circle cx="144" cy="144" r="5" fill="#ffcb59"/></g>'+
 '<path d="M0 153h288v59H0" fill="#51292a"/><path d="M0 155h288v27H0" fill="#a6613b"/><path d="M0 184h288" stroke="#edbb71" stroke-width="4"/>'+
 '<path d="M25 150h11v24H25" fill="#f4d999"/><path class="flame190" d="M29 151q-10-2 3-21 9 18-3 21" fill="#ffd251"/></svg>';
 const items=p.icons.map((pic,k)=>{
  const label=['Left shelf','Right shelf','Counter'][k];
  const taken=q&&q.sequence.slice(0,q.d.found).includes(k);
  const symbol=taken?glyph('check'):icon(pic);
  return q&&q.d.found<2?btn('citizen190:item-'+i+'-'+k,symbol,'object190 at'+k,label+' · '+pic,taken):'<span class="object190 at'+k+'">'+symbol+'</span>';
 }).join('');
 return '<div class="room190">'+art+items+'</div>';
}

function visit190(i,siteIndex,choice=0,gift=false,mistake=false){
 const p=people190[i],d=state.citizens190?.[i]||emptyBond190(),q=task190(state,i);
 const shift=typeof couple209==='function'?couple209(state,i)||shifts209[i][shift209(state)]:'';
 const header='<div class="hostName190"><b>'+p.name+' · '+p.trade+(shift?'<small>'+shift+'</small>':'')+'</b><span>'+icon('heart')+bondTitles190[d.vows.length]+'</span></div>';
 const history=d.vows.split('').map((v,n)=>p.stories[n].slice(-2)[+v-1]).join(' / ');
 const reward=gift?'<div class="thanks190" role="status">'+glyph('check')+history.split(' / ').at(-1)+' · +'+(10+d.vows.length*30)+' XP</div>':'';
 let body='';
 if(!q){
  const home=p.stories[2][d.vows[1]==='1'?2:3],place=routeInfo(typeof home==='number'?'land:'+home:home).name;
  body='<b>Family crest earned</b><p>'+history+'</p><div class="gifts190">'+favorText190(favors190(i,2)[Number(d.vows[2])-1])+' · Each '+place+' win</div>';
 }else{
  const k=q.n;
  body='<div class="hostName190"><b>'+q.title+'</b><span>'+(k+1)+'/3</span></div>';
  if(d.found<2){
   body+='<p>'+q.hint+'</p><div class="order190"><b>'+(mistake?'Try again':'Find in order')+'</b>'+
    q.sequence.map((v,j)=>'<span class="'+(j<d.found?'found':'')+'">'+(j<d.found?glyph('check'):icon(p.icons[v]))+'</span>').join(' › ')+'</div>';
  }else if(!d.ready){
   const place=routeInfo(q.key),gate=tripSpec11(state,q.key).gate;
   body+='<div class="order190">'+icon('map')+'<b>'+place190(q.key)+' · Win · '+place.name+'</b></div><p>'+(gate>state.chapter?'Finish chapter '+gate+' · ':'')+'Return to '+p.name+' · '+structures[p.site][0]+'</p>';
  }else if(choice){
   const side=choice-1,next=p.stories[k+1]?.[2+side],key=typeof next==='number'?'land:'+next:next;
   body+='<p>'+q.choices[side]+' · '+(key?'Next · '+routeInfo(key).name:'Every '+routeInfo(q.key).name+' win')+'</p>'+
    '<div class="gifts190">'+favorText190(favors190(i,k)[side])+' · +'+(40+k*30)+' XP</div>'+
    '<div class="split190">'+btn('citizen190:cancel-'+i,'Back')+btn('citizen190:confirm-'+i+'-'+choice,'Promise','primary')+'</div>';
  }else{
   body+='<p>Choose a promise</p><div class="split190">'+q.choices.map((text,n)=>btn('citizen190:gift-'+i+'-'+(n+1),'<strong>'+text+'</strong><small>'+favorText190(favors190(i,k)[n])+'</small>')).join('')+'</div>';
  }
 }
 panel(structures[p.site][0],p.icons[0],'<section data-site190="'+siteIndex+'" class="interior190'+(state.motion6?' still190':'')+'">'+header+inside190(state,i,q)+reward+body+(typeof guildMemory219==='function'?guildMemory219(state,i):'')+
 btn('citizen190:back-'+i,'‹ '+structures[p.site][0],'exit190')+'</section>',false);
}
function citizenAction190(arg){
 if(arg?.startsWith('g-'))return guildAction219(arg);
 if(arg?.startsWith('fair-'))return fairAction209(arg);
 if(state.journey||modal.hidden||!/^([a-z]+)-[0-7](-[0-2])?$/.test(arg))return;
 const b=modal.querySelector('[data-do="citizen190:'+arg+'"]');
 if(!b||b.disabled)return;
 const [op,id,v]=arg.split('-'),i=+id,n=+v,p=people190[i];
 const siteIndex=Number(op==='door'?b.closest('.sitePanel')?.dataset.site:b.closest('.interior190')?.dataset.site190);
 if(!p||state.town[siteIndex]?.t!==p.site)return;
 if(op==='back')return management(siteIndex);
 if(op==='gift')return visit190(i,siteIndex,n);
 if(op==='item'||op==='confirm'){
  const gift=op==='confirm';
  if(!advance190(state,i,gift?'gift':'item',n))return visit190(i,siteIndex,0,false,true);
  save();
  if(gift)rebuild();
  screen();soundCue('gear');
  return visit190(i,siteIndex,0,gift);
 }
 visit190(i,siteIndex);
}

// Doorstep arches and family pennants fit inside each reserved footprint.
// All architectural accents share one baked draw regardless of the number of shops.
function life190(alleys,tile){
 const s=state,rank=lvl(s,'keep'),era=rank<4?1:rank<7?2:rank<10?3:4;
 const stone=[0,0x9e6142,0xaca999,0xc6bb9e,0xf6dbab][era],gold=0xffc663;
 const frame=new T.Group(),walkers=[],lanes=new Set();
 const fair=typeof fairLife209==='function'?fairLife209(s,tile):null;
 const pairs=[...people190.entries()];
 if(fair)pairs.sort(([a],[b])=>Number(fair.ends.includes(b))-Number(fair.ends.includes(a)));
 for(const [i,p] of pairs){
  const side=fair?.ends.indexOf(i)??-1;
  const b=side>=0?fair.sites[side]:s.town.find(o=>o.t===p.site);
  if(!b)continue;
  const color=parseInt(p.hue.slice(1),16),keep=!i,d=s.citizens190?.[i];
  const door=new T.Group(),z=keep?2.25:1.4;
  door.position.set(b.x,0,b.z);door.rotation.y=(b.turn||0)*Math.PI/2;frame.add(door);
  if(side>=0)fairStage209(door,z+.04,fair);
  if(keep||era>=2||d?.vows){
   const h=1.1+era*.1;
   for(const side of [-1,1]){
    box3(door,stone,side*.57,h/2,z,.15,h,.16);
    if(era>=2)box3(door,0x62534d,side*.57,.117,z,.255,.23,.24);
    if(era>=3)box3(door,gold,side*.57,h-.15,z,.21,.13,.195);
    if(era>=4)box3(door,stone,side*.57,h+.23,z,.147,.3,.17);
   }
   box3(door,stone,0,h,z,1.42,.17,.18);
   if(era>=3)box3(door,color,0,h+.125,z,1.27,.12,.19);
   if(era===4)box3(door,gold,0,h+.25,z,.18,.32,.2).rotation.z=Math.PI/4;
   if(d?.vows){
    for(let k=0;k<d.vows.length;k++)box3(door,d.vows[k]==='1'?color:gold,(k-1)*.25,h-.083,z+.12,.206,.408,.038);
   }
  }
  if(walkers.length>=(s.quality?6:3))continue;
  const route=(side>=0&&fair.route)||alleys.filter(a=>!lanes.has(a)&&a.every(o=>o.t==='land'||o.t==='road')).sort((a,c)=>dist(b,a.at(-1))-dist(b,c.at(-1)))[0];
  if(!route)continue;
  lanes.add(route);
  const actor=new T.Group(),body=new T.Group(),skin=[0xc27f51,0xffbd7c,0x9c6349,0xd89862,0x7e4735,0xe4a778,0xc59169,0xce855b][i];
  const hair=[0x572636,0x59301c,0x402635,0x976c44,0x252539,0xa2472d,0x8f7563,0x2d2030][i];
  box3(body,color,0,.56,0,.39,.46,.35);
  box3(body,skin,0,.92,0,.35,.33,.36);
  box3(body,hair,0,1.08,-.043,.421,.125,.39);
  box3(body,d?.vows?gold:0x663b28,0,.47,0,.42,.05,.377);
  box3(body,hair,0,.96,-.169,.38,.32,.15);
  for(const side of [-1,1])box3(body,skin,.208*side,.64,.183,.112,.137,.36);
  box3(body,[gold,0xf9ba46,0xbb357b,0x8d4e31,0xbab8aa,0xbadc79,0x7d797b,0xffedc5][i],0,.68,.314,.33,.18,.219);
  if(!i)box3(body,gold,0,1.17,0,.377,.099,.39);
  actor.add(bake(body,false));
  for(const side of [-1,1]){
   const leg=new T.Group();
   box3(leg,0x412d34,0,-.157,0,.147,.35,.16);
   box3(leg,0x291d20,0,-.31,.038,.162,.098,.247);
   const boot=bake(leg,false);boot.position.set(side*.106,.374,0);actor.add(boot);
  }
  actor.name='Resident190';actor.userData.name=p.name;actor.userData.trade=p.trade;
  actor.scale.setScalar(.89);
  root3.add(actor);cityScenery.push(actor);
  if(side>=0)actor.userData.fair209=true;
  walkers.push({actor,route,i,side});
 }
 if(frame.children.length){
  const gate=bake(frame,false);gate.name='Age190';gate.userData.era=era;
  if(fair)gate.userData.fair209=fair.feast?'Feast':'Trading';
  root3.add(gate);cityScenery.push(gate);
 }
 const media=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
 return t=>{
  const time=s.motion6||media?.matches?0:t,shift=typeof shift209==='function'?shift209(s):0;
  for(const {actor,route,i,side} of walkers){
   if(side>=0&&fair.route){fairDance209(actor,time,side,fair);continue}
   const length=route.length-1,wait=1.66,period=length+wait,phase=(time*(.9+.044*i)+i*.59)%(period*2);
   const back=phase>=period,travel=phase%period,rest=travel>=length;
   const u=back?Math.max(0,length-travel):Math.min(length,travel),k=Math.min(length-1,Math.floor(u));
   const a=route[k],b=route[k+1],v=u-k;
   actor.userData.routine=rest?'Trade':back?'Return':'Deliver';
   actor.position.set(a.x+(b.x-a.x)*v,a.y+(b.y-a.y)*v,a.z+(b.z-a.z)*v);
   actor.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)+(back?Math.PI:0);
   const step=rest?0:Math.sin(9.6*phase)*.57;
   actor.translateX(-.18);
   actor.children[0].rotation.x=rest?.1+.1*Math.sin(4*time):0;
   if(typeof shiftsPose209==='function')shiftsPose209(actor,time,shift,i,rest,back);
   actor.children[1].rotation.x=step;
   actor.children[2].rotation.x=-step;
  }
 };
}
