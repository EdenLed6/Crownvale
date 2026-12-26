'use strict';
// Offline build step only. No recorded inputs. Four nine-second beds for the existing crossfader.
// node tools/weather13.cjs <absolute path to @breezystack/lamejs 1.2.7 dist/lamejs.js> <output.mp3>
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const rate=44100,size=rate*9;
function bed(id){
 let seed=1357911+id*947,low=0,mid=0,slow=0,air=0,crackle=0,drop=0,surge=0;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const y=new Float64Array(size);
 for(let i=0;i<size;i++){
  const white=2*rand()-1,t=i/rate;
  low+=(white-low)*.024;slow+=(white-slow)*.004;mid+=(white-mid)*.27;air+=(white-air)*.63;
  surge+=(rand()-.5-surge)*.00018;
  if(rand()<[.004,.0003,.0007,.00008][id])drop=rand()**3;
  if(rand()<.00021)crackle=rand();
  drop*=.994;crackle*=.99982;
  const breeze=(low-slow)*(.75+.19*Math.sin(t*1.75)+Math.min(.35,Math.abs(surge)*65));
  if(id===0)y[i]=.72*mid+.2*breeze+(air-mid)*(.24+.95*drop);
  if(id===1)y[i]=breeze*.65+(mid-low)*(.06+.22*crackle)+.45*drop*(air-mid);
  if(id===2)y[i]=breeze+(air-mid)*(.09+.54*crackle+.8*drop);
  if(id===3)y[i]=2*slow+1.1*breeze+.05*mid+.09*drop*(air-mid);
 }
 const rms=Math.sqrt(y.reduce((a,b)=>a+b*b,0)/size);
 const gain=[.044,.029,.036,.042][id]/rms;
 return Int16Array.from(y,(a,i)=>Math.round(32767*.65*Math.tanh(a*gain/.65)*Math.min(1,i/5000,(size-i-1)/5000)));
}
(async()=>{
 const {Mp3Encoder}=await import(pathToFileURL(path.resolve(process.argv[2])));
 const encoder=new Mp3Encoder(1,rate,64),chunks=[];
 for(let k=0;k<4;k++){
  const block=bed(k);
  for(let i=0;i<size;i+=1152)chunks.push(Buffer.from(encoder.encodeBuffer(block.subarray(i,i+1152))));
 }
 chunks.push(Buffer.from(encoder.flush()));
 const audio=Buffer.concat(chunks);
 if(audio.length<275000||audio.length>310000)throw Error('Unexpected payload');
 fs.writeFileSync(process.argv[3],audio);
 console.log(require('node:crypto').createHash('sha256').update(audio).digest('hex'));
})();
