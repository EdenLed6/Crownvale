# Crownvale 25.0 | Wall guards

## Player route

1. Tap a [wall in town](evidence/25.0/def25-choose.png) or choose **Wall guards** at [Highkeep](evidence/25.0/def25-keep.png). Building taps have priority where objects overlap. Only walls in the keep's battlefield are eligible. [City tap](../web/game.js#L897-L901) and [picker](../web/guard250.js#L36-L54).
2. Tap a segment on the map or use the two arrows for closely spaced segments. The gold ring previews attack reach. **Post Aster** puts her on that wall. The [initial on the wall](evidence/25.0/def25-placed.png) and Recall action confirm the post. Choose another segment to move either guard directly. [Map](../web/guard250.js#L55-L115) and [actions](../web/guard250.js#L116-L143).
3. Start a defense. The [gold ring on the battlefield](evidence/25.0/def25-range.png) shows the same 2.5 tile radius. An [eight-point hit](evidence/25.0/def25-strike.png) shows the actual health removed. A shield or the target's remaining health may reduce it. A destroyed section loses its guard for that siege. [Reach](../web/assault16.js#L114) and [attacks](../web/assault16.js#L379-L389).

## Design and limits

- Aster and Dane are two dedicated pikemen. They do not spend tower archers or civilian labor. Each deals 8 base damage with a 1.55 second cooldown. Their orders take effect when the next [siege is created](../web/assault16.js#L167-L171). An existing saved battle keeps its original forces.
- Until the player chooses posts, up to two walls next to gates are automatically covered. Without eligible gates, both guards are available. Manual posts use coordinates. A missing wall gives no cover. A replacement at that tile can reactivate its post if the guard has not moved. [Default and saved posts](../web/guard250.js#L2-L34).
- The diagram follows north, independent of camera rotation. On dense layouts the arrows are the precise alternative to tapping a small segment. The 3D figures are stationary. The screenshots use controlled scenarios. These checks do not establish natural difficulty, first-time comprehension or physical device performance.

## Review and verification

- `node tests/guard250.cjs` first failed because the wall tap produced no picker. Follow-up checks caught a clipped attack circle, pointer interception by its artwork, and generic keyboard labels. The [expanded regression](../tests/guard250.cjs) passed. It covers tap, hover, keyboard focus, Tab, Escape, reload, duplicate posts, removal, stale input, legacy gates, a single wall, paused battle, and live damage against a controlled raider. Damage was 8 in reach, 0 out of reach, 0 at an unguarded post, and 0 after destruction.
- Checked [320 portrait](evidence/25.0/def25-wall320.png), [412 portrait](evidence/25.0/def25-wall412.png), [568 landscape](evidence/25.0/def25-wall568.png) and [640 landscape](evidence/25.0/def25-wall640.png) in Chromium mobile emulation. Verified usable controls at least 44 CSS pixels across and high.
- Adjacent checks passed during integration with `node tests/<name>.cjs` for `guard240`, `guard239`, `guard229`, `front16`, `assault16`, `art16`, `defense1810` and `focus17`.
