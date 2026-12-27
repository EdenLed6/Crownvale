# Witnesses and the Saga campaign

## Play

In World > Tales, choose [Witnesses](189/witness-board.png). Each of six circles tells a four-part story. The next part opens when you confirm a verdict. Up to six investigations can be active at the same time. Reopen the one you want to follow.

1. Choose [a witness](189/witness-case.png). Each offers a different district and field goal. You can change your mind until you solve the [deduction](189/witness-lead.png). A wrong answer raises required risk once. Someone you previously aided or heard will forgive a mistake.
2. Check the [route card](189/witness-field.png) and go to the surface in Frontiers. Complete the stated goal at the required risk or higher and return alive. Both optional charters and standard trips can qualify. An unrelated victory, underground trip or death gives no credit. The illustrated Journal keeps the clue separate from the solution.
3. Reopen Witnesses and choose a [verdict](189/witness-verdict.png). Review the choice before confirming. The [reward](189/witness-award.png) includes one seal for the corresponding Saga book. The fourth case in each circle includes [a hearing](189/witness-trial.png) where the exhibits must be presented in the correct order.

## Consequences

| Circle | Cases | Final exhibit sequence concerns |
|---|---|---|
| The lost line | The missing heir, A name sewn twice, The regent’s key, The hollow crown | Royal succession |
| The quiet coast | The silent village, A lantern under water, The sunken choir, The last crossing | A coastal rescue signal |
| A bitter cup | The king’s poison, The false saint, Blue fever, The garden trial | Preparing the antidote |
| Bread and bone | Winter hunger, The hollow loaf, A bridge of salt, The red oven | Grain supply |
| Ash and ink | The burning library, The vanishing parish, Black rain, A treaty of ash | The altered document |
| Below the wall | The beast beneath, A captain without boots, Snow on the drums, The gate at dawn | The ceasefire |

- [Cases, witnesses and hearings](../web/tales189.js#L4-L136) include 48 authored leads and 30 recurring people. A portrait heart counts previous involvement. Contact and verdict recipients build trust. First choices favor civilian trust and second choices favor local defenses. A previous civilian verdict discounts charting where relevant. A defense verdict lowers required patrol kills where relevant. Each circle's majority determines its legacy, with its final verdict breaking ties.
- [Evidence and awards](../web/tales189.js#L181-L263) connect the cases to surface regions. [Saga voting](../web/sagas.js#L346-L377) folds verdicts into the final vote and credits completed cases toward chapter progression. A past campaign ending stays recorded. The six district conclusions remain visible separately.
- [Province objectives](../web/sagas.js#L214-L244) give the 12 books distinct sequences while preserving named finales. A case verdict sets the approach to a future story mission in its book. Scouts favor mapping, refuge and escort. Guards favor pursuit, breach, keys and recovery. It does not change a mission in progress. The advertised final objective stays fixed.
- [Recommendations](../web/sagas.js#L1068-L1102) weigh recent activities and objectives using up to 16 local entries per save. [Encounter selection](../web/sagas.js#L1125-L1151) avoids recently seen events when a compatible alternative exists. These are preferences. Players can still choose a repeated mission or skip the suggested one.

## Verification

- Before implementation, `node tests/tales189.cjs` failed on a missing Witnesses entry. The next tests caught repeated story patterns and a verdict granted before a final hearing. A runtime review fixed an off-by-one lookup when choosing a witness.
- The focused test passed 96 lead/verdict combinations across 24 cases, 30 people, 48 clues, 20 regions, all six hearings and 12 Saga sequences. It checks wrong clues, wrong region, risk, depth, death, duplicate rewards, save import, ordering and interrupted play. Touch checks cover verdict cancellation, confirmation, evidence order and four viewport sizes. Field progress in the branch sweep is simulated. Screenshots depict the first case and seeded late evidence.
- A separate restore check of the orchard's second episode produced approach IDs 2, 8, 3 for civilian influence and 1, 4, 3 for guard influence. A 40-entry feed retained the latest 16 entries. An out-of-range code failed validation.
- `node tests/variety.cjs` passed 672 simulated completions and 1,054 stages, with at most two consecutive same primary goals in that run. `node tests/sagas.cjs`, `node tests/pacing21.cjs`, `node tests/jobs41.cjs`, `node tests/inquiries4.cjs`, `node tests/world15-sagas.cjs`, `node tests/stories5.cjs` and `node tests/year.cjs` also passed.
- The witnesses use illustrated dossiers and shared field environments. They do not roam as 30 independent 3D actors. There are six field task patterns and four-exhibit ordering puzzles at the hearings. Scripted victories and puzzle solvers cannot measure human enjoyment or prove 200 unique hours.

## Live controls follow-up

- From the project root, run `node tools/walk189.cjs` with Playwright and Chrome. Use `--pin` to start via Map quests and the Witness marker. Use `--shots` to write the six captures. The tool starts a fresh 360 x 780 mobile Chrome context, taps through town, World, Tales, Witnesses and The missing heir, questions Hessa, solves her clue, travels on foot and steers a held finger through the live game. The pathfinder reads terrain and fog. It never alters player state, moves the avatar directly or supplies evidence. The terrain seed is random.
- A first harness assumed a fixed number of frames and stopped short of 25%. The final controller waits for measured displacement or map progress between joystick inputs. It checks the field map before and after walking, returns alive, confirms the receipt, reloads, gives the verdict, reloads and checks persistence.
- Seed 247158378 reached 25% from 4% with 104/108 HP. Seed 816386321 reached 25% from 5% with 108/108 HP. The second run supplied [Hessa's lead](189/walk-lead.png), [initial map](189/walk-map-start.png), [touch route](189/walk-route.png), [evidence](189/walk-map-found.png), [return receipt](189/walk-home.png) and [verdict](189/walk-verdict.png). The marker route also passed on seed 3223287595 with 104/108 HP.
- UX observation. An early walk required opening the minimap for Witness progress. The revised HUD shows the focused lead or return cue unless a storm, combat or charter takes priority. The minimap retains all active local leads. The town receipt also distinguishes unfinished local objectives from recovered evidence. This is scripted browser touch QA for one lead and one verdict. It does not establish physical-device responsiveness or human discoverability.
