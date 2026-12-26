# Crownvale 1.2 | Android acceptance run

**Pass on one Android 16 virtual phone.** Physical GPU performance, thermal limits, real cutouts, audio and other WebView versions remain untested.

- Headless Android emulator 37.3.10, API 36 x86_64, Pixel 5 profile, 1080 x 2340, 440 dpi, SwiftShader, WebView 133.0.6943.137.
- Package games.crownvale.realm. Test APK SHA-256 FEC598F9DBD5E6A363C06005CC5B183108EA25DF525B4D06C4F3C71E118109CF.
- Commands below assume this is the only connected emulator. The test used the explicit device selector `-s emulator-5584`. Use an isolated test profile.

| Check | Observed | Evidence |
| --- | --- | --- |
| Install 1.1, place a sawmill and claim the reward | Level 2, chapter 2, 86 wood, 69 stone, 60 food and 37 coins | [Before](v11-saved.png) |
| Background the app, enable airplane mode, install 1.2 in place and cold launch | Installer returned Success. Code 3, version 1.2. Same level, chapter, resources and sawmill | [After](v12-upgrade.png) |
| Open Adventure, Beyond the walls, Gloamwood | All three lands available, later dungeons locked | [Adventure](v12-adventure.png), [Lands](v12-lands.png), [Brief](v12-brief.png) |
| Tap the first lost light | Walked to the marker. Count advanced from 0/3 to 1/3. Next bearing changed from NW to NE | [Before](v12-gloamwood.png), [After](v12-wisp.png) |
| Home, force-stop, cold launch with airplane mode still enabled | Reopened at 1/3 lights, 14% mapped, 6.6 m sight. Journal shows the haul and offers Resume | [Recovery](v12-restored.png) |
| Resume, rotate to landscape, tap Scout, press Android Back | 18% mapped. Journal opens. A swipe exposes both Resume and Return to town | [Rotation](v12-landscape.png), [Movement](v12-scout.png), [Back](v12-back.png), [Scroll](v12-scroll.png) |

## Key commands

```powershell
adb shell input keyevent 3
adb shell cmd connectivity airplane-mode enable
adb install -r Crownvale.apk
adb shell dumpsys package games.crownvale.realm | Select-String 'versionName|versionCode='
adb shell am start -W -n games.crownvale.realm/.RealmActivity
# Enter Gloamwood and collect one light.
adb shell input keyevent 3
adb shell am force-stop games.crownvale.realm
adb shell am start -W -n games.crownvale.realm/.RealmActivity
adb shell cmd connectivity airplane-mode
# Resume and check the current objective.
adb shell wm user-rotation lock 1
# Tap Scout, then open the journal.
adb shell input keyevent 4
adb shell wm user-rotation free
adb shell cmd connectivity airplane-mode disable
```

## Scope

The three complete journeys and the full campaign were played by automated controls in Chrome. See [verification.log](verification.log) lines 6-33. The Android emulator check covered the upgrade, field navigation, interruption, resume, rotation and journal. No performance claim follows from the emulator launch times.
