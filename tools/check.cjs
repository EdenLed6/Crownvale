const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:+process.argv[2]||1280,height:+process.argv[3]||800},isMobile:true,hasTouch:true});
 page.on('pageerror',e=>console.error(e));page.on('console',m=>{if(m.type()!=='warning')console.log(m.text().slice(0,240))});
 await page.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 if(process.argv[4])await page.evaluate(process.argv[4]);
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:'tools/view.png'});
 }finally{await browser.close()}
})()
