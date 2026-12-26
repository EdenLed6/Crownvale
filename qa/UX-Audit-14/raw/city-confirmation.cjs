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
await reset("state.chapter=10;state.town[0].l=5;state.town[1].l=4;state.steel=80;state.domain.ore=20;state.domain.ink=10;give(state,cost(700,700,700,700));['forge','alchemist','academy','council','quarry','carpenter','barracks'].forEach((t,n)=>state.town.push({t,x:8+(n%2)*4,z:-9+Math.floor(n/2)*4,l:1,at:Date.now()}))");await run(['realm','.wards7 summary','[data-ward7=\"start:0\"]']);const win="(()=>{const s=state,j=s.journey={hp:50,cleared:true};wardReturn7(s,j,false);s.journey=null;upgrades()})()";const scroll="$modal.firstChild.scrollTop=modal.firstChild.scrollHeight";await ev("for(let n=0;n<3;n++){wardOrder7(state,0,'relief');"+win+"}");await run(['.wards7 summary','[data-ward7="plan:2"]']);console.log(await ev("JSON.stringify(state.wards7)"));await run(['[data-ward7="start:2"]','C68-after']);console.log(await ev("JSON.stringify(state.wards7)"));await run(['close','realm','inspect:5','station:service',scroll,'C69-smelt','.runes6 summary',scroll,'C70-runes','.relics7 summary',scroll,'C71-rare','hr:catalog','C72-patterns']);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
