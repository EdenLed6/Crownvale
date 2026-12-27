'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),serve=require('../tools/serve.cjs');
(async()=>{
 const host=serve().listen(0,'127.0.0.1'),b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780},serviceWorkers:'block'});
  const requests=[],errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()));
  await p.addInitScript(()=>{
   const start=AudioBufferSourceNode.prototype.start;window.notes=[];
   AudioBufferSourceNode.prototype.start=function(...args){notes.push(this);return start.apply(this,args)};
  });
  await p.goto('http://127.0.0.1:'+host.address().port+'/');
  await p.locator('[data-do=settings]').tap();await p.evaluate(()=>soundtrack.status.loading);
  const data=await p.evaluate(async()=>{
   const st=soundtrack,b=st.status.buffers,seq=[st.status.score];
   const end=async name=>{
    const src=notes.findLast(x=>x.buffer===b[name]);
    if(!src)throw Error('No track '+name);
    await new Promise(resolve=>{src.addEventListener('ended',resolve,{once:true});src.stop()});seq.push(st.status.score);
   };
   await end('ferry');if(st.status.score)await end(st.status.score);
   const town=state.town;state.town=town.concat(town);st.sceneMix();st.sceneMix();
   const loops=notes.filter(x=>x.buffer===b.timber&&x.loop).length;
   const j=state.journey;state.journey={road:{}};st.sceneMix();seq.push(st.status.score);
   state.journey=j;st.sceneMix();seq.push(st.status.score);
   st.result('triumph');await end('triumph');
   state.mix={Music:0,Ambience:57,Effects:43};st.sceneMix();
   const muted=st.status.buses.Music.gain.value===0&&st.status.buses.Ambience.gain.value>0;
   state.mix.Music=65;st.sceneMix();seq.push(st.status.score);
   state.town=town;
   const trim=b.timber.getChannelData(0);let peak=0,power=0;
   for(const x of trim){peak=Math.max(peak,Math.abs(x));power+=x*x}
   return {seq,muted,loops,peak,rms:Math.sqrt(power/trim.length),seconds:b.timber.duration};
  });
  console.log(JSON.stringify(data));
  assert.deepEqual(data.seq,['ferry','festival','ferry','glade','ferry','ferry','ferry']);
  assert(!requests.some(x=>x.endsWith('/timber.mp3')),'Old market recording requested');
  assert(data.muted&&data.loops===1&&data.peak<.8&&data.rms>.002&&data.seconds>25);
  assert.deepEqual(errors,[]);console.log('PASS instrumental rotation, return, victory, city work layer, independent sliders');
 }finally{await b.close();host.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
