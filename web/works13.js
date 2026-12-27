'use strict';
// Region, workshop, first building rank, field method, public work and its human stakes.
const charters13=[
 [0,'mill',1,0,'Hartwalk','Rangers need a dry crossing to carry the winter timber.'],
 [6,'house',2,1,'Harbor bell','The reef pilots cannot see their cottages in the fog.'],
 [4,'farm',2,2,'Rain garden','The last salt-resistant seed is traveling in a cracked jar.'],
 [1,'academy',1,3,'Ghost lens','The glass reader has lost a constellation over Witchlight.'],
 [7,'quarry',3,4,'Listening vault','Miners trapped below Deepmark answer the sounding stone.'],
 [5,'abbey',2,5,'Reed hospice','The marsh fever travels with the wounded. Carry a clean sample.'],
 [2,'stable',2,6,'Winter post','Two passes are silent. Take a change of horses to the couriers.'],
 [3,'forge',3,7,'Ember foundry','The kiln crew need a live coal from the caldera.'],
 [9,'carpenter',4,8,'Masons’ court','An old tile shows how to build without mortar. Find its other half.'],
 [8,'cartographer',3,9,'Prism spire','Prism Deep went dark. Restore the sight line to the crown.'],
 [10,'barracks',4,2,'Truce table','The deserters will talk if you come with clean hands.'],
 [13,'lodge',4,1,'Long pasture','A broken fence split the herd. Find a passage wide enough for both halves.'],
 [14,'harbor',5,4,'Flood wheel','The lower wards are taking water. Listen for three valves.'],
 [11,'archive',5,8,'Names in stone','Two funeral stones bear different names for the same queen.'],
 [15,'range',5,6,'Kite relay','Tie a message to the upper wind before the scouts march blind.'],
 [16,'alchemist',6,5,'Briar nursery','The roses open for a single heartbeat. Protect the cutting.'],
 [12,'siege',7,0,'Banner court','The old sentries will stand down if you retrace the lost patrol.'],
 [17,'embassy',7,7,'White tents','A field surgeon stayed behind. Carry a fire through enemy lines.'],
 [18,'fortress',8,3,'Giants’ stair','The giants left a staircase to the sky. Survey the missing span.'],
 [19,'council',9,9,'House of dawn','Return the court’s missing light before the last oath is spoken.']
];
const districts13=['The far bank','Winter refuge','The free road','A city of names','The last crown'];
const benefits13=['food per land victory','stone per land victory','wood per land victory','gold per land victory','insight per land victory'];
const guildGifts13=['First cache heals 12 HP','First tonic grants a 2s ward','+1 March seal on new land wins','+2 sight after first field objective','Perfect dodge grants 2s haste'];
function guildGift13(s,a){
 const v=s.works13?.levels,k=a*4;
 return !!(v&&v[k]&&v[k+1]&&v[k+2]&&v[k+3]);
}
function suggestedTier13(s,i,base){
 const f=s.works13?.focus,w=watchSelected13(s);
 if(w?.region===i)return w.tier;
 if(f>=0&&charters13[f][0]===i)return workSpec13(s,f).tier;
 return base;
}
function routeProjects13(s,key){
 const f=s.works13?.focus,plans=[];
 if(f>=0&&key==='land:'+charters13[f][0]){
  const p=workSpec13(s,f);
  plans.push(p.title+' · Risk '+p.tier+'+');
 }
 if(key.startsWith('land:')){
  const deal=districtPact172(s,+key.slice(5));
  if(deal&&!deal.sealed)plans.push(deal.p.name+' · '+deal.p.task);
 }
 const watch=watchSelected13(s);
 if(watch&&key==='land:'+watch.region)plans.push(duties13[watch.duty][0]+' · Risk '+watch.tier+'+');
 const team=s.bonds13,person=team?.folk[team.lead];
 if(person&&!person.ready&&person.step<6){
  const task=nextBond13(team.lead,person);
  if(task.key===key)plans.push(bondNames13(team.lead)+' · '+task.hint);
 }
 const c=s.council13;
 if(c)for(let i=0;i<6;i++)if(c.path[i]&&!c.proofs[i]&&marchProof13[i][c.path[i]-1]===key)plans.push(border13[i][0]+' · Win');
 return plans;
}
const service13=['Trace the trail','Ring both bells','Silent passage','Survey the horizon','Sound the earth','Living cargo','Riders’ relay','Carry the brazier','Two lost pieces','Raise the standard'];
const instructions13=[
 'Follow three beacons in order.',
 'Visit both beacons, then return to the first.',
 'Reach the marker before your first kill.',
 'Map the land, then climb to the marker.',
 'Stand still at each signal for 2 seconds.',
 'Touch both markers above half health.',
 'Reach the second marker before the relay fades. Retry freely.',
 'Bring the flame to the next marker without taking damage.',
 'Visit two markers, then complete the local objective.',
 'Clear the region, then light the final signal.'
];
const blankWorks13=()=>({levels:Array(20).fill(0),focus:-1,proof:0,trim:0});
const grade13=(s,i)=>s.works13?.levels[i]||0;
function countWorks13(s,act){return s.works13?.levels.slice(act*4,act*4+4).reduce((a,b)=>a+b,0)||0}
function openAct13(s,a){return a===0||countWorks13(s,a-1)>=2}
function workSpec13(s,i){
 const [region,t,rank,method,title,lore]=charters13[i],stage=grade13(s,i),act=i>>2;
 const mode=(method+[0,3,7,0][stage])%10;
 return {i,region,t,rank:Math.min(12,rank+[0,3,6,6][stage]),mode,title,lore,act,stage,
  tier:Math.min(5,1+Math.floor(act/2)+stage),research:[0,1,4,8,15][act]+[0,12,34,34][stage],
  price:cost(6+act*6+stage*18,6+act*8+stage*16,0,3+act*3+stage*9),
  target:[3,3,1,1,2,2,2,2,2,1][mode],cover:20+stage*10};
}
function validWorks13(s){
 const v=s.works13,q=s.journey?.survey13;
 if(v===undefined)return q===undefined&&s.journey?.pact172===undefined;
 const int=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
 if(!v||!Array.isArray(v.levels)||v.levels.length!==20||!v.levels.every(n=>int(n,3))||
  !int(v.trim,2)||!int(v.proof,1048575)||v.focus!==-1&&!int(v.focus,19))return false;
 if(v.levels.some((n,i)=>(n||v.proof&(1<<i))&&!openAct13(s,i>>2)||n===3&&(v.proof&(1<<i))))return false;
 if(!validPacts172(s))return false;
 if(v.focus<0)return q===undefined;
 if(!openAct13(s,v.focus>>2)||grade13(s,v.focus)===3)return false;
 if(v.proof&(1<<v.focus))return false;
 if(q===undefined)return true;
 const p=workSpec13(s,v.focus),j=s.journey;
 return !!q&&!(v.proof&(1<<v.focus))&&q.id===v.focus&&j.expanse===p.region&&j.tier>=p.tier&&!j.under43&&
  int(q.n,p.target)&&[q.still,q.until,q.life].every(x=>Number.isFinite(x)&&x>=0&&x<1e10);
}
function worksNav13(s,root){
 const block=root.querySelector('.buildingList9');
 if(!block)return;
 const row=document.createElement('div');row.className='realmRoad13';
 row.innerHTML=btn('council13:open',glyph('shield')+'Border towns<small>'+(s.chapter<2?'Defense drill':'Defend')+'</small>')+
  (typeof bondsEntry13==='function'?bondsEntry13(s):'')+
  btn('works13:open',glyph('build')+'Great works'+(s.works13?.proof?'<small>Plan held</small>':''));
 block.after(row);
}
function workReady13(s,p){
 return p.stage<3&&openAct13(s,p.act)&&(s.works13?.proof&(1<<p.i))&&
  lvl(s,p.t)>=p.rank&&s.domain.known.length>=p.research&&canPay(s,p.price);
}
function replaceTrip15(container,cmd,was,now){
 const root=modal.querySelector(container);if(!root)return;
 const bar=document.createElement('div');bar.className='switchTrip15';bar.setAttribute('role','group');
 const top=modal.firstElementChild.scrollTop;
 bar.innerHTML='<b>Replace '+was+' with '+now+'?</b><small>Secured plans stay in town</small><div class="split">'+cta('keep15','Keep current','')+cta(cmd,'Replace')+'</div>';
 root.querySelector('.switchTrip15')?.remove();root.prepend(bar);bar.scrollIntoView({block:'nearest'});
 bar.querySelector('[data-do="keep15"]').onclick=e=>{e.stopPropagation();bar.remove();modal.firstElementChild.scrollTop=top};
}
function worksAction13(cmd){
 const s=state;
 if(s.journey||typeof cmd!=='string')return false;
 const v=s.works13||blankWorks13();
 if(cmd==='open')return worksBoard13(v.focus>=0?v.focus:v.proof?Math.floor(Math.log2(v.proof)):Math.max(0,v.levels.findIndex((n,i)=>!n&&openAct13(s,i>>2))));
 if(/^pact-[0-9]$/.test(cmd)){
  const n=+cmd[5],a=n>>1,k=-(n%2+1);
  if(!countWorks13(s,a)||v.pacts172?.[a]>0)return false;
  v.pacts172??=[0,0,0,0,0];
  v.pacts172[a]=v.pacts172[a]===k?0:k;
  const index=Number(modal.querySelector('.guild13')?.dataset.work);
  save();worksBoard13(Number.isInteger(index)&&index>>2===a?index:a*4);
  const box=modal.querySelector('.pact172');box.open=true;box.scrollIntoView({block:'nearest'});
  return true;
 }
 const match=/^(pick|take|confirm|build|release|trim)-(\d{1,2})$/.exec(cmd);
 if(!match||!charters13[+match[2]])return false;
 const i=+match[2],p=workSpec13(s,i);
 switch(match[1]){
  case 'pick':return worksBoard13(i);
  case 'take':case 'confirm':
   if(p.stage===3||(v.proof&(1<<i))||!openAct13(s,p.act))return false;
   if(match[1]==='take'&&(s.watch13?.side>=0||v.focus>=0&&v.focus!==i))return replaceTrip15('.guild13','works13:confirm-'+i,s.watch13?.side>=0?'Night watch':charters13[v.focus][4],p.title);
   if(s.watch13)s.watch13.side=-1;
   v.focus=i;break;
  case 'release':
   if(v.focus!==i)return false;
   v.focus=-1;break;
  case 'build':
   if(!workReady13(s,p)||!pay(s,p.price))return false;
   v.levels[i]++;if(v.focus===i)v.focus=-1;v.proof&=~(1<<i);s.xp+=50*(p.stage+1);
   recordDeed(s,p.title+' · '+v.levels[i]);break;
  case 'trim':
   if(i>2||!v.levels.some(Boolean))return false;
   v.trim=i;break;
 }
 s.works13=v;save();
 if(match[1]==='build'||match[1]==='trim'){rebuild();screen();soundCue('gear')}
 worksBoard13(match[1]==='trim'?Math.max(0,v.focus):i);
 return true;
}

