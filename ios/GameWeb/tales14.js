'use strict';
// These routes use the same frontier and saves as the original local stories.
// No timer. The actor may follow other goals between any two clues.
const books14=[
 {name:'The child of the red inn',ids:[0,5,9,16,19],pic:'heart',dye:0xc54242},
 {name:'The ship that came ashore',ids:[1,6,11,14,15],pic:'map',dye:0x2895ad},
 {name:'Paws under the ice',ids:[2,7,8,13,18],pic:'wolf',dye:0x60874b},
 {name:'Coin of two kings',ids:[3,4,10,12,17],pic:'crown',dye:0x8658b1}
];
const pages14=[];
function folio14(i,name,venue,call,leads,task,board,ending,choices){
 const book=books14.find(b=>b.ids.includes(i)),part=book.ids.indexOf(i);
 pages14[i]={i,book,part,name,venue,call,leads,task,board,ending,choices,prev:book.ids[part-1],next:book.ids[part+1]};
}
folio14(0,'An empty pillow','Red Inn','Mira’s bed is still warm. Someone carried her through the shutter.',
 [['Shutter','A hook tore the sill. Only boatmen and shepherds carry one.'],['Boot print','Pitch in the heel. The boatman seals his hull with it.']],
 'Who took Mira?',['name',['Shepherd','Boatman','Tinker'],1],'The boatman was paid to take her alive. A sling of green reeds marks the landing.',['Post the inn guard','Hire a river guide']);
folio14(5,'Under the jetty','Reed hut','Through a grate Mira begs for air. A flood bell will alert her captors.',
 [['Sluice','The air valve opens when four measures remain in the large tank.'],['Bell rope','Fill a smaller tank to the lip before you pour it back.']],
 'Vent the grate',['pour',[8,5,3],4],'Mira climbs out with a brass number sewn to her sleeve. Who ordered this?',['Hide Mira with healers','Follow the seamstress']);
folio14(9,'Paid by the pound','Cloth hall','A tailor sewed hundreds of false names. The list is under a loaded trapdoor.',
 [['Scale','The latch releases at exactly 17 stones.'],['Ledger','Only three parcels fit on the scale.']],
 'Balance the latch',['weigh',[2,4,7,8,11],17],'The ledger lists children shipped as garden hands. Mira recognizes her brother.',['Hide the ledger','Copy the names']);
folio14(16,'A path through briars','Arbor','The children are locked behind a hedge. Reach the door before the sentries turn.',
 [['Footprints','Mira’s brother left white stones. Touch each one on the way.'],['Sentry','Red brambles ring bells. Never double back.']],
 'Slip past the sentries',['trail',[2,8,9],[0,1,2,5,8,7,6,9,10]],'You free the children. A guard admits the orders came from the old court.',['Shelter the children','Follow the guard']);
folio14(19,'Names restored','Roll house','An archivist can strike every child from the bond register. Speak the four seals.',
 [['Badge','The crown comes first. The key immediately follows it.'],['Letter','Then comes the heart, with the fire last.']],
 'Break the four seals',['dial',['fire','heart','brassKey','crown'],'3210'],'The register burns. Mira and her brother open a guest room for lost travelers.',['Open a sanctuary','Send search riders']);

folio14(1,'A mast in the peat','Bog inn','A ship lies in a dry marsh. A lantern burns in the hold.',
 [['Keel','Only a buoy drill leaves a square hole here.'],['Logbook','The captain repaired buoys. The pilot and cook had no drill.']],
 'Who sank the ship?',['name',['Captain','Cook','Pilot'],0],'She scuttled it to save a hidden chart. A bottle points to Gullscar.',['Raise a warning fence','Trace the tides']);
folio14(6,'Cargo in the surf','Boat shed','At low tide you can walk the reef to the chart bottle.',
 [['Driftwood','Keep to the sand. Visit each dry rock first.'],['Tide pools','Red pools flood behind you. Never step back.']],
 'Cross the reef',['trail',[6,8,2],[0,3,6,7,8,5,2,1]],'Inside is a rubbing of a headstone. The crew had burial plots before departure.',['Mark the wreck','Chart the reef']);
folio14(11,'The sailors’ hymn','Choir stall','The choir kept a record of those who paid for empty graves.',
 [['Lyric','A fish bears the gold. Sing fish first and gold second.'],['Last verse','The fish returns before the final bell of stone.']],
 'Sing the four beats',['dial',['stone','map','gold','fish'],'3230'],'A widow bought every grave to hide a mutiny. The crew took refuge below a dam.',['Pay the gravedigger','Hire the choir']);
