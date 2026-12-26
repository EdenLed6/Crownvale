'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.4/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  let tested=0,misses=0;
  for(const [width,height] of [[320,568],[360,780],[390,844],[568,320],[844,390],[480,270],[720,320],[600,600]]){
   await p.setViewportSize({width,height});
   const result=await p.evaluate(()=>{
    resize();let total=0,blocked=0;
    for(let i=0;i<8;i++){
     state.journey=null;state.chapter=10;state.visits=i;depart(state,i%4);
     const j=state.journey;
     for(const k in j.rooms)for(const d in j.rooms[k].exits){
      j.room=k;j.nodes=current(j).nodes;j.x=cardinal[d][0]*3.45;j.z=cardinal[d][1]*3.45;
      recenter();screen();
      const [x,y]=screenAt(j.x,1.58,j.z);
      total++;
      if([...pins.querySelectorAll('.gate')].some(b=>{
       const r=b.getBoundingClientRect();
       return x+9>=r.left&&x-9<=r.right&&y+10>=r.top&&y-10<=r.bottom;
      }))blocked++;
     }
    }
    return {total,blocked};
   });
   tested+=result.total;misses+=result.blocked;
  }
  console.log('Entrances',tested,'doors covering hero',misses);
  check(!misses,'Entrance covered');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
