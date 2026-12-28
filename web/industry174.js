'use strict';
// A haul is held until the player chooses to process it. A trip never spends city stock.
const chains174=[
 {find:'Sunmint',from:'Briarwood',site:'alchemist',out:'potion',name:'Tonics',pic:'potion',n:2},
 {find:'Ironwood',from:'Gloamwood',site:'carpenter',out:'lockpicks',name:'Picks',pic:'brassKey',n:2},
 {find:'Magnetite',from:'Frostmere',site:'mine',out:'bars',name:'Ingot',pic:'fire',n:1}
];
const routes174={
 zone:[0,1,2,2],
 wild:{wood:1,coast:0,dunes:1,frost:2,ember:2,marsh:0,peaks:2,isles:1,ash:2,hollow:1,thorn:0,veil:0},
 land:[1,0,2,2,1,0,1,2,2,1,1,2,2,0,0,0,0,1,1,2],
 saga:[1,0,2,2,0,0,1,2,2,1,1,2]
};
function cargoIndex174(key){
 const [type,k]=key.split(':');
 return Object.hasOwn(routes174,type)&&Object.hasOwn(routes174[type],k)?routes174[type][k]:-1;
}
function validCargo174(c){
 return c===undefined||Array.isArray(c)&&c.length===3&&chains174.every((_,i)=>Number.isInteger(c[i])&&c[i]>=0&&c[i]<=3);
}
function linked174(s,i,peer){
 const a=posts17[i][0],b=chains174[i].site;
 for(const m of s.town)if(m.t===a&&(!s.local250||postCount250(s,m))){
  const partner=s.town.find(n=>n.t===b&&Math.hypot(m.x-n.x,m.z-n.z)<7);
  if(partner){if(peer)peer(m,partner);return true}
 }
 return false;
}
function award174(s,key){
 const i=cargoIndex174(key);
 if(i<0)return '';
 s.cargo174??=[0,0,0];
 const full=s.cargo174[i]===3;
 if(!full)s.cargo174[i]++;
 return (full?'Full · ':'+1 ')+chains174[i].find+' · Work › Supplies';
}
function amount174(s,i){return chains174[i].n+Number(i===2&&s.houses174?.[i]===4)+Number(i===0&&typeof artReady179==='function'&&artReady179(s,'alchemist'))}
function terms174(s,i){
 const r=chains174[i],[source,k,worker,id]=posts17[i],stock=s.cargo174?.[i]||0;
 const holder=i===2?s.domain:s,amount=holder[r.out]||0;
 const linked=linked174(s,i),cost=linked?4:8;
 const block=!stock?'Win · '+r.from:!lvl(s,source)?'Build '+structures[source][0]:
  !s.posts17?.[i]?'Production › '+worker:!lvl(s,r.site)?'Build '+structures[r.site][0]:
  i===2&&!lvl(s,'forge')?'Build Smithy':!lvl(s,'academy')?'Build Academy':
  !s.domain.known.includes(id)?'Research › '+studies[id].name:s[k]<cost?'Need '+(cost-s[k])+' '+k:
  amount>(i===1?999:Number.MAX_SAFE_INTEGER)-amount174(s,i)?'Stock full':'';
 return {block,amount,holder,linked,cost,stock,k};
}
function process174(s,i){
 if(s.journey||s.front16||!Number.isInteger(i)||!chains174[i])return false;
 const r=chains174[i],{block,holder,amount,cost,k}=terms174(s,i);
 if(block)return false;
 s.cargo174[i]--;s[k]-=cost;holder[r.out]=amount+amount174(s,i);
 s.houses174??=[0,0,0];
 if(!s.houses174[i])s.houses174[i]=1;
 recordDeed(s,r.find+' → '+amount174(s,i)+' '+r.name);
 return true;
}
function source174(s,key){
 const i=cargoIndex174(key),r=chains174[i];
 if(!r)return '';
 const goal=houseGoal174(s,key),h=houses174[goal];
 return '<div class="source174">'+(h?'<small>'+h[0]+' · '+h[3]+'</small>':'')+glyph(r.pic)+r.find+' → '+r.name+'<b>'+((s.cargo174?.[i]||0)===3?'Full':'+1 on win')+'</b></div>';
}
function supplyLine174(s,i,prompt){
 const r=chains174[i],{block,cost,stock,linked,k}=terms174(s,i);
 const a=structures[posts17[i][0]][0],b=structures[r.site][0];
 return '<article>'+houseCard174(s,i,prompt)+'<header>'+glyph(r.pic)+'<b>'+r.find+' · '+stock+'/3</b><span>'+amount174(s,i)+' '+r.name+'</span></header>'+
  '<small>'+(linked?'✓ ':'')+(s.local250?'Staffed ':'')+a+' + '+b+' · '+(linked?'½ cost':'Within 7 tiles for ½ cost')+'</small>'+
  btn('jobs16:make-'+i,block?glyph('lock')+block:'Use 1 '+r.find+' + '+cost+' '+k+' › '+amount174(s,i)+' '+r.name,block?'':'primary','',!!block)+'</article>';
}
function supplies174(s,open,prompt){
 const total=s.cargo174?.reduce((a,b)=>a+b,0)||0;
 if(!total&&!s.chapter&&!s.houses174)return '';
 const priority=i=>s.houses174?.[i]===2?0:s.houses174?.[i]===1?1:s.cargo174?.[i]?2:3;
 const rows=chains174.map((r,i)=>i).sort((a,b)=>priority(a)-priority(b));
 return '<details class="supply174"'+(open?' open':'')+'><summary>'+glyph('bag')+' Supplies · '+total+(total===1?' crate':' crates')+(s.houses174?.includes(2)?' · Choose':'')+'</summary>'+
  rows.map(i=>supplyLine174(s,i,prompt)).join('')+'</details>';
}
function site174(s,t){
 const i=chains174.findIndex((r,k)=>r.site===t||posts17[k][0]===t);
 if(i<0||!s.cargo174)return '';
 const r=chains174[i],terms=terms174(s,i);
 return '<div class="source174">'+glyph(r.pic)+'Work › Supplies · '+r.find+' → '+r.name+'<b>'+terms.stock+'/3</b></div>';
}
function placement174(s,town,next,peer){
 const i=chains174.findIndex((r,k)=>r.site===next.t||posts17[k][0]===next.t);
 if(i<0||!s.cargo174)return '';
 const before=linked174(s,i);
 const after=linked174({...s,town},i,(a,b)=>{if(peer&&(a===next||b===next))peer(a===next?b:a)});
 return before===after?'':chains174[i].name+' · '+(after?'½ cost':'Full cost');
}

