'use strict';
const fs=require('node:fs');
const shots=[
 ['final-restart','01 / City life','Seven sites, restored after a cold start. Watch the workers and workshops in town.'],
 ['plans','02 / Models','Compare actual structures, production, bonuses and cost together.'],
 ['endpoint','03 / Street editor','Choose two endpoints, undo the last stroke, or cancel the whole session.'],
 ['final-city','04 / Town plan','Locate a site by tapping its roof. View the whole estate with All land.'],
 ['final-atlas','05 / World map','Choose a landmark. Time and danger are visible before departure.'],
 ['final-wild','06 / Wild lands','A check marks a charted destination. The next visit can be shorter.'],
 ['final-road','07 / A fork','Take the long way around or spend two food to save three seconds.'],
 ['arrive','08 / Arrival','The shortcut leads to an open desert. Explore to fill in the map.'],
 ['journal','09 / Quest book','A rumor, an objective and a reward. Decide how to proceed.']
];
const cards=shots.map(([file,title,caption])=>'<figure><img loading="lazy" src="data:image/png;base64,'+fs.readFileSync('qa/v22-'+file+'.png').toString('base64')+'" alt="'+title+'"><figcaption><h2>'+title+'</h2>'+caption+'</figcaption></figure>').join('');
fs.writeFileSync('Crownvale-2.2-Review.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Crownvale 2.2 | Field notes</title>
<style>*{box-sizing:border-box}body{background:#142425;color:#e4dfcc;font:17px/1.5 system-ui;margin:0 auto;padding:4vw;max-width:1160px}h1,h2{font-family:Georgia,serif;color:#ffdb91;margin:.3em 0}h1{font-weight:normal;font-size:clamp(38px,7vw,86px);line-height:1.05}header,footer{padding:24px 0;border-block:1px solid #a48654}p{max-width:72ch}b{color:#9cd7ba;letter-spacing:.1em;font-size:14px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(265px,100%),1fr));gap:32px;margin:32px 0}figure{margin:0}img{width:100%;display:block;border:1px solid #ad8646;border-radius:14px}figcaption{padding:8px 0}h2{font-size:23px}</style>
<header><b>PRIVATE ANDROID PLAYTEST / BUILD 7</b><h1>Crownvale 2.2</h1><p>The streets you draw, the places you discover and the choices you bring home. Screens captured in the game on Android 16 emulation and in mobile Chrome.</p></header><main>${cards}</main>
<footer><b>VERIFICATION</b><h2>From an old save to the desert</h2><p>The offline update preserved a dungeon in progress. A suspended trail restored at the same fork. After paying for a shortcut and returning home, the next cold start retained 53 food and unlocked a six-second ride.</p><p>41 test scripts passed across the first run and targeted fixes. One earlier staging interruption returned to a previous room. Hardware testing, longer player sessions and release signing remain open. See qa/Review-2.2.md for the full record.</p></footer></html>`);

