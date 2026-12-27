# 20.9 | Street fairs

## First visit

1. Open Highkeep or Bazaar, keep Upgrade selected and expand **Street fairs**. [The first bid](evidence/20.9/city-route.png) pits Perrin's bread for families against Nessa's gold from a dawn sale. Choose a portrait. [Arrow buttons](evidence/20.9/city-district.png) browse other districts in place.
2. Win at three different destinations. The [route preview](evidence/20.9/city-preview.png) identifies the trade bonus or shows that delivery already happened. Dungeon wins, wild regions and frontier surface clears count. No reward for a failed run, repeated site, hunt, cave, trial or saga. A different bid can take priority without erasing a paused delivery list.
3. The third delivery brings 25 XP and [a street celebration](evidence/20.9/city-festival.png). Visit a [host](evidence/20.9/city-guest.png). Support the other household for the next three deliveries to form a lasting partnership.
4. Each relationship needs both buildings within seven tiles, like district pairs. A supplying building within seven tiles of both adds one unit per win. A chosen resident at Friend or Kin adds one and a partnership adds one more. Prices reflect the current layout. Moving the pair apart suspends supply. Reconnecting resumes it. No offline penalty or automatic spending.

[Disputes, validation and rewards](../web/city209.js#L4-L69) · [Building interface](../web/city209.js#L70-L117) · [World preview](../web/city209.js#L237) · [Return](../web/citizens190.js#L103-L123)

## Living town

The two participants get priority in town, including battery saver. They walk opposite ends of a legal path, stop and exchange goods, then dance at a feast. A bounded search on the walking grid avoids buildings, water, trees, gates, bridges and walls. If no direct procession fits, the participants use ordinary local routines when possible. District production measures proximity, independent of the ceremonial path.

Four shifts run on active play time. Interior light, named activities, body language at stops and family banners change. A selected trade can override a participant's ordinary shift. Existing reduced motion and edit mode apply. The architecture and decorations share a baked draw. Interiors remain illustrated.

[Procession](../web/city209.js#L120-L190) · [Shifts](../web/city209.js#L192-L235) · [Scene integration](../web/citizens190.js#L221-L303)

## Evidence and limits

- `node tests/city209.cjs` failed against the old building card with zero street bids. A later red check caught the missing trade preview. Both passed after integration. The route badge gained an explicit Trade label after visual review.
- Chrome touch emulation exercised Highkeep, choosing a bid, save reload at Bazaar, the world preview, another bid and the neighboring district. Four viewports across 12 districts checked widths and minimum 44 px button dimensions. The progression fixture invokes return logic directly. It covered 72 distinct payments across 24 bids, the seven-tile boundary, switching and resuming, incorrect returns, invalid save state, supply and friendship gains, four shifts, path blockage, celebrations and editor visibility.
- Adjacent source tests passed for citizens190, town179, life179, industry174, atlas175, journal161, trips17, perf174, life22, render17 and render1810. The ordinary pan fixture measured 56,252 triangles, 60 draws and zero GL errors. It does not time a parade on a physical phone.
- Twelve authored disputes share one trade rule. The payment count is a test dimension. It does not represent unique adventures. Check if players discover the expandable card without instructions and whether they value the friendship premium over gold in a developed town.
