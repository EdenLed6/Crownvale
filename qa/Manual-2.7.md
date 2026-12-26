# Crownvale 2.7 review notebook

Scope is the authored game, including the Android wrapper and web client. The [inventory](Audit-2.7.md) separately records parsed lines and execution. Neither a checksum nor a hit is counted here as reading a source file. The [retest ledger](Retest-2.7.md) links each of the original 670 statement sites to its current location.

## Source reading

- AndroidManifest.xml, RealmActivity.java, crown.xml and theme.xml. Checked launcher, origin boundary, local asset loading, lifecycle, checkpoint handoff, Back and visual resources.
- index.html, game.webmanifest and sw.js. Followed asset references, script order, offline cache and replacement behavior.
- game.js and archive.js. Followed initial state through load, failed storage reads, migration, write failure and backup rotation. Traced touch ownership, resize, visibility, travel, editing, dialog dismissal and command routing. Prevented a second Build entry during a run.
- guide.js, hall.js and domain-ui.js. Followed menu owners, upgrade costs, ranks, current effects, material hints and locked actions.
- rules.js, realm.js, progress.js and legends.js. Checked production, costs, district bonuses, road connectivity, rewards and requirements including late progression.
- dungeon.js, puzzles.js and vaults.js. Checked generation, puzzle goal comparisons, input state, completion and old saves. A legal shuffle could start solved. Both fresh and previously saved initial boards have regression cases.
- travel.js and hunt.js. Checked departure, legacy encounters, arrival, health, cooldowns and impact ordering. A protected hit must keep its protection through the impact decision.
- audio.js. Checked activation, mute, restoration, local sources and fallback. This is code inspection, independent of listening on a phone.

- bestiary.js and hero.js. Reviewed regional rosters, body rigs, stance and rotation tables, lane and ring warnings, damage boundaries, delayed projectiles, talent requirements, resource deduction, three-kit protection and shop routing. Added direct movement and impact checks for adaptations, phases and ranged kills.
- wild.js and expanse.js. Followed initial routes, repeat hunts, fog, escorted companions, hazards, chain validation, path following, ordered interactions, field rewards and terrain chunks. Tested the tide, malformed stages, single damage interval and ordinary destination taps.
- horizon.js and atlas.js. Traced veil projection, discovery dots, scouting, map pin layout, roads, scene replacement, travel animation and compass hints.
- civic.js and town.js. Reviewed session state, undo/redo, line drawing, occupancy and bridges, gate rotation, district purchase, preview caching, disposal, worker routes and construction lifetime.
- world.js. Followed model caches, retained geometry, moving parts, actors and shadows through rebuild, camera changes, low-detail restoration and surface reuse. Tested restoring quality after stable frames.
- marches.js. Checked seeded layouts, per-turn food and troop deductions, camps, route switches and single-claim charter handling.
- sagas.js. Read chapter and companion text alongside the corresponding gates, votes, floors, routes, encounter requirements, completion and reward logic. Traced steelEarned initialization in rules.js:73 and tested incomplete encounter records.
- buildings.js. Inspected geometry and materials for levels 1 to 3, 4 to 5 and 6 to 12, school pennants, model changes and moving parts.
- art.js, panorama.js and landmarks.js. Followed SVG creation, icon lookup, landmarks, transforms and mesh assembly.
- chambers.js and biomes.js. Traced regional props, weather, room variation, moving particles, lifetime and cleanup.
- game.css, puzzles.css, town.css, travel.css, roaming.css, atlas.css, hall.css, hero.css, realm.css and sagas.css. Read sizing, input layers, selected and disabled states, card scrolling, small screen and landscape overrides, animation and reduced motion rules. Rechecked puzzles.js:126-134 and puzzles.css:74 after the Android keypad failure. Disabled digits keep their slots, and checkmarks no longer change line height. Rechecked hall.css:95 after reproducing layout shift between the full and empty upgrade lists. The card now stays at the top within the safe area.

The first-party scope totals 12,544 lines in the [file inventory](Audit-2.7.md). Third-party minified Three.js, generated bundles, binary assets, QA scripts and packaging tools are outside this manual line review. Execution of individual JavaScript sites is documented separately. Manual emulator sessions sampled player paths. They did not traverse every combination of actions.
