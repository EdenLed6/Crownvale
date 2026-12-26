const fs=require('fs'),sharp=require('sharp');
const read=f=>fs.readFileSync(f,'utf8');
const data=read('docs/audit.psv').trim().split(/\r?\n/).map(line=>line.split('|'));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const sections=[...new Set(data.map(a=>a[0]))];
const link=(u,t)=>'<a href="'+u+'">'+t+'</a>';
const files=fs.readdirSync('store').filter(n=>/^0.*png$/.test(n)).sort();
async function img(f,w){return 'data:image/webp;base64,'+(await sharp('store/'+f).resize(w).webp({quality:89}).toBuffer()).toString('base64')}
(async()=>{
const hero=await img('feature.png',1024);
const images=await Promise.all(files.map(f=>img(f,540)));
const items=data.map(([area,p,status,issue,fix,test,refs],i)=>{
 if(!refs||!['Built','Test','Next','Gate'].includes(status))throw Error(issue);
 let file='';
 const loc=refs.split(',').map(ref=>{
  if(!/^\d+$/.test(ref))file=ref.split(':')[0];
  const path=file.includes('/')?file:'web/'+file+'.js';
  const num=ref.includes(':')?Number(ref.split(':')[1]):Number(ref);
  if(!fs.existsSync(path)||num>read(path).split('\n').length)throw Error(ref);
  return path+(num?':'+num:'');
 }).join(' · ');
 return `<article data-area="${area}" data-state="${status}"><small>${String(i+1).padStart(2,'0')} / ${area} · ${p}</small> <b class="${status}">${status}</b><h3>${esc(issue)}</h3><p>${esc(fix)}</p><aside><strong>Check</strong> ${esc(test)}</aside><code>${loc}</code></article>`;
}).join('');
const report=`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Crownvale | Player experience review</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f2e8;color:#202e30;font:17px/1.55 system-ui}main{max-width:1120px;margin:auto;padding:0 24px 5em}
header{background:#082e38;color:#f9e9bb}header div{max-width:1120px;margin:auto;display:grid;grid-template-columns:1fr 1.5fr;align-items:center}header img{width:100%}h1,h2,h3{font-family:Georgia,serif;line-height:1.13}h1{padding:24px;font-size:clamp(30px,4vw,55px)}h2{font-size:31px;margin-top:1.6em;color:#15494a}h3{font-size:22px;margin:12px 0}small,code{font:12px/1.5 ui-monospace,monospace;letter-spacing:.03em}code{display:block;color:#52645b;margin-top:12px;overflow-wrap:anywhere}a{color:#00605d;text-underline-offset:3px}.photos{display:flex;gap:10px;overflow-x:auto}.photos img{width:calc((100% - 40px)/5);min-width:170px;border-radius:12px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}article{background:#fffefa;border:1px solid #d6cdb9;border-radius:7px;padding:18px;break-inside:avoid}p{margin:10px 0 16px}b{font-size:13px;color:#663c25}article b{float:right}.Built{color:#067346}.Gate{color:#ae2718}.Test{color:#6248a7}.lead{font:24px/1.45 Georgia;max-width:900px;margin:30px 0}aside{background:#eff1e6;border-left:3px solid #a49560;padding:9px 12px;font-size:15px}
nav{display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#f6f2e8;padding:10px 0;position:sticky;top:0;border-bottom:1px solid #bea883;margin:10px 0}input,select,button{font:inherit;padding:7px;background:white;border:1px solid #9a9a88;border-radius:6px;max-width:100%}input{width:190px}button{cursor:pointer}li{margin-bottom:10px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #bda882;text-align:left;padding:8px 3px;vertical-align:top}td:first-child{width:23%}th{color:#165052}
@media(max-width:720px){header div,.grid{display:block}h1{margin:0}article{margin-bottom:14px}body{font-size:15px}main{padding:0 14px}nav{position:static}.lead{font-size:21px}}
@media print{nav{display:none}article{display:block!important}.grid{display:block}article{margin:10px 0}.photos img{min-width:0}a{color:inherit}}
</style><header><div><h1>Player experience review<br><small>ANDROID 1.1 / RELEASE CANDIDATE REVIEW</small></h1><img alt=Crownvale src="${hero}"></div></header>
<main><p class="lead">The strongest reason to enter the dungeon is a decision waiting back home. Show the player the exact upgrade, let them choose how to earn it, then make the improvement visible on the next run.</p>
<aside><strong>Decision</strong> Advance to supervised Android playtesting. Hold public release until the signed build can be installed and resumed on actual phones, the owner completes the Play requirements, and first-time players demonstrate that they understand the loop.</aside>
<h2>What changed for the player</h2>
<div class="photos">${images.map((im,i)=>'<img src="'+im+'" alt="'+files[i].slice(3,-4)+'">').join('')}</div>
<p>These images come from the game in a Chrome touch profile. Portrait screenshots use a 360 × 640 CSS viewport at 3x pixel density. No promotional overlays were added. The first three minutes below are a design target, not measured player behavior.</p>
<table><tr><th>Moment</th><th>Player question and expected answer</th></tr>
<tr><td>First glance</td><td>“Where do I start?” Read the chapter strip, open the sawmill objective and see the price, purpose and placement control together.</td></tr>
<tr><td>First reward</td><td>“What did that buy me?” The sawmill produces timber. Claim the reward, see the next chapter, and inspect the new training point in Bag.</td></tr>
<tr><td>First fork</td><td>“Is that side passage worth it?” Follow the gold route for the key, detour to camp for an easier fight, or risk a vault for supplies. A discovered passage stays on the map.</td></tr>
<tr><td>First defeat</td><td>“Was that wasted time?” Keep the haul. Put food and coins into training or armor. Return with a different plan.</td></tr>
<tr><td>First return</td><td>“Where do I spend this?” Upgrades prioritizes a quest building and compares its current output with the next tier. Trade or gather for the exact deficit.</td></tr></table>
<h2>Why someone might come back</h2>
<p>${link('https://selfdeterminationtheory.org/SDT/documents/2006_RyanRigbyPrzybylski_MandE.pdf','Ryan, Rigby and Przybylski')} found associations between perceived competence, autonomy and enjoyment. That supports testing clear feedback and real choices. It does not establish a retention rate for Crownvale. A ${link('https://selfdeterminationtheory.org/SDT/documents/2010_PrzybylskiRigbyRyan_ROGP.pdf','motivational model of engagement')} also suggests examining what the player experiences while playing. A long session alone could reflect confusion.</p>
<table><tr><th>Reference</th><th>Design inference and tradeoff</th></tr>
<tr><td>${link('https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game','D&D free rules')}</td><td>Alternate discovery, conversation and combat. Nella changes how the next fight or harvest plays. A fixed dialogue choice has much less expressive range than a human game master. Test whether players remember the character as well as the buff.</td></tr>
<tr><td>${link('https://store.steampowered.com/app/250900/The_Binding_of_Isaac_Rebirth/','Isaac: Rebirth')}</td><td>Borrow uncertainty and run-specific decisions at a general level. Unknown rooms and short-lived perks support exploration. Eight authored route states are learnable and easier to test, but repetition will show earlier than in a large procedural game.</td></tr>
<tr><td>${link('https://www.ageofempires.com/learn-to-play/advancing-aoe2/','Age of Empires II')}</td><td>Link the cost of advancement to a visible new capability. Highkeep raises building caps. Avoid burying the prerequisite in another menu. Too many cap gates would make a personal kingdom feel prescribed.</td></tr>
<tr><td>${link('https://store.steampowered.com/app/1145360/Hades/','Hades')}</td><td>Carry growth across attempts. Keep kingdom assets, gear, training and collected loot. Reset map knowledge and the camp choice. A generous safety net means fights must earn tension through readable attacks and optional difficulty.</td></tr></table>
<p><strong>Contrarian recommendation.</strong> Leave some rooms optional. A mandatory full clear every time would turn exploration into a checklist. Reserve it for voluntary trials. Avoid streak loss, artificial energy gates, paid randomness and pressure to return on a timer. If the guide plays the game for people, test reducing its emphasis after the first clear.</p>
<h2>Economy evidence</h2>
<p>The automated campaign followed the direct quest route, collected production and used the market when needed. One earlier run ended at 114 timber and 139 stone. After reward tuning, the recorded route ended at 54 timber and 58 stone. Timed production and different test duration confound a direct comparison. Food and coins still accumulate on the no-training route.</p>
<table><tr><th>After claim</th><th>Timber</th><th>Stone</th><th>Food</th><th>Gold</th></tr>
${[...read('qa/verification.log').matchAll(/chapter (\d+) \[ (\d+), (\d+), (\d+), (\d+) \]/g)].map(m=>'<tr>'+m.slice(1).map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')}</table>
<h2>Test with people</h2>
<ol><li>Start with five unfamiliar players across at least two phone sizes. Ask them to rebuild, improve a building and return from a dungeon. Do not explain the controls. Record where they first pause or tap the wrong control.</li>
<li>Proposed gates for that small round are four of five building without help within 90 seconds and four of five finding the correct upgrade within 20 seconds. Rework any pattern that causes two players to abandon the same task. These are product targets, not industry benchmarks.</li>
<li>Ask “Which route did you choose and why?” and “What would you spend your next haul on?” A player who can explain the choice provides stronger evidence of comprehension than a scripted completion.</li>
<li>With consent, record first build, first claim, first departure, optional room, first death, first upgrade and voluntary second run. Calculate second-run rate among first-return players. Record day-one and day-seven unique returners divided by users eligible for that entire observation window. No analytics or live results are included here.</li>
<li>Separate progression testing from crash testing. Test cold launches, offline operation, interrupted runs, low battery, thermal load, app switching and an update from 1.0. See docs/RELEASE.md for owner actions.</li></ol>
<h2>Findings and acceptance checks</h2>
<p>${data.length} findings across ${sections.length} areas. Built means implemented in this candidate. Test means evidence from people or devices is still needed. Next is proposed work. Gate requires release-owner action. P0 is a shipping risk, P1 affects the core loop and P2 covers improvements.</p>
<nav><select id=state aria-label="Filter by status"><option value="">All states</option>${['Built','Test','Next','Gate'].map(k=>'<option value="'+k+'">'+k+' ('+data.filter(a=>a[2]===k).length+')</option>').join('')}</select><select id=area aria-label="Filter by area"><option value="">All areas</option>${sections.map(k=>'<option>'+k+'</option>').join('')}</select><input type=search id=query placeholder="Search findings" aria-label="Search findings"><button id=clear>Clear</button><span id=count role=status></span></nav>
<div class=grid>${items}</div>
<h2>Release decision</h2><p>The local Android package and the unsigned staging bundle serve different purposes. The bundle still needs an authorized signing identity. Review ${link('https://support.google.com/googleplay/android-developer/answer/11926878?hl=en-en','Play target API')}, ${link('https://support.google.com/googleplay/android-developer/answer/14151465','testing eligibility')}, ${link('https://support.google.com/googleplay/android-developer/answer/10144311?hl=en','data policy')} and ${link('https://developer.apple.com/app-store/review/guidelines/','Apple review guidelines')} at submission. No publishing action was taken.</p>
</main><script>
const get=id=>document.getElementById(id);
function filter(){let n=0;for(const el of document.querySelectorAll('article')){
el.hidden=!!((get('state').value&&el.dataset.state!==get('state').value)||(get('area').value&&el.dataset.area!==get('area').value)||!el.textContent.toLowerCase().includes(get('query').value.toLowerCase().trim()));if(!el.hidden)n++;
}get('count').textContent=n+' results'}
document.querySelector('nav').oninput=filter;get('clear').onclick=()=>{for(const k of ['query','area','state'])get(k).value='';filter()};filter();
</script></html>`;
fs.writeFileSync('Crownvale-Review.html',report);console.log(data.length,sections.length,'areas');
})()
