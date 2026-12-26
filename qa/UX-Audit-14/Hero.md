# Hero, gear, crafting, training and research | Crownvale 14.0

**Stop release for H.01.** A normal salvage confirmation can invalidate the newest save. The biggest clarity win after that is to show a single selected item and a single matching action. A player looking at a rune can currently spend resources on a ring.

**Evidence.** 60 new captures from isolated touch-enabled Chrome running the staged 14.0 web assets. H01 through H10 start from a fresh kingdom. H11 onward use a progression fixture with a Smithy, Barracks, Academy, Alchemist, stock, chapter and victory progress. Relic ownership, district stock and a recipe research chain were staged separately. The purchases, equipment changes, tab transitions, salvage and subsequent checks described below used the running game. This deliberately separates eligibility from interaction testing. Some scroll positions were set directly for inspection. Portrait 360 x 780 except H43 and H54 through H56 at 320 x 568. The labels below match the English game.

**Reading the evidence.** Each H-number links to a phone capture. Observations and measured outcomes describe this run. Risks and proposed behavior are design judgments. Code-only observations are labeled. P0 means blocked or irreversible harm, P1 a misleading action, P2 friction and P3 polish. No APK changes, personal save access, live Android hardware, interviews, motor accessibility study, timed progression or long-term enjoyment measurement.

## 1. Protect crafted items and progress

![H45](frames/H45-masterwork.png)

### H.01 | P0 | Salvaging a Masterwork rolls back later progress

**Observed.** Forge Tanner's Edge, earn its Greenwake Masterwork from the Orchard and leave it unworn. [H39](frames/H39-forged.png) shows it in the bag. The Smithy shows the star and +2 stamina/s, then offers Salvage for one ember [H45](frames/H45-masterwork.png). The confirmation [H46](frames/H46-masterconfirm.png) looks like the ordinary sword's [H29](frames/H29-salvage.png). On the isolated test save I tapped the red confirmation. The bag changed from IDs 10 and 0 to just 10. The master record still referenced 0. Both the running state and serialized primary failed validation. Reading the save returned the earlier bag containing both items. The regular confirmation is a good safeguard for ordinary items, but does not protect this case.

