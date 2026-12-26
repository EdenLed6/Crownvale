# Crownvale 9.0 field review

## Play flow

- [Jobs](../web/field9.js#L3) opens four optional contracts in the current region. The first offer is the local specialty. Plan still works. [Arrival](field9-arrival.png) and [choice](field9-offers.png).
- [Context action](../web/field9.js#L44) uses the current post when safe. Nearby foes keep strike priority until powder is armed. Dash follows connected floor. The safe zone on return visits also has an outer limit. [Arm](field9-arm.png), [escape](field9-escape.png) and [safe](field9-safe.png).
- [Wardens](../web/expeditions6.js#L371) use trials in early eras at tier 2 and higher. Finishing a contract in later eras changes the middle phase to a trial and retains the late storm. [Trial logic](../web/field9.js#L146) tests two hits, moving three metres, holding still or evading a marked impact. The last trial considers movement and range. Success opens a counter. Failure signals nearby foes. [Live trial](field9-trial.png).
- [Save validation](../web/field9.js#L132) allows older journeys without a trial and rejects mismatched boss phases, malformed timers and missing attack geometry.

## Critique and fixes

1. The first touch test reported Visit instead of Arm. A distinct post action now precedes entry. The first visual pass exposed a stale Run warning after a safe dash. The [Plan badge](../web/missions8.js#L172) and the [central clock](../web/field9.js#L78) now distinguish safety from danger.
2. The expanded hit target test reported two 49 by 40 controls at 640 by 320. [Art controls](../web/field9.css#L1) now reach at least 44 CSS pixels. The second combat review added matching control outlines, an impact clock for Riposte and a paused tactics hint.

## Verification

Run each command in the project root with Playwright available to Node and Chrome installed. All commands passed in the development environment.

| Command | Evidence |
| --- | --- |
| `node tests/field9.cjs --shots` | 600 connected escapes and 320 trial pairs. Touch Arm and Dash, reload earned post, accept a job, trigger a live phase and reload mid-trial. 36 field control configurations. |
| `node tests/battle5.cjs` | 31 state assertions, touch orders, mounting, pause, reload and 10 layouts |
| `node tests/expeditions6.cjs` | 360 runs, 3 storms, 3 layouts and cave recovery |
| `node tests/missions8.cjs` | 400 contract cases |
| `node tests/tactics7.cjs` | 15,000 strokes and 720 patterns |
| `node tests/bestiary23.cjs` | 140 WebGL rigs, encounter and boss checks |
| `node tests/duels43.cjs` | 40 bosses and 12,000 rays |

The [browser test](../tests/field9.cjs#L12) uses touch emulation, direct world setup and accelerated state transitions. The field HUD matrix checks visible controls for overlap, bounds and a 44 pixel minimum at 320x480, 320x568, 360x740, 360x780, 390x844 and 640x320 with both handedness choices and all three control sizes. The route matrix tests connected paths. One dash runs through the live movement loop. Physical touch comfort, haptic feel, audio balance and 320 hours of human engagement still require player evidence.
