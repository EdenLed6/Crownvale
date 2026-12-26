# Crownvale 9.1 | A phone player's critical audit

**The biggest risk is completing an expedition and still being unable to explain what it changed.** Start with one trip from the sawmill to Briarwood and back. Make the purpose, transfer of control and result unmistakable. Then give players reasons to take a different approach on the return trip. Expanding the menu first would make the current problem harder to diagnose.

[Ten implementation decisions](Crownvale-10.0-Implementation-Prompt.md) | [Comparison across 16 games](Competitive-Research.md) | [Motivation and evidence](Player-Psychology.md)

## What we actually know

- **Reported by the player.** Automatic combat appeared to cost no health. Tactics felt like homework. Trips sometimes seemed unrelated to tracked quests. Earlier reports also mention getting stuck, same-looking rooms, an unclear forge and hard-to-read loot. These are important historical signals. Their frequency in 9.1 is unknown.
- **Previously tested.** The [9.1 Android review](../qa/Review-9.1.md#L5-L9) documents a fresh offline emulator, an [upgrade](../qa/Review-9.1.md#L23) and controlled browser tests. The [verification log](../qa/Review-9.1.md#L23-L32) records an intermittent drag observation and a focused pass after instrumentation changed. These results are from the previous test cycle.
- **New in this audit.** I reviewed source, recorded Android screens and the game running in touch-enabled Chrome at four viewport sizes. The reproducible probe below measures control geometry and counts recipe and research options. It does not test the APK, dexterity, grip, heat, satisfaction, audio or retention.
- **Design constraints.** Preserve [the existing design direction](Design-2.2.md). Android first, offline, active progression, direct town editing, travel on the atlas, earned faster travel, a separate illustrated Journal with clues, optional tracked goals and independent screens. Keep an uninterrupted 45 to 60 minute session possible, including after a long absence. Short sessions must end safely too.

## Walkthrough of the first failure

| Actual evidence | Player question | Judgment and change to test |
|---|---|---|
| [New town](../qa/fresh91-start-s.png), [objective ribbon](../web/guide.js#L91-L95) | What can I do? | **Keep.** The sawmill, category and 0/1 are concrete. The eight stock values stay visible. Let the player find Industry. |
| [Construction](../qa/fresh91-build-s.png), [claim](../qa/fresh91-claim-s.png) | What did my tap buy? | **Improve.** Echo one consequence on the actual building. Distinguish its first harvest from the chapter XP. Avoid stacking a second tutorial over the reward. |
| [Briarwood selected](../qa/fresh91-destination-s.png), [sheet composition](../web/atlas.js#L111-L135) | Am I going to the right place for steel? | **Remove duplicate text.** The same Pack Leader goal appears in the tracked line, objective and footer. The map already knows risk and travel time. Dedicate the spare line to the [condition for getting steel](../web/rules.js#L69-L74). |
| [Auto running](../qa/fresh91-auto-s.png), [first hit](../qa/fresh91-autoHit-s.png), [after another hit](../qa/fresh91-handoff-s.png) | Why did it stop? Was I hurt? | **Partly solved.** Health reads 113, 99, 85. Stop, Gather and Pause are neighbors. After the first wolf the red action says Search. Keep [existing stop messages](../web/journey41.js#L62-L67) visible until acknowledged by an action. A quick kill with no damage can be legitimate. |
| [Boss decision](../qa/fresh91-boss-s.png), [separate rivals](../web/boss41.js#L3-L8) | Is this the Pale King? | **Clarify.** This run ends at the Pack Leader. Its response is Snare. The Pale King uses Decoy. Preserve both identities. Do not point the side tale at the opening mission. |
| [Defeat](../qa/fresh91-end-s.png), [goal matching](../web/quests4.js#L40-L60) | I saw 7/7. Why did I fail? | **Change hierarchy.** Show the unfinished objective above exploration coverage. The existing receipt already distinguishes recoverable resources, XP and delivered items. Add one specific retry cue. Do not offer a victory fanfare for coverage. |

**Counterexample.** A no-progress complaint can describe entry into the wrong activity, a correct trip with an unfinished boss, a failed return, a clue earned off track, or a bug. Each needs a distinct result. The [frontier settlement code](../web/campaign9.js#L122-L147) can bank evidence on a live return before a clear and pays courier work later. A blanket requirement to clear every location would erase useful progress.

## Where the touch budget goes

Each cell is **small / visible**. Small means at least one rendered dimension below 48 CSS pixels. Visible means a nonzero button or movement stick whose center resolves back to the element or a descendant. Counts include disabled controls, exclude text inputs, exclude map objects outside the selected container and exclude off-center clipping from the test. A center hit can still leave a poor edge. These are warning flags for follow-up.

| Surface | 320 x 568 | 360 x 780 | 390 x 844 | 640 x 320 |
|---|---:|---:|---:|---:|
| Town | 8/14 | 7/14 | 6/14 | 7/14 |
| Craft | 9/12 | 13/18 | 17/22 | 9/12 |
| Research | 11/14 | 11/17 | 11/17 | 11/14 |
| Kingdom | 1/11 | 1/11 | 1/11 | 1/8 |
| Hero | 1/10 | 1/10 | 1/10 | 1/10 |
| Journal buttons | 1/2 | 1/2 | 1/2 | 1/2 |
| Dungeon | 6/11 | 6/11 | 6/11 | 6/11 |
| Dungeon with four arts injected | 6/15 | 6/15 | 6/15 | 10/15 |

At 360 x 780, the main action measured 85 x 85, Dodge and Heal 64 x 64, movement 95 x 95. Auto Run and Gather were 67 x 46 and 54 x 46. The research tabs measured 103 x 44, while the nodes were 130 x 55. The main Craft button inside the catalog was 298 x 44. The five town navigation targets were at least 63 x 70. Count the eight materials as one stock button here. See [HUD construction](../web/game.js#L85-L118) and [skills](../web/hero.js#L749-L758).

**Interpretation.** Start with Craft filters, pay actions, research tabs, close and Auto. Enlarging the red attack button first would cover more terrain while leaving small repeated targets unchanged. [Android guidance](https://support.google.com/accessibility/android/answer/7101858?hl=en) uses 48 dp. CSS pixels, dp and physical millimeters cannot be treated as interchangeable measurements without checking scaling and effective hit regions on the device. Landscape here is a stress case. A 47-pixel control is not evidence of a missed tap.

## Systems worth preserving and where they break down

| Area | What works | Gap, risk or cost | Proposed decision |
|---|---|---|---|
| Movement and camera | [Zoom ranges](../web/game.js#L639) and [accessibility settings](../web/access43.js#L2-L17) already exist. | A center-hit test cannot reveal a stray placement on pinch release, a joystick captured by a second finger or an unreachable mirrored ability. | **Keep and harden** 01. Exercise gesture ownership under simultaneous inputs. |
| Journal and World | [Matching supports multiple goals](../web/quests4.js#L40-L69). [Loot and conditions can expand](../web/atlas.js#L115-L135). | Eligible, in progress, secured and claimed are different facts. Collapsing them under Tracked is ambiguous. | **Simplify** 02. Show a condition before travel, a delta on return and one compact way to resume. |
| Auto and Gather | [Local gathering refuses danger](../web/gather.js#L107-L134). [Run traverses rooms and attacks](../web/journey41.js#L20-L45), [leaving timed dodge to the player](../web/journey41.js#L55-L86). | [Switching from Run stops it before Gather checks eligibility](../web/gather.js#L107-L119). An accidental tap near an enemy can leave the hero without either mode. Reproduce this path before estimating its frequency. | **Change** 03. Use a stable Stop target and explain the resulting state. Keep [low-health protection](../web/path42.js#L41-L46). |
| Combat and equipment | [Rival-specific responses](../web/boss41.js#L129-L144) and [weapon disciplines](../web/shell9.js#L3-L11) already provide depth. | The first manual reaction may arrive after a long assisted stretch. A missed visual cue can masquerade as difficulty. | **Teach through play** 04. Preview one safe tell. Compare weapon behavior when crafting. |
| Materials and time | [Five types of producer](../web/rules.js#L168-L177) accrue base resources every five minutes up to three intervals times level. [Stock depletion](../web/rules.js#L286-L304) limits repeat pickups of wood, food, stone and chests on unfinished trips. [Standard clears restock them](../web/rules.js#L69-L74). | [Site bonuses](../web/sites41.js#L80-L100) can convert coals to wood or silver to coins. Logical conversions may surprise the player trying to find ore. | **Improve** 05. Show what reaches the storehouse. Separate timed, active and conditional rewards. |
| Craft | [Search, Ready and filters](../web/hall.js#L285-L315), [station, costs and first blocker](../web/hall.js#L263-L283), [favorites and tiers](../web/shell9.js#L50-L68) exist. | Fresh state produced 179 recipe entries. The probe found 199 laid-out buttons in the catalog, 18 center-visible at 360. Total entries include unavailable content. [Stars store exact IDs](../web/shell9.js#L108-L115), but [sorting promotes the branch](../web/hall.js#L309-L315). [Query-only changes can clear the remembered selection](../web/hall.js#L344-L349). | **Reorder** 06. Pin the exact recipe, show the comparison, retain search. Avoid another inventory tab. |
| Research | [Shared junctions and costs](../web/realm.js#L35-L49), [partial perks, recipes and pins](../web/domain-ui.js#L118-L130) and [eligibility checks](../web/realm.js#L103-L119) are useful. | 120 studies form 24 paired forks. In 16 pairs the base stat and magnitude match. Costs, access and special effects can still differ. An economic choice can look like a tactical one. | **Prototype** 07. Trial two forks that change reachable actions. Keep both branches learnable. |
| City and trade | [Proximity, staff, specialty and supply](../web/wards7.js#L29-L43) matter. [The charter system](../web/kingdom9.js#L24-L59) rewards fulfillment and supports heirs. | The layout bonus may give zero usable output. One-trade players can exhaust matching orders. At 11/12, the headline growth advantage can disappear. | **Expose tradeoffs** 08. Preview output at placement and future demand before sending. |
| Investigations | [Cases with three possible outcomes](../web/campaign9.js#L5-L19) require [two clues and support for a chosen verdict](../web/campaign9.js#L89-L100). [Linked gifts](../web/campaign9.js#L141-L146) carry results forward. | A resource receipt alone may not evoke the person or place affected. | **Add visible consequences** 09. Alter a route and a settlement scene. Test if players recognize the link without a prompt. |
| Endgame | [Recent destinations and job variety](../web/campaign9.js#L108-L121), [novelty incentives](../web/paths8.js#L42-L53) and [weapon marks](../web/shell9.js#L30-L39) already exist. | Two different regions can still reward the same input sequence. A bonus for reaching 75% coverage can make sweeping the map look like curiosity. | **Rebalance** 10. Count different decisions and voluntary returns after mastery. Drop repeats that only differ cosmetically. |

## A concrete economic trap

In [era zero](../web/kingdom9.js#L24-L37) the initial orders across the three settlements are job IDs (0,2), (2,3), (4,1). A player operating [only an Orchard, job 0](../web/wards7.js#L7-L13), has one match. Fulfilling that first slot grants two growth. The first settlement now requests (2,4). The other settlements are unchanged. None accepts job 0. This is a reason to diversify. If a player cannot tell which workshop solves it, it can look like an inactive system.

Separately, [settlement](../web/kingdom9.js#L43-L54) caps growth at 12. At 11, slot one gives one effective growth and 16 XP, slot two gives one and 24 XP. The cargo differs, so slot one may still be cheaper. [Eligible buttons already show the capped gain](../web/kingdom9.js#L84-L87). Blocked buttons show a requirement instead. Preserve that accuracy and preview the next demand. Do not silently change the XP payout.

[Three synthetic histories](../qa/combined91.log) produced 1 voyage and 0 heirs versus 362 voyages and 60 heirs twice. They [start with abundant resources](../tests/linked-year7.cjs#L25-L40), [force region and policy choices](../tests/linked-year7.cjs#L68-L83) and [count borders as distinct hold strings](../tests/linked-year7.cjs#L118-L129). All reached weapon rank 5 at win 35. The final 100 wins had 9, 9 and 14 distinct hold strings. These are test-fixture outcomes. They do not estimate how soon real players level, how often they get stuck or how much they enjoy a map.

## Challenge to the redesign

The strongest alternative is to leave the systems intact and improve feedback only. A skilled player might like sweeping rooms, taking a cheap research path and growing one industry. Repetition can be relaxing. Test the interface changes alone against the same routes and rewards before changing incentives. If comprehension rises and players already choose different routes, retain that economy. If they understand everything but still repeat the same dominant move, test the mechanical alternative.

[Party already explains two seats and two recruitment errands](../web/sagas.js#L863-L873). Its [World shortcut](../web/atlas.js#L38) says Party, while its bonuses apply to Saga missions. A locked name can lead to a separate list. Test a scoped label and an inline recruitment hint before adding another companion tutorial.

The [existing performance and release limits](../qa/Review-9.1.md#L33-L36) matter here. New effects compete with readable warnings and frame time. The [emulator results](../qa/Review-9.1.md#L66) cannot establish speaker quality or sustained touch comfort. No claim of 320 enjoyable hours follows from a save validation or a video.

## Reproduce the measurements

Run from the project root with Chrome and the project's Playwright dependency on NODE_PATH. The browser uses a disposable profile. It creates fresh state and injects four arts for the last layout only. Results list laid-out elements, center-visible elements, small center-visible elements, sample dimensions and the first few off-center or hidden controls. The computed counts include the first 360-pixel case for the economy.

```js
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{for(const [width,height] of [[360,780],[320,568],[390,844],[640,320]]){
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width,height}});
 p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});p.on('console',m=>{if(m.text().startsWith('{'))console.log(m.text())});
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 await p.evaluate('document.fonts.ready');
 const r=await p.evaluate(()=>{
 const results={};
 function count(id){
 const group=modal.hidden?hud:modal;
 const sample=[...group.querySelectorAll('button,.stick')].map(el=>{
 const {x,y,width:w,height:h}=el.getBoundingClientRect();
 if(!(w*h))return;
 const name=el.dataset.do||el.className;
 const hit=el.contains(document.elementFromPoint(x+w/2,y+h/2));
 return [name,Math.round(w),Math.round(h),hit,Math.min(w,h)<48];}).filter(Boolean);
 const live=sample.filter(c=>c[3]);
 results[id]=[sample.length,live.length,live.filter(c=>c[4]).length,live.map(c=>c[0]+' '+c[1]+'x'+c[2]).slice(0,20).join(', '),sample.filter(c=>!c[3]).slice(0,3).map(c=>c[0])];
 }
 state=fresh();state.sound=false;refresh();count('town');
 for(const a of ['catalog','learn','realm','bag','quest']){action(a);count(a);closePanel()}
 const forks=studies.filter(t=>t.n%5===1);
 results.economy={recipes:workshopRecipes().length,studies:studies.length,forks:forks.length,
 sameBase:forks.filter(t=>t.kind===studies[t.id+1].kind&&studyValue(t)===studyValue(studies[t.id+1])).length,
 orchard:[0,1,2].map(n=>[0,2].map(growth=>orders9(state,n,{growth,era:0})))};
 state.chapter=2;depart(state,0);refresh();fieldHUD();count('dungeon');
 heroKit(state).bar=[0,1,2,3];state.hero.skills=[0,1,2,3];screen();fieldHUD();count('arts');
 if(innerWidth===360)console.log(JSON.stringify(results.economy));return results});
 delete r.economy;console.log(width,JSON.stringify(width===360?r:Object.fromEntries(Object.entries(r).map(([k,v])=>[k,k==='arts'?v:v.slice(0,3)]))));
 await p.close();
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
```
