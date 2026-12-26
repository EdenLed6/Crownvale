'use strict';
// The four trade outfits in the street are the same four neighbors on the roster.
const residents43=[
 ['Nara','Baker','food','#269888'],['Lysa','Trader','gold','#bf4451'],
 ['Eron','Smith','fire','#5061aa'],['Seth','Jeweller','gem','#338056']
];
const pairs43=[
 {team:[0,1],site:'farm',load:0,good:'food',amount:3,
  scene:'Nara saved the last flour. Lysa offers a ferry to the flooded camp.',
  end:'Their oven now feeds both banks.'},
 {team:[1,2],site:'forge',load:1,good:'stone',amount:3,
  scene:'Lysa found a crate of cracked bells. Eron can melt them for a new kiln.',
  end:'The first ingot still rings when struck.'},
 {team:[0,2],site:'granary',load:2,good:'wood',amount:3,
  scene:'Nara opens her granary. Eron brings an iron stove for the sick.',
  end:'A warm kitchen waits at every lock.'},
 {team:[2,3],site:'academy',load:3,good:'gold',amount:2,
  scene:'Seth cut a prism. Eron has one frame left before the festival.',
  end:'They fill the night school with painted light.'},
 {team:[0,3],site:'garden',load:0,good:'food',amount:4,
  scene:'Seth found seeds in a sunken locket. Nara has one bed to spare.',
  end:'Pilgrims bring cuttings from the lost orchards.'},
 {team:[1,3],site:'cartographer',load:3,good:'gold',amount:3,
  scene:'Lysa found a map drawn in salt. Seth can set it behind glass.',
  end:'The old shipping lane shines on the chart.'}
];
const neighbors43=[
 ['garden','potion'],['mine','ore'],['infirmary','potion'],
 ['archive','ink'],['alchemist','ink'],['harbor','ore']
];
function crewNear43(s,i){
 const [near]=neighbors43[i];
 return s.town.find(b=>b.t===pairs43[i].site&&s.town.some(t=>t.t===near&&Math.hypot(t.x-b.x,t.z-b.z)<=6));
}
function crewEvents43(s){
 const sum=o=>Object.values(o||{}).reduce((n,x)=>n+x,0);
 return [s.victories??0,sum(s.explorations),sum(s.outlands),s.echo43?.record?.length||0];
}
function validCrew43(s){
 const c=s.people43;
 if(c===undefined)return true;
 if(!c||!Number.isInteger(c.work)||!pairs43[c.work]||s.chapter<2||!Number.isInteger(c.last)||c.last< -1||c.last>3)return false;
 const ok=(a,n,cap)=>Array.isArray(a)&&a.length===n&&a.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=cap);
 if(!ok(c.seen,4,Number.MAX_SAFE_INTEGER)||!ok(c.bond,6,12)||!ok(c.pick,6,2))return false;
 const now=crewEvents43(s);
 if(!c.seen.every((n,k)=>Number.isSafeInteger(now[k])&&n<=now[k]))return false;
 const sum=a=>a.reduce((n,x)=>n+x,0),trust=sum(c.bond);
 return trust<=Math.max(0,sum(c.seen)*2-1)&&(c.last<0?trust===0:c.seen[c.last]>0&&trust>0)&&
  c.pick.every((v,k)=>!v||c.bond[k]>=4);
}
function workOpen43(s,i){
 const a=pairs43[i];
 return !!a&&!!lvl(s,a.site)&&!!lvl(s,'market');
}
function pairName43(i){return pairs43[i].team.map(j=>residents43[j][0]).join(' + ')}
function hire43(s,i){
 if(s.journey||s.chapter<2||!Number.isInteger(i)||!workOpen43(s,i)||s.people43?.work===i)return false;
 const c=s.people43??={seen:crewEvents43(s),last:-1,bond:Array(6).fill(0),pick:Array(6).fill(0)};
 resolveCrew43(s);
 c.work=i;
 return true;
}
function craft43(s,i,n){
 const c=s.people43;
 if(s.journey||!c||c.work!==i||!workOpen43(s,i)||c.pick[i]||![1,2].includes(n)||c.bond[i]<4||c.bond[i]>=12)return false;
 c.pick[i]=n;
 recordDeed(s,pairName43(i)+' · '+(n===1?cargo42[pairs43[i].load].name:arrivals42[i][0]));
 return true;
}
// One cursor per kind of activity prevents old wins, reloads and map caches paying a second time.
function resolveCrew43(s){
 const c=s.people43;
 if(!c)return;
 const i=c.work,a=pairs43[i],now=crewEvents43(s);
 for(let k=0;k<now.length;k++){
  if(!Number.isSafeInteger(now[k])||now[k]<=c.seen[k])continue;
  c.seen[k]=now[k];
  if(!workOpen43(s,i))continue;
  const prior=c.bond[i],gain=c.last>=0&&k!==c.last?2:1;
  c.bond[i]=Math.min(12,prior+gain);c.last=k;
  const special=k===2&&prior===12&&crewNear43(s,i);
  const good=special?neighbors43[i][1]:a.good,n=special?1:a.amount;
  const bag=good==='ore'||good==='ink'?s.domain:s;
  bag[good]+=n;
  const note=prior<12&&c.bond[i]===12?' · Both trades ready':prior<4&&c.bond[i]>=4?' · Choose a trade at Highkeep':'';
  recordDeed(s,pairName43(i)+' · +'+n+' '+good+note);
 }
}
function crewExtra43(s,op,k){
 const c=s.people43;
 if(!c)return 0;
 const load=op==='load';
 return pairs43.reduce((n,a,i)=>n+Number((load?a.load:i)===k&&(c.bond[i]===12||c.pick[i]===(load?1:2))),0);
}
function crewHouse43(s){
 const c=s.people43,i=c?.work,a=pairs43[i],n=c?.bond[i],choice=c?.pick[i],ready=a&&workOpen43(s,i);
 const title=!a?'Choose':!ready?'Paused':n>=4&&n<12&&!choice?'Pick a trade':pairName43(i);
 const roster=pairs43.map((p,k)=>{
  const need=!lvl(s,'market')?'market':!lvl(s,p.site)?p.site:'';
  const msg=need?'Build '+structures[need][0]:'+'+p.amount+' '+p.good+' per win';
  return '<button type="button" data-do="hire43:'+k+'" aria-pressed="'+(i===k)+'" '+(need?'disabled':'')+'>'+
   '<span>'+p.team.map(j=>'<i style="background:'+residents43[j][3]+'">'+art(residents43[j][2])+'</i>').join('')+
   (c?.bond[k]?'<b>'+c.bond[k]+'/12</b>':'')+'</span>'+pairName43(k)+'<small>'+msg+'</small></button>';
 }).join('');
 let active='';
 if(a){
  const cargo=cargo42[a.load],event=arrivals42[i],[near,good]=neighbors43[i];
  const special=n===12?'<small>'+(crewNear43(s,i)?'✓ ':'')+structures[a.site][0]+' + '+structures[near][0]+' within 6 tiles · Frontier wins give 1 '+(good==='ink'?'insight':good)+' instead.</small>':'';
  const project=(side,name,k)=>{
   const unlocked=choice===side||n===12;
   const label=(unlocked?'✓ ':n>=4&&!choice?'':'Trust '+(choice?12:4)+' · ')+name;
   return btn('craft43:'+i+':'+side,'<span>'+label+'</span> +1 '+ledgerIcon(k),unlocked?'earned43':'',label+' plus one '+(ledger4[k]?.[0]||k),!ready||!!choice||n===12||n<4);
  };
  active='<section role="status"><b>'+a.team.map(j=>residents43[j][0]+' · '+residents43[j][1]).join(' + ')+'</b>'+
   '<small>'+(!ready?'Restore '+structures[!lvl(s,'market')?'market':a.site][0]:n===12?a.end:n>=4?a.scene:structures[a.site][0]+' · +'+a.amount+' '+a.good+' per win')+'</small>'+
   '<div class="bond43">Trust '+n+'/12'+meter(n,12)+'</div>'+
   '<small>'+(n===12?'Both bonuses stay with your town.':n>=4&&!choice?'Pick one now. Keep both at 12.':'Permanent bonuses at 4 and 12.')+'</small>'+special+
   (n<4?'<small>Next · '+icon('chest')+' '+cargo.name+' / '+icon('gold')+' Bazaar</small>':project(1,'Ship '+cargo.name,cargo.out)+project(2,'Bazaar · '+event[0],event[4]))+'</section>';
 }
 const last=['dungeon','wild lands','frontier','story'][c?.last];
 return '<details class="crew43"><summary>'+icon('helm')+'Town pairs · '+title+'</summary><div>'+
  '<small>One pair · Switch freely</small>'+active+
  '<small>'+(last?'Repeat '+last+' +1 · Change +2':'First win or case · +1 trust')+'</small>'+
  '<div class="roster43">'+roster+'</div></div></details>';
}
function peopleAction43(op,k,v){
 if(state.journey||activeService()!=='keep'||!/^[0-5]$/.test(k))return true;
 const ok=op==='hire43'?hire43(state,+k):craft43(state,+k,+v);
 if(!ok)return true;
 save();screen();rebuild();
 const box=modal.querySelector('.crew43');
 if(box){
  council(!!modal.querySelector('.cargoHouse42')?.open);
  const updated=modal.querySelector('.crew43');
  updated.open=true;updated.querySelector('summary').focus({preventScroll:true});
  updated.scrollIntoView({block:'nearest'});
 }
 soundCue('gear');return true;
}

