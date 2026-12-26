const fs=require('fs'),sharp=require('sharp'),dir='D:/Crownvale-Releases/14.0/UX-Audit/frames/';
(async()=>{let width=+process.argv[2],cols=+process.argv[3],arr=process.argv.slice(4),files=fs.readdirSync(dir),pieces=[],top=0;for(let j=0;j<arr.length;j+=cols){let h=0;for(const [i,a]of arr.slice(j,j+cols).entries()){
let filename=files.find(f=>f.startsWith(a+'-')&&f.endsWith('png'));if(!filename)throw Error('missing '+a);let {data,info}=await sharp(dir+filename).resize(width).png().toBuffer({resolveWithObject:true});pieces.push({input:data,left:i*(width+3),top});h=Math.max(h,info.height)}top+=h+4}
await sharp({create:{width:cols*(width+3),height:top,channels:3,background:'#ddd'}}).composite(pieces).png().toFile(__dirname+'/overview.png')})()
