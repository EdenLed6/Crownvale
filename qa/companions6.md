# Crownvale 6 | Household review

## Play path

Finish an investigation in World > Tales and the first follow-up in Quests > Personal stories. Open Household · Oaths in the same journal. Inspect illustrated clues. Pair two that support the same account. A different pair can produce a different oath. Review the consequences before swearing. [Kit's evidence](companions6-clues.png). The journal appears only after a first episode. See [stories5.js:193](../web/stories5.js#L193), [companions6.js:221](../web/companions6.js#L221).

| Step | What can change |
|---|---|
| Oath | Kit's fire, Ona's ferry and Tern's rookery each have two explanations worth acting on. Each gives a different field objective and city alternative. [Cases](../web/companions6.js#L3) |
| Service | Meet the field condition and come home alive or fund a matching neighborhood service. Existing civic improvements count. If trust falls below three, repeat the relevant field service to rebuild it. [Field and city rules](../web/companions6.js#L79) |
| Office | Three episodes plus proof of service let a family representative govern. Choose a new governor in the same panel. The active governor adds a Saga benefit, with reduced effectiveness at one trust and no benefit at zero. [Governor](../web/companions6.js#L63), [benefits](../web/sagas.js#L519), [Party](../web/sagas.js#L875) |
| Politics | Peace and war mandates react to actions in their own realm. Loyalty can fall when a player contradicts a mandate. [Living court](../web/living6.js#L52), [loyalty](../web/companions6.js#L74) |
| Hearing | Five episodes plus service unlock one hearing. [Kit](companions6-board01.png) must contain a fire. [Ona](companions6-board12.png) must evacuate passengers. [Tern](companions6-board21.png) must signal outposts. A policy change can antagonize one other pledged household. The prospective response is shown before the choice. [Rules](../web/companions6.js#L168) |
| Succession | One irreversible heir requires a completed family arc, the hearing, active governorship and three trust. Hearings and inheritance influence upcoming court votes. An existing final outcome stands. [Inheritance](companions6-inherit21.png), [vote](../web/sagas.js#L322), [epilogue](../web/sagas.js#L787) |

## Verification

In PowerShell load Node with `. ./tools/node.ps1`, `$exe=Find-CrownvaleNode`, `$env:NODE_PATH=Join-Path (Split-Path (Split-Path $exe)) 'node_modules'`. Results in Chrome with touch emulation.

- `& $exe tests/companions6.cjs --shots` passed. Tested 24 combinations of family, oath, hearing verdict and service path, 168 malformed saves, multiple families, betrayal, recovery, diplomacy integration and an already completed Saga. Mobile control runs use six viewports from 320x480 through 720x350. Interrupted every hearing after one move and finished by touch after reload. The test uses fixtures to set up late-game stories and conditions for field victories. It uses the real neighborhood funding action. Tests verify recognition of events rather than balance or time to earn them.
- `& $exe tests/stories5.cjs` passed 42 personal scenes and their alternatives. `& $exe tests/guide31.cjs` passed 33 journal layouts. `& $exe tests/sagas.cjs` passed 10,000 reachable layouts and campaign checks. `& $exe tests/sagas-ui.cjs` passed the existing three-viewport touch path. `& $exe tests/realms5.cjs` passed 1,200 simulated turns and four layouts.
- Initial route search found an unreachable rescue aboard Ona's boat. Changed rock placement and rechecked six policy layouts by exhaustive search and then legal touch actions. Screenshot review caught duplicated ending prose and ambiguous Unicode markers. Replaced board markers with local vector illustrations and added a regression for 16 rendered symbols and 44-pixel minimum button heights.

## Remaining questions

The alternate service route lets builders complete a pledge without repeating an expedition. A well-developed city can consequently fulfill a pledge immediately. Check whether that feels earned. The three new cases and three hearing rules are finite authored content. The two oath branches share a character and some later events. A short automated test cannot measure satisfaction over 320 hours, perceived importance of the final succession or physical-phone accessibility. Observe new players finding the household without hints and recalling a consequence of their own choice after a break.

