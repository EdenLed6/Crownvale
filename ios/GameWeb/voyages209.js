'use strict';
// The lane chart is hand drawn. Every move and wait advances the sentries one beat.
const paths209=[
 ['Foxglove Ford','Track','pine',23,'E..#.c .#...# ...b.. !.G.#. #..... .a.#.# S..#..'],
 ['Noonday Shade','Stealth','abbey',22,'!.#..E #...#. ..G... .#..G. ..#... .G..#. S..#..'],
 ['Ashen Saddle','Survive','snow',23,'..#..E !...#. ##P... ..G.#. .#..P. ..P#.. S.#...'],
 ['Buried Bell','Rescue','mine',24,'E.D..R .##.#. ..#... .!.G.# .#..#. .K#... S...#.'],
 ['Copper Ledger','Infiltrate','town',31,'E..#R. #.G.#. ..#... .#..G. ..!... ###D## ..S.K.'],
 ['Sluice House','Divert','canal',22,'E.#L.. ..#.#. #.W... !#..## ...G.. .##.#. S..#..'],
 ['Night Ferry','Escort','canal',24,'E..#.! ##.G.. .....# .G..#. ...#.. R#..G. S..#..'],
 ['Cinder Vein','Escape','mine',20,'E...#! ##^... ..^.G. .#^#.. ...#^. .#^... S..#..'],
 ['Lost Deed','Investigate','town',26,'...#cE .#.#.# !.b... #.G.#. ..#..a .#..#. S..#..'],
 ['Drum and Flag','Stealth','town',21,'...#.E !#...# .G.#.. #..G.. ..#.#. .G...G S..#..'],
 ['Reliquary','Infiltrate','abbey',32,'E..#R! #.G.#. ...D.. .G.... #.#.G. K..#.. .#..S.'],
 ['Winter Gate','Rescue','snow',27,'R.#.E. .#..#. D..G.. ##.##! ..P... .#..#K ..S...'],
 ['White Antler','Track','pine',24,'!..b.. .#..#. ..G.#. .#..a. c.#G.# .#.... E..#S.'],
 ['Bell Lock','Divert','abbey',26,'E.#..L .#..#. ...G.. #W##.# !..... .#G.#. ..#.S.'],
 ['North Light','Survive','snow',21,'!.#.E. .P..#. ..G#P. .#P... ..#.#G P..... .#..S.'],
 ['Briar Post','Escort','pine',23,'E.#.!# ...G.. .#.... .G...R ..#... .#.G.# ..S...'],
 ['Banner Vault','Escape','town',21,'..#.E. !.G#^. .#..^. ..#^#. ..^.G. ^#.#.. ..S...'],
 ['Stone Choir','Investigate','mine',26,'c..#.E .#..G. .G.#.. !.#..b .#..#. .a.G.. S..#..'],
 ['Deep Crossing','Divert','canal',24,'..W.#E L#...W .#G##. ..#!.. #..W.G .#..#. S...#.'],
 ['Exile Abbey','Rescue','abbey',29,'R..#E. .#G#.. .....! D##.## ...... .G..K. S.#...']
].map(([title,type,art,time,map],i)=>({title,type,art,time,map:map.replaceAll(' ',''),risk:1+Math.floor(i/4)}));
function start209(i){
 const d=paths209[i];
 return {i,pos:d.map.indexOf('S'),follower:-1,turn:0,mask:0,health:d.type==='Stealth'?1:d.risk>3?2:3,fuel:7,broken:0,log:'',won:false,lost:false};
}
function delta209(a,b){return Math.abs(a%6-b%6)+Math.abs(Math.floor(a/6)-Math.floor(b/6))}
function rays209(v){
 const d=paths209[v.i],seen=new Set();
 for(let p=0;p<42;p++)if(d.map[p]==='G'){
  const dir=[1,6,-1,-6][(v.turn+p)%4];
  for(let a=p,b=p+dir;b>=0&&b<42&&delta209(a,b)===1&&!('#GD'.includes(d.map[b]))&&Math.abs(b-p)<=Math.abs(dir)*3;a=b,b+=dir)seen.add(b);
 }
 return seen;
}
function moves209(v){
 if(v.won||v.lost)return [];
 const {map}=paths209[v.i];
 return [v.pos-6,v.pos-1,v.pos+1,v.pos+6,v.pos].filter(k=>{
  if(k<0||k>=42||delta209(k,v.pos)>1)return false;
  const c=map[k];
  return !'#G'.includes(c)&&(c!=='D'||v.mask&2)&&(c!=='W'||v.mask&4)&&(c!=='^'||!(v.broken&1<<map.slice(0,k).split('^').length));
 });
}
function needs209(v){
 const {type}=paths209[v.i];
 if(type==='Track'||type==='Investigate')return 'abc'.split('').find((c,i)=>!(v.mask&(16<<i)))||'E';
 if((type==='Rescue'||type==='Infiltrate')&&!(v.mask&2))return 'K';
 if(['Escort','Rescue','Infiltrate'].includes(type)&&!(v.mask&8))return 'R';
 return type==='Divert'&&!(v.mask&4)?'L':'E';
}
function step209(v,to){
 if(!moves209(v).includes(to))return null;
 const d=paths209[v.i],c=d.map[to],n={...v,pos:to,turn:v.turn+1,log:v.log+String.fromCharCode(65+to),note:''};
 if(c==='!')n.mask|=1;
 if(c==='K')n.mask|=2;
 if(c==='L')n.mask|=4;
 if(c==='R'&&(d.type==='Escort'||v.mask&2))n.mask|=8;
 const a='abc'.indexOf(c);
 if(a>=0&&!(v.mask&(16<<a))){
  if(d.type==='Investigate'||c===needs209(v))n.mask|=16<<a;
  else n.note='Follow the numbered tracks';
 }
 if(to!==v.pos){
  if(d.map[v.pos]==='^')n.broken|=1<<d.map.slice(0,v.pos).split('^').length;
  if(v.mask&8&&d.type!=='Infiltrate')n.follower=v.pos;
 }
 if(d.type==='Survive'){
  if(c==='P')n.fuel=7;
  else if(--n.fuel<=0){n.health--;n.note='Cold · Find a fire';n.fuel=1}
 }
 const watch=rays209(v);
 if(watch.has(to)||watch.has(n.follower)){n.health-=d.type==='Infiltrate'&&n.mask&8?2:1;n.note=watch.has(to)?'Spotted':'Companion spotted'}
 n.won=c==='E'&&needs209(n)==='E'&&n.health>0;
 if(c==='E'&&!n.won)n.note='Unfinished task';
 n.lost=!n.won&&(n.health<=0||n.turn===d.time);
 return n;
}
function replay209(i,log){
 let v=start209(i);
 for(const x of log){v=step209(v,x.charCodeAt(0)-65);if(!v)return null}
 return v;
}
function validVoyages209(s){
 const z=s.voyages209;
 if(z===undefined)return true;
 if(!z||![z.wins,z.bonus].every(n=>Number.isInteger(n)&&n>=0&&n<1048576)||(z.bonus&z.wins)!==z.bonus||!z.runs||typeof z.runs!=='object'||Array.isArray(z.runs))return false;
 return Object.keys(z.runs).every(key=>{
  const log=z.runs[key];
  if(!/^(?:\d|1\d)$/.test(key)||typeof log!=='string'||!log.length||log.length>=paths209[key].time)return false;
  const v=replay209(+key,log);
  return v&&!v.won&&!v.lost;
 });
}
function settle209(s,v){
 const z=s.voyages209??={wins:0,bonus:0,runs:{}},bit=1<<v.i,d=paths209[v.i];
 if(!v.won)return {xp:0,extra:false};
 const xp=z.wins&bit?0:30+d.risk*15,extra=!!(v.mask&1)&&!(z.bonus&bit);
 s.xp+=xp;z.wins|=bit;
 if(extra){s.steel+=d.risk;z.bonus|=bit}
 delete z.runs[v.i];
 return {xp,extra};
}
const terrain209={
 pine:['#285047','#5a8059','#9cb271','#c8bb86','#53623a'],
 abbey:['#263647','#4e5066','#827691','#cfae89','#876856'],
 town:['#325152','#7c755b','#a89d70','#e6c289','#907057'],
 snow:['#395369','#7595a4','#b6cbce','#ebebd9','#879d9f'],
 canal:['#174557','#286f78','#609b96','#bb9869','#805e45'],
 mine:['#282333','#443545','#75555a','#b69274','#745248']
};
const briefs209={
 Track:'Follow 1, 2, 3 in order',Stealth:'Cross unseen · Red costs your life',
 Survive:'Keep warm at the fires',Rescue:'Unlock the cell · Lead them out',
 Infiltrate:'Steal the seal · Alarm hits twice',Divert:'Pull the sluice to drain blue channels',
 Escort:'Keep both figures out of red',Escape:'Cracked bridges collapse behind you',
 Investigate:'Examine all three clues'
};
const points209=Array.from({length:42},(_,k)=>[Math.min(272,Math.max(26,25+50*(k%6)+Math.round(4*Math.sin(k*43)))),Math.max(28,25+50*Math.floor(k/6)+Math.round(4*Math.cos(k*71)))]);
function mark209(v,k){
 const d=paths209[v.i],c=d.map[k];
 if(c==='^'&&v.broken&1<<d.map.slice(0,k).split('^').length)return '#';
 if(c==='W'&&v.mask&4||c==='D'&&v.mask&2)return '.';
 if(c==='!'&&v.mask&1||c==='K'&&v.mask&2||c==='L'&&v.mask&4||c==='R'&&v.mask&8)return '.';
 if('abc'.includes(c)&&(v.mask&16<<'abc'.indexOf(c)))return '.';
 return c;
}
function scene209(v){
 const d=paths209[v.i],[bg,ground,leaf,path,edge]=terrain209[d.art];
 const seen=rays209(v);
 const lane=k=>k>=0&&k<42&&!['#','G'].includes(mark209(v,k));
 let svg='<svg class="land209" viewBox="0 0 300 350" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="300" height="350" fill="'+bg+'"/>';
 for(let j=0;j<48;j++){
  const x=j*71%300,y=j*103%350;
  svg+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(24+j%5*8)+'" ry="'+(13+j%6*5)+'" fill="'+(j%4?ground:leaf)+'" opacity=".35"/>';
 }
 let walk='',lit='';
 for(let k=0;k<42;k++)if(lane(k)){
  for(const j of [k+1,k+6])if(lane(j)&&delta209(j,k)===1)walk+='M'+points209[k]+'L'+points209[j];
  if(seen.has(k))lit+='M'+points209[k]+'h.1';
 }
 const stroke=(p,col,w)=>'<path d="'+p+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" fill="none"/>';
 svg+=stroke(walk,bg,37)+stroke(walk,edge,34)+stroke(walk,path,28);
 for(let k=0;k<42;k++){
  const [x,y]=points209[k],c=mark209(v,k),snow=d.art==='snow';
  svg+='<g transform="translate('+x+' '+y+')">';
  if(c==='#'){
   svg+='<ellipse rx="21" ry="12" cy="7" fill="'+bg+'" opacity=".68"/>';
   if(['town','abbey'].includes(d.art)){
    const roof=d.art==='town'?'#b14b32':'#43516f';
    svg+='<path d="M-15-6h30v20h-30" fill="#e8ba80"/><path d="M5-6h10v20H5" fill="#91553d"/><path d="M-20-3l12-19H9L20-3Z" fill="'+roof+'" stroke="#3f313a" stroke-width="2"/><path d="M-19-4l11-16L4-4Z" fill="#ffcb86" opacity=".38"/><path d="M-8 14V7a4 4 0 0 1 8 0v7" fill="#463745"/><path d="M9 3v5" stroke="#ffda72" stroke-width="3"/>';
   }else if(d.art==='canal')svg+='<path d="M-17 1q7-6 14 0t14 0m-14 9q7-6 14 0t14 0" fill="none" stroke="#72cac9" stroke-width="3"/>';
   else if(d.art==='mine'||snow)svg+='<path d="M-21 9L-4-20 6-6 12-9 23 10Z" fill="'+leaf+'" stroke="'+bg+'" stroke-width="2"/><path d="M-4-20L5 10 23 10 12-9 6-6Z" fill="'+ground+'"/><path d="M-13-5l9-15L6-6-3-9Z" fill="'+(snow?'#fff':'#f3af7f')+'"/>';
   else for(const delta of [-9,8])svg+='<g transform="translate('+delta+' '+delta/2+')"><path d="M0-7v20" stroke="#48312a" stroke-width="4"/><path d="M-12 6l7-10h-5L0-22 10-4H5L12 6Z" stroke="#243f34" stroke-width="2" fill="#449062"/><path d="M0-21v26H-10l7-10h-5Z" fill="#8fbf73"/></g>';
  }else if(c==='W')svg+='<circle r="20" fill="#21789f"/><path d="M-14-3q7-6 14 0t14 0m-28 7q7-6 14 0t14 0" fill="none" stroke="#96eeff" stroke-width="3"/>';
  else if(c==='^')svg+='<path d="M-12 0l9-7L2 5 11-2" stroke="#522e26" stroke-width="4" fill="none"/>';
  else if(lane(k))svg+='<path d="M-9-3h4m5 8h6" stroke="'+edge+'" stroke-width="3" opacity=".35" stroke-linecap="round"/>';
  svg+='</g>';
 }
 return svg+(lit?stroke(lit,'#d62a2fc2',40)+stroke(lit,'#ffce7d',8):'')+'</svg>';
}
function cue209(v,c){
 const d=paths209[v.i],clue='abc'.indexOf(c);
 if(clue>=0)return d.type==='Track'?['wolf','Track '+(clue+1),clue+1]:['search','Clue',0];
 return ({K:['brassKey','Key'],D:['lock','Locked door'],P:['fire','Campfire'],L:['build','Lever'],G:['helm','Watch'],S:['map','Start'],E:['home','Exit'],R:d.type==='Infiltrate'?['quest','Seal']:['heart','Survivor'],'!':['chest','Extra starsteel']})[c];
}
function player209(v,from,friend=false){
 const [x,y]=points209[friend?v.follower:v.pos],color=friend?'#3bd1c0':'#2857b3';
 const [fx,fy]=points209[from]||[x,y];
 return '<span class="person209" style="left:'+x/3+'%;top:'+y/3.5+'%;--dx:'+(fx-x)*2+'%;--dy:'+(fy-y)*2+'%"><svg viewBox="0 0 50 50"><ellipse cx="25" cy="39" rx="16" ry="6" fill="#251b2f99"/><circle cx="25" cy="27" r="19" fill="'+color+'" stroke="#ffe4a2" stroke-width="3"/><path d="M15 37l5-16h10l5 16" fill="'+color+'" stroke="#162134" stroke-width="2"/><circle cx="25" cy="20" r="9" fill="#f6c68b" stroke="#452633" stroke-width="2"/><path d="M14 20V13l7-6 9 1 6 8v5l-7-4-5 3-3-4Z" fill="'+(friend?'#9e4626':'#a6bed3')+'" stroke="#203045" stroke-width="2"/><path d="M22 21v3m6-3v3" stroke="#371e29" stroke-width="2"/>'+(friend?'':'<path d="M18 9l-2-6 6 3 3-6 3 6 6-3-2 6Z" fill="#ffce5a" stroke="#6b391a"/>')+'</svg></span>';
}
function board209(v,prior){
 const options=moves209(v),d=paths209[v.i],needs=needs209(v),guards=rays209(v);
 let html='<div class="board209"'+(state.motion6?' data-still="1"':'')+'>'+scene209(v);
 for(let k=0;k<42;k++){
  const c=mark209(v,k),hint=cue209(v,c),[x,y]=points209[k],legal=options.includes(k);
  const name=hint?.[1]||(c==='W'?'Water':c==='^'?'Weak bridge':'Step');
  const move=legal&&k!==v.pos;
  const danger=guards.has(k);
  const show=hint&&k!==v.pos&&k!==v.follower&&c!=='S';
  const face=show?'<span style="left:'+2*(x-50*(k%6))+'%;top:'+2*(y-50*Math.floor(k/6))+'%" class="token209 '+(c==='G'?'guard209':c===needs||d.type==='Investigate'&&'abc'.includes(c)?'goal209':'')+'">'+icon(c==='E'?'citadel':hint[0])+(hint[2]?'<b>'+hint[2]+'</b>':'')+(c==='G'?'<b>'+['→','↓','←','↑'][(v.turn+k)%4]+'</b>':'')+'</span>':'';
  html+=btn('stride209:'+k,face,'cell209'+(move?' open209':'')+(danger?' hit209':''),name+' '+(1+k%6)+', '+(1+Math.floor(k/6))+(danger?' danger':''),!move);
 }
 if(v.follower>=0)html+=player209(v,prior?.follower<0?v.follower:prior?.follower,true);
 return html+player209(v,prior?.pos)+'</div>';
}
function voyageOffer209(s,i){
 const d=paths209[i],z=s.voyages209,done=!!(z?.wins&1<<i),extra=!!(z?.bonus&1<<i),steps=z?.runs[i]?.length;
 return btn('voyage209:'+i,icon(steps?'map':extra?'crown':'map')+'<span><strong>'+(steps?'Resume · ':'')+d.title+'</strong><small>'+d.type+' · '+(steps?d.time-steps:d.time)+' turns'+(done?' ✓':' · +'+(30+d.risk*15)+' XP')+'</small></span><b>›</b>','offer209');
}
function drawVoyage209(v,prior,result){
 const d=paths209[v.i],i=v.i,box=modal.querySelector('.cvChart>.worldSheet');
 if(!box)return;
 box.className='worldSheet chart209';delete box.dataset.destination;box.dataset.voyage=String(i);
 const done=v.won||v.lost,need=needs209(v),z=state.voyages209;
 const lead=d.type==='Investigate'&&need!=='E'?['search','Clues · '+[16,32,64].filter(a=>v.mask&a).length+'/3']:cue209(v,need);
 const goal=v.won?'Safe return':v.lost?(v.health<=0?'Party lost':'Out of turns'):need==='E'?'Reach the keep':lead[1];
 const help=v.won?(result.xp?'+'+result.xp+' XP ':'')+(result.extra?'+'+d.risk+' starsteel':'')||'Already claimed':v.lost?'No loot · Try another path':v.note||(rays209(v).has(v.pos)?'In sight · Move now':briefs209[d.type]);
 const loot=z?.bonus&1<<i?'✓':v.mask&1?'Carry home':'+ '+d.risk;
 const rule=d.type==='Survive'?icon('fire')+v.fuel:'';
 box.innerHTML='<div class="story209"><div class="ribbon209"><div><small>'+regions23[i].name+' · '+d.type+'</small><h2>'+d.title+'</h2></div>'+btn('retreat209','×','round','Return to map')+'</div>'+
 '<div class="meter209"><span>'+icon('heart')+Math.max(v.health,0)+'</span><span>'+rule+'</span><span>'+icon('chest')+loot+icon('steel')+'</span><span>'+(d.time-v.turn)+' turns</span></div>'+
 '<div class="task209" aria-live="polite">'+icon(v.won?'crown':v.lost?'shield':need==='E'?'citadel':lead[0])+'<div><strong>'+goal+'</strong><small>'+help+'</small></div></div>'+
 '<div class="key209"><span>◯ Step</span><span>● Danger</span><span>◎ Goal</span></div>'+
 '<div class="hands209">'+(v.won?btn('retreat209','Back to map','cta'):v.lost?btn('retry209','Try again','cta'):
 btn('stride209:'+v.pos,'Wait 1 turn','wait209')+btn('restart209','↻','round','Restart side path'))+'</div></div>'+board209(v,prior);
}
function voyageAction209(op,n){
 if(!['voyage209','retreat209','stride209','restart209','retry209','keep209'].includes(op))return false;
 const sheet=modal.querySelector('.cvChart>.worldSheet'),i=+(atlas23.selection||'').split(':')[1];
 if(!sheet||!atlas23.selection?.startsWith('land:')||!paths209[i]||state.journey)return true;
 const z=state.voyages209||{wins:0,bonus:0,runs:{}},log=z.runs[i]||'',v=replay209(i,log);
 if(op==='voyage209'){
  if(n===i&&sheet.querySelector('button.offer209'))drawVoyage209(v);
  return true;
 }
 if(sheet.dataset.voyage!==String(i))return true;
 if(op==='retreat209'){atlasPreview('land:'+i);return true}
 if(op==='restart209'){
  sheet.querySelector('.hands209').innerHTML=btn('keep209','Keep going')+btn('retry209','Reset','cta');
  return true;
 }
 if(op==='keep209'){drawVoyage209(v);return true}
 if(op==='retry209'){
  delete z.runs[i];save();drawVoyage209(start209(i));return true;
 }
 if(!sheet.querySelector('.wait209'))return true;
 const next=step209(v,n);
 if(!next)return true;
 state.voyages209=z;
 if(next.lost||next.won)delete z.runs[i];else z.runs[i]=next.log;
 const result=next.won?settle209(state,next):null;
 save();
 if(next.won){screen();soundCue('gear')}
 else if(next.health<v.health)soundCue('hurt');
 drawVoyage209(next,v,result);
 return true;
}
