'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
 const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.0/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');await ev('state.sound=false');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/v41-'+tag+'.png'})};

 const result=await p.evaluate(()=>{
  const examples=[];let routes=0,stuck=0;
  for(let seed=0;seed<8;seed++)for(let zone=0;zone<4;zone++){
   state=fresh();state.chapter=10;state.visits=seed;depart(state,zone);
   const j=state.journey;
   for(const [key,r] of Object.entries(j.rooms)){
    j.room=key;j.nodes=r.nodes;
    const approaches=Object.keys(r.exits).map(d=>gateAt(d,4.65));
    for(const start of approaches)for(const target of j.nodes.filter(n=>gatherSupply(j,n))){
     Object.assign(j,start);
     const a={j,targets:[target],...gatherGround(j)};
     if(!gatherRoute(a)){stuck++;if(examples.length<2)examples.push([seed,zone,key,start,target.t,'no route']);continue}
     routes++;
     for(const pt of a.path.slice().reverse()){
      if(dist(j,target)<=1.85)break;
      for(let n=0;n<80&&dist(j,pt)>.035;n++){
       const x=j.x,z=j.z;moveTo(j,pt.x-j.x,pt.z-j.z,.18);boundRoom(j);
       if(Math.hypot(j.x-x,j.z-z)<.001||n===79){
        stuck++;if(examples.length<2)examples.push([seed,zone,key,start,target.t,pt]);break;
       }
      }
     }
    }
   }
  }
  return {routes,stuck,examples};
 });
 console.log('Navigation',JSON.stringify(result));assert.equal(result.stuck,0);assert(result.routes>300);
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
