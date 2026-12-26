module.exports=async({ev,snap,tap,shot,fresh,p,read,scroll})=>{
await fresh();await tap('quest');await shot('01-journal');await snap(true);await tap('close');await tap('travel');await shot('02-world');await snap(true);await tap('find11');await shot('03-find');await snap(true)
}
