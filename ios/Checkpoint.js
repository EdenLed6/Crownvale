// Installed at document start before archive.js. WebKit is primary, the native copy covers evictions.
(encoded=>{
 'use strict';
 let mirror=encoded?new TextDecoder().decode(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))):'';
 const storage=Object.freeze({
  read(){
   const web=localStorage.getItem('crownvale-v1');
   if(web&&web!==mirror){
    try{unpackVale(web);return web}
    catch(e){console.warn('Checking the local checkpoint',e.message)}
   }
   return mirror;
  },
  write(data){
   if(typeof data!=='string'||data.length>1800000||!data.startsWith('{'))return false;
   window.webkit.messageHandlers.checkpoint.postMessage(data);
   mirror=data;
   return true;
  }
 });
 Object.defineProperty(window,'CrownStorage',{value:storage});
})('__CROWN_CHECKPOINT__');
