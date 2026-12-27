// Legacy scenarios exercise instant construction and study. Choose it through the real Work panel.
const assert=require('node:assert/strict');
module.exports=async p=>{
 if(await p.evaluate(()=>typeof timed16==='undefined'))return; // Historical --before builds.
 for(const op of ['jobs16','jobs16:classic','jobs16:confirm','close'])
  await p.locator('[data-do="'+op+'"]:visible').last().click({timeout:8000});
 assert(await p.evaluate(()=>state.jobs16.classic&&!timed16(state)&&modal.hidden));
};
