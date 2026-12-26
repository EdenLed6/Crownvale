# Crownvale 11 | Combat and automation

Chrome mobile emulation, seeded encounters and real canvas controls. These are focused development checks. Use the release report for the packaged suite and Android evidence.

## Decisions under pressure

| Rival | Existing action | Alternative in 11.0 | Evidence |
|---|---|---|---|
| Veil brewer | Distill to heal | Graze the outer rim of the first cloud to refresh Distill while it cools down. All active clouds must miss. | [Entry](combat11-alchemist-entry.png), [warning](combat11-alchemist-tell.png) |
| Stoneheart | Fracture the shell | Stand close while the cave-in locks, then leave the circle so the boss cracks its shell. | [Entry](combat11-quarry-entry.png), [warning](combat11-quarry-tell.png) |
| Cinder mage | Reflect the attack | Move inside the hollow center of the fire ring to charge your next strike. Avoid the solid follow-up. | [Entry](combat11-fire-entry.png), [warning](combat11-fire-tell.png) |
| Orrek | Disarm before the cleave | Dodge the first blow, then counter during the backswing to stop the combo. | [Entry](combat11-captain-entry.png), [warning](combat11-captain-tell.png) |

The positional bonuses resolve against the stored warning footprint in [boss41.js](../web/boss41.js#L110). A miss outside the marked opportunity does not award the same bonus. Orrek's [follow-up interruption](../web/boss41.js#L136) consumes the visible backswing. [Animated demonstrations](../web/battle10.js#L82) retain direction and text with motion disabled. [First handoff](../web/journey41.js#L58) previews the one-time prize. [Loss tips](../web/battle10.js#L121) identify the relevant move.

## Reproductions

- A moving target could turn a corner during the flight of a bow or staff attack. Before the fix both landed through stone for 20 and 27 and the staff also applied slow. The [impact check](../web/hunt.js#L157) now rejects those hits. Unobstructed control shots still land.
- A low-health pause or boss handoff with 0.03 seconds to impact gave no practical opportunity to evade on resume. [Dodge now](../web/journey41.js#L49) appears only with a legal response. It costs a real dodge and requires a tap. Both one-HP fixtures remain at risk until a manual decision.
- A second attack could begin without an intervening idle frame. The audio engine skipped the second cue. [Cue ownership](../web/audio.js#L198) follows each individual warning. Consecutive frames on the same swing produce no additional sound. The muted control also remains silent.
- A blocked route named a chest hidden by a recessed wall instead of a visible camp. [Landmark selection](../web/battle10.js#L35) rejects blocked or distant markers.
- In a muted 360 x 780 test at normal speed, I used the touch coordinates for [Dodge now](combat11-risk.png), Strike on the backswing and Pause. HP stayed at 108, Orrek's second wind reached zero and 1.84 seconds of recovery remained when paused. The new message originally [collided with damage text](combat11-riposte.png). The [corrected message](combat11-riposte-fixed.png) uses the ordinary notification area. The encounter was seeded at the first wind-up. The strike used a follow-up state check, so this is an input verification, not a human reaction-time measurement.

## Focused commands and results

| Command | Result |
|---|---|
| `node tests/combat11.cjs` | Passed obstruction and clear controls, four opportunities and misses, save checks, two one-HP handoffs and blocked landmark. |
| `node tests/combat11-ui.cjs --shots` | Passed two-swing sound, touch response on four rivals and repeated canceled, slipped and committed secondary touches. 30 groups per hand at 320 x 568, 360 x 780, 390 x 844 and 568 x 320. |
| `node tests/route91.cjs` | 162 runs, six weapon families by 27 places. 192,860 ticks, 190 room changes, 416 hits, 85 deaths, 22 handoffs, 50 scouted stops, four no-safe-trail stops, one no-safe-approach stop. No route faults. |
| `node tests/combat91.cjs` | Matched damage for Auto and manual on identical hits. Dungeon and hunt took 14, or 10 assisted. Frontier took 92, or 66 assisted. Deliberate dodge took zero. Fresh Briarwood Auto fell from 108 to 80 over two hits and stopped at the lair. |
| `node tests/battle10-wall.cjs` | No damage through wall in either direction. Held strike went around in four steps, Auto in five. |
| `node tests/boss41.cjs`, `node tests/battle10.cjs`, `node tests/run41.cjs`, `node tests/engage91.cjs`, `node tests/safety91.cjs`, `node tests/sound42.cjs` | All passed. |

The Auto audit disabled health protection and used basic gear. Its death count is a stress result, not a predicted player loss rate. It does not establish what is fun. Physical phones, speakers, haptic clarity, prolonged play and unaided player understanding remain unmeasured.
