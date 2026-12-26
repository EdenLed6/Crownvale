const fs=require('fs'),pw=require('playwright'),sharp=require('sharp'),readline=require('readline');
const out='D:/Crownvale-Releases/14.0/UX-Audit/frames/',temp='D:/CrownvaleQA-Android/temp/qa14/usability/';
(async()=>{const b=await pw.chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
p.setDefaultTimeout(2000);p.on('pageerror',e=>console.log('ERROR',e.message));
await p.goto('file:///D:/CrownvaleQA-Android/temp/qa14/release/web/index.html');await p.evaluate(()=>document.fonts.ready);
const ev=s=>p.evaluate(s), vis=async()=>await ev('Array.from((modal.hidden?document:modal).querySelectorAll("button,input,summary")).filter(b=>b.getBoundingClientRect().height>0).map(b=>(b.disabled?"!":"")+(b.dataset.do||b.id||b.innerText?.trim()?.slice(0,10)))');
async function step(a){
 if(a[0]==='#')console.log(await ev(a.slice(1)));
 else if(a[0]==='!'){await ev('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))');const id=a.slice(1);await p.screenshot({path:out+id+'.png'});let info=await ev('(()=>{const root=modal.hidden?document.body:modal;return {text:root.innerText,rect:[root.firstChild?.clientHeight,root.firstChild?.scrollHeight],buttons:[...root.querySelectorAll("button,input,summary")].map(el=>{let r=el.getBoundingClientRect();return [el.dataset.do||el.innerText?.slice(0,25),Math.round(r.width),Math.round(r.height),Math.round(r.top),el.getAttribute("aria-label")] }).filter(t=>t[1]>0)}})()');fs.writeFileSync(temp+'hero-'+id+'.json',JSON.stringify(info,null,2));console.log(id,info.rect);}
 else if(a==='?'){const v=await vis();console.log(v.slice(0,58).join(' '),v.length)}
 else if(a[0]==='@'){const select=p.locator(a.slice(1)+':visible').first();if(!await select.count())throw Error('missing '+a); await select.tap()}
 else if(a[0]==='='){await p.locator('#craftSearch:visible').fill(a.slice(1))}
 else if(a[0]==='%'){const [width,height]=a.slice(1).split('x').map(Number);await p.setViewportSize({width,height})}
 else {let v=await vis();if(!v.includes(a))throw Error('Missing '+a+' '+v.slice(0,20).join(' '));await p.locator('[data-do="'+a+'"]:visible').last().tap()}
}
console.log('ready');
const rl=readline.createInterface({input:process.stdin,terminal:false});
for await(const line of rl){if(line==='quit')break;
try{let tasks=JSON.parse(line);for(const a of tasks)await step(a);}catch(e){console.log('FAIL',e.message.slice(0,330))}console.log('DONE')}
await b.close()})();
