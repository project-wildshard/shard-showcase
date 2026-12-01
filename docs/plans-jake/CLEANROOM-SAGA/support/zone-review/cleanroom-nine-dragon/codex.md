# Nine Dragon · cleanroom · Codex review

| | |
|---|---|
| Zone | Nine Dragon (Nine Dragon Stack) |
| Side | cleanroom |
| Repo | `/Users/raynos/projects/game-demos/nine-dragon-clean-room` |
| SHA reviewed | `344f9b5a3eadb1b6d6299730e476e523cfd19308` |
| Author | codex |
| Date | 2026-12-01 |
| At start | `git fetch origin` succeeded. `HEAD` and `origin/main` were the same SHA and `git status -sb` printed only `## main...origin/main`. |

Archived the pinned commit into scratch and linked the zone’s installed dependencies. `npx vite --port 5281 --strictPort` worked and served the first hand session at `http://localhost:5281/?touch`. Vite produced an ignored config-cache directory through the linked dependencies. The restart used `npx vite build --configLoader runner --outDir ../review-dist` and `npx vite preview --configLoader runner --outDir ../review-dist --port 5281 --strictPort`, both from the scratch archive. The build and preview worked. The archived source and tracked zone files were untouched.

All browser checks used `agent-browser --session zr-nine-dragon-cleanroom-codex`. Three sizes were sampled, in order from portrait through landscape to desktop, with the game’s touch layout forced in the two phone sizes. Both browser and server repeatedly exited together, including after the first timed 4:04 and during the second hand-played boss pull. The first attempt’s in-memory timing buffer and save were lost. The later run resumed from exported earned saves. The named browser session was closed and port 5281 was clear at the end.

The captures are from the pin except the bundled `docs/media` references, which the zone index identifies as staged on `401dbe5`. Staged evidence supports visual readings. Hand play and assisted progression are recorded in the checks below.

[boot]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/boot.png
[title]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/title-fresh.png
[arrival]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/01-arrival.png
[lam]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/03-lam-dialogue.png
[square-walk]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/04-square-to-teahouse.png
[mei]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/05-mei.png
[hook]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/08-banyan-grapple.png
[hook-finish]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/09-hook-lesson.png
[board]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/11-bounty-wall.png
[tam]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/12-keeper-tam.png
[map]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/14-stack-map.png
[quest]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/15-quest-log.png
[bag]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/16-courier-bag.png
[pawn]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/19-ho.png
[pawn-south]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/20-ho-from-south.png
[rare]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/22-rare-approach.png
[rare-win]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/23-rare-sweeper-fight.png
[backstreet]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/24-neon-backstreets.png
[route]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/26-rat-alley-route.png
[rat-kill]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/27-rat-alley-fight.png
[taps]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/28-wire-taps.png
[tap]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/29-buried-wall-tap.png
[rat-king]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/31-rat-king.png
[rat-win]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/32-rat-king-defeated.png
[crossbow]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/34-band-4-6-crossbow.png
[ads]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/35-crossbow-ads.png
[band46]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/36-band-4-6-fight.png
[death]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/37-real-death.png
[restart]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/38-checkpoint-return.png
[auntie]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/39-auntie-seven.png
[mei-shop]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/40-jade-rabbit-shop-dialogue.png
[buy]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/41-shop-buy.png
[sell]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/42-shop-sell.png
[ghost]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/44-ghost-alleys.png
[band79]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/45-band-7-9-jiangshi.png
[blackout]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/47-blackout-live.png
[blackout-combat]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/48-blackout-fight.png
[rail]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/49-landscape-rail.png
[foundry]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/50-rust-foundry.png
[band1012]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/51-band-10-12-foundry.png
[sump]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/53-sump-stilt-village.png
[band1315]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/54-band-13-15-drowned.png
[carp]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/56-carp-desktop.png
[storm]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/57-storm-temple.png
[band1618]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/58-band-16-18-crown-fight.png
[hornet]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/60-crown-landing.png
[dragon-rise]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/62-dragon-arrival.png
[dragon-warning]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/64-dragon-slam-warning.png
[dragon-pearl]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/66-strike-the-pearl.png
[dragon-death]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/75-third-cycle-warning.png
[dragon-restart]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/76-crown-respawn-bag.png
[charms]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/77-equipped-charms.png
[dragon-retry]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/78-boss-return.png
[dragon-three]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/84-phase-three.png
[dragon-hook]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/95-crown-grapple-and-pearl.png
[dragon-last]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/96-boss-last-health.png
[ending]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/102-zone-complete-portrait.png
[end-board]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/104-endgame-board-open.png
[rmb-down]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/105-desktop-rmb-held.png
[rmb-up]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/106-desktop-rmb-up.png
[leap]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/107-throat-leap.png
[leap-jump]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/111-drop-below-terraces.png
[umbrella]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/112-umbrella-pullout.png
[tile]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/113-seers-tile.png
[landscape-ranged]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/shots/114-landscape-ranged.png
[m-market]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/golden/lantern-market.jpg
[m-furnace]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/golden/great-furnace.jpg
[m-fort]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/golden/fort-gate.jpg
[m-throat]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/golden/down-the-throat.jpg
[m-jade]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/golden/jade-garden.jpg
[m-paper]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/golden/paper-offering-street.jpg
[m-dragon]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/combat/dragon-landscape.jpg
[m-crowd]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/features/crowd.jpg
[m-train]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/features/monorail-station.jpg
[m-smith]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/docs/media/hud/smith-p.jpg
[zone-next]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/NEXT.md
[event-source]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/src/core/weather.ts
[enemy-source]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/src/actors/enemy.ts
[audio-source]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/src/core/game.ts
[crowd-source]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/src/core/crowd.ts
[map-source]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/src/ui/minimap.ts
[dragon-source]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/src/src/core/dragon.ts
[checks]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/play-checkpoints.txt
[bot-log]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/bot-to-rail.json
[sump-log]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/bot-foundry-to-sump.json
[pagoda-log]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/bot-sump-to-pagoda.json
[boss-log]: ../../../../../../tmp/zone-review/nine-dragon-cleanroom-codex/bot-dragon-finish.json

## Criterion scores

