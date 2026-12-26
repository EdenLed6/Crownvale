const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),assert=require('node:assert/strict'),cp=require('node:child_process');
const dir='D:/Crownvale-Releases/14.0/UX-Audit', root=process.cwd().replaceAll('\\','/'),base='Crownvale-14-UX-Audit',out=f=>dir+'/'+f;
const get=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').replace(/\r/g,'').trim(),write=(f,t)=>fs.writeFileSync(out(f),t+'\n');
const images=fs.readdirSync(out('frames')).filter(f=>f.endsWith('.png')).sort(),frames=Object.fromEntries(images.map(f=>[f.slice(0,3),f]));assert.equal(Object.keys(frames).length,images.length);
const matrix=JSON.parse(get(out('Defense-matrix.json')));
const verify=JSON.parse(cp.execFileSync(process.execPath,[out('Defense-check.cjs'),'web/siege14.js'],{encoding:'utf8'}));assert.deepEqual(verify,matrix);assert.equal(matrix.data.filter(v=>v.open.ambiguities).length,10);
const table=matrix.data.map(v=>'| '+[v.title,v.waves,v.sequences,v.open.count,v.protected.count,v.open.ambiguities].join(' | ')+' |').join('\n');
function part(k){return get(__dirname+'/'+k+'.md')
.replace('$FRAME_COUNT',images.length).replace('$FRAME_COUNT',images.length).replace('$DEFENSE_TABLE',table)
.replace('## 8. Expeditions','## 8. Expeditions')
.replace('### 8.3 Finishing', '**Observed Auto Run through the hunt** - In an isolated chapter-two test, start Briarwood in hunt mode and tap Auto Run once. {F32} starts at 108/108, {F33} shows a 14-point hit in room 2 while moving on to the key, and {F34} shows 80/113 and a manual Decoy prompt in the seventh room. This is positive evidence for ordinary damage and boss handoff on this route. Keep the boss portrait visible when the intermediate step switches to the brass key. [web/guide.js:132] [web/journey41.js:58]\n\n### 8.3 Finishing')
.replace('P1 - wrong transaction','P1 - wrong transaction')
.replace('| P1 - wrong transaction','| P0 - paid cancellation | {W26} {W77} Pledging Ironwood and returning before Walk reduced food from 24 to 6. The ordinary road pause gave no cancellation price. [web/progress.js:63] [web/game.js:409] [web/travel.js:103] | Refund until the first step or clearly disclose and confirm the forfeiture. Check restart and repeated return. See WU20. |\n| P1 - wrong transaction')
.replace('district replacement | {C51}', 'district replacement | {C51} {C68}')
.replace('[web/guide.js:75]','[web/expanse.js:294] [web/lands42.js:125]')
.replace('The guide has 122 words across two views','The guide has 122 words across two views')
.replace(/(!?)\{([A-Z]\d\d)\}/g,(_,img,id)=>{assert(frames[id],id);return img+'['+id+(img?' '+frames[id].slice(4,-4).replaceAll('-',' '):'')+'](frames/'+frames[id]+')'})
.replace(/\[(web\/[\w.-]+):(\d+)\]/g,(_,f,n)=>'['+f+':'+n+']('+root+'/'+f+'#L'+n+')')}
function sub(name,id,num){let m=get(out(name+'.md')),title=m.split('\n')[0].replace(/^#+ (C\. )?/,'').replace(' | Crownvale 14.0','');
let body=m.slice(m.indexOf('\n')).trim().replace(/^(#+) /gm,(a,b)=> (name==='World'?b:b+'#')+' ');
return '<a id="'+id+'"></a>\n## '+num+'. '+title+'\n\n'+body}
let md=[part('lead'),part('onboard'),sub('City','city',4),part('projects'),sub('Hero','hero',6),sub('World','world',7),part('field'),part('ending')].join('\n\n');
const findings=Array.from(md.matchAll(/(?:\| (?:([ADKFLVSP]-\d\d|C\.\d\d)) (P[0-3]) \||### (H\.\d\d) \| (P[0-3]) \||\*\*(WU\d\d) (P[0-3]) \|)/g),v=>[v[1]||v[3]||v[5],v[2]||v[4]||v[6]]);
const grouped=Object.fromEntries(['P0','P1','P2','P3'].map(s=>[s,findings.filter(f=>f[1]===s).length]));
console.log(findings.length,grouped); assert.equal(findings.length,new Set(findings.map(f=>f[0])).size);assert.equal(grouped.P0,4);assert.equal(findings.length,207);
md=md.replace('**Decision requested before more development**','**'+findings.length+' prioritized findings** - '+Object.entries(grouped).map(([k,v])=>v+' '+k).join(' · ')+' across '+images.length+' screen captures. These are screen-level findings. Some share one underlying cause and can be fixed together.\n\n**Design recommendation**');
assert(!/[\u2013\u2014]/.test(md));
const sources=new Set(),seen=new Set();
for(const m of md.matchAll(/\]\(([^)]+)\)/g)){
const t=m[1];if(t.startsWith('#')){assert(md.includes('id="'+t.slice(1)+'"'),t);continue}
if(t.startsWith('C:')){const [f,n]=t.split('#L');assert(fs.existsSync(f)&&n&&get(f).split('\n').length>=+n,t);sources.add(t)}
else if(t!=='Gallery.html'){assert(fs.existsSync(out(t)),t);if(t.startsWith('frames/'))seen.add(t.slice(7))}
}
console.log('anchors',sources.size,'direct frames',seen.size,'gallery extras',images.filter(x=>!seen.has(x)));
write(base+'.md',md);
const title='Crownvale / 14.0',theme='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Crownvale 14.0 | Player experience review</title><style>*{box-sizing:border-box}html{scroll-padding-top:70px}body{margin:auto;background:#faf8f2;color:#182e34;font:17px/1.58 "Segoe UI",Arial,sans-serif}header{position:sticky;top:0;z-index:5;background:#122d34;color:#f5d999;display:flex;align-items:center;gap:1.25em;padding:.7em 4vw;font-size:14px}header a{color:white}header b{margin-right:auto}main{max-width:1240px;margin:auto;padding:3vw}h1,h2,h3{font-family:Georgia,serif;line-height:1.15}h1{font-size:clamp(32px,5vw,58px);max-width:910px}h2{font-size:clamp(26px,3vw,39px);border-top:2px solid #bf9754;padding-top:1em;margin-top:1.6em}h3{font-size:24px;margin-top:1.6em}p,li{max-width:88ch}a{color:#00685d;text-underline-offset:.15em;overflow-wrap:anywhere}a.code{font:12px/1.25 Consolas,monospace;color:#4b6061}table{border-spacing:0;width:100%;background:#fff;margin:1em 0;font-size:15px}th,td{text-align:left;vertical-align:top;padding:14px;border-bottom:1px solid #d9e0db}th{background:#24474a;color:white}td:first-child{min-width:102px;font-weight:600}tr:nth-child(even){background:#f3f4ed}img{max-width:100%;height:auto;border-radius:9px}main img{max-height:570px}pre{background:#17393b;color:white;overflow:auto;padding:1.4em}code{overflow-wrap:anywhere}.gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(195px,1fr));gap:15px}.gallery a{font-weight:600;text-decoration:none;background:#fff;padding:.6em;font-size:15px}.gallery img{display:block;width:100%;margin-bottom:6px}nav{display:flex;flex-wrap:wrap;gap:.85em}nav a{background:#e0ece5;border-radius:8px;padding:8px 14px}.p0{background:#ffebe1;color:#8a2612}section{overflow-x:auto}td a{display:inline-block}td a:has(img){display:block} @media(max-width:720px){body{font-size:16px}main{padding:16px}header{font-size:12px;gap:10px}table:not(.numeric) thead{display:none}table:not(.numeric) :is(tbody,tr,td){display:block}table:not(.numeric) tr{border-top:2px solid #20454a}td[data-label]:before{display:block;content:attr(data-label);font-size:11px;letter-spacing:.06em;font-weight:bold;text-transform:uppercase;color:#607171;margin-bottom:4px}td{padding:10px}.gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}}@media print{header{display:none}tr{break-inside:avoid}}</style>';
const header='<header><b>'+title+'</b><a href="'+base+'.html">Report</a><a href="Gallery.html">Gallery</a><a href="#top">Top</a></header>';
const names={A:'Arrival',D:'Defense and Marches',C:'City',K:'Companions and projects',H:'Hero and gear',W:'World and Journal',F:'Field and combat',P:'Seasonal and underground',L:'Locks and shrines',V:'Vaults',S:'Settings'};
let gal='<h1>Evidence gallery</h1><p>'+images.length+' captures, including alternative layouts and before/after states. Tap an image for its original size. Frame codes follow capture order within each group. For interpretation see the report.</p><nav>'+Object.entries(names).map(([k,v])=>'<a href="#'+k+'">'+v+'</a>').join('')+'</nav>';
for(const [k,v] of Object.entries(names)){gal+='<h2 id="'+k+'">'+v+'</h2><div class="gallery">'+images.filter(f=>f[0]===k).map(f=>'<a href="frames/'+f+'"><img loading="lazy" alt="'+v+' '+f.slice(0,3)+'" src="frames/'+f+'">'+f.slice(0,-4).replaceAll('-',' ')+'</a>').join('')+'</div>'}
write('Gallery.html','<!doctype html><html lang="en">'+theme+'<body id="top">'+header+'<main>'+gal+'</main></body></html>');
(async()=>{
 const {marked}=await import(pathToFileURL(require.resolve('marked')).href);
 let html=marked.parse(md).replace(/href="C:/g,'class="code" href="file:///C:').replace(/<img src="([^"]+)"[^>]*>/g,(x,f)=>'<a href="'+f+'">'+x.replace('<img ','<img loading="lazy" ')+'</a>');
 html=html.replace(/<table>[\s\S]*?<\/table>/g,table=>{let labels=Array.from(table.matchAll(/<th[^>]*>(.*?)<\/th>/g),m=>m[1].replace(/<[^>]*>/g,''));let i=0;
 const body=table.replace(/<td([^>]*)>([\s\S]*?)<\/td>/g,(x,a,t)=>'<td data-label="'+labels[(i++)%labels.length]+'"'+a+(t.includes(' P0')?' class="p0"':'')+'>'+t+'</td>');
 return '<section>'+body.replace('<table>',labels.length>4?'<table class="numeric">':'<table>')+'</section>'});
 write(base+'.html','<!doctype html><html lang="en">'+theme+'<body id="top">'+header+'<main>'+html+'</main></body></html>');
 const b=await require('playwright').chromium.launch({channel:'chrome'});
 try{const p=await b.newPage();
 for(const f of [base+'.html','Gallery.html']){
 await p.goto(pathToFileURL(out(f)).href);
 for(const width of [360,1280]){await p.setViewportSize({width,height:780});const result=await p.evaluate(()=>[document.body.scrollWidth,document.querySelectorAll('img').length,document.querySelectorAll('h2').length,document.querySelectorAll('table').length,[...document.querySelectorAll('main a[href^="#"]')].every(a=>document.getElementById(a.hash.slice(1)))]);console.log(f,width,result);assert(result[0]<=width&&result[4]);if(f==='Gallery.html')assert.equal(result[1],images.length);else {assert.equal(result[2],13);assert.deepEqual(await p.locator('h2').allTextContents().then(ts=>ts.map(t=>t.split('.')[0])),['Reading order',...Array.from({length:12},(_,i)=>String(i+1))]);}
 if(width===360&&f!== 'Gallery.html'){await p.locator('#risk').evaluate(e=>e.scrollIntoView());await p.screenshot({path:__dirname+'/risk.png'});await p.evaluate(()=>window.scrollTo(0,0))} if(width===360)await p.screenshot({path:__dirname+'/'+f+'.png'});}
 }
 }finally{await b.close()}
 for(const f of images){const d=await require('sharp')(out('frames/'+f)).metadata();assert(d.width>0&&d.height>0)}
 console.log('PASS '+images.length+' images, report links, Defense data, responsive HTML')
})().catch(e=>{console.error(e);process.exitCode=1});
