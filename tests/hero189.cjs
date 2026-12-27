'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true,userAgent:'Android'}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(5000);
  const ev=s=>p.evaluate(s),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap();
  const shot=async name=>{if(process.env.SHOTS189)await p.screenshot({path:path.join(process.env.SHOTS189,'hero-'+name+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  assert.equal(await ev('typeof settleArms189'),'function','weapon chronicles must persist through return');
  const result=await ev(()=>{
   const expect=(t,label)=>{if(!t)throw Error(label)};
   const sample=[0,1,2,10,11,12,22,31];
   const all=heroCatalog.filter(i=>i.slot===0);
   expect(new Set(all.map(style189)).size===8,'eight paths');
   for(const p of all){
    const s=fresh();heroInit(s);const v={id:p.id,gem:-1,enchant:-1};
    s.hero.bag.push(v);heroKit(s).wear[0]=p.id;
    expect(heroValid(s),'prior save');expect(explain189(p,s).includes(paths189[style189(p)].title),'craft tip');
    const finish=(k,fell=false)=>{
     const j=s.journey={id:k,hp:1,cleared:true,kills:1,sigil189:p.id};
     const msg=settleArms189(s,j,fell);
     expect(!settleArms189(s,j,false),'double legacy');
     delete s.journey;return !!msg;
    };
    expect(!finish(0,true)&&!v.vow189,'death credits');
    const trial=s.journey={id:0,hp:1,cleared:true,kills:1,sigil189:p.id,trial:true};
    expect(!settleArms189(s,trial,false)&&!v.vow189,'no medal credits');delete s.journey;
    expect(finish(0)&&!finish(0)&&finish(1),'distinct victories');
    expect(artArms179(s).includes('7 stamina'),'second victory cheaper charge');
    expect(finish(2)&&!finish(3),'third victory cap');
    expect(heroValid(s)&&v.vow189.length===3,'valid proof');v.vow189[1]=v.vow189[0];
    expect(!heroValid(s),'duplicate mark');v.vow189[1]='land:99';expect(!heroValid(s),'bad route');
   }
   for(const id of sample){
    const s=fresh();heroInit(s);s.hero.bag.push({id,gem:-1,enchant:-1});heroKit(s).wear[0]=id;
    for(let mode=0;mode<2;mode++){
     const v=s.hero.bag[0];v.vow189=['zone:0','zone:1','zone:2'];v.path189=mode;
     const n={x:0,z:1,t:'wolf',hp:80,max:80,rest:0};
     const j=s.journey={x:0,z:id===10?-4:0,hp:20,stamina:10,roll:1,id:0,nodes:[n],heroCD:Array(14).fill(3)};
     const r=usePath189(s,n,id);
     expect(r&&j.sigil189===id,'path '+id);
     expect((mode?[j.counter,n.rest,n.open,j.haste,j.haste,j.heroCD[0]<3,n.slow,j.sightBuff]:[j.ward,n.open,n.slow,j.stamina>10,j.roll===0,j.hp>20,n.open,n.slow])[sample.indexOf(id)],'effect '+id+' '+mode);
     expect(heroValid(s),'active save '+id);j.sigil189=147;expect(!heroValid(s),'stale weapon');
    }
   }

   const reactions=new Set();
   for(const region of Array.from({length:20},(_,k)=>k)){
    for(const boss of [-1,0,1])for(const z of [1.8,3.8]){
     const s=fresh(),n=bestiaryFoe(region,1,3,0,0,boss),b=n.beast;
     s.chapter=10;startExpanse(s,region,3);
     const j=s.journey;
     Object.assign(j,{x:0,z,nodes:[n],found:3,walk:true});j.grid.fill(1);delete j.formation7;
     Object.assign(b,{phase:boss>=0?2:1,turn:boss>=0?7:2,sense:2});
     n.hp=Math.ceil(n.max*.5);n.rest=0;
     const action=response189(j,n,z,bestiaryPlan(b));
     expect(action.cue,'adaptive tell '+region+' '+boss+' '+z);
     reactions.add(action.code);
     bestiaryTick(s,n,.01,0,0);
     expect(n.wind>0&&bestiaryValid(n)&&b.code===action.code,'adaptive wind '+region+' '+boss+' '+z);
     j.x=4.8;j.z=0;
     expect(!bestiaryThreat(j,n),'opening '+b.code);
    }
   }
   expect(reactions.size>=7,'counter variety');
   return all.length;
  });
  assert.equal(result,45);

  await ev(()=>{
   state=fresh();state.sound=false;state.chapter=10;startExpanse(state,0,3);
   const j=state.journey,n=j.nodes.find(m=>m.beast&&m.beast.boss<0);
   state.hero.bag=[{id:22,gem:-1,enchant:-1}];heroKit(state).wear[0]=22;
   j.x=n.x+.44;j.z=n.z;j.stamina=54;n.rest=5;
   recenter(j.x,j.z);refresh();
  });
  const touch=await p.context().newCDPSession(p);
  const strike=p.locator('.strike');await strike.waitFor();
  const box=await strike.boundingBox();
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2}]});
  await p.waitForFunction(()=>buttonHeld&&pressed10?.n&&pressed10.n.hp<pressed10.n.max);
  await p.waitForFunction(()=>document.querySelector('.strike').dataset.draw179>=4);
  await shot('strike');
  await ev(()=>{
   const s=state,j=s.journey,n=pressed10.n;
   for(let k=0;k<20;k++)tickArms179(s,.04,0);
   j.cool=0;j.shot=0;delete j.mark;delete j.sigil189;
   if(!attack(s,n)||j.mark?.charge189!==22||!checkSave(s))throw Error('charged projectile');
   const restored=JSON.parse(JSON.stringify(s));
   heroAdvance(restored,.25);
   if(restored.journey.sigil189!==22||!restored.journey.nodes[j.nodes.indexOf(n)].open||!checkSave(restored))throw Error('bolt hit');
   n.done=true;
   heroAdvance(s,.25);
   if(j.sigil189!==undefined)throw Error('miss credited');
  });
  await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await ev("state=fresh();state.sound=false;refresh();state.hero.bag=[10,1,2,3,4,5,6,7,8,9,11,12,22,31].map(id=>({id,gem:-1,enchant:-1}));heroKit(state).wear=[10,3,4,5,6,7,8,9];state.hero.bag[0].vow189=['zone:0'];action('hero')");
  await p.waitForFunction(()=>document.querySelector('.gearDesk [data-item12="10"]').dataset.ready==='1');
  await shot('bag');
  await tap('hr:slot:0');await tap('hr:item:10');
  await tap('hr:tune189:10:1');
  assert.equal(await ev('state.hero.bag[0].path189'),1);await shot('weapon');
  await ev("action('hr:tune189:22:1');action('hr:tune189:10:2')");
  assert(await ev('!state.hero.bag.find(v=>v.id===22).path189&&heroValid(state)'));
  await ev('save()');await p.reload();
  assert.equal(await ev('state.hero.bag[0].path189'),1);
  await ev("action('catalog')");await tap('catalog:filter-2');await tap('catalog:pick-g22');
  await p.locator('.craftTile canvas[data-ready="1"]').first().waitFor();await shot('forge');
  assert.match(await p.locator('#craftDetail').innerText(),/Arbalist/i);
  for(const [width,height] of [[320,480],[360,780],[393,852],[640,320]]){
   await p.setViewportSize({width,height});
   for(const src of ["action('catalog');action('catalog:filter-2');action('catalog:pick-g22')","action('hero')","action('hero');heroInspect(10)"]){
    await ev('closePanel();'+src);
    const issues=await ev(`(()=>{const card=modal.querySelector('.card');return [...card.querySelectorAll('.vow189,.arms189,.tune189 button,#gearTry')].filter(el=>{const r=el.getBoundingClientRect();return r.left<0||r.right>innerWidth+.5||el.tagName==='BUTTON'&&r.height<48}).map(el=>el.className)})()`);
    assert.deepEqual(issues,[]);
   }
  }
  assert.deepEqual(errors,[]);console.log('PASS 45 weapons, eight paths and 16 effects, 120 counter encounters, charged shot, restored and missed bolt, distinct returns, invalid saves, four layouts and touch tuning');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
