'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
 const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
 const shot=async n=>{if(process.env.SHOTS15)await p.screenshot({path:path.join(process.env.SHOTS15,n+'.png'),animations:'disabled'})};
 await p.goto(require('url').pathToFileURL(path.resolve(process.env.WEB15||'web','index.html')).href);
 await ev('document.fonts.ready');await shot('arrival');await tap('settings');await p.keyboard.press('Tab');
 const focus=await ev('modal.contains(document.activeElement)');
 console.log('focus contained',focus);
 const recover=await ev(`(()=>{
 const s=fresh();s.town.push({t:'forge',x:6,z:-3,l:4,at:Date.now()});s.gold=100;s.steel=20;
 s.wards7={day:4,stock:[12,0,0,0,0],lots:[{job:0,folk:1,short:0,streak:1,since:0,star:1,aid:false},...Array(8).fill(null)]};
 if(!masterSmith7(s,0)||!checkSave(s))throw Error('invalid fixture');
 const m=new Map(),a={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
 storeKingdom(a,'k',s);s.hero.bag=s.hero.bag.filter(v=>v.id!==0);s.gold+=7;
 const raw=JSON.stringify(s);m.set('k-backup',m.get('k'));m.set('k',raw);const v=readKingdom(a,'k');
 return [v.gold,checkSave(v),v.hero.bag.some(i=>i.id===0),m.get('k')===raw];
 })()`);
 console.log('recovery',recover);assert.deepEqual(recover,[87,true,true,true]);assert(focus);
 await shot('settings');await tap('close');await ev("state.chapter=2;state.sound=false;refresh()");
 await tap('realm');await tap('council13:open');await tap('council13:join');await shot('march');
 await tap('siege14:open-0');await shot('deploy');await tap('siege14:start-0-0');await shot('wave');
 for(const [i,m] of [...'0101'].entries()){
 const move='siege14:'+m+'-0-'+i;
 await tap(move);assert.equal(await ev('state.siege14.run.moves.length'),i);
 if(!i){await tap('siege14:2-0-0');await tap(move);await shot('preview');
 for(const [width,height] of [[320,568],[640,320],[360,780]]){await p.setViewportSize({width,height});await shot('board'+width);assert(await ev("document.querySelector('.resolve15').getBoundingClientRect().bottom<=innerHeight"))}}
 await tap('siege14:commit-0-'+i);assert.equal(await ev('state.siege14.run.moves.length'),i+1);
 }
 assert(await ev('state.siege14.flags===1&&checkSave(state)'));await shot('held');assert.deepEqual(errors,[]);console.log('PASS focus, recovery, previews, cover award');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
