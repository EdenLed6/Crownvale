'use strict';
// Run from the workspace, optionally pointing at an extracted APK's web directory.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const args=process.argv.slice(2);
const flag=(name,fallback)=>{
 const i=args.indexOf(name);
 if(i===-1)return fallback;
 assert(args[i+1]&&!args[i+1].startsWith('--'),'Missing value '+name);
 return args[i+1];
};
const web=path.resolve(flag('--web','web'));
const extras=flag('--audio-source','');
const report=flag('--report','qa/rights12-inventory.json');
const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const clean=s=>s.replace(/\r/g,'').trim();
const read=file=>clean(fs.readFileSync(path.join(web,file),'utf8'));
const files=dir=>fs.readdirSync(dir,{withFileTypes:true}).filter(d=>d.isFile()).map(d=>d.name).sort();
const row=(dir,file)=>({file,bytes:fs.statSync(path.join(dir,file)).size,sha256:hash(path.join(dir,file))});
const known={
 'three.min.js':['MIT','THREE-LICENSE.txt','170c6789f43217c96b3170f4b42fafe135de7f7cd48497a4218f9757ee1d49fa','https://raw.githubusercontent.com/mrdoob/three.js/r160/build/three.min.js'],
 'cinzel.woff2':['OFL-1.1','cinzel-LICENSE.txt','8efa224fe70fef188a39c095e218b81fd31061809f2752537e33a9ec7b9c2263','https://fonts.gstatic.com/s/cinzel/v26/8vIU7ww63mVu7gtR-kwKxNvkNOjw-jHgfY3lDQ.woff2'],
 'nunito.woff2':['OFL-1.1','nunito-LICENSE.txt','fa89300b9bbb3bd0f60d6991aa055965d98e2ccca27bf8688fe0c39cdc796846','https://fonts.gstatic.com/s/nunito/v32/XRXI3I6Li01BKofiOc5wtlZ2di8HDFwmdTQ3jw.woff2']
};
const notices={
 'THREE-LICENSE.txt':'852e0e8699169bf9f6fdc6bda3e682d078dcbc738b5d33e74df594721bff271d',
 'cinzel-LICENSE.txt':'f5a242cf68ad6ebd0603b3359a74c593ca080318a681035be5296ba2c6b04ae6',
 'nunito-LICENSE.txt':'40991bfa02ac620aae16dc527f3c47765a25e43f270d4c301ee6ab663a8d9015'
};
function describe(file){
 if(Object.hasOwn(known,file)){
  const [license,notice,expected,source]=known[file];
  assert.equal(hash(path.join(web,file)),expected,'Publisher file mismatch '+file);
  return {category:'dependency',license,notice,source};
 }
 if(Object.hasOwn(notices,file))return {category:'license'};
 if(file.endsWith('.mp3'))return {category:'sound'};
 if(file==='splash.webp')return {category:'matched artwork pending ownership',source:'store/feature.png'};
 if(file==='icon.png'||file==='small.png')return {category:'vector export',source:'store/icon.svg'};
 if(/\.(js|css|webmanifest|html)$/.test(file))return {category:'project source or generated code pending owner review'};
 throw Error('Classify new asset '+file);
}
// Compare 50 ms energy and 1 ms means of the project's recordings locally. Output contains no audio.
function wavBins(file){
 const b=fs.readFileSync(file);
 assert.equal(b.toString('ascii',0,4),'RIFF',file);
 assert.equal(b.toString('ascii',8,12),'WAVE',file);
 const channels=b.readUInt16LE(22),rate=b.readUInt32LE(24);
 assert.equal(b.readUInt16LE(20),1);assert.equal(b.readUInt16LE(34),16);
 let p=12;
 while(p<b.length-8&&b.toString('ascii',p,p+4)!=='data'){
  const len=b.readUInt32LE(p+4);p+=8+len+(len&1);
 }
 const bytes=b.readUInt32LE(p+4);
 assert(bytes>0&&p+8+bytes<=b.length);
 const bins=[],interval=Math.round(rate*.05);
 for(let base=p+8;base+interval*channels*2<=b.length;base+=interval*channels*2){
  let x=0,xx=0,y=0,yy=0;
  for(let i=0;i<interval;i++){
   const offset=base+i*channels*2;
   const left=b.readInt16LE(offset),right=channels===2?b.readInt16LE(offset+2):left;
   xx+=left*left;yy+=(left+right)*(left+right);
   x+=left;y+=left+right;
   if(i%48===47){bins.push(x,y);x=y=0}
  }
  bins.push(Math.sqrt(xx),Math.sqrt(yy));
 }
 assert.equal(rate,48000);
 return bins;
}
function similarity(a,b){
 let best=-1;
 for(let lag=-3;lag<=3;lag++){
  const start=Math.max(0,-lag),n=Math.min(a.length,b.length-lag)-start;
  if(n<50)continue;
  let x=0,y=0,xx=0,yy=0,xy=0;
  for(let i=start;i<start+n;i++){const u=a[i],v=b[i+lag];x+=u;y+=v;xx+=u*u;yy+=v*v;xy+=u*v}
  const denom=Math.sqrt((n*xx-x*x)*(n*yy-y*y));
  if(denom>0)best=Math.max(best,(n*xy-x*y)/denom);
 }
 return best;
}
const originals=[];
for(const dir of ['audio-originals',...(extras?[extras]:[])]){
 for(const name of files(dir).filter(f=>/^music-.*\.wav$/.test(f))){
  const data=name.replace(/\.wav$/,'.dat');
  originals.push({...row(dir,name),sidecar:row(dir,data),location:dir==='audio-originals'?'audio-originals':'supplemental',bins:wavBins(path.join(dir,name))});
 }
}
async function matchAudio(tracks){
 const {chromium}=require('playwright');
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const page=await browser.newPage();
  for(const track of tracks){
   const clip=fs.readFileSync(path.join(web,track.file)).toString('base64');
   const samples=await page.evaluate(async data=>{
    const audio=new OfflineAudioContext(2,1,48000);
    const decoded=await audio.decodeAudioData(Uint8Array.from(atob(data),ch=>ch.charCodeAt(0)).buffer);
    const channel=decoded.getChannelData(0),bins=[],size=Math.round(decoded.sampleRate*.05);
    for(let i=0;i+size<=channel.length;i+=size){
     let sum=0,x=0;for(let k=0;k<size;k++){
      const v=channel[i+k];sum+=v*v;x+=v;
      if(k%48===47){bins.push(x);x=0}
     }
     bins.push(Math.sqrt(sum));
    }
    return bins;
   },clip);
   const energy=samples.filter((v,i)=>i%51===50),means=samples.filter((v,i)=>i%51!==50);
   const ranked=originals.map(({file,bins})=>{
    const scores=[0,1].flatMap(k=>{
     const source=bins.filter((v,i)=>i%2===k);
     const signal=source.filter((v,i)=>i%51!==50);
     // The four weather bands can have different gain. Require a match for every band.
     const bands=track.file==='seasonair.mp3'?[0,9000,18000,27000].map(start=>similarity(means.slice(start+650,start+8300),signal.slice(start+650,start+8300))):[];
     return [similarity(energy,source.filter((v,i)=>i%51===50)),similarity(means,signal),bands.length?Math.min(...bands):-1];
    });
    return {file,r:Math.max(...scores)};
   }).sort((a,b)=>b.r-a.r);
   const [first,runner]=ranked;
   track.correlation=Number(first.r.toFixed(4));
   track.runnerUp=Number(runner.r.toFixed(4));
   track.likelySource=first.r>.93&&first.r-runner.r>.08?first.file:null;
  }
 }finally{await browser.close()}
}
async function main(){
 assert.equal(files(web).length,fs.readdirSync(web).length,'Directories in web require manual classification');
 assert.deepEqual(files(web),files('web'),'Staged file list differs from workspace');
 const inventory=files(web).map(file=>({...row(web,file),...describe(file)}));
 if(web!==path.resolve('web'))for(const item of inventory)assert.equal(item.sha256,hash(path.join('web',item.file)),item.file);
 const guide=read('guide.js').match(/function showLicenses\(\).*?textContent=("(?:\\.|[^"\\])*")/);
 assert(guide,'Missing credits text');
 const visible=clean(JSON.parse(guide[1]));
 for(const file of Object.keys(known))assert(inventory.some(item=>item.file===file),'Missing dependency '+file);
 for(const [file,digest] of Object.entries(notices)){
  assert.equal(hash(path.join(web,file)),digest,'Changed notice '+file);
  assert(visible.includes(read(file)),'Missing bundled notice '+file);
 }
 assert.equal(hash('store/icon.png'),hash(path.join(web,'icon.png')));
 const sharp=require('sharp');
 const [art,splash]=await Promise.all(['store/feature.png',path.join(web,'splash.webp')].map(file=>sharp(file).raw().toBuffer({resolveWithObject:true})));
 assert.deepEqual(art.info,splash.info,'Splash geometry differs from store art');
 const splashError=art.data.reduce((sum,v,i)=>sum+Math.abs(v-splash.data[i]),0)/art.data.length;
 assert(splashError<5,'Review splash source');
 const content=inventory.filter(x=>/\.(html|js|css|webmanifest)$/.test(x.file)&&x.file!=='three.min.js');
 const referenceNames=/\b(Baldur|Skyrim|MapleStory|Ikariam|Last Day on Earth|Age of (Mythology|Empires)|Bethesda|Dungeons (and|&) Dragons|Binding of Isaac|Elder Scrolls|Hytale)\b/i;
 const reviewText=content.filter(x=>referenceNames.test(read(x.file))).map(x=>x.file);
 const urlRoots=[...new Set(content.flatMap(x=>read(x.file).match(/https?:\/\/[a-zA-Z0-9._-]+/g)||[]))].sort();
 const assets=['store/icon.svg','store/icon.png','store/feature.svg','store/feature.png','store/landscape.cjs','store/render.cjs','android/res/drawable/crown.xml','android/res/values/theme.xml',...files('store').filter(f=>/^\d+.*\.png$/.test(f)).map(f=>'store/'+f)];
 for(const dir of fs.readdirSync('store',{withFileTypes:true}).filter(d=>d.isDirectory()&&/^v\d+$/.test(d.name))){
  const folder='store/'+dir.name;
  assets.push(...files(folder).filter(f=>f.endsWith('.png')).map(f=>folder+'/'+f));
 }
 const tracks=inventory.filter(x=>x.category==='sound');
 await matchAudio(tracks);
 const matched=tracks.filter(t=>t.likelySource);
 const residual=originals.filter(o=>!matched.some(t=>t.likelySource===o.file)).map(o=>o.file);
 const audit={scope:'File identity and local source association only. No license grant or legal clearance inferred.',counts:{assets:inventory.length,dependencies:Object.keys(known).length,notices:Object.keys(notices).length,tracks:tracks.length,likelyMatches:matched.length},unmatchedTracks:tracks.filter(t=>!t.likelySource).map(t=>t.file),unusedSources:residual,originals:originals.map(({bins,...meta})=>meta),additionalInventory:assets.map(file=>row('.',file)),inventory};
 audit.splashMeanAbsoluteError=splashError;
 audit.textReview={reviewText,urlRoots};
 fs.writeFileSync(report,JSON.stringify(audit,null,2)+'\n');
 console.log('PASS asset inventory, upstream digests and complete bundled notices',audit.counts);
 console.log('Unmatched tracks',audit.unmatchedTracks,'Unused source candidates',residual);
}
main().catch(e=>{console.error(e);process.exitCode=1});
