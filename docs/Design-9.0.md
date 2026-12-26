# Crownvale 9.0 | The frontier inheritance

## What changed after critique

1. **Orientation.** The [8.0 audit](../qa/UX-9.0.html) found too many competing labels and a misleading action at the siege post. Give the field action to the mission when the player is at the post. Keep combat priority near threats, then reserve Dash for escape. Keep the five town buttons stable. Preserve direct Craft and Research access because finding those actions was a repeated problem. This costs town screen space. Portrait and Hero still lead to the same equipment page.
2. **Variety.** A new name on a repeated room has little value. Instead, let two leads unlock a decision, let the chosen account change a second region, and offer independent courier work. A player looking for additional evidence can keep investigating. The map identifies the relevant frontier and the book preserves the discovery. The 20 investigations have three possible outcomes apiece. A single playthrough chooses 20. [Case logic](../web/campaign9.js#L89).
3. **Agency.** An automatic route can remove busywork but should leave important decisions to the player. The player picks jobs, verdicts, cargo, weapon style and heirs. Four trial responses give boss fights a rhythm beyond repeated attacks. [Field](../qa/field9.md). A victory with a kill trains the equipped weapon. A different region than its previous win and risk 4 or 5 each add one mark. Thresholds are 3, 10, 24, 48 and 84. [Weapon logic](../web/shell9.js#L11).
4. **Legibility.** Make a material tap reveal its source and use. Keep cost, missing station and item together. Show the next upgrade gate on Buildings. In Districts show the actual workshop radius and homes. In Professions show marks left. Keep a discard recovery action visible for the current editor exit. [Kingdom](../qa/kingdom9.md). Trade partners are illustrated destinations. The player still builds a single capital.
5. **Phone review.** Restricting QA to two abilities missed a collision with Jobs. Four abilities now occupy a compact grid on narrow portrait screens. A control placement preview mirrors left-handed mode. The stock panel leads with the selected resource. [Gallery](../qa/Inside-9.0.html).

## Long campaign test

The target is 320 active hours offline, averaging 52.6 minutes per day over a year. Progress has no calendar requirement. For the study, allow a short session, skipping a week or a long weekend. Do not assign the player a mandatory routine. Measure voluntary returns and changes of strategy.

Use [the diary](../qa/Playtest-9.0.csv) and the existing optional in-game diary. Separate combat time, travel, menu time, idle time and Auto Run. Include players focused on construction, exploration, combat and completion. Check unaided discovery of a sawmill, switching a kit, learning a prerequisite, finding a clue, earning a trade star, surviving the fuse and restoring a save. Repeat on small phones and left-handed controls.

| Active hours | Question | Reason to revise |
| --- | --- | --- |
| 0 to 2 | Can players locate a material and explain a failed objective? | More than one in five needs guidance |
| 2 to 20 | Can a player choose a different type of activity after two similar trips? | Progress repeatedly requires the same route |
| 20 to 80 | Do players remember a ruling and seek its partner region? | Players cannot identify the change |
| 80 to 160 | Does district layout prompt a deliberate change of trade or heir? | A single route feels compulsory or permanently blocked |
| 160 to 240 | Do new styles change boss decisions? | Players leave automation on because manual actions feel redundant |
| 240 to 320 | What goal did the player set without a prompt? | Players only cite a counter or unfinished checklist |

These are proposed review criteria. The three synthetic histories are useful for spotting structural risks. A single orchard supported just one new dispatch. Five supplied trades allowed 362 dispatches and 60 heir choices per simulated history. All strategies reached weapon rank five on victory 35 under favorable risk and region choices. Those results warrant testing whether the next trade requirement is obvious, heirs recur too often or a favored weapon peaks too early. [Measured runs](../qa/combined90.log). The simulations used rich starting inventories, artificial wins and controlled evidence. Converting them into hours would give a misleading estimate.

## Open scope

Prioritize new playable consequences for repeat visits, custom landmarks and witness encounters, more distinct late fights and testing on slower phones before extending progression costs. Keep the 20 existing frontiers, eight courier requirements, four contract types and recurring trade orders visible in repetition reports. The three trade partners have no separate walkable street maps. The current controls preview is illustrative. Kit and relic controls remain visible early. Physical haptics, music balance, screen-reader use and human engagement still need observation.
