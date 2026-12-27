'use strict';
// The local evidence is optional and never substitutes for the river puzzle.
const wellTasks10=['Trace the flour and the pipes','Deliver the fragile load','Protect the crossing','Valley restored'];
const wellTide10=j=>j.well10.side===2&&j.clock%8>=4;
function validStory10(s){
 if(typeof validInn14==='function'&&!validInn14(s))return false;
 if(typeof validTale11==='function'&&!validTale11(s))return false;
 const a=s?.mysteries7,v=s?.story10,j=s?.journey,w=j?.well10;
 const int=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m;
 if(v!==undefined&&(!v||!a||!int(v.leg,3)||!int(v.clues,3)||!!v.leg!==(v.clues===3)||v.leg>1&&!a.answers?.[0]))return false;
 if(w===undefined)return true;
 if(!w||!a||!Array.isArray(a.origins)||!a.answers||j.expanse!==a.origins[0]||j.under43||!j.land42||!int(w.leg,3)||
  !int(w.side,2)||a.answers[0]!==w.side||!int(w.cargo,2)||typeof w.open!=='boolean'||w.open&&!w.side||
  w.cargo&&w.leg!==1||w.leg>0&&!w.side||!Array.isArray(j.nodes))return false;
 const stage=v?.leg||0;
 if(w.leg>stage||stage>w.leg+1||w.cargo&&stage!==1)return false;
 const rivals=j.nodes.filter(n=>n?.role==='river');
 return w.leg===2?rivals.length===1&&!!rivals[0].beast&&(stage===2||!!rivals[0].done):!rivals.length;
}
function wellPlace10(s){
 const a=s.mysteries7;
 return a&&(a.open===0||a.answers[0])?riverPlace7(a,0):-1;
}
function wellSites10(j){
 const w=j.well10,x=w.side===1?-4:4,z=terrain42(j).bed[14+x];
 const point=(x,z)=>fieldPoint(fieldId(x,z));
 return {sacks:point(-1,11),wheel:point(1,11),load:point(0,11),gate:point(x,z+4),drop:point(x,z-4),x,z};
}
function wellOpen10(j){
 const {x,z}=wellSites10(j);
 for(let d=-4;d<=4;d++)j.grid[fieldId(x,z+d)]=1;
 j.well10.open=true;
}
function installStory10(s,j){
 installWell10(s,j);
 if(typeof installTale11==='function')installTale11(s,j);
 if(typeof installInn14==='function')installInn14(s,j);
}
function installWell10(s,j){
 if(j.under43||!j.land42||j.expanse!==wellPlace10(s))return;
 const side=s.mysteries7.answers[0],leg=s.story10?.leg||0;
 if(!side&&leg)return;
 j.well10={side,leg,cargo:0,open:false};
 const {gate,drop}=wellSites10(j);
 // Keep both examination spots accessible at the entrance, off the main trail.
 if(!leg){
  for(let x=-1;x<=1;x++)j.grid[fieldId(x,11)]=1;
  j.hazards=j.hazards.filter(c=>Math.abs(c-fieldId(0,11))>1);
 }
 if(leg===2){
  const foe=bestiaryFoe(j.expanse,side===1?2:0,j.tier,drop.x,drop.z);
  foe.role='river';j.nodes.push(foe);
 }
 if(leg>1)wellOpen10(j);
 j.hazards=j.hazards.filter(k=>k!==fieldCell(gate.x,gate.z)&&k!==fieldCell(drop.x,drop.z));
}
function wellOffers10(s,j){
 const w=j.well10;
 if(!w||j.deep6?.below||j.hp<=0||j.road)return [];
 const choices=[],mask=s.story10?.clues||0,sites=wellSites10(j);
 function add(key,label,hint,pic){choices.push({key,label,hint,pic,...sites[key]})}
 if(!w.leg){
  if(!(mask&1))add('sacks','Inspect','Damp flour · Kitchen','food');
  if(!(mask&2))add('wheel','Listen','Pipe rattling uphill','search');
 }
 if(w.side&&!w.open&&(w.leg!==1||w.cargo)){
  if(wellTide10(j))add('gate','High tide','Ebb · '+Math.ceil(8-j.clock%8)+'s','map');
  else add('gate',w.side===1?'Unseal':'Drain',w.leg===1&&w.cargo?'Short way · Lose 1 sack':w.side===1?'Refuge cellar':'Lower the sluice','build');
 }
 if(w.leg===1&&s.story10.leg===1){
  if(!w.cargo)add('load','Carry','Two sacks · North bank','food');
  else add('drop','Deliver',(w.side===1?'Refuge':'Mill')+' · '+w.cargo+' sacks','food');
 }
 return choices;
}
function wellAct10(s,key){
 const j=s.journey,w=j?.well10;
 if(!w||!wellOffers10(s,j).some(p=>p.key===key&&dist(j,p)<=2.05&&bestiarySight(j,p)))return false;
 if(key==='gate'&&wellTide10(j))return false;
 const v=s.story10??={clues:0,leg:0};
 if(key==='sacks'||key==='wheel'){
  v.clues|=key==='sacks'?1:2;
  if(v.clues===3)v.leg=1;
  return true;
 }
 if(key==='load'){w.cargo=2;return true}
 if(key==='gate'){
  wellOpen10(j);
  if(w.cargo)w.cargo=1;
  return true;
 }
 if(key==='drop'){
  const xp=w.cargo*12;
  w.cargo=0;v.leg=2;s.xp+=xp;
  recordDeed(s,(w.side===1?'Refuge supplied':'Mill supplied')+' · +'+xp+' XP');
  return true;
 }
 return false;
}
function storyAction10(j){
 if(j?.well10&&!j.deep6?.below&&!j.mission8?.fuse&&!j.trial9){
  const lead=wellOffers10(state,j).find(p=>dist(j,p)<=2.05&&bestiarySight(j,p));
  if(lead)return lead;
 }
 const tale=j?.tale11&&typeof taleNearby11==='function'?taleNearby11(state,j):null;
 return tale||(typeof innNear14==='function'?innNear14(state,j):null);
}
function useStory10(j){
 if(state.journey!==j||!modal.hidden||autoGather)return false;
 const action=storyAction10(j);
 if(!action)return false;
 if(action.key==='inn14')return openInn14(state,j,action.k);
 if(action.key==='story11')return useTale11(state,j,action.k);
 const key=action.key,before=state.xp;
 if(key==='gate'&&wellTide10(j)){toast('Falling water releases the wheel');return true}
 if(!wellAct10(state,key))return false;
 goal=null;
 if(key==='gate')rebuild();
 const clues=state.story10.clues===3;
 const message={
  sacks:'Damp flour · The trail climbs',wheel:'Three knocks · An uphill pipe',
  load:'North bank · Shortcut costs 1 sack',
  gate:j.well10.side===1?'Cellar passage opened':'Sluice drained',
  drop:'Delivery · +'+(state.xp-before)+' XP'
 }[key];
 soundCue(key==='wheel'?'gear':'tap');save();fieldHUD();
 toast(message+(clues&&(key==='sacks'||key==='wheel')?' · 2/2':''));
 return true;
}
function tickStory10(s){
 const j=s.journey,w=j?.well10;
 if(!w||w.leg!==2||s.story10.leg!==2||j.hp<=0||j.deep6?.below||j.road)return;
 const foe=j.nodes.find(n=>n.role==='river');
 if(!foe)return;
 if(foe.done){
  s.story10.leg=3;s.xp+=32;
  recordDeed(s,'Valley defended · +32 XP');
  if(s===state){toast('Crossing defended · +32 XP');soundCue('gear');save()}
 }else if(j.immune>0&&j.counter>0&&j.roll>0&&foe.wind>0&&foe.wind<=dodgeWindow&&dist(j,foe)<4&&bestiarySight(j,foe)){
  foe.wind=0;foe.rest=2;foe.open=2;
  if(s===state){pop(foe,'Interrupted');soundCue('gear')}
 }
}
function wellStory10(s){
 const a=s.mysteries7,side=a.answers[0],v=s.story10||{clues:0,leg:0};
 if(!side&&v.leg)return 'Two clues · Verdict pending';
 return v.leg===0?'The empty well · '+riverCount7(v.clues)+'/2 clues':wellTasks10[v.leg];
}
function storyPreview10(s,i){
 return i===wellPlace10(s)?wellStory10(s):'';
}
function storyMap10(j){
 const clues=typeof innMap14==='function'?innMap14(state,j):'';
 const other=(typeof taleMap11==='function'?taleMap11(state,j):'')+wellMap10(j);
 return j.post14&&state.folks14?.[j.expanse]?clues+other:other+clues;
}
function wellMap10(j){
 const w=j.well10;
 if(!w)return '';
 const west=w.side===1,place=west?'West cellar':'East sluice';
 const clue=state.story10?.leg===3?'Your crossing is safe.':w.leg===0&&!(state.story10?.leg)?'Look near the entrance for a shuttered kitchen and a wheel.':
  w.leg===1&&state.story10.leg===1?w.cargo?'North '+(west?'west':'east')+' bank · '+w.cargo+' sacks. '+(w.open?'The passage is open.':'Use the ridge to keep both sacks.'):'Pick up the sacks near the entrance.':
  w.leg===2&&state.story10.leg===2?'Guard the north bank. Dodge a nearby wind-up to interrupt.':'A new chapter follows on your next visit.';
 return '<div class="wellRecap10">'+icon('quest')+'<span>'+wellStory10(state)+'<small>'+clue+'</small>'+(w.side?'<small>'+place+' · '+(w.open?'Open':'Sealed')+'</small>':'')+'</span></div>';
}
function wellNotes10(s){
 const a=s.mysteries7,v=s.story10||{clues:0,leg:0},side=a.answers[0];
 const site=regions23[riverPlace7(a,0)].name;
 const picture='<svg aria-hidden="true" viewBox="0 0 240 64"><path fill="#35484a" d="M0 44L51 26 80 35 161 10 180 22 216 5 240 12V64H0Z"/><path d="M40 46h63v-9h20m15 0h24V22h38" fill="none" stroke="#d49459" stroke-width="5" stroke-linejoin="round"/><g fill="'+(v.clues&1?'#fcdc8f':'#bba285')+'"><path d="M14 25h37l-6 8q23 28-12 28Q0 61 20 33Z"/><path d="M10 24L32 6 56 24" fill="#b45543"/></g><g transform="translate(205 36)" stroke="'+(v.clues&2?'#74f5e1':'#adccb5')+'" fill="none" stroke-width="4"><circle r="22"/><path d="M-22 0h44M0-22v44M-15-15l30 30M-15 15l30-30"/></g></svg>';
 const legacy=side===1?'A resident guards the west cellar.':side===2?'The east sluice opens at low water.':'The pipe board can be solved without visiting.';
 const hint=side?['A shuttered kitchen and a waterwheel stand near the entrance.',side===1?'The cellar guide can carry one sack. The longer ridge fits both.':'The mill drains at low water. Take the high road to keep both sacks.','Interrupt the raider by dodging as the blow falls.','The crossing is safe for travelers.'][v.leg]:'Follow the water. A blue joint means flow. Check which end of the next elbow meets it.';
 return '<details class="wellNotes10"><summary>'+icon('codex')+'<span>Inspect clues · '+site+' · '+wellStory10(s)+'</span></summary>'+picture+
 '<p>'+legacy+'</p><small>'+(v.clues&1?'✓ Wet flour trails uphill.':'The shutters hide a delivery.')+'</small><small>'+(v.clues&2?'✓ The pipe shakes with each turn.':'Watch what moves with the wheel.')+'</small>'+
 '<details><summary>Closer look</summary><small>'+hint+'</small></details></details>';
}
// Reuse the town palette and shared geometries. Baked parts are owned by the scene.
let wellScene10=null;
function wellHouse10(kind){
 const g=new T.Group(),mill=kind==='mill',roof=mill?0x226b72:kind==='kitchen'?0xac4e37:0x433d83;
 box3(g,0x594238,0,.15,0,1.68,.3,1.4);
 box3(g,0xf2c697,0,.77,0,1.56,1.14,1.25);
 for(const d of [-1,1]){
  box3(g,roof,d*.47,1.64,0,1.18,.15,1.71).rotation.z=-d*.57;
  box3(g,0x70402b,d*.7,.68,.65,.12,1.21,.14);
  box3(g,0x673923,d*.49,.89,.645,.33,.52,.085);
  if(kind!=='kitchen')box3(g,0xffda55,d*.49,.89,.698,.23,.39,.054);
  box3(g,0x784127,d*.49,.89,.731,.033,.48,.023);
  box3(g,0x70402b,d*.38,1.52,.67,1,.13,.16).rotation.z=-d*.52;
 }
 box3(g,0x673923,0,.64,.664,.45,1,.18);
 box3(g,0xf2b857,.12,.6,.762,.06,.06,.05);
 box3(g,0x68504a,.51,1.85,-.36,.29,.86,.37);
 if(kind==='refuge'){
  box3(g,0xffd66a,0,1.35,.76,.18,.49,.07);
  box3(g,0xffd66a,0,1.35,.76,.49,.16,.07);
 }
 return bake(g,false);
}
function wellWheel10(){
 const g=new T.Group();
 for(let i=0;i<10;i++){
  const a=i*PI/5,x=Math.cos(a),y=Math.sin(a);
  box3(g,0x744329,.32*x,.32*y,0,.72,.087,.13).rotation.z=a;
  box3(g,i%2?0x9d6234:0xcc8d45,.66*x,.66*y,0,.15,.435,.38).rotation.z=a;
 }
 post(g,0xedc365,0,0,0,.144,.47).rotation.x=PI/2;
 return bake(g,false);
}
function wellBags10(){
 const g=new T.Group();
 for(const d of [-1,1]){
  blob(g,d<0?0xf4cc81:0xe7c398,d*.27,.33,0,.31,.4,.28);
  post(g,0x895533,d*.27,.64,0,.12,.085);
  cone(g,0xffdc91,d*.27,.74,0,.15,.18).rotation.x=PI;
 }
 return bake(g,false);
}
function wellVillage10(side){
 const g=new T.Group(),refuge=side===1;
 const home=wellHouse10(refuge?'refuge':'mill');g.add(home);
 const wheel=!refuge&&wellWheel10();
 if(wheel){wheel.position.set(.83,.71,.76);wheel.scale.setScalar(.81);g.add(wheel)}
 return {g,wheel};
}
function wellAlley10(s){
 const {alleys}=townRoutes(),reserved=new Set((s.trim||[]).map(p=>p.x+128*p.z));
 for(const path of alleys)for(const p of path)reserved.add(p.x+128*p.z);
 let best,score=Infinity;
 for(const path of alleys)for(let i=2;i<path.length;i++){
  const stop=path[i];
  for(const [dx,dz] of [[0,-1],[-1,0],[1,0],[0,1]]){
   const x=stop.x+dx,z=stop.z+dz,id=x+128*z;
   if(reserved.has(id)||cityTrees.has(id)||districtAt(x,z)||Math.abs(x-river(z))<2.2)continue;
   const p={x,z,y:.03,t:'land'};
   if(!roadLinked(stop,p)||s.town.some(b=>dist(b,p)<(b.t==='keep'?3.9:2.6)))continue;
   const hidden=s.town.some(b=>b.z>z&&b.z-z<5&&Math.abs(b.x-x)<2.4);
   const rank=Math.hypot(x,z-5)+Math.max(0,5-i)+(hidden?8:0);
   if(rank<score){best=[...path.slice(0,i+1),p];score=rank}
  }
 }
 return best;
}
function mountStory10(s){
 if(typeof mountTale11==='function')mountTale11(s);
 wellScene10=null;
 const j=s.journey,side=s.mysteries7?.answers[0],w=j?.well10;
 if(j?(!w||j.deep6?.below):!side)return;
 const group=new T.Group(),parts=[],quiet=!!s.motion6||matchMedia('(prefers-reduced-motion: reduce)').matches;
 group.name='The empty well';root3.add(group);
 if(!j){
  const path=wellAlley10(s);
  const spot=path?.at(-1),site=spot||s.town[0];
  if(!spot){
   // With every alley enclosed, show the household crest on the keep.
   const sign=new T.Group();
   box3(sign,side===1?0x433d83:0x226b72,0,0,0,.72,.92,.1);
   if(side===1){
    box3(sign,0xffdc81,0,0,.07,.16,.65,.08);
    box3(sign,0xffdc81,0,0,.07,.49,.16,.08);
   }else{
    const mark=wellWheel10();mark.position.z=.09;mark.scale.setScalar(.42);sign.add(mark);
   }
   sign.position.set(site.x+.98,1.24,site.z+2.19);group.add(sign);
   wellScene10={group,quiet,site};animateStory10(0,!!townEditor);return;
  }
  const {g,wheel}=wellVillage10(side);
  g.position.set(site.x,spot.y,site.z);g.scale.setScalar(.96);
  group.add(g);
  const guest=side===1?bake(townsfolkModel(0),false):freightCart();
  if(side===1){
   for(const d of [-1,1])box3(guest,0x4a392d,d*.1,.19,0,.119,.35,.14);
  }else guest.add(wellBags10().translateY(.43));
  group.add(guest);guest.scale.setScalar(.8);
  wellScene10={group,guest,path,wheel,quiet,site};
  animateStory10(0,!!townEditor);
  return;
 }
 const sites=wellSites10(j);
 function put(obj,p,kind){
  group.add(obj);obj.position.set(p.x,landRise42(j,p)+.044,p.z);
  parts.push({obj,p,kind});return obj;
 }
 if(!w.leg){
  const stall=new T.Group();stall.add(wellHouse10('kitchen').translateZ(-.52),wellBags10().translateZ(.59));
  const dust=new T.Group();
  for(let k=0;k<6;k++)blob(dust,0xffedbf,.15*Math.sin(k*2),.023,.235*k,.1,.041,.12);
  stall.add(bake(dust,false));put(stall,sites.sacks,'sacks');
  const motor=new T.Group(),pipe=new T.Group();
  for(let i=0;i<3;i++)post(pipe,i===1?0xf0ae57:0xb57447,-.81,.4,i*.68,.14,.76).rotation.x=PI/2;
  box3(pipe,0x654328,0,.39,-.27,.33,.78,.38);
  motor.add(bake(pipe,false));const wheel=wellWheel10();motor.add(wheel);wheel.position.y=.8;
  const chime=new T.Group();
  for(const d of [-1,1])box3(chime,0x9cfbf0,d*.27,0,0,.065,.29,.09).rotation.z=-d*.43;
  const pulse=bake(chime,false);pulse.position.set(-.81,.95,.78);motor.add(pulse);
  motor.userData.wheel=wheel;motor.userData.pulse=pulse;
  put(motor,sites.wheel,'wheel');
 }
 if(w.leg===1)put(wellBags10(),sites.load,'load');
 if(side){
  const {g,wheel}=wellVillage10(side);g.scale.setScalar(.84);g.userData.wheel=wheel;
  put(g,sites.drop,'drop');
  const trigger=new T.Group();
  if(side===1){
   const guide=bake(townsfolkModel(1),false);
   for(const d of [-1,1])box3(guide,0x5c3928,d*.11,.17,0,.135,.36,.162);
   box3(guide,0xffda6e,.44,.8,0,.61,.08,.14).rotation.z=.27;trigger.add(guide);trigger.userData.guide=guide;
  }else{
   const valve=wellWheel10();trigger.add(valve);valve.position.y=.78;
   trigger.userData.wheel=valve;
   box3(trigger,0x794739,0,.42,-.25,.22,.84,.31);
   box3(trigger,0x40241d,.77,.72,0,.21,1.43,.19);
   trigger.userData.float=box3(trigger,0x3bcadb,.77,.57,.06,.39,.21,.32);
  }
  put(trigger,sites.gate,'gate');
  if(w.open){
   for(let k=-3;k<=3;k++){
    const paving=new T.Group(),p=fieldPoint(fieldId(sites.x,sites.z+k));
    for(let n=0;n<3;n++)box3(paving,side===1?0x93644e:0xadb3ab,0,.05,(n-1)*.77,1.72,.085,.7);
    for(const d of [-1,1]){
     post(paving,0x6b4631,d*.9,.32,0,.074,.68);
     if(side===1&&k%2===0)box3(paving,0xffdf73,d*.9,.74,0,.22,.32,.22);
    }
    if(side===1&&k===0){
     box3(paving,0x644737,0,1.85,0,2.2,.15,.24);
     for(const d of [-1,1])post(paving,0x705039,d*.9,.93,0,.116,1.87);
    }
    put(bake(paving,false),p,'passage');
   }
  }
 }
 wellScene10={group,j,parts,quiet};
 animateStory10(0,false);
}
function animateStory10(t,editing){
 if(typeof animateTale11==='function')animateTale11(t);
 const c=wellScene10;
 if(!c)return;
 const {group,j,parts,guest,path,wheel}=c;
 group.visible=!editing&&!j?.deep6?.below;
 if(!group.visible)return;
 if(c.quiet)t=0;
 if(!j){
  if(wheel)wheel.rotation.z=-t*.94;
  if(!path)return;
  const m=path.length-2,u=t*.74%(2*m+2),d=Math.max(0,Math.min(m,Math.min(u,2*m+1-u))),i=Math.floor(d);
  const a=path[i],b=path[i+1];
  guest.position.set(a.x+(b.x-a.x)*(d-i),a.y+.036*Math.abs(Math.sin(t*6)),a.z+(b.z-a.z)*(d-i));
  guest.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)+(u>m+1?PI:0);return;
 }
 const w=j.well10,mask=state.story10?.clues||0,vision=sight(j)+1;
 for(const {obj,p,kind} of parts){
  if(obj.userData.guide&&w.open){
   const target=Math.max(p.z-8*fieldScale,Math.min(p.z,j.z-1.45));
   obj.position.z=Math.abs(j.x-p.x)<1.5?target:p.z;
   obj.position.x=p.x-.48;
   obj.position.y=landRise42(j,obj.position)+.16;
   obj.rotation.y=PI;
  }
  obj.visible=dist(j,obj.position)<vision&&j.fog[fieldCell(obj.position.x,obj.position.z)]===1;
  if(!obj.visible)continue;
  const {wheel,pulse}=obj.userData;
  if(wheel)wheel.rotation.z=kind==='gate'&&!w.open?0:-t*1.46;
  if(obj.userData.float){
   const high=!w.open&&wellTide10(j);
   obj.userData.float.position.y=high?1.32:.27;
   obj.userData.float.material=palette.get(high?0xffda55:0x3bcadb);
  }
  if(pulse)pulse.position.y=.9+.17*Math.sin(t*7.3);
  if(kind==='load')obj.visible=!w.cargo&&state.story10?.leg===1;
  if(kind==='sacks')obj.children[1].visible=!(mask&1);
 }
}
