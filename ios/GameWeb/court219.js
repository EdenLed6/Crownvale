'use strict';
// Players can ignore the council. Only successful, active play advances its clock.
const realms219=[
 ['Aster','Lady Orra','River folk','#369896','#174b54','food'],
 ['Veyr','Thane Jor','Iron clans','#dc7954','#723940','steel'],
 ['Linwood','Queen Alys','Wood courts','#93ae68','#314b44','wood']
];
const petitions219=[
 ['The empty granary','Aster has a week of flour. A grain barge is for sale.',0,'Buy the barge','Let Veyr bid','Keep it neutral'],
 ['Harbor of strangers','A flood left Linwood families at the city gates.',4,'Shelter families','Send to Aster','Open a camp'],
 ['The broken causeway','Veyr can reopen the road if the stone arrives.',5,'Repair the pass','Close the ford','Ferry refugees'],
 ['The fever ships','Sick sailors are trapped below deck in Aster.',3,'Send healers','Divert to Veyr','Quarantine'],
 ['The orchard levy','Linwood asks for arms to stop the winter levy.',2,'Equip scouts','Back collectors','Broker a truce'],
 ['Chairs for the truce','Veyr will seat its rivals for the first time.',1,'Host delegates','Refuse talks','Meet outside'],
 ['The drifting mill','Aster millers found an abandoned grain store.',0,'Feed the coast','Sell the grain','Keep a reserve'],
 ['The white banners','Linwood archers want to desert before winter.',4,'Issue cloaks','Turn them in','Give passage'],
 ['The quarry strike','Veyr masons abandoned a fortress under siege.',5,'Finish the walls','Sabotage walls','Move the town'],
 ['The border hospital','Aster asks to treat captured enemies.',3,'Heal everyone','Trade prisoners','Send witnesses'],
 ['One last watch','Linwood riders report a column in the fog.',2,'Arm the watch','Tip off Aster','Light beacons'],
 ['The long table','Veyr offers to write a charter for all three crowns.',1,'Found a union','Reject the seal','Split the seats']
];
const loads219=['Bread','Furniture','Weapons','Medicine','Clothing','Bricks'];
const courtPaid219=new WeakSet();
function freshCourt219(){
 return {turn:0,pending:-1,history:[],roads:0,grain:[7,6,5],army:[3,4,3],favor:[0,0,0],land:[0,1,2,0,2,1,1,2,0,0,2,1,1,0,2,2,1,0,2,1],change:null};
}
function validCourt219(s){
 const v=s.court219;if(v===undefined)return true;
 const int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
 const list=(x,n,a,b)=>Array.isArray(x)&&x.length===n&&Array.from(x).every(y=>int(y,a,b));
 if(!v||!int(v.turn,1,1e8)||!Array.isArray(v.history)||v.history.length>12||!list(v.history,v.history.length,0,2))return false;
 return int(v.roads,0,1023)&&list(v.grain,3,0,12)&&list(v.army,3,1,9)&&list(v.favor,3,-5,5)&&list(v.land,20,0,2)&&
  (v.change===null||list(v.change,3,0,19)&&v.change[1]<3&&v.change[2]<3)&&
  v.history.length<=Math.ceil(v.turn/2)&&(v.pending===-1||v.pending===v.history.length&&v.pending<12&&v.turn>=2*v.pending+1);
}
function tariff219(s,i){
 const v=s.court219,k=i%3;
 return !v?0:v.favor[k]>=2?-1:v.favor[k]<=-2||v.grain[k]<2?1:0;
}
function ruler219(n){return [0,2,1][n%3]}
function moveCourt219(s){
 const v=s.court219??=freshCourt219(),t=v.turn=Math.min(1e8,v.turn+1);
 v.change=null;
 for(let k=0;k<3;k++){
  const fields=v.land.filter(x=>x===k).length;
  const tax=(t+k*3)%7===0?4:0;
  v.grain[k]=clamp(v.grain[k]+1+Math.floor(fields/4)-Math.ceil(v.army[k]/3)-tax,0,12);
  if(v.grain[k]>=6&&v.army[k]<9){v.grain[k]-=3;v.army[k]++}
  if(!v.grain[k])v.army[k]=Math.max(1,v.army[k]-1);
 }
 // The two houses already bound by a player's treaties keep their villages.
 const from=(t*7+v.history.length)%20,a=v.land[from];
 const i=nearby209(from).find(k=>v.land[k]!==a&&![1,2].includes(s.crown209?.town[k])&&v.land.filter(x=>x===v.land[k]).length>1);
 if(i!=null){
  const b=v.land[i];
  if(v.grain[b]<3&&v.grain[a]>=4){v.grain[a]-=2;v.grain[b]+=2;v.change=[i,b,b]}
  else if(v.army[a]+t%3>=v.army[b]+1&&v.favor[b]<3){
   v.land[i]=a;v.army[a]=Math.max(1,v.army[a]-1);v.change=[i,b,a];
  }
 }
 if(v.history.length<12&&v.pending<0&&t>v.history.length*2)v.pending=v.history.length;
}
function roadPledge219(s,i){
 if(!Number.isInteger(i)||i<0||i>=10||s.court219?.roads&1<<i)return;
 moveCourt219(s);
 const v=s.court219;v.roads|=1<<i;
 v.favor[i%3]=Math.min(5,v.favor[i%3]+1);
}
function courtReturn219(s,j,won){
 if(!won||!j?.cleared||j.road||!(j.hp>0)||courtPaid219.has(j))return '';
 courtPaid219.add(j);
 const prior=s.court219?.pending;
 moveCourt219(s);
 const n=s.court219.pending;
 return n>=0&&n!==prior?'<p class="news219">'+icon('crown')+petitions219[n][0]+' · Kingdom › Court</p>':'';
}
function resolveCourt219(s,n,choice){
 const v=s.court219;
 if(!v||v.pending!==n||s.journey||!Number.isInteger(n)||!petitions219[n]||![0,1,2].includes(choice))return false;
 const subject=petitions219[n][2],a=ruler219(n),b=(a+1)%3;
 if(choice===0&&!((typeof guildAid219==='function'&&guildAid219(s,subject))||pay(s,{gold:4+n})))return false;
 if(choice===1)s.gold+=3+Math.floor(n/3);
 v.favor[a]=clamp(v.favor[a]+[2,-2,0][choice],-5,5);
 v.favor[b]=clamp(v.favor[b]+[-1,1,0][choice],-5,5);
 if(choice===2){
  for(const k of [a,b])v.army[k]=Math.max(1,v.army[k]-1);
  s.domain.ink++;
 }else{
  const k=choice===0?a:b;
  v.grain[k]=Math.min(12,v.grain[k]+4);v.army[k]=Math.min(9,v.army[k]+1);
 }
 v.history.push(choice);v.pending=-1;s.xp+=25;
 return true;
}
function empire219(v){
 const largest=Math.max(...v.favor);
 return v.history.filter(x=>x===2).length>=6?'The Free Roads':largest>=3?'Alliance of '+realms219[v.favor.indexOf(largest)][0]:Math.min(...v.favor)<=-3?'The Divided Sea':'The Three Seats';
}
function shield219(k){
 const [name,,,light,dark]=realms219[k];
 return '<svg class="crest219" viewBox="0 0 48 54" aria-hidden="true"><path d="M3 6L24 2L45 6V28Q41 44 24 52Q7 44 3 28Z" fill="'+dark+'" stroke="#ffde96" stroke-width="2"/><path d="M24 5L42 8V27Q39 42 24 48Z" fill="'+light+'"/><path fill="#ffe6ac" d="'+[
 'M11 24L23 10V24ZM26 12L37 24H26ZM9 27H39L32 34H16ZM16 37Q24 34 32 37Q24 41 16 37',
 'M11 17L18 10L35 26L28 33ZM14 32L31 11L37 15L19 38ZM13 34L18 39L12 41Z',
 'M24 8L33 21H30L37 31H27V39H21V31H11L18 21H15Z'][k]+'"/></svg>';
}
function realmMap219(v){
 const tiles=v.land.map((k,i)=>{
  const x=i%4*42,y=Math.floor(i/4)*26;
  const edge=v.change?.[0]===i;
  return '<g transform="translate('+x+' '+y+')"><path d="M2 6L20 1L40 4L42 23L20 25L0 22Z" stroke="'+(edge?'#fff3a6':'#192937')+'" stroke-width="'+(edge?2:1)+'" fill="'+realms219[k][3]+'"/><text x="21" y="17" text-anchor="middle" font-size="12" font-weight="bold" fill="#0d2231">'+(edge?'★':realms219[k][0][0])+'</text></g>';
 }).join('');
 return '<svg class="climate219" role="img" aria-label="Frontier control by province" viewBox="0 0 168 130">'+tiles+'</svg>';
}
function courtPanel219(choice=-1){
 const v=state.court219||freshCourt219(),n=v.pending,p=petitions219[n],k=ruler219(n);
 const houses=realms219.map(([name,ruler],i)=>'<div>'+shield219(i)+'<span><b>'+name+'</b><small>'+ruler+'</small></span><em>'+icon('heart')+(v.favor[i]>0?'+':'')+v.favor[i]+'</em></div>').join('');
 const c=v.change,news=c?regions23[c[0]].name+' · '+(c[1]===c[2]?'Food convoy':realms219[c[2]][0]+' took the road'):'No borders lost';
 let body='<div class="court219"><section class="houses219">'+realmMap219(v)+'<div>'+houses+'</div></section><div class="dispatch219">'+news+'</div>';
 if(p){
  const a=typeof guildStock219==='function'&&guildStock219(state,p[2])?loads219[p[2]]+' -1':'Gold -'+(4+n);
  const costs=[a+' · '+realms219[k][0]+' +2','Gold +'+(3+Math.floor(n/3))+' · '+realms219[k][0]+' -2','Insight +1 · Disarm both'];
  body+='<section class="ruling219"><small>'+realms219[k][1]+' · '+(n+1)+'/12 · +25 XP</small><h3>'+p[0]+'</h3><p>'+p[1]+'</p>'+
   costs.map((cost,i)=>'<button data-do="court219:pick-'+n+'-'+i+'" aria-pressed="'+(choice===i)+'">'+icon(['food','gold','codex'][i])+'<span><b>'+p[i+3]+'</b><small>'+cost+'</small></span><strong>'+(choice===i?'✓':'›')+'</strong></button>').join('')+'</section>';
  if(choice>=0){
   const rival=(k+1)%3;
   const change=(v,i)=>realms219[i][0]+' '+(choice===2?'⚔ '+v.army[i]+' → '+Math.max(1,v.army[i]-1):'♥ '+v.favor[i]+' → '+clamp(v.favor[i]+(choice===0?(i===k?2:-1):(i===k?-2:1)),-5,5));
   body+='<div class="dispatch219">'+[k,rival].map(i=>change(v,i)).join(' · ')+'</div><button class="cta primary confirm219" data-do="court219:seal-'+n+'-'+choice+'">'+icon('crown')+'Seal decision</button>';
  }
 }else body+='<section class="calm219">'+icon(v.history.length===12?'crown':'map')+'<strong>'+(v.history.length===12?empire219(v):'Next petition · '+Math.max(1,v.history.length*2+1-v.turn)+' expedition win'+(v.history.length*2+1-v.turn>1?'s':''))+'</strong></section>';
 const lands=i=>v.land.map((owner,j)=>owner===i?regions23[j].name:'').filter(Boolean).join(' · ');
 body+='<details><summary>Houses & trade</summary>'+realms219.map(([name,,people],i)=>'<div class="tax219"><b>'+name+' · '+people+'</b><small>'+icon('food')+v.grain[i]+' '+icon('sword')+v.army[i]+' · Imports '+(['-1','±0','+1'][1+tariff219({court219:v},i)])+'</small><p>'+lands(i)+'</p></div>').join('')+'</details>';
 if(v.history.length)body+='<details><summary>Decisions · '+v.history.length+'</summary>'+v.history.map((x,j)=>'<p>'+petitions219[j][0]+' · '+petitions219[j][3+x]+'</p>').reverse().join('')+'</details>';
 panel('Court','crown',body+'</div>',false);
 if(choice>=0)modal.querySelector('.confirm219')?.scrollIntoView({block:'nearest'});
}
function courtAction219(arg){
 if(arg==='open')return courtPanel219();
 const [op,a,b]=arg.split('-'),n=+a,i=+b;
 if(state.court219?.pending!==n||!modal.querySelector('.ruling219')||![0,1,2].includes(i))return;
 if(op==='pick')return courtPanel219(i);
 if(op==='seal'&&modal.querySelector('.confirm219')?.dataset.do==='court219:'+arg){
  if(!resolveCourt219(state,n,i))return toast('Need '+(4+n)+' gold or '+loads219[petitions219[n][2]]);
  save();screen();soundCue('seal7');courtPanel219();
 }
}

