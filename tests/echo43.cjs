'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:760}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5500);
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-echo43="'+k+'"]:visible').last().tap();
 await ev('state=fresh();state.sound=false;state.chapter=2;refresh();questPanel()');
 assert.equal(await p.locator('.echo43').count(),1,'No alternate campaign');
 await tap('echo43:begin:0');
 const photo=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/echo43-'+name+'.png'})};
 await photo('first');
 const solve=async()=>{
  const moves=await ev('solution43(case43(state))');
  assert(moves.length>0);
  for(const n of moves)await tap('echo43:move:0:'+n);
 };
 await solve();await photo('choice');
 assert(await ev(`(()=>{const fragment=document.createElement('div');fragment.innerHTML=ledgerIcon('ink');const reward=modal.querySelectorAll('.vote43')[1].querySelector('i');return reward?.isEqualNode(fragment.firstElementChild)&&reward.querySelector('svg').getBoundingClientRect().width>=20})()`),'missing insight symbol');
 await p.reload();await ev('questPanel()');await tap('echo43:vote:0:1');
 assert.equal(await ev('sagaSeals(state,0)'),1);
 assert.equal(await ev('echoAct43(state,"vote",0,1)'),false);
 await tap('echo43:begin:1');await photo('evidence');
 assert(await ev('checkSave(state)'));
 await ev('closePanel();worldAtlas("lands")');
 assert.equal(await p.locator('.cvPin.echoRoute43').count(),2);
 await photo('atlas');
 await ev('closePanel();state.journey=null;startExpanse(state,case43(state).routes[0].land,1);refresh();status()');
 assert.equal(await p.locator('.echoTrip43').count(),1);
 await photo('field');
 await ev('closePanel();state.journey.hp=0;homecoming(true)');
 assert.equal(await ev('state.echo43.proof'),0);
 const result=await ev(`(()=>{
  let counts={},paths=0;
  for(let mask=0;mask<8;mask++){
   const s=fresh();s.chapter=10;s.town[0].l=12;
   for(let r=0;r<12;r++){
    const old=sagaSeals(s,r);
    for(let a=0;a<3;a++){
     const id=3*r+a;
     if(!echoAct43(s,'begin',id))throw Error('begin '+id);
     let c=case43(s);
     if(echoAct43(s,'vote',id,0))throw Error('early');
     if(a){
      const route=c.routes[mask%2],j={hp:999,expanse:route.land,tier:5,land42:{boon:route.kind},kills:0,front43:{done:true},grid:[1],fog:[1],cleared:true,found:3,nodes:[]};
      if(!recordEcho43(s,j,false)||!s.echo43.proof)throw Error('field '+id+' '+route.kind);
     }
     c=case43(s);
     if(a!==1){
      const moves=solution43(c);
      if(!moves.length)throw Error('solver '+id);
      counts[c.kind]=(counts[c.kind]||0)+1;
      for(const n of moves)if(!echoAct43(s,'move',id,n))throw Error('move '+id);
     }
     if(!echoAct43(s,'vote',id,(mask>>a)&1)||echoAct43(s,'vote',id,1)||!validEcho43(s))throw Error('verdict '+id);
     paths++;
    }
    if(sagaSeals(s,r)!==old+3)throw Error('seal '+r);
    s.saga.books[r].story=8;
   }
   for(const data of [{record:[0,1]},{record:[4]},{record:[99]},{record:[null]},{active:44},{proof:6},{moves:[-1]},{log:['bad']}])
    if(validEcho43({...s,echo43:{...s.echo43,...data}}))throw Error('invalid '+JSON.stringify(data));
  }
  return {counts,paths};
 })()`);
 assert.equal(result.paths,288);assert.equal(Object.keys(result.counts).length,6);
 assert.deepEqual(errors,[]);console.log('PASS journal, touch, reload, outcomes, routes, duplicate and malformed state',result);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
