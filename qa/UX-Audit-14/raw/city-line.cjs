const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const out='D:/Crownvale-Releases/14.0/UX-Audit/frames';
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780},deviceScaleFactor:1});
const ev=s=>p.evaluate(s),events=[];
p.setDefaultTimeout(5500);p.on('pageerror',e=>console.error('PAGEERR',e.message));
const stable=async()=>{await ev('document.fonts.ready');await p.waitForFunction(()=>typeof modelFrame==='undefined'||!modelFrame);await ev('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))')};
const probe=async()=>ev(()=>[...document.querySelectorAll('button,summary')].filter(b=>b.offsetWidth).map(b=>[b.dataset.do||b.dataset.ward7||b.className||b.innerText.substring(0,20),b.disabled?'off':'',b.clientWidth,b.clientHeight,b.innerText.replaceAll('\n',' ').trim().substring(0,90)]));
const log=async note=>{events.push([note,await probe(),await ev('[(modal.hidden?hud:modal).innerText,state.wood,state.gold,state.town.length,state.trim.length]')]);fs.writeFileSync(__filename+'.json',JSON.stringify(events,null,1))};
const tap=async selector=>{let loc=p.locator(selector.startsWith('#')||selector.startsWith('[')||selector.startsWith('.')?selector:'[data-do="'+selector+'"]:visible').last();await log('before '+selector);if(!(await loc.isVisible())||!(await loc.isEnabled()))throw Error('Unavailable '+selector);await loc.tap();await stable()};
const cap=async id=>{await stable();await log(id);await p.screenshot({path:path.join(out,id+'.png')});console.log(id)};
const reset=async(extra='')=>{await ev("if(townEditor)finishWorkshop(true);state=fresh();state.sound=false;"+extra+";refresh()");await stable()};
const run=async steps=>{for(const e of steps){if(typeof e==='function')await e();else if(e.startsWith('C'))await cap(e);else if(e.startsWith('$')){await ev(e.substring(1));await stable()}else if(e.startsWith('!')){console.log(await probe())}else await tap(e)}};
await p.goto('file:///D:/CrownvaleQA-Android/temp/qa14/release/web/index.html');await stable();
await reset();await run(['build','streets','brush:wall','draw:line']); const point=async(x,y)=>{await p.touchscreen.tap(x,y);await stable();console.log(await ev('[state.trim,lineStart]'))};await point(160,172);await cap('C82-start');await point(275,199);await cap('C83-wall');await run(['draw:tile','brush:gate']);await point(212,184);await cap('C84-gate');await run(['brush:flag']);await point(212,184);await cap('C85-banner');await run(['brush:erase']);await point(212,184);await cap('C86-erase');await run(['cancelStreets','realm','inspect:1','pinSite:1','close','C87-pin']);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