function journalCourt219(root,tab){
 root.querySelector('.letters219')?.remove();
 const v=state.court219,p=petitions219[v?.pending];
 const rows=[];
 function row(type,pic,title,where,task,progress){
  if(!title)return;
  const escape=x=>escapeVale(String(x||''));
  rows.push('<article data-lane219="'+type+'">'+icon(pic)+'<div><strong>'+escape(title)+'</strong><small>'+escape(where)+'</small><span>'+escape(task)+'</span></div><b>'+escape(progress)+'</b></article>');
 }
 const g=typeof placeGuide219==='function'?placeGuide219(state):null;
 if(g&&tab===(g.done?'completed':state.places219?'active':'available'))row('investigation','fire',g.title,'Lantern Road · '+g.where,g.clue,g.progress);
 if(tab==='active'){
  if(p)row('kingdom','crown',p[0],'Kingdom · Court','A ruling awaits',v.history.length+'/12');
  const h=typeof legendGuide219==='function'?legendGuide219(state):null;
  if(h)row('investigation','heart',h.title,h.where,h.clue,h.progress);
  const f=state.fair209,r=f?.rows[f.pick];
  if(r&&r.visits.length<3)row('kingdom','gold','Street trade','Win at distinct places','Dungeon, Wild lands or open field',r.visits.length+'/3');
 }
 if(tab==='completed'&&v?.history.length)row('kingdom','crown',v.history.length===12?empire219(v):'Court decisions','Kingdom · Court','',v.history.length+'/12');
 if(!rows.length)return;
 const section=document.createElement('section');section.className='letters219';section.innerHTML=rows.join('');
 const target=tab==='available'?root.querySelector('.lanes189')||root.querySelector('.tabs161'):root.querySelector('.chapterGifts15,.claim')||root.querySelector('.tabs161');
 target?.after(section);
 for(const button of root.querySelectorAll('[data-kind189]'))button.addEventListener('click',()=>{
  for(const el of section.children)el.hidden=!['all',el.dataset.lane219].includes(button.dataset.kind189);
 });
}
function tripLabel219(sheet,j){
 const key=activeQuest(state).key;
 const mode=j.expanse!=null?j.under43?'Cavern':'Open field':j.wild?'Wilderness':'Dungeon';
 const tracked=Array.from(sheet.querySelectorAll('[data-matches161]')).some(row=>row.dataset.matches161===key);
 const badge=sheet.querySelector('.aim11 small');
 if(badge&&!badge.querySelector('.kind219')&&!badge.textContent.toLowerCase().includes(mode.toLowerCase())){
  const el=document.createElement('span');el.className='kind219';el.textContent=mode+' · ';badge.prepend(el);
 }
 if(tracked)sheet.classList.add('counts219');
}
