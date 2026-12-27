# The Ash Registry

## Play

At campaign index 2 (two royal chapters completed) or after clearing a region, open **World > Frontiers > Alderfall**. Open **The missing names**, compare [the two offers](evidence/19.0/chronicle-offer.png) and choose **Back Commons**. Alternatively inspect Witchlight and back the Wardens. You can change your pledge before departure. Use Prepare trip or a charter at the stated surface risk or higher.

- [The field map](evidence/19.0/chronicle-field.png) shows the current objective. The HUD bearing follows walkable ground. Red danger and storms take priority. Crown stones appear inside sight. A judgment requires the local warden, but other tasks allow an early return.
- [Cipher example](evidence/19.0/chronicle-cipher.png). Reach a stone and open the map to pick the next rune. A mistake changes the sequence. During Dry pages a hit means picking up another copy. During Runners, missing the 60 second window resets the courier leg. Neither reset requires a new trip.
- [Return alive](evidence/19.0/chronicle-result.png) to commit a decision. The Commons award insight and grant local sight. Wardens award steel and reduce local terrain damage. Each decision pays 45 plus 15 times its minimum risk in XP. Replaying a receipt pays nothing.
- [Territorial changes](evidence/19.0/chronicle-world.png). Each outcome hands the other road to the Ash Court. It spreads into one adjoining neutral province where possible. Occupation adds a patrol. A normal surface clear and safe return can free occupied ground. Existing buildings and stored resources are unaffected.
- Five acts raise the required risk from 1 to 5. The previous decision changes the next military route. After 20 decisions, one of four charters reflects the balance of power and final ruling. The Journal keeps the ending. Personal pledges, regular field objectives and the optional charter remain separate.

## Implementation and scope

[Story and branches](../web/chronicle190.js#L3-L83) · [Atlas card and flags](../web/chronicle190.js#L84-L113) · [Save checks, field and cipher](../web/chronicle190.js#L114-L226) · [Settlement and 3D props](../web/chronicle190.js#L228-L304) · [Patrol setup](../web/expanse.js#L153-L159) · [Field and hazard rules](../web/expanse.js#L350-L388) · [Atlas hook](../web/roads179.js#L14-L41)

The story has 20 written crises, two commitments per crisis, eight shared task rules and four ending texts. It reuses the 20 existing provinces, does not create a separate map per branch and does not continue generating new acts after the ending. No calendar penalties, autoplay requirements or new resources are introduced. The scripted evidence below measures state transitions and UI behavior. It cannot prove human enjoyment over 200 hours.

## QA

- `node tests/chronicle190.cjs` initially failed when no campaign was offered. An on-screen check then exposed an expanded card with the action below the visible sheet. The sheet now scrolls to the opened offer.
- Four campaign fixtures completed 80 generated journeys, reached all 20 provinces and all four endings and exercised 20 relay resets. The fixtures position the player at waystones and simulate prerequisites. They test early and duplicate payouts, falls, low risk, vault trips where offered, invalid sites and save round trips.
- Four touch viewports covered pledge selection and cancellation. The browser run exercised an incorrect then correct rune, a real safe-return receipt and save restoration. Prepared saves supplied the initial campaign chapter and later cipher position.
- Another 80 starts checked each ownership type in every province. A seeded comparison of 400 combined high-risk launches found 16 campaign marker collisions and 5 excavation conflicts. [Reservation order](../web/realm189.js#L151-L166) now excludes the excavation from relief and campaign targets and both targets from charter placement. Final check passed with zero observed overlaps.
- Adjacent checks passed with `node tests/expanse23.cjs`, `node tests/continuity1810.cjs`, `node tests/atlas175.cjs`, `node tests/world91.cjs`, `node tests/realm189.cjs`, `node tests/relief1810.cjs` and `node tests/roads179.cjs`. Chrome touch emulation only. Use SHOTS190 to select a directory for browser captures.
