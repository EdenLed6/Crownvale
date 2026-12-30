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
     const sheet=card.querySelector('.worldSheet.isLevels270');
     if(page.startsWith('levels:')&&!sheet?.querySelector('[data-do^="step270:"]'))issues.push([page,'local goals missing']);
     // The map sits behind a destination sheet. Hit-test that sheet and its actions, then return to the map.
     for(const b of (sheet||card).querySelectorAll('button[data-do]:enabled')){
      if(sheet){
       const target=b.closest('#steps270')||b.matches('[data-do="levels270"]');
       if(!!target!==sheet.classList.contains('isLevels270'))sheet.querySelector('[data-do="levels270"]').click();
      }
      const closed=b.closest('details:not([open])');
      if(closed)closed.querySelector('summary').click();
      b.scrollIntoView({block:'center',inline:'nearest'});
      const rect=b.getBoundingClientRect(),top=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
      buttons++;
      if(!b.contains(top))issues.push([page,b.dataset.do,top?.closest('button')?.dataset.do]);
     }
    }
    for(const page of ['settings','help','records','privacy','bag','quest','realm','sagas','sagaAtlas','sagaCrew','tales','legend','nine','oaths','trials','steel']){
     closePanel();openPane(page);checkPage(page);
     if(page==='trials'&&modal.querySelectorAll('[data-do^="previewTrial15:"]').length!==4)issues.push([page,'missing routes']);
     if(page==='oaths'&&modal.querySelectorAll('[data-do^="oathBrief:"]').length!==4)issues.push([page,'missing oaths']);
     if(page==='steel'&&!modal.textContent.includes('Iron ore'))issues.push([page,'missing ore']);
     if(['oaths','trials','steel'].includes(page)){
      showLevels270(['oaths','trials','steel'].indexOf(page));
      checkPage('levels:'+page);
      const sheet=modal.querySelector('.worldSheet');
      if(!sheet.querySelector('[data-do="levels270"]')||!sheet.querySelector('[data-do^="previewTrial15"]')||!sheet.querySelector('[data-do^="oathBrief"]'))issues.push([page,'missing choices']);
      sheet.querySelector('[data-do="dismissWorld"]')?.click();
      if(modal.querySelector('.worldSheet'))issues.push([page,'return failed']);
     }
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
       const policy=kind==='story'&&i===7,choices=modal.querySelectorAll('[data-do^="sagaPreview:"]').length;
       if(n!==(policy?0:1)||choices!==(policy?2:kind==='contract'?3:0))issues.push([page,'launch count',n,choices]);
       for(const mode of policy?['0','1']:kind==='contract'?['outdoor','risk']:[]){
        sagaAction('sagaPreview:'+page+':'+mode);
        const launch=modal.querySelectorAll('[data-do^="sagaStart:"],[data-do^="sagaField:"]');
        const expected=mode==='outdoor'?'sagaField:'+page:'sagaStart:'+page+':'+(policy?mode:'-1:risk');
        if(state.journey||launch.length!==1||launch[0].dataset.do!==expected)issues.push([page,'unsafe preview',mode]);
       }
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
