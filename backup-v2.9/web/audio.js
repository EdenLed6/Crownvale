'use strict';
const soundtrack=(()=>{
 const localClips=null;
 const mix={Music:42,Ambience:48,Effects:55};
 const sheet={
  tap:['metal',.24,.23,.36],gear:['metal',4.46,.81,.76],victory:['metal',9.43,.88,.75],
  strike:['metal',2.38,.67,.55],hurt:['metal',7.02,.74,.65],step:['valley',23.1,.37,4.3],
  cache:['valley',24.1,.58,4.4],roll:['valley',26.05,.54,6.9]
 };
 let context,master,loading,suspending,scene='',bed,theme,nextTheme=0,paused=false;
 const buffers={},buses={},last={},loops={};
 const silent=()=>paused||document.hidden||!state.sound;
 function levels(){
  for(const k in mix)mix[k]=Number.isFinite(state.mix?.[k])?clamp(state.mix[k],0,100):({Music:42,Ambience:48,Effects:55})[k];
  if(!context)return;
  master.gain.value=state.sound?1:0;
  for(const k in buses)buses[k].gain.value=mix[k]/100;
 }
 async function read(k){
  const data=localClips?Uint8Array.from(atob(localClips[k]),x=>x.charCodeAt(0)).buffer:await fetch(k+'.mp3').then(r=>{if(!r.ok)throw Error('Missing '+k);return r.arrayBuffer()});
  buffers[k]=await context.decodeAudioData(data);
 }
 function ambience(zone,start,length){
  if(loops[zone])return loops[zone];
  const clip=buffers.valley,rate=clip.sampleRate,offset=Math.round(rate*start);
  const size=Math.round(rate*length),overlap=Math.round(rate*.08);
  const loop=context.createBuffer(clip.numberOfChannels,size-overlap,rate);
  // Blend the last 80 ms into the head, leaving the original effects sheet untouched.
  for(let c=0;c<clip.numberOfChannels;c++){
   const src=clip.getChannelData(c),dst=loop.getChannelData(c);
   dst.set(src.subarray(offset+overlap-1,offset+size-1));
   for(let i=0;i<overlap;i++){
    const x=i/(overlap-1),w=x*x*(3-2*x),p=dst.length-overlap+i;
    dst[p]+=(src[offset+i]-dst[p])*w;
   }
  }
  return loops[zone]=loop;
 }
 function layer(k,bus,start,length,vol,loop=false,fade=.01){
  const source=context.createBufferSource(),gain=context.createGain(),t=context.currentTime;
  source.buffer=loop?ambience(scene,start,length):buffers[k];source.connect(gain).connect(buses[bus]);
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(vol,t+fade);
  if(loop){source.loop=true;source.start(t)}
  else{gain.gain.setValueAtTime(vol,t+length-fade);gain.gain.linearRampToValueAtTime(0,t+length);source.start(t,start,length)}
  return {source,gain};
 }
 function fadeOut(track){
  if(!track)return;
  const t=context.currentTime,g=track.gain.gain;
  g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.09);track.source.stop(t+.55);
 }
 function sceneMix(){
  if(!context)return;
  levels();
  if(silent()){
   if(!suspending){
    suspending=context.suspend();
    suspending.then(()=>{suspending=null});
   }
   return;
  }
  const j=state.journey,terrain=j?.expanse!=null?regions23[j.expanse]?.art:j?.wild;
  const zone=!j?'town':['coast','isles','reef'].includes(terrain)?'surf':
   j.rooms||['mine','prism','tomb'].includes(terrain)?'cave':'woods';
  if(buffers.valley&&scene!==zone){
   fadeOut(bed);scene=zone;
   const [start,len,vol]={town:[12.3,8.6,2.15],woods:[11.97,10.1,2.65],surf:[0,11.3,1.7],cave:[21.8,13.9,1.76]}[zone];
   bed=layer('valley','Ambience',start,len,vol,true,.65);
  }
  if(j&&theme){fadeOut(theme);theme=null}
  if(buffers.ferry&&!j&&!theme&&context.currentTime>=nextTheme&&mix.Music){
   const play=layer('ferry','Music',0,buffers.ferry.duration,.56,false,.32);
   theme=play;nextTheme=context.currentTime+185;
   play.source.onended=()=>{if(theme===play)theme=null};
  }
 }
 async function unlock(retry=false){
  if(silent()||(!localClips&&location.protocol==='file:'))return;
  if(!context){
   const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
   context=new Audio({sampleRate:24000});master=context.createGain();master.connect(context.destination);
   for(const k in mix){buses[k]=context.createGain();buses[k].connect(master)}
   levels();
  }
  if(!loading||retry===true){
   const missing=[];
   for(const k of ['metal','valley','ferry'])if(!buffers[k])missing.push(k);
   if(missing.length)loading=Promise.allSettled(missing.map(read)).then(results=>{
    let failed=false;
    for(const r of results)if(r.status==='rejected'){failed=true;console.error(r.reason)}
    if(failed)toast('Audio unavailable. Toggle sound to retry.');
    sceneMix();
   });
  }
  // A quick resume can see "running" before the previous suspend settles.
  if(suspending)await suspending;
  if(silent())return;
  if(context.state!=='running')await context.resume();
  sceneMix();
 }
 function play(name){
  if(!context||!state.sound||paused||document.hidden||!mix.Effects)return;
  const [key,offset,len,volume]=sheet[name]||sheet.cache;
  if(!buffers[key]||context.currentTime-(last[name]??-1)<.09)return;
  last[name]=context.currentTime;
  layer(key,'Effects',offset,len,volume);
 }
 function options(){
  levels();
  return cta('audio',state.sound?'Sound on':'Sound off','')+'<div class="volumes">'+Object.entries(mix).map(([k,v])=>'<label><b>'+k+'</b><input type="range" data-mix="'+k+'" min="0" max="100" value="'+v+'" '+(state.sound?'':'disabled')+'><output>'+v+'</output></label>').join('')+'</div>';
 }
 document.addEventListener('pointerdown',unlock,{passive:true});
 document.addEventListener('input',e=>{
  const k=e.target.dataset.mix;if(!Object.hasOwn(mix,k))return;
  state.mix={...mix,[k]:+e.target.value};e.target.nextElementSibling.value=e.target.value;levels();
 });
 document.addEventListener('change',e=>{if(e.target.dataset.mix){save();play('tap');sceneMix()}});
 return {play,options,sceneMix,unlock,pause(){paused=true;sceneMix()},resume(){paused=false;if(context)unlock()},
  get status(){return {context,master,buses,buffers,loading,scene}}};
})();
function tone(hz){soundtrack.play(hz===440?'tap':hz===68?'hurt':hz===94||hz===172?'strike':hz===244?'roll':hz<=300?'step':'cache')}
function fanfare(){soundtrack.play('victory')}
function soundCue(name){soundtrack.play(name)}
