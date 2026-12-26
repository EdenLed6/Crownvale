# Crownvale 7 | The Stolen River review

## How to play

After two royal chapters, open Quests > The Stolen River. Kit, Ona and Tern pursue three leads in any order. Leave the journal normally to preserve an unfinished board. Set aside deliberately clears its moves and lets you pursue another lead. The journal does not open another menu.

- [Opening](mysteries7-open.png). The campaign spans 24 authored cases in eight acts. Each later case follows the previous decision of a different witness. The initial branches use completed legacy investigations at the moment the player begins. The previous act changes a lead, a board orientation or arrangement, and its associated Frontier region. Returning to a case never requires the player to wait for a date. [Cases and branch mapping](../web/mysteries7.js#L10), [act gates](../web/mysteries7.js#L137).
- Twelve logic families cover [pipe work](mysteries7-board0.png), [patrols](mysteries7-board1.png), [reflections](mysteries7-board2.png), contradictory testimony, chain jumps, [stamp reconstruction](mysteries7-board5.png), distance clues, cart pushing, step coverage, currents, [sliding fragments](mysteries7-board14.png) and reagent heat. Cases reuse mechanics with changed layouts. [Trial rules](../web/mysteries7.js#L189).
- [Rival claims](mysteries7-dispute.png). Each act gives two companions incompatible goals. The player may postpone their ruling. The cases and hearings change standing, pledged household loyalty and court influence. Sufficient roadwork and standing provide Saga support. They do not replace an ending already earned. [Standing and court weights](../web/mysteries7.js#L58), [eight disputes](../web/mysteries7.js#L358), [Saga integration](../web/companions6.js#L109).
- Each verdict dispatches someone to establish the chosen local project. Any successful outing advances one available trip per investigator. A struggling companion may rely on the next companion to carry out the job, changing the city supply received. The supply goes to workshop stores if available, or the relevant raw material. The political mandate can also relieve unrest or supply a partner. The result is recorded in the Roads ledger. These are reported local outcomes and resource effects, not newly placeable 3D structures. [Travel results](../web/mysteries7.js#L103).
- [Frontiers](mysteries7-preview.png) shows where companions can be met. A surface victory there awards the optional reunion even after a companion has finished the route alone. This avoids a missed-reward deadline. [Map](../web/atlas.js#L106), [return](../web/companions6.js#L93).

## QA and critique

In PowerShell run `. ./tools/node.ps1`, `$exe=Find-CrownvaleNode`, `$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'`, then `& $exe tests/mysteries7.cjs --shots`. The script also honors CROWNVALE_QA_INDEX for verification of unpacked assets.

1. A legal-move search found eight unreachable variants across the patrol and tile coverage games. Four mirror variants opened already solved. Changed patrol and wall placements and initial mirror angles. The search now finds legal paths of at least two inputs for all 48 scenarios. No solver or answer path is included in the game.
2. Replaying the same return against the same active trip advanced another batch of unaccompanied projects. Added a one-shot settlement check and a regression asserting an unchanged state on a second call. Separated a helper’s resource from the original traveler's resource. Inspected small-screen scene, board, dispute and map screenshots. Added actual dispute input and reload and checked a real atlas preview.
3. Latest run passed all 48 variants, eight synthetic campaign histories, 192 verdicts and 64 hearings totaling five observed ending texts. All 248 corrupt-save examples were refused. The journal was operated with Chrome touch emulation at 320x568, 360x780, 390x844, 320x480 and 740x360. Each case was interrupted mid-board, resumed through a reload and settled by touch. The test also checked journey credit and denial on death. The campaign fixtures grant story progression and frontier victories. They are not manual plays of these expeditions.
4. Related checks ran via `foreach ($n in 'guide31','companions6','stories5','fieldbook5','atlas6','sagas','campaign5'){ & $exe ('tests/'+$n+'.cjs') }`. All seven passed during integration.

## Remaining questions

The companions can travel while the player pursues unrelated objectives. That reduces detours, but a player who rarely reads receipts could miss why a different character took a job. Ask a tester to identify a cross-family consequence without a guide. Check whether players seek out reunions after the automatic project completes or whether the optional bonus feels obligatory. Distinct histories can converge. These checks establish accessibility of the puzzle solutions and branch effects, not 320 hours of human enjoyment or physical phone quality.

