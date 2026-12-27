'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),serve=require('../tools/serve.cjs');
(async()=>{
 const host=serve().listen(0,'127.0.0.1'),b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780},serviceWorkers:'block'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+host.address().port+'/');
 await p.locator('[data-do=settings]').tap();await p.evaluate(()=>soundtrack.status.loading);
 const levels=await p.evaluate(()=>{
  const f={t:'wolf',x:0,z:1,hp:6},j={nodes:[f],rooms:[],x:0,z:0,hp:100};
  const a=[],before=soundtrack.status.buses.Music.gain.value;
  for(const [i,wind] of [0,1,0,1,0].entries()){
   f.wind=wind;if(i===3)f.t='boss';
   soundtrack.follow(j,50000+i*1000);
   a.push([soundtrack.status.score,soundtrack.status.intensity]);
  }
  if(soundtrack.status.buses.Music.gain.value!==before)throw Error('user gain changed');
  return a;
 });
 assert.deepEqual(levels,[['skirmish',1],['skirmish',-1],['skirmish',1],['warden',-1],['warden',1]]);
 assert.deepEqual(errors,[]);console.log('PASS skirmish and warden music duck under warnings and recover without changing master settings');
 }finally{await b.close();host.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
