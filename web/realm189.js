'use strict';
// Each province keeps its own promises. No wall-clock debt or new currencies.
const regionDramas189=[
 ['Stolen winter seed','A fawn shelters the missing wagon.',0,3],
 ['The dark procession','A burial party lost its guide.',5,8],
 ['White silence','A patrol is buried under the pass.',4,1],
 ['Cinderfall','Glassblowers are trapped by ash.',6,2],
 ['Salt for silver','Two crews claim the same caravan.',7,5],
 ['Fever reed','Fishermen caught a strange fever.',0,9],
 ['The black sail','A privateer has boarded the ferry.',1,6],
 ['The last cage','A lift is stranded underground.',2,4],
 ['Blind prisms','A failed signal brought down a kite.',8,7],
 ['Empty throne','Masons seek sanctuary in the ruins.',3,0],
 ['False muster','A captain is collecting a second levy.',5,1],
 ['Silent choir','Grave robbers broke the old seal.',9,3],
 ['Red pennant','A sentry has locked the gates.',1,7],
 ['Divided herd','Shepherds refuse to leave the calves.',6,8],
 ['Upstream','The sluice is starving three villages.',4,9],
 ['Falling stars','Silk merchants are marooned aloft.',7,2],
 ['Thorn plague','A blight has reached the hives.',3,4],
 ['Broken line','Conscript families are hiding nearby.',8,6],
 ['Oakbound','Loggers crossed a forbidden boundary.',9,5],
 ['Last light','The royal beacon has gone dark.',2,0]
];
// Alternating return objectives switch on the next twenty-incident cycle.
// An 18.9 promise already selected or in the field keeps its original terms.
function returning1810(turn){return !!((turn+Math.floor(turn/20))%2)}
function vowJob1810(i,r,p){
 const changed=r.plan===p?r.return1810===true:returning1810(r.turn);
 return drama189(i,r)[2+p]+(changed?10:0);
}
// Distinct win conditions. Neither path requires defeating the same boss again.
const vows189=[
 ['Bread run','food','Gather 2 caches · reach the flag',0,2],
 ['Break siege','sword','Defeat 3 foes · reach the flag',1,3],
 ['Night shift','stone','Hold the flag for 8s',2,8],
 ['Sanctuary','heart','Reach the flag without kills',3,1],
 ['Courier','map','Reach the flag in active time',0,1],
 ['Parley','quest','Find the envoy · offer a truce',0,1],
 ['Escort','shield','Escort the scout · 4 hits max',1,4],
 ['New road','gold','Chart 30% · reach the flag',2,30],
 ['Torch relay','fire','Light three signal fires',1,3],
 ['Green oath','potion','Gather 2 caches without kills',3,2],
 ['Trading post','gold','Bring two different cache types to the flag',0],
 ['Shield wall','shield','Defeat 2 before opening any cache',1],
 ['Kiln watch','fire','Guard two kilns · 3s each · hits reset',2],
 ['Safe passage','heart','Reach scout · no kills on return leg',3],
 ['Dispatch','map','Race through 3 posts · lose 8s per hit',0],
 ['Safe conduct','quest','Meet envoy · chart 30% or pay 3 food',0],
 ['Bodyguard','shield','Meet scout · take at most 1 hit on escort',1],
 ['Survey crew','map','Visit 2 local sites and chart 35%',2],
 ['Signal code','fire','Reach flag · repeat the three crests',1],
 ['Seed vault','potion','Hold flag for 5s · leave caches sealed',3]
];
const banners189=[['Commons','heart','Heal 4 on first hit'],['Garrison','shield','Reserve or faster volleys'],['Guild','gold','+2 gold on local wins'],['Grove','potion','+1 sight here']];
const crafts189=[
 ['Military','shield','barracks','tower','+8% guard training'],
 ['Commerce','gold','market','caravan','+3 gold on relief'],
 ['Scholars','gem','academy','archive','+1 sight on relief'],
 ['Farming','food','farm','granary','+15s for couriers'],
 ['Artisans','build','forge','carpenter','Relief + risk 3+ clear earns ore'],
 ['Envoys','quest','embassy','tavern','Free settlement at parley']
];
const stock189=['wood','wood','stone','stone','gold','food','food','stone','stone','stone','wood','stone','stone','food','food','gold','food','wood','wood','gold'];
function joins189(s,k){
 const [,,a,b]=crafts189[k];
 return s.town.some(site=>site.t===a&&s.town.some(other=>other.t===b&&Math.hypot(other.x-site.x,other.z-site.z)<=7));
}
function quarterBook189(s){
 return '<details class="quarters189"><summary>'+glyph('keep')+' District pairs · '+crafts189.filter((_,k)=>joins189(s,k)).length+'/6</summary><p>Build within 7 tiles · Combine freely</p>'+
 crafts189.map(([title,pic,a,b,effect],i)=>'<div class="'+(joins189(s,i)?'linked189':'')+'">'+glyph(pic)+'<span><strong>'+title+' · '+structures[a][0]+' + '+structures[b][0]+'</strong><small>'+effect+'</small></span></div>').join('')+'</details>';
}
function province189(s,i,write=false){
 let r=s.reaches189?.[i];
 if(!r){
  r={turn:0,plan:-1,links:[0,0,0,0],flag:-1,loss:0};
  if(write)(s.reaches189??={})[i]=r;
 }
 return r;
}
function affectRealmCase189(s,i,choice){
 if(!Number.isInteger(i)||!regions23[i]||![1,2].includes(choice))return;
 const r=province189(s,i,true);
 r.links[choice-1]=Math.min(3,r.links[choice-1]+1);
}
function ally189(s,k){
 return Object.values(s.reaches189||{}).some(r=>r.links[k]===3);
}
function openRegion189(s,i){
 return !!(s.reaches189?.[i]||s.landmarks179?.[i]||s.outlands?.[i]);
}
function drama189(i,r){return regionDramas189[(i+7*r.turn)%regionDramas189.length]}
function delivery189(s,i,r,plan){
 const job=vowJob1810(i,r,plan),v=vows189[job],k=v[3];
 const deadline=90+15*Number(joins189(s,3));
 let goal=job===14?'3 posts · '+deadline+'s · -8s per hit':job===15&&joins189(s,5)?'Envoy · free with district':job===4?'Reach flag · '+deadline+'s':job===5?'Meet envoy · '+(joins189(s,5)?'free':'offer 3 food'):v[2];
 const spent=s.depleted?.['land:'+i];
 if(spent?.length&&[0,9,10].includes(job)){
  const slots=Array.from({length:6},(_,n)=>n).filter(n=>!spent.includes('cache-'+n));
  const stock=job===10?new Set(slots.map(n=>n%3)).size:slots.length;
  if(stock<2)goal=supplyGoal1810(job,stock);
 }
 return {job,k,goal,deadline};
}
function reliefPay189(s,i,r,k,tier,clear){
 const allied=r.links[k]===3,risk=clear?tier:1;
 return {local:stock189[i],qty:(allied?1:2)*(1+risk),gold:joins189(s,1)?3:0,
  ore:risk>=3&&joins189(s,4)?(allied?1:2):0,xp:allied?5+2*risk:15+5*risk};
}
function regionCard189(s,i,tier,expanded=false){
 if(!openRegion189(s,i))return '';
 const r=province189(s,i),[name,story]=drama189(i,r);
 const card=p=>{
  const {job,k,goal}=delivery189(s,i,r,p),[title,pic]=vows189[job];
  const [clan,mark,effect]=banners189[k];
  const pay=reliefPay189(s,i,r,k,tier,false),extra=reliefPay189(s,i,r,k,tier,true);
  const reward=glyph(pay.local)+'+'+pay.qty+(extra.qty>pay.qty?' · '+extra.qty+' on clear':'')+(extra.ore?' '+glyph('ore')+'+'+extra.ore:'');
  return '<button data-choice189="'+p+'" aria-pressed="'+(r.plan===p)+'" data-do="vow189:'+i+'-'+r.turn+'-'+p+'"><b>'+glyph(pic)+title+(r.plan===p?' ✓':'')+'</b><span>'+goal+'</span><small>'+glyph(mark)+clan+' '+r.links[k]+'/3 · '+effect+'</small><small>'+reward+'</small></button>';
 };
 const crest='Relief · '+(r.flag<0?'':banners189[r.flag][0]+' · ');
 const aid=r.loss?'<small>Setback · Relief gives +'+(2*r.loss)+' HP on first hit</small>':'';
 return '<details class="region189"'+(expanded?' open':'')+'><summary>'+glyph(r.plan<0?'quest':'map')+' '+crest+(r.plan<0?name:vows189[vowJob1810(i,r,r.plan)][0]+' ✓')+'</summary>'+
 '<p>'+story+'</p>'+aid+'<div>'+card(0)+card(1)+'</div><small>Return alive · Ally perk at 3/3</small><small>'+(r.plan<0?'Optional · Pick one for this road':'Included on either surface trip · Tap again to clear')+'</small></details>';
}
function vowPick189(arg){
 const found=/^(\d{1,2})-(\d{1,7})-([01])$/.exec(arg||'');
 if(!found||state.journey||state.front16||modal.hidden)return;
 const [,a,b,c]=found,i=+a,node=modal.querySelector('.region189[open] [data-do="vow189:'+arg+'"]');
 if(!node||!regions23[i]||!openRegion189(state,i)||atlas23.selection!=='land:'+a||atlas23.under43||+b!==province189(state,i).turn)return;
 const r=province189(state,i,true);r.plan=r.plan===+c?-1:+c;
 if(r.plan>=0&&returning1810(r.turn))r.return1810=true;else delete r.return1810;
 save();
 node.closest('.region189').outerHTML=regionCard189(state,i,atlas23.tier,true);
 modal.querySelector('.region189').scrollIntoView({block:'nearest'});
 const pin=modal.querySelector('.cvPin[data-do="country:'+i+'"]');
 if(pin)pin.toggleAttribute('data-vow189',r.plan>=0);
 soundCue('gear');
}
function stampRegion189(s,places){
 for(const [idx,[key]] of places.entries()){
  if(!key.startsWith('land:'))continue;
  const i=+key.split(':')[1],r=s.reaches189?.[i];
  if(!r)continue;
  const pin=modal.querySelector('.cvPin[data-index="'+idx+'"]');
  if(!pin)continue;
  if(r.plan>=0)pin.dataset.vow189='1';
  if(r.flag>=0)pin.dataset.faction189=r.flag;
  pin.setAttribute('aria-label',pin.getAttribute('aria-label')+', '+drama189(i,r)[0]+(r.plan>=0?', pledge selected':''));
 }
}
function pledgeReady189(s,j){
 const r=s.reaches189?.[j.expanse];
 const aid=(r?.links[0]===3?4:0)+(r?.plan>=0?2*r.loss:0);
 if(aid)j.aid189=aid;
 const sight=Number(r?.links[3]===3)+Number(r?.plan>=0&&joins189(s,2));
 if(sight)j.sight189=sight;
 if(!r||r.plan<0||j.under43)return;
 const {job,k,deadline}=delivery189(s,j.expanse,r,r.plan);
 const busy=new Set([...j.hazards,...j.nodes.map(n=>fieldCell(n.x,n.z)),j.land42?.cache,...j.front43?.sites||[],...j.season5?.sites||[]]);
 if(typeof digSite190==='function')busy.add(digSite190(j));
 const flood=fieldFlood(j.grid,fieldCell(j.x,j.z));
 const free=flood.list.filter(c=>j.grid[c]===1&&flood.dist[c]>4&&!busy.has(c));
 if(free.length<3)return;
 const sites=[.1,.48,.85].map(f=>free[Math.floor(f*free.length)]);
 j.relief189={...(job>=10?{return1810:true}:{}),turn:r.turn,plan:r.plan,job,k,sites,last:j.hp,ticks:0,hits:0,fires:0,deadline,left:deadline,done:false,failed:false};
}
function validRealm189(s){
 const int=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n;
 if(s.reaches189!==undefined){
  const a=s.reaches189;
  if(!a||typeof a!=='object'||Array.isArray(a)||Object.keys(a).length>20)return false;
  for(const [name,r] of Object.entries(a)){
   if(!/^(?:[0-9]|1[0-9])$/.test(name)||!r||!int(r.turn,999999)||(r.return1810!==undefined&&(r.return1810!==true||!returning1810(r.turn)||r.plan<0))||![-1,0,1].includes(r.plan)||![-1,0,1,2,3].includes(r.flag)||!int(r.loss,3)||
    !Array.isArray(r.links)||r.links.length!==4||!r.links.every(n=>int(n,3)))return false;
  }
 }
 const j=s.journey,q=j?.relief189;
 if(j?.aid189!==undefined&&(!int(j.aid189,10)||j.aid189%2||j.under43||!int(j.expanse,19)||(s.v!==undefined&&!s.reaches189?.[j.expanse])))return false;
 if(j?.sight189!==undefined&&(![1,2].includes(j.sight189)||(s.v!==undefined&&!s.reaches189?.[j.expanse])||j.under43))return false;
 if(q===undefined)return true;
 // validWild also validates an isolated journey with no kingdom fields.
 const r=s.v===undefined?q:s.reaches189?.[j.expanse];
 return !!(q&&int(j.expanse,19)&&int(q.turn,999999)&&int(q.plan,1)&&j.wild==='expanse'&&!j.under43&&r&&r.plan>=0&&r.turn===q.turn&&r.plan===q.plan&&q.job===vowJob1810(j.expanse,r,r.plan)&&q.return1810===r.return1810&&
  (q.return1810===undefined||q.return1810===true&&returning1810(q.turn))&&
  q.k===vows189[q.job][3]&&Array.isArray(q.sites)&&q.sites.length===3&&new Set(q.sites).size===3&&q.sites.every(c=>int(c,840)&&j.grid?.[c])&&
  (q.job===13&&q.fires?int(q.oath1810,j.kills):q.oath1810===undefined)&&
  (![13,16].includes(q.job)||q.fires<=1)&&
  Number.isFinite(q.last)&&q.last>=0&&Number.isFinite(q.ticks)&&q.ticks>=0&&q.ticks<=8&&int(q.hits,5)&&int(q.fires,3)&&[90,105].includes(q.deadline)&&Number.isFinite(q.left)&&q.left>=0&&q.left<=q.deadline&&
  typeof q.done==='boolean'&&typeof q.failed==='boolean'&&!(q.done&&q.failed));
}

