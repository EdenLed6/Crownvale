'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:'Android'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await p.evaluate(()=>document.fonts.ready);
  let checked=0;
  for(const [width,height] of [[320,480],[360,780],[393,852],[412,915],[568,320],[640,360],[780,360],[844,390],[768,1024],[1024,768]]){
   await p.setViewportSize({width,height});
   const checks=await p.evaluate(()=>{
    const issues=[],keys=['case0','case1','case2','moon'];
    state=fresh();state.chapter=2;state.sound=false;
    for(const key of ['main',...keys]){
     state.trackedQuest=key;worldAtlas();
     const view=modal.querySelector('.cvTerrain').getBoundingClientRect();
     for(const pin of modal.querySelectorAll('[data-place179]')){
      if(key!=='main'&&pin.dataset.place179!==key)continue;
      const r=pin.getBoundingClientRect();
      if(!pin.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))issues.push(key+' '+pin.dataset.place179+' center');
      if(Math.min(r.width,r.height)<44||r.left<view.left||r.right>view.right||r.top<view.top||r.bottom>view.bottom)issues.push(key+' '+pin.dataset.place179+' edge');
      if(key!=='main'&&getComputedStyle(pin.querySelector('.lead175')).visibility!=='visible')issues.push(key+' label');
     }
     if(modal.querySelectorAll('[data-place179]').length!==4)issues.push(key+' count');
    }
    return issues;
   });
   if(checks.length)errors.push([width,checks]);checked+=8;
  }
  console.log(JSON.stringify(errors));
  assert.deepEqual(errors,[]);console.log('PASS',checked,'landmark touch positions in ten layouts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
