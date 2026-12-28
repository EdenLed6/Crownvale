'use strict';
// A region is a place. Only one action on its sheet starts the selected trip.
function storyPin229(s,key){
 if(key!=='zone:0'||s.places219?.i===10)return '';
 return '<svg class="storyPin229" viewBox="0 0 20 24" aria-hidden="true"><path d="M7 7V5a3 3 0 0 1 6 0v2m-8 2-1 10m11-10 1 10" fill="none" stroke="#ffd77d" stroke-width="2"/><path d="M2 9 6 5h8l4 4zm0 9h16l-2 3H4z" fill="#ffd77d"/><path d="M6 10h8l1 7H5Z" fill="#f99439"/><path fill="#fff4bd" d="m10 10 2 5-2 2-2-2z"/></svg>';
}
function activity229(parent,key,guides,destination){
 const sheet=parent.querySelector('.worldSheet'),scroll=sheet?.querySelector('.atlasScroll91');
 if(!scroll)return;
 if(state.places219?.i===10){
  const lamp=parent.querySelector('.cvRibbon .storyPin229'),pin=lamp?.closest('.cvPin');
  if(pin){lamp.remove();pin.setAttribute('aria-label',pin.getAttribute('aria-label').replace(', Lantern Road story',''))}
 }
 const primary=guides.tracked[0],match=questMatches161(state,primary,destination);
 const story=scroll.querySelector('.enter219');
 if(story){
  const q=placeGuide219(state),i=state.places219?.i||0;
  story.innerHTML=storyPin229(state,'zone:0')+'<span><b>'+escapeVale(q.title)+'</b><small>'+(state.places219?'Resume':'Enter')+' story · '+(i+1)+'/10 · +'+(35+10*i)+' XP</small></span><b aria-hidden="true">›</b>';
  story.setAttribute('aria-label',(state.places219?'Resume':'Enter')+' Lantern Road story · '+q.title+' · '+q.clue);
  story.dataset.credit229='no';
  scroll.prepend(story);
 }
 const pair=sheet.querySelector('.pair17');
 for(const go of sheet.querySelectorAll(':scope>.split .cta')){
  const hunt=go.dataset.do==='wolf11',zone=key.startsWith('zone:');
  if(!zone){
   const wildHunt=go.id==='roamHunt';
   const credit=wildHunt?questMatches161(state,primary,{...destination,hunt:true}):match;
   const mode=wildHunt?'Hunt':destination.wild?'Wilderness':destination.under43?'Cavern':'Frontier';
   go.dataset.credit229=credit?'yes':'no';
   go.setAttribute('aria-label',mode+' · '+go.textContent+(credit?' · Tracked quest':!primary.ready&&!primary.done?' · No primary quest credit':''));
   if(credit)go.classList.add('counts229');
   continue;
  }
  const credit=hunt?questMatches161(state,primary,{id:0,legend:true}):match;
  const kind=hunt?'Hunt':'Dungeon';
  const label=hunt?'Pale King':key==='zone:0'?'Pack Leader':'Prepare trip';
  const shown=credit?'◆ '+kind:kind;
  go.classList.add('go229');
  go.dataset.credit229=credit?'yes':'no';
  go.innerHTML=icon(hunt?'wolf':'brassKey')+'<span><small>'+shown+'</small><b>'+label+'</b></span>';
  go.setAttribute('aria-label',kind+' · '+label+(credit?' · Tracked quest':!primary.ready&&!primary.done?' · No primary quest credit':''));
 }
 if(pair){
  const summary=sheet.querySelector('.offer161>summary');
  if(summary)summary.textContent=summary.textContent.replace('quests here','dungeon quests');
 }
}
function autoControl229(run,button,running,active){
 if(!run||!button)return;
 run.setAttribute('aria-description','Moves, fights and gathers. You take over for bosses.');
 button.setAttribute('aria-description','Nearby materials only. Stops at danger.');
 const crest='<svg viewBox="0 0 54 20" aria-hidden="true"><path d="M3 18 17 3l1-1-1 5L6 18M3 11l6 6M24 10h7m-3.5-3.5v7M42 18l7-14M39 3q8-3 13 7"/></svg>';
 if(!running)run.firstChild.innerHTML=crest;
 if(active||running){
  const label=running?'Fight + loot':'Loot only';
  const flag=running?run:button;
  flag.setAttribute('aria-description',label+' · Tap to stop');
 }
}
function note229(reason,el){
 const cue={
  'Danger nearby':'Fight or back away',
  'No safe route':'Move closer',
  'No known supplies here':'Scout first',
  'No safe approach':'Move around the wall',
  'Route complete':'Explore or return',
  'Path blocked':'Move around the wall'
 }[reason];
 if(cue){
  const tip=document.createElement('small');tip.className='routeCue229';tip.textContent=cue;el.append(tip);
 }
}
function boardMeter229(card,progress,total){
 const target=card.querySelector('.pzStatus');
 if(!target)return;
 const meter=document.createElement('progress');
 meter.max=total;meter.value=progress;meter.setAttribute('aria-hidden','true');target.appendChild(meter);
}
function lockReward229(n){
 return '<div class="stakes229"><span>'+icon('potion')+(n.pins?.wear||n.pins?.reinforced?'No clean bonus':'No wear · +2')+'</span><span>'+icon('gold')+'Broken · +1</span></div>';
}

// Warn only near the actual input limit. Scoring and solutions stay on the board.
function turns229(used,limit,stuck=false){
 const left=limit-used;
 if(left>5&&!stuck)return '';
 const text=stuck?'No moves · Undo':!left?'Limit reached · Undo':left+' move'+(left===1?'':'s')+' left';
 return '<span role="status" class="turns229"'+(stuck||left<=0?' data-blocked239':'')+'>'+text+'</span>';
}
function nearby229(i,k,goal){
 if(i===9&&k<2)return k?'Fund refuge · +12 gold':'Protect witnesses · +3 starsteel';
 if(i===4&&k===2)return state.gold>=3?'Gold '+state.gold+' → '+(state.gold-3):'Need 3 gold · Barter instead';
 if(i===8&&k===0)return 'Block one hit';
 return goal;
}
