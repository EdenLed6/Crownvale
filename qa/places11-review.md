# Frontier investigations in 11.0

A silver pennant starts each optional local case. The route stays in the current expedition. Closing the offer does nothing. Accepting starts an encounter that lasts until return or retreat. Save and resume preserves that encounter. A final choice grants 30 XP once. Returning to the same surface region offers one use of its chosen local service per visit. See [site creation](../web/story11.js#L226), [input and offers](../web/story11.js#L83), [save checks](../web/story11.js#L247) and [settlement](../web/story11.js#L282).

## Encounter ledger

The [20 authored incidents](../web/story11.js#L3) have five patterns. They share expedition terrain and run alongside the primary objective. Two possible outcomes per site do not double the playable content in one save.

| Pattern | Places | Decision and cost |
|---|---|---|
| Deduction | Alderfall, Mirewatch, Old Vey, Briar Rose | Visit the two locks in either order. Infer the cause from both leads. A wrong answer gives a clue. |
| Signal | Witchlight, Gullscar, Stillwater, Colossus | Work two bells in opposite phases of a visible eight-second cycle. Missed pulses return, with no loss. |
| Fragile load | High Rime, Deepmark, Golden Run, Broken Host | Pick a safer route or spend healing. Arriving under pickup HP requires healing or repacking. |
| Interception | Kilnheart, Rook Camp, Lion Rampart, Hollow Crown | Mark a lure before defeating a foe. A cleared expedition already counts. |
| Echo | Red Salt, Prism Deep, Quiet Halls, Skyreach | Repeat a four-part color and shape sequence. The map retains a visual reminder. |

[Service variants](../web/story11.js#L28) include healing, timed guard, settlement and supply information, and scouting of crossings, traps, local caches, goals or a lord. A choice persists for that place. Remaining risk is late-game preference for one service type. Measure what players choose with low health and on an unfamiliar route before balancing.

## Evidence and limits

- `node tests/story11.cjs` passed 300 fixtures across 20 regions, five tiers and three seeds. Each checked cell reachability, action preconditions, save shape, verdict, return service and duplicate rejection. One tier and seed per region additionally traced field movement with collision. Clock, HP and kill counts were simulated. [Fixture](../tests/story11.cjs#L17).
- `node tests/story11-ui.cjs --shots` passed 360 x 780 and 320 x 568 seeded Chromium touch checks. See [start](places11-start1.png), [field lead](places11-hint2.png), [decision](places11-verdict2.png) and [service](places11-service1.png). The fixture positions the player for actions. It checks cancellation, reading a lead, cold page reload, wrong and right deduction, both outcomes and return. The other four field props and compact map were exercised at 320. [Touch fixture](../tests/story11-ui.cjs#L22).
- `node tests/story10.cjs` passed 48 legacy shortcuts. `node tests/story10-ui.cjs` first found the new offer shadowing a nearby well clue. [Well priority](../web/story10.js#L98) fixed this, and both verdicts passed. UI review caught a duplicate premise and title with older cases, covered by the name check. A global scene identifier collision during parallel development was fixed and retested.
- There is no timed human sample for these encounters. Automated fixture counts and accelerated movement cannot be converted to observed playtime. A player can decline all twenty cases. Further human review should record unprompted discovery, whether a witness can identify the local change on return, repeat motives and voluntary exit.
