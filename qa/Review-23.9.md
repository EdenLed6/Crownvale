# Crownvale 23.9 | First session playtest

[Android APK](../Crownvale-23.9.apk) · [ZIP](../Crownvale-23.9-Android.zip) · [Digests](checksums239.txt) · [278 checks](checks239.csv) · [Evidence validator](../tools/audit239.cjs)

Android test release, version code 47. The 23.0 to 23.9 work ships as one update. The city teaches actions through previews and visible consequences. No forced tutorial, extra currency or new chapter gate. The main balance change is faster staffed production. Keep the existing save and install over 22.9.

## Scope and player evidence

| Area | Decision and evidence |
| --- | --- |
| 23.0 First action | [Opening](evidence/23.9/upgraded.png). The target and Build share the sawmill model. World yields visual priority when another control is suggested. [Construction clock](evidence/23.9/building.png) opens Work. Only the first construction gets the on-site clock when space allows. [Implementation](../web/town239.js#L5-L29) |
| 23.1 Workers | [Staffing review](work239.md). Wren moves from idle to baker. Send and Recall work directly. Drag is available on professional posts and project crews. The roster offers the next available worker. Council uses step controls. |
| 23.2 Buildings | [Windmill before](evidence/23.9/mill.png) and [after sending Wren](evidence/23.9/assigned.png). Current storage, production time and earnings per win are separate. The final version marks the next building level and lets players inspect a material without leaving the upgrade. [Comparison](../web/hall.js#L62-L87) |
| 23.3 Defense | [Defense review](guard239.md). Post the whole formation or split it by unit type. Patrols and archers in the peaceful town illustrate defenses. Deployment and damage happen in the drill. The [breach replay](evidence/23.9/breach.png) is a short in-memory diagram. |
| 23.4 Craft and Research | [Craft](evidence/23.9/finalCraft.png) shows the item on the hero, needed quantities and a source per ingredient. Tap [gold](evidence/23.9/finalGold.png) to see the exact deficit, a producing building and another source. The [study preview](evidence/23.9/finalResearch.png) animates the change in the kingdom bonus. It does not simulate a complete expedition. [Implementation](../web/town239.js#L31-L56) |
| 23.5 World | [Map](evidence/23.9/finalWorld.png), [Briarwood](evidence/23.9/finalBriar.png), [Back](evidence/23.9/finalBack.png). Remember a layer's camera during a session and reframe a new primary quest. Existing destinations gain visual landmarks, mist on locks and route cues. |
| 23.6 Journal | [Story, Adventures, Kingdom and Challenges](field239.md). The inn has its own entrance. Quest art follows the tracked route where supported. The journal leaves puzzle solutions hidden. |
| 23.7 Field | [Field review](field239.md). Flames, board conflicts and lock tension react to inputs. Existing optional hints and recovery controls remain. Individual older adventure puzzles still have distinct rules. |
| 23.8 Feedback | [Resource flight, optional hold hints and Court previews](../web/town239.js#L58-L117). Motion follows the existing preference. Sound and haptics use the existing controls. The guild shows stock for training. Replacing a companion names the previous leader. The advanced menus retain their basic layout. |
| 23.9 Verification | [Pilot](evidence/23.9/a.csv), [full](evidence/23.9/b.csv), [final](evidence/23.9/c.csv). [Design gates](../docs/Design-2.2.md#L3-L15). |

## Three packaged rounds

Each was built in isolation with Node and PowerShell. The browser checks used the extracted APK assets. The test harness includes scripted fixtures, clean starts and simulations.

- A. The pilot passed 10 of 13. Three research screens clipped a prerequisite or action. The compact pin and effect share a row now.
- B. The full suite passed 275 of 278. Research touch areas were small, Fit hid a recipe in a progressed branch, and the Court comparison split related values. The final layout keeps the study controls at least 48 pixels in the tested cases, fits the reward with the branch when space permits and restores an inline comparison. Additional checks found hidden targets when switching quests and detached production labels. Manual inspection found hidden ingredient costs when short on gold. A focused regression also caught the price being pushed out of view for five-material weapons.
- C. All 41 final packaged retests passed, including the previous failures. [Merged results](checks239.csv) count each test once. The remaining 237 passes are from B. The entire suite did not run a second time on C.
- On an isolated API 36 emulator the [22.9 hire](evidence/23.9/oldHired.png) survived replacement with B, [6 workers and 4 gold](evidence/23.9/hired.png). Assignment changed 5 minutes to 4. The [one-person sawmill](evidence/23.9/project.png) showed 10 minutes, [two workers](evidence/23.9/speed.png) showed 6. After replacement with C, [the completed sawmill](evidence/23.9/finalCity.png) was claimable. Final Android checks covered Craft, Research, [post](evidence/23.9/finalDefense.png), [split bows](evidence/23.9/finalSplit.png), [battle](evidence/23.9/finalBattle.png), defeat, world and Android Back. [Installed SHA-256](evidence/23.9/installed.txt) matched the local APK. The crash buffer had no matching entries. Android B and C used the same code 47. The 22.9 signing certificate was preserved.
- [Build evidence](evidence/23.9/package.txt) includes 269 matching assets, no manifest permissions, alignment, signature, a standalone HTML rebuild and a universal bundle check. The AAB is unsigned.
- [Scripted Classic campaign](evidence/23.9/b-run91-0.log.txt#L26) took 288.9 seconds. [Timed opening](evidence/23.9/timed.txt), [worker payouts](evidence/23.9/fieldwork.txt), [164 map cases](evidence/23.9/route-matrix.txt), [80 landmark touch positions](evidence/23.9/landmarks.txt), [36 Expert simulations](evidence/23.9/siege.txt), [48 siege replays](evidence/23.9/defense.txt) and [touch walk](evidence/23.9/walk.txt) passed.
- Concurrent Chromium [p95 frame intervals](evidence/23.9/b-run91-4.log.txt#L63-L67) were 34.8 ms in town and 44.2 ms in the forest. [Two natural tracks](evidence/23.9/listen.txt) and [meter checks](evidence/23.9/meter.txt) passed. These are browser measurements. The emulator ran without speakers.

### Reproduction

Run from a Windows checkout with Android SDK 36, the existing private test keystore and Playwright with Chrome. Use an isolated output directory for each stage.

```powershell
node tools/pack.cjs
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
./tools/stage-apk.ps1 -Destination ../staged
Set-Location ../staged
node tools/check91.cjs
node tests/mobile.cjs --timed-opening
node tools/mapmatrix175.cjs
node tools/fieldwork17.cjs
node tools/check91.cjs roundtrip10 bench14 court219 research31-ui economy10 hero15-ui regalia13 town239 work239 guard239 field239 atlas175 atlas179 atlas161 atlas22 atlas7 map31 trail161 trips17 craft31 city15-ui town229 work229 guard229 field229 guild219 bonds13 kingdom9 hall21 menus25 city151 work11-ui atelier12 focus11 research31 city15 workforce161 atlas4 atlas6 world91 access43
```

Run `node tools/audit239.cjs` at repository root to validate the published results and digests.

## Uncoached playtest

Start a fresh save. Observe the first 30 minutes without giving menu names. Record time, mistaps, wrong trips and calls for help. Accept alternate paths. A tester who cannot reach an advanced action should also try it on a prepared save. Score that attempt separately.

| Window | Observation | Target |
| --- | --- | --- |
| 0 to 2 min | First meaningful action and recognition of a building | 5 seconds and 3 seconds |
| 2 to 5 | Assign and recall a worker, notice the changed interval | 2 taps each from the city |
| 5 to 10 | Place a building, identify its crew, change the time | Up to 4 taps to place |
| 10 to 15 | Choose the tracked adventure rather than a different trip to the same destination | 5 seconds to locate |
| 15 to 20 | Identify controls, return home, collect and find the deficit | 5 seconds for controls, 3 for the deficit |
| 20 to 25 | Preview a craft, compare equipment and predict a study result | Identify the effect before paying |
| 25 to 30 | Recognize the attack and position a defender, then explain the result | 3 seconds for direction, 2 taps to post |

Target 90% independent success per task. No newcomer cohort has been measured. This is a test plan, not a claimed result.

## Still open

- The main tradeoff is a faster resource economy. Validate worker value, progression and full stores on long-lived real saves. Professional posts apply to all matching buildings. Walks require a route and only the latest pending trip is shown. The above changes do not introduce individual permanent tower assignments, a whole new world topology or a rewrite of every older minigame.
- Check phones for sustained performance, heat, battery, screen cutouts, larger fonts, TalkBack, finger reach, haptics and speaker mix. Test every late-game menu with new players before claiming universal clarity.
- [1,095 save validations](evidence/23.9/linked.txt) and [240 simulated recommendations](evidence/23.9/diversity.txt) measure consistency. Measure voluntary choices and repetition with humans at 1, 10, 25, 50, 100 and 200 active hours. Exclude unattended runs and timers.
- [Account tests](evidence/23.9/accounts.txt), [local recovery](evidence/23.9/roundtrip.txt), [iOS asset checks](evidence/23.9/ios.txt) and [Swift grammar](evidence/23.9/apple.txt) passed in their limited scopes. Production accounts, rights, privacy review, store signing and submission, and native iOS testing remain open. Monetization remains deferred.
