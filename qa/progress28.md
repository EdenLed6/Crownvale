# Crownvale 2.8 | Earlier progression and repetition tests

These results predate Watchfires and the final hazard and survey changes. See [final measurements](Review-2.8.md) and [endurance checkpoints](endurance28.json) for the candidate. Line references in these notes describe the earlier source snapshot.

**The simulations support reaching the ending. They do not demonstrate 320 enjoyable hours.** On the route continuing the browser prologue, combat and movement consumed 18.43 simulated hours plus 0.96 hours of nominal travel. There is no measured basis here for assigning the remaining time to meaningful play.

## Continuity from the opening

The [browser prologue](opening28.log) reached chapter 10 and reloaded in 303.9 seconds of automation. I used its [actual checkpoint](opening28-chapter10-save.json) as the starting state of the [linked simulation](progress28-linked.log). This file held five wood, four stone, 56 food, zero gold, zero steel, a rank 3 Highkeep and one discovery. No resources were added at handoff. The next steps used model calls in Node.

- [Ten trial wins](../tests/progress28.cjs#L226) earned ten stars using the real movement, attack and reward rules. The test supplied the shrine answers.
- The hero then completed 672 mandatory expeditions through all 96 frontier chapters. There were 120 failed attempts across 106 jobs. The script consumed 305 tonics and retried without counting failures as victories. It made 404 building upgrades, reached Highkeep 12, completed 120 studies and collected 150 gear patterns. No extra replay was needed to finance construction in this run.
- The route used 110,584 successful attack commands, 24,526 dodges and 10,362 charged powers. It modeled 2,458 missed warnings from 26,960 opportunities. The [response model](../tests/progress28.cjs#L80) missed 10% of eligible warnings on a first attempt, then used 10% divided by the attempt number. Those rates are assumptions. The game's damage and healing rules determined actual simulated deaths.
- The highest [checkpoint](../tests/progress28.cjs#L69) in this run was 12,044 serialized characters. All 108 exact encode and [load](../web/archive.js#L2) comparisons passed, one after each frontier chapter and one after each region's construction phase. This tests model continuity, with no Android filesystem or disk-pressure simulation.

## Pace

| Mode | Wins | Losses | Battle hours | Walk hours | Road hours |
|---|---:|---:|---:|---:|---:|
| [2.7 ideal response](progress28-before-combat.log) | 672 | 0 | 11.25 | 3.90 | 0.81 |
| [2.8 ideal response](progress28-combat.log) | 672 | 0 | 11.18 | 3.90 | 0.81 |
| [2.8 seeded missed dodges](progress28-fallible.log) | 672 | 115 | 13.98 | 4.53 | 0.95 |
| [2.8 linked save and missed dodges](progress28-linked.log) | 672 plus 10 trials | 120 | 13.75 | 4.68 | 0.96 |

The [combat driver](../tests/progress28.cjs#L104) uses 50 ms game ticks, [movement speed](../web/game.js#L560), [attacks](../web/hunt.js#L27), [dodges](../web/hunt.js#L93), [damage resolution](../web/hunt.js#L122) and [route durations](../web/travel.js#L12). It follows navigation hints, equips higher-tier gear with a sword preference, uses the two starting powers and camps between floors. It skips deliberation, touch latency, chart reading, gate puzzle solving, optional room exploration, town menus and resting. Road duration is added from the model, with rides when known. These results are game-time estimates for specific tactics, neither wall-clock measurements nor a prediction for a person.

The mandatory route needs 1,054 stages across 672 wins. If 20% of 320 hours goes to town, each completed stage must average **14.57 minutes** for these stages to account for the other 256 hours. At three minutes per stage that same route would provide about 66 hours including town. At six it would provide about 132. The 20% share and per-stage examples are hypothetical. Counting unfinished attempts as half a stage is only a sensitivity check in the logs.

## Gates and treasury

The [chapter gates](../web/sagas.js#L272) require 8 story missions, 8 companion missions, 4 city works, 4 ordeals and 32 contracts per region. The [last region](../web/sagas.js#L275) admits Highkeep 11. [Rank gates](../web/realm.js#L111) require 60 studies to reach that level. Finishing the city is optional. The test asserts early chapter and future region refusals, prevents duplicate victory rewards and checks the state after every return.

| Model | Wins | Failed attempts | Building upgrades | Final keep | Studies | Gold left | Steel left |
|---|---:|---:|---:|---:|---:|---:|---:|
| [Direct](progress28.log) | 672 | 0 | 19 | 11 | 60 | 129,384 | 9,045 |
| [Builder](progress28.log) | 696 | 114 | 404 | 12 | 120 | 120,427 | 397 |
| [Collector](progress28.log) | 768 | 339 | 404 | 12 | 120 | 138,942 | 1,387 |
| [Outdoor contracts](progress28-field.log) | 672 | 0 | 404 | 12 | 120 | 116,834 | 247 |
| [Linked combat route](progress28-linked.log) | 672 | 120 | 404 | 12 | 120 | 117,345 | 127 |

The first four rows use fixture combat and puzzle outcomes. Builder adds two optional contracts per region and assumes a 12% attempt failure rate. Collector adds eight and assumes 30%. They model an interruption on a seeded stage and retain incidental resources already obtained. [Starting fixtures](../tests/progress28.cjs#L15) assume chapter 10, Highkeep 3, ten trial stars and empty stocks except for the linked route. No offline income or optional gear crafting is credited. The simulation uses [construction and upgrades](../web/rules.js#L141), [research and refinement](../web/realm.js#L93), the [market rate](../web/game.js#L342) and [civic payouts](../web/realm.js#L136). A high gold balance does not imply plentiful steel.

**Retention risks and tradeoffs**

1. There are 384 compulsory contract wins, 57% of the route. [2.7](progress28-before.log) reused four descriptions. [2.8](progress28.log) renders 480 descriptions from 40 faction and objective scenarios plus locations. The [new briefings](../web/sagas.js#L299) improve context. Distinct wording alone does not establish distinct play.
2. For every mandatory contract the [field simulation](../tests/progress28.cjs#L130) chose the [outdoor alternative](../web/sagas.js#L339). It reached all 20 maps and all 100 map and risk pairs across 384 commissions plus 670 dungeon stages. The test generates fields, supplies completed objectives, applies [actual settlement](../web/expanse.js#L305) and validates the checkpoint. It does not navigate these fields or time outdoor fights.
3. The [gear selection](../web/hero.js#L141) now yielded 150 patterns across the ideal route, up from 120. Regions 7 and 10 exhausted their unlocked tiers before any new pattern dropped. [Hero skill points](../web/hero.js#L96) reach the cap of 54 by win 159, about 24% into the minimum campaign. New equipment and city upgrades continue after that.
4. Following [recommendations](../web/sagas.js#L851) yielded 29 adjacent repeated objective types and 193 adjacent repeated endings over 1,053 stage transitions in the ideal route. There were 184 combinations of objective, ending and offered encounter. The route did not accept every encounter. The quantities measure structural reuse and do not measure boredom.
5. The linked run ended with 117,345 gold against 127 steel. Optional municipal projects could spend gold on new routes, changes to town life or play style. Raising every price or multiplying enemy health would also lengthen play, with a substantial risk of repetitive farming and combat.

## Reproduction

Run from the project root with Node. Each command exited 0. The two historical comparisons require the 2.7 source backup. The linked mode uses the saved browser checkpoint with SHA-256 `04A92EFE0587062492C45D8451CF63215DAD5D445CB66A7E7BE4114CAC84E791`.

```powershell
node --check tests/progress28.cjs
node tests/progress28.cjs --before
node tests/progress28.cjs --before --combat
node tests/progress28.cjs
node tests/progress28.cjs --combat
node tests/progress28.cjs --fallible
node tests/progress28.cjs --continue --fallible
node tests/progress28.cjs --field
```

For a human study, record actual active minutes, chosen routes, unprompted returns, reasons for stopping, skipped activities and repeated chores in 45 to 60 minute sessions. Check early, middle and late saves separately from uninterrupted first-time play. A collection of short simulations cannot substitute for following players through a year.
