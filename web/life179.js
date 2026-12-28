'use strict';
// Draw only on clear ground outside the building and off walking routes.
function yardScenes179(tile,alleys){
 const taken=new Set(alleys.flat().map(p=>p.x+128*p.z)),shows=[];
 const plan=[['barracks','drill'],['farm','farm'],['mill','mill'],['quarry','quarry'],['farm','flock'],['market','trader'],['stable','horse']];
 for(const [site,role] of plan){
  const b=state.town.find(o=>o.t===site);
  if(!b)continue;
  const post=posts17.findIndex(([t])=>t===role);
  const a=(b.turn||0)*Math.PI/2;
  for(const [side,z] of [[1,2],[-1,2],[2,1],[-2,1],[2,0],[-2,0],[2,-1],[-2,-1],[1,-2],[-1,-2],[0,2],[0,-2],[1,3],[2,3],[0,3],[-1,3],[-2,3],[-2,-2],[2,2],[-2,2],[2,-2],[3,1],[-3,1],[3,-1],[-3,-1]]){
   const x0=Math.round(b.x+side*Math.cos(a)+z*Math.sin(a)),z0=Math.round(b.z+z*Math.cos(a)-side*Math.sin(a)),key=x0+128*z0;
   if(taken.has(key)||tile(x0,z0)?.t!=='land')continue;
   taken.add(key);
   const actor=new T.Group(),body=new T.Group(),part=new T.Group();
   const animal=role==='flock'||role==='horse',horse=role==='horse';
   if(animal){
    const hide=horse?0x914829:0xfff3ce;
    for(const x of [-.13,.13])for(const y of [-.21,.21])box3(body,0x49352b,x,.15,y,.09,.3,.092);
    box3(body,hide,0,.36,0,.416,.324,.662);
    box3(body,horse?0x3f2722:hide,0,.358,-.34,.136,.21,.149);
    if(horse){box3(body,0x5b291a,0,.51,0,.439,.112,.292);box3(part,hide,0,.12,.06,.244,.43,.21)}
    const top=horse?.32:0;
    box3(part,horse?hide:0x674838,0,top,.161,.254,.259,.348);
    for(const d of [-1,1])box3(part,0x40271f,d*.122,top+.12,.118,.099,.135,.08);
   }else{
    const drill=role==='drill',market=role==='trader',cloth=drill?0x284579:market?0xb54428:0x278368;
    for(const d of [-1,1])box3(body,0x513123,d*.1,.2,0,.143,.35,.174);
    box3(body,cloth,0,.48,0,.367,.37,.31);
    box3(body,0xe5a873,0,.767,0,.31,.28,.32);
    box3(body,drill?0xb2c3d6:0xffc354,0,.928,0,.426,.137,.414);
    for(const d of [-1,1])box3(part,0xf2d19d,d*.2,0,.139,.116,.138,.351);
    if(drill){
     box3(part,0x69341f,0,0,.355,.56,.078,.079);
     box3(part,0xe2ebf6,.15,.301,.355,.093,.69,.05);
    }else{
     box3(part,0x89522e,0,.077,.347,.56,.2,.29);
     const ware=market?0xd74726:post===0?0xf1ba3c:post===1?0xb98146:0x9e9faa;
     for(let i=-1;i<=1;i++)box3(part,ware,i*.151,.194,.363,.136,.15,.226);
    }
   }
   const moving=bake(part,false),base=bake(body,false);
   moving.position.set(0,animal?.461:.607,animal?.278:0);actor.add(base,moving);
   actor.position.set(x0,.044,z0);actor.rotation.y=a+(side>0?-.84:.84);actor.name='Yards179';
   actor.scale.setScalar(horse?1.07:.86);
   root3.add(actor);cityScenery.push(actor);
   shows.push({actor,moving,post,role,animal,b,level:b.l,base});break;
  }
 }
 const updatePeople=typeof life190==='function'?life190(alleys,tile):null;
 const deliveries=typeof guildLife219==='function'?guildLife219(state,tile):null;
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
 return t=>{
  updatePeople?.(t);
  deliveries?.(t);
  for(const {actor,moving,post,role,animal,b,level,base} of shows){
   const n=post<0?1:postCount250(state,b);
   actor.userData.role=n?role:'idle';
   base.visible=moving.visible=!!n;
   if(!n)continue;
   const time=state.motion6||reduced?.matches?0:t*(1+.12*(n-1)+.035*Math.min(8,level-1));
   const phase=time+actor.position.x;
   if(animal)moving.rotation.x=.36+.68*Math.sin(phase*1.5);
   else if(role==='drill')moving.rotation.x=-.33+1.2*Math.sin(phase*3);
   else{
    moving.position.y=.61+.114*Math.sin(phase*2.36);
    moving.rotation.x=.17*Math.cos(phase*2.36);
   }
  }
 };
}
