'use strict';
// Cutaway locations share a single walk graph with the tap navigator and the 3D set.
// A, B and C are local interactions. X is the way through to the next location.
const scenes219=[
 ['The Brindle Inn','Missing lamplighter','food',0xd49255,0x6f3932,0x462a35,
 ['###########','#..B....#X#','#.###...#.#','#.......C.#','#..###....#','#........##','#.##..##.A#','#.........#','#.##...##.#','#....S....#','###########'],
 [['A','Ask','The sailor heard a knock below the red rug.'],['B','Read','Ledger · One lamp shipped under a false name.'],['C','Lift','A trapdoor beneath your feet.']]],
 ['The Eel Warrens','Shadow the courier','gold',0x6f737c,0x44374f,0x261d36,
 ['###########','#A..##...X#','#.#....##.#','#.###..#..#','#...#..#..#','##..G....B#','#...#..##.#','#.#.##....#','#.#....##.#','#S..#.....#','###########'],
 [['A','Steal seal','A gull is stamped in the wax.'],['B','Forge pass','The dock gate accepts your seal.']]],
 ['Mackerel Quay','Follow the prints','food',0xd4ad78,0x367f83,0x206384,
 ['~~~~~~#####','~A..~~#..X#','~.#.~~#.#.#','~.#.B...#.#','~.~~#.#...~','~..~#.#.C.~','~#.~....##~','~#...~~..~~','~~~#.~~.#~~','~~~#S...~~~','~~~~~~~~~~~'],
 [['A','Inspect','Bare feet · Wet rope trails east.'],['B','Untie','The rope was cut near a red net.'],['C','Search','A salt-stained abbey key.']]],
 ['Drowned Choir','Drain the cloister','stone',0xa0abb7,0x5e6179,0x255e72,
 ['###########','#....X....#','#.##...##.#','#..#...#..#','~~~#...#~~~','#...DDD...#','#.~#~~~#~.#','#..#~~~#..#','#A##...##B#','#....S....#','###########'],
 [['A','Turn west','The west sluice groans.'],['B','Turn east','The east wheel turns.']]],
 ['Saffron Exchange','Free the ferryman','gold',0xe2b36b,0x90404c,0x543333,
 ['###########','#....X....#','#.##.C.##.#','#....#....#','#.##...##.#','#A.#...#.B#','#.......#.#','###.#.#...#','#...#.#.###','#S..#.....#','###########'],
 [['A','Fetch silk','A bolt of silk for the toll.'],['B','Barter','A ferryman entrusted you with his map.'],['C','Pay 3 gold','You paid the toll for his freedom.']]],
 ['Cinderdeep','Lead the miner out','stone',0x996848,0x64443e,0x281c27,
 ['###########','#.A...#..B#','#.###.#.#.#','#...#.#.#.#','###.#...#.#','#...#####.#','#.#.......#','#.#.#####.#','#.#.X...#.#','#S####....#','###########'],
 [['A','Find pick','The pick cuts through timber.'],['B','Free miner','Keep close. Lead him to the stair.']]],
 ['The Grey Orchard','Keep the flame alive','wood',0x668069,0x1e4a47,0x1a3b42,
 ['###########','#....#...X#','#.##.#.##.#','#.B..#..C.#','##.####.#.#','#....#..#.#','#.##...##.#','#..##.###.#','##A.......#','#..##S###.#','###########'],
 [['A','Kindle','First flame restored.'],['B','Kindle','A second echo in the mist.'],['C','Kindle','The mountain road is lit.']]],
 ['Falcon Gate','Open the portcullis','stone',0xbdc9d3,0x657489,0x8baec1,
 ['#####X#####','#B..#.#..C#','#.#.#.#.#.#','#.#..D..#.#','#.###.###.#','#....G....#','#.##.A.##.#','#..#...#..#','##.#.#.#.##','#....S....#','###########'],
 [['A','Take bow','Strike both chains from the high ground.'],['B','Cut chain','The western counterweight drops.'],['C','Cut chain','The eastern counterweight drops.']]],
 ['The Ivory Court','Steal the verdict','gold',0xd0b797,0x8a5069,0x472a46,
 ['###########','#A...#...X#','#.##...##.#','#..#B#.#..#','#..###.##.#','#....G....#','#.##...##.#','#..#.#.#..#','##.#...#.##','#....S....#','###########'],
 [['A','Take cloak','A disguise shields the next alarm.'],['B','Lift writ','The lamplighter was framed.']]],
 ['Under the Six Bells','Decide the truth','wood',0x83798a,0x4a425a,0x251c30,
 ['###########','#....X....#','#.##...##.#','#A..###..B#','#.#.....#.#','#.###.###.#','#...#.#...#','###.#.#.###','#...#C#...#','#....S....#','###########'],
 [['A','Publish','Witnesses will guard the lamps.'],['B','Hide writ','The guild will fund a refuge.'],['C','Release','He asks you to choose his fate.']]]
].map(([title,goal,item,floor,wall,sky,rows,acts],i)=>({title,goal,item,floor,wall,sky,rows,acts,i}));
const road219=(()=>{
 const code=(i,x,z)=>scenes219[i]?.rows[Math.round(z)]?.[Math.round(x)]||'#';
 const find=(i,c)=>{
  const k=scenes219[i].rows.join('').indexOf(c);
  return {x:k%11,z:Math.floor(k/11)};
 };
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const ready=v=>v.i===8?!!(v.m&2):v.i===4?!!(v.m&6):v.i===9?(v.m&4)&&!!(v.m&3):v.m===(1<<scenes219[v.i].acts.length)-1;
 const walk=(v,x,z)=>{
  const c=code(v.i,x,z);
  return !'#~G'.includes(c)&&(c!=='D'||ready(v));
 };
 const initial=i=>({i,...find(i,'S'),m:0,h:3,t:0,ward:false});
 const masks=[[0,1,2,3,7],[0,1,3],[0,1,3,7],[0,1,2,3],[0,1,3,4,5],[0,1,3],[0,1,3,7],[0,1,3,5,7],[0,1,2,3],[0,4,5,6]];
 function valid(s){
  const v=s.places219;
  if(v===undefined)return true;
  if(!v||!Number.isInteger(v.i)||v.i<0||v.i>10)return false;
  if(v.i===10)return ['witness','refuge'].includes(v.end)&&Object.keys(v).length===2;
  return masks[v.i].includes(v.m)&&Number.isInteger(v.h)&&v.h>0&&v.h<=3&&Number.isFinite(v.x)&&Number.isFinite(v.z)&&
    walk(v,v.x,v.z)&&Number.isFinite(v.t)&&v.t>=0&&v.t<=3600&&typeof v.ward==='boolean'&&(!v.ward||v.i===8&&!!(v.m&1));
 }
 function goal(v){
  if(ready(v))return v.i===5?'Escort to the stair':'Cross the lit arch';
  return [
   v.m===3?'Find the red rug':'Talk & read · '+(v.m?1:0)+'/2',
   v.m?'Forge the pass':'Find the seal · Avoid red',
   ['Find wet footprints','Follow the rope','Inspect the net'][v.m===3?2:v.m],
   'Turn both wheels · '+(v.m?1:0)+'/2',
   v.m?'Trade silk or pay':'Barter silk or pay 3 gold',
   v.m?'Free the miner':'Find the pick',
   'Kindle in order · '+(v.m===3?2:v.m)+'/3',
   !v.m?'Claim the bow':'Break both chains · '+(v.m>1?1:0)+'/2',
   'Lift writ · Cloak optional',
   v.m?'Choose · Publish or hide':'Release the lamplighter'
  ][v.i];
 }
 function available(v,k){
  const bit=1<<k;
  if(v.m&bit||ready(v))return false;
  if([1,2,5,6].includes(v.i))return v.m===bit-1;
  if(v.i===4)return k!==1||!!v.m;
  if(v.i===7)return !k||!!(v.m&1);
  if(v.i===9)return k===2||!!(v.m&4);
  return v.i!==0||k!==2||v.m===3;
 }
 function act(s,k){
  const v=s.places219;
  if(!v||v.i>=10||!Number.isInteger(k))return '';
  const a=scenes219[v.i].acts[k];
  if(!a||!available(v,k)||dist(v,find(v.i,a[0]))>.91)return '';
  if(v.i===4&&k===2){if(s.gold<3)return 'Need 3 gold · Trade silk instead';s.gold-=3}
  if(v.i===8&&!k)v.ward=true;
  v.m|=1<<k;
  if(v.i===6)v.t=0;
  return a[2];
 }
 function cross(s){
  const v=s.places219;
  if(!v||v.i>=10||!ready(v)||dist(v,find(v.i,'X'))>.86)return false;
  const i=v.i,d=scenes219[i],xp=35+10*i;
  const end=v.m===5?'witness':'refuge';
  s.places219=i===9?{i:10,end}:initial(i+1);
  s.xp+=xp;s[d.item]+=4+i;
  if(i===9){if(end==='witness')s.steel+=3;else s.gold+=12}
  if(typeof roadPledge219==='function')roadPledge219(s,i);
  return true;
 }
 function route(v,to){
  const a=Math.round(v.z)*11+Math.round(v.x),b=Math.round(to.z)*11+Math.round(to.x);
  if(!walk(v,to.x,to.z))return [];
  const q=[a],prev=new Map([[a,-1]]);
  for(let j=0;j<q.length;j++){
   const k=q[j];
   if(k===b){
    const out=[];
    for(let step=k;step!==-1;step=prev.get(step))out.unshift({x:step%11,z:Math.floor(step/11)});
    return out;
   }
   for(const n of [k-11,k+11,k+1,k-1]){
    if(n<0||n>=121||prev.has(n)||Math.abs(n%11-k%11)>1||!walk(v,n%11,Math.floor(n/11)))continue;
    prev.set(n,k);q.push(n);
   }
  }
  return [];
 }
 return {code,find,dist,ready,walk,initial,valid,goal,available,act,cross,route};
})();
function validPlaces219(s){return road219.valid(s)}
function placeGuide219(s){
 const i=s.places219?.i||0,d=scenes219[i];
 return {title:d?.title||'The Lantern Road',clue:d?road219.goal(s.places219||road219.initial(0)):'Ten lamps lit',progress:i+'/10',where:'Briarwood',key:'zone:0',done:i===10};
}
function placeCaption290(s,i){
 const route=i===0?'Lamplighter':'Story';
 return (s.places219?'Resume':'Enter')+' · '+route+' · '+(i+1)+'/10 · +'+(35+10*i)+' XP';
}
function placeOffer219(s,key){
 const q=placeGuide219(s),i=s.places219?.i||0;
 if(key!=='zone:0'&&key!=='zone:'+Math.min(3,Math.floor(i/3)))return '';
 if(q.done)return '<small class="lanternDone219">✓ Ten lamps · '+(s.places219.end==='refuge'?'Refuge funded':'Witnesses safe')+'</small>';
 return btn('enter219',icon('fire')+'<span><b>'+q.title+'</b><small>'+placeCaption290(s,i)+'</small></span><b>›</b>','enter219');
}
function townLanterns219(s){
 const n=s.places219?.i;if(!n||s.front16)return;
 const g=new T.Group(),keep=s.town[0];
 for(let i=0;i<n;i++){
  const a=(i%5-2)*.36,x=keep.x+a,z=keep.z+1.85;
  box3(g,0x502927,x,1.65+.43*Math.floor(i/5),z,.13,.23,.13);
  blob(g,s.places219.end==='refuge'?0x80ffce:0xffd751,x,1.7+.43*Math.floor(i/5),z+.08,.083,.118,.078);
 }
 const mesh=bake(g,false);root3.add(mesh);cityScenery.push(mesh);
}