const reliefBearings189=new WeakMap();
function reliefSite189(j){
 const q=j.relief189;
 if(q.job===12||q.job===13||q.job===16)return q.sites[q.fires?2:0];
 return q.sites[q.job===8||q.job===14?Math.min(2,q.fires):q.job===1||q.job===6?2:1];
}
function byFlag189(j){
 const p=fieldPoint(reliefSite189(j));
 return dist(j,p)<2.65&&bestiarySight(j,p);
}
function reliefWares189(j){return j.nodes.some(n=>n.stash&&n.done&&!n.spentBefore)}
function supplyGoal1810(job,stock){
 return 'Depleted · '+(stock?'1 cache + ':'')+'chart '+(stock?15:30)+'%'+(job===9?' · No kills':' · then flag');
}
function reserve1810(j){
 const different=j.relief189.job===10;
 let first,collected,need=0,have=0;
 for(const n of j.nodes){
  if(!n.stash||n.spentBefore)continue;
  if(!need){first=n.t;need=1}
  else if(!different||first!==n.t)need=2;
  if(!n.done)continue;
  if(!have){collected=n.t;have=1}
  else if(!different||collected!==n.t)return '';
 }
 const map=(2-need)*15;
 if(have<need)return (different?'Kinds ':'Cache ')+have+'/'+need;
 if(map&&exploration(j)<map)return 'Chart '+exploration(j)+'/'+map+'%';
 return '';
}
function fieldTarget1810(job){return ![9,11,17].includes(job)}
function reliefTask189(s,j){
 const q=j.relief189,at=byFlag189(j),where='Reach flag';
 if(q.done)return '✓ Return alive';
 if(q.failed)return 'Lost · Retry next trip';
 switch(q.job){
  case 0:case 9:case 10:{
   const missing=reserve1810(j);
   return missing?missing+(q.job===9?' · No kills':''):where;
  }
  case 11:return 'Foes '+j.kills+'/2 · No loot';
  case 12:return 'Kiln '+(q.fires+1)+' · '+Math.floor(q.ticks)+'/3s';
  case 13:return q.fires?'No kills':'Find scout';
  case 14:return 'Post '+(q.fires+1)+' · '+Math.ceil(q.left)+'s';
  case 15:return at?'Map · Treaty':'Envoy';
  case 16:return q.fires?'Hits '+q.hits+'/1':'Find scout';
  case 17:return 'Sites '+Math.min(j.found,2)+'/2 · '+exploration(j)+'/35%';
  case 18:return at?'Map · Code '+q.fires+'/3':'Code';
  case 19:return 'Sealed · '+Math.floor(q.ticks)+'/5s';
  case 1:return j.kills<3?'Fight '+j.kills+'/3':where;
  case 2:return 'Hold '+Math.floor(q.ticks)+'/8s';
  case 3:return 'No kills';
  case 4:return Math.max(0,Math.ceil(q.left))+'s';
  case 5:return at?'Map · Meet envoy':'Envoy';
  case 6:return 'Scout · '+(4-q.hits)+' hits left';
  case 7:return exploration(j)<30?'Chart '+exploration(j)+'/30%':where;
  case 8:return 'Flame '+q.fires+'/3';
 }
}
function reliefBearing189(j){
 const q=j.relief189;
 if(q.done||q.failed||byFlag189(j))return '';
 const goal=reliefSite189(j),cell=fieldCell(j.x,j.z),prior=reliefBearings189.get(q);
 if(prior?.cell===cell&&prior.goal===goal)return prior.text;
 const {dist}=fieldFlood(j.grid,cell);
 let next=goal;
 while(dist[next]>1)next=adj23(next).find(k=>dist[k]===dist[next]-1);
 const text=heading(fieldPoint(cell),fieldPoint(next))+' '+Math.max(1,dist[goal]);
 reliefBearings189.set(q,{cell,goal,text});return text;
}
function reliefHint189(j){
 const q=j.relief189;
 if(q.done||q.failed)return '';
 const show=fieldTarget1810(q.job)&&(![0,10].includes(q.job)||!reserve1810(j))&&(q.job!==1||j.kills>=3)&&(q.job!==7||exploration(j)>=30);
 return '⚑ '+reliefTask189(state,j)+(show?' '+reliefBearing189(j):'');
}
function finishRelief189(j,win){
 const q=j.relief189;
 if(q.done||q.failed)return;
 q.done=win;q.failed=!win;
 if(typeof state!=='undefined'&&state.journey===j){
  save();toast(vows189[q.job][0]+' · '+reliefTask189(state,j));
  if(win)soundCue('gear');
 }
}
function tickRelief189(j,dt){
 const q=j.relief189;
 if(!q||q.done||q.failed||j.deep6?.below||j.road||j.hp<=0)return;
 const near=byFlag189(j);
 switch(q.job){
  case 0:case 10:if(near&&!reserve1810(j))finishRelief189(j,true);break;
  case 1:if(near&&j.kills>=3)finishRelief189(j,true);break;
  case 2:
   q.ticks=near?Math.min(8,q.ticks+dt):0;
   if(q.ticks===8)finishRelief189(j,true);
   break;
  case 3:if(j.kills||near)finishRelief189(j,!j.kills);break;
  case 4:
   q.left=Math.max(0,q.left-dt);
   if(!q.left||near)finishRelief189(j,!!q.left);
   break;
  case 6:
   if(j.hp<q.last)q.hits++;
   q.last=j.hp;
   if(q.hits>4||near)finishRelief189(j,q.hits<=4);
   break;
  case 7:if(near&&exploration(j)>=30)finishRelief189(j,true);break;
  case 8:if(near&&++q.fires===3)finishRelief189(j,true);break;
  case 9:if(j.kills||!reserve1810(j))finishRelief189(j,!j.kills);break;
  case 11:if(reliefWares189(j)||j.kills>=2)finishRelief189(j,!reliefWares189(j));break;
  case 12:
   q.ticks=near&&j.hp>=q.last?Math.min(3,q.ticks+dt):0;
   q.last=j.hp;
   if(q.ticks===3){q.ticks=0;if(++q.fires===2)finishRelief189(j,true)}
   break;
  case 13:case 16:
   if(!q.fires){
    if(near){q.fires=1;q.last=j.hp;if(q.job===13)q.oath1810=j.kills}
   }else{
    if(j.hp<q.last&&q.job===16)q.hits++;
    q.last=j.hp;
    const broken=q.job===13?j.kills>q.oath1810:q.hits>1;
    if(broken||near)finishRelief189(j,!broken);
   }
   break;
  case 14:
   q.left=Math.max(0,q.left-dt-(j.hp<q.last?8:0));q.last=j.hp;
   if(!q.left)finishRelief189(j,false);
   else if(near&&++q.fires===3)finishRelief189(j,true);
   break;
  case 17:if(j.found>=2&&exploration(j)>=35)finishRelief189(j,true);break;
  case 19:
   if(reliefWares189(j))finishRelief189(j,false);
   else if((q.ticks=near?Math.min(5,q.ticks+dt):0)===5)finishRelief189(j,true);
   break;
 }
}
function envoyPrice1810(s,j){
 return joins189(s,5)||j.relief189.job===15&&exploration(j)>=30?0:3;
}
function code1810(j){
 const start=((j.seed>>>0)+j.relief189.turn)%3,step=j.seed%2?1:2;
 return [start,(start+step)%3,(start+2*step)%3];
}
function signals1810(j){
 const q=j.relief189,icons=['fire','shield','heart'],names=['Fire','Shield','Heart'];
 const code=code1810(j);
 return '<div class="signals1810"><div>'+code.map((id,i)=>'<span class="'+(i<q.fires?'lit':i===q.fires?'next':'')+'">'+(i<q.fires?'✓':glyph(icons[id]))+'</span>').join(' · ')+'</div>'+
 icons.map((pic,k)=>btn('parley189:'+q.turn+'-'+q.fires+'-'+k,glyph(pic),'',names[k])).join('')+'</div>';
}
function reliefCard189(s,j){
 const q=j.relief189,[name,pic]=vows189[q.job],r=province189(s,j.expanse);
 const pay=envoyPrice1810(s,j),at=!q.done&&!q.failed&&byFlag189(j),meet=[5,15].includes(q.job)&&at;
 let hint=q.done||q.failed?'':delivery189(s,j.expanse,r,q.plan).goal;
 if(hint&&[0,9,10].includes(q.job)&&j.nodes.some(n=>n.stash&&n.spentBefore)){
  const samples=j.nodes.filter(n=>n.stash&&!n.spentBefore);
  const shortage=2-Math.min(2,q.job===10?new Set(samples.map(n=>n.t)).size:samples.length);
  if(shortage)hint=supplyGoal1810(q.job,2-shortage);
 }
 const bearing=hint&&fieldTarget1810(q.job)?reliefBearing189(j):'';
 return '<section class="relief189"><b>'+glyph(pic)+name+' · '+reliefTask189(s,j)+'</b>'+
 (hint?'<small>'+hint+(bearing?' · ⚑ '+bearing:'')+'</small>':'')+
 (at&&q.job===18?signals1810(j):'')+
 (meet?cta('parley189:'+q.turn,icon('quest')+(pay?'Share 3 food · '+s.food+' held':'Envoy treaty'),'green',s.food<pay):'')+'</section>';
}
function parley189(arg){
 const j=state.journey,q=j?.relief189;
 if(!q||q.done||q.failed||!byFlag189(j)||j.deep6?.below||j.road||j.hp<=0||modal.hidden)return;
 const m=/^(\d{1,6})(?:-([012])-([012]))?$/.exec(arg);
 if(!m||String(q.turn)!==m[1]||!modal.querySelector('.relief189 [data-do="parley189:'+arg+'"]'))return;
 if(q.job===18){
  if(+m[2]!==q.fires)return;
  if(+m[3]===code1810(j)[q.fires])q.fires++;
  else{q.fires=0;toast('Code reset')}
  if(q.fires===3)finishRelief189(j,true);else save();
  fieldMap(j);return;
 }
 if(![5,15].includes(q.job)||m[2]!=null)return;
 const price=envoyPrice1810(state,j);if(state.food<price)return;
 state.food-=price;finishRelief189(j,true);fieldMap(j);
}
function realmReturn189(s,j,fell){
 const q=j.relief189,i=j.expanse;
 if(!q||j.under43||!Number.isInteger(i))return '';
 const r=province189(s,i);
 delete j.relief189;
 if(!s.reaches189?.[i]||q.turn!==r.turn||q.plan!==r.plan)return '';
 const [title]=vows189[q.job];
 if(fell||j.hp<=0||q.failed||!q.done){
  if(q.failed||fell)r.loss=Math.min(3,r.loss+1);
  return '<p>'+title+' · '+(q.failed||fell?'Retry in '+regions23[i].name:'Still open')+'</p>';
 }
 const name=drama189(i,r)[0],k=q.k,[clan,pic,effect]=banners189[k];
 const {local,qty,gold,ore,xp}=reliefPay189(s,i,r,k,j.tier,j.cleared);
 s[local]+=qty;s.gold+=gold;if(ore)s.domain.ore+=ore;
 r.turn++;r.plan=-1;delete r.return1810;r.flag=k;r.loss=0;
 r.links[k]=Math.min(3,r.links[k]+1);
 s.xp+=xp;
 const message=name+' · '+clan+' '+r.links[k]+'/3';
 if(s.domain?.log)recordDeed(s,message);
 return '<p>'+glyph(pic)+' '+message+'<br>'+glyph(local)+'+'+qty+(gold?' '+glyph('gold')+'+'+gold:'')+(ore?' '+glyph('ore')+'+'+ore:'')+' · +'+xp+' XP'+
 (r.links[k]===3?'<br>'+effect:'')+'</p>';
}
function guards189(s){
 return {ward:ally189(s,1),drill:joins189(s,0)};
}
function armyTreaty189(s){
 const {ward,drill}=guards189(s);
 const full=['stable','barracks'].every(t=>s.town.some(b=>b.t===t&&b.l>0));
 return ward||drill?'<small class="allies189">'+[ward?'Garrison · '+(full?'9s volleys':'Reserve troop')+' · +1 repair (max 5)':'',drill?'Military · +8% training (max 65%)':''].filter(Boolean).join(' · ')+'</small>':'';
}
function terrainShift189(r,grid){
 if(!r||r.flag<0)return;
 // Cut lanes before the barrier is carved. Province gates always remain mandatory.
 for(let x=-12;x<=12;x++)for(let z=-12;z<=12;z++){
  const cut=r.flag===0?Math.abs(z)===8:r.flag===1?Math.abs(x-z)===3:r.flag===2?Math.abs(x)===6:Math.abs(Math.hypot(x,z)-10)<.85;
  if(cut)grid[fieldId(x,z)]=1;
 }
}
function reliefChart189(el,j,mini=false){
 const q=j.relief189;
 if(!q||q.failed||q.done||!fieldTarget1810(q.job)||!el||!trailCharts.get(j)?.map)return;
 const k=reliefSite189(j);
 if(!j.fog[k])return;
 const c=el.getContext('2d'),{pos}=trailCharts.get(j).map,[px,py]=pos(j),[x,y]=pos(fieldPoint(k));
 c.save();
 if(mini){c.translate(160,160);c.scale(2.55,2.55);c.translate(-px,-py)}
 chartLine(c,[[x-5,y+6],[x-5,y-8],[x+7,y-4],[x-4,y]],'#422859',2,'#e2a1ff');
 c.restore();
}

