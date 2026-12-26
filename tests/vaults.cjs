const assert=require('node:assert/strict');
eval(require('node:fs').readFileSync('web/vaults.js','utf8')+'\n('+test.toString()+')()');
function test(){
 for(let n=0;n<10000;n++){
  const v=makeVault(n%12,777+n*5153);
  v.actions=[];assert(!vaultWin(v),'already solved '+n);assert(!vaultStep(v,-1));assert(!vaultStep(v,20));
  while(!vaultWin(v)){
   const i=vaultHint(v);
   assert(vaultStep(v,i),'Illegal hint at '+n);
   v.actions.push(i);assert(v.moves<90,'stuck at '+n);
  }
  assert(!vaultStep(v,0));assert(vaultValid(JSON.parse(JSON.stringify(v))));
  assert(!vaultValid({...v,moves:0}));
 }
 console.log('PASS 10000 boards in 12 families, legal hints, solved replay, invalid inputs and completion locks');
}
