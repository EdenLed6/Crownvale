# Crownvale competitive research

## Reading the evidence

The comparison starts with a returning player who remembers wanting a better workshop but has forgotten the missing ingredient. How many decisions stand between her and a useful trip? Can she tell when danger warrants taking over, and will she see what the trip changed on returning to town?

Developer help and patch notes document intended behavior at a given point. Store descriptions are advertising. The deliberately selected critical and mixed player accounts below identify failure modes worth reproducing. They cannot establish how common those experiences are. Guide timestamps point to verified creator chapter labels. The times are navigation aids, with no claim of frame-by-frame inspection. Competitor builds were not playtested. Crownvale comparisons use the 9.1 source and archived test evidence. Design hypotheses below still need phone tests.

## City building, construction and research

### Age of Empires Mobile | Where the strategy lives

[World's Edge describes the mobile launch](https://www.ageofempires.com/news/a-brand-new-take-on-a-strategy-classic-age-of-empires-mobile-launches-worldwide/) in terms of simultaneous troop control, terrain, weather, player alliances and large sieges. The [mobile listing and reviews](https://apps.apple.com/us/app/age-of-empires-mobile/id6476261995) juxtapose fast gathering with a complaint that spending increasingly decides competition. A [returning series player](https://apps.apple.com/us/app/age-of-empires-mobile/id6476261995?platform=mac) found the mobile formula disappointingly familiar. A franchise name alone tells us little about how PC strategy translates to touch.

**Crownvale comparison.** A solo kingdom already has a concrete spatial rule. A qualifying home within seven units of a workshop adds one to potential yield. Output also requires an active site and supply or an eligible route [in the district calculation](../web/wards7.js#L29). When dragging a workshop, preview the affected homes and distinguish potential from actual production. A player should discover why moving the building can help and why a supply problem can still leave it idle. Try the same move with and without supplies. A misleading green gain is worse than no preview.

### Rise of Kingdoms | A placement promise worth testing

A [specific Android store variant](https://play.google.com/store/apps/details?hl=en-US&id=com.lilithgame.roc.gp&listing=rok20260313scpacsl03) advertises dragging structures from a bar onto land, tapping output bubbles, and seeing production bars and upgrade requirements. Treat this as a demonstration of an advertised interaction, with no assumption that it describes every live mode. A [beginner guide](https://www.youtube.com/watch?v=70yUtb-DjAI&t=61s) puts building and research at 01:01 and speedups at 02:22. In the [iPhone reviews](https://apps.apple.com/us/app/rise-of-kingdoms/id1354260888?platform=iphone&see-all=reviews), one player acknowledges long upgrades and accepts them. That tolerance is weak justification for real-time delays in an offline adventure.

**Crownvale comparison.** The [town tools already include Collect all](../web/game.js#L113). Preserve that one action. Place a persistent production indicator only on the selected site. Distinguish a continuous effect, a harvest available now and a yield after successful play. In a crowded town, compare finding one stalled workshop with every building marked versus only exceptions marked. Keep tap-to-place available when a dragging thumb covers the destination.

### Clash of Clans | A documented navigation tradeoff

[Supercell's illustrated redesign and button map](https://supercell.com/en/games/clashofclans/blog/news/weve-revamped-the-clash-of-clans-user-interface/) collects building, army, equipment and pet upgrades under Build. Active jobs sort by time remaining. This answers one frequent question quickly. Where are my upgrades? A [player discussion](https://www.reddit.com/r/ClashOfClans/comments/1x0q2nz/the_new_ui_changes_can_be_summarized_in_two_words/) objects to extra steps, and [Supercell's follow-up](https://supercell.com/en/games/clashofclans/blog/news/a-word-on-the-new-home-village-screen/) specifically acknowledges friction reaching the Layout Editor, among other actions. Grouping related work helps discovery but can penalize repeat use.

| Crownvale task from idle town | Current source path | Cost of routing it through a new hub |
| --- | --- | --- |
| Browse recipes | [Craft](../web/game.js#L114) opens the [catalog](../web/game.js#L378) in one selection | Two selections before choosing a recipe |
| Resume a study | [Research](../web/game.js#L114) calls the [research handler](../web/domain-ui.js#L198) in one selection, with [branch and map restoration](../web/shell9.js#L78) where available | Two selections and a risk of losing context |

These counts describe the source paths. Task duration still needs measurement. Compare the first successful craft, a repeat craft, and the first action after Back. A cleaner screenshot fails if the player spends more taps recovering her place.

### Ikariam | Scarcity and the payback problem

[Gameforge's browser design](https://gameforge.com/en-GB/games/ikariam.html) ties one of four luxury goods to each island and connects four research branches to new units, buildings and capabilities. Shortages give adjacent economies a reason to interact. In a [player discussion of Academy expansion](https://forum.ikariam.gameforge.com/forum/thread/107659-infinite-horizons-2/?postID=1268858), participants question whether additional scientists can earn back the crystal investment before relevant research ends. Their estimates are version-dependent. The transferable concern is an upgrade whose only payoff arrives after the player has stopped needing it.

**Crownvale comparison.** [A shipment consumes stock and requires a starred active trade](../web/kingdom9.js#L28). The two cargo offers can yield [two growth and 16 XP or one growth and 24 XP](../web/kingdom9.js#L43), with growth capped at 12. At 11/12 the nominal growth advantage disappears. [Eligible buttons already cap the displayed gain](../web/kingdom9.js#L84-L87). Preserve this regression case and add a preview of the next demand. On a phone, show the selected research node, its first unmet dependency and the new action it enables. A [prerequisite traversal already exists](../web/shell9.js#L69). Borrow the geographic logic while keeping resources attainable without other people being online.

## Field controls, loot and equipment

### Last Day on Earth | Automatic collection still has stakes

[Kefir's numbered interface guide](https://kefirgames.helpshift.com/hc/en/5-last-day-on-earth/faq/355-game-interface/) separates movement, attack, interaction, a quick slot and automatic collection. It explicitly warns that automatic collection leaves the survivor vulnerable. Its control numbering runs from 0 through 16. Copying every control would be a poor fit for a small portrait viewport. A [settlement guide](https://www.youtube.com/watch?v=ioBw6KY3TR4&t=45s) connects screws, barracks and a motel at 00:45, then [an antenna, headquarters and factory](https://www.youtube.com/watch?v=ioBw6KY3TR4&t=786s) at 13:06. A [store reviewer](https://apps.apple.com/us/app/last-day-on-earth-survival/id1241932094) describes repeatedly quitting when missing parts stall projects.

**Crownvale comparison.** The [9.1 emulator record](../qa/Review-9.1.md#L7) already shows HP falling from 113 to 99 to 85 and a [boss handoff](../qa/fresh91-boss.png). Preserve incoming damage. Make the cause of a stop obvious in place, with distinct cues for a boss, low health and an unreachable route. For a pinned project, report how much of the shortfall the trip actually covered. Label a possible source differently from a guaranteed reward. A region clue can guide the next trip without spoiling a hidden entrance.

### Grim Soul | How to remove repetition safely

[The 8.7.0 crafting and difficulty notes](https://www.grimsoulgame.com/update_8_7_0) describe a concrete contract. Select up to 20 copies subject to materials and space. Costs recalculate as quantity changes. Completion grants the batch together. Canceling, closing Designs, changing tabs or dying interrupts it without spending materials. The difficulty selector also remembers the last choice instead of defaulting to the highest available. A [player review](https://apps.apple.com/us/app/grim-soul-survival-magic-rpg/id1366215798?platform=iphone&see-all=reviews) expresses frustration over item recovery after death. That account describes perceived loss and cannot establish current recovery rules across locations.

**Crownvale comparison.** The [existing recipe preview](../web/hall.js#L264) already resolves station, shortfall, cost and effect. Test quantity controls on repeatable supplies only. Preview remaining stock after purchase, especially if a [pinned building or study](../web/hall.js#L132) needs it. Use one atomic confirmation with a fresh affordability check. There is no need to reproduce the timer. Test one ingredient short, a double tap, a canceled preview and reopening the save. Each completed purchase must have one matching inventory delta.

### Frostborn | A workshop that changes the field

[Defense golems](https://kefirgames.helpshift.com/hc/en/6-frostborn/faq/922-defense-golems/) inherit weapon effects, consume durability and cannot cluster together. Upgrades require instructions crafted at an improved workbench with its own location requirement. The [guide's chapters on district levels](https://www.youtube.com/watch?v=W38A5wks-8o&t=122s) at 02:02 and [the workbench](https://www.youtube.com/watch?v=W38A5wks-8o&t=597s) at 09:57 illustrate how these topics are taught separately. A [player discussing a difficult class matchup](https://apps.apple.com/us/app/frostborn-co-op-survival/id1477237220?platform=iphone&see-all=reviews) reports uncertainty about how to counter it. That is evidence of confusion, insufficient to judge class balance.

**Crownvale comparison.** Test a workshop upgrade that changes what the player can do on a trip. For example, a crafted windbreak could interrupt one visible gust at a quarry. The same hazard must remain beatable through movement. Show a brief preview on the recipe and a consistent cue at the encounter. Crownvale already [switches mission actions as danger changes](../web/field9.js#L44). A new defensive tool should fit that space without a permanent extra button or a required strategy selection.

### Albion Online | A weapon is a control choice

[Albion's cross-platform description](https://apps.apple.com/us/app/albion-online/id1202788573) connects crafted equipment to classless play. Its [mobile controls update](https://albiononline.com/news/season-9-patch-is-here) describes a joystick anchored at initial touch and a revised HUD. A [mobile player report](https://www.reddit.com/r/albiononline/comments/1us03j5) objects to reacquiring targets individually mid-fight. The [mobile guide chapters](https://www.youtube.com/watch?v=sERpWd4TpRs&t=191s) separate visibility at 03:11, auto-targeting at 04:38 and weapon choice at 09:35. A desktop cursor and touch targeting expose different failure modes even when equipment rules are shared.

**Crownvale comparison.** [Reach depends on the equipped weapon and modifiers](../web/hero.js#L60-L62). The [held attack regression](../qa/Review-9.1.md#L17) documents an earlier failure across six weapon families. Compare a short weapon and a ranged weapon near an enemy, a chest and a mission post. Show the intended target before committing. A held attack should end safely on target loss. It should never silently turn into an unrelated interaction. Repeat with mirrored controls, after a drag and during the transition out of Auto.


## Adventure, combat and the trip home

The practical question for Crownvale is what the player still decides while Auto runs. A good test is to interrupt a trip at a doorway, a dangerous attack and a chest. At each point the player should be able to predict what happens next, take over with one input and explain the result. The examples below separate documented features from individual reports. Reports identify failure cases worth testing. They cannot establish frequency, retention or whether a current patch still has a bug.

### Diablo Immortal | The risk of handing over control

Blizzard [translated touch gestures for mouse and keyboard](https://news.blizzard.com/en-us/article/23797159/making-diablo-immortal-for-pc) and later [documented Auto-Battle](https://news.blizzard.com/en-us/article/24271371/raise-the-stakes-or-face-your-exile) as deliberately less efficient than active play. Gear choice affects performance and a full bag does not trigger automatic salvage. [Players describe](https://www.reddit.com/r/DiabloImmortal/comments/1ub9mto/) getting stuck on terrain or in doors and standing exposed when automation ends. A feature can work in open combat and still fail at the transition immediately afterward.

**Crownvale test.** Run the same enemy attack against a stationary hero with identical gear, position and timing in both modes. Compare the damage event, health bar and saved health. Then start Auto at an angled gate with a chest behind it. Require visible progress or a new path, no attack through a wall, one reward and an immediate response to manual movement. If no legal path remains, show the blocked target and stop safely. Preserve the same combat rules. Manual skill can earn efficiency through a timed dodge or interrupt.

### Dead Cells | Assistance can leave the hardest inputs untouched

[Playdigious lists](https://playdigious.com/games/dead-cells) Auto-Hit, movable and resizable buttons, swipe to dodge, and branching routes. One [iPhone player](https://apps.apple.com/au/app/dead-cells/id1389752090?platform=ipad&see-all=reviews) found assist useful at lower difficulties but struggled to hit abilities on a small screen. Another [attributed a death to Auto-Hit](https://apps.apple.com/gr/app/dead-cells/id1389752090?platform=watch&see-all=reviews). A successful basic attack says little about whether a thumb can reach a defensive action in time.

**Crownvale test.** Hold movement with one thumb. With the other, cancel Auto by dodging a wind-up. Test near a chest so the action button has two possible targets. Keep dodge fixed, lock the displayed action and target on touch-down, and cancel if the target becomes invalid before release. Opening a chest during an attempted attack is a failure.

### Vampire Survivors | Where tension goes when attacks fire themselves

[Poncle on Xbox Wire](https://news.xbox.com/en-us/2022/11/10/vampire-survivors-available-today-with-xbox-game-pass/amp/) describes automatic attacks that leave players navigating crowds, collecting experience and choosing upgrades. [The mobile listing](https://apps.apple.com/us/app/vampire-survivors/id6444525702) advises that pickups persist and permanent power-ups can be refunded freely. An [iPhone review](https://apps.apple.com/gb/app/vampire-survivors/id6444525702?platform=iphone&see-all=reviews) flags the conflict when moving toward danger is also how to aim a weapon.

**Crownvale implication.** Full route automation also removes the positioning decision that sustains this example. Let routine fights resolve. At a quarry collapse, Auto can follow a safe route with ordinary ore. A player can break away to brace a support and expose a rare seam before the passage closes. Preview the danger, preserve the ordinary reward and keep retreat independent of aim. Test whether players can name a reason to take control beyond speeding up a slow bot.

### Skyrim | A lock that teaches through resistance

The [PC manual, lockpicking image and explanation on PDF page 10](https://assets.ctfassets.net/rporu91m20dc/1poliwondakI2QwKQMY2QI/b79ecee4541dd1ba7c7a85b453f0e9b2/manual_skyrim-le_pc_en-us.pdf#page=10) shows a central lock, two tools, difficulty and picks remaining. The closer the pick is to the correct angle, the further the cylinder turns. [Players discussing controller feedback](https://www.reddit.com/r/skyrim/comments/1kzkbfe/) disagree on difficulty, with one crediting vibration for making the task easier.

**Crownvale implication.** Drag along an arc below the lock, lift to keep the angle, then hold a broad pad to turn. Show resistance by slowing and shaking the cylinder before a pick breaks. Add an optional pulse and creak. Test muted with vibration off. Harder locks narrow the successful arc while the touch target stays large. Auto handles ordinary boxes. A rare lock can be marked for later, with its contents and state preserved, so unattended travel can continue.

### Baldur's Gate 3 | Direct movement and menu depth need separate tests

[Larian explains the PS5 interface](https://blog.playstation.com/?p=383943) with direct movement, configurable radial menus, a partial trigger pull to preview and a full press to lock the menu. Zooming out enters a tactical view. [Controller players](https://forums.larian.com/ubbthreads.php?Number=891051&ubb=showflat) praise movement while criticizing the number of menu steps. [One requests persistent slots](https://forums.larian.com/ubbthreads.php?Number=933228&ubb=showflat) for consumables after using the last item.

**Crownvale implication.** A phone has no equivalent of the controller's trigger detent. Keep potion, dodge and action in stable positions. An empty potion slot stays visible at zero and refills in place. On the character sheet, tap gear for an inline comparison and tap the slot to equip. Keep drag as a shortcut. Test spending the last potion, crafting another, returning to battle and using it without relearning the layout.

### Genshin Impact | Track a scarce ingredient without filling the map

HoYoverse introduced [regional specialty tracking](https://genshin.hoyoverse.com/en/news/detail/125238) and [saved artifact loadouts](https://genshin.hoyoverse.com/en/news/detail/156641). A [Google Play reviewer](https://play.google.com/store/apps/details?gl=US&hl=en&id=com.miHoYo.GenshinImpact&reviewId=362e13db-2343-4821-8a31-750a7f24b459) describes a large backlog as intimidating on return. A tool that helps a veteran manage inventory can be more work for someone trying to remember one recipe.

**Crownvale implication.** Pin a missing material directly in the recipe. Stay in the workshop. When the player next opens the world map, shade known source regions and distinguish guaranteed yield from a chance drop. Show the remaining quantity beside the pin. Clear it when fulfilled without replacing the tracked story clue. Test a return after several weeks with one ingredient missing and multiple open quests. Can the player explain why a destination helps without revealing the hidden entrance?

### Hades | Make a failed journey change the next visit

[Supergiant's game description](https://store.steampowered.com/app/1145360/Hades/) connects repeated escape attempts to story progression, temporary powers and bosses that remember previous encounters. The [historical iOS release](https://www.supergiantgames.com/blog/hades-netflix-games-ios-now-available/) introduced customizable touch controls. [Players trying dash strikes](https://www.reddit.com/r/HadesTheGame/comments/1biohms/) had to discuss whether the move was possible and how to place the buttons. A richer combat system can hide its best move behind finger coordination.

**Crownvale implication.** After a defeat against a charging beast, keep the discovered tracks in the journal. A wounded scout at the inn can demonstrate the charge and open a practice opportunity. On the next encounter, a dodge followed by a tap during recovery enables a counter. Accept sequential input. A repeated defeat should skip the introduction. Check that retrying never duplicates a one-time reward and that victory music follows the actual objective.

### The Binding of Isaac | Let loot change how a place plays

[The publisher describes](https://store.steampowered.com/app/250900/The_Binding_of_Isaac_Rebirth/) generated layouts and treasures that change abilities and appearance. One [early mobile review](https://apps.apple.com/au/app/the-binding-of-isaac-rebirth/id1069549814?platform=iphone&see-all=reviews) describes the two touch zones interfering and unlocks being hard to find. Both problems can obscure the effect of an otherwise interesting reward.

**Crownvale implication.** Give a quarry hammer a visible head and the ability to split cracked supports. In a flooded passage, the same action can divert water and expose a route. Update the equipped model, action preview and journal record together. Test crossing fingers during movement, lifting the second finger first and interrupting input with an OS gesture. The original finger keeps ownership until release or cancellation. A new map seed counts as meaningful variety only if it changes a decision, route, risk or consequence.

## Direct visual comparison

I sampled normal public playback in muted Chrome. A sample is a still at the indicated time, with player overlays in some frames. These observations concern composition and available information. They cannot establish responsiveness, difficulty, finger travel in millimeters, actual input or retention. The guide chapters earlier in this report were checked as metadata only. The [Hades mobile trailer](https://www.youtube.com/watch?v=DgPnvKkjkrs) is an edited reference whose listing was checked. The Skyrim figure was reviewed through the indexed manual description.

| Evidence | Observation | Test in Crownvale |
|---|---|---|
| [Clash before](https://clashofclans.inbox.supercell.com/lqe2co20rkhw/4MmuEwacattLD2Qhq1BVSm/445de862a05273c933fa49d5a6d4501c/old_hud_coc.PNG) and [after](https://clashofclans.inbox.supercell.com/lqe2co20rkhw/5isEdww9TZYgClyfbnrLdv/cb486532b84c6030adf7d23399e87cea/New_HUD.PNG) | On different example villages, Attack and Shop occupy the old lower corners. Battle and Build occupy the new ones. Shop moves up the edge. Resource totals stay upper right. The different villages prevent a controlled comparison. | Ask new players to begin a trip and place a workshop without opening Kingdom by mistake. Keep the two main verbs visible. Test portrait separately. |
| [Dead Cells 02:02](https://www.youtube.com/watch?v=8VHA-F7gFcM&t=122s) and [02:19](https://www.youtube.com/watch?v=8VHA-F7gFcM&t=139s) | An in-scene exchange leaves the speakers, glowing objects and skip affordance visible. The usual combat cluster is absent. | Let a witness point to a physical clue. Preserve the clue if the player skips dialogue. |
| [Dead Cells 08:32](https://www.youtube.com/watch?v=8VHA-F7gFcM&t=512s), [08:39](https://www.youtube.com/watch?v=8VHA-F7gFcM&t=519s), [08:49](https://www.youtube.com/watch?v=8VHA-F7gFcM&t=529s) | In the shop, prices sit under objects. The Talk prompt gives way to a knife card with a damage comparison, a behavior and a Buy prompt. In traversal the card is gone. The minimap stays high on the right. The card covers substantial scene area. | Keep the recipe preview in context with a single purchase action. Show an effect before a list of stats. Never cover an active threat with comparison text. |
| [Diablo Immortal 05:06](https://www.youtube.com/watch?v=kiPpRS3TdyI&t=306s), [05:11](https://www.youtube.com/watch?v=kiPpRS3TdyI&t=311s), [05:20](https://www.youtube.com/watch?v=kiPpRS3TdyI&t=320s), [05:34](https://www.youtube.com/watch?v=kiPpRS3TdyI&t=334s) | The focus shifts from a speaker to a large creature, then to play with a boss bar above, goal at left, movement low left and abilities low right. The objective and enemy are tied by name. | Briefly frame the Pack Leader and its attack path. Restore control before danger. A repeat encounter skips the introduction. Put combat progress beside the enemy, exploration counts on the map. |

## Translating the examples to touch

[Google's Android target guidance](https://support.google.com/accessibility/android/answer/7101858?hl=en) concerns the effective touch area. [Apple's game controls guidance](https://developer.apple.com/design/human-interface-guidelines/game-controls) addresses thumb reach, device cutouts and a visible response around an occluding finger. In the [WWDC24 design demonstration and transcript](https://developer.apple.com/videos/play/wwdc2024/10085/), the designer separates actions players perform together and removes unavailable controls. Apply that selectively. A disappearing action that pulls Dodge under a resting thumb is worse than a dim fixed slot.

[Parhi, Karlson and Bederson](https://www.microsoft.com/en-us/research/publication/target-size-study-for-one-handed-thumb-use-on-small-touchscreen-devices/) suggested about 9.2 mm for isolated thumb tasks and 9.6 mm for sequences on their small handhelds. The study predates modern phones and does not model two-thumb combat. Use it to justify separate tests for one-tap selection and repeated actions. Do not derive a universal CSS width from it.

**Design dispute.** Fewer controls can improve scanning but bury frequent actions. Contrast the two corner priorities above with [Crownvale's existing town controls](../web/game.js#L111-L117). Test the current layout against one with the same shortcuts, larger hit areas and quieter low-priority art. Record the first wrong action and time to recover. Only merge controls if the smaller set improves both access and comprehension.

[Critical audit](Crownvale-9.1-Critical-Audit.md) | [Ten decisions and acceptance tests](Crownvale-10.0-Implementation-Prompt.md)
