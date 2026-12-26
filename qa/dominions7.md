# Crownvale 7.0 | The Inland Sea

## How to play

1. After two royal chapters, open Highkeep > Charters > Border council and issue a first order such as Envoy. Select Sea and sign the charter. Earlier saves do not inherit any past sea wars. The charter takes one council order.
2. [Ports](dominions7-map.png) marks your convoy in turquoise, blocked lanes in red and campaign destinations with gold diamonds. Select ports to see who rules them, where to earn their field escort, and which trades or sieges are legal. K, M, V and C indicate the three rivals and Crownvale. The four seats cannot be annexed. The other eleven ports can change hands.
3. Every council turn, convoys try to reach the contracted market. A connected destination pays one to four gold. Scarcity, road closures, stock, occupation, diplomacy and market wards affect trade. An escort can cross closed roads and hostile ports. A win at a related Frontier grants an escort and seals for aid. A siege requires an adjacent connected province. A peaceful charter requires trust or local support.
4. [Pacts](dominions7-pacts.png) lets you broker peace or use reconnaissance to provoke a conflict. Rivals reevaluate coalitions, ship goods to partners, invade reachable ports and risk losing isolated conquests. Their reserves affect the original Border exchange.
5. Campaigns start at royal chapter five. The second starts at royal chapter ten. Subsequent campaigns require 16, 36, 60 and 84 completed saga chapters respectively. Each step or decree uses an order and requires a fresh turn. Aid protects the road and costs materials or a field seal. Force march can progress without materials, but risks disruption. The player can take a break without a calendar penalty.
6. Legacy records six laws. The balance between four or more civic votes, four or more military votes or three each determines the final settlement. Eight rotating storm scenarios continue afterward.

## Scope and evidence

The system is opt-in. See [ledger and migration checks](../web/dominions7.js#L22), [navigation](../web/dominions7.js#L84), [economic effects](../web/dominions7.js#L100), [war simulation](../web/dominions7.js#L147), [turn integration](../web/living6.js#L153), [six chronicles](../web/dominions7.js#L250), [movement and voting](../web/dominions7.js#L284), [strategy commands](../web/dominions7.js#L368), [return and ending](../web/dominions7.js#L420) and [local council navigation](../web/dominions7.js#L519).

PowerShell from project root. Used `. ./tools/node.ps1`, `$exe=Find-CrownvaleNode` and `$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'`.

| Command | Result |
|---|---|
| `& $exe tests/dominions7.cjs --shots` | Passed. 25,568 terminal paths examined across all six campaign rules and 60 storm rounds. No legal prefix terminated early. Exercised late votes, 20 extra rounds per policy, malformed saves, interrupted play, 12 tab and size combinations, field escort duration, hostile trade and reload. |
| `& $exe tests/living6.cjs` | Passed earlier 7,800-turn simulation, city controls and interrupted decisions. |
| `& $exe tests/realms5.cjs` | Passed 1,200 legacy turns and four mobile layouts. |
| `& $exe tests/city42.cjs` | Passed local trade, charter, journey and layout checks. |
| `& $exe tests/atlas7.cjs` | Passed 45 map positions over three sizes, pin alignment and exits. |
| `& $exe tests/wards7.cjs` | Passed district and workshop checks. |
| `& $exe tests/companions6.cjs` | Passed household, loyalty, inheritance, interruption and mobile checks. |

The final 1,200-turn samples recorded these distinct configurations. Wars count observed ordered rival pairs. A policy can see a different number of wars with the same rival pair.

| Policy | Port ownership patterns | Rival pairs invading | Diplomacy patterns | Income levels |
|---|---:|---:|---:|---:|
| Mediation | 62 | 5 | 65 | 4 |
| Siege | 48 | 6 | 54 | 3 |
| Contract rotation | 53 | 6 | 128 | 5 |

## Review passes

- The first exhaustive path search found a convoy stranded after three ports. A look-ahead now excludes routes that cannot finish. A second review added forbidden early campaign checks, rejected fabricated outcomes and prevented duplicate escort awards.
- A forced embargo test showed that a three-turn escort protected only two payments. Reordered expiry after payout and invasion. Verified protection over all three turns and expiry afterward. Inspected the handheld captures, offset markers, added land contours and moved the ruler initials alongside each icon.

## Remaining playtest questions

The simulation grants synthetic victories, resources and an advanced era. It measures rules and reachability. It does not measure hours of engagement, phone performance or the real economy of a new kingdom. The separate linked-year sample still had the fewest late territories under mediation. Interview players who prefer alliances about whether predictable borders feel rewarding. The six campaign stories share an aid or force-march decision and the storm rules repeat. Watch for players ignoring geography once they know how to finish a pattern.

### Linked-save and stagnation review

New checks exposed an incorrectly rejected seal before law one. [Purse validation](../web/dominions7.js#L32) now accepts legitimate early wins and rejects unearned or overfull purses. [Harbor elections](../web/dominions7.js#L195) after law six weigh supplies, local presence, fortification and monopolies. A trade contract or timely escort protects a seat. Foreign suppliers need support to hold a second renewal. Four additional late routes require stone markets, garrisons, alternating cargo or switching both row and column. [Final paths and simulation](run70-goldd.log).
