# Crownvale 6.0 | The Underways

## Play path

- Enter a new Frontier. Find a group of buildings around an arched shaft. Once discovered, its number appears on the chart. Approach through clear ground, then use Visit. Enemies, active tasks and gathering take precedence over a doorway. Finish an escort before descending.
- Pick Medicine, Black powder or Survey kit. Steer the character through the [3D passage](expeditions6-manual.png). Avoid steam, tides, bats or unstable rock. The map traces the revealed passages. A rope takes you back to your entry. No delivery is awarded for reversing.
- Reach another numbered door, then Climb. The cargo grants immediate healing, +24% against the boss or longer sight. Win the region for a charter. New recipients yield insight. Connected neighboring regions in the frontier list can grant ore on surviving shipments. Earned alliances change the roof colors on future visits.
- From royal chapter 10 and risk 2, bosses can trigger circular attacks as health crosses a phase threshold. Embers and Crush require leaving the ring or dodging. Stay inside a Tempest. Success opens a counter. Late eras shorten the warning.

## Implementation

- [Site placement and cave graph](../web/expeditions6.js#L19). Three settlement doors per eligible map. The layer has its own walkable connections, discovery, depth, hazard triggers, map and safe exit. It uses the surface coordinate system. It does not replace the main quest.
- [Validation](../web/expeditions6.js#L66), [delivery](../web/expeditions6.js#L94), [terrain and effects](../web/expeditions6.js#L304), [boss rules](../web/expeditions6.js#L362). [Entry and collision](../web/expanse.js#L174). [Combat suspension](../web/bestiary.js#L211).
- Existing expeditions without the new layer can finish normally. Enter a new one for the shaft network. Surface foes and timed attacks are inactive below. The rope cannot grant immunity by returning repeatedly. The first successful delivery grants brief protection when resurfacing.

## Evidence and critique

PowerShell 7 from repository root. Run `. ./tools/node.ps1`, `$exe=Find-CrownvaleNode` and `$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'`.

1. `& $exe tests/expeditions6.cjs --shots` passed 360 journeys, 25,313 walkable tunnel cells, 8,941 traversed steps, four environmental rules, three storm types, travel, delivery, one-time payment and rejected corrupt saves. [Results](expeditions6-touch.log). The route fixtures move between cell centers through collision logic. They place heroes at the initial door, supply a winning boss state and do not measure full combat duration.
2. Touch and pointer checks open [cargo](expeditions6-cargo360.png), descend, reload, inspect the [map](expeditions6-map320.png) and use the rope. A separate live stick drag checks player movement. Three viewports were 320x568, 360x780 and 740x360.
3. `foreach ($n in 'expanse23','lands42','frontier43','under43','seasons5','battle5','duels43'){ & $exe "tests/$n.cjs" }`. Seven neighboring suites passed across the review rounds. Initial [landscape regression](expeditions6-group0.log) exposed an unnecessary dependency for old non-cave saves. [Retest](expeditions6-final1.log). A restored expedition intentionally opens its status panel. The new test dismisses that panel before steering. The cave chart now participates in ordinary layout so its canvas cannot cover the controls. The simulation resets to a valid rendered town before pointer tests.
4. This is a manually traversed layer, with a limited set of cargo and hazard rules. It does not simulate full additional cities. Real device performance in a crowded cavern, early exploration discoverability and human interest across repeated shipments still require observation. No additional runtime, web assets or agents were installed by this workstream.

