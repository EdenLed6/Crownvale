# Crownvale 25.1 | Android startup

Install the [APK](../Crownvale-25.1.apk) over 25.0 without uninstalling or clearing storage. The [ZIP](../Crownvale-25.1-Android.zip) contains the same APK. Android version 25.1, code 50. The game content and its in-game build label remain 25.0. See the [play guide](Review-25.0.md).

## What failed

Android recorded [one 5,002 ms input timeout](evidence/25.0/installed.txt) on the first 25.0 launch. CPU load alone could not identify the cause. Starting 25.0 with [12 taps](evidence/25.1/baseline.txt) did not reproduce the hang. The window test did find [touch enabled during startup](evidence/25.1/old-flags.txt).

1. Blocking events inside the Activity protected game actions but could not help when the main thread was already blocked. The [initial tap check](evidence/25.1/first-candidate.txt) passed. An [8.9 second hold](evidence/25.1/failed-hold.txt) produced an [Android warning](evidence/25.1/failed-hold.png). The [trace](evidence/25.1/anr.txt) shows a MOVE timeout during a renderer wait. The [window still accepted touch](evidence/25.1/first-flags.txt).
2. Blocking the window until a WebView draw fixed that hold. Under load the [early check](evidence/25.1/second-early-check.txt) still ended before the first fresh tap. That tap [failed to open Work](evidence/25.1/second-missed.png). Android captured a [5,001 ms DOWN timeout](evidence/25.1/second-anr.txt) during another graphics wait. This closely matches 25.0. There is no equivalent original thread trace to prove identical causation.
3. [RealmActivity](../android/RealmActivity.java#L241) now checks GPU completion asynchronously on WebGL2 before asking WebView for visual readiness. It waits for frame commit on hardware-accelerated API 29+ or two animation callbacks on older devices. [Window touch](../android/RealmActivity.java#L100) stays off until then. The [gesture check](../android/RealmActivity.java#L284) also rejects queued touches that began during startup. The [test](../android/startup-test.ps1) checks the window, GPU and frame signals, then confirms the visible Work title and checks for later ANRs.

## Final signed build

- [Packaging](evidence/25.1/package.txt) and [SHA-256](checksums251.txt). Same signer, 285 identical game assets, two reproducible smoke APKs and two reproducible smoke bundles. The staging AAB remains unsigned.
- API 36, 1080 x 2400, isolated CV251 emulator using software graphics. [Before](evidence/25.1/assigned.png) and [after](evidence/25.1/save.png) the update, Wren worked at the Windmill. [Installed file](evidence/25.1/installed.txt).
- [24 taps under benchmark load](evidence/25.1/stress.txt) followed by one fresh tap opened [Work](evidence/25.1/stress.png). [Background during loading](evidence/25.1/resume.txt) returned to a responsive [roster](evidence/25.1/resume.png).
- [Hold across readiness](evidence/25.1/hold.txt) left the [city](evidence/25.1/held.png) open. The next fresh tap opened [Work](evidence/25.1/work.png). That screenshot is the reference for the fixed-size test.
- [Repeat upgrade](evidence/25.1/upgrade.txt) and [post-launch Work screen](evidence/25.1/upgrade.png).

## Reproduction

Use only the disposable CV251 emulator with a city save and the standard Work button position. The startup script force-stops the test app before each launch. Run the benchmark concurrently with the 24-tap check.

```powershell
./android/test.ps1
./android/build.ps1
./android/bundle.ps1 -CheckUniversal
adb -s emulator-5596 install -r Crownvale-25.1.apk
node tests/performance.cjs --benchmark
./android/startup-test.ps1 -Serial emulator-5596 -Evidence stress.txt -Count 24
./android/startup-test.ps1 -Serial emulator-5596 -Evidence hold.txt -Hold
./android/startup-test.ps1 -Serial emulator-5596 -Evidence resume.txt -Count 2 -Background
./android/startup-test.ps1 -Serial emulator-5596 -Evidence upgrade.txt
```

This patch protects input during launch. Slow graphics initialization can still take several seconds. Physical phones, API 26-28, WebGL1 fallback and the original device's exact workload remain unverified. No new claim of full game coverage or long-term playtesting. The unchanged web suite results and open work are in the 25.0 review.
