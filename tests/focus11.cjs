'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const ev=x=>p.evaluate(x),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap({timeout:4000});
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 await ev('state=fresh();state.sound=false;state.chapter=2;refresh();worldAtlas()');
 await tap('find11');await tap('purpose11:tale');await tap('see11:land:0');
 const title=await ev('tales11[0][0]');
 assert.equal(await ev("modal.querySelector('.atlasScroll91 strong').textContent"),title);
 await tap('venture');
 assert.match(await p.locator('.roadAim41').innerText(),/pennant/i);
 await tap('walkRoad');await ev("if(state.journey.road)tickRoad(10);fieldHUD()");
 assert.match(await p.locator('#taskLine').innerText(),/pennant/i);
 await ev(`(()=>{const j=state.journey;Object.assign(j,fieldPoint(j.tale11.cells[0]));fieldHUD();useTale11(state,j,0)})()`);
 await p.locator('[data-tale11="0"]').tap();
 await ev("save()");
 await p.reload();
 await p.waitForFunction('!!state.journey?.tale11');
 await ev('closePanel();fieldHUD()');
 assert.match(await p.locator('#taskLine').innerText(),/amber|blue/i);
 const result=await ev(`(()=>{
  const j=state.journey,before=state.xp;
  for(const k of [1,2,3]){
   Object.assign(j,fieldPoint(j.tale11.cells[k]));
   if(!taleAct11(state,k,k===3?1:0))throw Error('lead '+k);
  }
  const xp=state.xp;homecoming(false);
  return [modal.innerText,state.xp-xp,!!restore()?.tales11?.[0],restore().xp-before,modal.querySelector('.endStats span:last-child').textContent];
 })()`);
 assert(result[0].toLowerCase().includes(title.toLowerCase())&&/30 XP/.test(result[0]),result[0]);
 assert.deepEqual(result.slice(1),[0,true,30,'+30 XP']);
 await ev("closePanel();questPanel()");
 await p.locator('.taleArchive11 summary').tap();
 const ratios=await p.locator('.taleArchive11').evaluate(el=>{
  const lum=s=>s.match(/[\d.]+/g).slice(0,3).reduce((v,x,k)=>{
   const n=Number(x)/255;
   return v+[.2126,.7152,.0722][k]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
  },.05);
  const bg=lum(getComputedStyle(el).backgroundColor);
  return [...el.querySelectorAll('summary,small,.taleLine11')].map(node=>{
   const fg=lum(getComputedStyle(node).color);return Math.max(bg/fg,fg/bg);
  });
 });
 assert(ratios.length>=3&&ratios.every(v=>v>=4.5),'Frontier tales contrast '+ratios);
 assert.deepEqual(errors,[]);console.log('PASS selected tale stays primary through road, arrival, reload, clues and settled return');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
