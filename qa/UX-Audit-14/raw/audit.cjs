const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const out='D:/Crownvale-Releases/14.0/UX-Audit/frames/';
const log='D:/CrownvaleQA-Android/temp/qa14/usability/';
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780},deviceScaleFactor:1});
p.setDefaultTimeout(3200);
p.on('pageerror',e=>console.error('PAGE ERROR '+e.message));
const ev=t=>p.evaluate(t);
const settle=()=>ev(async()=>{await document.fonts.ready;await Promise.all(document.getAnimations().filter(x=>x.effect.getTiming().iterations===1&&x.effect.getTiming().duration<=600).map(a=>a.finished.catch(e=>{if(e.name!=='AbortError')throw e})));for(let i=0;i<4;i++)await new Promise(requestAnimationFrame)});
const snap=()=>ev(()=>{const rect=n=>{const r=n.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)};
 const els=[...document.querySelectorAll('summary,button,input,textarea,select,[role="button"]')].filter(n=>n.getClientRects().length&&(!modal.hidden?modal.contains(n):true)).map(t=>[t.dataset.do||t.id||t.tagName,t.getAttribute('aria-label')||t.innerText,t.disabled||false,...rect(t),parseFloat(getComputedStyle(t).fontSize)]);
 const c=modal.firstElementChild;
 return {width:innerWidth,height:innerHeight,dialog:c?.getAttribute('aria-label'),scroll:c&&[c.scrollTop,c.clientHeight,c.scrollHeight],words:(c||hud).innerText.trim().split(/\s+/).length,text:(c||hud).innerText,els}});
const cap=async name=>{await settle();let data=await snap();console.log(name+' '+data.width+' '+data.words+'w '+JSON.stringify(data.scroll||'')+' '+data.text.slice(0,72).replaceAll('\n',' '));fs.writeFileSync(log+name+'.json',JSON.stringify(data));await p.screenshot({path:out+name+'.png',animations:'disabled'})};
const tap=async a=>{const cur=await snap();let locator;if(a.startsWith('@'))locator=p.locator(a.slice(1));else{if(!cur.els.some(i=>i[0]===a))throw Error(a+' missing. Options '+cur.els.map(i=>i[0]));locator=p.locator('[data-do="'+a+'"]:visible').last()} await locator.tap();await settle()};
const resize=async(w,h)=>{await p.setViewportSize({width:w,height:h});await settle()};
const setup=async(s='')=>ev('closePanel();state=fresh();state.sound=false;'+s+';refresh()');
const bottom=async()=>ev("modal.firstChild.scrollTop=modal.firstChild.scrollHeight");
const opts=async()=>console.log((await snap()).els.map(i=>i[0]).join(' '));
const run=async(...steps)=>{for(const i of steps){if(i.startsWith('#'))await cap(i.slice(1));else if(i==='?')await opts();else if(i==='↓')await bottom();else if(i.startsWith('='))await ev(i.slice(1));else if(i.startsWith('%'))await resize(...i.slice(1).split('x').map(Number));else await tap(i)}};
try{await p.goto('file:///D:/CrownvaleQA-Android/temp/qa14/release/web/index.html');await settle();await eval('(async()=>{'+fs.readFileSync(log+process.argv[2]+'.txt','utf8')+'})()')}finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
