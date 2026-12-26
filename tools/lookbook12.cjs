'use strict';
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1040,height:1180},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.goto(pathToFileURL(path.resolve(process.argv[2]||'web/index.html')).href);
  const renders=await page.evaluate(async()=>{
   await document.fonts.ready;
   const guest=fresh();
   return [10,22,41,82,0,32,60,120,43,74,125,97,12,2,61,42].map(id=>{
    const p=heroCatalog[id],mesh=sample12(p,guest);
    const c=document.createElement('canvas');c.width=450;c.height=362;
    studio12(mesh,c,p)(p.slot?-.38:.26);
    const ink=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
    if(!ink.some((x,i)=>i%4===3&&x>0))throw Error(p.name);
    mesh.geometry.dispose();
    return {name:p.name,art:c.toDataURL()};
   });
  });
  assert.equal(new Set(renders.map(x=>x.art)).size,16);
  assert.deepEqual(errors,[]);
  const sheet=await browser.newPage({viewport:{width:1040,height:1145}});
  await sheet.setContent(`<!doctype html><style>
  *{box-sizing:border-box}body{margin:0;padding:40px 44px;background:linear-gradient(132deg,#152d35,#0a171f);color:#ffebbe;font:20px Georgia,serif}
  header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #bd9456;padding-bottom:20px;margin-bottom:22px}
  h1{font:42px Georgia;margin:0}small{font:600 14px Arial;color:#c7aa77;text-transform:uppercase;letter-spacing:3px}
  main{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
  figure{margin:0;text-align:center;padding:10px 0 18px;border:1px solid #496069;border-radius:18px;background:radial-gradient(ellipse at 50% 37%,#335263,#162932 70%)}
  img{display:block;width:222px;margin:0 auto 8px;filter:drop-shadow(0 8px 5px #050f1d88)}
  </style><header><h1>The royal armory</h1><small>Crownvale &nbsp; / &nbsp; 12.0</small></header><main>`+
   renders.map(p=>'<figure><img src="'+p.art+'"><figcaption>'+p.name+'</figcaption></figure>').join('')+'</main>');
  await sheet.locator('body').screenshot({path:'qa/Armory-12.png'});
  console.log('PASS 16 distinct in-game model renders from',process.argv[2]||'web/index.html');
 }finally{await browser.close()}
})();