**Why.** The operation guards equipped kits and removes the item. The Masterwork validator requires every referenced item to remain in the bag. The save path writes the new primary, then the next read rejects it and searches older checkpoints. [web/hero.js:234](./web/hero.js#L234) [web/hero.js:741](./web/hero.js#L741) [web/wards7.js:21](./web/wards7.js#L21) [web/rules.js:219](./web/rules.js#L219) [web/archive.js:17](./web/archive.js#L17) [web/archive.js:41](./web/archive.js#L41) [web/archive.js:60](./web/archive.js#L60)

**Fix.** Protect Masterworks at both the action boundary and UI. Replace Salvage with a shield and **Masterwork protected**. Validate before replacing a working checkpoint. For already affected saves, restore the missing referenced piece conservatively in a copy, retain the raw original, validate the repaired copy and surface recovery. Avoid guessing lost enhancements. Resolve any compensation separately.

**Pass.** Test every Masterwork worn and unworn across three kits, including a direct action request. No materials change on rejection. Then earn gold, save twice, restart and recover exactly the latest valid balance and gear. Ordinary unworn gear must remain salvageable. Include an already-invalid primary with and without a backup.

**Independent reproduction.** Run the following expression in an isolated instance of the 14.0 game after startup. It constructs a fresh test kingdom and a private memory store. It neither reads nor writes player storage. The +7 simulates later progress, after salvage.

```js
(() => {
  const s = fresh()
  s.town.push({t:'forge',x:6,z:-3,l:4,at:Date.now()})
  s.gold = 100
  s.steel = 20
  s.wards7 = {day:4,stock:[12,0,0,0,0],lots:[
    {job:0,folk:1,short:0,streak:1,since:0,star:1,aid:false},...Array(8).fill(null)
  ]}
  const m = new Map()
  const store = {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}
  const forged = masterSmith7(s,0)
  const before = checkSave(s)
  storeKingdom(store,'test',s)
  const salvaged = heroChange(s,'break',0)
  storeKingdom(store,'test',s)
  s.gold += 7
  storeKingdom(store,'test',s)
  const recovered = readKingdom(store,'test')
  return {forged,before,salvaged,after:checkSave(s),gold:s.gold,recovered:recovered.gold,items:recovered.hero.bag}
})()
```

The run returned `forged=true, before=true, salvaged=true, after=false, gold=87, recovered=80, items=[{id:0,gem:-1,enchant:-1}]`. The separate UI test used the real click path. The memory test isolates the cause from browser storage, unrelated late-game systems and visual layout.

## 2. First visit and the path from a new item to a working loadout

![H01](frames/H01-bag.png)

### H.02 | P1 | Am I already wearing armor?

The illustrated character and eight named targets give a clear body layout [H01](frames/H01-bag.png). Weapon opens **Empty** [H02](frames/H02-empty-slot.png) despite the sword in hand. Later the comparison calls it **Starter blade** [H17](frames/H17-quick.png). The same body carries a helmet beside a dim Helm slot. The starter appearance teaches the player to distrust the visible gear. [web/hero.js:555](./web/hero.js#L555) [web/hero.js:593](./web/hero.js#L593) [web/hero.js:630](./web/hero.js#L630) [web/gear4.js:281](./web/gear4.js#L281)

**Change.** Label the basic weapon **Starter**. Use a thin outline for cosmetic starter pieces, solid icons for items with stats and a small plus only for an available replacement. Offer one sentence on an empty slot naming the source. **Pass.** A first-time player can say which weapon is in use and which pieces can be replaced from the first two screens.

### H.03 | P1 | The flame changes units

Hero shows a flame beside 58 [H16](frames/H16-bag.png). Opening the bow shows a flame beside **Stamina 100** [H17](frames/H17-quick.png). Smithy shows **58 embers** and **Stamina 106** on the same item [H26](frames/H26-enhance.png). The values are sound in context. The repeated symbol makes a permanent purchase look like an energy cost. [web/hero.js:510](./web/hero.js#L510) [web/hero.js:626](./web/hero.js#L626) [web/hero.js:659](./web/hero.js#L659)

**Change.** Reserve the flame for embers. Use a lightning bolt for stamina across Hero, Arts and combat. Keep the small stat names visible until the player can recognize them. **Pass.** Ask which pool pays for a socket and which replenishes during battle. Check both before and after a purchase.

### H.04 | P1 | The preview looks equipped and the success action becomes its opposite

Craft's paired close-up and dressed model are worth preserving [H14](frames/H14-ready-bow.png). Both the pending and completed views label the model **On hero** [H15](frames/H15-crafted.png). Hero still has the sword [H16](frames/H16-bag.png). **Equip Gull Bow** opens another comparison [H17](frames/H17-quick.png). Confirming replaces the main action with **Remove** and reverses the stat deltas [H18](frames/H18-worn.png). A second tap risks undoing the change. The return screen [H19](frames/H19-kit.png) finally makes the result unambiguous. [web/atelier12.js:288](./web/atelier12.js#L288) [web/hero.js:564](./web/hero.js#L564) [web/hero.js:739](./web/hero.js#L739) [web/hero.js:618](./web/hero.js#L618) [web/hero.js:233](./web/hero.js#L233)

**Change.** Use **Try-on**, **In bag**, then **Compare bow**. Keep the current kit visible before committing. Show **Worn · Kit 1** as a stable success state, with Remove as a separate small action. Keep crafting and equipping in their respective screens. **Pass.** Craft, close, equip and double-tap the old action position. Kit 1 retains the bow, 6.5 m reach and the correct portrait. No unsolicited navigation.

![H17](frames/H17-quick.png)

### H.05 | P1 | Switching kits looks like filtering a list

Kit 1 has a bow and two fitted relics [H23](frames/H23-pair.png). Selecting Kit 2 immediately changes the character, power and life [H40](frames/H40-emptykit.png). The two owned relics remain available but zero are fitted. The tabs carry only numbers. The player gets no preview of what will travel. [web/hero.js:553](./web/hero.js#L553) [web/combat42.js:19](./web/combat42.js#L19) [web/craft6.js:67](./web/craft6.js#L67) [web/hero.js:699](./web/hero.js#L699)

**Change.** Put a weapon silhouette and a persistent active check on each kit. Empty kits get a starter icon. Give the active kit one compact line showing filled Arts, relics and runes. Offer Undo on switch. **Pass.** Switch to an empty kit and back. All item and ability assignments survive. A player can identify the traveling kit without touching a tab.

### H.06 | P2 | Inventory, favorites and Masterwork status disappear between views

**All gear** [H41](frames/H41-all.png) and the Weapon list after favoriting Tanner's Edge [H52](frames/H52-favorites.png) show the same generic Hero title, a map icon for search, rarity numerals and **Owned**. The gold edge offers weak context. Back at the rack a star denotes Masterwork [H53](frames/H53-return.png). The favorite action also uses a star. **Supplies** sits after the optional lists [H22](frames/H22-supplies.png). Its heading counts tonics while the expanded strip shows selected materials. [web/hero.js:572](./web/hero.js#L572) [web/hero.js:578](./web/hero.js#L578) [web/hero.js:587](./web/hero.js#L587) [web/gear4.js:296](./web/gear4.js#L296) [web/shell9.js:67](./web/shell9.js#L67)

**Change.** Name the list **Weapons** or **All gear**, use a lens, label the first rarity filter **All**, keep a hollow or filled heart for favorites and a crest for Masterworks. Use a compact supplies strip near the rack with the tonic count and expand for stock. **Pass.** Favorite an ordinary item next to a Masterwork and identify both independently. Find tonic quantity without opening Paths or scrolling through optional skills.

## 3. Optional specialization, relics and weapon growth

![H23](frames/H23-pair.png)

### H.07 | P2 | Optional skills hides two different choices

[H21](frames/H21-calling.png) and [H22](frames/H22-supplies.png) reveal a long list of professions inside Optional skills. [H42](frames/H42-heirloom.png) mixes unlocked effects and unlock conditions in the same position, using a small dot versus a plus. **Defeat the Pale King** is a useful clue. The reward is invisible until the condition is met. [web/campaign5.js:100](./web/campaign5.js#L100) [web/campaign5.js:106](./web/campaign5.js#L106)

**Change.** Keep Paths and Heirlooms visible as separate compact rows with capacity and equipped icons. Show one-line effect first and the lock clue beneath the selected item. Do not add a route to the objective. **Pass.** On a locked heirloom the player can name both the intended effect and the source. Selecting a second path or replacing one shows the resulting pair.

### H.08 | P2 | Weapon Training, rank and awakening look unrelated

[H20](frames/H20-training.png) does explain how to earn a mark and offers a meaningful choice at three. It also presents two dimmed named buttons before the first mark. Code review found nine late patterns use the same weapon-family progress at 24 or 48 marks. Their individual badge explains the weapon type, but the early training strip only shows its next threshold. [web/shell9.js:37](./web/shell9.js#L37) [web/shell9.js:41](./web/shell9.js#L41) [web/regalia13.js:14](./web/regalia13.js#L14) [web/regalia13.js:19](./web/regalia13.js#L19)

**Change.** Call this **Bow mastery**, show three pips and one action phrase **Win a fight, finish the trip**. Reveal the choice at three with the existing free-switch cue. When a relevant weapon is owned, show its awakening marker on that same track. **Pass.** Each trip receipt explains earned marks. Swapping bows keeps the same count and switching families makes the change explicit.

### H.09 | P2 | Two slots compete with a twenty-piece encyclopedia

The first empty relic list [H03](frames/H03-relics.png) occupies 1,807 CSS px of scroll content in a 748 px card. The strongest part is visible after fitting a pair [H23](frames/H23-pair.png). **Always +16 life** and **Counter** constitute an understandable trade. Removing a piece also resets the pair mode. [web/combat42.js:42](./web/combat42.js#L42) [web/combat42.js:106](./web/combat42.js#L106) [web/combat42.js:123](./web/combat42.js#L123)

**Change.** Put owned pieces and matching partners first. Fold the remaining families into **Discoveries**. Show each locked target with its location and next risk requirement. Preview the lost bonus beside a removal action. **Pass.** With zero, one and two matching pieces, find the next useful action in the first viewport. Removing either piece visibly deactivates the previous mode.

## 4. Craft book, recipes and workshop actions

![H05](frames/H05-bows.png)

### H.10 | P1 | Ready looks selected when it is off

[H04](frames/H04-craft.png) opens with a tick on Ready beside locked recipes. [H05](frames/H05-bows.png) shows bow results that need a Smithy and materials. Tapping Ready produces both **No matching recipes · Show all** and **Hidden by Ready · Clear filters** [H06](frames/H06-ready.png). The empty state sounds like a failed search. Show all clears the search and category as well. [web/hall.js:303](./web/hall.js#L303) [web/hall.js:319](./web/hall.js#L319) [web/hall.js:362](./web/hall.js#L362) [web/hall.js:370](./web/hall.js#L370) [web/hall.js:378](./web/hall.js#L378)

**Change.** Use an empty checkbox when off, a filled tick when on and an actual eligible count. Replace both recovery controls with **Show locked bows** when the query matched but availability filtered it out. **Pass.** Search bow, toggle Ready with zero results, recover the same bows and preserve Arms and the query. An unknown spelling has a distinct no-match state.

### H.11 | P2 | Too many prerequisites are split between scrolling areas

The Craft book does show ingredients, their actual stock and a source for the first missing material. For the bow [H05](frames/H05-bows.png), Build Smithy anchors the bottom and the rest of the detail must compete with the close-up. For medicine [H07](frames/H07-gated.png), the Alchemist and specific research are separate gates. At 320 x 568 [H43](frames/H43-short.png) and 360 x 780 [H44](frames/H44-medicine.png) the research-only gate survives, but the taller layout places a large empty gap between choice and price. [web/hall.js:275](./web/hall.js#L275) [web/hall.js:287](./web/hall.js#L287) [web/hall.js:293](./web/hall.js#L293)

**Change.** Stack the selected recipe and its requirements directly below a short result list. Show a row of blocker chips with facility, research and missing material counts. Expand the selected chip in place. Let the player discover the material location from one clue. **Pass.** On both sizes the player can see which blockers remain without discovering a second scroll area. No title or action implies a purchase is available.

### H.12 | P2 | Pin, favorite and quantity overlap

The recipe's plus-numerals, the row of 1, 5 and Max, the star and Pin compete for the same small area [H43](frames/H43-short.png). Pin adds a truncated project title [H47](frames/H47-pin.png). Favoriting adds a second star to the toolbar [H48](frames/H48-favorites.png). For five batches [H49](frames/H49-batch.png), the description still says +1 while the bottom action correctly says +5. The receipt and **Plan another** [H50](frames/H50-tonics.png) are good protection against a repeat spend. [web/economy10.js:140](./web/economy10.js#L140) [web/economy10.js:147](./web/economy10.js#L147) [web/hall.js:289](./web/hall.js#L289) [web/hall.js:377](./web/hall.js#L377)

**Change.** Name tiers by yield, use a single quantity stepper, show **5 batches = 5 tonics** beside the total price, and disable the whole quantity control when blocked. Use a heart for favorites and a bookmark for one active project. **Pass.** Compare one batch at tier 3 with three batches at tier 1. Predict output and costs correctly, then confirm once and see the resulting stock. Star filtering must preserve a separate pinned project.

### H.13 | P1 | A navigation chevron immediately spends ingredients

[H59](frames/H59-alchemy.png) shows the Alchemist with eight tonics. **Brew** visibly costs food and gold. The researched recipe below ends in a chevron. Tapping it once consumed three timber and six food, raised stock to nine and put a transient receipt across the row [H60](frames/H60-convert.png). The alternative recipe is valuable. The chevron is dangerous in a game where similar marks open details. [web/hall.js:226](./web/hall.js#L226) [web/domain-ui.js:210](./web/domain-ui.js#L210)

**Change.** Show two ways to produce one tonic in matching rows with explicit costs and **Brew 1**. Keep row taps for preview. Use the same recipe name and icon in Craft. **Pass.** Preview each method without spending, then brew and verify exactly the advertised inputs are deducted and the local count increments once.

![H59](frames/H59-alchemy.png)

## 5. Smithy, modifications, runes and Masterworks

![H26](frames/H26-enhance.png)

### H.14 | P1 | Shared upgrades look like individual equipment

**Steel sword** and **Mail coat** show appealing stat changes [H24](frames/H24-smith.png). The Craft version [H04](frames/H04-craft.png) includes **All kits**, while the Smithy shows two generic Forge buttons. **Patterns** leads to distinct wearable items [H28](frames/H28-make.png). A player could expect a steel sword to appear next to the bow in All gear. [web/hall.js:206](./web/hall.js#L206) [web/gear4.js:281](./web/gear4.js#L281) [web/hero.js:228](./web/hero.js#L228)

**Change.** Call Basics **Shared gear** for blade and coat with an all-kits icon. Name the wearable tab **Equipment**. Use **Upgrade blade** and **Forge Tanner's Edge**. Keep picks and ingots under a labeled materials subsection. **Pass.** With a bow worn, explain what will enter the bag and what will affect all kits before spending.

### H.15 | P2 | Browsing a workshop feels like scanning a ledger

[H25](frames/H25-catalog.png) measured 9,635 CSS px of content in a 748 px card. All / Owned / Forge sits below a second Forge tab. Tiny item thumbnails and rarity numerals make a shield hard to find. The selected item's inspection [H28](frames/H28-make.png) shows a useful dressed model, but users first need to find it. At the bottom of Basics [H51](frames/H51-smelt.png), **Foundry · 78 ingots** sits over **All · 0**. Those numbers describe stock and possible production. [web/hero.js:586](./web/hero.js#L586) [web/hero.js:590](./web/hero.js#L590) [web/hall.js:207](./web/hall.js#L207) [web/hall.js:212](./web/hall.js#L212)

**Change.** Add slot filters using the Hero silhouettes, label the last ownership filter **Unowned**, keep the search and offer a clear active-filter chip. Display **78 held** and **Need 3 ore** in place of a zero-production action. **Pass.** Find an unowned shield or a bow without typing and explain why smelting is blocked without opening another screen.

### H.16 | P1 | Socket and enchant spend immediately while the comparison shows removal

A worn Gull Bow [H26](frames/H26-enhance.png) shows power 23 to 20 and reach 6.5 to 2.24. Ruby and Quick appear as selectable tiles. I tapped each. Embers fell 58 to 53 and power rose to 25 [H27](frames/H27-enchanted.png). The comparison still forecasts removing the bow. Another choice in the same category overwrites the previous modifier and charges again. Kit protection against salvage is useful. [web/hero.js:237](./web/hero.js#L237) [web/hero.js:622](./web/hero.js#L622) [web/hero.js:659](./web/hero.js#L659) [web/hero.js:667](./web/hero.js#L667)

**Change.** In the workshop compare the current item against the proposed enhancement. Highlight the tile for a free preview. Show **Replace Ruby with Pearl · 2 embers** before spending, with a current-to-next stat delta. **Pass.** Inspect all options without spending. Apply once, see one deduction, and identify which kits now inherit the change.

### H.17 | P1 | Selecting a rune leaves a different purchase active

![H36](frames/H36-rune.png)

[H36](frames/H36-rune.png) shows **Sun shard** and checked locations. The most prominent action is **Forge · Spring Band** with a ring preview. The rune's own action is inside the scrollable upper area. After forging and fitting the rune [H37](frames/H37-fitted.png), capacity changes to 1/2, the same ring remains selected below and the forge button remains active. The same collision affects Kiln Bow [H38](frames/H38-master.png) and Greenwake [H39](frames/H39-forged.png). A real cost was attached to the unrelated action. I did not deliberately purchase the wrong item. [web/hall.js:377](./web/hall.js#L377) [web/hall.js:384](./web/hall.js#L384) [web/craft6.js:61](./web/craft6.js#L61) [web/wards7.js:222](./web/wards7.js#L222)

**Change.** Let every selection own the entire detail panel. Opening Runes or Masterworks temporarily replaces normal recipe details. Pin exactly one named action for the current selection. Closing restores the previous recipe and scroll position. **Pass.** For every rune and every Masterwork, the only visible primary purchase names the selected output. A blocked choice cannot purchase anything else. Test short phones and returning from a successful purchase.

### H.18 | P1 | Rune prerequisites and Masterwork pairs speak different languages

The rune selector uses familiar icons with new meanings [H36](frames/H36-rune.png). **Win both relics** checks two region wins in code, while the Hero relic screen also has its own paired collection. The Masterwork asks for a district star, stock and a Smithy level. Its worn pair bonus is a further condition beyond ownership [H39](frames/H39-forged.png). [web/craft6.js:25](./web/craft6.js#L25) [web/craft6.js:66](./web/craft6.js#L66) [web/wards7.js:193](./web/wards7.js#L193) [web/wards7.js:212](./web/wards7.js#L212) [web/wards7.js:230](./web/wards7.js#L230)

**Change.** Keep the two location checks and call them **Win at both sites**. Show kit sockets with the equipped rune symbols. For Masterworks, use a workshop crest, district star progress and two linked equipment slots. Show **In bag** separately from **Pair active**. **Pass.** A player can distinguish two site wins from two equipped relics and can predict when a +50% pair effect activates. Verify matching ownership across separate kits does not imply a live set.

## 6. Barracks, talents and abilities

![H31](frames/H31-skills.png)

### H.19 | P1 | Two neighboring screens disagree about available points

In the same staged kingdom Training reads **Hero 1 · 0 points · Next point in 45 XP** [H30](frames/H30-drill.png). Talents immediately reads **11 free** [H31](frames/H31-skills.png). These are separate currencies. Training uses hero levels plus food and gold. Talents use a first mark and wins. The fixture intentionally isolates the two systems, so the exact gap is illustrative. [web/progress.js:8](./web/progress.js#L8) [web/progress.js:17](./web/progress.js#L17) [web/hero.js:111](./web/hero.js#L111) [web/hero.js:687](./web/hero.js#L687)

**Change.** Use a helmet for **Level points** and a medal for **Victory points**. Keep their next earning conditions beside the balances, including positive balances. Distinguish these from weapon mastery. **Pass.** When training is locked and a talent is available, identify why, make one purchase and see just the appropriate balance fall.

### H.20 | P2 | A talent tree hides its branch names and action type

The selected node and its price are visible before learning [H31](frames/H31-skills.png). Six schools are represented by icons, with no visible selected school name. The root repeats in the detail and graph. **Active** and a dot replace the combat effect and lock condition on several nodes [H32](frames/H32-tier.png). [web/hero.js:680](./web/hero.js#L680) [web/hero.js:683](./web/hero.js#L683) [web/hero.js:689](./web/hero.js#L689)

**Change.** Put the selected school name beside its symbol. Use a lightning badge for an active skill, a small lock for unmet prerequisites, and a check for learned skills. On selection highlight the path and show a brief combat effect. **Pass.** Find Riposte from an untrained tree, identify the prerequisites before spending, learn it and see its assigned slot or a clear unassigned state if full.

### H.21 | P1 | Choosing a previously bound Art silently swaps two controls

[H33](frames/H33-bar.png) shows Parry in slot 1 and Riposte in 3. Tapping the Riposte row for slot 1 also moves Parry to 3 [H34](frames/H34-swap.png). The first two Arts already occupy the bar and a learned Art can automatically occupy an empty slot. The visual cost and cooldown readouts are useful. **+ 4** reads like adding four rather than opening the fourth slot. [web/hero.js:220](./web/hero.js#L220) [web/hero.js:224](./web/hero.js#L224) [web/hero.js:706](./web/hero.js#L706)

**Change.** Show numbered slots in combat order. Indicate **Swap 1 ↔ 3** before a swap and flash both changed slots after it. Make an empty slot a dotted outline with its number. Distinguish stamina cost from cooldown with consistent icons. **Pass.** Predict all four button assignments after adding, clearing and swapping. Verify another kit remains unchanged.

### H.22 | P1 | Retrain has a wider effect than the selected kit

[H35](frames/H35-refund.png) warns **Refund talents and clear all art slots?** for five coins. The operation actually restores Parry and Charge, removes the rest of the bar in every kit and clears all talents. The confirm step is the right place to show the actual scope. This consequence was traced in code, the destructive action was not confirmed here. [web/hero.js:221](./web/hero.js#L221) [web/hero.js:740](./web/hero.js#L740)

**Change.** Show **All 3 kits** with their before and after icons, **Refund 3 talents** using the actual count, and the five-coin price. Keep Cancel. **Pass.** Cancel retains every slot. Confirm restores the advertised two defaults in each kit, refunds the displayed count and charges once.

## 7. Research and recipe discovery

![H09](frames/H09-study-recipe.png)

### H.23 | P2 | The tree answers what it costs before why I should do it

The six named schools and linked forks [H08](frames/H08-study.png) are a good foundation. **Seed bank** promises food **per saga win**. **Field tents** grants health and unlocks **Field medicine 1** with the Alchemist [H09](frames/H09-study-recipe.png). A player seeking healing must connect red tonic, Field medicine, Field tents and Warcraft. Later Mysticism offers a node called **Runes** that grants +6 health [H58](frames/H58-mystic.png), distinct from the equipment runes in Craft. [web/domain-ui.js:120](./web/domain-ui.js#L120) [web/domain-ui.js:126](./web/domain-ui.js#L126) [web/realm.js:38](./web/realm.js#L38)

**Change.** Keep the flavor names but repeat the same product icon and plain output label across Craft, Study and workshop. Use **Red tonic · Recipe** beside Field tents. Give the +6 health study a distinct descriptive subtitle. Show permanent health and conditional income with distinct heart and victory icons. **Pass.** From a locked recipe, locate the right research by matching the visible icon and name without a redirect, then identify the workshop and remaining cost.

### H.24 | P2 | Either path works, but the important difference requires memorization

After buying Seed bank [H11](frames/H11-discovered.png), Bee yards and Rotations both show +1 food. Bee yards costs 3 Insight and 11 coins with wild honey healing [H12](frames/H12-fork.png). Rotations costs 6 and 7 with extra food for skipping a camp blessing and a Highkeep 2 gate [H13](frames/H13-sibling.png). The card reveals only one branch at a time. The graph accepts either parent. [web/realm.js:43](./web/realm.js#L43) [web/realm.js:48](./web/realm.js#L48) [web/routes10.js:102](./web/routes10.js#L102)

**Change.** On first fork selection, show the two alternatives side by side with currency icons, a heart versus supply symbol and the lock. Keep one selected action. Label the merge **Either unlocks Furrows**. Place purchase feedback inside the selected node. **Pass.** Name the cheaper option in each currency, the gate and each benefit without alternating taps. Confirm each route unlocks the same merge in independent slots.

### H.25 | P2 | On a short phone the selected node displaces the map

The zoomed-out view [H10](frames/H10-zoom.png) has visible labels and measured targets about 46 CSS px high. At 320 x 568 the map area above its controls shows a single fork row and the right-hand lock is clipped [H54](frames/H54-narrow.png). Pressing the four-arrow control leaves nearly the same framing [H55](frames/H55-center.png). Pin changes the card to Unpin [H56](frames/H56-pin.png). Reopening through the Academy preserves that pin [H57](frames/H57-academy.png), a useful continuity cue. [web/domain-ui.js:46](./web/domain-ui.js#L46) [web/domain-ui.js:66](./web/domain-ui.js#L66) [web/domain-ui.js:13](./web/domain-ui.js#L13)

**Change.** Provide a fit-fork control distinct from centering. Collapse the six schools to the active name while inspecting a fork at small heights. Keep cost, selection and the blocking action visible. Put the pin on the selected graph node too. **Pass.** At 320 x 568 the two branches, their lock states and the merge fit together on request. A tap can select either without zooming. Academy and standalone Research identify the same pinned study.

### H.26 | P3 | Academy Vaults looks like a zoom control

The Academy variant puts a gem and **Vaults** beside the plus at the bottom of the graph [H57](frames/H57-academy.png) [H58](frames/H58-mystic.png). Standalone Research uses that area purely for the camera. This makes a destination look like part of the map toolbar. [web/domain-ui.js:13](./web/domain-ui.js#L13)

**Change.** Reserve the graph footer for map controls and progress. Label Vaults as an Academy service in the service header. **Pass.** Ask a player to zoom and then find Vaults. Neither task should open the other accidentally.

## 8. What to preserve and how to validate

- **Preserve** the model close-up, fitted portrait, before and after values, local building actions, recipe receipt, free specialization swaps, useful unlock clues and the research fork. Removing their depth would remove meaningful decisions.
- **Tradeoff.** Previewing a paid modification adds a tap. Restrict that extra step to spending or replacing an existing benefit. Ordinary browsing, filtering and comparing should stay instant.
- **Contrarian test.** A bigger all-in-one inventory would expose more features and make the mixed-action problem worse. Test one selected object per surface first. Keep discoveries discoverable without automatic navigation.
- **First replay.** Give a new player a starter kingdom, one bow recipe and no walkthrough. Ask them to explain the worn weapon, predict costs, craft the bow and equip Kit 1. Record first wrong tap, unintentional spending, lost selections and verbal explanation of each change.
- **Second replay.** Give another player a partly equipped second kit, transferable Arts, one unpaired relic and a pinned tonic. Ask them to finish the pair, swap one Art, brew five and explain which effects will travel. Observe without coaching. Any unintentional spend, wrong-item purchase, rollback or unresolved active-kit confusion fails the path.
- **Open limits.** This chapter samples shared templates across six schools, rarity levels, recipe families, paired sets and equipment slots. It does not certify every item combination, all 120 research nodes, long drag or pinch behavior on hardware, every assistive technology, offline Android restore, or whether the campaign earns a specific number of hours. The 24/48-mark awakening and all-kit retrain consequences are code review findings pending hands-on confirmation.
