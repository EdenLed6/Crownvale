'use strict';
// Each witness has a three-act dispute. Verdict bits change later leads and the ending.
const witnesses43=[
 [0,1,'Bells in the bark',
  ['A bell tolls inside a young tree. Una finds a child’s boot beside its roots.','Cut the roots','Call the pack'],
  ['A tunnel runs under the orchard.','The dogs carry acorns out of the tunnel.','The missing children planted an escape trail.','Hide the trail','Mark a refuge'],
  ['Only the runaways know this path.','Refuge lanterns draw a collector.','He carries the boot’s twin. He is looking for his son.','Let Una guide him','Send a letter']],
 [6,14,'The second wake',
  ['Neris finds two wakes behind a boat with one oar.','Board the boat','Dive below'],
  ['A stowaway mouths a warning.','A raft is tied to the keel.','A silent crew ferries debtors away.','Pay their passage','Expose the captain'],
  ['One last name is missing.','Half the harbor testifies.','The port judge signed every ticket.','Hold a hearing','Open the fleet']],
 [4,13,'The glass well',
  ['Sahir draws warm glass from a cold well. Tiny footprints run across it.','Break the crust','Shade the well'],
  ['Steps lead into a salt cave.','A hidden map cools into view.','The water runs uphill every night.','Follow the siphon','Turn the valve'],
  ['A nursery sleeps at the outlet.','Cradles rock above dry pipes.','There is water for one harvest.','Save the seed','Share by cup']],
 [2,15,'The thaw ledger',
  ['A winter tax is carved into the lake. Edda recognizes her own hand.','Take a rubbing','Lift the slab'],
  ['The debt is dated tomorrow.','A second tally lies below.','Somebody is selling the spring thaw.','Buy one day','Break the auction'],
  ['A single warm day remains.','The bidders abandon the ice road.','A caravan is still halfway across.','Haul the sleds','Float the convoy']],
 [3,7,'A hammer at rest',
  ['Cair hears a hammer striking after the forge shuts. Its owner died in the fire.','Stop the wheel','Let it strike'],
  ['A code remains on the flywheel.','A second hammer answers.','Workers are trapped below the ash.','Vent the mine','Flood the furnace'],
  ['Smoke spells out a name.','Steam exposes a maker’s mark.','The foreman sealed his own exit to save the apprentices.','Rebuild his forge','Give them the keys']],
 [5,11,'A borrowed name',
  ['A dead woman presents her own burial papers to Vey.','Trust her voice','Read the seal'],
  ['She recalls a lullaby.','The wax holds a reed seed.','Every house along one bank has lost its name.','Search the reeds','Question the choir'],
  ['Woven tags float in the channel.','The names survive in a hymn.','The clerk traded identities to hide refugees.','Keep the aliases','Restore the rolls']],
 [15,2,'The echo post',
  ['Tala receives an answer to a letter she has yet to write.','Seal the reply','Shout to the pass'],
  ['Wet ink stains a map.','A horn sounds below.','Another courier has been sending avalanche warnings.','Light the ridge','Close the pass'],
  ['The beacons reach a lone tent.','A tent blocks the old descent.','The warning came from an exile.','Lift the sentence','Build an outpost']],
 [7,8,'An hour of light',
  ['Pell finds a lamp that burns a memory instead of oil.','Snuff the lamp','Read the flame'],
  ['A lost street goes dark.','A wedding appears in the flame.','A bride sold a year to light the stairs.','Find the wick','Trace the stairs'],
  ['Her name circles the wick.','A portrait waits below.','She asks to remember one face.','Restore the year','Paint the face']],
 [16,0,'Queen of briars',
  ['Iri opens a hive full of white thorns. Each thorn points east.','Move the hive','Free the queen'],
  ['A second swarm follows.','The queen heads east.','The orchard has been poisoned to repel soldiers.','Carry clean comb','Find the poisoner'],
  ['A brood wakes in the comb.','The poisoner tends a hidden hive.','The last wild strain can save the valley.','Seed the hills','Guard the brood']],
 [6,9,'A hull of doors',
  ['Koa finds a ship built from the doors of a drowned village.','Try the locks','Ring the ship bell'],
  ['Each key is warm.','Someone answers below deck.','The passengers claim the ship is their village.','Map the cabins','Find the keel'],
  ['A cabin stands open for strangers.','The keel is a threshold stone.','The council demands a home port.','Grant a berth','Recognize a free ship']],
 [17,12,'The white pennant',
  ['Ruan sees a surrender flag sewn from both armies’ colors.','Raise the pennant','Follow the seam'],
  ['Two archers lay down their bows.','A field surgeon signed the hem.','A hidden ward treats both sides.','Guard the ward','Move the wounded'],
  ['An officer waits outside.','An empty cot bears a crest.','The missing commander has enlisted as a nurse.','Protect the secret','Call a truce']],
 [19,18,'The last margin',
  ['Mara finds a blank page where the founding oath should be.','Dust the page','Hold it to daylight'],
  ['A village appears in charcoal.','A watermark shows twelve roads.','The founders left space for the people who came after.','Gather signatures','Trace the roads'],
  ['Every name has a different hand.','Every road returns to a door.','The last line belongs to the keeper of the realm.','Give the towns a vote','Bind the crown to service']]
];
const blankEcho43=()=>({record:[],active:-1,proof:0,moves:[],log:[]});
const past43=(e,r)=>e.record.filter(n=>Math.floor(n/6)===r);
const openBook43=(s,r)=>Number.isInteger(r)&&r>=0&&r<12&&r<=sagaRegion(s)&&s.chapter>=(r?10:2)&&(r<4||lvl(s,'keep')>=r);
function case43(s){
 const e=s.echo43;
 if(!e||e.active<0)return null;
 const id=e.active,r=Math.floor(id/3),a=id%3,list=past43(e,r),prior=list.at(-1)%2||0;
 const [first,last,title,...acts]=witnesses43[r],words=acts[a];
 const kind=(r*5+(a===2?3:0))%6,seed=7*r+3*a+prior;
 const lands=a===2?[last,first]:[first,last];
 const routes=a?lands.map((land,k)=>({land,kind:(r+prior*2+a*3+k*4)%8})):[];
 return {id,r,a,kind,seed,title,words,list,routes,e,prior};
}
const routes43=['Take Wind','Take Lantern','Take Shelter','Complete a side trail','Return at 60%+ HP','Chart 55%','Win at risk 2+','Leave all caches sealed'];
function meets43(s,j,g){
 if(j.expanse!==g.land||j.hp<=0||!j.cleared)return false;
 return g.kind<3?j.land42?.boon===g.kind:
  g.kind===3?!!j.front43?.done:g.kind===4?j.hp>=.6*health(s):g.kind===5?exploration(j)>=55:g.kind===6?j.tier>=2:!j.nodes.some(n=>n.stash&&n.done&&!n.spentBefore);
}
function recordEcho43(s,j,fell){
 const c=case43(s);
 if(!fell&&j.cleared&&j.hp>0&&j.expanse!=null){
  const e=s.echo43??=blankEcho43();
  const bonus=detour43(s,j.expanse);
  if(bonus&&meets43(s,j,bonus)){s.steel++;s.xp+=20;j.xp=(j.xp||0)+20;j.steelEarned=(j.steelEarned||0)+1;j.detour43=true}
  e.log.push(j.expanse);if(e.log.length>16)e.log.shift();
  if(c&&!e.proof){
   const i=c.routes.findIndex(g=>meets43(s,j,g));
   if(i!==-1){e.proof=i+1;return true}
  }
 }
 return false;
}