// Use existing navigable tiles. The pair walks side by side and signals at each end.
function neighborWalk43(s,routes,register){
 const c=s.people43;
 if(!c||!workOpen43(s,c.work))return;
 const a=pairs43[c.work],level=c.bond[c.work],near=level===12&&crewNear43(s,c.work);
 const sites=near?[near]:s.town.filter(b=>b.t===a.site);
 let nearest=Infinity,route;
 for(const path of routes)for(const edge of [path[0],path.at(-1)])for(const b of sites){
  const d=(edge.x-b.x)**2+(edge.z-b.z)**2;
  if(d<nearest){nearest=d;route=path}
 }
 if(level<4)return {team:a.team,route,level};
 const site=sites[0],angle=(site.turn||0)*PI/2;
 const x=site.x+1.16*(Math.cos(angle)+Math.sin(angle)),z=site.z+1.16*(Math.cos(angle)-Math.sin(angle));
 const frame=new T.Group(),light=new T.Group();
 post(frame,0x733a2a,0,1,0,.072,2);
 box3(frame,0xbe8042,0,1.95,0,.99,.11,.13);
 for(const [k,j] of a.team.entries()){
  const pos=k?.333:-.333,hue=parseInt(residents43[j][3].slice(1),16);
  box3(light,hue,pos,-.33,0,.307,.63,.171);
  box3(light,near?0xb0ffe0:0xffcf63,pos,-.315,.012,.235,.235,.213).rotation.z=.785;
 }
 const pole=register(bake(frame,false)),mark=register(bake(light,false));
 pole.position.set(x,0,z);mark.position.set(x,1.94,z);pole.rotation.y=mark.rotation.y=angle;
 mark.name='crewLantern43';
 return {team:a.team,route,level,mark};
}
