module.exports=async({ev,snap,tap,shot,fresh,p,read,scroll})=>{
await fresh();await tap('travel');await tap('atlasIn');await shot('04-zoom');await tap('atlasOut');await tap('brief:0');await shot('05-zone');await tap('dismissWorld');await tap('outdoors');await shot('06-wild');await snap(true);await tap('expeditions');await shot('07-frontier');await snap(true);await tap('find11');for(const [k,slot] of [['steel',8],['ore',9],['ink',10],['keepsake',11],['tale',12]]){await tap('purpose11:'+k);await shot(String(slot).padStart(2,'0')+'-'+k)};await tap('see11:land:0');await shot('13-storystart');await snap(true)
}

