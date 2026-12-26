module.exports=async({ev,snap,tap,shot,fresh,p,read,scroll})=>{
for(const [a,n] of [['tales',14],['sagas',15],['oaths',16],['steel',17],['sagaCrew',18]]){await fresh();await tap('travel');await tap(a);await shot(n+'-'+a);console.log((await snap()).slice(12).map(q=>q[0]).join(','));await ev('gameBack()');console.log('returned',await ev('!!modal.querySelector(".cvChart")'))}
await fresh();await tap('travel');await tap('outdoors');await tap('wildBrief:wood');await shot('19-wood');await tap('venture');await shot('20-road');console.log((await snap()).slice(-8))
}