// The route uses existing reachable cache cells even if a cache has already been harvested.
function embarkWorks13(s,j){
 beginWatch13(s,j);
 const deal=districtPact172(s,j.expanse);
 if(deal&&!j.under43)j.pact172={i:deal.p.i,hold:0,done:false,used:false};
 const v=s.works13;
 if(!v||v.focus<0||j.under43||j.expanse==null||v.proof&(1<<v.focus))return;
 const p=workSpec13(s,v.focus);
 if(j.expanse!==p.region||j.tier<p.tier)return;
 j.survey13={id:v.focus,n:0,still:0,until:0,life:0};
}
function nextSite13(j,p){
 const q=j.survey13;
 if(q.n>=p.target)return null;
 const slot=(q.id+p.stage*2+(p.mode===1&&q.n===2?0:q.n)*5)%6;
 return j.nodes.find(n=>n.stash&&n.homeCell===slot);
}
function surveyed13(j,p){
 return j.survey13?.n===p.target&&(p.mode!==8||j.found>=3);
}
const guides13=new WeakMap();
function heading13(j,n){
 const here=fieldCell(j.x,j.z),end=fieldCell(n.x,n.z);
 if(here===end||bestiarySight(j,n))return heading(j,n);
 let m=guides13.get(j);
 if(!m||m.end!==end){
  m={end,cost:fieldFlood(j.grid,end).dist};
  guides13.set(j,m);
 }
 const next=adj23(here).find(k=>m.cost[k]===m.cost[here]-1);
 return heading(j,next===undefined?n:fieldPoint(next));
}
function workHint13(s,j){
 const q=j.survey13;
 if(!q||j.deep6?.below)return '';
 const p=workSpec13(s,q.id);
 if(surveyed13(j,p))return '✓ '+p.title+' · Return';
 if(q.n>=p.target)return '';
 if(p.mode===2&&j.kills)return '';
 if(p.mode===9&&!j.cleared)return '';
 const n=nextSite13(j,p);
 if(!n)return '';
 const near=dist(j,n)<2.7;
 if(p.mode===3&&near)return 'Map '+exploration(j)+' / '+p.cover+'%';
 if(p.mode===5&&near)return 'Heal above 50%';
 const left=p.mode===6&&q.n?' · '+Math.ceil(Math.max(0,q.until-j.clock))+'s':'';
 return (p.mode===4&&near?'Hold '+Math.ceil(2-q.still)+'s':heading13(j,n)+' '+Math.ceil(dist(j,n))+' m')+' · '+(q.n+1)+'/'+p.target+left;
}
function tickWorks13(s,j,dt){
 const q=j.survey13;
 if(!q||j.road||j.deep6?.below||j.hp<=0)return;
 const p=workSpec13(s,q.id),m=p.mode;
 if(q.n>=p.target||m===2&&j.kills||m===9&&!j.cleared)return;
 if(q.n&&(m===6&&j.clock>q.until||m===7&&j.hp<q.life)){
  q.n=0;q.life=q.until=0;
  toast(m===6?'Signal faded · Retry at the first light':'Flame lost · Return to the brazier');
 }
 const n=nextSite13(j,p);
 if(!n||dist(j,n)>=2.7||!bestiarySight(j,n)){q.still=0;return}
 if(m===3&&exploration(j)<p.cover||m===5&&j.hp<=health(s)/2)return;
 if(m===4){q.still=j.walk?0:q.still+dt;if(q.still<2)return}
 q.n++;q.still=0;
 if(q.n===1&&m===6){
  const target=nextSite13(j,p),steps=fieldFlood(j.grid,fieldCell(n.x,n.z)).dist[fieldCell(target.x,target.z)];
  q.until=j.clock+20+Math.max(1,steps)*1.9;
 }
 if(m===7)q.life=j.hp;
 soundCue('gear');
 toast(surveyed13(j,p)?p.title+' · Return alive':q.n===p.target?'Now finish the local objective':service13[m]+' · '+q.n+'/'+p.target);
 save();
}
function worksReturn13(s,j,win){
 const v=s.works13;
 if(!v||j.under43||j.expanse==null||j.road||j.hp<=0||j.deep6?.below)return '';
 let line=pactReturn172(s,j);
 const q=j.survey13;
 if(q&&q.id===v.focus&&surveyed13(j,workSpec13(s,q.id))&&!(v.proof&(1<<q.id))){
  v.proof|=1<<q.id;v.focus=-1;
  line+='<p class="bank14">'+glyph('check')+'Plan secured · '+charters13[q.id][4]+'<small>Kingdom › Great works</small></p>';
 }
 if(win&&!j.workPaid13){
  j.workPaid13=true;
  const awards=[];
  for(const [i,k] of ['food','stone','wood','gold','ink'].entries()){
   const n=countWorks13(s,i);
   if(!n)continue;
   if(k==='ink')s.domain.ink+=n;else s[k]+=n;
   awards.push(glyph(k)+' +'+n);
  }
  if(awards.length)line+='<p>Works · '+awards.join(' ')+'</p>';
 }
 return line;
}
function surveyCard13(s,j){
 if(s.watch13?.side>=0)return watchCard13(s,j);
 const v=s.works13;
 if(!v||v.focus<0||j.under43||j.expanse==null)return '';
 const p=workSpec13(s,v.focus);
 if(j.expanse!==p.region)return '';
 const q=j.survey13;
 const desc=j.tier<p.tier?'Choose risk '+p.tier+' or higher':!q?instructions13[p.mode]:
  surveyed13(j,p)?'✓ Return alive to secure the plan':p.mode===2&&j.kills?'Spotted · Try a fresh journey':
  q.n===p.target?'Complete the local objective':instructions13[p.mode]+' '+workHint13(s,j);
 return '<div class="survey13">'+glyph('build')+'<span>'+p.title+'<small>'+desc+'</small></span></div>';
}
function worksBoard13(i){
 const s=state,v=s.works13||blankWorks13(),p=workSpec13(s,i),a=p.act,open=openAct13(s,a),done=p.stage===3;
 const total=v.levels.reduce((x,y)=>x+y,0),local=countWorks13(s,a);
 const proof=!!(v.proof&(1<<i)),busy=v.focus===i;
 const choose=(j,label,off)=>btn('works13:pick-'+j,label,'',j<i?'Previous district':'Next district',off);
 const head='<header>'+choose((a-1)*4,'‹',a===0)+'<div><b>'+districts13[a]+'</b><small>'+(a+1)+' / 5 · '+total+' ranks built</small></div>'+choose((a+1)*4,'›',a===4)+'</header>';
 const seals='<div class="sealList13">'+[0,1,2,3].map(k=>{
  const n=a*4+k,c=charters13[n];
  return '<button data-do="works13:pick-'+n+'" aria-pressed="'+(n===i)+'">'+glyph(structures[c[1]][1])+'<span>'+c[4]+'<small>'+(v.proof&(1<<n)?'Plan ✓':n===v.focus?'Tracking':v.levels[n]+' / 3')+'</small></span></button>';
 }).join('')+'</div>';
 const need=(met,pic,label,detail)=>'<div class="proof13'+(met?' earned13':'')+'">'+glyph(pic)+'<span>'+label+(detail?'<small>'+detail+'</small>':'')+'</span>'+(met?'✓':'')+'</div>';
 const field=regions23[p.region],known=s.domain.known.length;
 const perk='<small>'+(guildGift13(s,a)?'✓ ':v.levels.slice(4*a,4*a+4).filter(Boolean).length+'/4 sites · ')+guildGifts13[a]+'</small>';
 const decisions=done?need(true,'crown','Masterwork',p.lore):
  !open?need(false,'lock',districts13[a-1]+' · '+countWorks13(s,a-1)+'/2','Build two ranks in the previous chapter'):
  '<div class="chain15">'+(proof?'✓ Plan secured → Build':'Survey → Bring plan home → Build')+'</div><details><summary>Story</summary><p>'+p.lore+'</p></details>'+need(proof,field.pic,field.name+' · Risk '+p.tier+'+',proof?'Plans recovered':(p.mode===3?'Map '+p.cover+'%, then reach the light.':instructions13[p.mode])+' Return alive.')+
  need(lvl(s,p.t)>=p.rank,structures[p.t][1],structures[p.t][0]+' · '+lvl(s,p.t)+' / '+p.rank,'')+
  (p.research?need(known>=p.research,'ink','Research · '+known+' / '+p.research,''): '')+
  prices(p.price,true)+(proof&&!workReady13(s,p)?'<small>Need '+(lvl(s,p.t)<p.rank?structures[p.t][0]+' '+p.rank:known<p.research?(p.research-known)+' discoveries':'materials marked above')+'</small>':'')+(proof?btn('works13:build-'+i,'Build · +'+50*(p.stage+1)+' XP','cta','Build '+p.title,!workReady13(s,p)):
   cta('works13:'+(busy?'release':'take')+'-'+i,busy?'Tracking · Unpin':v.focus>=0?'Track instead':'Track on expedition',busy?'':'green'));
 const pigment=total?'<div class="tints13">'+['Amber','Jade','Azure'].map((label,k)=>'<button data-do="works13:trim-'+k+'" aria-pressed="'+(v.trim===k)+'">'+label+'</button>').join('')+'</div>':'';
 panel('Great works','build','<div class="guild13" data-work="'+i+'">'+head+watchList13(s)+seals+pactChoice172(s,a)+'<main>'+skyline13(v,a)+'<div><h3>'+p.title+' · '+['I','II','III','✓'][p.stage]+'</h3><small>+'+local+' '+benefits13[a]+(done?'':' · Next +1')+'</small>'+perk+decisions+'</div></main>'+pigment+'</div>',false);
}
const colors13=[0xffad46,0x52e7b3,0x78cdff];
function skyline13(v,a){
 const color='#'+colors13[v.trim].toString(16);
 let row='';
 for(let k=0;k<4;k++){
  const x=32+k*76,h=v.levels[a*4+k],y=49-h*6;
  row+='<g transform="translate('+x+' '+y+')" opacity="'+(h?1:.48)+'"><path fill="#91765f" d="M-18 0h36v46h-36z"/><path fill="#eed095" d="M-18 0h22v46h-22z"/><path fill="'+color+'" d="M-23 0L0 -19 23 0Z"/><path fill="#352d36" d="M-12 7h6v9h-6zM5 7h6v9H5z"/>'+
   (h>=2?'<path fill="#ece3ba" d="M-1 -30h2v12h-2z"/><path fill="'+color+'" d="M1 -30l14 4 -14 4Z"/>':'')+
   (h>=3?'<path fill="#ffedb4" d="M-24 0h48v4h-48zM-25 -6h5v7h-5zM20 -6h5v7h-5z"/>':'')+'</g>';
 }
 return '<svg viewBox="0 0 292 69" aria-hidden="true"><rect width="292" height="69" fill="'+['#304356','#4b6376','#755354','#215863','#423751'][a]+'"/><circle cx="218" cy="22" r="15" fill="#ffe2a7"/><path d="M0 44L56 9 99 45 161 19 217 50 263 11 292 42V69H0Z" fill="#142c3e"/>'+row+'<path fill="#253b42" d="M0 62h292v7H0z"/></svg>';
}
let workLight13=null;
function mountWorks13(s){
 workLight13=null;flag172=null;
 if(!s.works13)return;
 mountPact172(s);
 const c=colors13[s.works13.trim],brass=0xd89f46;
 if(s.journey){
  if(!s.journey.survey13||s.journey.deep6?.below||s.journey.road)return;
  const lamp=new T.Group();
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   box3(lamp,c,Math.sin(a)*1.5,.13,Math.cos(a)*1.5,.62,.12,.15).rotation.y=a;
  }
  cone(lamp,0xffe89b,0,2.5,0,.31,.55).rotation.x=Math.PI;
  cone(lamp,c,0,2.92,0,.31,.32);
  workLight13=bake(lamp,false);workLight13.visible=false;root3.add(workLight13);return;
 }
 const g=new T.Group();
 let count=0;
 charters13.forEach(([,t],i)=>{
  const stage=grade13(s,i);
  if(!stage)return;
  const b=s.town.find(x=>x.t===t&&x.l===lvl(s,t));
  if(!b)return;
  const part=new T.Group(),h=1.9+.39*stage;
  const side=s.works13.pacts172?.[i>>2];
  if(side>0){
   post(part,brass,1.23,h+.52,1.16,.06,1.15);
   box3(part,side===1?0x62e8cd:0xe85749,.85,h+.85,1.16,.78,.48,.08);
   box3(part,brass,.85,h+.85,1.16,.21,.21,.09).rotation.z=Math.PI/4;
  }
  for(const d of [-1,1]){
   post(part,0x7d5840,d*1.23,h/2,1.16,.09,h);
   post(part,brass,d*1.23,h,1.16,.17,.19);
   cone(part,c,d*1.23,h+.32,1.16,.23,.5);
   if(stage>=2){
    box3(part,c,d*1.24,h-.61,1.23,.4,.9,.09);
    box3(part,0xffdf87,d*1.24,h-.84,1.3,.41,.1,.08);
   }
  }
  if(stage===3){
   box3(part,brass,0,h-.1,1.16,2.5,.18,.19);
   for(let a=-2;a<=2;a++)cone(part,c,a*.4,h+.12,1.16,.2,.52-Math.abs(a)*.1);
  }
  part.position.set(b.x,0,b.z);part.rotation.y=(b.turn||0)*Math.PI/2;
  g.add(part);count++;
 });
 if(count){const model=bake(g,false);model.name='Civic works';root3.add(model);cityScenery.push(model)}
}
function moveLight13(s,t){
 if(flag172)wavePact172(s,t);
 if(!workLight13)return;
 const j=s.journey,q=j?.survey13;
 workLight13.visible=false;
 if(!q||j.road||j.deep6?.below)return;
 const p=workSpec13(s,q.id);
 if(p.mode===9&&!j.cleared||p.mode===2&&j.kills)return;
 const n=nextSite13(j,p);
 if(!n||dist(j,n)>fieldVision(j)||!bestiarySight(j,n))return;
 workLight13.visible=true;workLight13.position.set(n.x,0,n.z);
 if(!s.motion6&&!matchMedia('(prefers-reduced-motion: reduce)').matches)workLight13.rotation.y=t*.6;
}

