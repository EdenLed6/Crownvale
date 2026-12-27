const followRoad=require('./follow-road.cjs');
const {chromium}=require('playwright'),assert=require('node:assert/strict'),serve=require('../tools/serve.cjs');
(async()=>{
 const host=serve().listen(0,'127.0.0.1'),b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  for(const offline of [false,true]){
   const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:740}});
   p.setDefaultTimeout(10000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
   const ev=s=>p.evaluate(s),tap=async a=>{await p.locator('[data-do="'+a+'"]:visible').last().tap();await followRoad(p,a)};
   await p.goto(offline?'http://127.0.0.1:'+host.address().port+'/':require('url').pathToFileURL(require('path').resolve('Crownvale.html')).href);
   if(offline){await p.waitForFunction('navigator.serviceWorker.controller!==null');await p.context().setOffline(true);await p.reload()}
   await tap('settings');await ev('soundtrack.status.loading');
   const clips=await ev('Object.fromEntries(Object.entries(soundtrack.status.buffers).map(([k,v])=>[k,Math.round(v.duration)]))');
   assert.deepEqual(clips,{metal:12,valley:36,seasonair:36,ferry:48,festival:50,timber:37,harbor:48,triumph:8,coronation:14,lament:9,glade:38,crypt:34,tide:32,peril:21,skirmish:32,warden:36},JSON.stringify(errors));
   const layers=await p.evaluate(()=>{
    const snapshot=state.journey,out=[];
    try{
     for(let w=0;w<4;w++){
      state.journey={expanse:0,wild:'expanse',season5:{weather:w},nodes:[]};soundtrack.sceneMix();
      const {weather,airTrack}=soundtrack.status,buf=airTrack.source.buffer.getChannelData(0);
      const rms=Math.sqrt(buf.reduce((n,x)=>n+x*x,0)/buf.length);
      out.push([weather,airTrack.source.loop,rms,Math.abs(buf.at(-1)-buf[0])]);
     }
     state.journey.deep6={below:true};soundtrack.sceneMix();
     if(soundtrack.status.airTrack!==null)throw Error('Outdoors heard underground');
     return out;
    }finally{state.journey=snapshot;soundtrack.sceneMix()}
   });
   assert(layers.every(([w,loop,rms,seam],i)=>w===i&&loop&&rms>.001&&rms<.3&&seam<.06),JSON.stringify(layers));
   console.log('Season loops [season, loop, RMS, seam]',layers);
   await ev('window.probe=soundtrack.status.context.createAnalyser();soundtrack.status.master.connect(probe);window.peak=()=>{const v=new Float32Array(probe.fftSize);probe.getFloatTimeDomainData(v);return Math.max(...v)}');
   await p.waitForFunction('peak()>.001');
   for(const k of ['Music','Ambience','Effects']){
    await p.locator('[data-mix="'+k+'"]').evaluate(el=>{el.value=0;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});
    assert.equal(await ev('soundtrack.status.buses.'+k+'.gain.value'),0);
   }
   await p.waitForFunction('peak()===0');
   await ev('state.mix.Effects=70;soundtrack.sceneMix();soundCue("gear")');await p.waitForFunction('peak()>.01');
   for(const cue of ['forge7','charter7','seal7']){
    await p.waitForFunction('peak()===0');
    await p.evaluate(k=>soundCue(k),cue);
    await p.waitForFunction('peak()>.006');
   }
   await tap('audio');await p.waitForFunction('soundtrack.status.context.state==="suspended"');await p.reload();
   assert(await ev('!state.sound&&state.mix.Effects===70&&!state.mix.Music'));await tap('settings');await tap('audio');
   await ev('soundtrack.status.loading');await tap('close');await tap('travel');await tap('brief:0');await tap('zone:0');
   assert.equal(await ev('soundtrack.status.scene'),'cave');
   await ev('crownPause()');await p.waitForFunction('soundtrack.status.context.state==="suspended"');await ev('crownResume()');await p.waitForFunction('soundtrack.status.context.state==="running"');
   assert.deepEqual(errors,[]);console.log('PASS',offline?'offline cache':'embedded',clips,'signal, 3 bus mute, effects, save, scene and lifecycle');await p.close();
  }
 }finally{await b.close();host.close()}
})();
