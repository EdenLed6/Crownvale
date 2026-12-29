'use strict';

// The original six clues and final choice remain in the case record.
const rescueStops270=[
 ['Thimble Row','Match the torn hem'],
 ['Cart road','Follow the wheel marks'],
 ['Reed camp','Reach the watch tent'],
 ['Watch tent','Signal Kit'],
 ['Mill landing','Choose an escape']
];
const approach270={
 stealth:['wait','cross','cross','wait','cross'],
 talk:['letter','gate'],
 duel:['guard','thrust','evade','thrust']
};
function trailPlace270(c){return rescueStops270[c.trail270.step][0]}
function trailAction270(c){return rescueStops270[c.trail270.step][1]}
function trailCount270(c){return (c.trail270.step+1)+'/5'}
function validTrail270(t){
 if(!t||Object.keys(t).length!==3||!Number.isInteger(t.step)||t.step<0||t.step>=5||!Number.isInteger(t.beat)||t.beat<0)return false;
 const route=typeof t.way==='string'&&Object.hasOwn(approach270,t.way);
 if(t.step<2?t.way!=='':t.step===2?!route&&t.way!=='':!route)return false;
 return t.beat<[1,3,route?approach270[t.way].length:1,3,1][t.step];
}
function trailArt270(s){
 const c=caseRecord(s,0),t=c.trail270;
 if(!t||c.choice)return '';
 return [
  '<path fill="#2a7bbc" d="M12 5L3 16l5 5 4-4-2 18h20l-2-18 5 4 4-5L28 5q-8 11-16 0"/><path stroke="#ffe4a3" d="M14 21h12M12 28h16"/>',
  '<circle cx="20" cy="20" r="14" stroke="#6e391b" fill="#f2c16b" stroke-width="4"/><path d="M6 20h28M20 6v28M10 10l20 20M10 30l20-20"/>',
  '<path fill="#b55032" d="M2 32L19 6l19 26z"/><path fill="#35243a" d="M12 32l7-15 8 15z"/>',
  '<path fill="#ffdc7a" d="M2 32L19 6l19 26z"/><path fill="#35243a" d="M12 32l7-15 8 15z"/>',
  '<path fill="#96542c" d="M3 23h34l-5 8H9z"/><path fill="#fff4d5" d="M19 23V3l-13 17h13m3-13 11 12H22z"/>'
 ][t.step];
}
function trailStart270(s){
 const c=caseRecord(s,0);
 if(c.mask!==63||s.journey||c.trail270)return false;
 c.trail270={step:0,beat:0,way:''};
 return true;
}
function trailMove270(t,move){
 if(!validTrail270(t)||t.step===4)return false;
 if(t.step===2&&(!t.way||move==='change')){
  if(move!=='change'&&!Object.hasOwn(approach270,move))return false;
  t.way=move==='change'?'':move;t.beat=0;return true;
 }
 const course=[['cloth1'],['left','right','right'],approach270[t.way],['short','long','short']][t.step];
 if(move!==course[t.beat]){
  t.beat=t.step===1?Math.max(0,t.beat-1):0;
  return false;
 }
 if(++t.beat===course.length){t.step++;t.beat=0}
 return true;
}
function trailScene270(t){
 const {step,beat,way}=t;
 const shape=(name,x,y,size=1)=>'<g transform="translate('+x+' '+y+') scale('+size+')">'+dossierProp(name)+'</g>';
 const tree=(x,y)=>'<path fill="#193d40" stroke="#102431" stroke-width="2" d="M'+x+' '+y+'l-19 47h9l-17 24h54l-17-24h9Z"/>';
 const sky='<rect width="320" height="148" fill="#24405a"/><circle cx="211" cy="30" r="20" fill="#ffe6ad"/><path fill="#253341" d="M0 95L70 19l65 58 60-30 48 29 43-46 34 44v74H0Z"/>';
 const trees=Array.from({length:12},(_,i)=>tree(i<6?i*20:220+(i-6)*20,35+(19*i)%39)).join('');
 const tent='<path d="M209 112l45-76 45 76Z" fill="#b35e38" stroke="#3b2930" stroke-width="4"/><path d="M235 112l19-53 20 53Z" fill="#251d29"/><path d="M254 62l22 49" stroke="#e8af5e" stroke-width="4"/>';
 const description=['A blue hem with chevrons below the seam',(beat?'Right':'Left')+' tracks have gaps. The other tracks are continuous.','A sentry guards a tent by the mill.','A dot, a long dash and another dot.','A waterwheel towers over the escape boat.'][step];
 const art=body=>'<svg role="img" aria-label="'+description+'" viewBox="0 0 320 148">'+body+'</svg>';
 if(!step)return art('<rect width="320" height="148" fill="#472e32"/><path d="M0 109H320V148H0Z" fill="#855339"/>'+shape('woman',66,85,1.2)+
  '<path stroke="#c08b60" stroke-width="8" d="M125 19H301"/><path fill="#286b94" d="M140 19h141v92l-25-4-20 17-32-14-41 15-23-10Z"/>'+
  '<path fill="none" stroke="#ffd17d" stroke-width="4" d="M140 78l17 17 17-17 17 17 17-17 17 17 17-17 17 17 17-17M140 75h141"/>'+
  '<path fill="#287595" d="M78 96h35v19l-17-5-18 3Z"/><path fill="none" stroke="#ffda91" stroke-width="2" d="M78 100h35M78 104l6 5 6-5 6 5 6-5 6 5 5-5"/>');
 if(step===1){
  const wheel=(x,y,broken)=>'<g transform="translate('+x+' '+y+')" fill="none" stroke="#382331" stroke-width="4"><circle r="14" '+(broken?'stroke-dasharray="52 9 40"':'')+'/><path d="M0-14v28M-14 0h28"/></g>';
  const tracks=(right,broken)=>'<g transform="translate(160 132) scale('+(right?1:-1)+' 1)"><path d="M0-12Q32-16 115-44M8-3Q41-9 116-34" fill="none" stroke="#6d4835" stroke-width="5" stroke-linecap="round" '+(broken?'stroke-dasharray="15 11"':'')+'/></g>';
  return art(sky+trees+'<path fill="#c69a5b" d="M0 67L130 109H190L320 67V93L185 135l-2 13H136l-6-13L0 93Z"/>'+
   Array.from({length:beat},(_,i)=>'<path fill="#456445" stroke="#f4dc8d" stroke-width="2" d="M'+(64+i*30)+' 112v25m0-25h20l-4 7 4 6h-20"/>').join('')+tracks(false,!beat)+tracks(true,!!beat)+'<ellipse cx="161" cy="77" rx="60" ry="7" fill="#111a28" opacity=".55"/><path d="M118 26h87l-9 29h-70z" fill="#a06434" stroke="#43292a" stroke-width="4"/>'+
   wheel(139,60,true)+wheel(181,60,false)+shape('guard',160,135,.42));
 }
 if(step===4)return art(sky+trees+'<path d="M0 103H320V148H0Z" fill="#21606e"/><path d="M0 90V44L60 21L139 61V102H0Z" fill="#89523b"/><path d="M0 46L60 12L154 64H123L60 33L0 62Z" fill="#442536"/><path d="M16 61H39V86H16ZM49 61H72V86H49Z" fill="#ffda81"/>'+
  shape('wheel',122,88,1.05)+shape('boat',249,113,1.2)+'<path stroke="#80c9c0" stroke-width="3" d="M3 122H85M18 134H47M166 137H225M228 130H280"/><path fill="#432531" d="M0 122h195v8H0m12 0v18h8v-18m147 0v18h8v-18"/>'+shape('woman',59,104,.7));
 if(step===3)return art('<rect width="320" height="148" fill="#292534"/><path fill="#975235" d="M0 0H320V35L192 148H112L0 33Z"/><path fill="#392337" d="M158 16l76 132H84Z"/>'+
  '<g transform="translate(161 110)"><path fill="#527a42" d="M-17 33L-12 6h24l5 27Z"/><circle r="13" fill="#f2b68b"/><path fill="#623823" d="M-14 0A14 15 0 0 1 14 0L1-6-6-2-9-6Z"/></g>'+
  [101,131,204].map((x,i)=>'<rect rx="5" x="'+x+'" y="45" width="'+(i===1?52:12)+'" height="12" fill="'+(i<beat?'#98edce':'#ffda8f')+'"/>').join(''));
 const patrol=way==='stealth',alert=patrol&&[0,3].includes(beat);
 const player=patrol?[39,39,94,155,155][beat]:62;
 const cone=alert?'<path d="M202 84L0 106V148H172Z" fill="#febc5588"/>':'<path d="M202 84L320 118V148H282Z" fill="#febc5588"/>';
 const held=way==='duel'?'<g transform="rotate('+[-13,-56,22,-85][beat]+' 195 109)"><path d="M195 109l-36-50 31 54" fill="#cdefff" stroke="#f0d9b1" stroke-width="3"/><path stroke="#edc37e" stroke-width="5" d="M177 111l21-15"/></g>':'';
 return art(sky+trees+tent+(patrol?cone:'')+shape('woman',player,122,.72)+shape('guard',201,103,.91)+held+
  (way==='talk'?shape('letter',beat?173:121,109,.59):'')+(patrol?[39,94,155].map(x=>'<path fill="#334b4b" d="M'+(x-16)+' 148l6-23h22l10 23Z"/>').join(''):''));
}

