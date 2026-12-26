'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url');
const {spawnSync}=require('node:child_process');
const cwd=path.resolve(__dirname,'..');
const md=fs.readFileSync(path.join(cwd,'docs/Rights-12.0.md'),'utf8');
const policy=fs.readFileSync(path.join(cwd,'store/PRIVACY.html'),'utf8');
assert(!/[\u2013\u2014]/.test(md+policy));
let internal=0,external=0;
for(const [,link] of md.matchAll(/\]\(([^)]+)\)/g)){
 if(link.startsWith('https:')){new URL(link);external++;continue}
 const [file,line]=link.split('#L'),p=path.resolve(cwd,'docs',file);
 assert(fs.existsSync(p),link);
 if(line)assert(Number(line)>0&&Number(line)<=fs.readFileSync(p,'utf8').split('\n').length,link);
 internal++;
}
console.log('PASS local report references',internal,'external URL syntax',external);
const profile=fs.readFileSync(path.join(cwd,'web/guide.js'),'utf8');
assert.match(profile,/Offline guest/);
assert.match(profile,/Keep them private/);
assert(!/Crownvale store listing/.test(profile));
assert.match(policy,/offline test APK/);
assert(!/3\.0|in the Crownvale Google Play listing/.test(policy));
const expected=JSON.parse(fs.readFileSync(path.join(cwd,'qa/rights12-inventory.json'),'utf8'));
assert.equal(expected.counts.notices,3);assert.equal(expected.counts.dependencies,3);
assert.equal(expected.counts.tracks,16);
assert.equal(expected.counts.likelyMatches,15);
assert.deepEqual(expected.unmatchedTracks,['seasonair.mp3']);
assert.deepEqual(expected.textReview.reviewText,[]);
assert.equal(expected.additionalInventory.filter(item=>/store\/(?:v\d+\/)?\d+.*\.png/.test(item.file)).length,72);
console.log('PASS exact expected gaps and archived screenshot counts');
const result=spawnSync(process.execPath,['tools/rights12.cjs','--web',path.join(cwd,'store')],{cwd,encoding:'utf8'});
assert.notEqual(result.status,0);assert.match(result.stderr,/Directories in web require manual classification|Staged file list differs/);
console.log('PASS declined unrelated asset directory');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true});
  const errors=[],urls=[];
  page.on('pageerror',err=>errors.push(err.message));page.on('request',req=>urls.push(req.url()));
  const url=pathToFileURL(path.join(cwd,'store/PRIVACY.html')).href;
  await page.goto(url);
  for(const [width,height] of [[320,568],[390,844],[844,390]]){
   await page.setViewportSize({width,height});
   const result=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,headers:document.querySelectorAll('h2').length,body:document.body.innerText}));
   assert.equal(result.overflow,false);assert.equal(result.headers,4);
   for(const match of ['12.0','240','clipboard','transfer code','Android Settings','Delete events','private channel'])assert(result.body.includes(match),match);
   console.log('PASS policy text, layout',width,height);
  }
  assert.deepEqual(errors,[]);assert.deepEqual(urls,[url]);
  console.log('PASS no external page requests');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
