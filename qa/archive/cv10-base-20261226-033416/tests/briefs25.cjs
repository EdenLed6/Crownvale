'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.4/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  for(const [width,height] of [[320,568],[568,320]]){
   await p.setViewportSize({width,height});
   const report=await p.evaluate(()=>{
    state=fresh();state.chapter=10;state.town[0].l=12;
    const seen=new Set(),issues=[];let buttons=0;
    for(const t of buildingOrder)if(!lvl(state,t))state.town.push({t,l:1,x:8,z:5,at:1});
    function checkPage(page){
     const card=modal.firstElementChild;
     if(!card||card.scrollWidth>card.clientWidth+1)issues.push([page,'width']);
     for(const b of card.querySelectorAll('button[data-do]:enabled')){
      b.scrollIntoView({block:'center',inline:'nearest'});
      const rect=b.getBoundingClientRect(),top=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
      buttons++;
      if(!b.contains(top))issues.push([page,b.dataset.do,top?.closest('button')?.dataset.do]);
     }
    }
    for(const page of ['settings','help','records','privacy','bag','quest','realm','sagas','sagaAtlas','sagaCrew','tales','legend','nine','oaths','trials','steel']){
     closePanel();openPane(page);checkPage(page);
    }
    for(let r=0;r<12;r++){
     const book=state.saga.books[r];
     sagaPanel(r);checkPage('book'+r);
     for(const kind of ['bond','trial','city','contract','story']){
      if(kind!=='story'){sagaMenu(r,kind);checkPage('list'+kind+r)}
      for(let i=0;i<sagaCounts[kind];i++){
       const page=[r,kind,i].join(':');
       sagaBrief(r,kind,i);checkPage(page);seen.add(page);
       const n=modal.querySelectorAll('[data-do^="sagaStart:"]').length;
       if(n!==(kind==='contract'||kind==='story'&&i===7?2:1))issues.push([page,'launch count',n]);
       if(kind==='story')book.story++;else book[kind].push(i);
      }
     }
     book.choice=0;
    }
    return {count:seen.size,buttons,failures:issues.length,examples:issues.slice(0,8)};
   });
   console.log(width,JSON.stringify(report));check(report.count===768&&report.buttons>=4308&&!report.failures,'Journal targets '+width);
  }
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
