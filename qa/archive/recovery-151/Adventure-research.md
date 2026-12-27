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

### Visual references and evidence limits

The [Dead Cells mobile tutorial recording](https://www.youtube.com/watch?v=8VHA-F7gFcM) is a reference for reviewing movement, attacks and dodge together. The [official Hades mobile trailer](https://www.youtube.com/watch?v=DgPnvKkjkrs) is an edited presentation reference. Only the video listings were verified. Neither supports a claim about tap latency, target dimensions or sustained performance. The Skyrim screenshot observations above come from the manual's indexed figure description. Test actual reach and input cancellation on Android.
