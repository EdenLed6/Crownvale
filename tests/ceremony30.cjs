'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:740},reducedMotion:'reduce',isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const figures=await page.evaluate(()=>{
   const values=[];
   for(let i=0;i<24;i++){
    const fell=!!(i%2);
    state=fresh();state.chapter=3;state.sound=false;depart(state,0,i%4===0);
    const j=state.journey;j.cleared=!fell;loot(state,cost(300,30,15,3),30);
    if(fell)j.hp=0;
    homecoming(fell);
    if(!endingScene.finished||endingScene.fallen!==fell)throw Error('Motion preference');
    if(!gameBack()||!modal.hidden||endingScene)throw Error('Back left a scene');
    if(renderer.getContext().getError()!==0)throw Error('GL error on return');
    values.push(renderer.info.memory.geometries);
   }
   return values;
  });
  console.log('Geometries',figures);assert.equal(Math.max(...figures.slice(-16)),Math.min(...figures.slice(-16)));
  for(const [n,bell] of [[1,false],[10,false],[1,true],[12,true]]){
   const evidence=await page.evaluate(([n,bell])=>{
    state=fresh();state.chapter=bell?10:n;questPanel();chapterCelebration(n,bell);
    const seal=modal.querySelector('.chapterSeal');
    return {color:getComputedStyle(seal.querySelector('small')).color,banner:seal.innerText,crowned:seal.classList.contains('crowned'),overflow:seal.scrollWidth-seal.clientWidth};
   },[n,bell]);
   console.log(evidence);assert.equal(evidence.color,'rgb(255, 240, 203)');assert(evidence.banner.length>8&&evidence.overflow<=1);assert.equal(evidence.crowned,n>=10);
   if(n===10)await page.screenshot({path:'qa/ceremony30.png'});
   await page.evaluate(()=>gameBack());
  }
  assert.deepEqual(errors,[]);console.log('PASS 24 outcomes and Back, reduced motion, GPU geometry release, early/final chapter and bell ceremonies');
 }finally{await browser.close()}
})();
