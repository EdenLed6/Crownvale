'use strict';
// Ink cutouts are drawn at book scale. The foreground changes with each chapter.
function illumination8(n){
 const [sky,glow,ridge,ink]=[
  ['#438388','#ffdf92','#4c7971','#123e43'],['#183259','#b7d9ce','#38607c','#0f2137'],
  ['#aa493e','#fed476','#a45241','#452439'],['#575186','#ffc680','#8e637e','#382c52'],
  ['#46647c','#ffda8e','#60677a','#26364c'],['#1d427f','#95ede1','#4a85a2','#122843'],
  ['#895279','#ffd4ae','#755475','#30283f'],['#993635','#ff9954','#892e37','#351c2d'],
  ['#582741','#ff894c','#8a3a37','#241b30'],['#418799','#ffe89e','#639993','#183e48']
 ][n];
 const sun=[115,186,90,208,121,208,105,167,152,143][n];
 const pine=(x,y,h)=>'<path transform="translate('+x+' '+y+') scale('+h+')" d="M0 0l-8 17 4-1-9 14 6-1-10 17 14-3v10h6V43l14 3-10-17 6 1-9-14 4 1Z"/>';
 const tower=(x,y,h)=>'<g transform="translate('+x+' '+y+') scale('+h+')"><path d="M-10 51V3h-4L0-17 14 3h-4v48Z"/><path fill="'+glow+'" d="M-2 14v-4q2-6 4 0v4Zm0 10h4v7h-4Z"/><path fill="#bd4336" d="M0-16v-11l18 5Z"/></g>';
 const beacon=x=>'<g transform="translate('+x+' 62)"><path d="M-9 20l6-14L-13-6h26L3 6l6 14Z"/><path fill="#f24a22" d="M-7-6Q-12-15 1-26q-2 8 5 10l2-6q4 10-2 16Z"/><path fill="#ffdc64" d="M-4-6l6-11 2 11Z"/></g>';
 const sword='<path fill="#fff1ba" stroke="'+ink+'" stroke-width="2" d="M154 10l6 14v33h12v6h-14v15h-8V63h-14v-6h12V24Z"/>';
 const detail=[
 '<path d="M108 83V52l36-24 32 25v29ZM100 55l44-33 45 33-44-24Z"/><path fill="'+glow+'" d="M120 60h10v10h-10zm19 0h10v10h-10Z"/><g stroke="'+ink+'" stroke-width="4" fill="none"><circle cx="178" cy="73" r="19"/><path d="M159 73h38m-19-19v38m-13-33 26 27m-26 0 26-27"/></g>',
 '<path d="M98 81l21-19 23-6 19-18 7-13 4 9 20-5-10 13-11 7-4 20 7 14h-8l-12-23-16 6-8 17h-9l3-15Z"/><circle cx="171" cy="38" r="1.6" fill="#ffc063"/>',
 sword+'<path d="M116 63h79l-14 12h-10l-9 13h-27l9-12q-24 0-28-13Z"/>',
 tower(115,53,.8)+tower(192,52,.8)+'<path d="M115 81V53l39-28 38 28v28h-23V57a15 15 0 0 0-30 0v24Z"/><path d="M143 62q5-3 5-11a6 6 0 0 1 12 0q1 9 5 11Z"/>',
 tower(108,51,.9)+'<path d="M111 80V52h10v9h9l13 16 14-9 8 2 18-19h12v-8h12v37Z"/>',
 beacon(119)+beacon(154)+beacon(189),
 tower(161,39,1.15)+tower(117,65,.66)+tower(208,62,.67),
 '<g transform="rotate(43 154 48)">'+sword+'</g><g transform="rotate(-43 154 48)">'+sword+'</g>',
 tower(112,48,1.1)+tower(198,48,1.1)+'<path d="M114 87V44h83v43h-22V65a19 19 0 0 0-38 0v22Z"/>'+beacon(156),
 tower(105,54,.76)+tower(156,36,1.12)+tower(207,54,.76)+'<path d="M100 83V60h110v23Z"/><path fill="'+glow+'" d="M146 82V69a10 10 0 0 1 20 0v13Z"/>'
 ][n];
 return '<svg viewBox="0 0 310 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="dawn8" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset=".69" stop-color="'+glow+'"/></linearGradient></defs><rect width="310" height="100" fill="url(#dawn8)"/><circle fill="#fff4c5" cx="'+sun+'" cy="40" r="23"/><path fill="'+ridge+'" d="M0 28L42 52 73 23 129 62 167 49 183 57 243 21 269 44 298 25 310 36V100H0Z"/><path fill="#fff1c7" opacity=".62" d="M54 41l19-18 22 16-17-7-2 5-5-6Z M222 34l21-13 16 15-17-9-5 6-2-4Z"/><g fill="'+ink+'">'+[2,27,50,76,239,262,293,308].map((x,k)=>pine(x,77-[64,83,48,33,38,55,78,52][k], [1.8,2,1.25,.87,.82,1.3,1.95,1.4][k])).join('')+detail+'<path d="M0 61Q38 57 76 73T156 76 Q220 59 310 71V100H0Z"/></g><path fill="'+ridge+'" d="M102 100q13-11 53-13t-23-9q62 4 27 11t14 11Z"/><path fill="none" stroke="'+ink+'" stroke-width="1.6" d="M202 16q4 0 6 3 2-3 6-3m-128-3q4 0 6 3 2-3 6-3"/><path stroke="#ffd694" stroke-width="1" fill="none" d="M7 8h296v84H7Z" opacity=".6"/></svg>';
}
