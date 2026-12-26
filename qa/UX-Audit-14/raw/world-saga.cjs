module.exports=async({ev,snap,tap,shot,fresh,p,read,scroll})=>{
const frame=async (ch,seq,n,extra='')=>{await fresh(ch,extra);for(const a of seq)await tap(a);await shot(n);console.log(n,(await snap()).slice(15).map(q=>q[0]).join(',').slice(-260))};for (const [a,n] of [['story',30],['bond',31],['city',32],['trial',33],['contract',34]])await frame(2,['travel','sagas','sagaList:0:'+a],n+'-'+a);
await frame(2,['travel','sagas','sagaAtlas'],'35-atlas');await frame(2,['travel','sagas','sagaShow:0:story:0'],'36-chapter');
await frame(2,['quest'],'37-journal');console.log(await ev("[...modal.querySelectorAll('summary')].map(s=>[s.parentNode.className,s.textContent.slice(0,18)])"));console.log(await ev("[...modal.querySelectorAll('[data-track]')].map(s=>s.dataset.track)"))
}