const mappedPacts172=new WeakMap();
function mapped172(j,threshold){
 const memo=mappedPacts172.get(j);
 // Field surveys only add explored cells. Cache a qualifying map permanently for this trip.
 if(memo?.percent>=threshold)return true;
 if(memo&&memo.cell===fieldCell(j.x,j.z)&&memo.until>j.clock)return false;
 const percent=exploration(j);
 mappedPacts172.set(j,{percent,cell:fieldCell(j.x,j.z),until:j.clock+.2});
 return percent>=threshold;
}
// A district can honor one household. Negative numbers are revocable promises,
// positive numbers are the same choices sealed by returning alive.
const pleas172=[
 'One boat remains. Families or the pilots?',
 'One pump remains. Miners or the hospice?',
 'The seal can pardon the masons or scouts.',
 'One bell for the barges or the forgotten dead?',
 'Who rules in exile? The envoy or the regent?'
];
const pacts172=[
 [0,'Reed boats','Map 35%','Ferry families mark safe trails.','First track · +14 HP',j=>mapped172(j,35)],
 [6,'Pilot’s lantern','Reach the survivor','The stranded pilots guide the coast.','First kill · 4s ward',j=>j.found>=2],
 [7,'The silver lift','Mine two seams','The miners brace the shafts.','First seam · clear two traps',j=>j.found>=2],
 [5,'The clean well','Cleanse a spring above half HP','Clear water reaches the hospice.','Second spring · +25 HP',(j,s)=>j.found>=1&&j.hp>health(s)/2],
 [9,'Mason’s mark','Escort the mason home','The masons reopen the west road.','Rescue · 4s haste',j=>j.found===3],
 [10,'Runaway scouts','Defeat two guards','The pardoned scouts return to duty.','First kill · +20 HP',j=>j.nodes.filter(n=>n.role==='guard'&&n.done).length>=2],
 [14,'Lantern barges','Open two sluices and map 30%','The barges light the old canal.','Second sluice · 6s ward',j=>j.found>=2&&mapped172(j,30)],
 [11,'Unmarked graves','Restore all three seals','The missing names return to the register.','First seal · 3s haste',j=>j.found===3],
 [17,'A white banner','Claim two standards and defeat three foes','The envoy opens a field hospital.','Third standard · +35 HP',j=>j.found>=2&&j.kills>=3],
 [19,'The last regent','Defeat the lord','The court stands watch in exile.','Last seal · 4s ward and haste',j=>j.cleared]
].map(([region,name,task,story,gift,ready],i)=>({i,region,name,task,story,gift,ready}));
function districtPact172(s,region){
 const choices=s.works13?.pacts172;
 if(!choices)return null;
 for(let a=0;a<5;a++){
  const k=choices[a];
  if(!k)continue;
  const p=pacts172[2*a+Math.abs(k)-1];
  if(p.region===region)return {p,sealed:k>0};
 }
 return null;
}
function validPacts172(s){
 const w=s.works13,c=w.pacts172,j=s.journey,q=j?.pact172;
 if(c!==undefined&&(!Array.isArray(c)||c.length!==5||!pleas172.every((_,a)=>
  [-2,-1,0,1,2].includes(c[a])&&(!c[a]||countWorks13(s,a)>0))))return false;
 if(q===undefined)return true;
 const deal=districtPact172(s,j.expanse);
 return !!q&&!!deal&&!j.under43&&deal.p.i===q.i&&typeof q.done==='boolean'&&typeof q.used==='boolean'&&
  !(q.done&&deal.sealed)&&!(q.used&&!deal.sealed)&&Number.isFinite(q.hold)&&q.hold>=0&&q.hold<=1;
}
function pactChoice172(s,a){
 if(!countWorks13(s,a))return '';
 const k=s.works13.pacts172?.[a]||0,p=k?pacts172[2*a+Math.abs(k)-1]:null;
 const summary=k>0?'✓ '+p.name:k<0?'◆ '+p.name+' · '+regions23[p.region].name:'Choose a regional pact';
 const body=k>0?'<p>'+p.story+'</p><small>'+regions23[p.region].name+' · '+p.gift+'</small>':
  '<p>'+pleas172[a]+'</p>'+[0,1].map(side=>{
   const o=pacts172[2*a+side],r=regions23[o.region],chosen=p===o;
   return '<button data-do="works13:pact-'+o.i+'" aria-pressed="'+chosen+'">'+glyph(r.pic)+'<span><b>'+o.name+'</b><small>'+r.name+' · '+o.task+'</small><small>'+o.gift+'</small></span>'+(chosen?'✓':'›')+'</button>';
  }).join('')+'<small>Frontiers · Stand by the gold flag. Return alive to seal one path forever.</small>';
 return '<details class="pact172"'+(k<0?' open':'')+'><summary>'+summary+'</summary>'+body+'</details>';
}
function pactSite172(j){return j.nodes.find(n=>n.stash&&n.homeCell===j.pact172.i%6)}
function pactHint172(j,s,full=false){
 const q=j.pact172;
 if(!q||j.deep6?.below||j.under43)return '';
 const p=pacts172[q.i];
 if(s.works13.pacts172[q.i>>1]>0)return full?(q.used?'✓ ':'')+p.gift:'';
 if(q.done)return full?'✓ Return alive to seal':'';
 if(!p.ready(j,s))return full?p.task:'';
 const n=pactSite172(j);
 if(!n)return '';
 if(dist(j,n)<2.7&&bestiarySight(j,n))return 'Gold flag · Stand still 1s';
 return (full||!j.survey13&&!j.watch13)?'Gold flag · '+heading13(j,n)+' '+Math.ceil(dist(j,n))+' m':'';
}
function pactCard172(s,j){
 if(!j.pact172||j.deep6?.below)return '';
 const p=pacts172[j.pact172.i];
 return '<div class="survey13 pactField172">'+glyph(regions23[p.region].pic)+'<span>'+p.name+'<small>'+pactHint172(j,s,true)+'</small></span></div>';
}
function tickPact172(s,j,dt){
 const q=j.pact172;
 if(!q||q.done||q.used||j.road||j.deep6?.below||j.under43||j.hp<=0)return;
 const p=pacts172[q.i],k=s.works13?.pacts172?.[q.i>>1];
 if(s.journey!==j||!p||j.expanse!==p.region||Math.abs(k)!==q.i%2+1)return;
 if(k>0){
  if([1,5].includes(q.i)?!j.kills:j.found<[1,0,1,2,2,0,2,1,3,3][q.i])return;
  const heal=[14,0,0,25,0,20,0,0,35,0][q.i];
  if(heal)j.hp=Math.min(health(s),j.hp+heal);
  if(q.i===2)j.hazards.splice(0,2);
  if([1,6,9].includes(q.i))j.immune=Math.max(j.immune||0,q.i===6?6:4);
  if([4,7,9].includes(q.i))j.haste=Math.max(j.haste||0,q.i===7?3:4);
  q.used=true;toast(p.name+' · '+p.gift);save();return;
 }
 if(j.walk){q.hold=0;return}
 const n=pactSite172(j);
 if(!n||dist(j,n)>=2.7||!bestiarySight(j,n)||!p.ready(j,s)){q.hold=0;return}
 q.hold=Math.min(1,q.hold+dt);
 if(q.hold>=1){
  q.done=true;soundCue('gear');toast('✓ '+p.name+' · Return alive');save();
 }
}
function pactReturn172(s,j){
 const q=j.pact172;
 if(!q?.done||j!==s.journey||!validPacts172(s)||s.works13.pacts172[q.i>>1]>=0)return '';
 const p=pacts172[q.i];
 s.works13.pacts172[q.i>>1]=q.i%2+1;
 s.xp+=45;recordDeed(s,p.name+' · '+p.story);
 return '<p class="bank14">'+glyph('check')+p.name+' · +45 XP<small>'+p.story+' '+regions23[p.region].name+' · '+p.gift+'</small></p>';
}
let flag172=null;
function mountPact172(s){
 const j=s.journey,q=j?.pact172;
 if(!q||q.done||j.road||j.deep6?.below||s.works13.pacts172[q.i>>1]>0)return;
 const g=new T.Group();
 post(g,0x8b5124,0,1.8,0,.08,3.6);
 box3(g,0xffda68,.7,3,0,1.4,.8,.16);
 box3(g,0x914126,.7,3,0,.42,.42,.18).rotation.z=Math.PI/4;
 flag172=bake(g,false);flag172.visible=false;root3.add(flag172);
}
function wavePact172(s,t){
 const j=s.journey;
 flag172.visible=false;
 if(!j?.pact172||j.pact172.done||j.deep6?.below||j.road)return;
 const n=pactSite172(j);
 if(!n||dist(j,n)>fieldVision(j)||!bestiarySight(j,n))return;
 flag172.visible=true;flag172.position.set(n.x+.5,0,n.z);
 if(!s.motion6&&!matchMedia('(prefers-reduced-motion: reduce)').matches)flag172.rotation.y=.4*Math.sin(t*2);
}