folio14(14,'Foot of the dam','Lock house','A pressure lift will bring the mutineers out of the spillway.',
 [['Counterweight','The lift needs 23 weight.'],['Rusted chain','Hang at most three links.']],
 'Raise the lift',['weigh',[4,6,8,9,14],23],'The crew fled a press gang. They built a balloon but lack fuel.',['Fortify the lock','Send up a kite']);
folio14(15,'A harbor upside down','Sky dock','One measured burn will lift the ship clear of its pursuers.',
 [['Wick','Leave five measures of oil in the big drum.'],['Sail loft','A full drum tips into an empty one. No throwing oil away.']],
 'Fuel the burner',['pour',[10,7,3],5],'For the first time the crew chooses its own course. A ferry sails the clouds.',['Build a landing net','Set up an air post']);

folio14(2,'A wolf in irons','Fur lodge','A trap holds a silver wolf. It will bite if the jaws open unevenly.',
 [['Trap teeth','Lift the spring with 13 weight.'],['Paw print','Three pieces at most. The wolf has cubs.']],
 'Release the wolf',['weigh',[1,3,5,7,10],13],'She runs deep underground. A miner wears a collar just like hers.',['Break the snares','Track the pack']);
folio14(7,'Lantern breath','Lamp room','The miner breathes through a tube. All the canaries have gone quiet.',
 [['Boot room','The lamp tender and cutter worked here. Neither carries oil.'],['Vent','The new pipe smells of oil. The foreman oils the drill.']],
 'Who blocked the vent?',['name',['Cutter','Lamp tender','Foreman'],2],'The foreman sealed the vent to trap luminous moths. One still glows in the glass.',['Open the vents','Follow the moths']);
folio14(8,'Milk of the lens','Lens booth','Etching fluid can reveal a map on the wolf’s collar.',
 [['Measure','Leave six measures in the biggest cup.'],['Glass','Do not spill any acid. Pour until a cup empties or fills.']],
 'Etch the collar',['pour',[12,7,5],6],'The collar belongs to a flock guardian. Someone drove her flock into the open.',['Protect the flock','Survey the pass']);
folio14(13,'Whistle of bone','Drover tent','A mounted stranger is driving sheep toward the giants. Call the flock back.',
 [['Pipe','The wolf calls twice, with a tree between.'],['Ewe','A single bell of gold ends the call.']],
 'Whistle four notes',['dial',['wolf','gold','wood','fire'],'0201'],'The sheep turn. Two tiny cubs stumble out, drawn by the sound of their mother.',['Raise a sheepfold','Recruit a drover']);
folio14(18,'The long den','Oak hearth','The cubs are too small to walk. Carry them through the sleeping giants.',
 [['Watch','Avoid red roots. Do not visit the same stone twice.'],['Pack','Touch the marked stones to leave a scent trail.']],
 'Find the den',['trail',[1,5,9],[0,1,4,5,8,7,6,9,10,11]],'The mother noses both cubs awake. The freed pack guards the mountain.',['Protect the den','Send a wolf scout']);

folio14(3,'The thinner crown','Die shop','Coins crumble in a smith’s hand. Four tools open his master die.',
 [['Die stamp','Strike the sword first. The crown must sit between two fires.'],['Mould','The last strike burns out the wax.']],
 'Open the die',['dial',['crown','sword','fire','shield'],'1202'],'Under the face of the king lies an older portrait. A salt trader brings these blanks.',['Seal the forge','Mark the shipment']);
folio14(4,'The brine test','Salt tent','You can expose a false coin by floating it in brine.',
 [['Tablet','Leave three measures in the clay vat.'],['Jar','The small jars have no marks. Pour to the lip.']],
 'Mix the brine',['pour',[9,5,2],3],'Only army pay floats. Every soldier received tin instead of silver.',['Destroy the blanks','Trail the paymaster']);
folio14(10,'A debt of arrows','Pay tent','The soldiers hold a hostage. Reach the ransom chest between volleys.',
 [['Arrows','Red tents face the archers. No backtracking.'],['Ransom','Collect the marked IOUs first.']],
 'Reach the chest',['trail',[6,10,5],[0,3,6,9,10,11,8,5,2]],'The prisoner is a palace scribe. His old key fits the royal strongbox.',['Escort the scribe','Find his informant']);
folio14(12,'Silver behind stone','Vault','A pressure plate senses the weight of the treasury.',
 [['Audit','Replace exactly 27 weight.'],['Tray','Only three bars fit.']],
 'Swap the bars',['weigh',[3,5,8,12,16],27],'The reserve is intact. The king’s brother sold the same wages twice.',['Fortify the vault','Follow the coin']);
