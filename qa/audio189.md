# City sound review for 18.9

## What to listen for

Open town and tap a control. A fresh game uses Music 58, Ambience 48 and Effects 55. A saved mix takes precedence, including a muted Music slider. In Settings turn off Music and Effects briefly to isolate the town. Listen for birds and wind. With seven buildings or a production assignment, listen for walking, workshop tools and objects being handled. Restore Music to hear the two existing medieval instrumentals alternate. A town celebration can start the pair in the other order.

- Removed the old market recording from the build and the asset list. Its 17.9 source remains in Git history. A separate Sound generation attempt could not save its output. No generated file was used.
- [Courtyard mix](../web/audio.js#L50-L73) uses only the existing valley and metal recordings. The internal buffer name timber now refers to a 37-second stereo arrangement made in memory. No dialogue or crowd chatter is added. [Market conditions](../web/audio.js#L126-L142).
- [Music rotation](../web/audio.js#L156-L183) starts the next original town piece when the current one ends. The old gap could leave town quiet for minutes. Travel, battle and results retain separate music. [Persistent sliders](../web/audio.js#L290-L300).

## Verification

- Listened to the original source segments and a 14-second isolated render of the new town layers. This is a subjective review with limited coverage.
- `node tools/listen189.cjs` measured both buses in Chrome through 98 seconds of natural playback. [Ferry, festival, ferry](evidence/18.9/listen.txt).
- `node tests/audio28.cjs --meter` measured four full-volume scenes. Zero measured ambient dropouts and peaks from 0.367 to 0.448. Fault injection, 25 scene selections, pause and mute passed. [Measurements](evidence/18.9/meter.txt).
- `node tests/sound189.cjs` asserts track transitions, return from victory, one work loop, nonzero samples, independent levels and no request for the old recording. `node tests/sound21.cjs` checks embedded and offline cache playback, including the exact new duration.
- The emulator ran without host audio. Real speakers, headphones, calls, Bluetooth routing and fatigue from a repeating pair of tracks need phone sessions. Distribution rights review remains open.
