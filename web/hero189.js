'use strict';
// Existing inventory IDs identify the weapon, including when it changes kits.
const paths189=[
 {title:'Vanguard',pic:'shield',moves:[['Ward','Halve damage for 0.8s','Halve damage for 1.2s'],['Riposte','Counter for 1.4s','Counter for 2s']]},
 {title:'Cleaver',pic:'axe',moves:[['Rend','Expose nearby foes for 1s','Expose nearby foes for 1.5s'],['Stagger','Delay recovery by 0.4s','Delay recovery by 0.7s']]},
 {title:'Pikeman',pic:'sword',moves:[['Pin','Slow target for 2s','Slow target for 3s'],['Skewer','Expose for 1.5s','Expose for 2.2s']]},
 {title:'Ranger',pic:'bow',moves:[['Focus','4 m shot · +6 stamina','4 m shot · +9 stamina'],['Volley','0.55s haste','0.8s haste']]},
 {title:'Nightblade',pic:'axe',moves:[['Vanish','Reset Dodge','Reset Dodge · 0.4s ward'],['Flurry','0.5s haste','0.75s haste']]},
 {title:'Alchemist',pic:'potion',moves:[['Salve','Recover 2 life','Recover 4 life'],['Distil','Skills ready 0.6s sooner','Skills ready 1s sooner']]},
 {title:'Arbalist',pic:'bow',moves:[['Breach','Break shell · expose for 1.7s','Break shell · expose for 2.4s'],['Tether','Slow target for 2.5s','Slow target for 3.5s']]},
 {title:'Beast keeper',pic:'wolf',moves:[['Howl','Slow the pack for 2.5s','Slow the pack for 3.5s'],['Scout','Extend reach for 2s','Extend reach for 3s']]}
];
function style189(p){
 if(!p||p.slot!==0||p.id<0)return -1;
 if(p.weapon===3&&[22,70,101].includes(p.id))return 6;
 if(p.weapon===5&&[31,72,91,132].includes(p.id))return 7;
 return p.weapon;
}
function activeArm189(s){return heroCatalog[heroKit(s)?.wear[0]]}
function vow189(s,p){return s.hero?.bag?.find(v=>v.id===p?.id)}
function validArms189(s){
 for(const v of s.hero.bag){
  const a=v.vow189;
  if(a===undefined&&v.path189===undefined)continue;
  if(heroCatalog[v.id]?.slot!==0||!Array.isArray(a)||!a.length||a.length>3||new Set(a).size!==a.length||
   a.some(k=>typeof k!=='string'||!Object.hasOwn(trailTable,k))||
   v.path189!==undefined&&v.path189!==0&&v.path189!==1)return false;
 }
 const j=s.journey;
 if(!j)return true;
 for(const id of [j.sigil189,j.mark?.charge189]){
  if(id!==undefined&&(id<0||id!==activeArm189(s)?.id))return false;
 }
 if(j.mark?.reply190!==undefined&&(j.mark.reply190!==true||!(j.shot>0)||![3,5].includes(activeArm189(s)?.weapon)))return false;
 return j.mark?.charge189===undefined||j.shot>0&&[3,5].includes(activeArm189(s)?.weapon);
}
function settleArms189(s,j,fell){
 if(!j||s.journey!==j||j.sigil189===undefined)return '';
 const id=j.sigil189;delete j.sigil189;
 if(fell||!(j.hp>0)||!victoryKind(j)||!(j.kills>0))return '';
 const p=activeArm189(s);
 if(!p||p.id!==id)return '';
 const item=vow189(s,p),key=trailKey(j);
 if(!item||!Object.hasOwn(trailTable,key)||item.vow189?.includes(key)||item.vow189?.length===3)return '';
 const rank=(item.vow189??=[]).push(key);
 return '<div class="legacy189">'+glyph(p.icon)+'<b>'+p.name+'</b> · '+rank+'/3 · '+['','Second move unlocked','Hold Strike costs 1 less stamina','Both moves improved'][rank]+'</div>';
}
function pathRange189(j,n,range,fn){
 for(const other of j.nodes){
  if(other!==n&&(!enemy(other)||other.done||other.legend&&!j.tracked||dist(n,other)>range||
   other.role==='lord'&&j.found<3||j.wild&&!inSight(j,other)||j.rooms&&!clearRoom10(j,other)))continue;
  fn(other);
 }
}
// Trigger only on a landed manual power strike. The impact of a missed bolt gives nothing.
function usePath189(s,n,id){
 const j=s.journey,p=activeArm189(s);
 if(!j||j.hp<=0||j.road||!p||p.id!==id||!n||n.done||!j.nodes.includes(n)||!enemy(n)||autoArms179())return false;
 const item=vow189(s,p),path=style189(p);
 if(!item||path<0)return false;
 const rank=item.vow189?.length===3,alt=item.path189===1;
 const grant=(o,k,v)=>o[k]=Math.max(o[k]||0,v);
 switch(path){
  case 0:if(alt)grant(j,'counter',rank?2:1.4);else grant(j,'ward',rank?1.2:.8);break;
  case 1:
   if(alt)n.rest=Math.min(5,(n.rest||0)+(rank?.7:.4));
   else pathRange189(j,n,2.6,a=>grant(a,'open',rank?1.5:1));
   break;
  case 2:if(alt)grant(n,'open',rank?2.2:1.5);else grant(n,'slow',rank?3:2);break;
  case 3:
   if(alt)grant(j,'haste',rank?.8:.55);
   else if(dist(j,n)>=4){
    const cap=heroStats(s).stamina;
    j.stamina=Math.min(cap,(j.stamina??cap)+(rank?9:6));
   }
   break;
  case 4:
   if(alt)grant(j,'haste',rank?.75:.5);
   else{j.roll=0;if(rank)grant(j,'ward',.4)}
   break;
  case 5:
   if(alt)j.heroCD?.forEach((v,k)=>j.heroCD[k]=Math.max(0,v-(rank?1:.6)));
   else if(heroCanHeal(s))j.hp=Math.min(health(s),j.hp+(rank?4:2));
   break;
  case 6:
   if(alt)grant(n,'slow',rank?3.5:2.5);
   else{if(n.shell>0)n.shell=0;grant(n,'open',rank?2.4:1.7)}
   break;
  case 7:
   if(alt)grant(j,'sightBuff',rank?3:2);
   else pathRange189(j,n,3.3,a=>grant(a,'slow',rank?3.5:2.5));
   break;
 }
 j.sigil189=p.id;
 return true;
}
function pathLabel189(s){
 const p=activeArm189(s),path=paths189[style189(p)];
 if(!path)return 'Power';
 return path.moves[vow189(s,p)?.path189||0][0];
}
function tune189(s,id,mode){
 if(s.journey||!Number.isInteger(id)||!heroCatalog[id]||![0,1].includes(mode))return false;
 const v=vow189(s,heroCatalog[id]);
 if(!v?.vow189?.length||mode===(v.path189||0))return false;
 v.path189=mode;return true;
}
function explain189(p,s,controls=false){
 const path=paths189[style189(p)];if(!path)return '';
 const v=vow189(s,p),rank=v?.vow189?.length||0,mode=v?.path189||0,m=path.moves[mode];
 const progress='<span class="proof189" aria-label="'+rank+' of 3 regions">'+[0,1,2].map(i=>'<i class="'+(rank>i?'lit':'')+'"></i>').join('')+'</span>';
 if(!controls)return '<div class="arms189">'+glyph(path.pic)+'<b>'+path.title+'</b><small>Hold Strike · '+m[0]+'</small></div>';
 const hint=!rank?'Hold to hit + win · Unlock '+path.moves[1][0]:rank===3?'Both moves mastered':rank===1?'Power hit + win elsewhere · Save 1 stamina':'Win elsewhere with a power hit · Master both';
 const body=rank?'<div class="tune189">'+path.moves.map(([label,early,late],k)=>
   '<button data-do="hr:tune189:'+p.id+':'+k+'" type="button" aria-pressed="'+(mode===k)+'"><b>'+(mode===k?'✓ ':'')+label+'</b><small>'+(rank===3?late:early)+'</small></button>').join('')+'</div>':
  '<span class="learn189">'+m[0]+' · '+m[1]+'</span>';
 const trails=rank&&rank<3?'<small class="trail189">'+v.vow189.map(k=>escapeVale(routeInfo(k,s).name)).join(' · ')+'</small>':'';
 return '<section class="vow189"><div>'+glyph(path.pic)+'<strong>'+path.title+'</strong><span>Hold Strike</span>'+progress+'</div>'+body+'<small>'+hint+'</small>'+trails+'</section>';
}
function armHint189(s,p){
 const role=paths189[style189(p)];return role?'<small>'+role.title+' · Hold for '+pathLabel189(s)+'</small>':'';
}
function growArm189(s,p,item,held){
 const level=vow189(s,p)?.vow189?.length||0;if(!level)return;
 for(let k=0;k<level;k++){
  const x=(k-1)*.064,y=.057+Math.abs(x)*.44;
  jewel12(item,0x653f25,x,y,.068,.05);
  jewel12(item,level===3?0xfde696:0x59dccc,x,y,.092,.034);
 }
}
function arbalest189(g,wood,metal,gold,cut){
 const span=.395+cut*.023,trim=0xe7eff9;
 box3(g,wood,0,.099,0,.105,.88,.09);
 box3(g,metal,0,.268,.056,.058,.554,.026);
 box3(g,wood,0,-.252,0,.16,.28,.115);
 for(const side of [-1,1]){
  rail12(g,metal,0,.392,side*span*.62,.297,.054);
  rail12(g,metal,side*span*.62,.297,side*span,.195,.048);
  rail12(g,trim,side*span,.195,0,.029,.012,.052);
  jewel12(g,gold,side*span,.195,0,.041);
  rail12(g,trim,0,.63,.042*side,.56,.029,.09);
 }
 for(const y of [-.31,-.17,.013,.385])box3(g,gold,0,y,0,.16,.038,.123);
 box3(g,0xf6c583,0,.318,.095,.026,.62,.025);
}

