'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const comparison={};
  for(const file of ['backup-v2.0/Crownvale.html','Crownvale.html']){
   if(file.startsWith('backup')&&!fs.existsSync(file))continue;
   const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
   await p.goto(pathToFileURL(path.resolve(file)).href);
   await p.evaluate(()=>document.fonts.ready);
   const measures=await p.evaluate(()=>{
    const r={};
    window.clarityScreen=op=>{
     closePanel();
     const updated=typeof stationView==='function';
     if(updated&&['learn','work'].includes(op)){
      const t=op==='learn'?'academy':'council';
      let index=state.town.findIndex(b=>b.t===t);
      if(index<0)index=state.town.push({t,x:9,z:op==='learn'?5:8,l:1,at:Date.now()})-1;
      openPane('inspect:'+index);action('station:service');
     }else if(updated&&op==='brief:0'){openPane('travel');action(op);return modal.querySelector('.worldSheet')}
     else openPane(op);
     return updated&&op==='build'?hud.querySelector('.workshop'):modal.firstChild;
    };
    // Count visible words on the scrollable card, excluding isolated numbers and punctuation.
    for(const op of ['quest','realm','inspect:0','learn','work','bag','hero','brief:0','help','build','travel']){
     const card=clarityScreen(op);if(!card)throw Error('Missing '+op);
     r[op]=[card.innerText.match(/[A-Za-z]+/g)?.length||0,card.scrollHeight,[...card.querySelectorAll('button:not(:disabled)')].filter(b=>b.getClientRects().length&&!b.closest('details:not([open])')).length];
     if(op==='build'&&typeof stationView==='function')action('doneBuild');
    }
    closePanel();return r;
   });
   comparison[file]=measures;
   if(file==='Crownvale.html'){
    for(const [w,h] of [[320,568],[360,740],[667,375],[768,1024]]){
     await p.setViewportSize({width:w,height:h});
     const bad=await p.evaluate(()=>{
      const bad=[];
      state.chapter=10;state.town[0].l=11;
      state.targetPlan='b:0';state.steel=1;
      for(const op of ['realm','travel','quest','inspect:0','work','learn','bag','hero','build']){
       const c=clarityScreen(op);if(!c)throw Error('Missing '+op);
       if(c.scrollWidth>c.clientWidth+1)bad.push(op+' horizontal');
       if([...c.querySelectorAll('.pinned,.pinPlan,.site,.hallFilter button,.hallTools button')].some(b=>b.getBoundingClientRect().height<44))bad.push(op+' target');
       if(op==='build')action('doneBuild');else closePanel();
      }
      return bad;
     });
     assert.deepEqual(bad,[],w+'px issues '+bad);
    }
   }
   assert.deepEqual(errors,[]);await p.close();
  }
  const current=comparison['Crownvale.html'],baseline=comparison['backup-v2.0/Crownvale.html'];
  console.log('360 x 740, academy and council fixtures for station views. Visible English tokens, scroll height in CSS pixels, enabled button count. Before -> after');
  for(const [key,info] of Object.entries(current)){
   console.log(key,baseline?.[key],info);
   if(baseline&&['quest','realm','inspect:0','learn','work','help','brief:0'].includes(key))assert(info[0]<baseline[key][0],key);
  }
  console.log('PASS pinned late-game layouts at four sizes and 44px tracked controls');
 }finally{await browser.close()}
})();
