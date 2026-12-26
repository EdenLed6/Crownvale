# Crownvale 2.9 | The Pale King and travel

Private Android test update, code 14. Install over 2.8. Keep the application and its local save installed. The previous [campaign and audio review](Review-2.8.md) still applies. Enjoyment over 320 hours remains unverified.

## What broke

- Both the hero's journey and the legendary wolf have a legend flag. Before tracking the wolf, the hero inherited an undefined visibility value and boss sizing. The shadow kept updating, but the actor update skipped the hero. [Old code](../backup-v2.8/web/world.js#L636) and [failed touch test](hunt29-red.log) show a displacement of 1.4454 for the shadow and zero for the mesh. The [fix](../web/world.js#L638) checks hero identity first for scale and [visibility](../web/world.js#L676). The wolf still requires tracks.
- [Travel frames](../web/game.js#L595) previously skipped [dynamic resolution](../web/world.js#L199). In [the failed test](travel-load29-red.log), 70 ms frame intervals kept drawing at full resolution. [After the fix](travel-load29.log), the render width adapted from 682 to 508 to 457 in High, and from 429 to 319 to 287 in Battery Saver. Paused travel and regular frame intervals kept full resolution. These are deliberately injected intervals, not measurements of phone speed.
- The travel camera used a turning tangent as a position offset, and the path applied a second distance conversion. [Travel](../web/atlas.js#L234) now follows the midpoint between the rider and a point up to 1.1 world units ahead. A centered direction turns the mount. Its pulsing ground marker keeps a constant height of 0.06.
- Depth conflicts between terrain patches, road joins and bridge decking caused unstable colors. The [terrain](../web/atlas.js#L139) and [roads](../web/atlas.js#L168) use separate depths. [Batched scenery](../web/atlas.js#L102) uses baked normals and spatial groups so geometry outside the camera can be skipped. This increases draw calls on the large portrait route from 14 to 28. On the small Royal map, the [first pass](ride29-small-red.log) increased the mounted draw calls from 16 to 29 in portrait. Keeping that map in one batch restored 16.

## Reproduction and measurements

Commands use the project's Playwright module path from [verify.ps1](../verify.ps1#L3). For the first three scripts, append --before to use the preserved 2.8 web files. All three reproduced failures. The same checks passed on 2.9.

| Check | Observations |
| --- | --- |
| node tests/hunt29.cjs | [Joystick, marker, shadow and mesh](hunt29.log) aligned before tracking and after reload in both graphics modes. Verified the wolf's reveal and removal. [Before](hunt29-before-true-move.png) and [after](hunt29-true-move.png). |
| node tests/ride29.cjs | [Before](ride29-red.log) and [final run](verify29-travel.log) across four maps and both orientations. Worst camera step divided by path step fell from 15.269 to 1.000 rounded. Mean triangles drawn in the land:19 portrait sample fell from 88,888 to 32,461. |
| node tests/flicker29.cjs | [Before](flicker29-diagonal.log) and [after](flicker29.log). Three diagonal camera shifts per map, 3,158,620 pixel comparisons total. Interior color changes above threshold fell from 245 to 0. Including outlines, 1,795 fell to 3. This measures changes at matched ground positions under WebGL. A specific phone's gray flashes can have additional causes. |
| node tests/routes29.cjs | [48 destinations in both orientations](routes29.log), 15,456 walking and mounted poses. All 192 sampled frame pairs were byte-identical with and without scenery culling. |
| node tests/riding-bench29.cjs | [Initial timed runs with a mobile viewport](bench29.log) in desktop Chrome. No intervals over 100 ms during the timed travel samples. No clear throughput gain. |

### Timed travel before the last rendering adjustment

390 x 844 CSS pixels at DPR 2.75. One traversal per cell. Values are median / 95th percentile render intervals in milliseconds. Small differences are within run variability.

| Route | High 2.8 | High 2.9 | Battery Saver 2.8 | Battery Saver 2.9 |
| --- | --- | --- | --- | --- |
| Briarwood walk | 22.8 / 23.8 | 22.9 / 23.8 | 38.5 / 39.6 | 38.5 / 39.5 |
| Briarwood ride | 23.0 / 23.8 | 22.7 / 23.7 | 38.6 / 39.5 | 38.3 / 39.7 |
| Land 19 ride | 23.0 / 23.8 | 22.9 / 23.8 | 38.5 / 39.7 | 38.6 / 39.7 |

## Android touch checks

The test emulator was offline on API 36 with Android WebView 133, 1080 x 2340, software GPU and audio disabled. [Installed 2.8 identity](v29-upgrade-from.log). No physical phone was connected.

1. From chapter 3, open World > Tales > Hunt the Pale King. [Ride to Briarwood](v29-old-ride.png). Compare [the 2.8 entrance](v29-old-entry.png) to [after moving right](v29-old-stuck.png). The action changed from Map to Gather and the knight stayed still. Press Android Back and Home before reading tracks.
2. Run `adb -s emulator-5584 install -r .\release\android\Crownvale.apk`. The [first 2.9 install](install29-upgrade.log) kept [the same map](v29-old-resume.png) and [room, health and objective](v29-new-hunt.png). Resume showed the [knight beside the ore](v29-new-at-ore.png). Swipe [left](v29-new-left.png), then [toward the tracks](v29-new-north.png). Tap Track, check [the key objective](v29-new-tracked.png) and [walk through the east door](v29-new-room.png).
3. The [hunt briefing](v29-king.png) said to walk north despite there being no northern exit. [Failed check](hunt29-hint-red.log). Replaced this instruction in [the briefing](../web/legends.js#L27) with the key requirement from [the actual lock](../web/dungeon.js#L71). Repacked and rebuilt after this text change.
4. [Installed the briefing update](install29-hint.log) and [resumed in room two](v29-final-resume.png). Returned to town, checked [the revised text](v29-final-hint.png), rode back and [moved right before tracking](v29-final-right.png).
5. After adjusting render cost, [installed the final APK](install29-final.log) over the active hunt, [resumed](v29-patched-hunt.png) and swiped [left](v29-patched-left.png) and [right](v29-patched-move.png) without revealing the wolf. Then returned to town, [rode again](v29-patched-ride.png) and [arrived in a differently oriented entrance](v29-patched-entry.png).

## Build evidence

- `./verify.ps1` reached [an obsolete 2.8 version assertion](verify29.log). [The check](../tests/resume22.cjs#L20) now requires the displayed version to equal the manifest exactly. Reran the failed script and the rest of the suite through the bundle check. [Completion log](verify29-final.log) includes the mobile controls run to chapter ten with persisted victory in 219.6 seconds. This was an automated route.
- [Briefing recheck](verify29-hint.log) and [final affected checks](verify29-travel.log). The final targeted sequence was

```powershell
$ErrorActionPreference='Stop'
node --check web/legends.js
if($LASTEXITCODE){throw 'Syntax'}
foreach($check in 'tools/pack.cjs','tests/ride29.cjs','tests/flicker29.cjs','tests/routes29.cjs','tests/travel-load29.cjs','tests/hunt29.cjs','tests/perf28.cjs','tests/edges27.cjs','tests/travel22.cjs','tests/performance.cjs','tests/cache26.cjs','tests/atlas22.cjs','tests/resume22.cjs'){
 node $check
 if($LASTEXITCODE){throw $check}
}
& ./android/test.ps1
& ./android/build.ps1
& ./android/bundle.ps1 -CheckUniversal
Copy-Item -LiteralPath ./Crownvale.apk -Destination ./release/android/Crownvale.apk
'PASS final build and hint checks'
```

- `node tests/riding-bench29.cjs --current` [final browser samples](bench29-recheck.log) show no intervals above 100 ms. Long ride p95 measured 23.8 ms High and 39.6 ms Battery Saver. Chrome desktop timing cannot establish how a physical Android device feels.
- `adb -s emulator-5584 shell dumpsys gfxinfo games.crownvale.realm` after a reset and each short ride. The [2.8](v29-old-gfx.log), [intermediate](v29-new-gfx.log) and [final](v29-patched-gfx.log) app samples flagged 44/137, 77/104 and 62/98 late frames. These unequal windows include arrival and dungeon rendering. The final sample was worse than 2.8. The emulator uses software rendering and the samples do not isolate travel.

## Isolating Android travel

`./tests/ride-probe29.ps1 -Adb 'D:\CrownvaleQA-Android\sdk\platform-tools\adb.exe'` passed. [Raw samples](probe29.log). The [harness](../tests/ride-probe29.ps1) installed a separate temporary package, using the same 2.9 Android shell for both web code versions. The [probe](../tests/ride-probe29.js) timestamped scene submissions only during motion, with no drawing readback or screenshot. The order was 2.8, 2.9, 2.9, 2.8. That package was uninstalled. The shipped app has no probe, and [the installed game checksum](v29-logcat.log) matched the final build. Four log matches were Android debugger startup messages. There were no matching fatal exceptions, ANRs or uncaught console errors in the available log.

Each entry shows two runs in milliseconds. The intervals measure the WebView submitting frames, not display presentation.

| Setting and ride | 2.8 median | 2.9 median | 2.8 p95 | 2.9 p95 |
| --- | --- | --- | --- | --- |
| High Briarwood | 20.8, 23.2 | 23.4, 23.1 | 41.2, 85.2 | 32.6, 28.0 |
| High Land 19 | 30.5, 30.1 | 23.5, 24.2 | 37.6, 39.6 | 27.8, 28.2 |
| Battery Saver Briarwood | 33.5, 33.3 | 33.3, 33.4 | 52.0, 35.6 | 64.2, 61.5 |
| Battery Saver Land 19 | 33.3, 33.3 | 33.4, 33.3 | 35.2, 35.3 | 34.9, 34.9 |

High on the larger map benefited most, with a tradeoff in sharpness. The final render width there was 512 or 598 pixels instead of 687. On Battery Saver, the short ride's 95th percentile was worse in both runs. Every ride in both versions still included one or two intervals over 100 ms. These results support the movement and camera fixes and a narrower performance improvement on the large map. They leave short-ride stalls and physical phone verification open.

**APK SHA-256** `096573f5ed8d87e9eca9fa8332fcdaa2a90bd9d16eaf1a4d28a69473875a4aa8`.
