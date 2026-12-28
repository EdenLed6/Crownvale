# Crownvale 25.0 | Follow a destination

## What players see

- Open [Map quests](evidence/25.0/field25-book.png). The primary row is named. Choosing an accepted secondary objective gives it a [map emblem and trail](evidence/25.0/field25-secondary.png) where a road exists. This previews a route. Only Track changes the primary goal. [Route logic](../web/field239.js#L11-L26), [row and icon logic](../web/map175.js#L141-L157).
- At a shared location, the selected activity gets a gold outline. [Briarwood](evidence/25.0/field25-split.png) can show the chosen Pale King hunt while keeping the tracked order on the dungeon. An available order highlights Take & track. [The Lantern Road](evidence/25.0/field25-lantern.png) shows the local entrance. [Selection and eligibility](../web/field250.js#L63-L113).
- The [journal](evidence/25.0/field25-journal.png) groups optional Wild lands objectives after the first clear of each founding region. It reveals no solutions or paths to hidden nodes. Completed skills appear in Side quests. [Journal](../web/journal161.js#L43-L50), [skill entries](../web/field250.js#L50-L62).

## Three return challenges

| Region | Optional play | Evidence |
| --- | --- | --- |
| Gloamwood | Finish without harvesting timber on this visit. A tree exhausted on a previous trip does not count against the player. | [Timber check](../web/field250.js#L22-L35) |
| Windward Reach | Lead the rescued fisher close to a lit beacon, then reach the landing. | [Escort](../web/wild.js#L328-L337), [320 px](evidence/25.0/field25-coast320.png), [390 px](evidence/25.0/field25-coast390.png), [landscape](evidence/25.0/field25-coast740.png) |
| Saffron Wastes | Read all four pillars before collecting a shard, then finish the sky puzzle. | [Pillar order](../web/wild.js#L415-L419) |

Each award grants 1.5 m more [sight](../web/wild.js#L209-L220) permanently for Explore in that region. The bonus does not stack or apply on hunts. The challenge starts automatically on repeat Explore and never blocks the base mission or auto play. Check the field map for progress. [Award and save validation](../web/field250.js#L11-L49), [map and completion](../web/horizon.js#L168-L184).

## Review

1. `node tests/field250.cjs` initially failed because the selected secondary quest had no emblem. Added shared-location and eligibility checks, then inspected actual Chromium mobile layouts.
2. A lower-risk detour retained an invalid highlight. The new regression failed with one highlighted action instead of zero. The selection now checks the departure conditions for that task. Reviewed the collapsed journal and removed decorative stripes from the map ledger.
3. [Final regression](../tests/field250.cjs) passed. It includes six successful base missions, three with mastery and three without, serialized reloads, invalid saves, depleted stock, and hunt exclusions. Mission fixtures reposition the player, then use the real interaction and completion functions. Touch and viewport tests use prepared saves. Adjacent Node tests passed for atlas161, atlas175, atlas179, field239, field229, trail161, wild, wild26, vale189, vale190, journal161 and continuity1810.

Map selection lasts for the atlas session. Local activities have their own progress and do not replace the campaign tracker. No human comprehension or long-term enjoyment study was performed.
