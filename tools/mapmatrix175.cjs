'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:'Android'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await p.evaluate(()=>document.fonts.ready);
  let count=0;
  for(const [width,height] of [[320,480],[360,780],[568,320],[393,852]]){
   await p.setViewportSize({width,height});
   const results=await p.evaluate(()=>{
    state=fresh();state.chapter=10;state.sound=false;
    const before=JSON.stringify(state),routes=new Map(),issues=[];
    for(let region=0;region<12;region++)for(let lane=0;lane<3;lane++)for(let step=0;step<7;step++){
     const g=questGuide(state,'job'+region+'-'+lane+'-'+step);
     if(!routes.has(g.areas[0]))routes.set(g.areas[0],g.key);
    }
    for(const key of ['case0','case1','case2','moon','pale'])routes.set(key,key);
    for(const [area,quest] of routes){
     state.trackedQuest=quest;
     worldAtlas(opening175(state));
     const lead=modal.querySelector('.lead175'),pin=lead?.parentElement;
     if(!lead||getComputedStyle(lead).visibility!=='visible'){issues.push(area+' hidden');continue}
     const field=modal.querySelector('.cvTerrain').getBoundingClientRect(),r=lead.getBoundingClientRect();
     if(r.left<field.left||r.top<field.top||r.right>field.right||r.bottom>field.bottom)issues.push(area+' clipped');
     const target=pin.getBoundingClientRect();
     if(!pin.contains(document.elementFromPoint(target.left+target.width/2,target.top+target.height/2)))issues.push(area+' blocked');
     const taken=Array.from(modal.querySelectorAll('.cvPin .cvRibbon')).some(b=>{
      const l=b.getBoundingClientRect();
      return r.left<l.right&&r.right>l.left&&r.top<l.bottom&&r.bottom>l.top;
     });
     if(taken)issues.push(area+' overlap');
    }
    state.trackedQuest=JSON.parse(before).trackedQuest;
    if(JSON.stringify(state)!==before)issues.push('changed kingdom');
    return [routes.size,issues];
   });
   console.log(width,results[0],results[1]);count+=results[0];errors.push(...results[1]);
  }
  assert.deepEqual(errors,[]);console.log('PASS',count,'real route fixtures across four viewports with no clipped or covered primary captions');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
