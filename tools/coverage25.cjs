'use strict';
// Optional Chromium V8 coverage for source-backed scripts. Exclude older builds and inline bundles.
if(/[\\/]tests[\\/].+\.cjs$/i.test(process.argv[1]||'')){
 const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
 const launch=chromium.launch.bind(chromium);
 const digest=s=>require('node:crypto').createHash('sha256').update(s).digest('hex');
 const wrap=(o,k,fn)=>{const f=o[k].bind(o);o[k]=(...args)=>fn(f,args)};
 let seq=0;
 chromium.launch=async(...args)=>{
  const browser=await launch(...args),active=new Set();
  async function flush(page){
   if(!active.delete(page)||page.isClosed())return;
   const result=[];
   for(const e of await page.coverage.stopJSCoverage()){
    if(!e.source||!e.url||!e.url.endsWith('.js')||e.url.endsWith('three.min.js'))continue;
    const file=path.basename(e.url);
    if(!fs.existsSync('web/'+file)||digest(e.source)!==digest(fs.readFileSync('web/'+file)))continue;
    result.push({file,sha:digest(e.source),blocks:e.functions.map(f=>f.ranges.map(r=>[r.startOffset,r.endOffset,r.count>0?1:0]))});
   }
   if(result.length)fs.writeFileSync('qa/v8-25/'+path.basename(process.argv[1])+'-'+seq+++'.json',JSON.stringify(result));
  }
  async function cover(page){
   if(active.has(page))return page;
   active.add(page);
   await page.coverage.startJSCoverage({resetOnNavigation:false});
   wrap(page,'close',async(f,args)=>{await flush(page);return f(...args)});
   return page;
  }
  wrap(browser,'newPage',async(f,args)=>cover(await f(...args)));
  wrap(browser,'newContext',async(f,args)=>{
   const ctx=await f(...args);
   wrap(ctx,'newPage',async(g,a)=>cover(await g(...a)));
   wrap(ctx,'close',async(g,a)=>{for(const p of ctx.pages())await flush(p);return g(...a)});
   return ctx;
  });
  wrap(browser,'close',async(f,args)=>{for(const p of active)await flush(p);return f(...args)});
  return browser;
 };
}