// 1 means commissioned, 2 returned, 3 and 4 are mutually exclusive settlements.
const houses174=[
 ['The Last Lantern','zone:1','Amber Pass','Reach the sick choir. Win above half health.','The singers live. Where should their doctor serve?',['Open a clinic','+12 max HP'],['Join the healers','+10 tonic healing']],
 ['The Broken Span','wild:coast','Windward Reach','Guide the wreckers. Clear the coastal route.','The rescued smiths bring tools. Who receives them?',['Train locksmiths','+2° pick margin'],['Train sawyers','+2 wood per staffed win']],
 ['The Iron Choir','zone:3','Cinder Gate','Recover the miners’ bell. Defeat Orrek.','The mine reopens. Where does the first casting go?',['Forge a blade','+4 attack'],['Cast moulds','+1 ingot per batch']]
];
function validHouses174(v){
 return v===undefined||Array.isArray(v)&&v.length===3&&houses174.every((_,i)=>Number.isInteger(v[i])&&v[i]>=0&&v[i]<=4);
}
function houseGoal174(s,key){
 return houses174.findIndex((h,i)=>h[1]===key&&s.houses174?.[i]===1);
}
function houseTrail174(s,j){
 if(j.legend||j.trial||j.oath||j.saga||j.commission||j.expanse!=null)return '';
 const i=houseGoal174(s,trailKey(j)),h=houses174[i];
 if(!h)return '';
 const weak=i===0&&j.hp<=health(s)/2;
 return '<div class="source174">'+glyph(chains174[i].pic)+h[0]+'<small>'+(weak?'Heal before returning · Need '+(Math.floor(health(s)/2)+1)+' HP':j.cleared?'✓ Return alive':h[3])+'</small></div>';
}
function houseReturn174(s,j,won){
 if(j.legend||j.trial||j.oath||j.saga||j.commission||j.expanse!=null)return '';
 const i=houseGoal174(s,trailKey(j));
 if(i<0)return '';
 const [title,,,task]=houses174[i];
 if(!won||!j.cleared||i===0&&j.hp<=health(s)/2)return title+' · '+task;
 s.houses174[i]=2;recordDeed(s,title+' · Safe return');
 return '✓ '+title+' · Work › Supplies';
}
function chooseHouse174(s,id){
 if(!Number.isInteger(id)||id<0||id>5||s.journey||s.front16)return false;
 const i=id>>1;
 if(s.houses174?.[i]!==2)return false;
 s.houses174[i]=3+(id%2);
 recordDeed(s,houses174[i][0]+' · '+houses174[i][5+id%2][0]);
 return true;
}
function houseCard174(s,i,prompt){
 const h=houses174[i],v=s.houses174?.[i];
 if(!v)return '';
 const title='<strong>'+h[0]+'</strong>';
 if(v===1)return '<div class="tale174">'+title+'<small>'+h[2]+' · '+h[3]+'</small></div>';
 if(v>2)return '<small>✓ '+h[5+v-3].join(' · ')+'</small>';
 const choices=h.slice(5).map(([name,gain],n)=>{
  const id=i*2+n,selected=prompt==='choose-'+id;
  return btn('jobs16:'+(selected?'agree':'choose')+'-'+id,(selected?'Confirm · ':'')+name+'<small>'+gain+'</small>',selected?'primary':'');
 });
 return '<div class="tale174">'+title+'<small>'+h[4]+' · Permanent</small>'+choices.join('')+'</div>';
}
function houseNotes174(s){
 const list=houses174.flatMap((h,i)=>{
  const n=s.houses174?.[i];
  return n===1||n===2?['<p><b>'+h[0]+'</b><br>'+(n===2?'Choose a legacy · Work › Supplies':h[2]+' · '+h[3])+'</p>']:[];
 });
 return list.length?'<details class="fold notes174"><summary>Workshop stories · '+list.length+'</summary>'+list.join('')+'</details>':'';
}
