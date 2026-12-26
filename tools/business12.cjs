'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const close=(a,b)=>assert(Math.abs(a-b)<1e-7, a+' versus '+b);
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try {
  const p=await browser.newPage({viewport:{width:1280,height:860},acceptDownloads:true});
  const source=pathToFileURL(path.resolve('docs/Business-12.0.html')).href;
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',req=>{if(req.url()!==source)errors.push(req.url())});
  await p.context().setOffline(true);await p.goto(source);
  const plan=name=>p.locator('[data-plan="'+name+'"]').click();
  const edit=(key,v)=>p.locator('#'+key).fill(String(v));
  const data=()=>p.evaluate(()=>Object.fromEntries(csv));
  const rows=[];
  for(const name of ['base','stress','organic','upside']){
   await plan(name);const r=await data();
   close(r['Gross purchases']-r.Refunds-r['Included tax after refunds']-r['Platform fees'],r['Net receipts']);
   close(r['Net receipts']-r['Active service cost']-r['Paid acquisition']-r['Fixed costs'],r['Monthly result']);
   close(r['Margin / starter']*r['First opens / month']-r['Fixed costs'],r['Monthly result']);
   const n=r['Monthly break-even first opens'];
   if(n===null)assert(r['Margin / starter']<=0);
   else {
    assert(n*r['Margin / starter']>=r['Fixed costs']);
    assert((n-1)*r['Margin / starter']<r['Fixed costs']);
   }
   rows.push([name,r['Gross purchases'],r['Monthly result'],n]);
  }
  const mixed={starts:1000,paid:25,cpa:.5,service:.1,m2:50,m3:25,armReach:100,armBuy:20,armPrice:6,townReach:25,townBuy:40,townPrice:12,storyReach:0,tax:20,fee:15,refund:10,people:250,infra:50,ops:200,setup:1460};
  for(const [key,value] of Object.entries(mixed))await edit(key,value);
  const r=await data();
  for(const [k,v] of Object.entries({'Gross purchases':2400,Refunds:240,'Included tax after refunds':360,'Platform fees':270,'Net receipts':1530,'Active service cost':175,'Paid acquisition':125,'Monthly result':730,'Monthly break-even first opens':407,'Upfront recovery (months)':2}))close(r[k],v);
  assert.equal(await p.locator('#result').innerText(),'$730.00');
  const [file]=await Promise.all([p.waitForEvent('download'),p.locator('#save').click()]);
  const text=fs.readFileSync(await file.path(),'utf8');assert.match(text,/"Scenario",custom/);assert.match(text,/"Monthly result",730/);assert.match(text,/"Heraldry set orders",200/);assert(!/Infinity|NaN|undefined/.test(text));
  const boundary=await p.evaluate(()=>compute({...base,starts:100,paid:0,service:0,armPrice:.57,armReach:100,armBuy:100,
    townReach:0,storyReach:0,tax:0,fee:0,refund:0,people:57,ops:0,infra:0}));
  assert.equal(boundary.breakEven,100,'57 cents * 100 covers $57 exactly');
  assert.equal(boundary.profit,0);
  const comparisons=await p.evaluate(()=>{
   const organic=plans.organic;
   const premium={...organic,armReach:0,townReach:0,storyReach:20,storyPrice:5.99};
   return {
    fees:[15,25,30].map(fee=>compute({...organic,fee}).breakEven),
    heraldry:compute({...organic,townReach:0,storyReach:0}).breakEven,
    below:compute({...premium,storyBuy:14.83}).profit,
    above:compute({...premium,storyBuy:14.84}).profit
   };
  });
  assert.deepEqual(comparisons.fees,[44421,51691,56298]);
  assert.equal(comparisons.heraldry,165054);
  assert(comparisons.below<0&&comparisons.above>=0);
  for(const [key,val] of [['starts',0],['fee',100],['refund',100]]){
   await plan('base');await edit(key,val);const edge=await data();
   assert.equal(edge['Net receipts'],0);assert(edge['Monthly result']<0);
   assert(!/Infinity|NaN|undefined/.test(await p.locator('body').innerText()));
  }
  for(const [key,val] of [['fee',101],['starts',-1],['starts',2.5],['townPrice','']]){
   await plan('base');await edit(key,val);
   assert.equal(await dataOrNull(p),null);
   assert(await p.locator('#save').isDisabled());assert.equal(await p.locator('#lines').innerText(),'');
  }
  await plan('base');
  for(const [width,height] of [[320,568],[390,844],[568,320],[1280,860]]){
   await p.setViewportSize({width,height});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow '+width);
   const last=p.locator('#setup');await last.scrollIntoViewIfNeeded();
   assert(await p.evaluate(()=>[...document.querySelectorAll('button,input')].every(el=>el.offsetHeight>=44)));
   if(width<790){
    const back=p.locator('a[href="#result"]');
    assert.equal(await back.count(),1,'Missing mobile return to results');
    await back.click();assert(await p.evaluate(()=>by('result').getBoundingClientRect().top>=0&&by('result').getBoundingClientRect().bottom<innerHeight));
   }
   if(process.argv.includes('--shots')&&(width===390||width===1280)){
    await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:'qa/business12-'+width+'.png',fullPage:true});
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS offline scenarios, arithmetic, CSV, edge cases, 4 layouts',JSON.stringify(rows));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
async function dataOrNull(p){return p.evaluate(()=>csv)}

