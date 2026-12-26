const {chromium}=require('playwright'), fs=require('fs'),sharp=require('sharp'),path=require('path');
const out='D:/Crownvale-Releases/14.0/UX-Audit/frames/';
const req=process.argv[2];const helper=async func=>{
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true,deviceScaleFactor:1});p.setDefaultTimeout(2800);p.on('pageerror',e=>console.log('ERROR',e.message));
const ev=x=>p.evaluate(x),snap=async (full=false)=>{let data=await ev(()=>[...document.querySelectorAll('button,summary,[role=button]')].filter(e=>e.offsetHeight).map(e=>[e.dataset.do||e.dataset.ward7||e.tagName,e.innerText.slice(0,60).replaceAll('\n',' '),...['x','y','width','height'].map(k=>Math.round(e.getBoundingClientRect()[k]))]));if(full)console.log(data.map(d=>d[0]+':'+d[1].slice(0,15)).join(','));return data};
const tap=async a=>{const v=await snap(),sel=a.startsWith('#')?a.slice(1):'[data-do="'+a+'"]';const loc=p.locator(sel+':visible').last();if(!await loc.count()){console.log('Missing',a);await snap(true);throw Error(a)}await loc.tap();await snap()};
const shot=async name=>{await ev(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done)))));await p.screenshot({path:out+'W'+name+'.png',animations:'disabled'});fs.writeFileSync(path.join(__dirname,'world-'+name+'.json'),JSON.stringify({ui:await snap(),text:await ev('document.body.innerText'),size:p.viewportSize()}));console.log('W'+name)};
const fresh=async (chapter=0,extra='')=>{await ev('state=fresh();state.chapter='+chapter+';state.sound=false;'+extra+';refresh();');await snap()};
const read=async ()=>console.log((await ev('document.body.innerText')).slice(-450));
const scroll=async(sel='.card',value=10000)=>await ev("document.querySelector('"+sel+"').scrollTop="+value);
await p.goto('file:///D:/CrownvaleQA-Android/temp/qa14/release/web/index.html');await ev('document.fonts.ready');await snap();
await func({ev,snap,tap,shot,fresh,p,read,scroll});
}finally{await browser.close()}
};
if(req==='sheet'){(async()=>{const n=+process.argv[3],m=+process.argv[4],w=246,h=533; const all=fs.readdirSync(out).filter(x=>/^W\d+/.test(x)&&parseInt(x.slice(1))>=n&&parseInt(x.slice(1))<=m).sort(); console.log(all);const tiles=await Promise.all(all.map(async(x,i)=>({input:await sharp(out+x).resize(w,h,{fit:'contain'}).png().toBuffer(),left:i%4*(w+2),top:Math.floor(i/4)*(h+2)})));await sharp({create:{width:(w+2)*4,height:(h+2)*Math.ceil(tiles.length/4),channels:3,background:'#ffffff'}}).composite(tiles).png().toFile(path.join(__dirname,'world-sheet'+n+'.png'))})();}else helper(require('./world-'+req+'.cjs')).catch(e=>{console.error(e.stack);process.exitCode=1})
