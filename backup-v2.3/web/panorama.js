'use strict';
// Miniature woodcuts for the three wilderness contracts, scaled with the card.
function fieldEtching(k){
 const seed=(i)=>((i*13+7)%17)/17,wood=k==='wood',sea=k==='coast';
 const [sky,band,star,far,mid,near,accent]=wood?
 ['#13234f','#1d777c','#bcfbe9','#2a6277','#123957','#081932','#82ffdd']:sea?
 ['#56a8c2','#ffc981','#fff6be','#5095a4','#22677a','#153b4b','#f9a244']:
 ['#773355','#ee7546','#ffdc81','#cd5542','#963a45','#471c39','#ffbb53'];
 const ridge=(y,peak,c)=>'<path fill="'+c+'" d="M0 98 '+Array.from({length:19},(_,i)=>'L'+i*21+' '+(y-peak*seed(i+peak))).join(' ')+'V98Z"/>';
 const fir=(x,y,h,c)=>'<path fill="'+c+'" transform="translate('+x+' '+y+') scale('+h/60+')" d="M0 -60L-10 -35H-6L-16 -18H-10L-19 0H19L10 -18H16L6 -35H10Z"/>';
 const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const trees=repeat(16,i=>fir(i*24,83,23+23*seed(i+3),mid))+repeat(7,i=>fir(i*52-3,100,26+45*seed(i),near));
 const spire=(x,y,h)=>'<path fill="'+near+'" d="M'+x+' '+y+'l3 -'+h+' 5 -9 6 9 4 '+h+'Z"/>'+circle(x+8,y-h+4,1.8,star);
 const shape=wood?trees+repeat(29,i=>circle((i*53)%358,48+(i*23)%44,.48+seed(i)*.85,accent)):
 sea?'<path fill="'+mid+'" d="M0 65H360V96H0Z"/><path fill="'+near+'" d="M180 98L229 65L265 61L311 52L360 61V98Z"/><path fill="#fff1be" d="M275 61L280 21H289L294 58Z"/><path fill="#be4d32" d="M276 19l8-9 9 9zM278 34H291L292 42H277Z"/><path fill="#fddd70" d="M280 21L203 37L280 26Z"/>'+repeat(4,i=>'<path fill="none" stroke="'+near+'" stroke-width="1.6" d="M'+(198+13*i)+' '+(16+seed(i)*18)+'q4 -2 7 2q3 -4 7 -2"/>'):
 '<path fill="'+mid+'" d="M0 72Q85 43 189 73T370 62V98H0Z"/>'+spire(240,88,32)+spire(273,83,59)+spire(304,83,25)+'<path fill="'+near+'" d="M0 84Q145 43 215 75T361 65V98H0Z"/>';
 return '<svg aria-hidden="true" viewBox="0 0 360 96" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky'+k+'" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset="1" stop-color="'+band+'"/></linearGradient></defs><rect width="360" height="96" fill="url(#sky'+k+')"/>'+circle(wood?278:sea?231:268,37,wood?18:29,star)+ridge(68,24,far)+ridge(91,32,mid)+shape+'</svg>';
}
function contract(k){
 const w=wildRegions[k],n=state.explorations?.[k]||0;
 return btn('wildBrief:'+k,fieldEtching(k)+'<div><strong>'+w.name+'</strong><small>'+w.motto+'</small><small class="fieldGift">'+(n?'✓ '+w.gift+' · '+n+' clears':w.gift+' · +3 '+w.goods+' per harvest')+'</small></div>','contract');
}