// Six small deterministic puzzles. Replay inputs rather than trusting solved flags on load.
const lamps43=[11,23,38,89,186,308,200,464,416];
const pours43=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]];
const sum43=a=>a.reduce((n,k)=>n+k,0);
function puzzle43(c){
 const {seed,kind}=c;
 const num=i=>1+((i*7+seed*5)%9);
 if(kind===0){
  const m=lamps43[(seed+1)%9]^lamps43[(seed+4)%9]^lamps43[(seed+5)%9]^lamps43[(seed+7)%9];
  return {start:m,count:9,hint:'Put out every light · taps flip a cross',done:v=>v===0,step:(v,i)=>v^lamps43[i]};
 }
 if(kind===1){
  const caps=[[8,5,3],[10,7,3],[12,7,5],[14,9,5]][seed%4],goal=caps[0]/2;
  return {start:[caps[0],0,0],count:6,caps,hint:'Pour until two jars hold '+goal,done:v=>v.filter(x=>x===goal).length===2,step:(v,i)=>{
   const [a,b]=pours43[i],n=Math.min(v[a],caps[b]-v[b]);
   if(n){const w=v.slice();w[a]-=n;w[b]+=n;return w}
  }};
 }
 if(kind===2){
  const v=[1+seed%3,1+(seed>>1)%3,1+(seed>>2)%3];
  return {start:v,count:3,hint:'Point north · each dial turns its right neighbor',done:w=>!sum43(w),step:(w,i)=>w.map((a,k)=>(a+(i===k||i+1===k?1:0))%4)};
 }
 if(kind===3){
  const weights=Array.from({length:9},(_,i)=>num(i)+1);
  const goal=14+seed%8;
  const total=v=>sum43(weights.filter((_,i)=>v&(1<<i)));
  return {start:0,count:9,weights,total,hint:'Balance three weights · '+goal,done:v=>total(v)===goal&&clueCount({mask:v})===3,step:(v,i)=>
   v&(1<<i)||clueCount({mask:v})<3?v^(1<<i):undefined};
 }
 if(kind===4){
  const n=4+seed%3,target=Array.from({length:n},(_,i)=>i+1);
  const reverse=(v,i)=>v.slice(0,i+2).reverse().concat(v.slice(i+2));
  let start=target;
  for(let i=0;i<4;i++)start=reverse(start,(seed+i)%(n-1));
  if(String(start)===String(target))start=target.slice().reverse();
  return {start,count:n-1,hint:'Order the books · flip a group from the left',done:v=>String(v)===String(target),step:reverse};
 }
 const start=[0,2,6,8,1,3,5,7][seed%8];
 return {start:[start,1<<start],count:9,hint:'Ride once to every edge square · L jumps',done:v=>v[1]===495,step:([pos,mask],i)=>{
  const d=Math.abs(pos%3-i%3)*Math.abs(Math.floor(pos/3)-Math.floor(i/3));
  if(d===2&&!(mask&(1<<i)))return [i,mask|(1<<i)];
 }};
}
function board43(c){
 const p=puzzle43(c);
 let v=p.start;
 for(const n of c.e.moves){
  if(!Number.isInteger(n)||n<0||n>=p.count||p.done(v))return null;
  v=p.step(v,n);if(v===undefined)return null;
 }
 return {p,v};
}
function solution43(c){
 const {p,v}=board43(c),queue=[[v,[]]],seen=new Set([String(v)]);
 for(let k=0;k<queue.length;k++){
  const [x,path]=queue[k];
  if(p.done(x))return path;
  for(let i=0;i<p.count;i++){
   const y=p.step(x,i);
   if(y!==undefined&&!seen.has(String(y))){seen.add(String(y));queue.push([y,path.concat(i)])}
  }
 }
 return [];
}
function validEcho43(s){
 const e=s?.echo43;
 if(e===undefined)return true;
 if(!e||!Array.isArray(e.record)||e.record.length>36||!Array.isArray(e.moves)||e.moves.length>64||
  !Array.isArray(e.log)||e.log.length>16||!e.log.every(i=>Number.isInteger(i)&&i>=0&&i<20)||
  !Number.isInteger(e.active)||e.active< -1||e.active>35||![0,1,2].includes(e.proof))return false;
 const counts=Array(12).fill(0);
 for(const n of e.record){
  const r=Math.floor(n/6);
  if(!Number.isInteger(n)||n<0||n>=72||!openBook43(s,r)||Math.floor(n/2)%3!==counts[r]++)return false;
 }
 if(e.active===-1)return !e.moves.length&&!e.proof;
 const c=case43(s);
 if(!openBook43(s,c.r)||counts[c.r]!==c.a||(!c.a&&e.proof))return false;
 return c.a===1||c.a===2&&!e.proof?!e.moves.length:!!board43(c);
}
function echoAct43(s,op,id,n){
 if(s.journey||!Number.isInteger(id)||id<0||id>35)return false;
 const r=Math.floor(id/3),e=s.echo43||blankEcho43();
 if(!openBook43(s,r)||past43(e,r).length!==id%3)return false;
 if(op==='begin'&&e.active===-1){e.active=id;s.echo43=e;return true}
 if(e.active!==id)return false;
 const c=case43(s);
 if(op==='shelve'){e.active=-1;e.moves=[];e.proof=0;return true}
 if(c.a&&!e.proof)return false;
 if(c.a!==1){
  const {p,v}=board43(c);
  if(op==='reset'){e.moves=[];return true}
  if(op==='undo'&&e.moves.length){e.moves.pop();return true}
  if(op==='move'&&Number.isInteger(n)&&n>=0&&n<p.count&&!p.done(v)&&e.moves.length<64&&p.step(v,n)!==undefined){e.moves.push(n);return true}
  if(!p.done(v))return false;
 }
 if(op!=='vote'||(n!==0&&n!==1))return false;
 e.record.push(id*2+n);e.active=-1;e.moves=[];e.proof=0;
 s.xp+=35+c.a*15;
 if(n)s.domain.ink+=1;else s.steel+=2;
 return true;
}

