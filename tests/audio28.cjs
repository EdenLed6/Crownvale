'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),serve=require('../tools/serve.cjs');
(async()=>{
 const host=serve().listen(0,'127.0.0.1');
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const errors=[],failures=[];
 function check(condition,label){if(!condition)failures.push(label)}
 try{
  const page=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780},serviceWorkers:'block'});
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(8000);
  const ev=code=>page.evaluate(code);
  const tap=a=>page.locator('[data-do="'+a+'"]:visible').last().tap();
  if(process.argv.includes('--before'))await page.route('**/audio.js',r=>r.fulfill({path:'backup-v2.7/web/audio.js',contentType:'text/javascript'}));
  await page.addInitScript(()=>{
   const start=AudioBufferSourceNode.prototype.start;
   const connect=AudioBufferSourceNode.prototype.connect,ramp=AudioParam.prototype.linearRampToValueAtTime;
   const gains=new WeakMap(),volumes=new WeakMap();
   window.started=[];window.levels28=new WeakMap();
   AudioBufferSourceNode.prototype.connect=function(node,...args){gains.set(this,node.gain);return connect.call(this,node,...args)};
   AudioParam.prototype.linearRampToValueAtTime=function(v,t){if(v>0)volumes.set(this,v);return ramp.call(this,v,t)};
   AudioBufferSourceNode.prototype.start=function(...args){
    started.push(this);
    const gain=volumes.get(gains.get(this)),rate=this.buffer.sampleRate;
    const first=Math.round((args[1]||0)*rate);
    const length=this.loop?Math.round((this.loopEnd||this.buffer.duration)*rate)-first:Math.round((args[2]||this.buffer.duration)*rate);
    const samples=this.buffer.getChannelData(0).subarray(first,first+length);
    let power=0,peak=0;
    for(const x of samples){power+=x*x;peak=Math.max(peak,Math.abs(x))}
    levels28.set(this,{rms:Math.sqrt(power/samples.length)*gain,peak:peak*gain});
    return start.apply(this,args);
   };
  });
  const url='http://127.0.0.1:'+host.address().port+'/';
  for(const missing of ['ferry','valley']){
   await page.route('**/'+missing+'.mp3',r=>r.fulfill({status:503,body:'unavailable'}),{times:1});
   await page.goto(url);await tap('settings');await ev('soundtrack.status.loading');
   assert.equal(await ev('!!soundtrack.status.buffers.'+missing),false);
   const expected=missing==='ferry'?'Ambience':'Music';
   const active=await ev(()=>({bed:started.filter(x=>x.loop).length,music:started.filter(x=>x.buffer===soundtrack.status.buffers.ferry).length}));
   console.log('Fault injection',missing,active);
   check((expected==='Ambience'?active.bed:active.music)===1,expected+' silenced by missing '+missing);
   await tap('audio');await tap('audio');await ev('soundtrack.status.loading');
   assert(await ev('!!soundtrack.status.buffers.'+missing));
   assert.equal(await ev('started.filter(x=>x.loop).length'),1,'duplicate ambience');
   assert.equal(await ev('started.filter(x=>x.buffer===soundtrack.status.buffers.ferry).length'),1,'duplicate music');
  }
  await page.waitForFunction('soundtrack.status.context.state==="running"');
  const probe=await ev(async()=>{
   const {context}=soundtrack.status;
   const scenes=[],seams={},original=state.journey,levels={};
   const level=(name,source,bus)=>{
    const {rms,peak}=levels28.get(source);
    levels[name]={dB:+(20*Math.log10(rms*soundtrack.status.buses[bus].gain.value)).toFixed(2),peak};
   };
   level('music',started.find(x=>x.buffer===soundtrack.status.buffers.ferry),'Music');
   for(const cue of ['strike','step','roll','cache','hurt','victory']){
    const count=started.length;
    soundCue(cue);
    if(started.length!==count+1)throw Error('No source for '+cue);
    level(cue,started.at(-1),'Effects');
   }
   for(const [tag,j] of [['town',null],['dungeon',{rooms:{}}],['wood',{wild:'wood'}],['coast',{wild:'coast'}],['isles',{wild:'isles'}],
    ...regions23.map(({name},expanse)=>[name,{wild:'expanse',expanse}])]){
    state.journey=j;soundtrack.sceneMix();
    const name=soundtrack.status.scene;
    scenes.push([tag,name]);
    if(seams[name])continue;
    const layer=started.filter(x=>x.loop&&!Object.values(soundtrack.status.buffers).includes(x.buffer)).at(-1),b=layer.buffer;
    level(name,layer,'Ambience');
    const first=Math.round(layer.loopStart*b.sampleRate),end=Math.round((layer.loopEnd||b.duration)*b.sampleRate);
    const samples=[];
    for(let c=0;c<b.numberOfChannels;c++){
     const data=b.getChannelData(c);
     let power=0,peak=0;
     for(let i=first;i<end;i++){power+=data[i]*data[i];peak=Math.max(peak,Math.abs(data[i]))}
     samples.push({peak,rms:Math.sqrt(power/(end-first)),seam:Math.abs(data[first]-data[end-1])});
    }
    seams[name]={seconds:(end-first)/b.sampleRate,samples};
   }
   state.journey=original;soundtrack.sceneMix();
   const suspend=context.suspend.bind(context),resume=context.resume.bind(context);
   const interruptions=[];
   for(const deferred of [false,true]){
    const pending=[],resumed=[];
    context.suspend=()=>{const result=deferred?Promise.resolve().then(suspend):suspend();pending.push(result);return result};
    context.resume=()=>{const result=resume();resumed.push(result);return result};
    crownPause();crownResume();await Promise.all(pending);
    const afterSuspend=context.state;
    await Promise.all(resumed);context.suspend=suspend;context.resume=resume;
    interruptions.push({deferred,afterSuspend,resumeRequests:resumed.length,running:context.state});
    await soundtrack.unlock();
   }
   return {scenes,seams,interruptions,levels};
  });
  console.log('Audio profile',JSON.stringify(probe));
  const levels=probe.levels;
  for(const [name,{dB,peak}] of Object.entries(levels))check(Number.isFinite(dB)&&peak<.5,name+' exceeds source peak allowance');
  for(const name of ['step','roll','cache']){
   const gap=levels.strike.dB-levels[name].dB;
   check(gap>=2&&gap<=12,name+' differs from strike by '+gap.toFixed(1)+' dB');
  }
  for(const name of Object.keys(probe.seams)){
   const gap=levels.strike.dB-levels[name].dB;
   check(gap>=10&&gap<=18,name+' ambience differs from strike by '+gap.toFixed(1)+' dB');
  }
  for(const {deferred,resumeRequests,running} of probe.interruptions){
   check(resumeRequests===1,'One pause/resume must request exactly one resume, deferred = '+deferred);
   check(running==='running','Pause and resume in one turn left audio suspended, deferred = '+deferred);
  }
  for(const [region,scene] of probe.scenes){
   const expected=region==='town'?'town':['dungeon','Deepmark','Prism Deep','Quiet Halls'].includes(region)?'cave':['coast','isles','Gullscar'].includes(region)?'surf':'woods';
   check(scene===expected,region+' played '+scene+' instead of '+expected);
  }
  for(const [scene,{samples,seconds}] of Object.entries(probe.seams)){
   check(seconds>=8,scene+' loop too short');
   for(const {rms,peak,seam} of samples){
    check(rms>.0001&&peak<=1,scene+' source out of range');
    check(seam<.00001,scene+' loop splice discontinuity '+seam);
   }
  }
  for(let cycle=0;cycle<8;cycle++){
   await ev('crownPause()');await page.waitForFunction('soundtrack.status.context.state==="suspended"');
   await ev('crownResume()');await page.waitForFunction('soundtrack.status.context.state==="running"');
  }
  await tap('audio');await page.waitForFunction('soundtrack.status.context.state==="suspended"');
  await ev('crownPause();crownResume()');
  assert(await ev('!state.sound&&soundtrack.status.context.state==="suspended"'));
  await tap('audio');await page.waitForFunction('soundtrack.status.context.state==="running"');
  if(process.argv.includes('--meter')){
   // A fresh page starts town music outside the normal replay cooldown.
   await page.reload();await tap('settings');await ev('soundtrack.status.loading');
   await page.waitForFunction('soundtrack.status.context.state==="running"');
   const readings=await ev(async()=>{
    const {context,master,buses}=soundtrack.status;
    function meter(bus){
     const a=context.createAnalyser();a.fftSize=1024;bus.connect(a);
     const samples=new Float32Array(a.fftSize);
     return ()=>{
      a.getFloatTimeDomainData(samples);
      let peak=0;
      for(const x of samples)peak=Math.max(peak,Math.abs(x));
      return peak;
     };
    }
    const output=meter(master),ambient=meter(buses.Ambience),music=meter(buses.Music),effects=meter(buses.Effects),rows=[];
    for(const journey of [null,{wild:'wood'},{wild:'isles'},{rooms:{}}]){
     state.journey=journey;
     state.mix={Music:100,Effects:100,Ambience:100};
     soundtrack.sceneMix();
     const start=context.currentTime,wall=performance.now(),loop=started.filter(x=>x.loop&&!Object.values(soundtrack.status.buffers).includes(x.buffer)).at(-1);
     const row={scene:soundtrack.status.scene,peak:0,dropout:0,readings:0,cues:0,music:0,effects:0};
     const cues=['step','roll','strike','hurt','cache','victory','gear','tap'];
     let lastSignal=start;
     while(context.currentTime-start<loop.buffer.duration*3+.75){
      await new Promise(requestAnimationFrame);
      const t=context.currentTime;
      if(context.state!=='running'||performance.now()-wall>60000)throw Error('Interrupted or stalled audio clock');
      if(t-start>row.cues*.38)soundCue(cues[row.cues++%cues.length]);
      if(t-start<.65||ambient()>.0001)lastSignal=t;
      row.dropout=Math.max(row.dropout,t-lastSignal);
      row.peak=Math.max(row.peak,output());
      if(t-start>1){
       row.music=Math.max(row.music,music());
       row.effects=Math.max(row.effects,effects());
      }
      row.readings++;
     }
     row.seconds=context.currentTime-start;rows.push(row);
    }
    state.journey=null;
    return rows;
   });
   console.log('Real-time full-volume mixer',JSON.stringify(readings));
   for(const r of readings){
    assert(r.peak>0&&r.peak<1,r.scene+' clipping or silence');
    assert(r.music>.001,r.scene+' music transition');
    assert(r.effects>.001,r.scene+' missing effects');
    assert(r.dropout<.25,r.scene+' ambient dropout');
    assert(r.readings>100&&r.cues>60);
   }
  }
  assert.deepEqual(errors,[]);
  console.log('Audio failures',failures);
  assert.deepEqual(failures,[]);
  console.log('PASS two failed-asset cases, four loop boundaries, 25 scene selections, pause and mute recovery');
 }finally{await browser.close();host.close()}
})();
