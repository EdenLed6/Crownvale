'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.4/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  const client=await p.context().newCDPSession(p);
  const send=(type,...touchPoints)=>client.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  async function pinch(){
   const a={x:125,y:355,id:1},b={x:238,y:355,id:2};
   await send('Start',a);await send('Start',a,b);
   await send('Move',{...a,x:85},{...b,x:285});await send('End');
  }
  await pinch();check(await ev('zoom>1.2&&modal.hidden&&!pointers.size'),'City pinch leaked a tap');
  await tap('travel');await pinch();
  check(await ev('atlas23.scale>1.2&&!atlas23.drag.size&&!atlas23.selection'),'Atlas pinch leaked a tap');
  await tap('atlasCenter');await tap('brief:0');await tap('dismissWorld');await tap('close');
  for(const [width,height] of [[360,780],[640,360]]){
   await p.setViewportSize({width,height});
   const stats=await p.evaluate(()=>{
    const issues=[],controls=new Set();let routes=0,forks=0,buttons=0;
    function scan(key,root){
     for(const el of root.querySelectorAll('button')){
      const r=el.getBoundingClientRect();
      if(!r.height||!r.width)continue;
      buttons++;controls.add(el.dataset.do);
      const t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
      if(!el.contains(t))issues.push([key,el.dataset.do,t?.closest('button')?.dataset.do]);
     }
    }
    for(const key of Object.keys(trailTable)){
     state=fresh();state.chapter=10;state.town[0].l=12;
     const [type,id]=key.split(':'),n=Number(id);
     if(type==='saga'){
      for(let r=0;r<n;r++)Object.assign(state.saga.books[r],{story:8,choice:1});
      if(sagaLaunch(state,n,'story',0))startRoad();
     }else if(type==='land'){
      if(startExpanse(state,n,1+n%5))startRoad();
     }else action(key);
     const j=state.journey;
     if(!j?.road||trailKey(j)!==key){issues.push(key+' launch');continue}
     scan(key,hud);
     for(let pass=0;j.road&&pass<7;pass++){
      if(!checkSave(state))issues.push(key+' checkpoint');
      if(j.road.stage){scan(key,hud);forks++}
      action('walkRoad');tickRoad(60);
     }
     if(j.road||!state.routes?.includes(key)){issues.push(key+' arrival');continue}
     if(!checkSave(state))issues.push(key+' save');
     scan(key,hud);routes++;
     action('status');gameBack();
     if(!modal.hidden)issues.push(key+' map back');
     action('leave');action('confirmLeave');action('close');
     if(state.journey)issues.push(key+' exit');
    }
    return {routes,buttons,forks,controls:controls.size,issues};
   });
   console.log(width,JSON.stringify(stats));check(stats.routes===48&&stats.issues.length===0,'Route screen failure '+width);
  }
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
