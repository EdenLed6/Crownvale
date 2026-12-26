# Crownvale 9.1 | Combat and navigation

## Why Auto Run seemed invulnerable

In 9.0 Auto Run performed perfectly timed dodges under 230 ms before impact. This triggered the same invulnerability and counter as a deliberate player dodge. The [failing regression](combat91-before.log) shows full 108 HP after two fights and no lethal damage even in a staged one-HP encounter.

[Auto Run](../web/journey41.js#L62) now fights without triggering dodges. [Normal attack resolution](../web/hunt.js#L153), mitigation, real dodges and healing still apply. It stops at manual encounters, optional saga choices no longer interrupt movement, and manual control remains possible. The [Pause control](../web/battle5.js#L135) and [optional style](../web/tactics7.js#L274) keep orders off the field. [Pause](combat91-pause.png) | [Handoff](combat91-handoff.png).

## Checks

- `node tests/combat91.cjs --shots` passed. [Damage log](combat91-combat91.log). Controlled hits in dungeon, forest and frontier dealt matching manual and automatic losses of 14, 14 and 92 HP. With Assist enabled those became 10, 10 and 66. Manual dodge prevented all six. The test verified lethal damage, potion healing and the displayed HP. A real tap followed by accelerated game steps on a fresh Briarwood expedition took two hits and reached the boss at 80 HP.
- `node tests/route91.cjs` passed. [First run](route91-before.log) recorded 96 failed approaches, two blocked chases and one 8,500-step timeout. [Replanning](../web/journey41.js#L77) now refreshes mapped terrain when entering combat, advances on known ground when only part of an enemy tile is visible, and finishes the charted approach when line of sight flickers. [Path smoothing](../web/gather.js#L94) avoids backtracking to the center of a tile when already on a straight path.
- [Final matrix](combat91-route91.log) ran six weapon types across four dungeons, three wildlands and twenty frontiers. It covered 162 seeded trips, 190 transitions and 416 damage ticks. No timeout or blocked chase occurred. One no-approach stop occurred on a hazardous tile and four scouting stops found no safe trail. The test uses assisted movement, synthetic input ticks, low gear, risk levels 1 to 3, automatic scouting enabled and the low HP pause disabled. Eighty-five deaths under these conditions are a tuning warning. This is not representative player survival data.
- Adjacent passing commands were `node tests/run41.cjs`, `node tests/path42.cjs`, `node tests/battle5.cjs`, `node tests/tactics7.cjs`, `node tests/missions8.cjs`, `node tests/field9.cjs`, `node tests/frontier43.cjs` and `node tests/gather32.cjs`.

These checks are on mobile Chrome emulation. They do not establish hardware controller comfort or long-term encounter balance.

## Real-time touch run

`node qa/live-auto91.cjs` passed. After staging Briarwood in mobile Chrome, one Auto Run tap produced normal frame-driven encounters and transitions. No simulated ticks, forced wins, damage injection or healing. The displayed HP changed from 108 to [94 in the hunt](combat91-live.png), then 80 in the vault. [Live log](combat91-live.log) confirms two kills and a stopped route at the boss.