folio14(17,'The king on the coin','War table','Three riders claim the stolen payroll. Only one is loyal to the troops.',
 [['Royal warrant','Both the duke and the clerk answer to the prince.'],['Broken spur','A loyal rider broke her spur. The marshal limps.']],
 'Who should carry the pay?',['name',['Duke','Marshal','Clerk'],1],'The marshal returns every soldier’s pay. The royal mint opens its books.',['Fund a guardhouse','Appoint auditors']);

const help14=c=>[
 ['Clear two hazards','Chart three stashes'],
 ['Clear two hazards and mark the rest','Map crossings and three stashes'],
 ['Clear two hazards and start with 12s ward','Map three foes and three stashes'],
 ['Clear two hazards and mark hidden loot','Map targets and three stashes']
][books14.indexOf(c.book)];
const status14=(s,i)=>s.folks14?.[i]||0;
const live14=(s,i)=>pages14[i]&&(!pages14[i].part||status14(s,pages14[i].prev)>=5);
const tasks14=[ [0],[1,2],[2],[1],[3],[],[] ];
function clue14(c,k){return k===0?c.venue:k===3?c.task:c.leads[k-1][0]}
function level14(cap,key){
 const cups=[cap[0],0,0];
 if(!/^[012]*$/.test(key)||key.length%2)return;
 for(let i=0;i<key.length;i+=2){
  const from=+key[i],to=+key[i+1],amt=Math.min(cups[from],cap[to]-cups[to]);
  if(!amt||from===to)return;
  cups[from]-=amt;cups[to]+=amt;
 }
 return cups;
}
function trail14(key,safe){
 if(!/^[0-9ab]+$/.test(key)||key[0]!=='0'||new Set(key).size!==key.length)return false;
 let n=0;
 for(const ch of key.slice(1)){
  const p=parseInt(ch,12);
  if(!safe.includes(p)||Math.abs(n%3-p%3)+Math.abs(Math.floor(n/3)-Math.floor(p/3))!==1)return false;
  n=p;
 }
 return true;
}
function judge14([kind,set,target],key){
 if(typeof key!=='string'||!key||key.length>100)return false;
 if(kind==='pour')return level14(set,key)?.[0]===target;
 if(kind==='weigh')return /^[01234]{1,3}$/.test(key)&&new Set(key).size===key.length&&[...key].reduce((n,k)=>n+set[k],0)===target;
 if(kind==='trail')return trail14(key,target)&&set.every(n=>key.includes(n.toString(12)))&&key.at(-1)===target.at(-1).toString(12);
 return String(target)===key;
}
function installInn14(s,j){
 const i=j.expanse,c=pages14[i];
 if(j.under43||!j.tale11||!j.land42||!live14(s,i))return;
 const entry=fieldCell(j.x,j.z),{list,dist:depth}=fieldFlood(j.grid,entry);
 const occupied=new Set([entry,...j.tale11.cells,j.land42.cache,...j.hazards,...j.nodes.map(n=>fieldCell(n.x,n.z)),
  ...terrain42(j).gates.map(g=>g.cell),...j.front43?.sites||[],...j.season5?.sites||[],...j.deep6?.sites||[]]);
 if(j.well10)for(const p of Object.values(wellSites10(j)))if(Number.isFinite(p.x))occupied.add(fieldCell(p.x,p.z));
 const cells=[],pool=list.filter(k=>!occupied.has(k)&&j.grid[k]===1);
 // Two outer witnesses and an interior destination. Mirror each route and leave existing sites clear.
 const sign=i%2===0?1:-1;
 for(const [x,z] of [[sign*3,10],[-sign*7,6],[sign*9,2],[-sign*5,-8]]){
  const target=fieldPoint(fieldId(x,z));
  let best=-1,cost=Infinity;
  for(const id of pool){
   if(cells.includes(id))continue;
   const p=fieldPoint(id),n=dist(p,target)+(cells.length?0:depth[id]*1.25)+
    (adj23(id).some(d=>occupied.has(d))?4:0)+(cells.some(d=>dist(p,fieldPoint(d))<8)?100:0);
   if(n<cost){best=id;cost=n}
  }
  if(best<0)return;
  cells.push(best);
 }
 const aid=Math.max(0,(status14(s,i)>=5?status14(s,i):status14(s,c.prev))-4);
 j.post14={cells,aid};
 const mark=id=>{for(const q of [id,...adj23(id)])j.fog[q]=1};
 if(aid===1){
  j.hazards.splice(0,2);
  if(c.book===books14[1])j.hazards.forEach(mark);
  if(c.book===books14[2])j.ward=Math.max(12,j.ward||0);
  if(c.book===books14[3])mark(j.land42.cache);
 }
 if(aid===2){
  const stashes=j.nodes.filter(n=>n.stash).sort((a,b)=>Number(a.done)-Number(b.done)||dist(j,b)-dist(j,a));
  const reveal=n=>mark(fieldCell(n.x,n.z));
  stashes.slice(0,3).forEach(reveal);
  if(c.book===books14[1])terrain42(j).gates.forEach(g=>mark(g.cell));
  if(c.book===books14[2])j.nodes.filter(n=>n.beast).slice(0,3).forEach(reveal);
  if(c.book===books14[3])j.nodes.filter(n=>n.site!=null||n.role==='guard').forEach(reveal);
 }
}
function validInn14(s){
 const a=s.folks14,j=s.journey,f=j?.post14;
 if(a!==undefined&&(!Array.isArray(a)||a.length!==20||!pages14.every((c,i)=>Number.isInteger(a[i])&&a[i]>=0&&a[i]<=6&&(!a[i]||live14(s,i)))))return false;
 if(f===undefined)return true;
 const i=j.expanse,v=status14(s,i);
 if(!f||!Number.isInteger(i)||!live14(s,i)||j.under43||!Array.isArray(f.cells)||f.cells.length!==4||
  new Set(f.cells).size!==4||!f.cells.every(id=>Number.isInteger(id)&&id>=0&&id<841&&j.grid?.[id]===1))return false;
 // Legacy terrain can retain an unused plot reservation, never live clues or aid.
 if(!j.land42)return !v&&f.aid===0&&f.settled===undefined&&f.key===undefined;
 if(f.settled!==undefined&&(f.settled!==true||v<5))return false;
 if(f.key!==undefined&&(v!==4||!keyValid14(pages14[i].board,f.key)))return false;
 const aid=(v>=5&&!f.settled?v:status14(s,pages14[i].prev))-4;
 return f.aid===Math.max(0,aid);
}
function innAvailable14(j){
 return j?.post14&&j.land42&&!j.road&&!j.deep6?.below&&!j.trial9&&!j.mission8?.fuse&&j.hp>0;
}
function innNear14(s,j){
 if(!innAvailable14(j))return;
 const c=pages14[j.expanse];
 for(const k of tasks14[status14(s,c.i)]){
  const p=fieldPoint(j.post14.cells[k]);
  if(dist(p,j)>2.05||!bestiarySight(j,p))continue;
  if(j.front43&&frontPrompt43(j)?.label||j.deep6&&deepDoor6(j)>=0||seasonHint5(j)?.label||nearSecret42(j))continue;
  return {key:'inn14',k,hint:clue14(c,k),label:k===0?'Enter':k===3?'Solve':'Read',pic:k===0?c.book.pic:k===3?'brassKey':'search'};
 }
}
function innAct14(s,k,side=-1,key=''){
 const j=s.journey;
 if(!innAvailable14(j)||innNear14(s,j)?.k!==k||!Number.isInteger(k))return false;
 const i=j.expanse,v=status14(s,i),c=pages14[i];
 if(k===3){
  if(![0,1].includes(side)||!judge14(c.board,key))return false;
  s.folks14[i]=5+side;j.post14.settled=true;delete j.post14.key;
  s.xp+=40;j.xp=(j.xp||0)+40;
  recordDeed(s,c.name+' · '+c.choices[side]+' · +40 XP');
 }else{
  if(side!==-1)return false;
  (s.folks14??=Array(20).fill(0))[i]=k===0?1:v+k;
 }
 return true;
}
function trailHint14(s,j){
 if(!innAvailable14(j))return '';
 const i=j.expanse,v=status14(s,i);
 if(!v||v>4)return '';
 const list=tasks14[v].map(k=>({k,p:fieldPoint(j.post14.cells[k])})).sort((a,b)=>dist(a.p,j)-dist(b.p,j));
 const {k,p}=list[0];
 return clue14(pages14[i],k)+' · '+(typeof heading13==='function'?heading13(j,p):heading(j,p));
}

