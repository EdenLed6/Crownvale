'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const ev=x=>p.evaluate(x),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap({timeout:4000});
 const photo=async id=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/cv10-'+id+'.png'})};
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 await ev("state=fresh();state.sound=false;state.chapter=10;state.domain.known=[20,21,22,80,81,82];refresh()");
 await photo('town');await tap('learn');await tap('learn:1');await ev('researchHall(1,"",21)');await photo('research');
 await tap('close');await tap('catalog');await photo('catalog');await tap('close');
 await tap('bag');await tap('hr:companions');assert.equal(await p.locator('.companionPanel270').count(),1);assert.equal(await p.locator('.sagaSheet [data-do="sagas"]').count(),0);await photo('party');await tap('close');await tap('travel');await tap('brief:2');await photo('frost');
 await ev("closePanel();depart(state,2);refresh()");
 const direction=await ev("Object.keys(current(state.journey).exits).find(k=>current(state.journey).exits[k]==='cache')");
 await ev(`Object.assign(state.journey,gateAt('${direction}'));enterRoom('${direction}');finishCross42();`);
 await photo('quarry');await tap('approach10');
 await p.locator('.crossPanel10').waitFor({timeout:5500});await photo('choice');await tap('cross10:21');
 assert.equal(await ev('state.journey.room'),'trial');
 assert(await ev("checkSave(unpackVale(localStorage.getItem(key)))"));
 await p.reload();assert.equal(await ev('state.journey.branch10.choice'),21);
 await ev("closePanel();homecoming(false);closePanel();depart(state,0);refresh()");await photo('sign');
 await tap('approach10');await p.locator('.crossPanel10').waitFor({timeout:5500});await tap('cross10:82');
 assert.equal(await ev('state.journey.room'),'camp');
 assert.deepEqual(errors,[]);console.log('PASS in-world taps, routes, shelter, reload');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
