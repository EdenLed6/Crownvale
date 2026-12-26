'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 page.setDefaultTimeout(5000);
 const errors=[],ev=s=>page.evaluate(s),tap=k=>page.locator('[data-do="'+k+'"]:visible').last().tap();
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const photo=async name=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/fieldbook5-'+name+'.png'})};
 const metrics=await page.evaluate(()=>{
  const check=(v,m)=>{if(!v)throw Error(m)};
  const result=[];
  for(let policy=0;policy<4;policy++){
   const s=fresh();s.chapter=10;s.outlands=Array(20).fill(0);s.echo43=blankEcho43();s.echo43.log.push(0);s.outlands[0]++;
   const counts=Array(9).fill(0);
   for(let n=0;n<365;n++){
    const offers=freshRoutes43(s);
    const kinds=new Set(offers.flatMap(o=>craftsHere5(o.land,s.outlands[o.land])));
    counts[kinds.size]++;
    check(offers.length===3,'too few offers');
    const i=offers[policy===3?n%3:policy].land,run=s.outlands[i],tier=1+(n%5),[k,v]=craftsHere5(i,run);
    const j=s.journey={hp:100,grid:[1],fog:[1],nodes:[],tier,expanse:i,front43:{mode:k,paid:true},season5:{kind:v-4,paid:true},cleared:true};
    s.outlands[i]++;check(JSON.stringify(offers)===JSON.stringify(freshRoutes43(s)),'changed before return');
    const before=s.xp;check(!grade5(s,j,true)&&before===s.xp,'death');
    recordEcho43(s,j,false);grade5(s,j,false);s.journey=null;
    check(validShelf5(s)&&s.xp-before<=110,'grade');
   }
   check(s.fieldbook5.last.length===16&&s.outlands.every(Boolean),'locations');
   check(s.fieldbook5.stars.every(Boolean),'one activity never offered');
   s.stories5={decisions:[1,2,1,2,1,2,1],ferry:[],wax:[]};
   s.echo43.record=Array.from({length:36},(_,k)=>2*k);
   check(String(guildCount5(s))==='6,7,8','21 activities');
   check(!validShelf5({...s,fieldbook5:{stars:Array(8).fill(4),last:[0]}}),'invalid stars');
   check(!counts[2],'all 3 routes offer the same pair');
   result.push({policy,counts,stars:s.fieldbook5.stars});
  }
  return result;
 });
 await ev('state=fresh();state.chapter=2;refresh();questPanel()');
 await page.locator('.fieldbook5 summary').tap();
 assert.equal(await page.locator('.fieldbook5>div:visible').count(),8);
 await page.locator('.fieldbook5').evaluate(el=>el.scrollIntoView({block:'center'}));
 assert.equal(await ev('getComputedStyle(modal.querySelector(".fieldbook5 summary")).color'), 'rgb(255, 237, 193)');
 await photo('log');
 assert.deepEqual(errors,[]);
 console.log('PASS 1460 offer cycles, all 21 activities and death/grade limits',JSON.stringify(metrics));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
