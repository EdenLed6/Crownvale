'use strict';
// The original investigations remain playable in Side quests. Their two resolutions seed these sequels.
const threads5=[
 ['Three short notes','Kit','heart',[
  ['The cellar key','The millers pull three families out of the chute.','In Mara’s notes, Kit finds three families living beneath the mill.','Give them shelter','Open a school'],
  ['A borrowed face','Kit spots a stranger counting beds in the refuge.','A pupil catches a stranger copying the school roll.','Question the spy','Follow in disguise'],
  ['The old lock','The spy names a barge taking children across the lock.','Kit follows a blue cloak to a prison barge.','Free the pilot','Take her ledger'],
  ['Bread for winter','The pilot leads Kit to the grain ships.','Kit finds hidden flour in the captain’s accounts.','Feed the village','Back the bargemen'],
  ['The silent convoy','The villages send carts to the front. None return.','The bargemen report abandoned wagons beyond the gate.','Parley at dawn','Open the road'],
  ['Names in charcoal','A deserter draws a vault under the chapel.','The convoy brings back a page of forbidden script.','Publish the names','Guard the archive'],
  ['Keeper of the bells','Now grown, Kit stands for election with the lost families.','Kit carries their secret to the last council.','Elect Kit','Appoint a marshal']
 ]],
 ['The red tickets','Ona','brassKey',[
  ['The clerk’s daughter','The fugitive clerk leaves a child at the ferry.','The rescued prisoners give Ona a purse of tickets.','Offer sanctuary','Keep watch'],
  ['The crossing','Ona hears the prisoners singing under the pier.','Ona sees lanterns being lowered through the boards.','Move the witnesses','Evacuate the pier'],
  ['A hollow coin','A witness names the buyer of stolen identities.','A purse turns up on the deserted quay.','Break the mint','Hire the mint'],
  ['The seventh lock','The counterfeiters chain the river shut.','Ona finds the mint paying a lock keeper twice.','Cut the toll chain','Give pilots the key'],
  ['The salt vault','A sunken customs house holds the last register.','A pilot gives Ona directions to a flooded archive.','Return the records','Protect the aliases'],
  ['The fire boats','Those named in the register come back in force.','Masked boatmen try to burn the aliases.','Sink the fireboats','Protect the docks'],
  ['A name of her own','Ona floats a new charter on a blackened plank.','Ona gathers the survivors on the old dock.','Seat the pilots','Give each family a vote']
 ]],
 ['The broken seal','Tern','fire',[
  ['The third order','A shard of the melted seal hides another order.','A reply to the decoy reaches Tern before dawn.','Warn the sentry','Send a scout'],
  ['An empty fort','The sentry sees smoke below the granary.','The scout follows sparks to a shuttered mill.','Defend the stores','Evacuate the fort'],
  ['The hidden levy','A pay chest contains wages for soldiers who never came.','A clerk flees with the ghost regiment’s wages.','Refund the villages','Equip the guard'],
  ['The wax seller','Tern finds the wax seller using the stolen coins.','A recruit remembers seeing a hawk stamped in honey.','Offer amnesty','Put her on trial'],
  ['The watchmaker','The seller reveals who made the false orders.','A witness shows how the courier entered the tower.','Disable the bell','Change its code'],
  ['A white feather','A deaf messenger carries the surrender across the marsh.','The enemy answers with a white feather.','Exchange prisoners','Share the pass'],
  ['The last dispatch','Tern carries the captives’ votes in a saddlebag.','Tern brings a petition from both sides of the pass.','Retire the army','Keep a joint watch']
 ]]
];
const episodes5=[[0,1,2,3,4,5,6],[1,2,3,0,5,4,6],[5,4,3,1,0,2,6]];
const loyalties5=[[[0,2],[1,3],[2,0],[3,1],[1,0],[2,3],[0,1]],[[0,1],[2,0],[1,3],[0,3],[2,1],[1,0],[3,0]],[[1,2],[3,0],[0,1],[3,2],[1,2],[0,3],[2,1]]];
const emptyStories5=()=>({decisions:[],ferry:[],wax:[],open:-1,moves:[]});
const history5=(a,i)=>[a.decisions,a.ferry,a.wax][i];
function scene5(s){
 const a=s.stories5;
 if(!a||a.open<0)return null;
 const i=a.open,line=history5(a,i),k=line.length,prior=(line.at(-1)||s.inquiries[i].choice)-1;
 const [title,one,two,left,right]=threads5[i][3][k];
 return {i,k,title,lead:prior?two:one,choices:[left,right],type:episodes5[i][k],seed:2*i+prior,prior,party:loyalties5[i][k]};
}
function validStories5(s){
 const a=s?.stories5;
 if(a===undefined)return true;
 if(!a||![-1,0,1,2].includes(a.open)||!Array.isArray(a.moves)||a.moves.length>48)return false;
 for(let i=0;i<3;i++){
  const line=history5(a,i);
  if(!Array.isArray(line)||line.length>7||!line.every(k=>k===1||k===2))return false;
  if((line.length||a.open===i)&&(!s.inquiries?.[i]?.choice||line.length+Number(i===a.open)>era5(s)))return false;
 }
 return a.open<0?!a.moves.length:!!storyReplay5(scene5(s),a.moves);
}
const units5=['Pilot','Ember','Powder','Flour'];
const witnessSets5=[
 ['Porter','Cook','Courier'],['Ferryman','Tailor','Baker'],['Clerk','Smith','Sentry']
];
function rules5(c){
 const {seed,type,i,prior}=c;
 if(type===0){
  // Slide the seal rings through three posts. Never crush a narrower ring.
  const target=prior?1:2,posts=['I','II','III'],moves=[[0,1],[1,0],[0,2],[2,0],[1,2],[2,1]];
  return {start:[0,0,0],hint:'Move all rings to '+posts[target]+' · small on large · 1 is smallest',n:6,done:v=>v.every(n=>n===target),
   step:(v,m)=>{
    const [a,b]=moves[m],x=v.indexOf(a),y=v.indexOf(b);
    if(x<0||y>=0&&y<x)return;
    const w=v.slice();w[x]=b;return w;
   },
   display:v=>posts.map((p,n)=>p+' '+(v.map((k,i)=>n===k?['1','2','3'][i]:'').join('')||'·')).join('  |  '),
   label:(_,m)=>moves[m].map(n=>posts[n]).join(' → '),name:'Seal cutting'};
 }
 if(type===1){
  const suspects=witnessSets5[i],culprit=(seed+1)%3;
  const facts=[['I guarded the mill.','I was at the inn.','I rowed the boat.'],['I kept the toll.','I rang the bell.','I swept the pier.'],['I made the wax.','I held the key.','I saw the order.']][i];
  const evidence=[['The mill stood empty.','The inn was locked.','The boat was chained.'],['No toll was taken.','The bell had no rope.','No tracks disturbed the ash.'],['The wax was imported.','The lock had no key.','The order was still sealed.']][i][culprit];
  return {start:0,hint:'Hear all three · find the false claim',n:3,done:v=>v===8,
   step:(v,m)=>v===7||v===9?(m===culprit?8:9):v|1<<m,
   display:v=>v===9?'Contradiction missed · '+evidence:v===7?evidence:'Testimony · '+clueCount({mask:v})+' / 3',
   label:(v,m)=>suspects[m]+(v>=7||v&1<<m?' · '+facts[m]:''),name:'Question witnesses'};
 }
 if(type===2){
  const names=[units5,['Pilot','Fox','Hen','Grain'],['Pilot','Spy','Witness','Seal']][i];
  // A shared boat carries the pilot plus one passenger. Both shores must stay safe.
  const order=prior?[0,3,1,2]:[0,1,2,3];
  return {start:0,hint:'Take all across · never leave '+names[2]+' alone with '+names[1]+' or '+names[3],n:4,done:v=>v===15,
   step:(v,m)=>{
    const x=order[m];
    if(x&&!!(v&1<<x)!==!!(v&1))return;
    const next=v^(1|1<<x),alone=next&1?~next:next;
    if(alone&4&&alone&10)return;
    return next;
   },display:v=>(v&1?'← Boat':'Boat →')+' · '+names.filter((_,n)=>v&1<<n).length+'/4',
   label:(v,m)=>(v&1<<order[m]?'→ ':'← ')+(m?names[order[m]]:'Pilot solo'),name:'River rescue'};
 }
 if(type===3){
  // A bridge takes one cart at a time. Only adjacent teams can trade places.
  const start=[[3,1,4,2,5],[2,4,3,1,5],[3,2,4,5,1],[4,1,3,5,2],[5,3,2,1,4],[1,4,3,5,2]][seed];
  const near=prior?'Lightest':'Heaviest';
  return {start,hint:'Swap neighbors · '+near+' cart first, then in order',n:4,
   done:v=>v.every((x,n)=>x===(prior?n+1:5-n)),
   step:(v,m)=>{const w=v.slice();w[m]=v[m+1];w[m+1]=v[m];return w},
   display:v=>v.join('   ›   '),label:(v,m)=>v[m]+' ↔ '+v[m+1],name:'Caravan planning'};
 }
 if(type===4){
  const attacks=[[1,0,1,2,0],[0,1,2,1,0],[1,2,0,0,1],[0,1,2,0,1],[2,0,1,1,0],[2,1,0,1,2]][seed];
  const pos=['West','Gate','East'];
  return {start:[1,0,0],hint:'Move one post or hold · block 4 of 5 raids',n:3,done:v=>v[2]>=4,
   step:([x,t,h],m)=>t<5&&Math.abs(x-m)<=1?[m,t+1,h+Number(attacks[t]===m)]:undefined,
   display:([x,t,h])=>t===5?'Line broken · Undo or reset':h+'/4 · '+attacks.slice(t).map(q=>pos[q]).join(' › '),
   label:(v,m)=>pos[m]+(v[0]===m?' ◆':''),name:'Hold the line'};
 }
 if(type===5){
  const key=(seed+2)%5,letters=['Oak','Sun','Owl','Reed','Ash'],marks=['♣','☀','◉','≋','✦'];
  const words=[0,3,1,4].map(k=>(k+seed)%5);
  return {start:'',hint:'Decode the inscription · '+marks.map((m,n)=>m+' '+letters[(n+key)%5]).join('   '),n:5,done:v=>v.length===4,
   step:(v,m)=>m===(words[v.length]+key)%5?v+m:undefined,
   display:v=>words.map((x,n)=>n<v.length?'✓':marks[x]).join('   '),label:(_,m)=>letters[m],name:'Read the old tongue'};
 }
 // Convince all three seats without bankrupting one. Each deal consumes a different reserve.
 const req=[[3,1,2],[2,3,1],[1,2,3],[2,1,3],[3,2,1],[1,3,2]][seed];
 const seats=v=>req.map((_,i)=>Number(!!(v&1<<i))+Number(!!(v&1<<(3+(i+1)%3)))+Number(!!(v&1<<(3+(i+2)%3))));
 return {start:0,hint:'Match all three quotas · tap again to withdraw',n:6,done:v=>seats(v).every((n,k)=>n===req[k]),
  step:(v,m)=>v^1<<m,display:v=>['Port','Vale','Keep'].map((k,n)=>k+' '+seats(v)[n]+'/'+req[n]).join(' · '),
  label:(v,m)=>(v&1<<m?'✓ ':'')+['Port','Vale','Keep','Vale + Keep','Port + Keep','Port + Vale'][m],name:'Succession council'};
}
function storyReplay5(c,moves){
 const rule=rules5(c);let value=rule.start;
 for(const m of moves){
  if(rule.done(value)||!Number.isInteger(m)||m<0||m>=rule.n)return null;
  value=rule.step(value,m);
  if(value===undefined)return null;
 }
 return {rule,value,done:rule.done(value)};
}
function storyMove5(s,op,i,k,n){
 if(s.journey||![0,1,2].includes(i)||!s.inquiries?.[i]?.choice)return false;
 const a=s.stories5||emptyStories5(),record=history5(a,i);
 if(k>=7||k!==record.length||k>=era5(s))return false;
 if(op==='begin'&&a.open===-1){a.open=i;s.stories5=a;return true}
 if(a.open!==i)return false;
 if(op==='close'){a.open=-1;a.moves=[];return true}
 if(op==='reset'){a.moves=[];return true}
 if(op==='undo'&&a.moves.length){a.moves.pop();return true}
 const c=scene5(s),{rule,value,done}=storyReplay5(c,a.moves);
 if(op==='move'&&a.moves.length<48&&!done&&Number.isInteger(n)&&n>=0&&n<rule.n&&rule.step(value,n)!==undefined){
  a.moves.push(n);return true;
 }
 if(![1,2].includes(n))return false;
 if(op==='deal'){
  const skill=['Engineer','Assassin','Ranger','Merchant','Knight','Scholar','Diplomat'][c.type];
  if(done||!skill5(s,skill)||s.domain.ink<2)return false;
  s.domain.ink-=2;
 }else if(op!=='vote'||!done)return false;
 record.push(n);a.open=-1;a.moves=[];
 s.xp+=35+k*10;
 recordDeed(s,threads5[i][1]+' · '+c.choices[n-1]);
 return true;
}
function finale5(s){
 const a=s.stories5;
 if(!a)return '';
 return [a.decisions,a.ferry,a.wax].map((line,i)=>{
  if(line.length<7)return '';
  const endings=[
   ['Kit brings the lost families into the hall. He keeps the old whistle as his seal.','Kit leads the road patrol. Three notes still mean a child needs help.'],
   ['Ona pilots the first free ferry.','Ona burns the last red ticket before the assembly.'],
   ['Tern turns the fort into a grain exchange.','Two regiments share one watchfire under Tern.']
  ];
  return '<p>'+endings[i][line[6]-1]+'</p>';
 }).join('');
}
function illustration5(c,value){
 const {type,i}=c;
 const tint=['#305259','#7f3844','#294860','#806141','#563549','#36355c','#564438'][type];
 const prop=(name,x,y,size)=>'<g transform="translate('+x+' '+y+') scale('+size+')">'+dossierProp(name)+'</g>';
 const boat=type===2;
 const token=boat?prop('boat',value&1?216:68,79,.76):prop(['stamp','window','boat','sack','banner','candle','scroll'][type],187,type===4?71:55,type===4?.60:.74);
 const actor=prop(['woman','man','guard'][i],boat?(value&1?218:69):76,boat?48:66,.65);
 return '<svg class="illum5" viewBox="0 0 280 96" aria-hidden="true"><defs><radialGradient id="lantern"><stop stop-color="#fdbd73"/><stop offset="1" stop-color="#fd9a37" stop-opacity="0"/></radialGradient></defs><rect width="280" height="96" fill="'+tint+'"/><circle cx="201" cy="30" r="23" fill="#f5ce84"/>'+
  '<path d="M0 49L55 12L91 52L128 22L189 57L237 24L280 47V96H0Z" fill="#182433" opacity=".68"/>'+
  '<path d="M0 64Q74 45 130 66T280 59V96H0Z" fill="'+(boat?'#337694':'#271f2c')+'"/>'+
  (boat?'<path stroke="#acd5cf" d="M7 77h23m46 7h17m13-15h24m12 18h36m6-12h14m32 9h36"/>':'<path d="M0 0H280V96H259V43Q252 7 213 7H67Q27 7 21 43V96H0Z" fill="#261a26"/>')+
  actor+token+'</svg>';
}
function leafButton5(op,i,k,n,label,off=false){
 return '<button type="button" data-leaf="'+[op,i,k,n].join(':')+'" '+(off?'disabled':'')+'>'+label+'</button>';
}
const ringMoves15=[[0,1],[1,0],[0,2],[2,0],[1,2],[2,1]];
function ringBoard15(c,value,limit){
 const target=c.prior?1:2;
 return '<div class="pegs15" data-i="'+c.i+'" data-k="'+c.k+'">'+[0,1,2].map(n=>{
  const rings=value.map((p,i)=>p===n?i+1:0).filter(Boolean);
  return '<button type="button" data-peg15="'+n+'" aria-pressed="false" aria-label="Post '+(n+1)+(target===n?' destination':'')+' · '+(rings.length?'Top ring '+rings[0]:'Empty')+'" '+(limit?'disabled':'')+'><span>'+rings.map(size=>'<i class="ring15 size'+size+'"></i>').join('')+'</span><b>'+['I','II','III'][n]+(target===n?' ⚑':'')+'</b></button>';
 }).join('')+'</div>';
}
function storyBook5(s){
 if(s.chapter<2||s.journey)return '';
 const a=s.stories5||emptyStories5(),c=scene5(s),age=era5(s);
 const prefix=(typeof riverJournal7==='function'?riverJournal7(s):'')+'<details class="book5" '+(c?'open':'')+'><summary>'+icon('quest')+'<span>Personal stories<small>'+epochs5[age][0]+' · '+(a.decisions.length+a.ferry.length+a.wax.length)+'/21</small></span></summary>';
 if(!c){
  let h=prefix+'<div>'+(typeof houseEntry6==='function'?houseEntry6(s):'');
  for(const [i,[title,who,pic,list]] of threads5.entries()){
   const line=history5(a,i),k=line.length,known=s.inquiries?.[i]?.choice;
   const hint=!known?'World › Quests › Side quests · '+caseNames[i]:k===7?'Complete':age<=k?epochs5[k+1][1]:list[k][0];
   h+=leafButton5('begin',i,k,0,icon(pic)+'<span>'+who+' · '+title+'<small>'+hint+'</small></span><b>'+k+'/7</b>',!known||k>=age);
   if(k)h+='<p>✓ '+list[k-1][2+line[k-1]]+'</p>';
  }
  return h+finale5(s)+(age<7?'<small>Next · '+epochs5[age+1][0]+' · '+epochs5[age+1][1]+'</small>':'')+'</div></details>';
 }
 const {i,k,title,type,lead,choices,party}=c,{rule,value,done}=storyReplay5(c,a.moves);
 const key=(op,n,label,off)=>leafButton5(op,i,k,n,label,off);
 const vote=(op,n)=>key(op,n,'<span>'+choices[n-1]+'<small>'+(s.saga.ending>=0?'Legacy':sagaFactions[party[n-1]]+' +'+(k===6?12:4))+'</small></span>');
 const skill=['Engineer','Assassin','Ranger','Merchant','Knight','Scholar','Diplomat'][type];
 const alt=skill5(s,skill)&&s.domain.ink>=2;
 const controls=done?'<p>Choose · +'+(35+k*10)+' XP</p>'+vote('vote',1)+vote('vote',2):
  '<p>'+(type===0?'Tap a top ring, then a lit post. Stack at the flag.':rule.hint)+'</p>'+(type===0?ringBoard15(c,value,a.moves.length>=48):'<output aria-live="polite">'+rule.display(value)+'</output><div class="moves5 type'+type+'">'+
   Array.from({length:rule.n},(_,n)=>key('move',n,rule.label(value,n),a.moves.length>=48||type!==5&&rule.step(value,n)===undefined)).join('')+'</div>')+'<div class="leafTools5">'+
   key('undo',0,'Undo',!a.moves.length)+key('reset',0,'Reset',!a.moves.length)+'</div>'+
   (alt?'<details><summary>'+skill+' · Resolve for 2 insight</summary>'+vote('deal',1)+vote('deal',2)+'</details>':'');
 return prefix+'<div><h3>'+title+'</h3>'+illustration5(c,value)+'<p>'+lead+'</p>'+controls+key('close',0,a.moves.length?'Discard this scene':'Back to stories')+'</div></details>';
}
function bindStories5(){
 if(typeof bindRiver7==='function')bindRiver7();
 const el=modal.querySelector('.book5');
 if(!el)return;
 if(typeof bindHouse6==='function')bindHouse6(el);
 el.addEventListener('click',event=>{
  const post=event.target.closest('[data-peg15]');
  let b=event.target.closest('[data-leaf]');
  if(post&&!post.disabled&&post.isConnected){
   const board=post.closest('.pegs15'),from=board.querySelector('[aria-pressed=true]');
   const c=scene5(state),{value,rule}=storyReplay5(c,state.stories5.moves);
   const dest=+post.dataset.peg15;
   const move=from?ringMoves15.findIndex(([x,y])=>x===+from.dataset.peg15&&y===dest):-1;
   if(move>=0){
    if(rule.step(value,move)===undefined){toast('Small ring on large only');return}
    b=post;b.dataset.leaf=['move',c.i,c.k,move].join(':');
   }else{
    if(!from&&!value.includes(dest))return;
    for(const q of board.children){
     const z=+q.dataset.peg15,m=ringMoves15.findIndex(([x,y])=>x===dest&&y===z);
     q.setAttribute('aria-pressed',!from&&q===post);
     q.classList.toggle('allowed15',!from&&m>=0&&rule.step(value,m)!==undefined);
    }
    return;
   }
  }
  if(event.target.closest('[data-cancel15]')){el.querySelector('.confirm15')?.remove();return}
  if(!b||b.disabled||!b.isConnected)return;
  const [op,i,k,n]=b.dataset.leaf.split(':'),oldY=b.getBoundingClientRect().top;
  if(state.stories5?.moves.length&&(op==='reset'||op==='close')&&!b.closest('.confirm15')){
   el.querySelector('.confirm15')?.remove();
   b.insertAdjacentHTML('afterend','<div class="confirm15"><p>Lose this scene’s moves?</p><button data-cancel15>Keep playing</button>'+leafButton5(op,i,k,0,'Reset scene')+'</div>');
   return;
  }
  if(!storyMove5(state,op,+i,+k,+n)){
   if(op==='move')toast('Check the inscription');
   return;
  }
  const won=op==='vote'||op==='deal';
  save();screen();questPanel();
  const next=modal.querySelector('.book5');
  next.open=true;
  const same=post?next.querySelector('[data-peg15="'+post.dataset.peg15+'"]'):next.querySelector('[data-leaf="'+b.dataset.leaf+'"]');
  if(same&&op==='move')modal.firstElementChild.scrollTop+=same.getBoundingClientRect().top-oldY;
  else next.scrollIntoView({block:'nearest'});
  soundCue(won?'victory':'gear');
  if(won)toast(threads5[i][1]+' · +'+(35+10*k)+' XP');
 });
}
