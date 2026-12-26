'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
let state;
const save=()=>{},toast=()=>{},fanfare=()=>{},pop=()=>{},soundCue=()=>{};
const source=['rules','legends','progress','dungeon','hunt','wild','realm','hero','sagas','bestiary','expanse'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n');
eval(source+'\n('+battle.toString()+')()');
function battle(){
 const s=fresh();
 assert(startWild(s,'wood'));
 const n=s.journey.nodes.find(enemy);
 assert(n);
 const bow=heroCatalog.find(e=>e.slot===0&&e.weapon===3);
 s.hero.bag.push({id:bow.id,gem:-1,enchant:-1});
 heroKit(s).wear[0]=bow.id;
 Object.assign(s.journey,{x:n.x,z:n.z+1});
 const initial=n.hp;
 assert(attack(s,n)>0);
 for(let i=0;i<5;i++)advance(s,.05);
 assert(n.hp<initial&&!s.journey.shot,'Ranged shot hangs on wilderness maps');
 assert.equal(typeof bestiaryFoe,'function');
 const names=new Set(),kinds=new Set(),signatures=new Set(),moves=new Set();
 for(let r=0;r<20;r++){
  const labels=new Set();
  for(let v=0;v<50;v++){
   let previous=0;
   for(let tier=1;tier<=5;tier++){
    const n=bestiaryFoe(r,v,tier,5,-3);
    assert(bestiaryValid(JSON.parse(JSON.stringify(n))));
    assert(n.max>previous);previous=n.max;
    labels.add(n.heroName);
   }
  }
  assert.equal(labels.size,50);
  for(const [name,body,mode,pattern,phase] of bestiaryRegions[r].slice(3)){
   names.add(name);kinds.add(body);signatures.add([body,mode,pattern,phase].join('/'));
   for(const a of pattern){assert(bestiaryMoves[a],name);moves.add(a)}
  }
 }
 assert.equal(names.size,140);assert.equal(signatures.size,140);assert.equal(moves.size,Object.keys(bestiaryMoves).length);
 assert.throws(()=>bestiaryFoe(20,1,1,0,0));assert.throws(()=>bestiaryFoe(0,50,1,0,0));assert.throws(()=>bestiaryFoe(1,0,7,0,0));
 const corrupt=bestiaryFoe(0,0,1,0,0);corrupt.beast.lunge=1;
 assert(!bestiaryValid(corrupt),'Invalid saved charge');
 for(let r=0;r<20;r++){
  state=fresh();assert(startExpanse(state,r,r%5+1));
  const j=state.journey,warden=j.nodes.find(q=>q.role==='lord'),before=structuredClone(warden);
  for(let k=0;k<70;k++)advance(state,.05);
  assert.deepEqual(warden,before,'Unrevealed boss moved');
  assert(checkSave(JSON.parse(JSON.stringify(state))),'Restore in region '+r);
  assert(j.nodes.filter(enemy).every(e=>j.grid[fieldCell(e.x,e.z)]),'Unwalkable patrol '+r);
 }
 function arena(region,variant,tier,boss){
  state=fresh();
  if(tier===5){
   state.xp=680000;state.blade=11;state.coat=10;
   state.town=buildingOrder.map(t=>({t,l:10,x:1,z:1,at:Date.now()}));
  }
  const n=bestiaryFoe(region,variant,tier,0,0,boss);
  const j=state.journey={wild:'expanse',expanse:region,grid:Array(841).fill(1),fog:Array(841).fill(0),hazards:[],id:region%4,
   x:0,z:1.22,face:Math.PI,hp:health(state),found:3,clock:0,loot:cost(),xp:0,kills:0,nodes:[n],cleared:true};
  return {n,j};
 }
 {
  const {j,n}=arena(0,2,1,-1);
  j.z=4.9;j.grid[fieldId(0,1)]=0;
  assert(!bestiarySight(j,n));assert.equal(attack(state,n),0);
  for(let k=0;k<40;k++)advance(state,.05);
  assert(!n.wind&&j.hp===health(state));
  j.grid[fieldId(0,1)]=1;assert(bestiarySight(j,n));
 }
 for(const [code,[,kind,range,,force,width]] of Object.entries(bestiaryMoves)){
  const {n,j}=arena(2,0,1,-1);
  j.z=kind==='ring'?width+.35:1;
  bestiaryWind(j,n,code);
  assert(bestiaryThreat(j,n),code);
  const saved=JSON.parse(JSON.stringify(n));assert(bestiaryValid(saved));
  j.x=range+1;assert(!bestiaryThreat(j,n));
  if(kind==='ring'){j.x=.1;j.z=0;assert(!bestiaryThreat(j,n))}
  if(kind==='lane'||kind==='fan'){j.x=0;j.z=-.72;assert(!bestiaryThreat(j,n))}
  if(kind==='mark'){j.x=0;j.z=width+1.15;assert(!bestiaryThreat(j,n))}
 }
 function fight(r,v,tier,boss,skilled){
  const {n,j}=arena(r,v,tier,boss);
  const before=state.gold;
  let t=0,dodges=0;
  while(j.hp>0&&!n.done&&t<80){
   const dt=.05;
   if(dist(j,n)>1.65)moveTo(j,n.x-j.x,n.z-j.z,4.5*dt);
   if(skilled&&n.wind>0&&n.wind<=.27&&!j.roll&&threatened(j,n)){assert(evade(j));dodges++}
   attack(state,n);advance(state,dt);t+=dt;
   if(Math.round(t*20)%10===0)assert(bestiaryValid(n),'Invalid state for '+n.heroName);
  }
  assert(t<80,'Stalemate '+n.heroName);
  if(n.done){
   assert.equal(j.kills,1);assert.equal(j.xp,n.deadXP);assert.equal(state.gold-before,(boss>=0?4:1)*tier);
   assert(!state.boss&&!state.wolves);assert.equal(hitEnemy(state,n,4),0);assert.equal(j.kills,1);
   assert(bestiaryValid(n));
  }
  return {win:!!n.done,t,dodges};
 }
 let wins=0,idle=0,rolls=0,seconds=0;
 for(let r=0;r<20;r++){
  for(let v=0;v<5;v++)assert(fight(r,v,1,-1,true).win,'Unfair regular foe '+r+'/'+v);
  for(const tier of [1,5])for(let boss=0;boss<2;boss++){
   const out=fight(r,0,tier,boss,true);wins+=+out.win;rolls+=out.dodges;seconds+=out.t;
   idle+=+fight(r,0,tier,boss,false).win;
  }
 }
 console.log('Bestiary', {names:names.size,bodies:kinds.size,moves:moves.size,skilled:wins,hold:idle,rolls,seconds:Math.round(seconds)});
 assert(wins>=76&&idle<wins*.33,'Dodge skill or pressure needs review');
 console.log('PASS 100 base encounters, 40 bosses across two tiers, 5000 stats, dormant lords, sight, patrols, telegraphs, delayed shots, rewards and region saves');
}

async function browserChecks(){
 const {chromium}=require('playwright'),browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:740}}),errors=[];
  p.setDefaultTimeout(5500);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const built=await p.evaluate(()=>{
   const geometry=new Set();
   for(let r=0;r<20;r++)for(let v=0;v<7;v++){
    const n=bestiaryFoe(r,v,1,0,0,v>=5?v-5:-1),model=bestiaryModel(n);
    const ring=new T.Mesh(dangerGeo,warnMat);ring.add(new T.Mesh(outlineGeo,warningEdge));
    for(const code of bestiaryProfile(n.beast)[3]){
     bestiaryWind({x:0,z:2,nodes:[n]},n,code);
     bestiaryPose(model,n,1.5,ring);
     if(!ring.geometry.attributes.position.count)throw Error(n.heroName);
    }
    let stamp=17;
    model.traverse(o=>{
     if(!o.geometry)return;
     const pos=o.geometry.attributes.position.array,color=o.geometry.attributes.color.array;
     if(!pos.every(Number.isFinite)||pos.length<3)throw Error(n.heroName);
     for(let i=0;i<pos.length;i+=13)stamp=Math.imul(31,stamp)+(pos[i]*1e4|0)+(color[i]*1e4|0);
     o.geometry.dispose();
    });
    geometry.add(stamp);
   }
   return geometry.size;
  });
  assert.equal(built,140,'Regional model reuse without silhouette, detail or palette change');
  const name=await p.evaluate(()=>{
   state=fresh();state.sound=false;startExpanse(state,0,1);
   const j=state.journey,n=j.nodes.find(q=>q.role==='lord');
   // Isolate a duel on real terrain with the three sites already activated.
   j.found=3;
   for(const q of j.nodes)if(q.site!=null)q.done=true;
   j.x=n.x;j.z=n.z+.78;
   n.rest=0;recenter(j.x,j.z);refresh();return n.heroName;
  });
  await p.waitForFunction('state.journey.nodes.find(q=>q.role==="lord").wind>0');
  if(process.argv.includes('--captures'))await p.screenshot({path:'qa/v23-bestiary.png'});
  assert(await p.evaluate(()=>{
   const foe=actors.find(a=>a.n.role==='lord');
   return foe.obj.visible&&foe.ring.visible&&checkSave(state);
  }));
  await p.evaluate('window.crownPause()');
  await p.reload();
  assert.equal(await p.evaluate('state.journey.nodes.find(q=>q.role==="lord").heroName'),name);
  await p.locator('#modal [data-do="close"]').last().tap();
  const hp=await p.evaluate('state.journey.nodes.find(q=>q.role==="lord").hp');
  await p.locator('.strike').tap();
  assert(await p.evaluate(v=>state.journey.nodes.find(q=>q.role==='lord').hp<v,hp));
  assert.deepEqual(errors,[]);
  console.log('PASS 140 WebGL rigs, live warden warning, suspension, restore and touch strike on actual terrain');
 }finally{await browser.close()}
}
browserChecks().catch(error=>{console.error(error);process.exitCode=1});

