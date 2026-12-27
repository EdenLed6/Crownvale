'use strict';
// Exhaustive fixture matrix for the two permanent decision systems.
const {chromium}=require('playwright');
const url=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage();
  await page.goto(url);
  const result=await page.evaluate(()=>{
   const seen=new Set();
   let restores=0,regions=0;
   for(let mask=0;mask<256;mask++){
    const side=i=>(mask>>i)&1;
    const requireCase=(ok,label)=>{if(!ok)throw Error(label+' mask '+mask)};
    const s=fresh();s.chapter=10;s.sound=false;s.works13=blankWorks13();
    s.works13.levels.fill(1);
    s.works13.pacts172=Array.from({length:5},(_,i)=>side(i)+1);
    s.houses174=[2,2,2];s.cargo174=[3,2,1];
    for(let i=0;i<3;i++)requireCase(chooseHouse174(s,i*2+side(5+i)),'confirm');
    const t=unpackVale(JSON.stringify(s));
    requireCase(t&&checkSave(t),'reload');restores++;
    const signature=v=>JSON.stringify([v.works13.pacts172,v.houses174,v.cargo174]);
    requireCase(signature(s)===signature(t),'decision drift');
    seen.add(signature(t));
    for(let i=0;i<6;i++)requireCase(!chooseHouse174(t,i),'repeated reward');
    for(const p of pacts172){
     const key=districtPact172(t,p.region);
     if(side(p.i>>1)===(p.i&1))requireCase(key?.sealed&&key.p.i===p.i,'missing benefit');
     else requireCase(!key,'rival benefit');
     regions++;
    }
    const selected=pacts172[2*(mask%5)+side(mask%5)];
    requireCase(startExpanse(t,selected.region,1),'embark');
    const u=unpackVale(JSON.stringify(t));
    requireCase(u&&checkSave(u)&&u.journey.pact172.i===selected.i&&signature(u)===signature(s),'resume');
    restores++;
   }
   if(seen.size!==256)throw Error('duplicate endings');
   return [seen.size,restores,regions];
  });
  console.log('PASS',result[0],'permanent choice combinations,',result[1],'town and field restores,',result[2],'regional eligibility checks');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
