'use strict';
const puzzleUI=(()=>{
 const symbols={
  Sun:'<path fill="#ffab29" d="M24 1L30 11L41 7L37 19L47 24L37 30L41 41L30 37L24 47L18 37L7 41L11 30L1 24L11 19L7 7L18 11Z"/><circle fill="#ffe175" cx="24" cy="24" r="12"/><path stroke="#fffbc3" fill="none" d="M17 22Q19 16 25 16"/>',
  Moon:'<path fill="#bbddff" d="M28 3Q12 29 44 30C31 57-7 39 6 14Q15 2 28 3Z"/><path fill="#ffe982" d="M33 6L36 13L44 16L36 19L33 26L30 19L23 16L30 13Z"/>',
  Oak:'<path fill="#c38b4f" d="M21 25H28L29 39L36 45H11L20 39Z"/><path fill="#81d45e" d="M8 20Q3 10 14 10Q23-6 34 10Q45 10 40 20Q53 37 24 32Q-3 38 8 20Z"/><path fill="none" d="M24 37V16M15 21L24 29L34 19"/><path fill="none" stroke="#daff89" d="M13 15L17 14L22 8"/>',
  Stag:'<path d="M17 23L8 15L5 5M10 17L13 6M31 23L40 15L43 5M38 17L35 6" stroke="#ffc162" stroke-width="4" fill="none"/><path fill="#f5c488" d="M4 22L17 24L24 20L31 24L44 22L34 31L28 45H20L14 31Z"/><path d="M17 30L20 33M31 30L28 33M22 41H26"/>',
  Wave:'<path fill="currentColor" d="M2 38C13 33 11 4 31 8Q48 9 43 27Q37 17 30 24Q23 32 45 38Q33 45 24 40Q16 45 2 38Z"/><path stroke="#fff" fill="none" d="M18 27Q23 10 35 15"/>',
  Owl:'<path fill="currentColor" d="M5 5L24 14L43 5L40 32L24 45L8 32Z"/><circle fill="#fff1bd" cx="16" cy="24" r="7"/><circle fill="#fff1bd" cx="32" cy="24" r="7"/><path d="M16 23V25M32 23V25M21 32H27L24 36Z"/>',
  Fox:'<path fill="currentColor" d="M5 4L18 15H30L43 4L39 20L45 28L24 44L3 28L9 20Z"/><path fill="#ffeed6" d="M4 28L16 27L24 40L32 27L44 28L24 44Z"/><path d="M14 21L19 25M34 21L29 25M21 39H27"/>'
 };
 const glyph=(name,color)=>'<svg aria-hidden="true" class="pzIcon" viewBox="0 0 48 48" stroke="#24192a" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">'+
  (color?'<path fill="'+color+'" d="M24 1L44 11V35L24 47L4 35V11Z"/><g transform="translate(6 6) scale(.75)" color="#fff7d4">'+symbols[name]+'</g>':symbols[name])+'</svg>';
 const marked=(yes,txt)=>'<span class="pzFlag '+(yes===null?'':yes?'pzGood':'pzBad')+'" aria-label="'+txt+'">'+(yes===null?'·':yes?'✓':'×')+'</span>';
 function open(id,title,pic,left,right,note,hint,status,ready,next,progress,total){
  const last=modal.querySelector('.pz[data-board="'+id+'"]'),pos=last?.parentElement.scrollTop||0;
  const prev=last&&document.activeElement.dataset.do;
  const show=hint?!last?.querySelector('.pzHint'):false;
  panel(title,pic,'<div class="pz '+(ready?'pzReady':'')+'" data-board="'+id+'">'+
   '<div class="pzLeft">'+left+'</div><div class="pzRight">'+
   '<div class="pzStatus" id="pzResult" role="status" aria-live="polite">'+(ready?'✓ ':'')+status+'</div>'+
   right+(show?'<div class="pzHint" id="pzTip" role="status">'+note+'</div>':'')+'</div></div>',false);
  const card=modal.querySelector('.card');
  card.classList.add('pzCard');
  if(typeof boardMeter229==='function')boardMeter229(card,progress,total);
  card.scrollTop=pos;
  if(typeof puzzleResponse239==='function')puzzleResponse239(card,last,ready);
  const buttons=[...card.querySelectorAll('[data-do]:not(:disabled)')];
  card.setAttribute('aria-describedby','pzResult');
  const help=buttons.find(b=>['hint','nineHint','skyHint'].includes(b.dataset.do));
  help.setAttribute('aria-expanded',String(show));
  if(show)help.setAttribute('aria-describedby','pzTip');
  card.onkeydown=e=>{
   if(e.key!=='Tab')return;
   const first=buttons[0],last=buttons[buttons.length-1];
   if(e.target!==(e.shiftKey?first:last))return;
   e.preventDefault();(e.shiftKey?last:first).focus();
  };
  const target=buttons.find(e=>e.dataset.do===prev)||buttons.find(e=>e.dataset.do===next)||buttons[0];
  target?.focus({preventScroll:true});
  if(show)card.querySelector('.pzHint').scrollIntoView({block:'nearest'});
 }
 function tools(hint,reset,undo,empty,submit,label,off){
  return '<div class="pzTools">'+btn(hint,'Hint')+(undo?btn(undo,'Undo','','',empty):'')+
   btn(reset,'Reset')+'</div>'+cta(submit,label,'primary',off);
 }
 function sequence(j,hint,sky){
  const names=sky?colorsOfSky:seals;
  const items=sky?j.code:j.order.map(s=>names.indexOf(s));
  const readings=sky?sigils.map((_,i)=>skyHue.indexOf(allNodes(j,'obelisk').find(n=>n.index===i).hue)):null;
  const token=i=>sky?sigils[readings.indexOf(i)]:names[i];
  const draw=i=>glyph(token(i),sky?'#'+skyHue[i].toString(16).padStart(6,'0'):null);
  const a=sky?j.pattern.map(i=>readings[i]):null;
  const pair=(i,k)=>[i,'just before',k,(x,y)=>x+1===y];
  const before=(i,k)=>[i,'before',k,(x,y)=>x<y];
  const rules=sky?[pair(a[1],a[2]),[a[3],'is last',null,x=>x===3],before(a[0],a[2])]:
   [pair(0,3),before(1,3),[1,'never first',null,x=>x!==0],[2,'never beside',0,(x,y)=>Math.abs(x-y)>1]];
  const order=items.map(token);
  const verdicts=rules.map(([i,,k,test])=>{
   const x=items.indexOf(i),y=items.indexOf(k);
   if(x<0||k!==null&&y<0)return null;
   return test(x,y);
  });
  const right=verdicts.filter(Boolean).length,correct=right===rules.length,full=items.length===4;
  const part=i=>'<span>'+draw(i)+token(i)+'</span>';
  const clues=rules.map(([i,rel,k],l)=>{
   const ok=verdicts[l],msg=ok===null?'Pending':ok?'Matched':'Conflict';
   return '<div class="pzRule '+(ok===null?'':ok?'pzMatched':'pzConflict')+'" role="img" aria-label="'+
    token(i)+' '+rel+(k===null?'':' '+token(k))+'. '+msg+'">'+part(i)+'<b>'+(rel==='just before'?'▣▣ · ':rel==='before'?'▣ › ▣ · ':'')+rel+'</b>'+
    (k===null?'<span class="pzPos">'+(rel==='is last'?'4':'1')+'</span>':part(k))+marked(ok,msg)+'</div>';
  }).join('');
  const slots=names.map((_,i)=>'<span class="'+(i===items.length?'pzActive':i<items.length?'pzSet':'')+'">'+
   (i<items.length?draw(items[i]):i+1)+'</span>').join('');
  const choices=names.map((name,i)=>btn((sky?'selectSky:':'seal:')+i,draw(i)+(sky?token(i):name),'pzChoice',
   sky?name+', '+token(i):name,items.includes(i))).join('');
  const left='<div class="pzGoal">'+(sky?'Read the sky chart':'Match the clues to open the vault')+'</div>'+clues;
  const board='<div class="pzSlots" role="img" aria-label="Left to right. '+(order.join(', ')||'Empty')+'">'+slots+'</div>'+
   '<div class="pzTokens">'+choices+'</div>'+(sky?tools('skyHint','clearSky','unsky',!items.length,'solveSky','Turn the rings',!full):
   tools('hint','clear','unseal',!items.length,'solve','Open the vault',!full));
  const tip=sky?token(a[1])+' and '+token(a[2])+' move together. Put '+token(a[0])+' before the pair.':
   'Moon and Stag stay together. Oak must come before the pair. What goes first?';
  const status=correct?'All clues match':!items.length?'Tap in order, left to right':right+' / '+rules.length+' match'+(verdicts.includes(false)?' · Check ×':'');
  open(sky?'sky':'choir',sky?'The stolen noon':'The stone choir',sky?'crown':'brassKey',left,board,tip,hint,status,correct,
    full?(sky?'solveSky':'solve'):(sky?'selectSky:':'seal:')+names.findIndex((_,i)=>!items.includes(i)),right,rules.length);
 }
 const bowl='<svg class="pzBowl" viewBox="0 0 60 32" aria-hidden="true" stroke="#17142b" stroke-linejoin="round" stroke-width="3">'+
  '<path fill="#99674e" d="M22 13H38L36 24L44 30H16L24 24Z"/><path fill="#bd6531" d="M3 5H57L43 19H17Z"/>'+
  '<path fill="#ffc75d" d="M3 3H57V9H3Z"/><path fill="#76ffe4" d="M30 10L35 15L30 21L25 15Z"/></svg>';
 function fire(j,hint){
  const v=j.lights,total=v.filter(Boolean).length,done=total===v.length;
  const last=[...modal.querySelectorAll('.pzTorch')],tap=modal.querySelector('.pz')?.dataset.action239;
  const row=v.map((on,i)=>{
   const changed=last[i]&&last[i].classList.contains('pzLit')!==on;
   const pic=on?icon('fire'):'<span aria-hidden="true" class="pzFrost">❄</span>';
   return btn('light:'+i,pic+bowl+'<b>'+(i+1)+'</b>','pzTorch'+(on?' pzLit':'')+(changed?' pzChange':''),
    'Brazier '+(i+1)+' '+(on?'lit':'cold'));
  }).join('');
  // At five bowls, enumerate the 32 switch sets to find a shortest next step.
  let plan=null;
  if(hint&&!done)for(let mask=1;mask<1<<v.length;mask++){
   let trial=v,moves=[];
   for(let i=0;i<v.length;i++)if(mask>>i&1){trial=toggle(trial,i);moves.push(i+1)}
   if(trial.every(Boolean)&&(!plan||moves.length<plan.length))plan=moves;
  }
  const left='<div class="pzGoal">Light every brazier</div><div class="pzFire">'+row+'</div>'+
   '<div class="pzDemo" aria-hidden="true"><span>←</span><b>Tap</b><span>→</span></div>'+
   '<div class="pzCaption">A tap flips its flame and both neighbors.</div>';
  const board='<div class="pzPips" aria-hidden="true">'+v.map(on=>'<span class="'+(on?'pzBurn':'')+'"></span>').join('')+'</div>'+
   tools('hint','clear',null,false,'solve','Ring the bell',!done);
  const tip=done?'The bell is ready.':plan?'Try brazier '+plan[0]+'. '+plan.length+' tap'+(plan.length===1?'':'s')+' to go.':'Reset the watch and try again.';
  open('fire','The frozen watch','fire',left,board,tip,hint,done?'All five flames are burning':total+' / '+v.length+' burning',done,'light:0',total,v.length);
  if(typeof flameResponse239==='function')flameResponse239(modal,last,tap);
 }
 function nine(hint=false){
  const s=state;
  if(s.moon)return panel('Moonstone','heart','<div class="pzPrize">'+icon('heart')+'+15 maximum health</div>'+cta('close','Done'));
  const lineNames=['Top row','Middle row','Bottom row','Left column','Center column','Right column','Main diagonal','Other diagonal'];
  let count=0;
  const sums=linesOfNine.map((line,i)=>{
   const sum=line.reduce((a,k)=>a+s.tiles[k],0),full=line.every(k=>s.tiles[k]),solved=full&&sum===15;
   const wrong=!solved&&(full||sum>=15);
   if(solved)count++;
   return '<span class="pzSum '+(solved?'pzGood':wrong?'pzBad':'')+'" role="img" aria-label="'+lineNames[i]+' '+sum+
    (solved?' complete':wrong?' conflict':' partial')+'">'+(solved?'✓':wrong?'×':'')+sum+'</span>';
  });
  const grid=s.tiles.map((n,i)=>btn('tile:'+i,n||'·','pzTile '+(selected>=0&&(selected%3===i%3||Math.floor(selected/3)===Math.floor(i/3))?'line15 ':'')+(fixedTablets[i]?'pzFixed':selected===i?'pzActive':n?'pzSet':''),
   'Tablet '+(i+1)+', '+(n||'empty')+(fixedTablets[i]?', fixed':selected===i?', selected':''),!!fixedTablets[i])+
   (i%3===2?sums[(i-2)/3]:'')).join('');
  const digits=Array.from({length:9},(_,i)=>i+1).filter(n=>!fixedTablets.includes(n));
  const available=digits.filter(n=>!s.tiles.includes(n));
  const left='<div class="pzGoal">Every line totals 15 · +15 HP</div><div class="pzGrid">'+grid+sums.slice(3,6).join('')+
   '</div><div class="pzDiag">↘ '+sums[6]+' <span>Diagonals</span> ↙ '+sums[7]+'</div>';
  const right='<div class="pzDigits">'+digits.map(n=>btn('digit:'+n,n,'pzNum',(available.includes(n)?'Place ':'Placed ')+n,!available.includes(n))).join('')+
   '</div><div class="pzCaption">Gold stays fixed. Tap a loose number to lift it.</div>'+
   tools('nineHint','nineReset','undoNine15',nineOwner15!==s||!undoNine15.length,'checkNine','Test the square',!!available.length);
  open('nine','The ninth stone','heart',left,right,'8 + 3 + 4 = 15. The center is 5. Opposite corners total 10.',hint,
   count===8?'All eight lines match':count+' / 8 lines complete',count===8,available.length?'digit:'+available[0]:'checkNine',count,8);
 }
 return {shrine:(j,hint=false)=>j.id===1?sequence(j,hint,false):fire(j,hint),sky:(j,hint=false)=>sequence(j,hint,true),nine};
})();
