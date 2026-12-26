'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780}});
  await page.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const results=await page.evaluate(()=>{
   const out=[];
   for(let n=0;n<10;n++){
    const s=fresh(),id=masterId7(n>>1,n%2);
    s.town.push({t:'forge',x:6,z:-3,l:4,at:Date.now()});
    s.gold=100;s.steel=20;
    s.wards7={day:4,stock:[12,12,12,12,12],lots:[
     {job:n>>1,folk:1,short:0,streak:1,since:0,star:1,aid:false},...Array(8).fill(null)
    ]};
    const m=new Map(),store={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
    if(!masterSmith7(s,n)||!checkSave(s))throw Error('Invalid fixture '+n);
    storeKingdom(store,'test',s);
    for(const kit of s.hero.kits){
     kit.wear[heroCatalog[id].slot]=id;
     if(heroChange(s,'break',id))throw Error('Worn item lost');
     kit.wear[heroCatalog[id].slot]=-1;
    }
    const copy=JSON.stringify(s),broken=heroChange(s,'break',id),same=copy===JSON.stringify(s);
    if(!checkSave(s)){out.push({n,broken,same,valid:false});continue}
    storeKingdom(store,'test',s);s.gold+=7;storeKingdom(store,'test',s);
    const loaded=readKingdom(store,'test');
    s.hero.bag.push({id:140,gem:-1,enchant:-1});
    out.push({n,broken,same,valid:loaded.gold===s.gold&&loaded.hero.bag.some(v=>v.id===id),ordinary:heroChange(s,'break',140)});
   }
   return out;
  });
  for(let n=0;n<10;n++)assert.deepEqual(results[n],{n,broken:false,same:true,valid:true,ordinary:true});
  console.log('PASS Masterworks: 10 protected, worn across 3 kits and unworn, later gold persists, normal salvage allowed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