function echoButton43(a,label,cls,aria,off){
 return btn(a,label,cls,aria,off).replace('data-do=','data-echo43=');
}
function bindEcho43(){
 const sheet=modal.querySelector('.echo43');
 if(!sheet)return;
 const board=sheet.querySelector('.pattern0');
 if(board){
  const cells=[...board.querySelectorAll('[data-echo43]')];
  function light(event){
   const i=cells.indexOf(event.target.closest('[data-echo43]'));
   if(i<0)return;
   cells.forEach((cell,n)=>cell.classList.toggle('cross15',!!(lamps43[i]&(1<<n))));
  }
  function release(){cells.forEach(cell=>cell.classList.remove('cross15'))}
  for(const type of ['pointerdown','focusin'])board.addEventListener(type,light);
  for(const type of ['pointerup','pointercancel','focusout'])board.addEventListener(type,release);
 }
 sheet.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-echo43]');
  if(!b||b.disabled||!b.isConnected)return;
  echoInput43(b.dataset.echo43);
 });
}
function renderBoard43(c){
 const {p,v}=board43(c),{id,kind,e}=c;
 if(p.done(v))return '';
 const press=(i,label,aria,active,off=false)=>echoButton43('echo43:move:'+id+':'+i,label,active?'lit':'',aria,off||e.moves.length>=64);
 const cells=f=>Array.from({length:p.count},(_,i)=>f(i)).join('');
 let top='',body='';
 if(kind===0)body=cells(i=>press(i,v&(1<<i)?icon('fire'):'○','Lamp '+(i+1)+(v&(1<<i)?' on':' off'),v&(1<<i)));
 if(kind===1){
  top=v.map((n,i)=>'<b style="--fill:'+n*100/p.caps[i]+'%">'+('ABC'[i])+' '+n+'/'+p.caps[i]+'</b>').join('');
  body=pours43.map(([a,b],i)=>press(i,'ABC'[a]+' → '+'ABC'[b],'Pour '+('ABC'[a])+' to '+('ABC'[b]),false,!p.step(v,i))).join('');
 }
 if(kind===2)body=cells(i=>press(i,'↑→↓←'[v[i]],'Turn dial '+(i+1)+' · '+['North','East','South','West'][v[i]],!v[i]));
 if(kind===3){
  top='<b>Σ '+p.total(v)+'</b>';
  body=cells(i=>press(i,p.weights[i],'Weight '+p.weights[i]+(v&(1<<i)?' selected':''),v&(1<<i),p.step(v,i)===undefined));
 }
 if(kind===4){
  top=v.map(n=>'<b>'+n+'</b>').join('');
  body=cells(i=>press(i,'↶ '+(i+2),'Reverse first '+(i+2)+' books'));
 }
 if(kind===5)body=cells(i=>press(i,v[0]===i?'♞':v[1]&(1<<i)?'✓':i===4?'×':'○','Square '+(i+1),v[0]===i,!p.step(v,i)));
 return '<p>'+p.hint+'</p>'+turns229(e.moves.length,64,!!e.moves.length&&e.moves.length<64&&!Array.from({length:p.count},(_,i)=>i).some(i=>p.step(v,i)!==undefined))+'<div class="measure43">'+top+'</div><div class="tiles43 pattern'+kind+'">'+body+'</div><div class="echoTools">'+
  echoButton43('echo43:undo:'+id,'↶ Undo','','Undo',!e.moves.length)+echoButton43('echo43:reset:'+id,'Reset','','Reset',!e.moves.length)+'</div>';
}
function echoTitle43(id){return witnesses43[Math.floor(id/3)][2]+' · Scene '+(1+id%3)+' of 3'}
function echoBoard43(s){
 if(s.chapter<2||s.journey)return '';
 const e=s.echo43||blankEcho43(),c=case43(s),book=sagaRegion(s);
 const past=e.record.slice().reverse().map(n=>{
  const id=n>>1,r=Math.floor(id/3),a=id%3,act=witnesses43[r][3+a];
  return '<p>✓ '+sagaBooks[r].friend+' · '+act.at(-2+n%2)+(a===2?' · '+legacy43[r][n%2]:'')+'</p>';
 }).join('');
 const log=past?'<details><summary>Decisions · '+e.record.length+'/36</summary>'+past+'</details>':'';
 if(!c){
  const list=Array.from({length:book+1},(_,r)=>r).reverse().filter(r=>openBook43(s,r)&&past43(e,r).length<3);
  const offer=r=>{
   const id=r*3+past43(e,r).length;
   return echoButton43('echo43:begin:'+id,icon('quest')+'<span><b>'+echoTitle43(id)+'</b><small>'+sagaBooks[r].friend+' · '+(id%3?'Field case':'Puzzle')+' · +1 seal</small></span><strong>›</strong>','offer43');
  };
  return '<section class="echo43">'+(list.length?offer(list[0]):'')+(list.length>1?'<details><summary>Other witnesses · '+(list.length-1)+'</summary>'+list.slice(1).map(offer).join('')+'</details>':'')+log+'</section>';
 }
 const {id,r,a,words,routes,prior}=c;
 const field=a&&!e.proof;
 const board=field||a===1?'':renderBoard43(c);
 const details=field?'<p>Frontiers · win either route, then return</p>'+routes.map(g=>'<div class="route43">'+icon(regions23[g.land].pic)+'<b>'+regions23[g.land].name+'</b><span>'+routes43[g.kind]+'</span></div>').join(''):
  board||'<p>+'+(35+a*15)+' XP · +1 seal</p>'+[0,1].map(k=>echoButton43('echo43:vote:'+id+':'+k,'<span>'+words.at(-2+k)+'</span>'+ledgerIcon(k?'ink':'steel')+(k?'+1':'+2'),'vote43',words.at(-2+k)+(k?' · 1 insight':' · 2 starsteel'))).join('');
 return '<section class="echo43 live43"><small>'+sagaBooks[r].friend+' · '+sagaBooks[r].name+'</small><h3>'+echoTitle43(id)+'</h3><p>'+(a?words[prior]+' '+words[2]:words[0])+'</p>'+details+
  '<details><summary>Case options</summary>'+echoButton43('echo43:shelve:'+id,'Restart later · lose current clues')+'</details>'+log+'</section>';
}
const legacy43=[
 ['Una brings two more families home','Letters cross the wood in little brass bells'],
 ['A jury sails with each ship','The harbor takes in runaways'],
 ['A seed vault opens in the dunes','Water sellers close their stalls'],
 ['An ice road bears Edda’s name','The spring fleet flies a snow flag'],
 ['A hammer rings each dusk','The apprentices own the mill'],
 ['The bank shelters travelers','The old families reclaim their plots'],
 ['The exile carries the post','Tala trains watchkeepers'],
 ['The bride teaches the old songs','Portraits light the steps'],
 ['Wild hives return to the valley','A queen sleeps under guard'],
 ['The ship opens a floating market','Koa drafts a charter at sea'],
 ['The ward bears no banners','Two camps share a kitchen'],
 ['Twelve speakers sit at Highkeep','The crown swears its first oath']
];
function echoInput43(a){
 const [,op,id,n]=a.split(':');
 if(!modal.querySelector('.echo43')||!echoAct43(state,op,Number(id),Number(n)))return;
 save();screen();questPanel();
 modal.querySelector('.echo43')?.scrollIntoView({block:'nearest'});
 if(op==='vote'){soundCue('victory');toast('Seal earned · +'+(35+Number(id)%3*15)+' XP'+(Number(id)%3===2?' · '+legacy43[Math.floor(Number(id)/3)][Number(n)]:''))}
 else if(op==='move')soundCue('gear');
}
function echoTrip43(s,j){
 const c=case43(s);
 if(j.expanse==null)return '';
 const side=detour43(s,j.expanse);
 const g=side||c&&!c.e.proof&&c.routes.find(x=>x.land===j.expanse);
 if(!g)return '';
 const missed=g.kind<3&&j.land42?.boon>=0&&j.land42.boon!==g.kind||g.kind===6&&j.tier<2||g.kind===7&&j.nodes.some(n=>n.stash&&n.done&&!n.spentBefore);
 return '<div class="echoTrip43">'+(side?'Detour':sagaBooks[c.r].friend)+' · '+routes43[g.kind]+' · '+(meets43(s,j,g)?'✓ Return':missed?'Try next trip':'Win')+'</div>';
}
function echoMap43(s,places,mark){
 if(places[0]?.[0]?.startsWith('land:'))freshMarks43(s,places);
 const c=case43(s);
 if(!c||c.e.proof||!c.a)return;
 for(const g of c.routes){
  const index=places.findIndex(p=>p[0]==='land:'+g.land);
  if(index>=0)mark(modal.querySelector('.cvPin[data-index="'+index+'"]'),'echoRoute43');
 }
}

