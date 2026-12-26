function oldField(s,id,legend=false){
 if(legend&&(id!==0||s.chapter<2))return false;
 if(s.journey||!zones[id]||s.chapter<zones[id][3])return false;
 const nodes=[],add=(t,x,z,extra={})=>nodes.push({t,x,z,...extra});
 for(const [x,z] of [[-3.1,7.2],[5,4],[-7,0],[5,-7]])add('wood',x,z);
 for(const [x,z] of [[3.45,6.6],[-4,2.4],[7,-2],[-5,-7.4]])add('stone',x,z);
 for(const [x,z] of [[2.4,3.3],[-6,6],[6,-5]])add('food',x,z);
 add('chest',-5,-3);
 if(id===1||id===2)add('shrine',0,-8);
 if(id===0)add('track',-.56,5.5);
 const foes=id===3?[[0,-7],[4,1]]:[[-1.6,1.2],[2.1,-3.7],[-7,-7.7]];
 foes.forEach(([x,z],i)=>{
  const boss=id===3&&!i,hp=boss?388:42+id*22;
  add(boss?'boss':id===1?'boar':'wolf',x,z,{hp,max:hp,range:boss?3.1:1.95,rest:.35,damage:boss?34:10+id*4});
 });
 if(legend){
  const king=nodes.at(-1),h=278+Math.min(750,60*s.hunts);
  Object.assign(king,{x:0,z:-8,legend:true,hp:h,max:h,range:2.72,damage:26+Math.min(50,s.hunts*3)});
 }
 s.visits++;s.journey={legend,x:0,z:8,id,hp:health(s),nodes,face:Math.PI,kills:0,loot:cost(),xp:0,lights:[false,true,false,false,true],order:[]};
 return true;
}