function rescueBonus270(way){
 return {stealth:['stone',8,'Secret path · +8 stone'],talk:['food',8,'Safe passage · +8 food'],duel:['gold',8,'Seized toll · +8 gold']}[way];
}
function trailScenePanel270(s,c,card,finish,warning=''){
 const t=c.trail270,{step,way,beat}=t;
 if(step===4){
  if(!c.choice)return finish();
  return casePanel(0);
 }
 let hint='',tools='',setback='',heading=trailAction270(c);
 const button=(id,label,pic='',desc='')=>'<button type="button" data-rescue="'+id+'">'+(pic?icon(pic):'')+'<span>'+label+(desc?'<small>'+desc+'</small>':'')+'</span></button>';
 if(step===0){
  hint='Blue wool in the chute. The tailor knows the buyer by the stitching.';
  setback='The seam runs the other way. Try another swatch.';
  const motifs=['M0 25H100M0 32l10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10','M0 10H100M0 14l10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10','M0 10H100M0 14h10v10h10V14h10v10h10V14h10v10h10V14h10v10h10V14h10v10h10'];
  tools=motifs.map((line,i)=>'<button type="button" aria-label="'+['Chevrons above seam','Chevrons below seam','Square stitch'][i]+'" data-rescue="cloth'+i+'"><svg viewBox="0 0 100 40"><path stroke="#ffcf8c" stroke-width="3" fill="none" d="'+line+'"/></svg></button>').join('');
 }else if(step===1){
  heading='Follow the wagon · '+beat+'/3';
  hint=beat?'The broken rim skips a mark.':'“A carter in blue. One rim was missing a piece.”';
  setback='Those tracks run to a dead end. Backtrack one fork.';
  tools=button('left','Left fork')+button('right','Right fork');
 }else if(step===2&&!way){
  hint='A guard blocks the tent. You find a sealed order under the wagon.';
  tools=button('stealth','Sneak','map',c.choice?'':'+8 stone')+button('talk','Parley','quest',c.choice?'':'+8 food')+button('duel','Duel','sword',c.choice?'':'+8 gold');
 }else if(way==='stealth'&&step===2){
  heading='Move in shadow · '+[0,0,1,2,2][beat]+'/3';
  hint=[0,3].includes(beat)?'The lantern sweeps your path.':'The guard faces the camp.';
  tools=button('wait','Wait')+button('cross','Cross');
  setback='Spotted. Slip back to the first rock.';
 }else if(way==='talk'&&step===2){
  heading='Turn the guard';
  hint=beat?'“The toll keeper signed it. What can you offer for the boy?”':'“You call me a thief? Show me who ordered this.”';
  tools=beat?button('gate','Safe passage')+button('chains','A prison cell'):button('wool','Show wool')+button('letter','Show letter');
  setback='The guard refuses. Try another bargain.';
 }else if(way==='duel'&&step===2){
  heading='Disarm the guard · '+Math.floor(beat/2)+'/2';
  hint=['High cut. Catch it on your shield.','His arm is exposed.','A heavy blow will break your shield.','He misses and falls to one knee.'][beat];
  tools=button('guard','Block','shield')+button('evade','Dodge','helm')+button('thrust','Strike','sword');
  setback='You lost your footing. The guard attacks again.';
 }else{
  hint='Kit taps from the tent. Echo his signal to bring him out.';
  tools=button('short','Short')+button('long','Long');
  setback='Kit falls silent. Repeat the whole signal.';
 }
 const approach=step===2&&way?'<button type="button" class="change270" data-rescue="change">Change approach</button>':'';
 const root=card('<section class="trail270"><h3>'+(c.choice?'Memory · ':'')+heading+'</h3>'+trailScene270(t)+'<p role="status">'+(warning||hint)+'</p><div class="actions270">'+tools+'</div>'+approach+'</section>');
 root.onclick=e=>{
  const pick=e.target.closest('[data-rescue]');
  if(!pick||!root.isConnected||s!==state||s.journey)return;
  const ok=trailMove270(t,pick.dataset.rescue);
  save();screen();if(ok)soundCue('rune');
  trailScenePanel270(s,c,card,finish,ok?'':setback);
 };
}