function scribe14(c,v){
 if(v>=5)return c.choices[v-5]+' · '+help14(c)[v-5];
 if(v===4)return c.task;
 return v?((v===1?0:1)+'/2 clues · '+c.venue):'Look for '+c.venue;
}
function innReceipt14(s,j){
 if(!j.post14)return '';
 const c=pages14[j.expanse],v=status14(s,c.i);
 if(!v||v>=5&&!j.post14.settled)return '';
 return '<div class="receipt10">'+badge15('inn')+c.venue+' · '+(v>=5?'✓ '+c.name+' · +40 XP':'Saved · '+c.name)+'<br>'+
  (v>=5&&c.next!=null?'Next · '+regions23[c.next].name+' · '+pages14[c.next].venue:scribe14(c,v))+'</div>';
}
function innPreview14(s,i){
 if(!live14(s,i))return '';
 const c=pages14[i],v=status14(s,i);
 return '<div class="talePeek11">'+badge15('inn')+'<span>'+c.venue+' · '+c.name+'<small>'+c.book.name+' · '+scribe14(c,v)+(v<5?' · +40 XP':'')+'</small></span></div>';
}
function evidence14(c,v){
 return c.leads.map(([title,line],k)=>v>=4||v===2+k?'<p class="piece14"><b>'+title+'</b> '+line+'</p>':'').join('');
}
function innJournal14(s){
 if(!s.folks14&&!s.outlands?.some(Boolean)&&s.chapter<2)return '';
 const books=books14.map(b=>{
  const done=b.ids.filter(i=>status14(s,i)>=5);
  const next=b.ids.find(i=>status14(s,i)<5),c=pages14[next];
  const line=c?'<strong>'+regions23[next].name+' · '+c.venue+' · '+c.name+'</strong><small>'+scribe14(c,status14(s,next))+' · +40 XP</small>'+evidence14(c,status14(s,next)):'';
  const past=done.map(i=>{
   const page=pages14[i];
   return '<small>✓ '+regions23[i].name+' · '+scribe14(page,status14(s,i))+'</small><p>'+page.ending+'</p>';
  }).join('');
  return '<details><summary>'+icon(b.pic)+b.name+' <b>'+done.length+'/5</b></summary>'+line+past+'</details>';
 }).join('');
 return '<details class="journal14"><summary>'+badge15('inn')+'Inn mysteries · '+(s.folks14?.filter(v=>v>=5).length||0)+'/20</summary><small>Inspect clues · Choices grant lasting aid.</small>'+books+'</details>';
}
function innMap14(s,j){
 if(!j.post14||!j.land42||j.deep6?.below)return '';
 const i=j.expanse,c=pages14[i],v=status14(s,i);
 const sites=tasks14[v].map(k=>{
  const p=fieldPoint(j.post14.cells[k]),d=dist(j,p);
  return '<div>'+clue14(c,k)+'<b>'+(d<=2.05&&bestiarySight(j,p)?'Here':heading(j,p)+' '+Math.ceil(d)+' m')+'</b></div>';
 }).join('');
 const outcome=v>=5?(j.post14.settled?'✓ '+c.choices[v-5]+' · +40 XP':c.choices[v-5]+' · '+help14(c)[v-5]):'';
 const aid=j.post14.aid&&v<5?'<small>Allies · '+help14(c)[j.post14.aid-1]+'</small>':'';
 return '<div class="roadHint14"><strong>'+badge15('inn')+c.venue+' · '+c.name+(v<5?' · +40 XP':'')+'</strong>'+aid+sites+outcome+(v<4?evidence14(c,v):'')+'</div>';
}
function keyValid14([kind,set,target],key){
 if(typeof key!=='string'||key.length>100)return false;
 if(!key)return true;
 if(kind==='pour')return !!level14(set,key);
 if(kind==='weigh')return /^[01234]{1,3}$/.test(key)&&new Set(key).size===key.length;
 if(kind==='trail')return trail14(key,target);
 if(kind==='dial')return /^[0123]{1,4}$/.test(key);
 return /^[012]$/.test(key);
}
function tool14(op,body,label,cls='',disabled=false){
 return '<button type="button" data-road14="'+op+'"'+(label?' aria-label="'+label+'"':'')+' class="'+cls+'"'+(disabled?' disabled':'')+'>'+body+'</button>';
}
function board14(c,key,from){
 const [kind,set,target]=c.board;
 const row=(n,html)=>'<div class="grid14 count14-'+n+'">'+html+'</div>';
 const pick=(body,i,label,cls,blocked)=>tool14(i,body,label,cls,blocked);
 if(kind==='name')return row(3,set.map((name,i)=>pick(name,i,name,key===String(i)?'lit14':'')).join(''));
 if(kind==='weigh'){
  const sum=[...key].reduce((n,k)=>n+set[k],0);
  return '<strong>'+sum+' / '+target+' · '+key.length+'/3</strong>'+row(5,set.map((n,i)=>pick(n,i,'Weight '+n,key.includes(i)?'lit14':'' )).join(''));
 }
 if(kind==='pour'){
  const cups=level14(set,key);
  return '<strong>Left cup · '+cups[0]+' / '+target+'</strong>'+row(3,cups.map((n,i)=>pick('<span class="cup14"><i class="fill14-'+Math.round(10*n/set[i])+'"></i></span>'+n+'/'+set[i],i,'Cup '+(i+1)+' holds '+n+' of '+set[i],from===String(i)?'lit14':'',from===''?!n:from!==String(i)&&n===set[i])).join(''))+
   '<small>'+(from===''?'Tap a cup to pour':'Tap its destination')+'</small>';
 }
 if(kind==='dial')return '<div class="dials14">'+[0,1,2,3].map(i=>'<span>'+(key[i]?icon(set[key[i]]):'·')+'</span>').join('')+'</div>'+row(4,set.map((v,i)=>pick(icon(v),i,v)).join(''));
 return row(3,Array.from({length:12},(_,i)=>{
  const n=i.toString(12),safe=target.includes(i),here=key.at(-1)===n;
  return pick(here?icon('hero'):i===target.at(-1)?icon('brassKey'):key.includes(n)?'✓':set.includes(i)?'◆':safe?'·':'×',n,'Stone '+(i+1),
    !safe?'danger14':here||key.includes(n)?'lit14':set.includes(i)?'need14':'',!safe||key.includes(n));
 }).join(''))+'<small>Touch each ◆ then the key. Step sideways or vertically.</small>';
}
function openInn14(s,j,k){
 const c=pages14[j.expanse],v=status14(s,c.i),initial=c.board[0]==='trail'?'0':'';
 let key=j.post14.key||initial,from='';
 const prev=c.part?pages14[c.prev]:null;
 const banner='<div class="folio14">'+icon(c.book.pic)+'<span>'+c.book.name+'</span><b>'+(c.part+1)+'/5</b></div>';
 panel(k===0?c.venue:k===3?c.name:c.leads[k-1][0],c.book.pic,'<div class="inn14"></div>',false);
 const box=modal.querySelector('.inn14');
 const current=()=>!modal.hidden&&box.isConnected&&state===s&&s.journey===j&&status14(s,c.i)===v;
 const settle=side=>{
  if(!current()||!innAct14(s,k,side,key))return;
  goal=null;closePanel();save();fieldHUD();soundCue(k===3?'charter7':'gear');
  if(k===3){
   jobVictory41(c.name+' ✓','+40 XP · '+(c.next!=null?'Next · '+regions23[c.next].name:'Book complete'));
   document.getElementById('banner41').dataset.mission='true';
  }
  else toast(trailHint14(s,j));
 };
 const draw=(notice='')=>{
  let html=banner;
  if(k===0){
   const aid=prev?'<small>'+prev.choices[status14(s,c.prev)-5]+' · '+help14(c)[j.post14.aid-1]+'</small>':'';
   html+=aid+room14(c)+'<b>'+c.name+'</b><p>'+c.call+'</p><small>2 clues · +40 XP · Progress kept</small>'+
    tool14('begin',icon('search')+' Investigate',null,'primary14');
  }else if(k<3){
   html+='<p>'+c.leads[k-1][1]+'</p>'+tool14('begin',icon('quest')+' Keep clue',null,'primary14');
  }else if(judge14(c.board,key)){
   html+='<p>'+c.ending+'</p><small>One lasting choice · +40 XP</small>'+
    c.choices.map((label,n)=>tool14('choice'+n,icon(n?'map':'shield')+'<span>'+label+'<small>'+help14(c)[n]+' per visit</small></span>',null,'verdict14')).join('')+
    (c.next!=null?'<small>Also helps at '+regions23[c.next].name+'</small>':'');
  }else{
   html+=evidence14(c,4)+'<b>'+c.task+'</b>'+board14(c,key,from)+'<div role="status" class="feedback14">'+notice+'</div>'+
    '<div class="footer14">'+tool14('undo','Undo',null,'',key===initial&&from==='')+tool14('clear','Reset',null,'',key===initial&&from==='')+'</div>';
  }
  box.innerHTML=html;
 };
 box.onclick=e=>{
  const b=e.target.closest('[data-road14]');
  if(!b||b.disabled||!current())return;
  const n=b.dataset.road14,kind=c.board[0];
  if(n==='begin')return settle(-1);
  if(n.startsWith('choice'))return settle(+n.slice(-1));
  let next=key,notice='';
  if(n==='clear'){next=initial;from=''}
  else if(n==='undo'){
   if(from!=='')from='';else next=key.slice(0,kind==='pour'?-2:-1)||initial;
  }else if(kind==='name')next=n;
  else if(kind==='pour'){
   if(from==='')from=n;
   else{if(n!==from)next=key+from+n;from=''}
  }else if(kind==='weigh')next=key.includes(n)?key.replace(n,''):key+n;
  else if(kind==='dial'&&key.length===4)next=n;
  else next=key+n;
  if(!keyValid14(c.board,next))notice=kind==='trail'?'Choose a neighboring stone':kind==='weigh'?'Lift a weight first':'Reset to try another way';
  else if(next!==key){
   key=next;j.post14.key=key;
   const won=judge14(c.board,key);
   if(!won){
    if(kind==='name'&&key)notice='The evidence points elsewhere';
    if(kind==='dial'&&key.length===4)notice='Try a new sequence';
    if(kind==='trail'&&key.at(-1)===c.board[2].at(-1).toString(12))notice='Find the missing stones first';
   }
   save();soundCue(won?'gear':'tap');
  }
  draw(notice);
 };
 draw();return true;
}
function room14(c){
 // Illustrated cutaway on entering the Red Inn. No external images.
 if(c.i!==0)return '<div class="mark14">'+icon(c.book.pic)+icon({name:'search',trail:'map',weigh:'gold',pour:'potion',dial:'brassKey'}[c.board[0]])+'</div>';
 return '<svg class="cut14" viewBox="0 0 300 114" role="img" aria-label="Mira’s bed beside the broken shutter">'+
 '<path fill="#352336" d="M0 0h300v114H0z"/><path fill="#875842" d="M0 82h300v32H0z"/>'+
 '<path fill="#b67845" d="M0 0h300v8H0zM11 0h9v84h-9zM280 0h9v84h-9zM133 0h9v84h-9z"/>'+
 '<path fill="#5589a3" d="M178 62V37a31 26 0 0162 0v25z"/><circle fill="#ffedaa" cx="213" cy="27" r="11"/>'+
 '<path fill="#233648" d="M178 62l14-23 9 14 12-13 8 9 11-18 8 31z"/><path fill="#be7c3d" d="M154 31l19 7v27l-19-6zM244 36l21-10v27l-21 11z"/>'+
 '<path fill="#9f482f" d="M27 62h110v31H27z"/><path fill="#efc38b" d="M27 59l28-8h70l12 11H27z"/>'+
 '<path fill="#fff5d5" d="M31 49q21-11 38 0l-7 10H34z"/><path fill="#33838c" d="M69 49l48 2 9 37H66z"/>'+
 '<path fill="#603723" d="M23 41h8v59h-8zM132 54h9v46h-9zM163 61h87v5h-87z"/>'+
 '<path fill="none" stroke="#f5d4a1" stroke-width="3" d="M202 53q-5 10-11 15m17-15-4 11"/>'+
 '<g fill="#3a2e35" transform="rotate(-25 218 94)"><ellipse cx="217" cy="88" rx="8" ry="4"/><ellipse cx="208" cy="101" rx="8" ry="4"/></g></svg>';
}

