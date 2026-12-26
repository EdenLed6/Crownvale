'use strict';
// Optional Chromium V8 coverage. Match current files only, including the offline audio wrapper.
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
    if(!e.source||!e.url||e.url.endsWith('three.min.js'))continue;
    if(e.url.endsWith('Crownvale.html')&&e.source.includes('const soundtrack=')){
     const audio=fs.readFileSync('web/audio.js','utf8'),marker='const localClips=null;',at=audio.indexOf(marker);
     const end=e.source.indexOf(';',at)+1,shift=end-at-marker.length;
     if(at<0||shift<=0||e.source.slice(0,at)+marker+e.source.slice(end)!==audio.replace(/\r\n$/,'\n'))continue;
     const map=x=>x<=at?x:x>=end?x-shift:at;
     result.push({file:'audio.js',sha:digest(audio),packed:true,blocks:e.functions.map(f=>f.ranges.map(r=>[map(r.startOffset),map(r.endOffset),r.count>0?1:0]))});
     continue;
    }
    if(!e.url.endsWith('.js'))continue;
    const file=path.basename(e.url);
    if(!fs.existsSync('web/'+file)||digest(e.source)!==digest(fs.readFileSync('web/'+file)))continue;
    result.push({file,sha:digest(e.source),blocks:e.functions.map(f=>f.ranges.map(r=>[r.startOffset,r.endOffset,r.count>0?1:0]))});
   }
   if(result.length&&!process.argv.includes('--before'))fs.writeFileSync((process.env.CROWNVALE_AUDIT==='28'?'qa/v8-28/':'qa/v8-27/')+path.basename(process.argv[1])+'-'+(seq++)+'.json',JSON.stringify(result));
  }
  async function cover(page){
   if(active.has(page))return page;
   active.add(page);
   await page.coverage.startJSCoverage({resetOnNavigation:false});
   wrap(page,'reload',async(f,args)=>{
    await flush(page);
    await page.coverage.startJSCoverage({resetOnNavigation:false});
    active.add(page);
    return f(...args);
   });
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