// The map offers three detours after a frontier return. No login clock, roll or reroll.
function freshRoutes43(s){
 const log=s.echo43?.log;
 if(!log?.length)return [];
 const recent=log.slice(-4),last=regions23[log.at(-1)].job;
 const freq=i=>log.filter(v=>v===i).length;
 // resolveField books this win before the homecoming screen settles the offer.
 const credited=s.journey?.cleared?s.journey.expanse:-1;
 const rank=i=>((s.outlands?.[i]||0)-Number(i===credited)+freq(i)*2);
 const turn=log.reduce((n,v)=>(n*17+v+1)%1999,13);
 const sorted=regions23.map((_,i)=>i).filter(i=>!recent.includes(i)&&regions23[i].job!==last);
 sorted.sort((a,b)=>rank(a)-rank(b)||((a*13+turn)%23)-((b*13+turn)%23));
 const offers=typeof pickOffers5==='function'?pickOffers5(s,sorted,rank,turn):[];
 if(!offers.length)for(const land of sorted){
  if(offers.some(g=>regions23[g.land].job===regions23[land].job))continue;
  offers.push({land,kind:(turn+3*offers.length)%8});
  if(offers.length===3)break;
 }
 // Rotate preference slots so a player favoring one position still sees neglected lands.
 const offset=turn%3;
 return offers.slice(offset).concat(offers.slice(0,offset));
}
function freshMarks43(s,places){
 if(case43(s)?.routes.length&&!s.echo43.proof)return;
 for(const {land,kind} of freshRoutes43(s)){
  const i=places.findIndex(p=>p[0]==='land:'+land);
  const b=modal.querySelector('.cvPin[data-index="'+i+'"]');
  if(!b)continue;
  b.classList.add('freshRoute43');
  b.setAttribute('aria-label',b.getAttribute('aria-label')+', Detour, '+routes43[kind]+', 1 extra steel');
 }
}
function detour43(s,i){
 if(case43(s)?.routes.length&&!s.echo43.proof)return null;
 return freshRoutes43(s).find(g=>g.land===i);
}
