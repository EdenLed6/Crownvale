# Crownvale 24.0 | Follow a worker through town

[APK](../Crownvale-24.0.apk) / [Android ZIP](../Crownvale-24.0-Android.zip) / [Hashes](checksums240.txt) / [Results](checks240.csv)

## What to try

| Start here | Look for | Evidence |
| --- | --- | --- |
| Windmill > Choose | Send Iris or keep the quick Send action. Recall returns the person and restores the longer batch time. | [Workers](work240.md), [assignment](../web/work240.js#L64-L145) |
| Work > Who works where | Pick an idle portrait. Full workplaces are visible. A project shows its next finish estimate. | [Android](evidence/24.0/idle.png) |
| Build > Sawmill > Place > Save city | Match the goal to the plan, then tap the timer over the site. Changing the crew keeps this project at the top, even through Cancel and Keep. | [Goal and site](../web/city240.js#L169-L203), [panel](../web/jobs16.js#L242-L256), [two sites](evidence/24.0/city24-sites390.png) |
| Return to town | Look for builders on the scaffold, workers with tools at staffed workplaces and cargo after collection. Craft at a Smithy from the catalog for a short smith animation. | [Crews and collection](../web/city240.js#L9-L167), [smith](evidence/24.0/city24-smith.png) |
| Upgrade a building | Standards develop from level 2 with material, height and stripe changes. Stored amounts appear on ready buildings in the ledger. | [Standards](../web/buildings.js#L1293-L1325), [ledger](../web/city240.js#L204-L218) |
| Watchtower or Fortress | Post an archer for +4 per shot before mitigation. Set squad positions and start the defense to save posts for that approach. | [Defense, limits and repairs](guard240.md), [damage](../web/assault16.js#L377-L382) |
| Great Works, Court, Guilds, Companions | Check the next stage, inspect an offer before sealing, preview a win, or see who will travel. | [Advanced menus](late240.md), [forecasts and steps](../web/late240.js#L4-L35) |

## Android, real controls

API 36 emulator, Pixel 6 profile, software rendering, network disconnected, audio output off. Inspected screenshots between ADB taps. No save injection or time acceleration in this route.

1. Installed 23.9. [Hired a sixth worker](evidence/24.0/hired.png), reducing gold from 16 to 4, and [assigned Wren](evidence/24.0/prior.png).
2. Ran `adb -s emulator-5596 install -r Crownvale-24.0.apk`. [Same installed hash](evidence/24.0/installed.txt), [same baker, four-minute batch](evidence/24.0/after.png). [Recall](evidence/24.0/recalled.png) restored five minutes. Opened the [portrait picker](evidence/24.0/picker.png), selected [Iris](evidence/24.0/iris.png) and checked the [roster](evidence/24.0/newRoster.png).
3. [Placed a Sawmill](evidence/24.0/plan.png), paying 24 timber and 12 stone. [Site timer](evidence/24.0/onsite.png) opened the [selected order](evidence/24.0/focus.png). Added [Bram](evidence/24.0/two.png) then [Nell](evidence/24.0/three.png). The estimate fell from ten minutes to six and four. [Three builders in town](evidence/24.0/threeTown.png).
4. Force-stopped and relaunched. [Checked the three names and Iris](evidence/24.0/coldRoster.png). Sent Fenn through the idle roster to [fill the last slot](evidence/24.0/four.png). Tapped the [ready bread](evidence/24.0/fourTown.png), saw [24 food become 25](evidence/24.0/food.png) and the badge clear.
5. Let the timer expire. [All four builders returned](evidence/24.0/finished.png). The [empty Sawmill](evidence/24.0/sawmill.png) showed five minutes per timber. [Wren](evidence/24.0/sawyer.png) changed it to four. Opened the [reward](evidence/24.0/reward.png), claimed 45 XP and saw [the next chapter and level 2](evidence/24.0/claimed.png).

## Test evidence

- Started with failing regressions for a missing trade worker, a named assignment, tower posts and the hidden survey action. The [pilot](evidence/24.0/a.csv) passed 25 entries. Extending `node tests/city240.cjs` then reproduced a project losing focus after Recall. Kept the selected row through redraw and tested Recall, Send, Cancel and Keep, plus Smithy activation and expiry. The expanded check passed.
- Built with `node tools/pack.cjs`, `./android/test.ps1`, `./android/build.ps1`, `./android/bundle.ps1 -CheckUniversal` and `./tools/stage-apk.ps1` in an isolated copy. [Package checks](evidence/24.0/package.txt) include reproducible smoke packages, launcher, alignment and 277 game assets. Same signer as 23.9, version code 48, target 36, no permissions. Playtest APK, unsigned distribution bundle.
- [Mapped routes](evidence/24.0/route-matrix.txt), [landmarks](evidence/24.0/landmarks.txt), [touch walk](evidence/24.0/walk.txt), [field work](evidence/24.0/fieldwork.txt), [input](evidence/24.0/input.txt), [layout](evidence/24.0/clarity.txt), [48 siege replays](evidence/24.0/defense.txt), [36 expert simulations](evidence/24.0/siege.txt). Some tests use staged saves or deterministic battles.
- [Two natural music tracks](evidence/24.0/listen.txt) and [audio recovery](evidence/24.0/meter.txt) passed in Chromium. No sound files were changed.
- `node tools/check91.cjs` passed all [282 registered cases](evidence/24.0/b.csv) on the extracted final build. No results carried from the pilot. `node tests/mobile.cjs --timed-opening` passed [offline opening, hunt, work bonus and reload](evidence/24.0/timed.txt). `node tools/audit240.cjs` checks logs and artifact hashes from the repository root.
- SwiftShader [short run under concurrent load](evidence/24.0/b-run91-2.log.txt#L22-L26) measured p95 frame gaps of 39.4 ms in town, 67.5 ms in a large capital and 68.7 ms in the forest. `node tests/performance.cjs --benchmark` after the suite measured [28.9, 48.9 and 29.9 ms](evidence/24.0/bench.txt) respectively. Sample lengths and drawing buffers differ. Capital frame pacing remains a concern.

## Still open

- Trade staffing bonuses and capacity remain shared across matching buildings. Physical assignment controls the worker's location. A transfer from a full post requires Recall then Send. Motion is illustrative. Only the latest walk is animated. Delivery needs a route. The smith works for eight seconds after a successful catalog craft. Reduced motion, editing and overlapping controls deliberately suppress some activity or pins.
- A guild standard adds a tier cue. It does not replace every level with bespoke architecture. Wall sentries are visual. Actual tower posts affect combat. Test garrison balance on older cities. Dense late-game menus, especially the expanded roster, still need first-time player checks.
- Observe fresh players without giving them this guide. Ask them to build a sawmill, speed it up, replace a baker, find the next journey, post an archer and explain a guild outcome. Record first wrong tap, recovery, help needed and completion per task. Target 90% unaided completion for each. Keep puzzle solutions out of the prompts.
- Check cutouts, touch reach, enlarged text, TalkBack, sustained frame pacing, battery, heat, vibration and speaker mix on physical phones. [1,095 save validations](evidence/24.0/linked.txt) and [240 simulated recommendations](evidence/24.0/diversity.txt) cannot establish 200 varied hours. Track voluntary choices and repeats at 1, 10, 25, 50, 100 and 200 active hours. Exclude unattended and timer-only time.
- [Local account tests](evidence/24.0/accounts.txt), [recovery](evidence/24.0/roundtrip.txt), [iOS assets](evidence/24.0/ios.txt) and [Swift grammar](evidence/24.0/apple.txt) passed. Native iOS, hosted accounts, rights review, privacy review and store release remain outside this playtest. No monetization changes.
