const fs=require('node:fs'),assert=require('node:assert/strict');
const files=['rules','legends','progress','dungeon','hunt','wild','realm','vaults'];
eval(files.filter(k=>fs.existsSync('web/'+k+'.js')).map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n')+'\n('+test.toString()+')()');
function test(){
 const s=fresh();
 assert(price('keep',5).steel>price('keep',4).steel,'No price cliff after level five');
 assert.equal(buildingOrder.length,36);
 assert.equal(studies.length,120);
 assert.equal(Object.keys(districts).length,8);
 s.town.push({t:'garden',x:6,z:1,l:12,at:0});
 assert(craftCost(s,'potion').food>0);assert(checkSave(s));assert(!checkSave({...s,town:[{...s.town[0],l:13}]}));
 assert(!pay(s,{wood:-1}));assert(!pay(s,{food:NaN}));
 const v=fresh();assert(!research(v,1));assert(!research(v,0));v.domain.ink=2;assert(!research(v,0));v.town.push({t:'academy',l:1});
 assert(research(v,0));assert(!research(v,0));assert(scholarYield(v,'food')>0);
 console.log('PASS price floor, saves, research prerequisites and transaction validation');
}
