'use strict';
// These suites test destination behavior. The timed journey itself runs in travel22.
module.exports=async function followRoad(page,command){
 if(!/^(zone:|wild:|trial:|swear:|sagaStart:|startHunt|roamHunt)/.test(command))return;
 if(!await page.evaluate(()=>!!state.journey?.road))throw Error('No road on '+command);
 for(let leg=0;leg<5;leg++){
  await page.locator('[data-do="walkRoad"]').tap();
  if(await page.evaluate(()=>{tickRoad(30);return !state.journey.road}))return;
 }
 throw Error('Did not reach '+command);
};

