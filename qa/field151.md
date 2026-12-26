# Expedition UX checks for 15.1

Scope follows [the audit](UX-Audit-14/Crownvale-14-UX-Audit.md#L660) and [the 15.0 review](Review-15.0.md#L177). The test runner opens web/index.html in Chrome with touch emulation. APK checks are separate.

## Findings

| Finding | Result | Evidence |
| --- | --- | --- |
| F-02 | Touch selects the closest visible pin center within at least 48 x 48 CSS pixels. Press locks that target. Drag, pinch, interruption, a changed room or a removed node prevent stale interaction. An approaching doorway gains a rim without identifying the room. Reduced motion keeps the rim still. | [Hit selection](../web/field151.js#L3), [pointer dispatch](../web/game.js#L746), [door state](../web/game.js#L206), [motion preference](../web/field151.css#L1), [collision and interruption fixture](../tests/field151.cjs#L36) |
| F-03 | Objective opens a read-only chart focused on a known target, next doorway, or player when there is no known target. The minimap retains its own pan and zoom. A cave goal highlights an alternate shaft while the rope remains on the cave map. HP still opens vitals. Map shapes distinguish foes, finds, loot and unknown places. | [Task control](../web/game.js#L125), [objective types](../web/field151.js#L20), [chart state](../web/charts.js#L338), [legend](../web/charts.js#L334), [position and Resume checks](../tests/field151.cjs#L15), [cave check](../tests/field151.cjs#L85) |
| F-07 | Side job copy states the deadline and keeps the main goal. Accepting a job leaves a dedicated button showing the job icon, current cue and three steps. The visible active post carries the same icon. Pause keeps its pause symbol. Completing three posts still needs a Frontier victory before payout. | [Offer and active panel](../web/field9.js#L7), [deadline](../web/missions8.js#L192), [cue](../web/missions8.js#L229), [post and step strip](../web/field151.js#L61), [three post check](../tests/field151.cjs#L69) |

## Review rounds

1. The new test failed on 15.0 with "objective needs a focused chart". After separating the screens, the forced overlap fixture exposed a test geometry issue. Zoom refreshed the inline pin positions, so the fixture now fixes both centers through its own stylesheet.
2. Screenshot review found a tree under the exit ring, repeated task text, a post icon over the hero and a job cue on Pause. The exit has a direction arrow, the post marker shifts beside the hero on approach and the cue appears with the optional steps. The cave objective has its own read-only view.
3. Additional checks failed for the in-game reduced-motion option and focus after window blur. Both passed after gating the animation and clearing focus on blur and resize.

Reviewed images at 360 x 780: [room objective](field151-task.png), [rescue post](field151-post.png), [unexplored frontier](field151-frontier.png), [cargo objective](field151-cave.png). Centering and Resume visibility were checked at 320 x 568, 360 x 780, 430 x 932 and 640 x 360.

## Commands from the repository root

| Command | Result |
| --- | --- |
| node tests/field151.cjs --shots | PASS, generated the four images above |
| node tests/field151.cjs | PASS, final interruption, motion, layout, map, jobs and cave checks |
| node tests/targets23.cjs | PASS, 192 room and screen combinations, 12 saga maps |
| node tests/charts32.cjs | PASS, pan, pinch, fog, discovery, minimap and four layouts |
| node tests/field9.cjs | PASS, 600 posts and 320 pacts |
| node tests/missions8.cjs | PASS, 400 cases |
| node tests/expeditions6.cjs | PASS, 360 cave runs and three touch layouts |
| node tests/run41.cjs | PASS, Auto Run in 32 layouts, stopping and manual bosses |
| node tests/experience15.cjs | PASS, health, hunt, zoom and management regressions |

Limits: the overlap fixture deliberately fixes two markers 32 pixels apart. Post tests move the player to each site and use real touch input for the actions. The screenshots and browser inputs cannot establish how a new player interprets the symbols, or how physical phones handle interrupted gestures. The cave marker selects the nearest other shaft by straight-line distance, without disclosing an unexplored path.
