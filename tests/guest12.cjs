'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await b.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const ev=s=>page.evaluate(s);
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await ev("state=fresh();state.wood=81;save();refresh()");
  for(const exit of ['records','close','settings']){
   const n=await ev(`(()=>{action('records');$('saveText').value=JSON.stringify({...state,wood:10});action('readSave');if(!loadedVale)throw Error('preview');action('${exit}');action('commitSave');return [state.wood,restore().wood,!!loadedVale]})()`);
   assert.deepEqual(n,[81,81,false],'cancel invalidates pending restore '+exit);
  }
  await ev("action('records')");
  assert.match(await page.locator('#modal').innerText(),/offline guest/i);
  if(process.argv.includes('--shots'))await page.screenshot({path:'qa/guest12.png'});
  const confirm=await ev(`(()=>{
   $('saveText').value=JSON.stringify({...state,wood:32});action('readSave');action('commitSave');action('commitSave');
   return [state.wood,restore().wood,JSON.parse(localStorage.getItem(key+'-backup')).wood]
  })()`);
  assert.deepEqual(confirm,[32,32,81]);assert.deepEqual(errors,[]);
  console.log('PASS guest transfer, cancellation, close, replaced panel, double confirmation, backup');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

