# Combat and locks 15.1

## Findings and fixes

| Finding | What changed | Evidence |
| --- | --- | --- |
| F-06 | Skills opens combat actions directly. The player can see stamina costs, a locked Ride, weapon marks and fighting style without opening Pause. Side jobs stay out of Skills. An incoming attack enables a separate Brace button while the player can afford it. The handler rechecks eligibility and uses the existing order system. | web/battle5.js:139-165,194-245, web/tactics7.js:290-295, tests/combat151.cjs:14-29,51-56 |
| F-13 | Parry lights within the trained timing window. Charge lights for an exposed foe or counter in reach with enough stamina. Cooling arts get a radial indicator. Threat checks share the facing and duration logic used to resolve Brace. Manual controls stay available. | web/battle5.js:68-80,139-151, web/hero.js:790-813, web/combat151.css:13-22, tests/combat151.cjs:30-50 |
| L-02 | Try safely demonstrates resistance and release on any lock without changing the real target or consuming the pick. Both practice and live resistance bend the shaft. A wear percentage accompanies the gauge. | web/legends.js:139-185, web/combat151.css:23-26, tests/combat151.cjs:57-76 |

## Test history

The initial run reproduced three failures. Skills and safe practice were absent, the attack telegraph had no art cue or cooldown arc and direct Brace spent no stamina. Inspection then found a settings class collision, a 320 px overflow and a redundant Parry prompt while already protected by Brace. The final run covered those cases.

Run from the project root with Chrome and Playwright available. On this host the PowerShell environment used `$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) 'node_modules'`.

| Command | Observed result |
| --- | --- |
| `node tests/combat151.cjs --shots` | PASS 5 groups including a real hunt touch on Brace, success and cancellation of practice, real lock resistance and 96 layout combinations. The layout sweep forces both Skills and Brace visible at 8 dimensions, 2 hands, 3 control scales and 2 accessibility configurations. |
| `node tests/battle5.cjs` | PASS 31 combat and state checks, tactical pause, touch orders, mounted movement, save resume and 10 layouts |
| `node tests/combat11-ui.cjs` | PASS two-hit audio, 4 boss handoffs and counters, 240 cancel, slip and committed counter groups |
| `node tests/locks32.cjs` | PASS 5 grades, success, wear, snap, spare, suspend, restoration, duplicate protection and 5 layouts |
| `node tests/combat91.cjs` | PASS manual and automatic incoming damage, assistance, dodge, fatal blow and boss handoff |
| `node tests/field9.cjs` | PASS contracts, escape, touch, handedness and trials |
| `node tests/tactics7.cjs` | PASS 15,000 strokes, 9 builds, 100 regions and 720 patterns |

## Visual review and limits

Reviewed [skills](combat151-360.png), [live Brace](combat151-brace.png), [practice](combat151-320.png), [short landscape](combat151-512.png) and [landscape](combat151-568.png). Chrome emulated touch and viewport sizes. Physical vibration, actual thumb occlusion and device frame pacing require handset checks. The mastery preview is read-only and the existing payout requires a kill, a cleared objective and a successful return (web/shell9.js:31-38).