function reliefScene189(s,j){
 const r=s.reaches189?.[j.expanse],q=j.relief189;
 if(!r||j.under43||r.flag<0&&!q)return;
 const timber=0x6b4026,stone=0x9c9daa,cream=0xf9daaa;
 let camp,marker,scout;
 const floor=p=>j.land42?landRise42(j,p):0;
 const model=g=>{const o=bake(g,false);root3.add(o);return o};
 if(r.flag>=0){
  const g=new T.Group(),color=[0xc47732,0x485e8b,0x1d8571,0x4a9c45][r.flag];
  if(r.flag===0){
   for(const x of [-.6,.6]){
    box3(g,cream,x,.47,0,.9,.94,1);
    cone(g,color,x,1.25,0,.91,.79);
    box3(g,timber,x,.31,.515,.28,.59,.07);
   }
   for(let n=0;n<4;n++)box3(g,0xe0ba42,-.72+n*.46,.09,.87,.29,.18,.29);
  }else if(r.flag===1){
   box3(g,stone,0,.94,0,1.28,1.88,1.28);
   for(let i=-1;i<=1;i++)box3(g,stone,.5*i,2,.5,.25,.33,.38);
   box3(g,timber,0,1.29,.65,.19,.48,.065);
   box3(g,timber,0,.36,.65,.45,.72,.065);
  }else if(r.flag===2){
   for(const x of [-.75,.75])for(const z of [-.44,.44])post(g,timber,x,.61,z,.087,1.22);
   for(let i=-3;i<=3;i++)box3(g,i%2?color:cream,.26*i,1.3,0,.266,.16,1.26).rotation.x=.23;
   box3(g,timber,0,.31,.41,1.42,.62,.5);
   for(let k=0;k<6;k++)box3(g,k%2?0xd84926:0xeda93e,-.57+.22*k,.7,.41,.2,.19,.21);
  }else{
   for(const x of [-.65,0,.65]){
    post(g,timber,x,.51,0,.1,1.02);
    for(let i=0;i<2;i++)cone(g,color,x,1+i*.43+(x===0?.35:0),0,.62-.14*i,1.23);
   }
  }
  const pole=1.38+.44*r.links[r.flag];post(g,timber,-.93,pole*.5,-.39,.063,pole);
  box3(g,color,-.65,pole-.14,-.39,.57,.29,.075);
  camp=model(g);const p={x:-1.6,z:29.3};camp.position.set(p.x,floor(p),p.z);
 }
 if(q&&fieldTarget1810(q.job)){
  const g=new T.Group();
  post(g,timber,0,1,0,.075,2.15);box3(g,0xd088ff,.45,1.81,0,.88,.51,.09);
  for(let i=0;i<8;i++)box3(g,cream,.97*Math.sin(i*Math.PI/4),.08,.97*Math.cos(i*Math.PI/4),.42,.069,.16).rotation.y=i*Math.PI/4;
  if([8,12,18].includes(q.job)){post(g,timber,.6,.41,.47,.12,.82);cone(g,0xff9827,.6,1,.47,.24,.66)}
  marker=model(g);
  if([5,6,13,15,16].includes(q.job)){
   const o=new T.Group();box3(o,0x5066a3,0,.54,0,.47,.71,.43);box3(o,0xffcb98,0,1,.015,.36,.32,.33);
   for(const x of [-.12,.12])box3(o,timber,x,.15,0,.16,.3,.19);
   cone(o,0x744c8a,0,1.27,0,.33,.37);scout=model(o);
  }
 }
 const track=[];
 return t=>{
  if(camp)camp.visible=dist(j,camp.position)<sight(j);
  if(!marker)return;
  const p=fieldPoint(reliefSite189(j)),live=!q.failed&&!q.done;
  marker.visible=live&&dist(j,p)<sight(j)&&bestiarySight(j,p);
  if(marker.visible)marker.position.set(p.x,floor(p),p.z);
  if(!scout)return;
  const follow=q.job===6||([13,16].includes(q.job)&&q.fires);
  scout.visible=live&&(follow||marker.visible);
  if(!follow)scout.position.set(p.x-.51,floor(p),p.z);
  else if(live){
   if(!track.length||dist(j,track.at(-1))>.2)track.push({x:j.x,z:j.z});
   if(track.length>7)track.shift();
   const v=track[0];
   scout.position.set(v.x,floor(v)+(s.motion6?0:.054*Math.abs(Math.sin(t*8))),v.z);
   scout.rotation.y=Math.atan2(j.x-v.x,j.z-v.z);
  }
 };
}
function buildingPair189(s,t){
 const k=crafts189.findIndex(row=>row.slice(2,4).includes(t));
 if(k<0)return '';
 const [title,pic,a,b,perk]=crafts189[k],near=joins189(s,k);
 return '<div class="linkedSite189'+(near?' lit':'')+'">'+glyph(pic)+'<span><strong>'+title+' · '+(near?'Linked':structures[a===t?b:a][0]+' within 7 tiles')+'</strong><small>'+perk+'</small></span></div>';
}
