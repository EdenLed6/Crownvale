'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{Session}=require('node:inspector');
(async()=>{
 const source=fs.readFileSync('web/sw.js','utf8'),callbacks={},deleted=[],live=new Map();
 const history=['other-app','crownvale-older'],state=[];
 const cache={addAll:async names=>{
  for(const name of names)live.set(name,fs.readFileSync('web/'+name));
 },match:async req=>live.get(req.url||req)};
 const ctx=vm.createContext({
  self:{addEventListener:(k,f)=>callbacks[k]=f,skipWaiting:()=>state.push('skip'),clients:{claim:()=>state.push('claim')}},
  caches:{open:async key=>{if(!history.includes(key))history.push(key);return cache},keys:async()=>history,delete:async k=>deleted.push(k)},
  fetch:r=>'network:'+r.url
 });
 const session=new Session();session.connect();
 const send=(m,p={})=>new Promise((res,rej)=>session.post(m,p,(err,val)=>err?rej(err):res(val)));
 try{
  await send('Profiler.enable');await send('Profiler.startPreciseCoverage',{callCount:true,detailed:true});
  vm.runInContext(source,ctx,{filename:'web/sw.js'});
  let reply;
  const event={waitUntil:p=>reply=p,respondWith:p=>reply=p};
  callbacks.install(event);await reply;callbacks.activate(event);await reply;
  assert.deepEqual(deleted,['crownvale-older']);assert.deepEqual(state,['skip','claim']);
  assert.equal(live.size,fs.readdirSync('web').length-1);
  const fetch=async(url,mode='same-origin',method='GET')=>{reply=null;callbacks.fetch({...event,request:{url,mode,method}});return reply};
  assert.deepEqual(await fetch('any','navigate'),live.get('index.html'));
  assert.deepEqual(await fetch('game.js'),live.get('game.js'));
  assert.equal(await fetch('missing'),'network:missing');
  assert.equal(await fetch('upload','same-origin','POST'),null);
  const trace=(await send('Profiler.takePreciseCoverage')).result.find(e=>e.url==='web/sw.js');
  assert(trace);
  if(process.env.NODE_OPTIONS?.includes('coverage27'))fs.writeFileSync(process.env.CROWNVALE_AUDIT==='28'?'qa/v8-28/cache26.cjs-0.json':'qa/v8-27/cache26.cjs-0.json',JSON.stringify([{
   file:'sw.js',sha:require('node:crypto').createHash('sha256').update(source).digest('hex'),
   blocks:trace.functions.map(f=>f.ranges.map(r=>[r.startOffset,r.endOffset,Number(r.count>0)]))
  }]));
  console.log('PASS install, activation, old-cache cleanup, asset & navigation hits, network miss and POST bypass');
 }finally{session.disconnect()}
})();
