# 20.3 and 20.4 | Side paths

## Play

Open World > Frontiers > Alderfall. In the destination sheet, tap **Foxglove Ford**. Choose a mint ring next to your crowned pawn. Read the red sentries clockwise. A step or wait costs one turn. Touch the numbered tracks in order and finish at the keep. Detour to the chest for starsteel if time allows. Closing a route saves its moves. Reopen its province to resume.

First escapes award 45 to 105 XP. Each chest brought out grants one to five starsteel once. Losing only costs the attempt. The regular expedition, its quests and the local side path keep separate progress.

## Scope

- [Twenty authored routes](../web/voyages209.js#L3-L24) use six illustrated environments and a shared turn-based movement system. These are short, overhead tactical maps beside the existing 3D frontiers.
- [Rules](../web/voyages209.js#L25-L80) cover stealth, tracking in order, investigation in any order, warming by fires, collecting a key and rescuing a captive, escorting a follower, stealing a seal under increased alarm, draining channels and escaping across collapsing paths. The rooms and paths occupy a single chart. There are no new free-roaming interior meshes. Investigation here is collecting evidence rather than interviewing suspects.
- [Save and reward logic](../web/voyages209.js#L81-L107) replays bounded action strings. The [atlas](../web/atlas.js#L108) returns to the province on Back. [The chart](../web/voyages209.js#L189-L242) supports restart confirmation and a visible turn budget.

## Verification

- First regression failed on the missing implementation. The solver exposed unreachable treasures, overly tight turn counts and disconnected approaches. After the map revisions all 20 treasure routes were reachable in 16 to 29 moves. The same test covers invalid saves, suspended turns, losses and duplicate payouts.
- The first manual layout review found a clipped wait button at 320 by 480. The first complete mobile touch run exposed a stale destination identifier trying to restore a removed scroll panel. The corrected run verifies every enabled button is reachable in four sample layouts, resets a path, completes Foxglove Ford using taps across reload and verifies both on-screen and Back returns.
- Passed `node tests/voyages209.cjs`, `node tests/atlas175.cjs`, `node tests/chronicle190.cjs` and `node tests/roads179.cjs` in Chrome. Use SHOTS209 for optional screenshot capture. Touch emulation and scripted solves cannot establish real phone difficulty, discoverability or unique hours.
