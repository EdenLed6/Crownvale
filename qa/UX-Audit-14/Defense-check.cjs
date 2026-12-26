'use strict';
// Only evaluate the shipped, pure turn rules. No state mutation, app or player storage.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2],'utf8');
const {sorties14,fortitude14,siegeState14}=vm.runInNewContext(src+'\n;({sorties14,fortitude14,siegeState14})');
const labels=['Hold','Swap left','Swap right'];
const data=[];
for(const [id,[title,direction,p]] of sorties14.entries()){
 const n=p.split(' ').length;
 const row={id,title,direction,waves:n,sequences:3**n};
 for(const [kind,cover] of [['open',[0,0,0]],['protected',[1,1,1]]]){
  const score=m=>siegeState14({id,hp:fortitude14[id],moves:m,cover});
  const winners=[],traps=[];
  function visit(path){
   const a=score(path);
   if(a.over){if(a.won)winners.push(path);return +a.won}
   const left=labels.map((_,i)=>visit(path+i)),after=labels.map((_,i)=>score(path+i).hp);
   if(left.some(Boolean)&&left.some((v,i)=>!v&&after[i]===Math.max(...after)))traps.push({path,hp:a.hp,after,wins:left});
   return left.reduce((x,y)=>x+y,0);
  }
  const count=visit('');
  assert.equal(count,winners.length);
  row[kind]={count,firstWin:winners[0],ambiguities:traps.length,example:traps.sort((a,b)=>a.path.length-b.path.length)[0]};
 }
 data.push(row);
}
assert.equal(data.length,12);
console.log(JSON.stringify({labels,data},null,2));
