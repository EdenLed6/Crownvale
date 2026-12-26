'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const source=path.resolve(__dirname,'../web'),dest=path.resolve(__dirname,'GameWeb');
const files=fs.readdirSync(source).filter(f=>!['sw.js','game.webmanifest'].includes(f));
const bytes=f=>fs.readFileSync(path.join(source,f));
const b64=f=>bytes(f).toString('base64');
const policy="default-src 'none'; script-src file:; style-src file: 'unsafe-inline'; font-src data:; img-src file: data: blob:; media-src data: blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
function stage(){
 const out=new Map();
 const clips=Object.fromEntries(files.filter(n=>n.endsWith('.mp3')).map(n=>[n.slice(0,-4),b64(n)]));
 assert(Object.keys(clips).length,'Local score missing');
 for(const f of files){
  if(f.endsWith('.mp3')||f.endsWith('.woff2'))continue;
  if(f==='audio.js'){
   const audio=bytes(f).toString();
   assert(audio.includes('const localClips=null;'),'Audio loader changed');
   out.set(f,audio.replace('const localClips=null;',()=> 'const localClips='+JSON.stringify(clips)+';'));
  }else if(f.endsWith('.css')){
   out.set(f,bytes(f).toString().replace(/url\(([\w-]+\.woff2)\)/g,(_,name)=>'url(data:font/woff2;base64,'+b64(name)+')'));
  }else if(f==='index.html'){
   const html=bytes(f).toString().replace(/<link rel="manifest"[^>]*>/,'')
    .replace('<meta charset="utf-8">','<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="'+policy+'">')
    .replace(/<script>([\s\S]+?)<\/script>/,(_,js)=>{
     out.set('startup.js',js);return '<script src="startup.js"></script>';
    });
   assert(html.includes(policy)&&!html.includes('<script>'),'Index layout changed');
   out.set(f,html);
  }else out.set(f,bytes(f));
 }
 for(const [,name] of out.get('index.html').matchAll(/(?:src|href)="([^"]+)"/g))assert(out.has(name),'Missing local asset '+name);
 fs.mkdirSync(dest,{recursive:true});
 assert(!fs.lstatSync(dest).isSymbolicLink(),'Refusing to follow a staged symlink');
 for(const entry of fs.readdirSync(dest,{withFileTypes:true})){
  assert(entry.isFile(),'Unexpected directory or link in GameWeb');
  if(!out.has(entry.name))throw Error('Stale staged resource. Move it out of GameWeb before packaging: '+entry.name);
 }
 for(const [name,content] of out)fs.writeFileSync(path.join(dest,name),content);
 console.log('Prepared',out.size,'local files and',Object.keys(clips).length,'embedded clips for iOS');
 return {dest,out};
}
if(require.main===module)stage();
module.exports=stage;
