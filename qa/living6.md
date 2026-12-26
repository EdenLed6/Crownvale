# Living borders | Crownvale 6.0

## Player path

1. Complete two royal chapters. Open Highkeep > Charters > Border council. Commit any one order such as Envoy, Volunteer or Exchange. A World tab appears. Existing kingdoms with a council start with their saved territories.
2. A victory or case verdict advances a turn. The first opens a crisis. An unanswered crisis stays open and affects that realm's prices. Resolving it costs an order. Aid, military action and mediation each have a price and consequence. The mediation route needs no materials. [First crisis](living6-aid.png).
3. The three sovereigns recruit, consume their reserves, seek land and form temporary alliances against a dominant rival. Empty stores, overreach or lost territory undermine their dynasties. Vacant thrones can recover under a new ruler. [Court report](living6-courts.png).
4. Direct a production chain in World by choosing a workshop, starting with Carpenters. A Sawmill and Bazaar produce braces, Windmill and Granary make loaves, Quarry and Smithy make pavers. Place the two buildings within six tiles for double production, capped at six units per product. The working chain has a visible moving hoist. [Workshop](living6-depot.png).
5. Use braces to fortify, loaves for a settlement at the brink of secession or pavers to calm one manually. Crisis aid uses available matching inventory first. A trained governor with at least 2 loyalty grants either a trade discount or +2 attack in the appropriate realm. Committing a political order there can change loyalty.

## Design checks

- **Stable empires.** The initial exercise made three peace treaties and held all six sites at maximum fortification in the final era. A warning builds over active turns. Excessive expansion without adequate local services can now lead to secession even under complete control. Fortification, pacts, peace governors, production choices and timely aid offer counters. No offline clock or absent-player loss. See [unrest](../web/living6.js#L122), [faction decisions](../web/living6.js#L78) and [court loop](../web/realms5.js#L129).
- **Repeated verdicts.** The first draft only changed the name of a crisis. Each of 15 incidents now has two specified immediate consequences in addition to the standing policy. The last two incidents cannot repeat immediately. [Selection](../web/living6.js#L140), [political orders](../web/living6.js#L194), [mandates](../web/living6.js#L311). A test exposing an invalid intelligence grant prompted replacement with a consequence that respects the original spy requirement. The original tests remain intact.
- **Old kingdoms and concurrent actions.** The ledger begins at the current council turn. Each successful order consumes a nonce and rejected orders leave state untouched. Earlier saves do not owe catch-up production. Added guards for contradictory policy histories and impossible incident dates or locations. [Validation](../web/living6.js#L34), [shared order ledger](../web/realms5.js#L164).
- **Mobile layout.** Existing Highkeep controls retain local navigation. The third tab opens a crisis, workshop production and the last four reports. A gold halo marks the affected estate and a turquoise link shows a partner agreement where both houses hold land. [World presentation](../web/living6.js#L259), [map](../web/living6.js#L352), [city hoist](../web/living6.js#L288), [animation](../web/city42.js#L308).

## Executed checks

In PowerShell at the project root, ran `. ./tools/node.ps1`, `$exe = Find-CrownvaleNode` and `$env:NODE_PATH = Join-Path (Split-Path (Split-Path $exe)) 'node_modules'`.

| Command | Result |
|---|---|
| `& $exe tests/living6.cjs --shots` | Passed 7,800 simulated turns, first-order and migration guards, interruptions, governor bonuses, hostile and peaceful decisions, malformed saves, four touch layouts and 3D equipment. |
| `& $exe tests/realms5.cjs` | Original simulation held 16 territory patterns and 83 wins in 1,200 turns. Original council actions and four touch layouts passed. |
| `& $exe tests/people43.cjs` | Six relationships, nine invalid saves, mobile control checks passed. |
| `& $exe tests/city42.cjs` | All 32 choices, cargo, merchant checks, story and trade touch, 12 layouts passed. |
| `& $exe tests/stations23.cjs` | Nine services, four layouts, missing building and prior import cases passed. |
| `& $exe tests/hero-ui.cjs --source` | Equipment, abilities, navigation and HUD regression passed. |

All 1,200-turn strategies saw the seven available early crises. Number of distinct simultaneous ownership patterns and simultaneous ruler configurations:

| Repeated strategy | Ownership | Rulers |
|---|---:|---:|
| Alliances and mediation | 13 | 16 |
| Expansion and decrees | 27 | 61 |
| Trade and relief | 38 | 16 |
| Local volunteering | 22 | 57 |

Another 1,800 simulated turns mixed orders and replayed checkpoints, including 1,800 accepted orders. The final-era 1,200-turn scenario reached all 15 incidents. Scenario setup supplies resources and completed victories. These tests measure game-state changes and validation. They do not estimate real combat difficulty, human session length, phone temperature, or 320-hour enjoyment. The choices still share three broad responses, and only six estates can change hands. In playtesting, record if players voluntarily adjust production or stop following court reports once they master the cycle.
