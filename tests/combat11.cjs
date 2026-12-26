'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const impact=await p.evaluate(()=>{
   const rows=[];
   for(const w of [3,5])for(const blocked of [true,false]){
    state=fresh();state.chapter=10;state.sound=false;depart(state,0);
    const item=heroCatalog.find(q=>!q.slot&&q.weapon===w);
    state.hero.bag.push({id:item.id,gem:-1,enchant:-1});heroKit(state).wear[0]=item.id;
    const j=state.journey;j.room='hunt';j.nodes=current(j).nodes;current(j).seen=true;
    const n=threat(j);j.x=-.75;j.z=-5.75;n.x=0;n.z=-4;
    if(!attack(state,n)||!j.shot)throw Error('No shot');
    if(blocked){n.x=-1.5;n.z=-5}
    if(clearRoom10(j,n)===blocked)throw Error('Bad wall fixture');
    const start=n.hp;
    advance(state,.23);
    rows.push([w,blocked,start-n.hp,n.slow||0,!!j.mark]);
   }
   return rows;
  });
  for(const [w,blocked,damage,slow,mark] of impact){
   assert.equal(damage>0,!blocked,JSON.stringify(impact));
   assert.equal(slow>0,w===5&&!blocked);
   assert(!mark);
  }
  const insights=await p.evaluate(()=>{
   const fixture=(id,room,from)=>{
    const s=fresh();s.chapter=10;s.sound=false;depart(s,id);
    const j=s.journey;j.tracked=j.rune=true;j.room=room;current(j).seen=true;j.nodes=current(j).nodes;
    const n=threat(j);n.x=0;n.z=0;j.x=from;j.z=0;
    windUp(j,n);n.duel.cd=5;n.wind=.05;
    return {s,j,n};
   };
   const rows=[];
   for(const success of [false,true]){
    const brew=fixture(1,'vault',1.4);
    brew.j.z=success?1.55:3;advance(brew.s,.06);
    rows.push([success,'brew',brew.n.duel.cd===0]);
    const rock=fixture(2,'vault',success?1:3.3);
    rock.j.z=2.4;advance(rock.s,.06);
    rows.push([success,'rock',rock.n.duel.exposed>1]);
    const fire=fixture(3,'vault',1.65);
    fire.j.x=success?.35:4.6;advance(fire.s,.06);
    rows.push([success,'fire',fire.n.duel.spark>0]);
    const axe=fixture(3,'lair',1.8);
    if(success)evade(axe.j);
    advance(axe.s,.06);
    if(!axe.n.follow)throw Error('missing backswing');
    hitEnemy(axe.s,axe.n,1);
    rows.push([success,'axe',!axe.n.wind&&!axe.n.duel.aim]);
    for(const t of [brew,rock,fire,axe]){
     if(!checkSave(JSON.parse(JSON.stringify(t.s))))throw Error('Invalid save '+t.j.id+' '+t.j.room);
    }
   }
   return rows;
  });
  for(const [expected,key,actual] of insights)assert.equal(actual,expected,key);
  const danger=await p.evaluate(()=>{
   const rows=[];
   for(const caution of [false,true]){
    closePanel();cancelControls();state=fresh();state.chapter=10;state.sound=false;
    state.path42={first:'near',locks:false,caution};depart(state,3);
    const j=state.journey;j.room='lair';j.nodes=current(j).nodes;current(j).seen=true;j.rune=true;j.hp=1;
    const n=threat(j);j.x=n.x;j.z=n.z+1.8;n.rest=0;refresh();
    windUp(j,n);n.wind=.03;toggleRun41();tick(.05);
    if(modal.hidden||j.hp!==1||n.wind!==.03||j.immune>0)throw Error('unsafe handoff');
    const dodge=modal.querySelector('[data-do="takeDodge11"]');
    if(!dodge)throw Error('no response before lethal handoff');
    dodge.click();const roll=j.roll;action('takeDodge11');tick(.05);
    rows.push([modal.hidden,j.hp,roll>0&&j.roll<roll,!autoGather]);
   }
   return rows;
  });
  assert.deepEqual(danger,[[true,1,true,true],[true,1,true,true]]);
  const sign=await p.evaluate(()=>{
   closePanel();cancelControls();state=fresh();state.chapter=10;state.sound=false;depart(state,0);
   const j=state.journey;j.room='hunt';j.nodes=current(j).nodes;current(j).seen=true;
   refresh();j.x=-.75;j.z=-5.75;
   j.nodes=[{t:'chest',x:-1.5,z:-5},{t:'camp',x:0,z:-4}];
   stopGather();routeNote10('No safe approach');
   return hud.querySelector('.routeReason10').textContent;
  });
  assert.match(sign,/Near Camp/,'stop should name a visible landmark, not a chest behind a wall');
  assert.deepEqual(errors,[]);console.log('PASS bow and staff impact occlusion, counterplay and missed opportunities',insights);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
