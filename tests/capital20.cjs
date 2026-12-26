'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),sharp=require('sharp');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 const error=[];p.on('pageerror',e=>error.push(e.message));
 const shot=name=>p.screenshot({path:'qa/v2-'+name+'.png',animations:'disabled'});
 try{
  await p.goto(require('node:url').pathToFileURL(require('path').resolve('Crownvale.html')).href);
  await p.evaluate(()=>document.fonts.ready);
  const result=await p.evaluate(()=>{
   const s=state=fresh();
   Object.assign(s,{chapter:10,boss:true,xp:245000,blade:8,coat:8,districts:Object.keys(districts),steel:99999,...cost(50000,50000,50000,50000)});
   for(const book of s.saga.books.slice(0,10))Object.assign(book,{story:8,choice:1,bond:[0,1],city:[0,1,2,3]});
   s.town[0].l=11;
   for(const [n,b] of s.town.entries())if(n){b.l=4+n;b.paint=n%4}
   const plots=[];
   for(let z=-15;z<=18;z+=4)for(let x=-19;x<21;x+=4)if(!plot(s,x,z))plots.push([x,z]);
   plots.sort(([x,z],[u,v])=>Math.hypot(x,z)-Math.hypot(u,v));
   let i=0;
   for(const k of ['forge','academy','garden','range','tavern','abbey','mill','lodge','council','granary','stable',...buildingOrder])if(!lvl(s,k)){
    const [x,z]=plots.shift();if(!construct(s,k,x,z))throw Error(k);
    const n=s.town.at(-1);n.l=3+i%9;n.paint=[2,1,3,0,0][i%5];i++;
   }
   for(let z=-15;z<17;z++)for(let x=-16;x<18;x++){
    if((x-1)%4===0||(z-3)%4===0)markPlot(s,x,z,'road');
    else if(Math.abs(z)%4===0&&(x+2)%4===0)markPlot(s,x,z,(z+x)%3?'lamp':'flag');
   }
   s.wood=482;s.stone=395;s.food=256;s.gold=78;s.steel=19;
   s.domain.known=studies.filter(q=>q.n<13).map(q=>q.id);
   recenter(1,1);changeZoom(.71);refresh();animateWorld(1);
   return [distinctPlans(s),s.town.length,s.trim.length,checkSave(s)];
  });
  assert.equal(result[0],36);assert(result[3]);await shot('capital');
  await p.reload();assert(await p.evaluate('distinctPlans(state)===36&&state.domain.known.length===78'));
  await p.evaluate('action("sagas")');await shot('arc');
  await p.evaluate('action("sagaAtlas")');await shot('atlas');
  await p.evaluate('action("realm")');await shot('tiers');assert.deepEqual(error,[]);
  const parts=await Promise.all(['capital','arc','tiers'].map(async(n,i)=>({input:await sharp('qa/v2-'+n+'.png').resize(360,780).png().toBuffer(),left:i*366,top:0})));
  await sharp({create:{width:1092,height:780,channels:3,background:'#171722'}}).composite(parts).png().toFile('qa/Empire.png');
  console.log('PASS staged city, all types, chapter 81, 78 discoveries, reload',result);
 }finally{await b.close()}
})();
