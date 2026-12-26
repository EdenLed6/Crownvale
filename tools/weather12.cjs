'use strict';
// Compare the supplied weather clip to local originals at independent offsets.
// Output contains statistical evidence only. No audio is exported.
const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const p=await b.newPage();
  const decode=file=>p.evaluate(async data=>{
   const ac=new OfflineAudioContext(1,8000,8000);
   const audio=await ac.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer);
   const a=audio.getChannelData(0),b=audio.numberOfChannels===1?a:audio.getChannelData(1);
   const out=[];for(let i=0;i+7<a.length;i+=8){
    let v=0;for(let k=i;k<i+8;k++)v+=a[k]+b[k];
    out.push(v);
   }
   return out;
  },fs.readFileSync(file).toString('base64'));
  const target=await decode('web/seasonair.mp3');
  const candidates=fs.readdirSync('audio-originals').filter(n=>n.endsWith('.wav'));
  function match(a,b,start){
   let best=-1,at=0;
   for(let offset=0;offset<b.length-384;offset++){
    let xy=0,xx=0,yy=0;
    for(let j=0;j<384;j++){
     const x=a[start+j],y=b[offset+j];
     xy+=x*y;xx+=x*x;yy+=y*y;
    }
    const r=xy/Math.sqrt(xx*yy);
    if(r>best){best=r;at=offset}
   }
   return [at,+best.toFixed(3)];
  }
  const origins=[900,4500,9950,13500,19300,22500,28500,32500];
  const rows=[];
  for(const name of candidates){
   const src=await decode('audio-originals/'+name);
   const pairs=origins.map(t=>match(target,src,t));
   rows.push({name,pairs,mean:pairs.reduce((a,r)=>a+r[1],0)/pairs.length});
  }
  console.log(JSON.stringify({origins,rows:rows.sort((a,b)=>b.mean-a.mean)}));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