// Read the distance at windup. Preserve the welcome tier and the scripted tells.
function response189(j,n,d,plan){
 const b=n.beast;
 if(b.tier<3||b.boss>=0&&(b.phase<2||b.turn%4!==3)||b.boss<0&&b.turn%4!==2||
  typeof terrainWards42!=='undefined'&&Object.hasOwn(terrainWards42,plan.code)||
  j.formation7?.volley||d>5.45)return plan;
 const heavy=['giant','boar','ram','bear','golem','beetle','knight'].includes(plan.body);
 const binder=['hunter','serpent','scorpion','spider','crab'].includes(plan.body);
 const caster=['mage','wraith','drake','bat','hawk'].includes(plan.body);
 const near=d<2.1,still=!j.walk;
 // A stationary archer can bait a landing, a running one must sidestep the lane.
 const code=near?(heavy?(still?'G':'Q'):binder?'Y':caster?'D':'M'):
  d>4.06?(heavy?'A':binder?'N':caster?'Z':'V'):
  heavy?'C':binder?(still?'N':'L'):caster?(still?'I':'F'):still?'J':'C';
 const cue={A:'Move',C:'Step aside',D:'Circle',F:'Circle',G:'Back off',I:'Move',J:'Move',L:'Step aside',
  M:'Back off',N:'Move',Q:'Back off',V:'Step aside',Y:'Circle',Z:'Move'}[code];
 return {...plan,code,cue};
}
