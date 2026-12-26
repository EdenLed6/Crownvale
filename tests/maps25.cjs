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
  const checks=await p.evaluate(()=>{
   const issues=[];
   state.chapter=10;openPane('travel');const view=atlas23.view;closePanel();
   state.town[0].paint=2;openPane('travel');
   if(view===atlas23.view)issues.push('Atlas still shows previous keep');
   closePanel();
   for(let i=0;i<4;i++){
    depart(state,i);
    const rejected=(edit,why)=>{
     const old=JSON.parse(JSON.stringify(state));edit(old.journey);
     try{unpackVale(JSON.stringify(old));issues.push(why+' '+i)}catch(e){if(!e.message.includes('kingdom'))issues.push(e.message)}
    };
    rejected(j=>j.rooms.trial.nodes.splice(0,1),'Missing rune accepted');
    rejected(j=>Object.assign(j.rooms.cache,{gx:0,gy:0}),'Overlapping rooms accepted');
    rejected(j=>j.rooms.camp.nodes[0].t='unknown','Unrenderable camp accepted');
    rejected(j=>j.rooms.hunt.nodes[0].hp=null,'Null HP accepted');
    state.journey=null;
   }
   return issues;
  });
  errors.push(...checks);
  await p.setViewportSize({width:568,height:320});
  await ev("state.town.push({t:'academy',x:10,z:-9,l:1,at:Date.now()});refresh();openPane('inspect:'+(state.town.length-1));openPane('vaults')");
  for(let k=0;k<12;k++){
   await ev("openPane('vaultOpen:"+k+"')");
   const jump=await p.evaluate(()=>{
    const card=modal.firstChild;card.scrollTop=card.scrollHeight;const before=card.scrollTop;
    openPane('vaultStep:'+vaultHint(state.vault));
    return before-modal.firstChild.scrollTop;
   });
   if(jump>4)errors.push('Vault '+k+' jumps '+jump+'px on play');
   await ev("openPane('vaults')");
  }
  for(const [width,height] of [[320,480],[480,320],[320,568],[360,640],[390,844],[568,320],[600,600],[640,360],[481,481],[740,360],[812,375],[1024,768]]){
   await p.setViewportSize({width,height});
   const misses=await p.evaluate(()=>{
    const missed=[];
    for(const mode of ['travel','outdoors','expeditions']){
     openPane(mode);
     const field=modal.querySelector('.cvTerrain');
     for(const el of field.querySelectorAll('button')){
      const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      if(!el.contains(document.elementFromPoint(x,y)))missed.push(el.dataset.do);
     }
    }
    return missed;
   });
   if(misses.length)errors.push([width,height,misses.join(',')]);
  }
  console.log(JSON.stringify(errors));
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
