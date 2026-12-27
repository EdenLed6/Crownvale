# Expert border sieges

## How to unlock

Win a Veteran defense in a border town. That town now offers a separate pennant button for an Expert siege. Normal battles, drills and Veteran defenses remain available under their existing rules. The badge preserves Expert access if a building is later removed. A first win earns the town's banner, 90 XP and four steel. Repeat attempts are practice. Losing an Expert battle does not add a new scar. See [entry and payout](../web/front16.js#L48-L91), [loss handling](../web/front16.js#L92-L113) and [save gates](../web/front16.js#L6-L16).

## Read the warning and counter it

Each of six four-wave assaults rotates three threats in a different order. The red prompt names the response and a gold outline marks the command once enemies arrive and the action is available. The volley recharges before each new Expert wave. The counter applies once per wave. It deals 24 damage to each remaining attacker and delays attacks for 1.8 seconds.

| Signal | What changes | Action |
| --- | --- | --- |
| Shields | Incoming damage to attackers drops by about 60% | Volley two or more together. One hit suffices against the last survivor |
| Rush | Enemy strikes gain 55% damage | Rally on the approaching squad. The destination must be within 3.7 tiles of a foe |
| Fire | The keep loses 46 HP every four seconds while foes remain | Spend a repair on the damaged keep during that wave. The warning counts down to each hit |

[Rotation and combat effects](../web/assault16.js#L100-L112) · [Commands](../web/assault16.js#L155-L212) · [Rush](../web/assault16.js#L236) · [Fire and wave reset](../web/assault16.js#L312-L348) · [Prompts](../web/front16.js#L188-L205)

## Verification

Run from the repository root with Playwright and Chrome available.

- `node tests/defense1810.cjs` reproduced missing Expert rules and then a missing pennant during the visual pass. Both checks pass. Covered 48 full simulations, all three counters, misses, cooldowns, corrupt state, repeated serialization, four control layouts, touch entry and pause, page reload and one-time payout. Set DEFENSE_SHOTS to an existing directory for captures. The UI fixture supplies a Veteran badge to a small kingdom for testing access after upgrades are removed.
- `node tests/assault16.cjs` passed all twelve prepared victories, the drill, collisions, crossing, worker repairs and empty volley.
- `node tests/front16.cjs` passed previous phone controls, day rollover, pause, save, gestures, volley, defeat, repairs and veteran payout.
- `node tests/realm189.cjs` passed regional tests. The old active Garrison result remains 12/12 across all Normal and Veteran plans.

| Garrison town | Veteran basic | Expert idle | Expert basic | Expert with counters |
| --- | ---: | ---: | ---: | ---: |
| Highkeep 4, barracks 3, tower 2, forge 2 | 6/6 | 0/6 | 2/6 | 5/6 |
| Highkeep 7, barracks 6, tower 5, forge 5 | 6/6 | 0/6 | 4/6 | 6/6 |

The [test](../tests/defense1810.cjs) uses the same Garrison layout as 18.9 and a stronger variant. Basic orders target the first enemy every two simulated seconds and repair after losing 80 HP. The counter script selects clusters, intercepts rushes and repairs fire damage early. At a trial Expert multiplier of 1.16, basic orders still won five of six stronger defenses. The final 1.235 health and force multiplier retained viable counters and reduced basic wins.

These are deterministic outcomes for two layouts. Human timing, dense fortresses, max-level towns and replay fatigue need playtesting. The new mode reuses the existing formation art. It adds six tactical sequences, with no estimate of unique playing hours.
