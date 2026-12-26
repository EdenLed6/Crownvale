const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const root=path.resolve(__dirname,'../web');
const types={mp3:'audio/mpeg',html:'text/html',css:'text/css',js:'text/javascript',png:'image/png',webp:'image/webp',txt:'text/plain',woff2:'font/woff2',webmanifest:'application/manifest+json'};
function create(){
 return http.createServer((req,res)=>{
  let file=req.url.split('?')[0].slice(1)||'index.html';
  if(!/^[a-z0-9-]+(?:\.min)?\.[a-z0-9]+$/i.test(file)||!fs.existsSync(path.join(root,file))){res.writeHead(404);res.end();return}
  res.setHeader('Content-Type',types[file.split('.').pop()]||'application/octet-stream');
  res.setHeader('Cache-Control','no-cache');fs.createReadStream(path.join(root,file)).pipe(res);
 });
}
module.exports=create;
if(require.main===module){
 const lan=process.argv.includes('--phone');
 create().listen(8097,lan?'0.0.0.0':'127.0.0.1',()=>{
  console.log('http://127.0.0.1:8097');
  if(lan)for(const a of Object.values(os.networkInterfaces()).flat())if(!a.internal&&a.family==='IPv4')console.log('http://'+a.address+':8097');
 });
}
