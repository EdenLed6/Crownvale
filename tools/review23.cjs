'use strict';
const fs=require('node:fs');
const shots=[
 ['v23-final-restart','Highkeep','Android','The chapter, supplies and town survived the update.'],
 ['v23-device-editor','Build','Android','Compare models, production and cost. Edit, Streets and Expand stay in the drawer.'],
 ['build23-style','Edit','Touch fixture','Select a roof to move, rotate or paint it. Undo and redo are above the map.'],
 ['build23-crossing','River crossing','Touch fixture','The bridge carries traffic. Lay a road up to either bank.'],
 ['v23-bag','Bag','Touch fixture','Compare gear and switch kits. Each workshop owns its recipes.'],
 ['v23-brew','Alchemist','Touch fixture','Brew at the source. The price and effect are shown before purchase.'],
 ['v23-final-atlas','Frontiers','Android','Choose a landmark. Travel time and risk appear under the name.'],
 ['v23-final-brief','Witchlight','Android','Pick a tier. The first victory adds four permanent health points.'],
 ['v23-ride1','Leave town','Android','The road begins at the city gate.'],
 ['v23-ride3','Follow the road','Android','The camera follows the traveler over the bridges.'],
 ['v23-ride5','On the causeway','Android','These three frames come from the same walk.'],
 ['v23-final-forest','Lost lanterns','Android','Find three lights in the fog. Listen gives a short bearing.'],
 ['v23-final-resume','Return to the trail','Android','A cold start restored the expedition in airplane mode.'],
 ['v23-bestiary','Warden','Combat fixture','Leave the marked area before impact. Watch for a change of pattern.']
];
const cards=shots.map(([id,name,type,tip],i)=>'<figure><img alt="'+name+'" src="data:image/png;base64,'+fs.readFileSync('qa/'+id+'.png','base64')+'"><figcaption><small>'+String(i+1).padStart(2,'0')+' / '+type+'</small><h2>'+name+'</h2>'+tip+'</figcaption></figure>').join('');
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Crownvale | 2.3 field notes</title>
<style>
*{box-sizing:border-box}body{background:#15272b;margin:0;color:#e7e4d9;font:16px/1.48 system-ui}main{max-width:1180px;margin:auto;padding:28px 20px}header{padding:20px 0 32px;border-top:1px solid #af9564}header p,footer{max-width:72ch;color:#b9cccb}h1,h2{color:#ffe6b0;font:normal clamp(42px,6vw,78px)/1 Georgia;margin:15px 0}small{color:#f5c870;font:bold 12px system-ui;text-transform:uppercase;letter-spacing:.11em}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:28px 18px}figure{margin:0;background:#213437;overflow:hidden;border-radius:14px;border:1px solid #475658}img{width:100%;display:block;object-fit:contain;aspect-ratio:6/13;background:#101c20}figcaption{padding:18px}h2{font-size:26px;margin:7px 0 12px}footer{padding-block:38px}a{color:#ffe6b0}
</style><main><header><small>Crownvale / 2.3 / Android</small><h1>Beyond Highkeep</h1><p>Explore twenty regions. Restore the kingdom one workshop at a time. The gallery pairs offline Android emulator captures with controlled Chrome touch and combat tests.</p></header>
<section>${cards}</section><footer>Each region draws from five local enemies with ten adaptations and two alternating wardens. Across the world, 100 base enemies and 40 bosses share 23 body types. These are test captures. Physical device performance and long-term enjoyment still need playtesting.</footer></main></html>`;
fs.writeFileSync('Crownvale-2.3-Review.html',html);
console.log('PASS gallery generated from '+shots.length+' captures');
