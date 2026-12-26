const fs=require('fs'),crypto=require('crypto');
const read=f=>fs.readFileSync('web/'+f,'utf8');
const entry=read('index.html');
const files=fs.readdirSync('web').filter(f=>f!=='sw.js');
const hash=crypto.createHash('sha256');
for(const f of files)hash.update(fs.readFileSync('web/'+f));
const version='crownvale-'+hash.digest('hex').slice(0,12);
fs.writeFileSync('web/sw.js',`const version='${version}',assets=${JSON.stringify(files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('crownvale-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.open(version).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request)).then(hit=>hit||fetch(e.request)));
});\n`);
const b64=f=>fs.readFileSync('web/'+f).toString('base64');
const css=Array.from(entry.matchAll(/<link rel="stylesheet" href="([^"]+)">/g),m=>m[1]).map(read).join('\n').replaceAll('url(splash.webp)','url(data:image/webp;base64,'+b64('splash.webp')+')').replaceAll('url(small.png)','url(data:image/png;base64,'+b64('small.png')+')').replace(/url\((\w+.woff2)\)/g,(_,f)=>'url(data:font/woff2;base64,'+b64(f)+')');
const html=entry.replace('src="splash.webp"','src="data:image/webp;base64,'+b64('splash.webp')+'"').replace(/<link rel="manifest".+>/,'').replaceAll('href="icon.png"','href="data:image/png;base64,'+b64('small.png')+'"').replace(/(?:<link rel="stylesheet".+>\s*)+/,()=>'<style>'+css+'</style>').replace(/<script src="(.+?)"><\/script>/g,(_,f)=>'<script>'+read(f).replace('const localClips=null;',()=> 'const localClips='+JSON.stringify(Object.fromEntries(files.filter(n=>n.endsWith('.mp3')).map(n=>[n.slice(0,-4),b64(n)])))+';').replace("if('serviceWorker' in navigator","if(false && 'serviceWorker' in navigator").replace(/<\/script/gi,'<\\/script')+'</script>');
fs.writeFileSync('Crownvale.html',html.replace('</body>',()=>'<template>'+files.filter(n=>n.endsWith('.txt')).map(f=>read(f)).join('\n')+'</template></body>'));
console.log(version,fs.statSync('Crownvale.html').size,'bytes');
