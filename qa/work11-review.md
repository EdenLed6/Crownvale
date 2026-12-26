# 11.0 workbench, town and field checks

## Field decisions

The six schools now have a pair of field uses each. A trip permits one route choice. The usual gates remain usable without a discovery. See [route definitions](../web/routes10.js#L3), [eligibility and effects](../web/routes10.js#L37) and [return conditions](../web/routes10.js#L77).

| Dungeon | Inspect | Decision | Consequence |
|---|---|---|---|
| Briarwood | Entrance | Axes or Waystones | Vault or safe camp |
| Briarwood | Stores | Bee yards or Rotations | Heal now or skip camp blessing for 6 food on clear |
| Amber Pass | Entrance | Stalls or Ledgers | Open a stores chest for 3 gold or risk a guarded vault for 7 on clear |
| Amber Pass | Stores | Wards or Sigils | Silence the spikes by the key or trace the first seal at camp |
| Frostmere | Stores | Earthworks or Arches | Take a low path to the key or bridge spikes and face the guard |
| Cinder Gate | Entrance | Footwork or Drill | Slip into the trapped key room or raid the vault and weaken Orrek |

A bonus requires a living clear and the local condition. Taking a shortcut consumes the trip choice. Camps and chests are existing world objects. The four new pairs do not add 128 authored encounters. That figure counts different saves, map rotations and unlock combinations. No timed human observations were performed.

## Regressions and evidence

- Two wards sharing one imported tool could both appear supplied. The [warning](../web/wards7.js#L94) now uses the same allocation order as settlement. [Failing fixture](../tests/work11.cjs#L9) changed from a false warning flag to true for the second ward and verified actual output.
- A stale batch for five picks still charged after the Smithy was removed in a fixture. [Payment](../web/economy10.js#L53) now resolves the recipe against live inventory and station ownership. The [regression](../tests/work11.cjs#L19) verifies every field remains unchanged.
- Selecting a favorite in the new filtered catalog initially cleared the active star but kept a filtered list. The [corrected filter](../web/hall.js#L316) preserves selection and exact tiers. [Touch fixture](../tests/work11-ui.cjs#L17) reopens a pinned ingredient project after selecting a favorite.
- [Placement](../web/economy10.js#L203) accounts for removed street tiles, linked gold and granary output. [Economy checks](../tests/work11.cjs#L71) compare the granary at 7 and 6.99 units with the actual saga award. The same fixture checks a broken road, blocked gate orientation, capped cargo growth and an inactive heir. [Street editing](../web/town.js#L406) reports link changes on the map.
- Playwright mobile Chrome used a seeded discovery save for [research](work11-research.png), [Amber Pass](work11-traders.png) and [Cinder Gate](work11-siege.png). I inspected the screenshots and checked small [portrait](work11-favorite-320.png) and [landscape](work11-ore-568.png) layouts. Compact landscape requires scrolling recipe details. A direct browser probe verified the scrolled Pin control had a 77.7 by 48 CSS pixel target that received the center tap. The probe also confirmed 120 research purchases each charged once and rejected immediate duplicates.
- No physical thumb measurements, uncoached discovery timing, human difficulty ratings or evidence for 320 hours were obtained.

## Commands

Run from the project root with Playwright available to Node and Chrome installed. All returned 0.

```powershell
node tests/work11.cjs
node tests/work11-ui.cjs --shots
node tests/branches10.cjs
node tests/economy10.cjs
node tests/craft31.cjs
node tests/wards7.cjs
node tests/kingdom91.cjs
node tests/research31-ui.cjs
node tests/shell9.cjs
node tests/city25.cjs
```

