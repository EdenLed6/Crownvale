# Field audit for Crownvale 2.5

Reviewed the complete source of eight files against the 2.4 snapshot, 2,694 lines including empty lines.

| File under web | 2.4 lines | Review |
| --- | --- | --- |
| expanse.js | 1-426 | Terrain, connectivity, pathfinding, objectives, fog, hazards, escort, saves, payout |
| wild.js | 1-431 | All 12 lands, hunts, climactic puzzles, supplies, allies, sight, saves |
| hunt.js | 1-164 | Combat, steering, timing, reach, resource actions, delayed damage |
| bestiary.js | 1-481 | Regional enemies, mutation and attack data, AI, footprints, validation, animation |
| horizon.js | 1-265 | Camera, veil, map, menus, HUD and wilderness interactions |
| biomes.js | 1-594 | Terrain batches, paths, regional scenery, weather and raft projection |
| landmarks.js | 1-315 | Prop geometry and mesh creation |
| roaming.css | 1-18 | Hunt panel, legends, small display and motion rules |

## Reproduction and corrections

`node tests/field25.cjs backup-v2.4/web/index.html` failed 19 checks on the prior build. Five failures had the same gold calculation cause. References below use the revised files.

- A guard kill left stale progress until the next tick. A lord kill also left a window for a premature save or retreat. Resolve both at the hit, with a fallback for 2.4 saves. Five lands overwrote their material bonus because both award keys were gold. Add both amounts. See web/hunt.js:45-62 and web/expanse.js:292-320.
- A retreat repopulated every cache. Match stock by region and slot across regenerated terrain, restore after victory and keep other regions independent. See web/expanse.js:107-114, 258-264 and 304-311.
- Diagonal motion let feet overlap blocked cells. The first wider probe fixed overlap but trapped old edge saves and caused oscillation on 50 of 3,000 generated paths. Allow inward recovery and commit to each detour until the next cell. The revised sweep completed all 3,000. See web/expanse.js:149-182.
- The survey uncovered ground through walls. A hidden windup could still grant a timed dodge bonus. Use sight for walkable discoveries and eligible threats. See web/expanse.js:183-191 and web/hunt.js:93-101.
- Reapplying a lethal hit or collecting a detached resource could repeat rewards. Check membership, life, action context and completed status. See web/hunt.js:10-12, 27-32 and 45-51.
- Newly lit frontier fires had a rest action that could never be tapped. Offer it to an injured player once per fire. See web/wild.js:428-436.
- Invalid pillar indices, rescue flags, mirror counters, guard progress and false victories survived validation. See web/wild.js:271-294 and web/expanse.js:120-148.
- The combat24 test flooded randomly occupied tiles before checking save validity. An instrumented sweep reproduced the fixture collision on 8 of 100 seeds. Pin the fixture to seed 200 and assert every actor and hazard remains on land before restoring. Original assertions retained in tests/combat24.cjs:17-39.

## Verification

- `node tests/field25.cjs --stress` passed in mobile Chrome emulation. Covered 32 lands, 256 steering directions, dodge cooldowns, 133 save round trips, two escorts and 3,000 paths across 1,000 layouts. No page exceptions.
- `node tests/combat24.cjs` passed with 240 paths and 80 escort routes. `node tests/expanse23.cjs` passed 1,000 layouts, 20 regions and 40 boss variants.
- `node tests/bestiary23.cjs` passed 5,000 stat profiles, 140 rendered rigs, 21 moves and a live suspended and resumed touch fight. 80 skilled and 15 hold-only wins in the simulated boss trials.
- `node tests/frontiers.cjs`, `node tests/roaming21.cjs` and `node tests/wild.cjs` passed the frontier, hunt and founding land loops.
- `node tests/combat.cjs`, `node tests/rules.cjs`, `node tests/hero.cjs`, `node tests/dungeon.cjs`, `node tests/sagas.cjs` and `node tests/city.cjs` passed shared gameplay regressions.

The new sweep drives steering and tick functions in a real browser. It positions the hero near individual objectives and supplies scripted lethal damage for payout checks. Independent combat trials exercise normal attacks. This pass covers sampled seeds, browser behavior and code review. Physical touchscreen behavior, Android packaging, the full campaign at normal speed and long device sessions are outside this pass.
