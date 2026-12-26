# Crownvale 7.0 | Frontier combat

## Playing the update

- Use Plan > Fighting style to pick Bastion, Harrier or Tempest. Selection and auto cast belong to the equipped kit. Switching styles clears charge. A full meter spends on the next eligible strike, or can be held and armed manually. The HUD shows charge. Plan pauses combat. See web/tactics7.js:53,95,260 and web/battle5.js:91,209.
- Build charge faster through guard and counter windows, movement and target changes, or setup with oil and snare. With matching training, ordinary strikes also need fewer hits. Each school changes the use of the others' tools. Bastion protects and exposes, Harrier binds and resets dodge, Tempest arcs to ordinary targets. See web/tactics7.js:95-147.
- Use a technique and clear a Frontier to unlock the choice of two traits for that school. Repeat regions never award duplicate medals. The first medal unlocks both choices. The other regions are a collection goal with no hidden power tax. See web/expanse.js:354 and web/tactics7.js:77.
- New Frontiers at tier 3+ and campaign age index 2+ draw from five regional orders. Nearby allies react to windups by flanking, screening, rushing, repositioning or mending once. A visible opening, snare or broken sight prevents support. See web/expanse.js:133, web/tactics7.js:161-190, web/bestiary.js:270.
- Bosses learn repeated attack ranges. Vary range, use a setup or counter, avoid the opener or stop the return with a snare. Normal move footprints still apply. Warnings and the current response appear in Plan. See web/tactics7.js:191-251,328, web/bestiary.js:208,220-223,263 and web/battle5.js:146,194.

## Review passes

1. Weather was optional in older saves. The first seasons5 run rejected a field stripped of weather. Kept the order index bounded and check derivation when weather exists. The rerun passed 720 boards and 120 returns. Pre-v7 saves work with absent school, combat and formation fields. See web/tactics7.js:24.
2. Regression checks caught stale charge cooldowns after floor changes and pending boss chains surviving interruption. Fixed both, reset warnings on descent and dropped stale effects without changing stored charge. Tests reproduced both failures before fixes. See web/tactics7.js:45, web/expeditions6.js:110, web/bestiary.js:220.
3. Reviewed mobile captures. Stacked trait labels and descriptions, clarified what the snare stops, and limited formation advice when a foe is isolated. Replaced an injected test strike with a touch on the live action control. Captures are tactics7-style.png, tactics7-armed.png and tactics7-sigil.png.

## Reproduction

Run from the workspace in PowerShell.

```powershell
. ./tools/node.ps1
$exe=Find-CrownvaleNode
$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'
& $exe tests/tactics7.cjs --shots
foreach($f in 'battle5','duels43','bestiary23','hero27','combat42','expeditions6','expanse23','seasons5','access43','hud32'){
  & $exe ('tests/'+$f+'.cjs')
  if($LASTEXITCODE){throw $f}
}
```

The focused suite passed 15,000 accelerated strike cycles, nine base and trait builds, 100 region/tier entries, 720 two-phase boss response cases covering both bosses and all three health phases per advanced region/tier. Chrome touch emulation exercised style selection, auto toggle, reload, manual arming, trait choice, and Strike. Geometry assertions covered 320x480, 360x780 and 740x360. The tests use fixtures for progress and enemy positions. The counters measure rule coverage, not distinct authored fights or hours of entertainment.

**Remaining evidence**. Chrome emulation cannot establish physical Android frame pacing, battery use or 320-hour player enjoyment. Observe decision frequency, optional style discovery, survival with auto play and repeat use of each trait across real sessions. Simple opponents remain deliberate relief between demanding encounters.

All ten listed regression suites passed. Logs are tactics7-legacy.log and tactics7-world.log for the first run, tactics7-retest.log for the weather fix, and tactics7-freeze1.log and tactics7-freeze2.log for eight suites after the final combat changes. The first failure is retained in the world log.
