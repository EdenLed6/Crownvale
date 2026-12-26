'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL(require('path').resolve('web/index.html')).href);
 await p.evaluate('state.sound=false');
 let count=0;
 for(const [width,height] of [[360,740],[320,568],[780,360]]){
  await p.setViewportSize({width,height});
  for(const page of ['home','paths','sites','wards','hero','journal','craft','research','options','build','atlas']){
   await p.evaluate(k=>{
    if(townEditor)finishWorkshop(true);
    closePanel();screen();
    const open=(id)=>document.querySelector(id).click();
    if(k==='paths'||k==='sites'||k==='wards'){open('.nav [data-do=realm]');if(k!=='sites')open('.'+(k==='wards'?'wards7':'paths8')+' summary')}
    if(k==='hero')open('.nav [data-do=bag]');
    if(k==='journal')open('.nav [data-do=quest]');
    if(k==='craft')open('.cityServices [data-do=catalog]');
    if(k==='research')open('.cityServices [data-do=learn]');
    if(k==='options')open('[data-do=settings]');
    if(k==='build')open('.nav [data-do=build]');
    if(k==='atlas')open('.nav [data-do=travel]');
   },page);
   const bounds=await p.evaluate(()=>{
    const card=document.querySelector('#modal .card');
    return [document.documentElement.scrollWidth,card?card.scrollWidth-card.clientWidth:0];
   });
   if(process.argv.includes('--shots')&&width===360)await p.screenshot({path:'qa/phone8-'+page+'.png'});
   assert(bounds[0]<=width&&bounds[1]<=2,page+' '+width+' '+bounds);
   count++;
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS',count,'phone layouts without outer overflow');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
