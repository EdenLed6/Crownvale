const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:393,height:801},isMobile:true,hasTouch:true});
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await require('./classic16.cjs')(p);
  await p.evaluate(()=>{give(state,cost(32,30,43,30));action('plan:mill');action('put');action('claim');action('plan:garden');action('put');clearConstruction();animateWorld(1)});
  for(const h of [1.2,.55,1.6]){
   const xy=await p.evaluate(h=>{closePanel();const v=state.town[6];return screenAt(v.x,h,v.z)},h);
   await p.touchscreen.tap(...xy);
   assert.equal(await p.locator('h2').first().textContent({timeout:1800}),'Herb garden','One tap on a building must open only its own controls');
  }
  console.log('PASS single tap on garden roof, canopy and base opens only its own panel');
 }finally{await b.close()}
})();
