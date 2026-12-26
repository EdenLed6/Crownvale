'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const java=fs.readFileSync('android/RealmActivity.java','utf8');
const policy=java.match(/String POLICY = "([^"]+)"/)?.[1];
assert(policy,'Android content security policy');
for(const term of ["default-src 'none'","script-src 'self'","frame-src 'none'","base-uri 'none'","object-src 'none'","form-action 'none'"])assert(policy.split('; ').includes(term),term);
assert(!java.includes('setWebContentsDebuggingEnabled(true)'));
for(const term of ['setBlockNetworkLoads(true)','setAllowContentAccess(false)','setAllowFileAccess(false)','setAllowUniversalAccessFromFileURLs(false)','request.isForMainFrame()','"Content-Security-Policy", POLICY','removeJavascriptInterface("CrownStorage")','"GET".equals(request.getMethod())'])assert(java.includes(term),term);
assert(!/uses-permission|debuggable="true"/.test(fs.readFileSync('android/AndroidManifest.xml','utf8')));
(async()=>{
 const server=require('./serve.cjs')().listen(0,'127.0.0.1');
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await b.newPage({viewport:{width:360,height:780},serviceWorkers:'block'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const origin='http://127.0.0.1:'+server.address().port;
  await page.addInitScript(()=>{window.violations=[];document.addEventListener('securitypolicyviolation',e=>violations.push(e.violatedDirective))});
  await page.route('**/*',async route=>{
   const url=new URL(route.request().url());
   if(url.origin!==origin){errors.push('Unexpected network '+url.origin);return route.abort()}
   if(!route.request().isNavigationRequest())return route.continue();
   const response=await route.fetch();
   await route.fulfill({response,headers:{...response.headers(),'content-security-policy':policy}});
  });
  await page.goto(origin+'/index.html');
  await page.waitForSelector('[data-do=bag]',{timeout:6000});
  await page.evaluate(()=>{craftCatalog();craftCatalog('filter-2');closePanel();heroPanel();closePanel();archivePanel();save()});
  assert.deepEqual(await page.evaluate(()=>violations),[]);
  assert.deepEqual(errors,[]);
  console.log('PASS Android bridge restrictions and CSP compatibility with boot, equipment, records and save');
 }finally{await b.close();server.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

