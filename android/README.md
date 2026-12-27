# Crownvale 18.10 for Android

The installable APK uses the project's local debug signer. The Android App Bundle is an **unsigned staging artifact**. Nothing has been uploaded to Google Play.

## Build and verify

Run these commands from the project root in PowerShell 7 with a Java 17 JDK, SDK Platform 36 and Build Tools 36.0.0. Set `JAVA_HOME`, `ANDROID_HOME` or `ANDROID_SDK_ROOT` if automatic discovery fails. The bundle script accepts `-Bundletool` or `BUNDLETOOL_JAR` pointing to an [official standalone bundletool jar](https://github.com/google/bundletool/releases). This workstation also has the pinned Gradle cache dependencies listed in `bundle-tools.ps1`. For an in-place test update, set CROWNVALE_DEBUG_KEYSTORE to the original private debug keystore outside the checkout before building. Never commit a keystore.

| Command | Result |
| --- | --- |
| `./android/test.ps1` | Builds the isolated smoke fixture twice for both formats and compares SHA-256 hashes. Exercises conversion to a universal APK. |
| `./android/build.ps1` | Creates or replaces `Crownvale.apk` in the project root after verification. |
| `./android/build.ps1 -Staging` | Writes a signed local APK to `release/android/Crownvale.apk` without changing the root APK. |
| `./android/bundle.ps1` | Builds and validates `release/android/Crownvale-unsigned.aab` without accessing signing credentials. |
| `./android/bundle.ps1 -CheckUniversal` | Also converts the AAB to an APK in `android/.build/bundle/` with the local debug signer, then verifies it. Run the APK build first. |

Run tests and builds separately so they do not reuse the same working files at once. The APK and bundle share the same manifest, resources, Java source and `web/` assets. The CLI follows the [Android bundle build procedure](https://developer.android.com/build/building-cmdline) and uses [bundletool](https://developer.android.com/tools/bundletool). `build.ps1:36-54` checks the APK signature, alignment, launcher, SDK range, version and absence of permissions. For an existing root APK it checks signing certificate continuity. `build.ps1:110-126` validates the bundle and optionally converts it. `build.ps1:139-164` checks the DEX and compares archived assets against source files.

The project targets **Android 16, API 36** and supports Android 8, API 26 or later, with OpenGL ES 3.0 and a current Android System WebView. The installed compile platform is API 34. Both output manifests declare target 36. See `AndroidManifest.xml:2-16`. Google's [target API requirement](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en-en) for new phone games and updates is API 36 from August 31, 2026.

## Verification evidence

See [18.10 QA](../qa/Review-18.10.md) for application version 18.10, code 42. The project preserves the test signing identity, asset origin and save key. A v1 backup is retained during migration and Settings > Your save can export or restore a kingdom locally. No keystore is shipped in the source ZIP.

Offline error dialogs display an error code, Android API and WebView version. CV01 indicates an unavailable WebView. CV02 and CV03 identify main page load errors. CV04 means the startup hook is missing. CV05 and CV06 identify renderer crashes and process eviction. Retry recreates the activity without clearing storage. See `RealmActivity.java:109-165`.

## Remaining release gates

1. Run an in-place APK update over version 1.0 with a saved kingdom. Test cold starts in airplane mode, portrait and landscape rotation around a cutout, sound after the first gesture, touch movement, Back in menus, Stay, Exit, interruption during a hunt, process recovery and reload. Include an API 36 device and a lower-end supported phone. Record frame times and check that upgrades preserve inventory and construction.
2. Keep `android/debug.keystore` private. Exclude it and `android/.build/` from shared archives. A debug build and a differently signed Play build cannot update each other in place. Uninstalling or clearing data removes local saves. Plan migration before switching installation channels.
3. Confirm package availability and version code in Play Console. The owner must configure [Play App Signing and the upload key](https://developer.android.com/studio/publish/app-signing) and sign the staging AAB privately. Keep signing material outside source control.
4. Complete Play Console store listing, content rating, audience and policy declarations, including the [Data safety form and privacy policy](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en). Check the actual build and distribution configuration before declaring its data handling.
5. Check account eligibility. For [personal accounts created after November 13, 2023](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en), Google requires a closed test with at least 12 testers continuously opted in for at least 14 days before applying for production access.
