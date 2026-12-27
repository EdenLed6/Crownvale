# Crownvale 16 city siege and construction rendering

## Reproduce

From the repository root with Node, Playwright and Chrome available, run `node tests/art16.cjs`. Set `ART16_DIR` to an existing folder to capture the five battlefield views. The test uses a disposable browser profile. It starts the drill through the same action router as the game and freezes time for deterministic scene inspections. The wall, repair, gate destruction and construction cases inject fixture data.

## Results

- `node tests/art16.cjs` passed in Chrome with SwiftShader. Checked Highkeep, allies and enemy entry points across 12 assault openings at 320x568, 412x915 and 640x320. Verified ground projection, drag direction and center reset. The default battle view rotates to put invaders above town in portrait and to its left in landscape (`web/assaultArt16.js:16`).
- Inspected the staging, marching, wall, compact landscape and construction images. Checks cover unit rings, gate lift, rubble, arrows, damaged structures, repair tool indicators, the active worksite, an idle crew, hidden editing overlays and completed site cleanup (`web/assaultArt16.js:187,280,311,340,390,444`).
- One captured run recorded 35, 36, 36, 44 and 70 draw calls respectively. Geometry counts after three equal battlefield rebuilds were 43, 43 and 43 (`web/world.js:628,641`). Detail settings and cache state affect these counts.
- `node tests/life22.cjs`, `node tests/edges27.cjs`, `node tests/render26.cjs`, `node tests/performance.cjs`, `node tests/sound42.cjs` and `node tests/travel-load29.cjs` all exited 0. Coverage includes city editing, cache parity, resolution recovery, camera changes and mounted travel.

## Scope

A software GPU cannot establish phone frame rate, thermal behavior, touch latency or device-specific inset handling. Camera assertions cover the initial formations. The scripted tests do not establish balance or human play duration. On a physical device, check rotation while zoomed, a large town under attack, worker animation after resume, and the visibility of units beside tall roofs.
