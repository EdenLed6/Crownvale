'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const host=require('../tools/serve.cjs')().listen(0,'127.0.0.1');
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780},serviceWorkers:'block'}),errors=[];
  p.setDefaultTimeout(9500);p.on('pageerror',e=>errors.push(e.stack));
  await p.goto('http://127.0.0.1:'+host.address().port+'/');
  const ev=x=>p.evaluate(x);
  assert.equal(await ev('typeof strikeArms179'),'function','manual charge missing from game');
  assert.equal(await ev('typeof soundtrack.foil179'),'function','physical feedback missing');
  const stats=await p.evaluate(()=>{
   const ok=(test,label)=>{if(!test)throw Error(label)};
   state=fresh();state.chapter=10;state.sound=false;startExpanse(state,0,1);
   const s=state,j=s.journey;
   const bodies=new Set(),weak=new Set(),ground=new Set();
   for(let region=0;region<20;region++){
    ground.add(floorArms179({expanse:region}));
    for(let variant=0;variant<50;variant++){
     const n=bestiaryFoe(region,variant,1,0,0);
     bodies.add(bestiaryProfile(n.beast)[1]);
     const w=weakArms179(n);
     ok(heroWeapons[w],'no weakness for '+bestiaryProfile(n.beast)[1]);weak.add(w);
     ok(strikeArms179(s,n,100,w)===112,'wrong weapon advantage');
     ok(strikeArms179(s,n,100,(w+1)%6)===100,'wrong weapon tax');
    }
    for(let boss=0;boss<2;boss++){
     const n=bestiaryFoe(region,0,5,0,0,boss),w=weakArms179(n);
     ok(heroWeapons[w],'no boss weakness');
     n.beast.phase=2;n.open=1;ok(strikeArms179(s,n,100,w)===112,'phase 2');
     n.beast.phase=3;ok(strikeArms179(s,n,100,w)===132,'phase 3');
     n.open=0;ok(strikeArms179(s,n,100,w)===112,'no opening');
    }
   }
   ok(weak.size===6&&ground.size===4,'variety');
   const dungeon=fresh();depart(dungeon,0);
   ok(siteOf(dungeon.journey)==='glade'&&floorArms179(dungeon.journey)===0,'outdoor room uses stone');
   const n=bestiaryFoe(0,0,1,0,0,0);n.beast.phase=2;
   j.stamina=5;parryArms179(s,n);
   ok(j.stamina===15&&n.open===2,'grove and phase 2 parry');
   j.expanse=7;parryArms179(s,n);ok(j.ward===1,'stone parry');
   j.expanse=6;parryArms179(s,n);ok(n.slow===2,'shore parry');
   const captain=bestiaryFoe(6,0,4,1,0,0);parryArms179({...s,journey:{...j,formation7:{volley:1}}},captain);
   ok(captain.open===3&&!captain.slow,'shore captain exposure keeps the next formation possible');
   j.expanse=4;parryArms179(s,n);ok(j.haste===.7,'dust parry');
   j.haste=0;autoGather={j};parryArms179(s,n);ok(!j.haste,'auto parry exploit');autoGather=null;
   for(let family=0;family<15;family++){
    const wear=heroKit(s).wear;
    wear.splice(0,3,family*10,family*10+3,family*10+4);
    ok(matchArms179(s)===3&&artArms179(s).includes('4 stamina'),'3 piece');
    wear[2]=(family*10+14)%150;
    ok(matchArms179(s)===2&&artArms179(s).includes('8 stamina'),'mixed family');
   }
   state=fresh();state.chapter=10;startExpanse(state,0,3);
   const run=state.journey,foe=run.nodes.find(x=>x.beast&&x.beast.boss<0);
   state.hero.bag=[0,3,4].map(id=>({id,gem:-1,enchant:-1}));
   heroKit(state).wear.splice(0,3,0,3,4);
   run.x=foe.x+.44;run.z=foe.z;run.stamina=54;foe.rest=5;
   ok(checkSave(state),'legitimate encounter save');
   recenter(run.x,run.z);refresh();
   return {bodies:bodies.size,weak:weak.size,ground:ground.size};
  });
  const finger=await p.context().newCDPSession(p);
  const button=p.locator('.strike');
  await button.waitFor();
  await p.waitForFunction(()=>document.querySelector('.strike').dataset.edge179==='Hold +45%');
  const rect=await button.boundingBox(),x=rect.x+rect.width/2,y=rect.y+rect.height/2;
  await finger.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  await p.waitForFunction(()=>buttonHeld&&pressed10?.n&&pressed10.n.hp<pressed10.n.max);
  if(process.env.SHOTS179){
   await p.waitForFunction(()=>document.querySelector('.strike').dataset.draw179>=5);
   await p.screenshot({path:require('node:path').join(process.env.SHOTS179,'arms179.png')});
  }
  await p.evaluate(()=>{
   const ok=(test,label)=>{if(!test)throw Error(label)};
   const s=state,j=s.journey,n=pressed10.n;
   const replay=()=>{for(let i=0;i<20;i++)tickArms179(s,.04,0)};
   ok(badgeArms179(n).includes('+12%')&&readFoe179(s,n).includes('Grove parry'),'weakness and floor hints');
   const ordinary=strikeArms179(s,n,100,0);
   n.armored=true;cueArms179(s,n,document.querySelector('.strike'));
   ok(document.querySelector('.strike').dataset.edge179==='Parry','misleading armored cue');
   delete n.armored;
   replay();cueArms179(s,n,document.querySelector('.strike'));
   ok(document.querySelector('.strike').dataset.draw179==='24','full ring');
   j.stamina=18;ok(strikeArms179(s,n,100,0)===ordinary&&j.stamina===18,'brace reserve');
   j.stamina=19;ok(strikeArms179(s,n,100,0)===ordinary+45&&j.stamina===15,'charge cost');
   const arm=new T.Group();arm.weaponArm13=new T.Group();
   for(let w=0;w<6;w++){
    arm.weaponArm13.rotation.set(0,0,0);
    poseArms179(arm,j,w,.25);
    ok(Math.abs(arm.weaponArm13.rotation.x)>.05,'swing '+w);
   }
   j.stamina=50;ok(strikeArms179(s,n,100,0)===ordinary,'no double dip');
   replay();tickArms179(s,.04,1);ok(strikeArms179(s,n,100,0)===ordinary,'hit interrupts');
   replay();autoGather={j};
   ok(strikeArms179(s,n,100,0)===ordinary&&j.stamina===50,'auto charged');
   const hp=j.hp;
   bestiaryWind(j,n,'B');bestiaryImpact(s,n,false,false);
   ok(j.hp>0&&j.hp<hp,'auto takes damage');
   tickArms179(s,.04,0);autoGather=null;
   ok(strikeArms179(s,n,100,0)===ordinary,'stale charge');
   replay();
   ok(checkSave(s)&&!holds179.has(structuredClone(j)),'save leaks hold');
   n.wind=0;n.rest=5;j.cool=0;j.stamina=42;
   const before=n.hp;
   tick(.02);
   ok(swings179.has(j)&&j.stamina<39&&n.hp<before,'held control did not fire charged strike');
  });
  await finger.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
  assert(await ev('!buttonHeld&&!pressed10'));
  // Independent page so the charged hit above cannot trigger the duplicate limiter.
  const listener=await browser.newPage({serviceWorkers:'block'});
  listener.on('pageerror',e=>errors.push(e.stack));
  await listener.goto(p.url());
  const audio=await listener.evaluate(async()=>{
   state.sound=true;
   await soundtrack.unlock();
   const clips=[];
   const original=AudioBufferSourceNode.prototype.start;
   AudioBufferSourceNode.prototype.start=function(...args){clips.push(this.buffer);return original.call(this,...args)};
   const keys=[0,1,2,3,'block','charged'];
   const ok=keys.every(k=>soundtrack.foil179(k));
   AudioBufferSourceNode.prototype.start=original;
   if(!ok||clips.length!==6||clips.some(b=>!b.getChannelData(0).some(v=>Math.abs(v)>.005)))throw Error('silent texture '+clips.length);
   if(soundtrack.foil179('block'))throw Error('duplicate block');
   state.mix={Effects:0};soundtrack.sceneMix();
   if(soundtrack.foil179('charged')||soundtrack.status.buses.Effects.gain.value)throw Error('effects muted');
   return clips.map(b=>b.length);
  });
  assert.deepEqual(errors,[]);
  console.log('Arms 17.9 passed',stats,'samples',audio);
 }finally{await browser.close();host.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
