# Crownvale 22.1 to 22.3 | Work, buildings and production

## First two taps

Tap the Windmill roof, then the [outlined worker slot](evidence/22.9/work-first.png). The same building stays open. A [baker appears](evidence/22.9/work-staffed.png), the idle count falls by one, and the expedition bonus changes. Tap minus to release the baker. The worker does not consume or replace the scheduled food batch.

## Audit and corrections

| Previous point of confusion | New behavior | Evidence |
| --- | --- | --- |
| Production was hidden in a closed section of Work. A building could show several other services before its own output. | Windmill, Sawmill and Quarry expose tappable slots, plus and minus on the building itself. The first [Work screen](evidence/22.9/work-idle.png) names the action and shows available building art. | [Building controls](../web/work229.js#L22-L39), [Work](../web/jobs16.js#L216-L244) |
| The bonus for staffing looked like a change to passive production. | The gold bin shows current storage, collection, capacity and the next batch. The worker panel shows the separate expedition reward. Buildings sharing the same profession display a shared crew. | [Bins](../web/hall.js#L31-L49), [payout rules](../web/realm.js#L90-L104), [store rules](../web/rules.js#L178-L188) |
| A speed multiplier was hard to translate to actual time saved. | In a [live upgrade](evidence/22.9/work-compact.png) the crew portraits, remaining time and estimate after adding another worker appear together. Work also covers new construction and studies. The upgrade button explains queueing or a missing worker. | [Preview and controls](../web/work229.js#L40-L74), [limits and speeds](../web/jobs16.js#L63-L102) |
| Missing workers could be committed to an unrelated department. | Active assignments are counted by [department](evidence/22.9/work-overview.png). Work exposes both [production](evidence/22.9/work-crews.png) and built Council jobs. Foresters and Scribes display saga bonuses. Guards confer immediate hero health. | [Council and roster](../web/work229.js#L75-L123), [capacity](../web/realm.js#L82-L90), [Council bonuses](../web/realm.js#L204-L212) |
| Players could confuse permanent improvements, triggered bonuses and current upgrade costs. | The detail panel puts present and next rank benefits, the resource cost and the upgrade control above ancillary actions. The mode switch indicates that Classic uses instant work and smaller stores. | [Building detail](../web/hall.js#L62-L88), [timers](../web/jobs16.js#L9-L24) |

The worker pool, costs, production rewards, queue limits, six orders, two concurrent construction projects and one study retain the existing rules. Three production professions support assignment. Other buildings use their own automatic, permanent or event-based effects. Active projects require one worker. Workers are interchangeable within a role. There is no named-worker inventory or new drag mechanic. The [city route hook](../web/town229.js#L78-L108) checks for a valid path before walking a worker.

## Verification

- `node tests/work229.cjs` failed on the original Windmill with `No assignment on windmill`. It passed after the change. It covers assignment and release, a save and reload, disabled actions, shared staffing, full bins, timed and Classic caps, upgrades, no idle workers, Council health changes and control sizes.
- A separate Chrome touch pass projected the starting Windmill roof with `screenAt(b.x,1,b.z)` and tapped the worker slot, without scrolling or opening Work. One baker, four idle workers and the same open Windmill were confirmed. The visible slot measured 140 by 44 at 320 by 568, 180 by 44 at 360 by 760, 232 by 44 at 412 by 915 and 280 by 44 at 640 by 360, all in CSS pixels.
- Integration checks passed with `node tests/<name>.cjs` for jobs16, workforce161, provisions17, industry174, guild219, opening17, life179, rank30, city27, kingdom91, city209, crown209 and menus25. The last covered 83 station screens in each of two layouts.
- The screenshots use phone-sized browser views and some prepared late-game states. The controls are tested. Unprompted comprehension still needs new players. Ask them to staff a Windmill, explain the two different payouts, shorten construction and release a Council guard without hints. Record wrong turns and time taken.
