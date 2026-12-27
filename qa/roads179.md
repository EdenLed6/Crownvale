# Regional expeditions, 17.7 in the 17.9 build

Expand the optional charter on a surface region, then choose its prepare button. The ordinary departure remains available. Travel, field threats, quests and the return controls are shared. The charter does not grant boss or main quest credit. In the field, follow the mint diamond bearing. The field map offers actions only nearby and in sight. Fog still hides undiscovered sites.

| Charter | Field challenge |
|---|---|
| Broken Axle | Inspect cart damage, recover a manifest and compare cargo against three crossing rules. |
| Ash Keep | Sneak without losing cover, detour to cut the winch or earn entry with two kills. |
| Beast Sign | Interpret feeding traces, choose bait and secure the marked predator's fang. |
| Cold Hearth | Inspect a glove and compare a witness account with three trades. |
| Last Shaft | Brace a tunnel, rescue miners and lift the cage before an active-play collapse. |
| Thorn Maze | Track shifting clearings and complete a three-symbol chant. Nearby paths stabilize. |
| Salt Convoy | Choose pass or ridge, preserve wagon shields under fire, repair and deliver. |
| Sky Vault | Read a dial, turn the next dial and carry its result to a third lock. |

The field generator assigns five reachable sites and a regional quarry in [roads179.js](../web/roads179.js#L30). [Trip validation](../web/roads179.js#L41) accepts older saves with no expedition. [Contract actions](../web/roads179.js#L163) check stage, proximity, travel state and the available control. [Safe settlement](../web/roads179.js#L199) awards material once and advances the local structure up to rank three. Each rank reduces surface terrain damage by one, with a one-damage floor in [expanse.js](../web/expanse.js#L369). [Landmark, wagon and beacon](../web/roads179.js#L211) are generated in the 3D scene. The wagon follows recent footsteps and shares the player's damage events. It has no independent enemy targeting.

## Regression evidence

From the repository root on Windows with Chrome available, run the following command.

~~~powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node.exe).Source)) 'node_modules'
$env:SHOTS179=(Resolve-Path qa/179).Path
node tests/roads179.cjs
~~~

* Before implementation, the optional route assertion failed with 0 controls found.
* Review caught invalid saves accepting a missing fortress approach. All 15 fortress region and risk samples reproduced it before the validation fix.
* A full market shield, detour and support could exceed the old six-shield validator. Reproduced on the field map. The corrected check accepts all eight shields including repair.
* Final run exited 0. One generated trip at each of 20 regions and five risk levels passed save, reachability and payout checks. Chrome touch controls completed all eight sequences, plus fortress alternatives, incorrect testimony, support reuse prevention, mine planning pause, save/reload, normal departure and landmark progression. No browser page errors were observed.
* Evidence at 360 x 780 includes [region offer](179/roads-offer.png), [field choice](179/roads-trail.png) and [revisit](179/roads-landmark.png).

The browser suite places the avatar at field sites and sets specific combat, research and support conditions. It exercises physical button taps but does not measure travel duration, balance, sustained performance or long-term human enjoyment. Routes share regional terrain and repeat within each structure. This suite alone cannot establish 200 unique hours or Android device compatibility.
