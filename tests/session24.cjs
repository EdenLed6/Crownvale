'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.3/web/index.html':'web/index.html')).href);
  await tap('travel');await tap('brief:0');await tap('dismissWorld');await tap('quests175');await tap('sagas');await ev('gameBack()');
  if(!await ev('!!modal.querySelector(".cvChart")'))errors.push('Hardware Back resurrects dismissed destination');
  await ev("closePanel();state.chapter=10;action('wild:ash');action('walkRoad');tickRoad(10)");
  const journey=await p.evaluate(()=>{
   const s=structuredClone(state);
   s.journey.road.progress=.97;
   const invalid=checkSave(s);
   action('walkRoad');crownPause();
   const secondOffer=!!document.querySelector('[data-do=cutRoad]');
   return {invalid,secondOffer};
  });
  if(journey.invalid)errors.push('Impossible stage accepted');
  if(journey.secondOffer)errors.push('Detour decision lost on interruption');
  await ev("action('roadPause'); action('turnHome');action('travel');action('expeditions');action('country:0');action('risk:5');action('venture');action('roadPause')");
  if(!await ev('modal.innerText.includes("Risk 5/5")'))errors.push('Travel pause shows default danger instead of selected difficulty');
  await ev("action('turnHome');action('build');action('plan:mill');action('rotatePlan')");
  const prior=await ev('JSON.stringify(placement)');assert.notEqual(prior,'null');
  await ev("canvas.dispatchEvent(new Event('webglcontextrestored'))");
  if(!await ev('preview&&preview.children.length&&JSON.stringify(placement)===\''+prior+'\''))errors.push('Lost construction preview on graphics restore');
  await p.reload();
  await ev("closePanel(); state.journey=null; startExpanse(state,1,1);refresh()");
  await ev("pointers.set(52,{x:0,z:0});keys.add('w');stickId=52;attackId=1;crownPause();crownResume()");
  if(!await ev('!pointers.size&&!keys.size&&!stickId&&!attackId'))errors.push('Interrupted gestures remain active');
  await ev('closePanel()');
  for(const [width,height] of [[320,568],[390,844],[568,320],[667,375],[844,390],[720,320],[480,270]]){
   await p.setViewportSize({width,height});
   const result=await p.evaluate(()=>{
    const issues=[];
    for(const count of [2,4]){
     heroKit(state).bar=count===2?[0,1,-1,-1]:[0,1,2,3];screen();
     const buttons=[...hud.querySelectorAll('button,.stick')];
     for(const [i,el] of buttons.entries()){
      const a=el.getBoundingClientRect();
      if(!a.height||!a.width||a.left<0||a.right>innerWidth||a.top<0||a.bottom>innerHeight)issues.push(el.className+' clipped');
      for(const other of buttons.slice(i+1)){
       const d=other.getBoundingClientRect();
       if(Math.min(a.right,d.right)-Math.max(a.left,d.left)>1&&Math.min(a.bottom,d.bottom)-Math.max(a.top,d.top)>1)issues.push(el.className+' covers '+other.className);
      }
     }
    }
    return [...new Set(issues)];
   });
   if(result.length)errors.push(width+'x'+height+' '+result.join(', '));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS history, interrupted input, detours, route saves, danger, construction restoration and 14 field layouts');
 }finally{await b.close()}
})();
