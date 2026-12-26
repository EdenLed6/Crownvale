> Historical 9.1 plan. The current private candidate is [12.0](../qa/Review-12.0.md). Use its [commercial audit](Rights-12.0.md) for current policy and submission gates.

# Crownvale 9.1 | Release decision

**Google Play first. Hold public release.** Local test APK, unsigned Android App Bundle, game assets, draft listing and browser QA are complete. No external submission, production credentials, financial details or account changes have been made. A real reviewer decision, signing identity, verified physical device test and human retention data cannot be supplied by a local build.

## Build identity

- games.crownvale.realm, version 9.1, code 27, minimum API 26, target 36. See android/AndroidManifest.xml lines 2-16. Compiled against SDK 36 using Build Tools 36.0.0. Tested on the offline Android 16 emulator. Check [Google Play target levels](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en-en).
- Test by installing the new APK **over** an existing private test build, especially 9.0. Do not uninstall. APK checks include the previous signing identity. The native asset origin and browser storage key were retained. See android/RealmActivity.java lines 33-107 and web/game.js lines 3-26. Verify on a physical device before relying on migration.
- A future Play build with another signing certificate cannot update the private test APK in place. Export the text code under Settings > Save transfer & recovery and confirm restoration on the destination device before switching channels. Keep the existing private signing key outside shared files.
- The unsigned staging AAB is not installable. Build, signature, launcher and conversion steps are in android/README.md. Follow [Android app signing](https://developer.android.com/studio/publish/app-signing). Confirm package availability and version code in Play Console before committing to a production identity. Protect the upload key and account recovery materials. Do not use the local development key as a public release credential.

## Release evidence

[9.1 device report](../qa/Review-9.1.md) and [new portrait captures](../store/v91/) cover the private test release. The store screenshots use game states staged for capture. Check the [Google target SDK requirement](https://developer.android.com/google/play/requirements/target-sdk) again at submission. For [eligible new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) plan a closed test with at least 12 testers opting in for 14 consecutive days before applying for production access. Validate the [Data safety declaration](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en) against the distribution build. Check the [Apple upload requirements](https://developer.apple.com/news/upcoming-requirements/) before any iOS archive.

## Google Play owner checklist

1. Confirm the publishing entity, account verification, authorized operators, package availability and countries. Check the game name and artwork for launch-market conflicts. Confirm rights and license notices for every dependency. These checks remain open.
2. Confirm current [target API requirements](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en-en). Configure Play App Signing, sign a release AAB with the upload key and verify the signed bundle. Use internal testing before distribution. Compare the console-delivered installation on actual hardware with the tested APK.
3. Review store/LISTING.md, store/icon.png, store/feature.png and the eight numbered 1080 x 1920 PNGs. These are Chrome captures of the actual game. Recheck against the device build and replace any that differ. Compare against [Play preview assets](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en).
4. Supply an active developer contact and approved identity. Review store/PRIVACY.html, add the actual contact details or verified contact mechanism, publish it at a public, stable, non-geofenced HTML URL and enter that URL in Play Console. Keep the in-game disclosure aligned. [Google user data policy](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en) and [Data safety form](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en).
5. Complete [App content](https://support.google.com/googleplay/android-developer/answer/9859455?hl=en) based on the final release. The test build is offline and requests no Android permissions. Review the actual distribution build and all future SDKs before declaring data collection, sharing, security or exemption status. Answer audience, IARC violence, fantasy combat, dice and reward questions accurately. Do not assign a rating from an internal guess. Complete any additional declarations required in Console.
6. Run pre-launch reports and collect voluntary tester feedback. If the account is personal and was created after November 13, 2023, [Google’s current testing requirement](https://support.google.com/googleplay/android-developer/answer/14151465) includes at least 12 testers opted into a closed test continuously for at least 14 days before applying for production access. Check Console for the account-specific gate. Simulated profiles do not count.
7. Triage crashes, ANRs, rendering failures, save loss, text clipping, progression blocks and misleading screenshots. Document actual fixes and feedback. Review any policy changes before applying for production access. Choose availability and pricing with the owner.
8. Obtain explicit owner approval for submission. Monitor Android vitals and support after release. Pause distribution if a new build loses progress or cannot launch. Reproduce with a copied test save and ship a corrected build with a higher version code.

## Android 16 emulator result

See [3.0 gameplay and update checks](../qa/Review-3.0.md), [2.9 movement and travel checks](../qa/Review-2.9.md) and the [2.8 QA and playtime report](../qa/Review-2.8.md). The 1.2 to 1.3 update preserved a Gloamwood expedition offline. The final 1.3 build also retained a customized garden across a cold launch. See [1.3 QA and balance evidence](../qa/Balance-1.3.md) and [Android captures](../qa/v13-after-relaunch.png). The 1.1 to 1.2 offline upgrade, interrupted Gloamwood journey, landscape switch, Scout and Android Back passed on a single API 36 emulator. See [test record and captures](../qa/Android-1.2.md). Before release, repeat on hardware and include the coast escort during a squall and a partially solved desert puzzle. Check the discovered map, health, objective, inventory and reward count after each interruption.

## Device test sheet

Record device, OS, WebView, build hash, orientation, network state, time, outcome, video or log and issue reference for each case. All physical cases remain open. Proposed quality gates reflect this project, not platform guarantees.

| Case | Pass condition |
| --- | --- |
| Clean install on a current and a lower-end supported phone | Launch in airplane mode. The world, icons and buttons render. No unexpected permissions or startup loop. |
| Update over the working version | Existing inventory, quest, town, level and in-progress expedition survive. Both a victory and a second cold start persist. |
| Cutouts, navigation and interruptions | Rotate in town, placement, combat and puzzles. Test both Android Back modes, background, lock, return, incoming interruption and OS eviction. No stuck stick or accidental attack. |
| Touch reach | Pinch while panning, tap a resource next to a gate, hold Strike while dodging, and check contrast and text at device scale. Test any overlaps in portrait and landscape. |
| Map recovery | Enter a side room, take one blessing, reload, then revisit the camp. No duplicated blessing. Leave early through the confirmation, then complete a run. |
| Performance | Record frame-time p50, p95 and sustained thermal behavior for 20 minutes. Target p95 at most 33 ms in saver mode. Verify 15 room transitions do not cause runaway memory growth. |
| Accessibility | Test TalkBack, large fonts, reduced motion, color perception, gestures and both hands. Full nonvisual exploration remains an open design issue. |
| Store-delivered build | Repeat cold launch, update where signatures allow, privacy access, saving, offline play and campaign checks on the testing track. |

## Apple readiness checklist

The [native project](../ios/README.md) contains a WebKit host, generated local resources and a native checkpoint mirror. No native iOS binary has been built.

1. Confirm Apple Developer Program ownership, bundle ID, signing team, device provisioning and App Store Connect record. Use a supported Mac and current Xcode. [Apple SDK requirements](https://developer.apple.com/support/upcoming-requirements/) currently list Xcode 27 or later and the corresponding iOS 26 SDK or newer. Recheck at submission.
2. Validate the iOS experience with an offline asset loader, reliable persistent save storage, safe-area layout, native lifecycle, accessibility, audio-session interruption handling and crash recovery. Evaluate the value beyond wrapping a website against [App Review Guideline 4.2](https://developer.apple.com/app-store/review/guidelines/).
3. Test real iPhones and iPads for WebGL, memory pressure, audio unlock, app termination, rotation, gestures, VoiceOver, Dynamic Type, low power and offline reinstalls. Verify saves through a TestFlight update. Verify all declared device families.
4. Audit required-reason APIs, third-party SDKs, privacy manifests, [app privacy disclosures](https://developer.apple.com/app-store/app-privacy-details/), age rating, export compliance, privacy and support URLs. Require owner confirmation for legal and business information.
5. Prepare native screenshots, name, description, localized metadata and review notes. Explain how to enter an expedition, trigger a camp choice and reach a puzzle. Run [TestFlight](https://developer.apple.com/testflight/), fix reported issues, sign and archive, then obtain approval before submission.