let posts14=null;
function houseColors14(s){
 if(!s.folks14?.some(x=>x>=5))return;
 const home=s.town[0],g=new T.Group();
 books14.forEach((b,index)=>{
  const complete=b.ids.filter(i=>status14(s,i)>=5);
  if(!complete.length)return;
  const x=[-1.25,-.46,.46,1.25][index],h=3.18+.12*complete.length,z=1.05;
  post(g,0x704128,x,h-.74,z,.042,1.54);
  cone(g,0xffce57,x,h+.1,z,.102,.26);
  box3(g,0x8c663d,x,h-.1,z,.69,.068,.08);
  box3(g,b.dye,x,h-.53,z,.56,.86,.065);
  for(let n=0;n<complete.length;n++){
   const y=h-.24-.15*n;
   const guard=status14(s,complete[n])===5;
   box3(g,guard?0xffda6c:0xb8fff2,x,y,z+.048,guard?.35:.104,.103,.026).rotation.z=guard?0:Math.PI*.25;
  }
 });
 const cloth=bake(g,false);
 cloth.position.set(home.x,0,home.z);
 cloth.name='Roadside colors';root3.add(cloth);cityScenery.push(cloth);
}
function landmark14(c,k){
 const g=new T.Group(),wood=0x69442b,trim=0xffd577,roof=c.book.dye,ink=0x312d39,linen=0xffe3a2;
 if(!k){
  // One open workshop or wayhouse per road. Keep the doorway and foot of the marker clear.
  const shape=books14.indexOf(c.book);
  box3(g,wood,0,.1,-.1,1.82,.19,1.51);
  box3(g,linen,0,.73,-.36,1.63,1.18,.9);
  if(shape===0){
   for(const sign of [-1,1])box3(g,roof,sign*.51,1.56,-.08,1.25,.18,1.94).rotation.z=-sign*.49;
   box3(g,ink,.57,1.67,-.59,.29,1.21,.28);
   box3(g,0xb09576,.57,2.21,-.59,.36,.16,.34);
  }else if(shape===1){
   cone(g,roof,0,1.69,-.09,1.44,1);
   post(g,wood,0,2.06,-.08,.048,.86);
   box3(g,trim,.22,2.37,-.08,.4,.2,.05);
  }else if(shape===2){
   box3(g,roof,0,1.56,-.08,2,.19,1.95).rotation.x=.33;
   for(let i=-1;i<=1;i++)box3(g,linen,i*.6,1.56,-.08,.14,.23,1.96).rotation.x=.33;
  }else{
   box3(g,ink,0,1.35,-.08,2,.15,1.91);
   for(let n=0;n<5;n++)box3(g,roof,(n-2)*.42,1.57,.76,.25,.31,.23);
   box3(g,trim,0,1.88,-.36,.64,.64,.61).rotation.y=.48;
  }
  for(const d of [-1,1]){
   post(g,wood,.78*d,.71,.54,.074,1.41);
   box3(g,wood,.48*d,.82,.11,.38,.49,.06);
   box3(g,0xffb847,.48*d,.82,.15,.28,.39,.03);
  }
  box3(g,ink,0,.64,.15,.47,.91,.07);
  box3(g,roof,-.44,1.05,.62,.46,.44,.08);
  box3(g,trim,-.44,1.05,.68,.19,.19,.05).rotation.z=.76;
 }else if(k===1){
  box3(g,wood,0,.28,0,.34,.61,.37);
  box3(g,wood,0,.62,0,.94,.12,.67).rotation.x=.32;
  box3(g,linen,0,.7,0,.7,.04,.6).rotation.x=.32;
  for(let n=0;n<3;n++)box3(g,ink,0,.74+.04*n,-.12*n,.47,.04,.035);
  post(g,roof,.15,.71,.14,.093,.056);
 }else if(k===2){
  // The witness carries the colors of this road.
  cone(g,roof,0,.56,0,.42,1);
  blob(g,0xb47754,0,1.06,0,.25,.29,.24);
  post(g,wood,0,1.27,0,.37,.08);
  cone(g,roof,0,1.45,0,.27,.4);
  for(const x of [-.09,.09])blob(g,ink,x,1.1,.22,.029,.03,.03);
  post(g,wood,.39,.61,.14,.043,1.23);
  blob(g,trim,.39,1.25,.14,.108);
 }else{
  for(const x of [-.63,.63]){
   post(g,wood,x,.91,0,.118,1.82);
   cone(g,roof,x,1.94,0,.22,.49);
   post(g,trim,x,1.69,0,.139,.13);
  }
  box3(g,wood,0,1.59,0,1.46,.26,.23);
  box3(g,roof,0,1.33,.07,.58,.67,.11);
  box3(g,trim,0,1.34,.15,.23,.23,.044).rotation.z=.78;
  box3(g,0x997350,0,.22,0,.75,.44,.48);
  post(g,trim,0,.48,0,.31,.086);
 }
 return bake(g,false);
}
function mountInn14(s){
 posts14=null;
 const j=s.journey;
 if(!j)return houseColors14(s);
 if(!j.post14||!j.land42||j.deep6?.below)return;
 const group=new T.Group(),c=pages14[j.expanse];
 const posts=j.post14.cells.map((id,k)=>{
  const p=fieldPoint(id),node=new T.Group();
  const model=landmark14(c,k);
  model.position.z=-.63;
  node.add(model);
  node.position.set(p.x,landRise42(j,p)+.04,p.z);
  const sign=box3(node,0xffde83,0,0,0,.25,.25,.25);
  sign.rotation.z=Math.PI/4;
  group.add(node);return {node,sign,id,p,k};
 });
 group.name=c.name;root3.add(group);
 posts14={group,j,posts,quiet:s.motion6||matchMedia('(prefers-reduced-motion: reduce)').matches};
 moveInn14(0);
}
function moveInn14(t){
 if(!posts14)return;
 const {group,j,posts,quiet}=posts14;
 group.visible=state.journey===j&&!j.deep6?.below&&!j.road;
 if(!group.visible)return;
 const v=status14(state,j.expanse),vision=sight(j)+1;
 for(const {node,sign,id,p,k} of posts){
  const active=tasks14[v].includes(k);
  node.visible=!!j.fog[id]&&(!k||active)&&dist(j,p)<vision;
  if(!node.visible)continue;
  sign.visible=active;
  sign.position.y=[2.74,1.25,1.92,2.57][k]+(quiet?0:.11*Math.sin(t*3+k));
  sign.rotation.y=quiet?0:t*1.8;
 }
}
