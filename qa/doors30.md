# 3.0 | Discoverable passages and room supplies

## Player-facing behavior

- The room art now defines the passage. [Open thresholds](../web/chambers.js#L365) have real openings, with no false arch on a solid north wall. [Finger targets](../web/guide.js#L110) remain accessible by name. No label, arrow, border or question tile is painted on top. The [ground tap fallback](../web/dungeon.js#L75) catches an arch tap outside the small target. Undiscovered treasury entrances are physically sealed and untappable until the trail is read.
- [Royal maps](../web/guide.js#L75) show visited rooms. [Saga maps](../web/sagas.js#L879) keep the benefit of earning a chart. Uncharted, unvisited tiles and their links are absent. A known neighboring room may be revisited via the map.
- [Supply source selection and meshes](../web/chambers.js#L110) retain stock identifiers and resource types. Interior gathering now draws timber, crates, split logs, stone blocks, mineral veins, tablets, bread and sacks. Forest terrain can still contain a tree or berries. Harbor supplies include salted fish. [Rendering](../web/world.js#L554), touch labels and action verbs share the same source.
- [Regional caches](../web/dungeon.js#L49) rotate four reserve types using the zone seed. The former calculation canceled the zone component, giving each zone the same reserve on the same visit. Existing chest rolls and old stock remain intact.
- [Chests](../web/legends.js#L40) in armories grant a short sword (+3 attack) and archives grant a field manual (2 less enemy strike damage, minimum 1). Both are [expedition-only benefits](../web/hunt.js#L19) and cannot stack. The [map](../web/guide.js#L92) and receipt display the active benefit.

## Verification

Use the module path from verify.ps1 lines 3-6. The browser checks ran in desktop Chrome with mobile touch emulation. Android package verification is a separate release check.

- `node tests/doors30.cjs --before` reproduced [three visible controls, three undiscovered map cells and an indoor tree](doors30-red.log). [Original screen](doors30-before-entry.png). [Intermediate test](doors30-items-red.log) reproduced the missing equipment benefit.
- `node tests/doors30.cjs` passed [real taps, joystick crossing, save restoration, treasure visibility before and after a clue, 28 rooms, 48 stock interactions, 11 indoor source types, forest resources, four reserve types, equipment receipts and combat deltas](doors30-doors30.log). [Entrance](doors30-entry.png) and [stores](doors30-cache.png).
- `node tests/pins25.cjs` passed [1,792 views and 6,798 active buttons](doors30-pins25.log). The former offscreen marker contract slid controls away from their corresponding doorway. The revised check requires a control for each exit, tests its point against the projected physical threshold, verifies minimum dimensions and rejects invisible taps over unrelated floor. [Initial misalignment](doors30-pins25-anchors.log) and [stale HUD measurements](doors30-pins25-obscured.log) informed the positioning correction.
- `node tests/arrival25.cjs` passed [960 entrances](doors30-arrival25.log). `node tests/targets23.cjs` passed [192 room and viewport combinations](doors30-targets23.log).
- `node tests/combat26.cjs` passed [73 checks](doors30-combat26.log). `node tests/dungeon.cjs` passed [32 dungeon routes, locks and malformed saves](doors30-dungeon.log). `node tests/rules.cjs` passed [economy and legacy saves](doors30-rules.log).
- `node tests/sagas.cjs` passed [10,000 graph checks and 672 simulated first clears](doors30-sagas.log). `node tests/sagas-ui.cjs` passed [touch, fog and navigation](doors30-sagas-ui.log), tapping actual passages when undiscovered.
- `node tests/world23.cjs`, `node tests/flows.cjs` and `node tests/town26.cjs` passed [travel](doors30-world23.log), [field controls and migration](doors30-flows.log) and [camp and city checks](doors30-town26.log).
