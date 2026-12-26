'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),serve=require('../tools/serve.cjs');
(async()=>{
 const host=serve().listen(0,'127.0.0.1'),b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await b.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+host.address().port+'/');
  await page.locator('[data-do=settings]').tap();
  await page.evaluate(()=>soundtrack.status.loading);
  const scenes=await page.evaluate(()=>{
   const played=[],st=soundtrack;
   function probe(j){
    state.journey=j;st.sceneMix();played.push(st.status.score);
   }
   probe(null);probe({wild:'wood'});probe({wild:'coast'});probe({rooms:{}});
   const j={x:0,z:0,rooms:{},nodes:[{t:'wolf',x:6,z:0,hp:3,legend:true}]};
   probe(j);j.tracked=true;probe(j);j.nodes[0].x=3;probe(j);j.nodes[0].legend=false;probe(j);
   j.cleared=true;probe(j);
   return played;
  });
  assert.deepEqual(scenes,['ferry','glade','tide','crypt','crypt','peril','warden','skirmish','']);
  await page.evaluate(()=>{state.journey=null;soundtrack.sceneMix()});
  for(const key of ['triumph','coronation','lament']){
   await page.evaluate(k=>{
    const s=soundtrack.status;
    window.measure=s.context.createAnalyser();s.buses.Music.connect(measure);
    soundtrack.result(k);
   },key);
   await page.waitForFunction(()=>{const a=new Float32Array(measure.fftSize);measure.getFloatTimeDomainData(a);return Math.max(...a)>.003});
   assert.equal(await page.evaluate(()=>soundtrack.status.score),key);
   await page.evaluate(()=>{measure.disconnect();crownPause()});
   await page.waitForFunction('soundtrack.status.context.state==="suspended"');
   await page.evaluate(()=>crownResume());await page.waitForFunction('soundtrack.status.context.state==="running"');
  }
  const seams=await page.evaluate(()=>['glade','crypt','tide','peril','skirmish','warden'].map(k=>{
   const buf=soundtrack.status.buffers[k],a=buf.getChannelData(0);
   return [k,Math.abs(a[0]-a.at(-1))];
  }));
  console.log(seams);assert(seams.every(([,gap])=>gap<.012));
  assert.deepEqual(errors,[]);console.log('PASS music scenes, hidden enemies, three result cues, pause, loop seams');
 }finally{await b.close();host.close()}
})();
