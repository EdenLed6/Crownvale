'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  const report=await p.evaluate(()=>{
   const result=[];
   for(const w of [4,0,1,2,3,5]){
    state=fresh();state.sound=false;state.chapter=10;depart(state,0);
    const item=heroCatalog.find(q=>q.slot===0&&q.weapon===w);
    state.hero.bag.push({id:item.id,gem:-1,enchant:-1});heroKit(state).wear[0]=item.id;
    const j=state.journey,n=monster(0,0,0,false);
    j.x=0;j.z=3.9;j.nodes=j.rooms.entry.nodes=[n];n.z=j.z-heroReach(state)-.05;
    refresh();fieldHUD();
    const control=hud.querySelector('.strike'),mode=control.dataset.mode;
    const old=n.hp;
    control.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:6,pointerType:'touch',isPrimary:true}));
    const engaged=goal?.target===n;
    for(let i=0;i<12;i++)tick(.04);
    control.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:6,pointerType:'touch',isPrimary:true}));
    const hp=n.hp;control.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}));
    result.push({w,mode,engaged,hit:old>hp,stopped:!buttonHeld&&attackId===null&&n.hp===hp});
    cancelControls();
   }
   return result;
  });
  console.log(JSON.stringify(report));assert.deepEqual(errors,[]);
  assert(report.every(r=>r.mode==='engage'&&r.engaged&&r.hit&&r.stopped),'out of reach must approach and strike while pressed');
  console.log('PASS all six melee and ranged kit boundaries, hold and single release');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