| Criterion | Score | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| G1 Look and feel | 8 | Low-contrast ink-blue stone and silhouettes make saturated signs and paper lanterns read as the city’s light. The Courier’s red scarf and the streets overhead sell the setting from the first frame. | Up close, some of the flat wall panels and rectangular trim lose the ruled-line texture. Common backstreets rely on the same facade rhythm even when their signs change. | [First frame][arrival], [backstreet][backstreet], [market][m-market] |
| G2 Zone detail | 7 | Signboards, awnings, overhead cables, balustrades and reflected lane markings build depth at walking height. The furnace’s stairs, heat vents and giant cylinders give the district a memorable material vocabulary. | Closed shopfronts frequently resolve to a few panels behind an awning. Small items and anonymous alleys often use simple cartons and repeated storefront pieces. | [Pawn front][pawn], [Rat Alley][rat-kill], [Foundry][foundry], [furnace][m-furnace] |
| G3 Light and image | 7 | Lantern spill and cool mist give long views layers, and the wet ground ties signs to the street. Killing the neon in Ghost Alleys changes what the player can read during a fight. | Large recesses and undersides can look uniformly shaded, especially off the named routes. Some bright lanterns bloom into white and lose their shapes. | [Arrival][arrival], [blackout][blackout-combat], [market][m-market], [fort][m-fort] |
| G4 Composition | 6 | The south approach and the red bridges frame an understandable centre, with appealing views both across and down the Stack. Even the quiet square shows the underside of the next street. | The camera filled the frame with building geometry during the Rat King fight and hid the Courier and target. Secondary streets frequently offer a close facade with little of the scale present in the landmarks. | [Square][arrival], [occluded elite][rat-king], [Throat][m-throat] |
| G5 Districts | 8 | The amber and magenta Lantern Market, greenish paper shrines, blue rail decks and orange furnace all read quickly by colour and silhouette. Landmark shapes like the suspended pagoda and foundry stacks support recognition beyond the palette. | Smaller shops, striped awnings and slab edges recur across most levels. Some street-height transitions rely on the district banner until the next distinctive landmark comes into view. | [Ghost Alleys][ghost], [Rail City][rail], [Foundry][foundry], [Jade Garden][m-jade], [paper street][m-paper] |
| G6 Effects | 8 | Jian arcs, bolt charge, rain reflections and the Blackout work within the same palette and communicate game state. Sideways rain and the dragon’s illuminated segments make the Crown easy to recognise. | Light streaks and sparks can crowd the silhouette of an enemy at close range. The rain’s visual scale is stronger than contact detail from shallow water and ground splash in quiet streets. | [Jian][band46], [charged aim][ads], [blackout][blackout-combat], [dragon][m-dragon] |
| W1 First five minutes | 7 | The square is safe, Lam is nearby and the jade-seal delivery turns quickly into a reason to investigate the city. The wrist hook arrived before 0:33 and the lesson was complete by 0:49 in the timed opening. | The hook hint names useful object types but leaves the first usable target ambiguous. The early Rat Alley pin points across buildings, and following it without street context sent me into dead approaches. | [Lam][lam], [Mei][mei], [first hook][hook], [early route][route], [W9 timings](#w9-timings) |
| W2 Zone depth | 8 | The route goes from a civic delivery to night-market gangs, ghosts, a rail line, industrial pumps, the drowned fort and the hanging pagoda. I fought in six bands and encountered different floor plans, weather and enemy behaviour across them. | Travel between named stops is uneven, with stretches of anonymous streets and blocked direct routes. The story gives many reasons to change floors but few reasons to engage with the long stretches between set pieces. | [District map][map], [combat checks](#combat-checks), [Sump][sump], [Golden Carp][carp], [late quest trace][pagoda-log] |
| W3 Zone quests | 8 | A delivery becomes a copper-theft investigation with a named culprit, then a tour of the city’s failing infrastructure. Incense Money and Thirty Years of Broth give the same enemy districts personal stakes, and I took both from their givers. | “Cut the Taps” hides its elevated tap inside a facade, where the interaction can only be inferred from the proximity prompt while jumping. Early side and main steps also demand different rat types from the same pocket. | [Lam][lam], [tam][tam], [wall tap][tap], [quest log][quest], [Auntie Seven][auntie], [bot trace][bot-log] |
| W4 Zone enemies | 8 | The alley pits knife carriers against the starter jian and has a Gilded Sweeper nearby as a distinct rare encounter. Visor gunners, hopping paper brides and bulkier furnace enforcers change how I enter and clear a pack. | Packs are often pulled from a narrow street mouth, where several targets occupy the same readable space. The rare sweeper changed its colour, health and name more than it changed how I fought it. | [Gilded Sweeper][rare], [Rat Alley][route], [Visors][band46], [Paper Brides][band79], [Foundry][band1012] |
| W5 Special bosses | 8 | The Rat King came out only after the taps were removed, and the Dragon came out after the story put me on the Crown. Sweep, slam, vulnerable head, breath and add phases gave the Dragon an entire arena language. | The Rat King’s small alley can hide the whole fight when the camera hits a facade. A death on the Crown restored the boss to full HP while retaining phase two, and the checkpoint let me fall below the landing. | [Rat King][rat-king], [Crown arrival][dragon-rise], [slam][dragon-warning], [phase three][dragon-three], [death][dragon-death], [retry][dragon-retry] |
| W6 Combat activities | 7 | The blackout makes target identification a combat task, while the Crown rewards learning where to dodge and when to hook back in. The board contract and the branching district objectives add goals beyond simply clearing an avenue. | Bounties share their kill counters with the same enemy pockets as the main route, which can make the work feel like one more tally. The Pit rounds and later dungeon routes were inspected or bot-assisted, so their hand-played variety remains open. | [Board][board], [Blackout combat][blackout-combat], [pearl window][dragon-pearl], [dungeons trace][pagoda-log] |
| W7 Non-combat activities | 8 | Three real wrist grapples opened the story and let me approach Taiping from above. I also stepped off the Leap, dived roughly 45 m and opened the umbrella again while crossing from the Terraces into Taiping. | A rail at the Leap required a second jump before the drop, and useful anchors can be hard to identify from street height. The cable car and monorail worked on the assisted route, so boarding clarity outside the sampled run remains open. | [First grapple][hook], [lesson][hook-finish], [Leap][leap], [pullout][umbrella], [train][rail], [rail trace][bot-log] |
| W8 Exploration rewards | 6 | The glowing Seer’s bowl interaction delivered a White Dragon tile and registered one of five in its set. Unadvertised rare foes and the view into the well give the city more to look for between objectives. | I used a location hint to find the tile, and tested no full collection route. Reachable-looking side markers sometimes sit behind buildings, which weakens trust in clues for optional finds. | [Tile][tile], [rare][rare], [Throat][m-throat], [zone QA notes][zone-next] |
| W9 Density and flow | ? | Lam, Mei, a grapple lesson and a bounty board gave the first minute several different beats. Approaching Rat Alley exposed a long quiet navigation gap before the next dense cluster of actions. | The initial browser and server stopped at 4:04 of timed input, leaving no complete 15-minute hand-played window. Later warps and autopilot time are excluded from the timing table. | [Timing table](#w9-timings), [opening][arrival], [bounty][board], [Rat Alley][route], [last opening frame][rat-win] |
| W10 Path quality | 5 | The square and central avenues give a usable axis, and the Throat offers a memorable connection between levels. Some side routes are attractive when a street or bridge is visible from the approach. | Straight-line markers face solid structures, most conspicuously at the pawnshop and when routing to Rat Alley. The most consequential early blocker was a tap buried in a solid storefront, with no street-height approach to the interaction. | [Pawn front][pawn], [second approach][pawn-south], [route][route], [wall tap][tap], [stack map][map] |
| W11 Happenings | 7 | Speaking to Shek turned the street dark immediately and added a visible timer and clear goal. I fought in that lighting and saw the event counter count a Paper Bride while the main counter counted the narrower Wired Jiangshi target. | The two near-identical trackers require parsing during combat, and the event is announced in the HUD while nearby enemies are already moving. The expiry outcome is implemented as a brief “passes” toast, with limited visible consequence after the lights return. | [Blackout begins][blackout], [timed fight][blackout-combat], [event runtime][event-source] |
| W12 Signature | 8 | The Stack makes height part of quest structure, mobility and the final encounter. Going from a balcony hook to a dive across floors and then a dragon overhead feels particular to this city. | Many exterior blocks share the same street kit, so the distinction is strongest at places where floors and routes intersect. Better paths into those moments would let more of the city deliver on its central idea. | [Wrist lesson][hook], [Throat][m-throat], [pullout][umbrella], [Crown][dragon-three] |
| M1 MMO life | 6 | Taiping Ward has a plausible civic centre with a ward watch, shrine, tea shop and bounty clerk. Ambient walkers cross streets and the blackout changes combat in a populated district. | Named NPCs mostly perform fixed postures near their interaction points, and the incidental walkers lack equally distinct roles. I found no adventurer presence, player-style chat, or durable social activity. | [Square][arrival], [Mei conversation][mei-shop], [market crowd][m-crowd], [blackout][blackout-combat], [screens checked](#screen-and-layout-checks) |
| M2 Levels and con | 7 | The first rat kills yielded XP and level 2 arrived with a tangible max-HP increase. Level bands on the stack map and level/name plates on enemies made the intended progression readable. | Early story turn-ins also award XP, so the growth model differs from a kill-only baseline. Quest punctuation gets lost among labels, and a band-appropriate target can still be practically hard to locate behind a building. | [Level 2][rat-kill], [Rat King reward][rat-win], [band map][map], [opening][arrival] |
| M3 Hub | 7 | Lam, Mei, Tam and the notice wall support distinct reasons to cross the square. I accepted Rat Tails from the wall and Incense Money from the shrine, and used a working vendor at the teahouse. | The pawnshop discovered normally but Mr. Ho’s nameplate remained behind solid frontage on the two approaches I tried. Civic roles are strong in Taiping, but routes to the vendors depend heavily on knowing the local alley layout. | [Bounty Wall][board], [Tam][tam], [Mei vendor][mei-shop], [Ho][pawn-south] |
| M4 Quest, chat and shop systems | 6 | I took work from NPC and board, watched objectives advance, and bought and sold through Granny Mei’s interface. Main and side quests can be pinned in the same journal, with distinct quest states and location labels. | Chat is missing from the screens and controls, and the store is reached through dialogue branches that can be temporarily replaced by a quest. Some turn-ins happen as soon as the conversation starts, before the player reaches the relevant choice. | [Bounty][board], [quests][quest], [dialogue][lam], [shop buy][buy], [shop sell][sell], [screen checks](#screen-and-layout-checks) |
| M5 Loot and economy | 7 | The Rat King dropped cash, materials and a charm, and ordinary packs dropped sellable scrap and food. I bought Aged Pu’er for 55 cash and sold one Scrap Iron for four, with balance and quantities updated. | The cash jump from the named elite was far larger than the opening street rewards and largely removed the cost of basic healing. I saw upgrade material demand and tiered stock, with deeper long-term sinks only inspected in the UI. | [Rat King payout][rat-win], [Bag][bag], [purchase][buy], [sale][sell], [weaponsmith][m-smith] |
| M6 Core loop | 7 | A fight in Rat Alley banked XP, raised max HP and unlocked the next story step, and the Rat King yielded a clear quest and item payoff. The later Bag and shop let me convert finds into consumables and equip earned charms for a retry. | The road between the hook lesson and the first quest fight had too much navigation friction. The final cash payout is generous enough that I had little pressure to choose among ordinary supplies by that stage. | [Rats level-up][rat-kill], [Rat King payout][rat-win], [sale][sell], [charms][charms] |
| M7 Combat fairness and variety | 6 | The jian lunge, crossbow charge and guandao sweep deliver different approaches, and the ordinary melee pack reserves room between swings. I had useful choices between heal, dodge and attacking through an opening. | Fighters can approach simultaneously from different angles, especially with gunners, and I lost much of my life at Red Pole Den before I could place the whole pack. The rat elite’s windup was hard to use when the camera was inside the storefront. | [Rat King][rat-king], [Red Pole][band46], [Foundry][band1012], [enemy attack selection][enemy-source] |
| M8 Movement and rides | 8 | The Courier starts cleanly, can dodge into faster movement and has a responsive jump and grapple. The dive and umbrella use the same space very differently, and the train carried the character across Rail City. | City density and soft camera steering can make it difficult to keep an intended heading during longer moves. The first thugs fight among low awnings, where a lunge can carry the character several metres away from a sensible line. | [Crossing the square][square-walk], [hook][hook], [train][rail], [dive and glide][umbrella], [rat combat][rat-kill] |
| M9 Camera controls | 7 | Drawing the crossbow switched to first person and holstering restored third person, as specified. During the Dragon fight the third-person focus helped reacquire its head when I left look input alone. | With desktop pointer lock, a right-button hold took ADS to 1.00 and releasing returned it to 0.00. The requested persistent right-click aim toggle is absent. | [Ranged switch][crossbow], [melee return][band46], [RMB held][rmb-down], [RMB released][rmb-up], [boss frame][dragon-warning] |
| M10 Audio coverage | 7 | The runtime wires ward, combat, exploration and boss moods, district ambience, and effects for jian, grapple, thunder, rides and quest feedback. Cable-car bells, the train chime and changing storm beds are particularly useful coverage for places and motion. | Most districts share the exploration music mood. The mix, transitions, loudness and actual impact of any cue are unmeasured. | [Audio runtime][audio-source], [zone play notes][zone-next], [coverage notes](#screen-and-layout-checks) |
| M11 World systems and return | 6 | Rain strength, blackout and typhoon change visibility and movement, including the loss of umbrella support on the Crown. I opened the post-ending board and saw Iron Kite, Hollow Emperor and Coil Wardens ready to take. | Time of day stays blue hour and the event reset shown by the runtime is local to the district. The return loop exposes contracts and collections, with no evidence from this run of a sustained reason to revisit beyond their initial reward. | [Weather][blackout-combat], [storm tracker][storm], [post-ending board][end-board], [collectible][tile], [zone notes][zone-next] |
| M12 Play another zone | 8 | I would play another zone that keeps the hook, umbrella and authored boss windows. This one made me want a second attempt at the Dragon and gave me a concrete reason to equip earned charms and learn the shockwave. | The early routes and the Crown retry checkpoint still cost momentum. The ending was verified after an autopilot finish, following a hand-played attempt that reached roughly 6% boss HP. | [Pullout][umbrella], [retry loadout][charms], [last hand HP][dragon-last], [completion][ending] |
| A1 Courier model | 6 | The scarf, broad hat, long coat and lit jian create an identifiable hero at phone size. Drawing the repeating crossbow gives it a bespoke first-person model and sight. | Close shots show blocky fingers and limbs and little surface work. Gear differentiation reads mostly from weapons and the umbrella, with the outfit unchanged in the stages I played. | [Courier][arrival], [grapple angle][hook], [crossbow][ads], [Bag gear][bag] |
| A2 Courier motion | 7 | The scarf follows turn and acceleration, and dodging, landing, grappling and opening the umbrella are legible states. Regular movement had clear starts and stops in the square and across the well. | The short hop and tight-space lunge can reposition the camera much faster than the player can read the ground. At close angles, the feet and coat sometimes obscure how near the Courier is to a railing. | [Square movement][square-walk], [hook][hook], [jump to the Leap][leap-jump], [glide][umbrella] |
| A3 Combat motion | 7 | Lunge distance, a bright hit arc, brief impact freeze and knockback made strikes feel consequential. The guandao wide sweep worked materially differently from the quick jian chain. | Chained lunges can take the player a long way down an alley, making later hits and position hard to track. Foes on the ground and at the frame edge can disappear into nearby building geometry. | [Den strike][band46], [Foundry sweep][band1012], [Rat Alley camera][rat-kill], [combat inputs](#combat-checks) |
| A4 Enemy models | 7 | A low rolling sweeper, a raised-club rat, the tall and pale paper bride, and the dragon’s segmented body read as different shapes. The taller Foundry units also made their role legible before any text. | The early human variants share much of the same stylised body and only some have very distinctive equipment. A rare’s gold tint and louder plate do a lot of the differentiation work. | [Rat and sweepers][rare], [Rat windup][tap], [jiangshi][band79], [Foundry][band1012], [Dragon][m-dragon] |
| A5 Enemy motion | 7 | Sweepers rush differently from shiv carriers, and the lifted club and the hopping bride give the player early clues. The Dragon rises, coils, breathes and rests in ways tied directly to its openings. | Several ordinary enemies use similar pursuer locomotion and large lunges in close quarters. At the Storm Temple I could see simultaneous attack starts, but had trouble relating their effects to individual casters. | [Rat windup][tap], [Jiangshi][band79], [Crown pack][band1618], [Dragon rest][dragon-pearl] |
| A6 NPC models | 6 | Close-ups give Granny Mei her bun, jacket and seated silhouette, and Lam looks the part of the ward watch. Bilingual names and roles pair well with the varied costumes and props. | The articulation and faces are simple in the close conversation camera, which brings the shared limb shapes into view. Background walkers and several stall staff are recognisable mainly by outfit colour or title. | [Mei close-up][mei-shop], [Lam][lam], [Auntie Seven][auntie], [crowd][m-crowd] |
| A7 NPC motion | 6 | NPCs turn to face contact, and Granny Mei and Keeper Tam have recognisable seated and shrine poses. Crowd actors actually traverse the local streets and turn as they repath. | The dialogue close-up gives a largely held pose through multiple lines. Ambient walkers supply movement, but most named quest givers have little that reads as a daily routine. | [Mei][mei-shop], [Lam][lam], [Tam][tam], [crowd logic][crowd-source] |
| A8 Creatures and rides | 7 | Car and platform motion are readable on the line, and the great articulated Dragon has more character than ordinary mobs. Its head leads, the coils follow, and its entire profile changes before a slam or sweep. | Station and carriage furnishings are blocky from inside the moving car. The small hornets are hard to read close up and mostly communicate through their bright marks and hovering silhouette. | [Monorail][rail], [hornet][hornet], [dragon body][dragon-three], [train model][m-train] |
| U1 Title | 8 | The large lettering and red courier stamp feel specific to the city. The card dissolves into the living square and presents a single obvious start control for a new save. | The dark wash hides some of the strongest establishing details until the handoff. The initial and live states use nearly the same card with different amounts of world visible, which makes the transition easy to miss on a fast load. | [Boot][boot], [fresh title][title], [arrival][arrival] |
| U2 Loading | 5 | The branded warm ink line and “The ink is still wet” maintain tone instead of exposing engine status. The first load resolved into the start screen successfully in both launches. | It is mostly empty space with the same title artwork underneath. There is little detail to read or look at during a longer load. | [Boot frame][boot], [ready title][title] |
| U3 Minimal HUD | 4 | The gold map ring and current quest tracker are consistently readable, and the bottom of portrait is a predictable home for combat controls. The grapple reticle gives clear permission to act when an anchor qualifies. | Full HP, XP and often the quest list remain visible at peace. Banners, loot lines, markers, an event tracker and two fire controls can all occupy the view at once, and up to three toasts stack. | [Peaceful frame][arrival], [Ranged HUD][crossbow], [combat feed][band46], [blackout][blackout-combat] |
| U4 Phone HUD | ? | The emulated portrait and landscape layouts maintain clear thumb clusters and resize successfully. The physical layouts and measured control bounds are recorded below. | Real iPhone touches and safe areas remain unmeasured. The emulated ranged layout exceeds the combat action budget. | [Portrait][crossbow], [landscape][rail], [HUD measurements](#screen-and-layout-checks) |
| U5 Desktop HUD | 7 | The desktop layout has a central keyed action bar, large HP and boss strips and a readable minimap. It left most of the middle open for the dragon, ground circles and world markers. | The action row keeps unavailable or rare-use slots visible and the marker/quest relationship still needs work. There is no exposed way to tune layout density for a longer session. | [Golden Carp][carp], [Dragon telegraph][dragon-warning], [desktop ranged][rmb-down] |
| U6 Minimap | 7 | At a glance it shows blocks, streets, north, player heading, goal on the rim and hostile dots. The nine streets each get their own title and geometry, and the map turns with the camera. | Several different rim markers cluster when the target is outside range. At the fixed 62 m radius it cannot show which turn connects to a target across several blocks or on another level. | [Square][arrival], [Rat Alley][route], [landscape rail][rail], [minimap code][map-source] |
| U7 Zone map | 5 | The vertical card list shows all nine districts, level bands and tracked destination. After unlocking Dragon Line the list also reports docks and allows travel from attuned stops. | It is an itinerary, with no plan of individual streets, no useful fog or legend, and no path from a landmark to the stair entrance. The only plan I could use for turns was the small minimap. | [Zone map][map], [Dragon Line log][bot-log], [minimap][route] |
| U8 Character and inventory | 7 | Character stats, consumables, charm slots and six weapons are available in one Bag. The locks explain the approximate story milestone and items show their effect and current count. | Long lists make it harder to compare equipment or spot an item received mid-fight on portrait. The stat panel gives the numbers without a preview of the effect on the hero’s model. | [Early Bag][bag], [shop ownership][buy], [staged weaponsmith][m-smith] |
| U9 Quest HUD and log | 7 | The active quest shows objective counts that respond to combat and exact district hints. Main, side and bounty sections are distinct, with reward and track buttons. | The log lists many future jobs far from the player, which lengthens a narrow scroll. The marker shows bearing and range even when the route to an elevated or buried objective needs a different approach. | [Quest log][quest], [wall tap][tap], [blackout counters][blackout-combat] |
| U10 Chat and shop UI | 5 | The buy and sell tabs show prices and counts, and a click updates inventory and cash with quick confirmation. The vendor dialogue and store share the same strong editorial typography as the other panels. | There is no chat control or unread badge in the layouts I checked. Repeated vendor opening is mediated by conversations and the portrait list shows relatively few rows without scrolling. | [Buy][buy], [Sell][sell], [Mei vendor doorway][mei-shop], [screen checks](#screen-and-layout-checks) |
| U11 Hints and player chrome | 5 | There is a practical local prompt for interacting and a highlighted reticle for a usable grapple. The normal HUD stays in character without perf or debug chrome. | The hook lesson repeats a generic instruction without marking the first good anchor, and the second wire-tap never gets a clear spatial hint. “Call the Dragon Line” can appear even while the system is asleep. | [Wrist lesson][hook], [wall tap][tap], [checkpoint return][restart] |
| P1 Placeholder check | 6 | Named routes use deliberately placed signs, lanterns, awnings and ground finishes with little obvious debug scenery. The Throat and rail are built with recognisable structures and railings. | Several backstreet props, light panels and crates read as plain boxes with sparse material cues. A functional objective can appear as a generic beacon or be swallowed by one of those boxes. | [Backstreet][backstreet], [pawn frontage][pawn], [rail car][rail], [buried tap][tap] |
| P2 Style consistency | 6 | Ink edges, muted masonry, lantern warmth and gold interface trim are consistent across the route. Quest writing, shop goods and environmental names feel made for the same city. | Secondary shops can be presented as interactive while their frontage hides the actual NPC. Repeated awnings and bare rectangular backs make off-axis views feel less considered than the main landmarks. | [Opening][arrival], [pawn frontage][pawn], [Auntie Seven][auntie], [fort][m-fort] |
| P3 All-angle finish | 5 | The landmark silhouettes retain their identity from street and elevated views, including the central bore of the Stack. Most open-street angles keep useful distance cues through rain and window light. | Looking upward after a hook or turning in Rat Alley can reduce the frame to a flat underside or near wall. The edge views checked were less consistently framed than the square, market arch and arena. | [Upward hook][hook], [camera occlusion][rat-king], [Throat overhead][m-throat], [backstreet][backstreet] |
| P4 Physics | 4 | The street and wall boundaries generally held, and death placed the player back at a solid checkpoint. Jumping at the facade was accurately recognised near the second wire-tap. | Collision and camera visibility disagree in the alley, enough that a fight becomes unreadable. The buried tap and the unreachable side of Ho’s shop are concrete mismatches between authored interactables and solid geometry. | [Rat camera][rat-king], [tap][tap], [Ho][pawn-south], [return][restart] |
| P5 Stability | 5 | Quest counters and the Lantern Market checkpoint survived a real death. The level-20 run reached the ending with zero logged autopilot anomalies or fallbacks across its recorded checkpoints. | The Dragon was back at full HP after death while still in phase two, and I fell below its stored checkpoint while opening the Bag. Repeated external termination of both browser and server limited long-session verification, with no recorded game exception for those stops. | [Ordinary death][death], [restart][restart], [Crown death][dragon-death], [Crown respawn][dragon-restart], [trace][boss-log] |
| P6 Phone frame rate | ? | Sampled desktop Chrome could show roughly 53–60 fps at phone sizes, with ~1.06–1.95 M triangles across sampled phone-size scenes. The overlay-equivalent counters were readable through the game’s debug handle. | This is headless desktop Chrome under shared machine load, at device-pixel ratio 1. Streaming hitches and sustained frame rate on iPhone remain unmeasured. | [Samples][checks], [zone play notes][zone-next], [layout measurements](#screen-and-layout-checks) |
| P7 Sanity run | 7 | The recovery playthrough used a fresh level-1 save and reached a level-20 completion card through the shipped autopilot and real inputs. Normal combat death respawned to the saved dock, and “Walk the Stack” restored control and let me open endgame bounties. | The intended continuous manual run is unverified, and the bot warps and simulates some traversal steps. My final hand attempt was interrupted before the kill and the restored run used the bot to finish that fight. | [Bot stages](#combat-checks), [death][death], [restart][restart], [finish trace][boss-log], [completion][ending], [endgame wall][end-board] |

## Category scores

Each category averages its measured criteria. The overall score weights all six category scores equally.

| Category | Score / 10 | `?` count |
|---|---:|---:|
| Graphics | 7.33 | 0 |
| Good zone, good content, good world | 7.27 | 1 |
| Good and fun MMO | 6.83 | 0 |
| Well animated, well detailed | 6.62 | 0 |
| UI and HUD well designed | 6.00 | 1 |
| Polished and detailed, no slop | 5.50 | 1 |
| **Overall** | **6.59** | **3** |

## W9 timings

Clock starts at title handoff. Times are active game seconds, with the update loop parked between input segments for tool pauses. Times of a still or state sample are rounded to its capture, while the three tap interactions and the first kill level-up were recorded as game events. The browser disappeared after 4:04, so the sample ends there. Loot, banners that only repeat an objective, and XP notices are excluded from the notice count.

| Game time | New notice | Interaction or set piece | Evidence |
|---|---|---|---|
| 0:03 | Taiping Ward and the lantern square under another street | Opening view and first objective | [Arrival][arrival] |
| 0:07–0:09 | Sergeant Lam at the south arch | Showed papers and received the Jade Rabbit lead | [Lam][lam] |
| 0:30–0:33 | Jade Rabbit facade and Granny Mei | Delivered the seal and unlocked the wrist hook | [Square crossing][square-walk], [delivery][mei] |
| 0:41–0:49 | A usable banyan anchor above street height | First zip and two more grapples completed the lesson. The resulting dialogue pointed east to Rat Alley. | [First hook][hook], [lesson][hook-finish] |
| 1:02 | Bounty Wall and its available contracts | Read the wall and accepted Rat Tails | [Board][board], [journal][quest] |
| 1:07–1:10 | Tin Hau Shrine and Keeper Tam | Accepted Incense Money from the shrine keeper | [Tam][tam], [journal][quest] |
| 1:10–1:57 | Similar side streets on the way to the pawnshop | Two blocked approaches and a map and journal check. The pawnshop finally discovered at about 1:57, with Mr. Ho’s label visible through the wall. | [Zone map][map], [pawnshop][pawn] |
| 2:24–2:31 | Gilded Sweeper at a backstreet corner | Fought and killed the rare | [Rare encounter][rare], [fight][rare-win] |
| 2:31–3:30 | Long navigation gap before Rat Alley | Changed direction around several solids and used a collision read to plan the last approach. Traveled 25 game seconds on the final joined route. | [Backstreet][backstreet], [arrival at Rat Alley][route] |
| 3:30–3:34 | Rat Alley and the two rat types | Fought the first story pack, met the kill count and reached player level 2 at 3:33.42 | [Rat Alley][route], [fight][rat-kill] |
| 3:44.51, 3:47.96, by 3:51.81 | Three taps along the alley, one elevated and concealed | Removed the two street taps. Jumped and pressed interact outside the buried wall tap to clear the step. | [Street taps][taps], [wall tap and the Rat King’s introduction][tap] |
| 3:52–4:04 | Rat King Lo and the opening of the Heart Pavilion quest | Named elite fight and observed payoff at player level 3. The browser and server stopped after this capture. | [Elite engagement][rat-king], [payoff][rat-win] |

The opening clusters discoveries and interactions within the first minute, and the pawnshop and Rat Alley approaches leave documented gaps of roughly 50 and 66 seconds between noticed landmarks. Rat King Lo was the one named encounter set up and resolved in the measured segment. Later footwork, the Blackout, the Throat dive and the Crown fights occurred after recovery and are outside this sample. The 15-minute cadence remains unmeasured.

## Combat checks

The first journey from the title used normal quest and fight inputs with no boosts or warps. I drove the keyboard, interact actions and look deltas through the real input handler in the assigned headless session. After the first route attempts to Rat Alley I read the collision layout to choose waypoints by hand. The helper ran manually chosen input segments at the normal delta and parked the simulation while I inspected the evidence. The consecutive browser and Vite exits cleared the first save before minute five. The second journey started at level 1 via `?touch&bot`, and I used the built-in autopilot with `godmode:true` between hand fights, and debug placement to pick up a district or encounter. Restores after later exits loaded exported game-earned browser state. The bot’s heal and invulnerability could carry briefly after a stop. The Crown sample shows the invulnerability timer reaching zero, and the long hand-played boss attempts used only the earned gear, action inputs and consumables.

| Band or check | What I played or saw | Evidence |
|---|---|---|
| 1–3, Taiping Ward | Jian swings and skill killed the Gilded Sweeper and the Rat Gang pack. Cut all taps and killed the named Rat King Lo after taking damage and using a heal. | [Rare][rare-win], [rat pack][rat-kill], [elite][rat-win] |
| 4–6, Lantern Market | Crossbow and jian against the Red Pole Den. Five kills, then a real death with 5/8 steps saved. Respawn restored 144 HP at the dock and reduced cash from 838 to 797. | [Crossbow][crossbow], [Den][band46], [death][death], [restart][restart] |
| 7–9, Ghost Alleys | Fought Paper Brides on Paper Offering Street and killed one, then triggered Shek’s Blackout through dialogue. Took the event to 3/8 and the main objective to 2/8 by hand. | [Paper Brides][band79], [event start][blackout], [event fight][blackout-combat] |
| 10–12, Rust Foundry | Guandao against Furnace Enforcers and welders, five kills and a drop from 339 to 261 HP. A White-Flame Welder survived the sampled fight. | [Foundry approach][foundry], [Foundry fight][band1012] |
| 13–15, Sump | Used consumables, dodge, jian and skill at the Stilt Village against Drowned Ones and Net-Wrapped Drowned. Four kills, with healing and incoming damage visible in the same encounter. | [Stilt Village][sump], [Drowned fight][band1315] |
| 16–18, Crown | Fought a mixed pack with Thunder Prior Hong, monks and acolytes, taking heavy ranged pressure and retreating. Tried ranged fire against the landing hornets, then killed a Crown Hornet during the arena sequences. | [Temple][storm], [temple fight][band1618], [landing hornets][hornet], [arena add][dragon-pearl] |
| Level 20 Dragon, by hand | Warped to Dragon Crown while the quest was active, and it engaged normally. Dodged the red slam marker, attacked the grounded pearl with the rope dart, and hit adds through phases two and three. Attempt one died at phase two after taking the boss to 10,550 HP. Attempt two equipped three drops from the dungeon route, used the hook to re-enter a rest window and reached 1,463 of 24,544 HP before the lane stopped again. | [Rise][dragon-rise], [slam][dragon-warning], [first rest][dragon-pearl], [death][dragon-death], [charms][charms], [phase three][dragon-three], [grapple and punish][dragon-hook], [last hand state][dragon-last] |
| Fresh save to completion | The recorded assisted route advanced through all 22 main quests at normal simulation speed. Recorded stages through Rail, the Sump and the Pagoda show zero fallbacks, with grapple, rooftop, freefall and glide credit simulated by the bot. The final reloaded attempt ran the shipped autopilot through the Dragon in 15 real seconds, reached level 20, showed the card and returned control when I pressed Walk the Stack. | [To Rail][bot-log], [Foundry to Sump][sump-log], [Fort to Pagoda][pagoda-log], [Dragon][boss-log], [card][ending], [endgame wall][end-board] |

The Crown retry warrants a reproduction test. At death the boss was phase two and returned from 10,550 to 24,544 HP. The dead player still met the on-ring test. The runtime can re-engage and reapply death healing while the player remains there. The checkpoint read `(10.9, 438.3, -9)`, then the revived Courier fell to `y=419.1` during the Bag interaction. The second pull began with full boss HP and phase two preserved. [Death][dragon-death], [respawn][dragon-restart], [equipped while falling][charms], [retry][dragon-retry], [boss runtime][dragon-source]

## Screen and layout checks

| View or screen | Observed | Evidence |
|---|---|---|
| Boot and title | Both the inky loading card and the live portrait title rendered. Started a fresh journey with the title controls. | [Boot][boot], [title][title], [arrival][arrival] |
| Map, character, inventory, quest log | Opened the Stack map, Courier stats and items, and Main, Side and Bounty sections and cards. Checked bag details and equipped the Gauntlet, Fan and Rosary through the character UI. | [Map][map], [Bag][bag], [quests][quest], [equipped charms][charms] |
| Shop and chat | Opened Granny Mei’s shop through dialogue, bought Aged Pu’er for 55 cash and sold Scrap Iron for four. Checked the HUD, menu tabs and controls for chat. The life and dialogue systems have no chat panel or chat icon. | [Conversation][mei-shop], [buy][buy], [sell][sell], [desktop HUD][carp] |
| Phone portrait, 402×874 | First-person sampled nine action buttons, excluding the stick. Primary 84×84 px at x298/y746, with 46–62 px secondaries. Attack, jump and dodge retained the same centres across the sampled draw transition. The tracker extends under the 84 px map and the off-hand fire button occupies the lower left plus the right-hand main fire button. | [Peaceful portrait][arrival], [ranged portrait][crossbow], [combat portrait][band46] |
| Phone landscape, 874×402 | Seven visible melee action buttons and nine in ranged, excluding the stick. Primary 84×84 px at x746/y284, about 21% of viewport height, with 46–62 px secondaries. The minimap changes side, the three status bars move to the foot and the action buttons remain in the same corner in the tested landscape switch. | [Landscape melee][rail], [landscape ranged][landscape-ranged], [measured samples][checks] |
| Desktop, 1440×900 | Key-labelled hotbar, boss banner, large minimap and contextual interact prompt. Native pointer lock worked, right mouse hold raised aim to about 1.00 and release returned it to about 0.00. | [HUD][carp], [RMB down][rmb-down], [RMB up][rmb-up], [boss telegraph][dragon-warning] |

Headless Chrome samples at DPR 1 ran at about 53–60 fps. One portrait Red Pole sample showed 184 calls, 1.13 M triangles and 347 MiB JS heap. Rail City in landscape showed 175 calls, 1.32 M triangles and 652 MiB JS heap, and the Foundry fight showed 204 calls, 1.73 M triangles and 612 MiB JS heap. A post-warp Leap snapshot peaked at 200 calls, 1.95 M triangles and 1,237 MiB JS heap, then the descent snapshot read 182 calls, 1.48 M triangles and 526 MiB JS heap. These were short samples during the shared run. GPU memory and real phone touch and performance stay unmeasured. [Samples][checks], [zone QA notes][zone-next]

Audio was scored on implemented coverage. The code sets ambience by street and music moods for peace, exploration, combat, the final boss and victory. There are distinct shots, swings, hits, bells, thunder, rail and quest effects, with separate rain and storm loops. Audible quality, balance and transitions remain unmeasured. [Audio runtime][audio-source], [zone QA notes][zone-next]

## Top five strengths

1. The Throat makes the nine-floor idea playable. Hooking up, dropping through the well and opening the umbrella show more about its size than the map ever could. [Grapple][hook], [umbrella pullout][umbrella]
2. The Dragon is a legible set piece at its best. Its breath, sweep, marked slam and pearl window asked me to change movement and gave a real reward for timing the hook. [Slam][dragon-warning], [pearl][dragon-pearl], [grapple punish][dragon-hook]
3. Distinct districts have coherent ink and light. Tall rail structures, hot metal at the furnace and the crowded lantern palette carry different identities around the same central geography. [Rail][rail], [furnace][m-furnace], [market][m-market]
4. The first NPCs and side jobs are part of the place. Lam’s instructions, Mei’s seal and Tam’s offering purse have local motives and tangible rewards. [Lam][lam], [Mei][mei], [Tam][tam]
5. The core weapons reward different inputs. A crossbow can charge and chain, a guandao sweeps groups, and the rope dart was an effective answer to the Dragon’s close window. [Crossbow][ads], [Foundry fight][band1012], [pearl][dragon-pearl]

## Top ten gaps

Ranked by expected effect on world play and MMO fun.

1. Make the mandatory Rat Alley wall tap visible and reachable on a deliberate route. The successful jump interaction took place beside a solid box collider that covers the objective itself. [Wall tap][tap]
2. Give the district map actual routes and floor transitions. Plot the alleys to a goal and make stairs, drop routes and the nearest usable entrance distinguishable. [Stack map][map], [Rat Alley approach][route]
3. Fix Crown death and re-entry. Anchor the retry on solid ground and reset or preserve both the HP and the phase consistently. [Boss death][dragon-death], [retry][dragon-retry]
4. Keep both actors in frame in the Rat King’s alley fight. The camera disappeared into the frontage during a dangerous part of the encounter. [Occluded fight][rat-king]
5. Budget ranged volleys and communicate off-screen danger. Several casters and the Prior started attacks together even though ordinary melee has a token budget. [Red Pole][band46], [Storm Temple][band1618], [attack selection][enemy-source]
6. Give backstreet journeys smaller reasons to stop. One visible route cue, optional interaction or planted encounter per branch would give the long walk to Rat Alley a less uniform middle. [Backstreet][backstreet], [timing table](#w9-timings)
7. Place shopkeepers and collectibles relative to passable geometry. Mr. Ho’s marker showed behind solid frontage from both approaches, leaving the supposed shop less useful than the usable Jade Rabbit. [Pawnshop][pawn-south], [Jade Rabbit][buy]
8. Make event resolution legible. The Blackout’s timed goal and main objective look like the same job, and the expiry toast has little persistence or consequence. [Dual counters][blackout-combat], [event runtime][event-source]
9. Give named NPCs repeat activity and track player-style presence. Walkers and fixed poses give a baseline, while a larger role for recurring characters or travellers would make repeated arrival feel different. [Square][arrival], [Mei][mei-shop], [crowd][m-crowd]
10. Smooth the economy’s reward spikes and put late cash to work. Rat King loot and the long quest line supplied far more cash than regular consumables require, so there is little pressure to make choices. [Rat King reward][rat-win], [shop][sell], [endgame board][end-board]

## Fix first

- Put the second Rat Alley wire-tap outside solid collision, and verify its street-level cue and intended climb with a new save. [Wall tap][tap]
- Fix the Crown retry checkpoint and ensure death applies the reset once. Verify the boss bar, phase, respawn footing and route back in the same attempt. [Crown death][dragon-death], [Crown retry][dragon-retry]
- Fix the camera occlusion at the Rat King and the inaccessible interaction at the pawnshop approaches. [Rat King][rat-king], [Pawnshop][pawn-south]
- Implement the requested right-click aim toggle while retaining the smooth draw and holster transition. [RMB held][rmb-down], [RMB released][rmb-up]

## Verdict

Nine Dragon Stack is a fun solo MMO zone in its authored sequences. The rainy square, the move from rooftops into the Throat and the Dragon’s rest windows make one continuous city feel worth playing. Route guidance and interaction placement are below the polish bar, particularly where the story sends the player through a wall or combat camera. The Crown’s retry also needs to land the player on solid footing and leave the fight in a coherent state. I reached all three phases by hand and would return to the city for another attempt. The completion card and post-ending contracts were verified on the separate assisted finish.

```json
{
  "zone": "Nine Dragon",
  "side": "cleanroom",
  "sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
  "author": "codex",
  "scores": {
    "G1": 8,
    "G2": 7,
    "G3": 7,
    "G4": 6,
    "G5": 8,
    "G6": 8,
    "W1": 7,
    "W2": 8,
    "W3": 8,
    "W4": 8,
    "W5": 8,
    "W6": 7,
    "W7": 8,
    "W8": 6,
    "W9": null,
    "W10": 5,
    "W11": 7,
    "W12": 8,
    "M1": 6,
    "M2": 7,
    "M3": 7,
    "M4": 6,
    "M5": 7,
    "M6": 7,
    "M7": 6,
    "M8": 8,
    "M9": 7,
    "M10": 7,
    "M11": 6,
    "M12": 8,
    "A1": 6,
    "A2": 7,
    "A3": 7,
    "A4": 7,
    "A5": 7,
    "A6": 6,
    "A7": 6,
    "A8": 7,
    "U1": 8,
    "U2": 5,
    "U3": 4,
    "U4": null,
    "U5": 7,
    "U6": 7,
    "U7": 5,
    "U8": 7,
    "U9": 7,
    "U10": 5,
    "U11": 5,
    "P1": 6,
    "P2": 6,
    "P3": 5,
    "P4": 4,
    "P5": 5,
    "P6": null,
    "P7": 7
  }
}
```
