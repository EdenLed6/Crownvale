'use strict';
const soundtrack=(()=>{
 const localClips=null;
 const mix={Music:58,Ambience:48,Effects:55};
 // Existing Foley only. Preserve the shared strike limiter and the warning channel.
 const hits12=[['metal',2.38,.55,.56],['metal',7.02,.6,.56],['metal',4.46,.39,.47],
  ['metal',.24,.18,.38],['metal',2.43,.22,.45],['metal',6.47,.75,.45]];
 const sheet={
  counter10:['metal',6.47,.57,.82],danger10:['metal',4.46,.53,.72],
  follow11:['metal',2.38,.43,.78],
  seal7:['metal',.21,.37,.68],forge7:['metal',6.47,1.17,.68],charter7:['metal',2.29,.84,.54],
  tap:['metal',.24,.23,.36],gear:['metal',4.46,.81,.76],victory:['metal',9.43,.88,.75],
  strike:['metal',2.38,.67,.55],hurt:['metal',7.02,.74,.65],step:['valley',23.1,.37,4.3],
  cache:['valley',24.1,.58,4.4],roll:['valley',26.05,.54,6.9]
 };
 // Separate warning cooldowns from gear pickups and dodges. An enemy
 // winding up may quiet a pickup, never its own warning.
 sheet.eliteTell=sheet.gear;sheet.foeTell=sheet.roll;
 let context,master,limiter,loading,suspending,scene='',bed,theme,townTune='',paused=false;
 const buffers={},buses={},last={},loops={};
 const scores=['glade','crypt','tide','peril','skirmish','warden','harbor'];
 const finales=['coronation','triumph','lament'];
 let score='',resultCue='',checkAt=0,holdUntil=0,resolutions10=0;
 function musicLoop(clip){
  const overlap=Math.round(clip.sampleRate*.42);
  const out=context.createBuffer(clip.numberOfChannels,clip.length-overlap,clip.sampleRate);
  for(let channel=0;channel<clip.numberOfChannels;channel++){
   const src=clip.getChannelData(channel),dest=out.getChannelData(channel);
   dest.set(src.subarray(overlap));
   for(let n=0;n<overlap;n++){
    const at=dest.length-overlap+n,x=n/(overlap-1),weight=x*x*(3-2*x);
    dest[at]+=(src[n+1]-dest[at])*weight;
   }
  }
  return out;
 }
 const silent=()=>paused||document.hidden||!state.sound;
 function levels(){
  for(const k in mix)mix[k]=Number.isFinite(state.mix?.[k])?clamp(state.mix[k],0,100):({Music:58,Ambience:48,Effects:55})[k];
  if(!context)return;
  master.gain.value=state.sound?1:0;
  limiter.threshold.value=state.access43?.quiet?-24:-2;limiter.ratio.value=state.access43?.quiet?5:12;
  for(const k in buses)buses[k].gain.value=mix[k]/100;
 }
 async function read(k){
  const data=localClips?Uint8Array.from(atob(localClips[k]),x=>x.charCodeAt(0)).buffer:await fetch(k+'.mp3').then(r=>{if(!r.ok)throw Error('Missing '+k);return r.arrayBuffer()});
  const decoded=await context.decodeAudioData(data);
  buffers[k]=(k==='saltwind'||scores.includes(k))?musicLoop(decoded):decoded;
 }
 // Arrange only the approved Foley recordings. No market voices on the town bus.
 function courtyard189(){
  const hz=context.sampleRate,out=context.createBuffer(2,Math.round(37*hz),hz);
  function cut(clip,at,len,when,pan,rate,level){
   const source=buffers[clip].getChannelData(0),n=Math.round(len*hz),head=Math.round(at*hz);
   const left=out.getChannelData(0),right=out.getChannelData(1),base=Math.round(when*hz);
   let peak=.001;
   for(let i=0;i<n;i++)peak=Math.max(peak,Math.abs(source[head+Math.floor(i*rate)]));
   for(let i=0;i<n;i++){
    const sample=source[head+Math.floor(i*rate)]*level/peak*Math.min(1,i/(hz*.013),(n-1-i)/(hz*.063));
    left[base+i]+=sample*(1-pan)*.5;right[base+i]+=sample*(1+pan)*.5;
   }
  }
  for(const [t,pan] of [[1.4,-.5],[15.3,.44],[27.1,-.25]]){
   for(let i=0;i<7;i++)cut('valley',23.1+(i%2)*.07,.35,t+i*.42,pan*(1-i/3),.84+(i%3)*.065,.107+.034*Math.sin(i*.6));
  }
  for(const [t,pan] of [[6.2,.53],[22.2,-.46],[34.6,.37]]){
   cut('metal',4.42,.68,t,pan,.81,.086);cut('metal',2.32,.78,t+.83,pan,.73,.074);
  }
  cut('valley',23.98,2.1,10.15,-.3,.92,.146);cut('valley',26,2.2,11.86,.26,.77,.113);
  cut('valley',24.1,1.1,30.84,.33,.95,.115);
  return out;
 }
 function ambience(zone,start,length,key='valley'){
  if(loops[zone])return loops[zone];
  const clip=buffers[key],rate=clip.sampleRate,offset=Math.round(rate*start);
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
 function layer(k,bus,start,length,vol,loop=false,fade=.01,pan=null){
  const source=context.createBufferSource(),gain=context.createGain(),t=context.currentTime;
  source.buffer=k==='seasonair'?ambience('air'+start,start,length,k):loop&&k==='valley'?ambience(scene,start,length):buffers[k];source.connect(gain);
  if(pan!=null&&context.createStereoPanner){
   const stereo=context.createStereoPanner();stereo.pan.value=pan;gain.connect(stereo).connect(buses[bus]);
  }else gain.connect(buses[bus]);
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
 let airTrack,weather=-1,marketTrack;
 function weatherMix(j,zone){
  const next=buffers.seasonair&&zone!=='cave'&&!j?.road&&!j?.deep6?.below?(j?.season5?.weather??-1):-1;
  if(next===weather)return;
  fadeOut(airTrack);weather=next;
  airTrack=weather<0?null:layer('seasonair','Ambience',weather*9+.65,7.65,.46,true,1.25);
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
  weatherMix(j,zone);
  const market=!j&&buffers.timber&&(state.town?.length>=7||state.posts17?.some(Boolean));
  if(market&&!marketTrack)marketTrack=layer('timber','Ambience',0,buffers.timber.duration,state.town?.length>=7?.64:.43,true,.8);
  if(!market&&marketTrack){fadeOut(marketTrack);marketTrack=null}
  if(j)townTune='';
  if(j?.road)resultCue='';
  chooseScore(resultCue||musicFor(j,zone));
 }
 // Decode this regional loop only after the player reaches the court or Lantern Road.
 let district219=false,tune219=null;
 function districtMix219(){
  const active=!!document.querySelector('#modal:not([hidden]) .court219,#modal:not([hidden]) .places219');
  if(district219===active)return;
  district219=active;
  if(context&&!silent())sceneMix();
 }
 function musicFor(j,zone){
  if(!j){
   if(district219){
    if(buffers.saltwind)return 'saltwind';
    if(!tune219)tune219=read('saltwind').then(()=>{if(district219)sceneMix()},error=>{console.error(error);tune219=null});
   }
   const preferred=state.paths8?.active>=0&&state.paths8.points[state.paths8.active]>=6?'festival':'ferry';
   return townTune&&buffers[townTune]?townTune:buffers[preferred]?preferred:buffers.ferry?'ferry':'festival';
  }
  if(j.cleared||j.trophy)return '';
  if(j.road)return 'glade';
  let nearby=false,fighting=false;
  for(const n of j.nodes||[]){
   if(n.done||!enemy(n)||n.legend&&!j.tracked||j.wild&&!inSight(j,n))continue;
   const distance=dist(j,n);
   if(n.wind||n.hit>0||distance<4.5){
    if(n.legend||n.t==='boss'||n.role==='lord'||n.heroBoss!=null||n.elite)return 'warden';
    fighting=true;
   }else if(distance<7.5)nearby=true;
  }
  if(fighting)return 'skirmish';
  if(nearby)return 'peril';
  return zone==='surf'?(j.expanse!=null&&buffers.harbor?'harbor':'tide'):zone==='cave'?'crypt':'glade';
 }
 function chooseScore(key){
  if(score===key&&theme)return;
  if(!buffers[key]||!mix.Music)key='';
  if(theme){fadeOut(theme);theme=null}
  score=key;if(!key)return;
  const loop=key==='saltwind'||scores.includes(key),result=finales.includes(key);
  const track=layer(key,'Music',0,buffers[key].duration,result?.79:loop?.43:.56,loop,result?.06:.45);
  theme=track;

  track.source.onended=()=>{
   if(theme!==track)return;
   theme=null;score='';
   if(result){resultCue='';sceneMix()}
   else if((key==='ferry'||key==='festival')&&!state.journey){
    townTune=key==='ferry'?'festival':'ferry';sceneMix();
   }
  };
 }
 function result(key,j){
  if(!context||silent()||!mix.Music||!buffers[key])return;
  if(j&&key!=='lament'){
   if(j.result10)return;
   j.result10=key;
   if(j===state.journey)save();
  }
  resolutions10++;
  resultCue=key;chooseScore(key);
 }
 // Keep telegraphs audible above the score. Do not alter the user's bus levels.
 function intensity209(j){
  if(!j||j.road||j.cleared||j.trophy)return 0;
  const warns=j.nodes?.some(n=>!n.done&&n.wind&&enemy(n)&&(!n.legend||j.tracked)&&(!j.wild||inSight(j,n)));
  if(warns)return -1;
  return score==='warden'||score==='skirmish'?1:0;
 }
 function dynamics209(j){
  if(!theme||!scores.includes(score))return;
  const level=intensity209(j);
  if(level===theme.level209)return;
  const g=theme.gain.gain,t=context.currentTime;
  if(level||theme.level209!==undefined){
   const now=g.value;g.cancelScheduledValues(t);g.setValueAtTime(now,t);
   g.setTargetAtTime(level===-1?.24:level===1?.51:.43,t,level===-1?.055:.24);
  }
  theme.level209=level;
 }
 function follow(j,t){
  if(!context||silent()||t<checkAt)return;
  checkAt=t+180;
  weatherMix(j,scene);
  const won=victoryKind(j);
  if(won&&!j.result10){
   result(won,j);return;
  }
  if(resultCue)return;
  const next=musicFor(j,scene);
  if(next===score){dynamics209(j);holdUntil=t+650;return}
  if(t<holdUntil&&['warden','skirmish','peril'].includes(score)&&!['warden','skirmish'].includes(next))return;
  chooseScore(next);dynamics209(j);
 }
 async function unlock(retry=false){
  if(silent()||(!localClips&&location.protocol==='file:'))return;
  if(!context){
   const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
   context=new Audio({sampleRate:24000});master=context.createGain();
   limiter=context.createDynamicsCompressor();limiter.knee.value=6;limiter.attack.value=.004;limiter.release.value=.18;
   master.connect(limiter);limiter.connect(context.destination);
   for(const k in mix){buses[k]=context.createGain();buses[k].connect(master)}
   levels();
  }
  if(!loading||retry===true){
   const missing=[];
   for(const k of ['metal','valley','ferry','festival','seasonair',...finales,...scores])if(!buffers[k])missing.push(k);
   if(missing.length)loading=Promise.allSettled(missing.map(read)).then(results=>{
    let failed=false;
    for(const r of results)if(r.status==='rejected'){failed=true;console.error(r.reason)}
    if(!buffers.timber&&buffers.valley&&buffers.metal)buffers.timber=courtyard189();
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
 function at(name,j,n,strength=1){
  if(!n||!j)return play(name);
  const x=n.x-j.x,z=n.z-j.z,d=Math.hypot(x,z);
  const pan=j.rooms?x:(x*.953-z*.301);
  if(Number.isFinite(d))play(name,clamp(pan/4,-.86,.86),strength/(1+.032*d*d));
 }
 const alarms=new WeakMap();
 // Short filtered-noise transients. Reuse six mono clips on the Effects bus.
 const texture179=new Map();
 const grains179={
  block:[.17,.91,.22,6],charged:[.26,.16,.36,10],
  0:[.15,.48,.065,3],1:[.085,.87,.085,5],2:[.24,.22,.085,4],3:[.18,.12,.105,2]
 };
 function foil179(key){
  if(!context||silent()||!mix.Effects||!Object.hasOwn(grains179,key))return false;
  const now=context.currentTime,stamp='foil'+key;
  if(now-(last[stamp]??-1)<.12)return false;
  last[stamp]=now;
  const [length,cut,gain,decay]=grains179[key];
  if(!texture179.has(key)){
   const rate=context.sampleRate,clip=context.createBuffer(1,Math.ceil(length*rate),rate),data=clip.getChannelData(0);
   let low=0,seed=257;
   for(let i=0;i<data.length;i++){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    const t=i/data.length;
    low+=(seed/2147483648-1-low)*cut;
    const envelope=key==='charged'?Math.sin(Math.PI*t)**2:(1-t)**decay;
    data[i]=low*gain*envelope*Math.min(1,i/(rate*.002));
   }
   texture179.set(key,clip);
  }
  const source=context.createBufferSource();
  source.buffer=texture179.get(key);source.connect(buses.Effects);source.start(now);
  return true;
 }
 let footstep=0;
 function foley(j,t){
  if(!context||silent()||!mix.Effects)return;
  for(const foe of j.nodes){
   if(foe.done||!enemy(foe))continue;
   if(!foe.wind){alarms.delete(foe);continue}
   const phase=foe.duel?.aim||true;
   if(alarms.get(foe)===phase||foe.legend&&!j.tracked||j.wild&&!inSight(j,foe))continue;
   alarms.set(foe,phase);
   if(foe.duel?.aim)at(foe.follow?'follow11':'danger10',j,foe,.85);
   else at(foe.elite||foe.role==='lord'?'eliteTell':'foeTell',j,foe,.48);
  }
  if(!j.walk||t<footstep)return;
  footstep=t+385;
  const ground=j.rooms&&typeof siteOf==='function'?siteOf(j):'';
  if(typeof floorArms179==='function'&&!j.nodes.some(n=>n.wind>0&&!n.done))foil179(floorArms179(j));
  play(['forge','abbey','bastion','quarry'].includes(ground)?'tap':'step',0,.24);
 }
 function play(name,pan=null,strength=1){
  if(!context||!state.sound||paused||document.hidden||!mix.Effects)return;
  if(name==='victory'&&victoryKind(state.journey))return;
  if(['wood','stone','food','gear','cache','step'].includes(name)&&state.journey?.nodes?.some(n=>n.wind>0&&!n.done))strength*=.25;
  const [key,offset,len,volume]=name==='strike'&&state.journey?hits12[heroWeapon(state)]:sheet[name]||sheet.cache;
  if(!buffers[key]||context.currentTime-(last[name]??-1)<.09)return;
  last[name]=context.currentTime;
  layer(key,'Effects',offset,len,volume*strength,false,.01,pan);
 }
 function options(slidersOnly=false){
  levels();
  return (slidersOnly?'':cta('audio',state.sound?'Sound on':'Sound off',''))+'<div class="volumes">'+Object.entries(mix).map(([k,v])=>'<label><b>'+k+'</b><input type="range" data-mix="'+k+'" min="0" max="100" value="'+v+'" '+(state.sound?'':'disabled')+'><output>'+v+'</output></label>').join('')+'</div>';
 }
 document.addEventListener('pointerdown',unlock,{passive:true});
 document.addEventListener('input',e=>{
  const k=e.target.dataset.mix;if(!Object.hasOwn(mix,k))return;
  state.mix={...mix,[k]:+e.target.value};e.target.nextElementSibling.value=e.target.value;levels();
 });
 document.addEventListener('change',e=>{if(e.target.dataset.mix){save();play('tap');sceneMix()}});
 return {districtMix219,play,at,foley,foil179,options,sceneMix,unlock,result,follow,pause(){paused=true;sceneMix()},resume(){paused=false;if(context)unlock()},
  get status(){return {intensity:theme?.level209??0,context,master,limiter,buses,buffers,loading,scene,score,weather,airTrack,resolutions10}}};
})();
function tone(hz){soundtrack.play(hz===440?'tap':hz===68?'hurt':hz===94||hz===172?'strike':hz===244?'roll':hz<=300?'step':'cache')}
function fanfare(){soundtrack.play('victory')}
function soundCue(name){soundtrack.play(name)}
