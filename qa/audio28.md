# Audio verification

Run from the project root with Playwright and Chrome installed. The original failure fixture requires the archived 2.7 audio script. The embedded game uses its last packed copy until the build runs again.

```powershell
$env:NODE_PATH=Join-Path (Split-Path (Split-Path (Get-Command node).Source)) 'node_modules'
node --check web/audio.js
node tests/audio28.cjs --before
node tests/audio28.cjs
node tests/audio28.cjs --meter
node tests/audio26.cjs
node tests/sound21.cjs
```

The [2.7 baseline](audio28-before.log) failed 19 checks. The [revised mixer](audio28-pass.log) passed. The [earlier suites](audio28-compat.log) passed their signal, mute, saved setting, retry, cache and lifecycle checks.

- When either the music or ambient file was unavailable, both layers stopped. The [independent layers](../web/audio.js#L65) now start whichever file decoded. Restore the missing file, toggle audio, and only one copy of each plays.
- The [lifecycle test](../tests/audio28.cjs#L82) ran native suspend and a simulated deferred suspend separately. Chrome recovered normally in the first case. In the deferred case 2.7 received resume while still running, then stopped after the queued suspension. The [new code](../web/audio.js#L95) waits for pending suspension and checks mute and visibility again. Eight additional pause and resume cycles and a muted cycle passed. Android [forwards pause and resume](../android/RealmActivity.java#L267) to the web game. Actual phone calls, audio routing and speaker output still need physical testing.
- Among 25 scene choices, Shattered Isles and Gullscar now use surf, while Deepmark, Prism Deep and Quiet Halls use cave ambience. See [scene routing](../web/audio.js#L62) and [region checks](../tests/audio28.cjs#L111).
- [Loop preparation](../web/audio.js#L23) blends 80 ms of existing material. The absolute last-to-first sample difference ranged from 0.00026 to 0.00239 before treatment. All four loops now measure zero at that boundary. This measures continuity at the splice. It cannot assess listener fatigue. At 24 kHz mono, four cached buffers hold about 4 MiB of PCM. No new recordings were added.

## Mix measurements

The [probe](../tests/audio28.cjs#L52) computes nominal RMS in dBFS from decoded samples multiplied by each cue's level and default bus gain. It excludes short fade envelopes. These are digital measurements. Perceived loudness depends on the speaker, the frequency content and the listener. The target ranges were engineering choices. The [cue gains](../web/audio.js#L7) keep the quieter actions 2 to 12 dB below strike. [Ambience](../web/audio.js#L67) is 10 to 18 dB below strike.

| Signal | 2.7 | Revised |
|---|---:|---:|
| Strike | -38.74 | -38.74 |
| Step | -64.26 | -49.20 |
| Roll | -63.62 | -43.99 |
| Cache | -57.79 | -44.01 |
| Town | -59.09 | -54.00 |
| Woods | -56.15 | -52.04 |
| Cave | -66.52 | -55.05 |
| Surf | -58.71 | -52.57 |
| Music | -38.48 | -38.48 |

## Live signal checks

The [first meter run](audio28-meter.log) sampled 355 cues over 133.76 seconds in four simulated scenes with all three in-game bus gains at maximum. The game used actual Web Audio time, with a menu open to isolate the mixer. It sampled each loop for at least three passes and found no sampled peak at or above full scale or ambient dropout longer than 250 ms. The [meter](../tests/audio28.cjs#L130) reads 1,024 samples per animation frame. The observation windows overlap and can also miss a transient during a long frame.

The [fresh launch run](audio28-master.log) repeated the same 133.76 seconds and 355 cue triggers, with 17,382 meter readings. The highest observed master peak was 0.3692 on a scale where 1.0 is full scale. The music bus peaked at 0.1862 in town and measured zero after the transition to woods, surf and cave. Effects reached 0.3267 in each scene. Both timings are test workloads. They do not add to the measured campaign playtime.

The preliminary pause probes in audio28-red.log, audio28-first.log and audio28-second.log read the context immediately after suspension. Only the final baseline and revised tests await both the suspend and resume operations. Those final tests separate the deferred suspension fault from normal asynchronous recovery.
