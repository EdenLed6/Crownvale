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
await reset("state.chapter=10;state.town[0].l=5;state.town[1].l=4;state.steel=80;state.domain.ore=20;state.domain.ink=10;give(state,cost(700,700,700,700));['forge','alchemist','academy','council','quarry','carpenter','barracks'].forEach((t,n)=>state.town.push({t,x:8+(n%2)*4,z:-9+Math.floor(n/2)*4,l:1,at:Date.now()}));state.victories=15;state.xp=150;state.saga.books[0].story=1;state.domain.known=[0,1,2,3,4];state.realms5=newRealms5(state);state.living6=newLiving6(state.realms5)");await run(['realm','inspect:0','station:service','.dais5 summary','r5:coast7:0:0:0','r5:chart7:0:0:0','C81-port','[data-do^="r5:policy7"]','C75-pacts','[data-do^="r5:scroll7"]','C76-legacy','close','realm','inspect:3','C77-ready','up:3','C78-raised','close','build','districts','visit:east','C79-price','annex:east','C80-annex']);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