function lanternSet219(v){
 const i=v.i,d=scenes219[i],stage=new T.Scene(),camera=new T.OrthographicCamera(-6,6,6,-6,.1,80);
 const lamp=0xffdb63,oak=0x884434,ink=0x452535,iron=0x3e465f,ivory=0xffe3aa,blue=0x36729b,red=0xbc4041;
 const shadow=0x44313a,grass=0x34614e,stone=0x746371;
 const wall=d.wall,sky=d.sky;
 stage.background=new T.Color(sky);
 const dawn=new T.HemisphereLight(i===6?0xbcffea:0xffefdb,i===3?0x926e9c:0xaa8d97,1.83);
 const light=new T.DirectionalLight(i===5?0xffbc80:0xfff2cd,2.22);
 light.position.set(-4,9,5);stage.add(dawn,light);
 const set=new T.Group(),props=[],sparks=[],guards=[],trail=[];
 const box=(...a)=>box3(set,...a),rock=(...a)=>blob(set,...a),pole=(...a)=>post(set,...a),peak=(...a)=>cone(set,...a);
 const tint=(c,t)=>new T.Color(c).multiplyScalar(t).getHex();
 const shade=(x,z,w=.36,h=.27)=>pole(tint(d.floor,.57),x,.014,z,w,.017).scale.z=h;
 function beam(x,y,z,h){
  box(ink,x,y+h*.5,z,.14,h,.14);
  for(const f of [.08,.94])box(0xb47337,x,y+h*f,z,.16,.052,.16);
 }
 function pot(x,z,c,h=.44){
  pole(shadow,x,.14,z,.22,.28);
  rock(c,x,h*.53,z,.245,h*.52,.245);
  pole(c,x,h*.94,z,.148,.065);pole(ink,x,h+.012,z,.109,.017);
 }
 function torch(x,y,z,green=false){
  pole(ink,x,y+.19,z,.057,.39);pole(0xd18e34,x,y+.39,z,.11,.13);
  rock(green?0x54dcaa:0xff7f25,x,y+.56,z,.113,.176,.123);
  peak(green?0xabfff4:0xffda61,x,y+.63,z,.1,.26);
  sparks.push({x,y:y+.65,z});
 }
 function table(x,z){
  for(const a of [-.32,.32])for(const b of [-.2,.2])box(ink,x+a,.17,z+b,.08,.34,.08);
  box(ink,x,.33,z,.9,.087,.69);
  for(let n=-1;n<=1;n++)box(n?oak:0xb3643d,x,.41,z+.22*n,.9,.065,.21);
  for(const a of [-.2,.19]){
   pole(ivory,x+a,.46,z,.113,.024);rock(red,x+a,.5,z,.05);
  }
  pole(0x35645b,x,.57,z-.13,.075,.29);pole(grass,x,.75,z-.13,.04,.12);
 }
 function pine(x,z,n){
  const h=.77+.17*(n%4);
  pole(ink,x,.39,z,.125,.73);
  for(let k=0;k<3;k++){
   peak([0x254347,0x285858,0x3d7762][k],x,.63+.33*k,z,.6-.11*k,h*.7);
   if(i===7)peak(0xf0f3ff,x,.75+.33*k,z,.49-.11*k,h*.55);
  }
 }
 function wallTile(x,z,n){
  const high=z===0||x===0||x===10,h=high?1.85:z===10?.4:.7;
  if(i===6){
   if(n%4)pine(x,z,n);
   else{rock(0x355459,x,.26,z,.58,.51,.51);torch(x,.44,z,true)}
   return;
  }
  if(i===5||i===9&&n%3===1){
   rock(tint(wall,1.2),x,.03,z,.74,h,.71);rock(tint(wall,1.48),x-.17,.38,z+.18,.44,h*.53,.42);
   if(n%3===0)for(let b=0;b<3;b++){
    const k=peak(i===9?ivory:0x40d8d3,x-.3+.19*b,h*.7,z+.24,.13,.38+.19*b);
    k.rotation.z=.52-.48*b;
   }
   if(i===5&&x%3===0)beam(x+.3,0,z+.32,h+.17);
   return;
  }
  if(i===0&&x>0&&x<10&&z>0&&z<10){if(n%3===0)pot(x,z,0xb27c43,.68);else table(x,z);return}
  if((i===4||i===2)&&z>0&&z<10&&x>0&&x<10){
   box(oak,x,.29,z,.96,.58,.84);
   for(const a of [-.36,.36])beam(x+a,.41,z-.21,.54);
   for(let j=-2;j<=2;j++)box(j%2?ivory:n%2?red:blue,x+.2*j,1.02,z,.197,.07,1).rotation.x=.22;
   for(const a of [-.24,0,.24])rock(n%2?lamp:0xda5c26,x+a,.62,z+.33,.14);
   return;
  }
  if(i===7&&high&&n%2===0&&z>1){pine(x,z,n);return}
  box(wall,x,h*.48,z,1.01,h,.99);
  for(let b=0;b<Math.ceil(h/.4);b++){
   for(let k=0;k<2;k++)box(tint(wall,1.13+.16*((n+b+k)%3)),x-.25+.5*k,b*.36+.16,z+.5,.465,.294,.065);
  }
  box(i===7?0xe4f4f9:0xbfa182,x,h,z,1.012,.082,1.012);
  if(high&&i===0){
   beam(x-.42,0,z+.45,h);
   box(ink,x,h,z+.44,1.08,.14,.18);
   if(z===0&&n%2===0){
    box(ink,x,1.06,z+.55,.66,.94,.084);
    for(const a of [-1,1])for(const b of [-1,1])box(0xffcd61,x+a*.126,1.07+.177*b,z+.603,.21,.29,.038);
   }
  }
  if(i===7)box(0xb8ccd4,x,h+.15,z,.53,.3,.48);
  if((i===3||i===8)&&n%2===0){
   pole(0xd7c8ba,x,h+.3,z,.24,.64);pole(ivory,x,h+.63,z,.31,.1);
   if(z===0)box(i===8?red:blue,x,h-.2,z+.57,.47,.9,.057);
  }
  if(n%8===1&&z<10)torch(x,h+.02,z,i===1);
 }
 function figure(x,z,c){
  shade(x,z);
  pole(c,x,.295,z,.21,.49);pole(ink,x,.25,z,.225,.06);
  rock(0xe4a06c,x,.68,z,.175,.212,.185);rock(0x59312b,x,.79,z-.03,.203,.169,.19);
  for(const a of [-1,1]){
   box(ink,x+.064*a,.68,z+.18,.034,.052,.03);
   rock(c,x+.217*a,.46,z,.097,.16,.086);
  }
 }
 function fixture(key,x,z){
  const k='ABC'.indexOf(key);
  const warm=(v.m&(1<<k))!==0;
  shade(x,z);
  const ring=pole(warm?0x649a70:road219.available(v,k)?0xf1bc4a:0x524052,x,.03,z,.49,.03);
  pole(0x69463b,x,.051,z,.425,.02);
  if(!k&&i===0||i===4&&k===1||i===9&&k===2||i===5&&k===1){
   if(!(i===5&&warm))figure(x,z,k===1?blue:0xbc5732);
  }else if(i===0&&k===2){
   box(0xb43847,x,.079,z,.87,.043,.94);
   for(const a of [-1,1])box(lamp,x+a*.33,.105,z,.032,.015,.9);
   box(0xffbc62,x,.112,z,.24,.022,.24).rotation.y=PI/4;
  }else if(i===2){
   if(k===0)for(const a of [-1,1])rock(ink,x+a*.1,.09,z+a*.1,.064,.04,.14);
   else if(k===1)for(let l=0;l<4;l++)pole(0xfac95d,x,.098+l*.071,z,.26,.05);
   else for(let j=-2;j<3;j++)for(const s of [-1,1])box(red,x+(s===1?j*.13:0),.15,z+(s===1?0:j*.13),s===1?.033:.67,.037,s===1?.67:.033);
  }else if(i===3){
   pole(stone,x,.23,z,.29,.43);
   for(let b=0;b<5;b++)box(warm?grass:oak,x,.51,z,.093,.12,.86).rotation.y=PI*b/5;
   pole(lamp,x,.61,z,.105,.19);
  }else if(i===6){
   pole(iron,x,.28,z,.25,.48);pole(ink,x,.53,z,.33,.12);
   if(warm)torch(x,.49,z,true);
  }else if(i===7&&k){
   for(let j=0;j<(warm?2:5);j++)box(j%2?oak:ink,x,.15+j*.15,z,j%2?.22:.12,.147,.13);
  }else if(i===5||i===7){
   box(oak,x,.45,z,.07,.85,.07).rotation.z=.45;
   box(iron,x-.14,.75,z,.55,.1,.08).rotation.z=.45;
  }else{
   box(oak,x,.24,z,.58,.4,.44);box(0xf5b54d,x,.46,z,.67,.08,.5);
   box(i===4?0xb13493:ivory,x,.53,z,.47,.05,.37).rotation.y=.23;
   pole(k?blue:red,x,.57,z,.081,.058);
  }
  props.push({x,z,k,ring});
 }
 box(i===2||i===3?0x34788e:sky,5,-.43,5,80,.5,80);
 for(let z=0;z<11;z++)for(let x=0;x<11;x++){
  const c=d.rows[z][x],n=(x*17+z*37+z*x*3+i)%53;
  if(c==='~'||c==='D'&&!road219.ready(v)){
   box(n%2?0x2f7990:0x36819a,x,-.146,z,1,.13,1);
   if(n%3)box(0x5eafba,x,-.071,z,.23+n%4*.11,.02,.041);
   if(c==='D')box(ink,x,-.03,z,.82,.04,.13);
   continue;
  }
  box(tint(d.floor,.87+.04*(n%5)),x,-.128,z,.994,.25,.994);
  if(c==='#'){wallTile(x,z,n);continue}
  if(i===0||i===2||c==='D'){
   for(let a=-1;a<=1;a++)box(tint(i===0?0xb5714e:0xc39666,.8+(a+1)*.14),x+a*.33,-.01,z,.311,.034,.986);
  }else if(i===6||i===5){
   rock(n%3?grass:0x8b7e79,x+.32,.021,z+.22,.075,.081,.087);
  }else if(n%5===0)box(tint(d.floor,.74),x,.005,z,.37,.019,.046).rotation.y=PI*.28;
  if(c==='X'){
   for(let b=0;b<4;b++)box(stone,x,.05*b,z+.33-.18*b,.85,.12,.28);
   for(const a of [-1,1]){
    beam(x+.43*a,0,z-.2,1.23);
    if(road219.ready(v))torch(x+.43*a,.79,z-.07,true);
   }
   box(road219.ready(v)?0x44dfab:oak,x,1.22,z-.19,1.08,.16,.27);
   if(!road219.ready(v))for(let a=-2;a<=2;a++)box(ink,x+a*.15,.61,z-.22,.09,1.1,.09);
  }
  if('ABC'.includes(c))fixture(c,x,z);
  if(c==='G'){
   const g=new T.Group(),guard=pawn('foe',red);guard.scale.setScalar(.89);g.add(guard);g.position.set(x,.01,z);stage.add(g);
   const tiles=[];
   for(let k=1;k<=5;k++)tiles.push(box3(stage,0xd63734,x,.056,z,.84,.036,.84));
   guards.push({x,z,g,tiles});
  }
 }
 // Extend the cutaway beyond its playable edge. Keep the foreground below the hero.
 const wild=i===6||i===7,water=i===2||i===3;
 const inn=i===0||i===4;
 for(const edge of [-1,1]){
  for(let n=0;n<79;n++){
   const x=(n*7%17)-3,z=5+edge*(5.9+Math.floor(n/17)+.08*(n%3));
   if(water){
    box(n%3?0x4598a4:0x64bac5,x,-.16,z,.3+.2*(n%3),.023,.045);
   }else if(inn){
    box(tint(0x36414a,.88+(n*7%5)*.075),x,-.13,z,1,.15,1.2);
    if(Math.abs(x-5)<=1)box(tint(0x76605b,.92+(n%5)*.07),x,-.06,z,.94,.065,.88);
    else if(n%5===1&&Math.abs(z-5)>6.6)pine(x,z,n);
    else if(n%4===0)rock(0x29544d,x,.01,z,.46,.29,.45);
   }else if(wild){if(n%4&&Math.abs(z-5)>6.3)pine(x,z,n)}
   else if(n%2)rock(tint(wall,.6+.15*(n%3)),x,.05,z,.91,.16+.12*(n%4),.77);
  }
 }
 if(inn){
  for(const a of [-1,1]){
   const x=5+1.63*a;
   beam(x,-.08,11.08,1.02);torch(x,.85,11.08);
   box(ink,x,.44,11.08,.37,.23,.37);
   for(let k=0;k<6;k++)box(tint(ink,.9+.13*(k%2)),5+a*(2+k*.59),.32,10.57,.51,.72,.06);
  }
 }
 if(i===0){
  box(0x983244,5,.019,8.4,1.61,.018,2.17);
  for(const a of [-1,1])box(lamp,5+a*.71,.035,8.4,.058,.016,2.15);
  for(const z of [7.61,8.18,8.75,9.29])box(0xe7a24c,5,.033,z,.24,.025,.24).rotation.y=PI/4;
 }
 // A single immutable draw for all architecture. Only the lanterns and characters move.
 const ground=bake(set,false);
 stage.add(ground);
 const hero=new T.Group(),rig={},body=gearedPawn(state,rig);
 body.add(rig.arm);body.scale.setScalar(.79);hero.add(body);stage.add(hero);
 const disc=post(hero,0x1f3942,0,.036,0,.39,.026);
 const rim=post(hero,0xffe5a3,0,.018,0,.47,.026);
 const cursor=post(stage,0x62ffcb,0,.068,0,.21,.025);
 cursor.visible=false;
 for(const a of sparks)a.node=blob(stage,0xffe49a,a.x,a.y,a.z,.055,.071,.055);
 let miner=null;
 if(i===5&&v.m&2){
  miner=pawn('foe',0x197479);miner.scale.setScalar(.68);miner.position.set(v.x,.07,v.z);stage.add(miner);
 }
 const effects=props.map(p=>{
  const gem=piece3(stage,roundGeo,0xffdb57,p.x,1.13,p.z,.105,.173,.105);
  gem.visible=road219.available(v,p.k);
  return gem;
 });
 return {stage,camera,hero,rig,body,props,effects,guards,sparks,miner,cursor,trail,disc,rim};
}

