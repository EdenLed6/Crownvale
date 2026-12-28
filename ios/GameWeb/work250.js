'use strict';
// Old saves applied a single rate to every building with the same trade.
// Preserve the earned stock and fractional progress on the first load.
function migratePosts250(s,now=Date.now()){
 if(s.local250||!staffTotal17(s))return;
 const team=roster239(s);
 s.hands239=team.map(k=>k??null);
 posts17.forEach(([t],i)=>{
  const sites=s.town.filter(b=>b.t===t),assigned=new Set();
  if(!s.posts17[i])return;
  for(const b of sites){
   const ids=(b.employees240||[]).filter(id=>team[id]==='p'+i).slice(0,capPost250(b));
   ids.forEach(id=>assigned.add(id));
   if(ids.length)b.employees240=ids;else delete b.employees240;
  }
  team.forEach((key,id)=>{
   if(key!=='p'+i||assigned.has(id))return;
   const b=sites.find(b=>(b.employees240?.length||0)<capPost250(b));
   (b.employees240??=[]).push(id);
  });
  for(const b of sites)retimeSite250(b,s.posts17[i],b.employees240?.length||0,now);
 });
 s.local250=true;
}
function retimeSite250(b,from,to,now){
 if(b.at>=now||from===to)return;
 const old=(5-from)*60000,next=(5-to)*60000,elapsed=now-b.at;
 const complete=Math.floor(elapsed/old);
 b.at=Math.max(0,now-(complete*next+Math.floor(elapsed%old*next/old)));
}
function staffSite250(s,i,delta,now,site,id){
 migratePosts250(s,now);
 const key='p'+i,team=roster239(s),adding=delta>0;
 const b=site||s.town.find(o=>o.t===posts17[i][0]&&(adding?(o.employees240?.length||0)<capPost250(o):o.employees240?.length));
 if(!b||!s.town.includes(b)||b.t!==posts17[i][0])return false;
 const active=b.employees240||[];
 if(adding?active.length>=capPost250(b):!active.length)return false;
 if(!adding&&release239?.owner===s&&release239.key===key)id=release239.id;
 if(id==null||id<0)id=adding?team.indexOf(null):active.at(-1);
 if(adding?team[id]!==null:team[id]!==key||!active.includes(id))return false;
 retimeSite250(b,active.length,active.length+delta,now);
 s.local250=true;
 s.posts17??=[0,0,0];s.posts17[i]+=delta;
 s.hands239=team.map(k=>k??null);
 s.hands239[id]=adding?key:null;
 if(adding)point240(s,id,b);
 else{
  b.employees240=active.filter(v=>v!==id);
  if(!b.employees240.length)delete b.employees240;
 }
 if(timed16(s))staffJobs16(s);else remember239(s);
 return true;
}
// Validate both endpoints before changing either. Never create a vacancy that a
// queued job can claim in the middle of a transfer.
function transfer250(s,id,from,key,index,now=Date.now()){
 if(!from||s.journey||s.front16||!Number.isInteger(id)||!/^([pc][012]|j[1-9]\d*)$/.test(key))return;
 const team=beforeWork240(s);
 if(team[id]!==from||commitments161(s)>workforce(s))return;
 const old=team.where[id],site=s.town[index],a=+from.slice(1),n=+key.slice(1);
 const source=from[0]==='j'&&s.jobs16?.queue.find(j=>j.id===a);
 const project=key[0]==='j'&&s.jobs16?.queue.find(j=>j.id===n);
 if(!old||from===key&&(from[0]!=='p'||old===site)||source&&source.hands<=1)return;
 if(key[0]==='p'&&(site?.t!==posts17[n][0]||postCount250(s,site)>=capPost250(site)))return;
 if(key[0]==='c'&&(site?.t!=='council'||s.domain.workers[n]>=30))return;
 if(key[0]==='j'&&(!project?.hands||project.hands>=4))return;
 migratePosts250(s,now);
 if(from[0]==='p'){
  const count=postCount250(s,old);
  retimeSite250(old,count,count-1,now);s.posts17[a]--;
 }else if(source)source.hands--;
 else s.domain.workers[a]--;
 if(key[0]==='p'){
  const count=postCount250(s,site);
  retimeSite250(site,count,count+1,now);
  s.local250=true;s.posts17??=[0,0,0];s.posts17[n]++;
 }else if(project)project.hands++;
 else s.domain.workers[n]++;
 s.hands239=team.map(k=>k??null);s.hands239[id]=key;
 if(!project)point240(s,id,site);
 remember239(s);
 return {team,delta:1,project,moved:id,origin:old};
}
