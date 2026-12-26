'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(5000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/gear4-'+name+'.png'})};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v3.2/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  await tap('bag');
  assert.equal(await p.locator('#wearModel').count(),1,'Missing playable character preview');
  await shot('first');
  await tap('close');
  const coverage=await ev(`(()=>{
   const s=state,h=s.hero;
   h.dust=12;s.steel=12;give(s,cost(250,250,250,250));s.town.push({t:'forge',l:1,x:6,z:-3,at:Date.now()});
   if(heroChange(s,'make',3))throw Error('Early recipe gate');
   h.marks=1;
   if(!heroChange(s,'make',3)||heroChange(s,'make',3))throw Error('Early forge');
   const tags=new Set(),faces=new Set(),bodies=new Set();
   for(const p of heroCatalog){
    tags.add([p.slot,p.weapon,p.attack,p.hp,p.trait,p.value].join('/'));
    const city=fresh();heroInit(city);city.hero.bag.push({id:p.id,gem:-1,enchant:-1});heroChange(city,'equip',p.id);
    faces.add(gearPortrait(city));
    const stats=heroStats(city),body=gearedPawn(city),attr=body.geometry.attributes;
    if(!Number.isFinite(stats.power+stats.hp+stats.regen+stats.stamina+stats.traits[p.trait])||stats.traits[p.trait]!==p.value)throw Error('Missing item effect '+p.id);
    let hash=17;
    for(const a of [attr.position,attr.color])for(const f of a.array){
     if(!Number.isFinite(f))throw Error('Invalid model');
     hash=Math.imul(hash,31)+Math.round(f*10000)|0;
    }
    bodies.add(hash);body.geometry.dispose();
   }
   h.bag.push(...heroCatalog.filter(p=>p.id!==3).map(p=>({id:p.id,gem:-1,enchant:-1})));
   s.blade=2;s.coat=1;refresh();return [tags.size,faces.size,bodies.size,checkSave(s)];
  })()`);
  assert.deepEqual(coverage,[150,150,150,true]);
  const effects=await ev(`(()=>{
   const sample=(p,active)=>{
    const s=fresh();heroInit(s);
    if(active){
     s.hero.bag.push({id:p.id,gem:-1,enchant:-1});heroChange(s,'equip',p.id);
    }
    const j=s.journey={x:0,z:0,hp:20,stamina:65,nodes:[]};
    const n={x:1,z:1,hp:30,max:100,elite:true};
    switch(p.trait){
     case 0:return heroStats(s).stamina;
     case 1:heroAdvance(s,1);return j.stamina;
     case 2:return -heroMitigate(s,100);
     case 3:heroCast(s,0);return j.guard;
     case 4:return -heroCost(s,1);
     case 5:heroCast(s,1);return -j.heroCD[1];
     case 6:j.might=1;break;
     case 7:heroOnKill(s);return j.hp;
     case 8:heroOnKill(s);return j.stamina;
     case 9:return heroReach(s);
     case 10:j.counter=1;break;
     case 14:heroCast(s,1);return j.might;
    }
    return heroDamage(s,n,100);
   };
   return heroTraits.map((_,t)=>{
    const p=heroCatalog.find(p=>p.slot>0&&p.trait===t);
    return sample(p,true)>sample(p,false);
   });
  })()`);
  assert.deepEqual(effects,Array(15).fill(true),'A passive effect failed its live combat comparison');
  const face=()=>ev('document.querySelector(".gearFace").outerHTML'),image=()=>ev('$("wearModel").toDataURL()');
  const oldFace=await face();await tap('bag');const image0=await image();
  const cd=await p.context().newCDPSession(p);
  const gesture=(type,pts)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
  const center=async selector=>{const b=await p.locator(selector).first().boundingBox();return [b.x+b.width/2,b.y+b.height/2]};
  async function drag(from,to,cancel=false){
   const a=await center(from),b=typeof to==='string'?await center(to):to;
   await gesture('touchStart',[a]);
   await gesture('touchMove',[[a[0],a[1]-21]]);await gesture('touchMove',[b]);await gesture(cancel?'touchCancel':'touchEnd',[]);
  }
  const pick='[data-gear="3"]',shield='[data-do="hr:slot:1"]';
  await drag(pick,'[data-do="hr:slot:0"]');
  assert.equal(await ev('heroKit(state).wear[1]'),-1,'Wrong slot');
  await drag(pick,shield,true);assert.equal(await ev('heroKit(state).wear[1]'),-1,'Cancelled gesture');
  await drag(pick,shield);
  assert.equal(await ev('heroKit(state).wear[1]'),3);
  assert.notEqual(await face(),oldFace);assert.notEqual(await image(),image0);
  await drag('[data-gear="0"]','#wearModel');
  assert.equal(await ev('heroKit(state).wear[0]'),0);
  const pose=await image(),pivot=await center('#wearModel');
  await drag('#wearModel',[pivot[0]+60,pivot[1]]);await p.waitForFunction('v=>$("wearModel").toDataURL()!==v',pose);
  await ev('heroKit(state).wear=[0,3,4,5,6,7,8,9];save();screen();heroPanel()');
  await shot('worn');
  for(const [width,height] of [[320,568],[360,740],[480,270],[568,320],[844,390],[390,844]]){
   await p.setViewportSize({width,height});
   await ev('document.fonts.ready');
   assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth'));
   for(const selector of ['#wearModel','.gearRack [data-gear]','[data-do="hr:slot:4"]','[data-do="hr:slot:6"]',shield]){
    const [x,y]=await center(selector);assert(x>0&&x<width&&y>0&&y<height,width+' '+selector+' clipped');
    assert(await p.evaluate(([x,y,s])=>!!document.elementFromPoint(x,y)?.closest(s),[x,y,selector]),width+' '+selector+' covered');
   }
   await shot('phone'+width);
   if(width===480){
    await p.locator('[aria-label="Next gear"]').tap();
    const a=await center('[data-gear="1"]'),b=await center('#wearModel');
    assert(await p.evaluate(a=>!!document.elementFromPoint(...a)?.closest('[data-gear="1"]'),a),'Page to the next gear');
    await gesture('touchStart',[a]);await gesture('touchMove',[[b[0],a[1]]]);await gesture('touchEnd',[]);
    assert.equal(await ev('heroKit(state).wear[0]'),1,'Horizontal drag left the tray and reached the hero');
    await ev('modal.querySelector(".gearRack").scrollLeft=0');
    await drag('[data-gear="0"]','#wearModel');
    assert.equal(await ev('heroKit(state).wear[0]'),0,'Landscape re-equip');
   }
  }
  await tap('hr:kit:1');assert.equal(await face(),oldFace);
  await tap('hr:kit:0');
  await p.locator('[data-gear="1"]').tap();
  assert.equal(await p.locator('#gearTry').count(),1,'Try on from the rack');
  assert.equal(await ev('heroKit(state).wear[0]'),0,'Preview changed saved gear');
  await shot('compare');
  await tap('hr:back');
  await ev('const rack4=modal.querySelector(".gearRack");rack4.scrollLeft=rack4.scrollWidth');
  await drag('[data-gear="-2"]','#wearModel');
  assert.equal(await ev('heroKit(state).wear[0]'),-1,'Return to base sword');
  await ev('modal.querySelector(".gearRack").scrollLeft=0');
  await drag('[data-gear="0"]','#wearModel');
  await p.reload();
  assert.deepEqual(await ev('heroKit(state).wear'),[0,3,4,5,6,7,8,9]);
  assert.deepEqual(errors,[]);
  console.log('PASS',coverage,'distinct effects, portraits, 3D models, save, drag equip, wrong slot, cancel, spin, kits, 15 live combat properties, reload and 6 phone layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