let roadView219=null;
function freePlace219(){
 if(!roadView219)return;
 roadView219.set.stage.traverse(o=>{if(o.userData.batched)o.geometry.dispose()});
 roadView219.box.closest('.cvChart')?.classList.remove('inside219');
 roadView219=null;
}
function leavePlace219(){
 if(!roadView219)return;
 freePlace219();save();rebuild();
 atlasPreview(atlas23.selection);
 drawAtlas(performance.now()*.001);
}
function travelTap219(v,view,x,y){
 const c=view.set.camera,z=view.cz+(y/innerHeight-.5)*(c.top-c.bottom)/.8;
 const pt={x:view.cx+(x/innerWidth-.5)*(c.right-c.left),z};
 const pts=[...view.set.props.filter(o=>road219.available(v,o.k)),road219.find(v.i,'X')];
 const near=pts.find(q=>Math.abs(q.x-pt.x)<.49&&pt.z>q.z-1&&pt.z<q.z+.42);
 const path=road219.route(v,near||pt);
 if(!path.length){view.note='Blocked · Tap the path';view.life=1.25;return}
 if(near&&path.length>1){
  const end=path.at(-1),prev=path.at(-2);
  end.x+=(prev.x-end.x)*.61;end.z+=(prev.z-end.z)*.61;
 }
 view.path=path;view.note='';
}
function enterPlace219(){
 const box=modal.querySelector('.worldSheet');
 if(!box||state.journey||state.places219?.i===10||!box.querySelector('[data-do="enter219"]'))return;
 state.places219??=road219.initial(0);
 setPlace219(box);
 save();
}
function setPlace219(box,note=''){
 const zoomed=roadView219?.zoomed??true;
 freePlace219();
 const v=state.places219,d=scenes219[v.i];
 if(!d)return;
 box.closest('.cvChart').classList.add('inside219');
 box.className='worldSheet places219';delete box.dataset.destination;
 box.innerHTML='<div class="field219" role="application" aria-label="Walk by tapping the path or dragging"></div>'+
  '<div class="head219"><div><small>The Lantern Road · '+(v.i+1)+'/10</small><h2>'+d.title+'</h2></div>'+btn('lens219',zoomed?icon('map'):'+','round','Toggle overview')+btn('exit219','×','round','Return to map')+'</div>'+
  '<div class="objective219"><strong></strong><span></span></div><div class="stick219"><i></i></div>'+
  '<div class="hands219"><div aria-live="polite"></div>'+btn('use219','Explore','tool219')+'</div>';
 const board=box.querySelector('.field219'),stick=box.querySelector('.stick219'),set=lanternSet219(v);
 const view=roadView219={box,set,zoomed,cx:v.x,cz:v.z,path:[],note,life:2,active:-1,saveIn:1,pain:0,flash:0,keys:new Set(),dist:0};
 const cancel=e=>{
  if(!view.touch||e&&view.touch.id!==e.pointerId)return;
  view.touch=null;stick.style.display='none';save();
 };
 board.onpointerdown=e=>{
  if(view.touch||e.button!==0)return;
  view.path=[];view.touch={x:e.clientX,y:e.clientY,dx:0,dz:0,id:e.pointerId,drag:false};
  board.setPointerCapture(e.pointerId);
 };
 board.onpointermove=e=>{
  const a=view.touch;
  if(!a||a.id!==e.pointerId)return;
  const x=e.clientX-a.x,z=e.clientY-a.y,h=Math.hypot(x,z);
  if(h<6&&!a.drag)return;
  a.drag=true;
  const r=Math.max(h,27);
  a.dx=x/r;a.dz=z/r;
  Object.assign(stick.style,{left:a.x+'px',top:a.y+'px',display:'block'});
  stick.firstChild.style.transform='translate('+a.dx*28+'px,'+a.dz*28+'px)';
 };
 board.onpointerup=e=>{
  if(view.touch?.id===e.pointerId&&!view.touch.drag)travelTap219(v,view,e.clientX,e.clientY);
  cancel(e);
 };
 board.onpointercancel=board.onlostpointercapture=cancel;
 framePlaces219(0,performance.now()*.001);
}
function usePlace219(){
 const view=roadView219,v=state.places219;
 if(!view||view.active<0||!v||!scenes219[v.i])return;
 const box=view.box,k=view.active;
 if(k===3){
  const i=v.i;
  if(!road219.cross(state))return;
  soundCue('charter7');save();rebuild();screen();
  if(i===9){
   freePlace219();box.closest('.cvChart').classList.add('inside219');
   box.innerHTML='<div class="end219"><h2>Ten lamps lit</h2>'+icon('fire')+'<p>'+(state.places219.end==='witness'?'The writ hangs in Highkeep. Witnesses guard the lamps.':'A refuge opens under the guild. The writ stays hidden.')+'</p><b>+125 XP · '+(state.places219.end==='witness'?'+3 Starsteel':'+12 gold')+'</b>'+btn('exit219','Back to map','cta')+'</div>';
   box.classList.add('last219');
   return;
  }
  return setPlace219(box,'+ '+(35+10*i)+' XP · +'+(4+i)+' '+scenes219[i].item);
 }
 const message=road219.act(state,k);if(!message)return;
 soundCue('gear');save();if(v.i===4&&k===2)screen();setPlace219(box,message);
}
function storyExit219(){
 if(roadView219)return leavePlace219();
 const end=modal.querySelector('.last219');
 if(!end)return;
 end.closest('.cvChart').classList.remove('inside219');end.remove();atlasPreview(atlas23.selection);drawAtlas(performance.now()*.001);
}
function walkHero219(view,v,dt){
 let dx=0,dz=0;
 const keys=view.keys;
 if(view.touch?.drag){dx=view.touch.dx;dz=view.touch.dz}
 else if(keys.size){
  dx=Number(keys.has('d'))-Number(keys.has('a'));dz=Number(keys.has('s'))-Number(keys.has('w'));
  view.path=[];
 }else if(view.path.length){
  const p=view.path[0];dx=p.x-v.x;dz=p.z-v.z;
  if(Math.hypot(dx,dz)<.012){
   v.x=p.x;v.z=p.z;view.path.shift();if(!view.path.length)save();return false;
  }
 }
 const n=Math.hypot(dx,dz);if(!n)return false;
 const step=Math.min(dt*3.5,view.path.length?n:1);
 const old={x:v.x,z:v.z};
 const move=(key,d)=>{
  const x=key==='x'?d:0,z=key==='z'?d:0;
  if(road219.walk(v,v.x+x+Math.sign(x)*.12,v.z+z+Math.sign(z)*.12))v[key]+=d;
 };
 move('x',dx/n*step);move('z',dz/n*step);
 const length=road219.dist(old,v);
 if(length<.0001){if(dt>0)view.path=[];return false}
 view.dist+=length;
 const m=view.set.miner;
 if(m){
  const line=view.set.trail;
  if(!line.length||road219.dist(line.at(-1),old)>.08)line.push(old);
  if(line.length>5){
   const dest=line.shift();m.rotation.y=Math.atan2(dest.x-m.position.x,dest.z-m.position.z);m.position.set(dest.x,.02,dest.z);
  }
 }
 view.set.hero.rotation.y=Math.atan2(dx,dz);
 return true;
}
function hazard219(view,v,dt){
 const {guards}=view.set;
 if(!guards.length&&v.i!==6)return;
 v.t=(v.t+dt)%3600;
 view.pain=Math.max(0,view.pain-dt);
 let hurt=false;
 for(const g of guards){
  const dir=Math.floor(v.t/1.55)%4,dx=[1,0,-1,0][dir],dz=[0,1,0,-1][dir];
  g.g.rotation.y=Math.atan2(dx,dz);
  let blocked=false;
  g.tiles.forEach((tile,k)=>{
   const x=g.x+dx*(k+1),z=g.z+dz*(k+1);
   blocked=blocked||!road219.walk(v,x,z);
   tile.visible=!blocked;
   if(!blocked){
    tile.position.set(x,.056,z);tile.scale.x=tile.scale.z=v.t%1.55<.38?.46:.81;
    if(v.t%1.55>=.38&&Math.round(v.x)===x&&Math.round(v.z)===z)hurt=true;
   }
  });
 }
 if(v.i===6&&!road219.ready(v)&&v.t>=14){hurt=true;v.t=6}
 if(!hurt||view.pain>0)return;
 view.pain=1.85;
 if(v.ward){v.ward=false;view.note='Cloak lost'}
 else{v.h--;view.note=v.i===6?'Cold · Find the next flame':'Spotted · Leave the red line'}
 view.life=1.75;view.flash=.45;soundCue('hurt');
 if(!v.h){
  state.places219=road219.initial(v.i);save();
  setPlace219(view.box,'Caught · Retry this place');
  return true;
 }
 save();
}
function framePlaces219(dt,t){
 const view=roadView219;
 if(!view)return false;
 if(!view.box.isConnected||modal.hidden){freePlace219();return false}
 if(document.hidden)return true;
 const v=state.places219,d=scenes219[v.i],set=view.set;
 const {camera,body,hero,stage,rig,cursor}=set,vertical=innerHeight>=innerWidth;
 const width=innerWidth,height=innerHeight;
 const margin=vertical?Math.min(.46,183/height):Math.min(.39,126/height);
 const h=view.zoomed?Math.max(7.3*height/width,7.6):Math.max(11.5*height/width,10.2/(1-margin)),w=h*width/height;
 const cx=view.zoomed?clamp(v.x,2,8):5,cz=view.zoomed?clamp(v.z,2,8):5;
 const ease=dt>0?1-Math.exp(-8*dt):1;
 view.cx+=(cx-view.cx)*ease;view.cz+=(cz-view.cz)*ease;
 Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});
 camera.position.set(view.cx,24,view.cz+18);camera.lookAt(view.cx,0,view.cz);camera.updateProjectionMatrix();
 const moving=walkHero219(view,v,dt);
 if(hazard219(view,v,dt))return true;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches||state.access43?.motion;
 const stride=moving&&!still?Math.sin(view.dist*7):0;
 hero.position.set(v.x,.071,v.z);body.position.y=Math.abs(stride)*.092;body.rotation.z=stride*.095;rig.arm.rotation.x=stride*.39;
 view.flash=Math.max(0,view.flash-dt);
 view.box.classList.toggle('hurt219',view.flash>0);
 if(view.path.length){
  const last=view.path.at(-1);cursor.visible=true;cursor.position.set(last.x,.096,last.z);
 }else cursor.visible=false;
 if(!still){
  for(const [k,p] of set.effects.entries()){p.position.y=1.06+Math.sin(t*2+k)*.068;p.rotation.y=t*2}
  for(const a of set.sparks)a.node.position.y=a.y+.077*Math.sin(a.x*2+t*5);
 }
 const near=set.props.find(p=>road219.available(v,p.k)&&road219.dist(v,p)<=.91);
 const exit=road219.ready(v)&&road219.dist(v,road219.find(v.i,'X'))<=.86;
 const k=near?near.k:exit?3:-1;
 view.active=k;
 const label=k===3?(v.i===9?'Finish':'Enter'):(near?d.acts[k][1]:'Walk closer');
 const tool=view.box.querySelector('.tool219');
 if(tool.textContent!==label)tool.textContent=label;
 if(tool.disabled!==(k<0))tool.disabled=k<0;
 const hud=view.box.querySelector('.objective219');
 const objective=road219.goal(v),status='♥'.repeat(v.h)+(v.i===6&&!road219.ready(v)?' · '+Math.ceil(14-v.t)+'s':'');
 if(hud.firstChild.textContent!==objective)hud.firstChild.textContent=objective;
 if(hud.lastChild.textContent!==status)hud.lastChild.textContent=status;
 view.life=Math.max(0,view.life-dt);
 const prompt=view.box.querySelector('.hands219>div');
 const goal=road219.ready(v)?road219.find(v.i,'X'):set.props.filter(p=>road219.available(v,p.k)).sort((a,b)=>road219.dist(v,a)-road219.dist(v,b))[0];
 const direction=goal?['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(goal.z-v.z,goal.x-v.x)*4/PI)+8)%8]:'';
 const clue=view.note&&view.life?view.note:near?nearby229(v.i,k,d.goal):exit?'Next · '+(scenes219[v.i+1]?.title||'Highkeep'):road219.ready(v)?'Green arch '+direction:'Tap to walk · Gold '+direction;
 if(prompt.textContent!==clue)prompt.textContent=clue;
 view.saveIn-=dt;
 if(view.saveIn<=0&&(moving||v.i===6||set.guards.length)){save();view.saveIn=3}
 renderer.render(stage,camera);
 return true;
}
function stillPlaces219(){
 if(!roadView219)return;
 roadView219.path=[];roadView219.touch=null;roadView219.keys.clear();
 roadView219.box.querySelector('.stick219').style.display='none';
}
window.addEventListener('blur',stillPlaces219);
document.addEventListener('visibilitychange',stillPlaces219);
window.addEventListener('keydown',e=>{
 if(!roadView219||e.altKey||e.ctrlKey||e.metaKey)return;
 const code=e.key.toLowerCase();
 if('wasd'.includes(code)&&code.length===1){roadView219.keys.add(code);e.preventDefault()}
 if(e.key===' '&&!e.repeat){e.preventDefault();usePlace219()}
});
window.addEventListener('keyup',e=>roadView219?.keys.delete(e.key.toLowerCase()));
