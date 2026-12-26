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
  let cases=0,buttons=0;
  for(const [width,height] of [[390,844],[320,568],[568,320],[844,390],[360,640],[640,360],[720,320],[600,600]]){
   await p.setViewportSize({width,height});
   const report=await p.evaluate(()=>{
    const failures=[],counts={cases:0,buttons:0};
    resize();
    for(let i=0;i<8;i++){
     state.journey=null;state.chapter=10;state.visits=i;depart(state,i%4);
     const j=state.journey;
     for(const k in j.rooms){
      j.room=k;j.nodes=current(j).nodes;recenter();screen();
      for(const [scale,x,z] of [[1,0,0],[1.68,4,-4],[1.68,-4,4],[.94,2,2]]){
       j.x=x;j.z=z;focus={x,z};changeZoom(scale);counts.cases++;
       for(const el of pins.querySelectorAll('button:not([hidden])')){
        counts.buttons++;
        const r=el.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
        if(!el.contains(t))failures.push([i,k,scale,el.dataset.do,t?.closest('button')?.dataset.do,r.x|0,r.y|0]);
       }
       const exits=Object.keys(current(j).exits);
       if(pins.querySelectorAll('.gate').length!==exits.length)failures.push([i,k,'door missing']);
       for(const d of exits){
        const gate=pins.querySelector('.gate[data-do="door:'+d+'"]');
        const [dx,dz]=cardinal[d],[u,v]=screenAt(dx*5.35,.24,dz*5.35);
        const obscured=[...hud.querySelectorAll('button,.stick')].some(control=>{
         const box=control.getBoundingClientRect();
         return u>=box.left&&u<=box.right&&v>=box.top&&v<=box.bottom;
        });
        const offscreen=u<0||u>innerWidth||v<0||v>innerHeight||obscured;
        if(!gate||gate.hidden!==offscreen){failures.push([i,k,d,'door visibility',scale,u,v]);continue}
        if(!offscreen){
         const b=gate.getBoundingClientRect();
         if(b.width<44||b.height<44||u<b.left||u>b.right||v<b.top||v>b.bottom)failures.push([i,k,d,'missed doorway',scale,Math.round(u-b.left),Math.round(v-b.top)]);
        }else if(gate.getClientRects().length)failures.push([i,k,d,'invisible trap at edge']);
       }
      }
     }
    }
    return {...counts,n:failures.length,examples:failures.slice(0,3)};
   });
   cases+=report.cases;buttons+=report.buttons;
   if(report.n)errors.push([width,report.n,report.examples]);
  }
  console.log(cases,'room views',buttons,'buttons checked',JSON.stringify(errors));
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
