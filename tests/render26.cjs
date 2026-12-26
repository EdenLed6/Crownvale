'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.5/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  const measures=await p.evaluate(()=>{
   action('build');focus={x:10,z:9};updateCam();
   const valid=!plot(state,10,9);
   const push=Array.prototype.push;let large=0;
   try{
    Array.prototype.push=function(...items){
     if(this.length>2000&&items[0]?.length===2)large++;
     return push.apply(this,items);
    };
    action('plan:mill');
   }finally{Array.prototype.push=push}
   const center=placement?.x===10&&placement?.z===9;
   action('cancel');action('doneBuild');
   state=fresh();startWild(state,'wood');refresh();positionPins();
   const watch=new MutationObserver(()=>{});
   watch.observe(pins,{attributes:true,subtree:true});
   for(let i=0;i<10;i++)positionPins();
   const writes=watch.takeRecords().length;watch.disconnect();
   const n=pinList.find(r=>r.el.hidden);
   return {valid,center,large,writes,hidden:!!n};
  });
  console.log(measures);
  check(measures.valid&&measures.center,'New building leaves a clear centered plot');
  check(!measures.large,'Allocated thousands of unused plot candidates');
  check(measures.hidden&&!measures.writes,'Unchanged forest markers still mutate the DOM');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
