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
  for(const ranged of [false,true]){
   const result=await p.evaluate(ranged=>{
    state=fresh();state.chapter=10;startExpanse(state,0,1);
    const j=state.journey,lord=j.nodes.find(n=>n.role==='lord');
    j.found=3;j.x=lord.x;j.z=lord.z;lord.hp=1;refresh();
    if(ranged){
     j.shot=.1;j.mark={index:j.nodes.indexOf(lord),room:j.room,x:lord.x,z:lord.z,damage:1000};
     heroAdvance(state,.2);
    }else interact(lord);
    return [j.cleared,$('toast').textContent];
   },ranged);
   check(result[0]&&result[1].includes('steel'),(ranged?'Arrow':'Strike')+' hid frontier reward '+result);
  }
  console.log('Frontier payout messages',errors);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
