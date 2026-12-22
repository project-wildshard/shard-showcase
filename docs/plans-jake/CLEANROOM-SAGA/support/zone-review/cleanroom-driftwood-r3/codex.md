# Driftwood Isle · V3 zone review

| Field | Review |
|---|---|
| Side and author | Clean room · Codex |
| Review SHA | `a7e9b133` · round 3, after V3 |
| Room | `~/projects/game-demos/driftwood-clean-room` · reviewed from the supplied scratch export of the pinned build |
| Date | 2026-12-22 |
| Starting state | Fresh browser profile, level 1 from Wash Ashore, default Fair Wind. The first playable origin was the Castaway Camp beach. |
| Prior-score exposure | The shared session brief displayed what appeared to be an older Driftwood R2 aggregate. I based these scores on this V3 play and my captures. |

The supplied build launched using `node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5464 --strictPort` from the supplied `src`. `agent-browser --session zr-driftwood-r3-cleanroom-codex open http://127.0.0.1:5464/` loaded the bare game. The opening was played with keyboard and pointer at 402 × 874, including an actual death and restart, through the four-crab quest and into the sailcloth step of A Boat of Your Own. I reached level 6 while exploring. I used read-only clock, position and yaw for this stretch and left progression to player input. Later checks used 402 × 874 portrait, 874 × 402 landscape and 1440 × 900 desktop. Emulated touch pressed the combat buttons in portrait and landscape.

I adapted only the runner launch to the supplied preview and the same browser session. `node tools/bots/road.review.mjs --name r1 --form portrait --seed 1 --port 5464 --stuck 280` cleared quests 1–8 from a fresh save and stalled at the Lanternroot Riser exit. `--name r2 --form desktop --seed 1 --port 5464 --save tmp/road/r1/after-mq08_beacons.json --stuck 160` got off the riser and accepted quest 9, then stalled at Port Barnacle. `--name r3 --form desktop --seed 1 --port 5464 --save tmp/road/r2/last.json --open-water --stuck 190` relocated the existing Sandpiper once into open water, then the runner cleared quests 9–13, all remaining bosses and the end card by input. The runner uses the room's fixed clock with rendering between captures. Its road trace establishes completion with that intervention.

I used bot saves and the room's debug adapters to reach later arenas and traversal starting points. I then chose and sent live key, mouse or touch inputs for every hand-played exchange. I fought Rustjaw, Scuttle, Maw and Old Hunger by hand, broke one of Old Hunger's tentacles, and used the bot to verify the full wins and ending. The late motion and combat timings use `tools/media/init.js` with `?media` at fixed 60 Hz. The opening timings use the bare game's clock.

Evidence paths in the table are relative to [the review scratch folder](../../../../../../tmp/zone-review/driftwood-r3-cleanroom-codex/). `opening-play.md` gives the timed manual record and `later-play.md` records the checkpoint fights and tests. `src/tmp/road/r1/`, `r2/` and `r3/` are this review's own bot outputs. The supplied build had no media library, so every cited frame here came from this run.

## Criterion scores

| Id | Score | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| G1 · Look and feel | 8 | The first playable shoreline carries the same visual language as the title. The giant rings, clean turquoise water, orange cliffs and Kit's red neckerchief give the isle a silhouette and palette I could recognise from across the bay. | Broad cliff faces and some of the distant rock needles repeat their shapes. Close to foliage, dithered cutouts can break up clean edges. | `captures/03-intro.png`, `captures/05-shore.png`, `captures/07-camp.png`, `captures/113-headland.png` |
| G2 · Zone detail | 7 | Tied poles, shutters, pots, crates, starfish and little plants give the camp a lived-in scale. The Marigold has plank seams, overgrown seams at the waterline and debris set against a bare tide flat. | Grass on the starter hill repeats in thick curtains. Some timber supports and orange rock faces flatten into broad facets from close to the wall. | `captures/13-stairs.png`, `21-meadow-route.png`, `128-wreck-board.png`, `188-harbour-whistle.png` |
| G3 · Light and image | 8 | Dusk puts gold on the sea and keeps the grass a readable green. The night coast stays cobalt, and the caustics, reflections and pale light columns make the water and the dry floor below it read as different spaces. | Rain and the foreground water at the Throne can wash detail out of a face. Hard shadows and a few spikes of specular white look stark on equipment and skin. | `captures/138-north-ridge.png`, `142-stair-attempt.png`, `171-dive.png`, `200-old-hunger-emerges.png` |
| G4 · Composition | 7 | From the camp and headland the clothesline, mast and stair rails point the eye out to recognisable landmarks. The zipline carried the camera from the lookout to a clean view across the shallows. | At ordinary camera height foliage, hut edges and deck furniture sometimes fill the frame. The Scuttle rail and sail can leave the boss or Kit only partly in view at melee range. | `captures/06-koa-approach.png`, `84-lookout-base.png`, `193-scuttle-fight.png`, `211-zipline-ride.png` |
| G5 · Biome distinction | 8 | I could tell the open sand and orange grass cliffs, the black wreck teeth, floodlit Keep and deep blue Palace apart without reading their labels. Lanternroot and the pale Throne communicate that one is a settlement and the other a large ceremonial space. | Open crossings between the smaller islets can show long strips of the same sea and sky. Some of the Palace stone shapes read as a simpler version of the carved Keep masonry. | `captures/125-wreck-entry.png`, `198-maw-desktop.png`, `204-palace-undersea.png`, `214-lanternroot-arrival.png` |
| G6 · Effects | 8 | The foam maps the tide lines and the underwater caustics let me read depth before diving. Rain fronts, red attacks and the oily-white wall around Old Hunger each use a distinct visual rhythm. | Deep effects and bright floor paint sometimes compete with the silhouette inside them. On a crowded deck, trails, hit numbers and scenery can cover the first part of an enemy motion. | `captures/76-sailcloth-perch.png`, `171-dive.png`, `193-scuttle-fight.png`, `200-old-hunger-emerges.png` |
| W1 · First five minutes | 7 | The storm-to-beach opening establishes Kit as a person looking for Marin. The first quest gives a visible person, a four-kill counter and a camp to return to, and I turned it in within the opening sample. | I initially followed the marker into a hut and then across the side of the meadow lip. The first combat can turn lethal while the player is still learning the camera and the difference between a heavy hit and a roll. | `opening-play.md` at 0:00–4:56, `captures/04-shipwreck.png`, `25-crabs.png`, `39-koa-reward.png` |
| W2 · Zone depth | 8 | The same zone supported a low-tide foot crossing, a shallow dive, a moving pirate deck, a dry Keep and a submerged arena in my play. A main story ran through all of them with a distinct way in and out of each. | The repeated crosses between giver, embark point and destination sometimes stretch a small objective. More of the surface patchwork is legible from a distance than I found rewarding to cross by foot or swim. | `captures/123-low-tide-wreck.png`, `190-scuttle-landscape.png`, `198-maw-desktop.png`, `205-palace-fight.png`, `src/tmp/road/r3/run.log` |
| W3 · Quests | 7 | Washed Ashore and the boat quest gave me a reason to meet Nana and circle the island. The road joins those practical errands to a voiced 13 main quests with a reunion, a final fight and a supper payoff. | Main-quest starts still ask for a fair amount of material collection and returning along the same path. The lookout step held my opening run even after I had understood what the quest asked for. | `captures/12-journal.png`, `39-koa-reward.png`, `67-plank-prompt.png`, `90-lookout-turn.png`, `src/tmp/road/r3/run.log` |
| W4 · Enemies and bands | 7 | I fought across all six advertised enemy bands. Crab pinches, gull dive lines, gunner bombs, ship sabres and an angler's lure made me change how I closed or dodged. | The first bands reuse gulls and crabs across many shores. I saw the elite label and fought Old Pincer, but got little readable evidence of rare-variant behaviour in the normal opening. | `opening-play.md`, `later-play.md` band table, `captures/116-old-pincer.png`, `132-wreck-find.png`, `208-cutthroat-fight.png`, `206-palace-angler.png` |
| W5 · Special bosses | 8 | Rustjaw uses his bell and the wreck wall, Scuttle fights on a moving ship, Maw adds ring attacks and marines, and Old Hunger made me cross the room and break a separate tentacle. Those were four different places and four different fights under my own inputs. | The Scuttle camera edge and gang-up on boarding made the opener harder to read than the Rustjaw or Maw opener. The bot finished the six story bosses, while my hand trials covered openings and exchanges rather than full kills. | `later-play.md`, `captures/185-rustjaw-hit.png`, `193-scuttle-fight.png`, `198-maw-desktop.png`, `203-old-hunger-exchange.png`, `src/tmp/road/r3/ledger.json` |
| W6 · Combat activities | 7 | Feeding Frenzy ran as an optional timed defence with an actual payout. The bounty board worked as a separate first-kill loop, and the named Old Pincer fight gave the ordinary crab field a harder pocket. | The board pays for kills I was already making and mostly asks for a separate claim. I found more variation in the encounters than in their optional objective verbs. | `opening-play.md` at 5:13–5:50 and 12:19–12:50, `captures/55-frenzy-clear.png`, `146-stair-base-aligned.png`, `157-bounties-claimed.png` |
| W7 · Non-combat activities | 8 | I crossed the window at the Stepping Sands, dove and surfaced at Twin Palms, read a lookout vista, and rode the zipline down to the sand. The opening lift gave a useful clue about unlocking a second route and later carried me between the two worlds. | The zipline is one-way and its starting deck was much easier to identify from the map than to reach in the opening. The deep ride and vista build the world more than they offer a puzzle to solve. | `captures/123-low-tide-wreck.png`, `171-dive.png`, `210-lookout-vista.png`, `211-zipline-ride.png`, `214-lanternroot-arrival.png` |
| W8 · Exploring pays | 7 | Twin Palms announced an actual discovery and XP after my swim. At Cutthroat Point I found and opened a chest after the fight for 100 sand dollars and Ginger Fizz, and the lookout vista credited XP. | Some small glints were easy to miss among plants, enemy markers and posts in the opening. The cache check used a debug transfer to Cutthroat Point, so it establishes a reachable reward and its tell, with limited evidence for the broader secret routes. | `captures/170-twin-palms.png`, `209-cutthroat-cache.png`, `210-lookout-vista.png`, `later-play.md` |
| W9 · Density and flow | 7 | In 15 game minutes there were about 30 notices, 20 interactions and three set pieces. The opening, camp defence and low-tide wreck arrived far enough apart to let the smaller encounters breathe. | The averages hide overlong periods around the lookout and clusters of events in camp. Short unpaused inspection gaps remain in the clock, and interactions during one visit make the rate look denser than the walks between them. | `opening-play.md` counting pass and W9 table below |
| W10 · Traversal and route reading | 4 | The stacked waypoint and minimap did eventually lead around the meadow, and the tide gave a readable walking route to the wreck. The zipline landed on Twin Palms under normal input. | On the lookout route I repeatedly went beneath the stair or deck while the tracker alternated between climbing and returning to the foot. At Port Barnacle the boat settled visibly out of reach from the harbour floor, and I had to back out of a cliff-and-hut wedge in camp. | `captures/90-lookout-turn.png`, `113-headland.png`, `162-stair-ramp.png`, `188-harbour-whistle.png`, `212-zipline-landing.png` |
| W11 · Happenings | 8 | I saw the tall event beam, read the live counter, won Feeding Frenzy, and later saw it expire while I was away at the wreck. The fail branch replaced the event counter with a specific outcome. | A repeat of the same event arrived before the boat quest was done. Its gulling attack reached me while I was working on navigation elsewhere around the starter island. | `captures/48-beach-plank.png`, `55-frenzy-clear.png`, `118-stair-foot-night.png`, `130-wreck-deckhand-fail.png` |
| W12 · Signature | 8 | The planet in the sky changes where I can walk, and the held-up sea becomes a visible ceiling over somewhere I can stand and fight. Boarding the Gull and looking through the water wall at Old Hunger delivered on that setting. | Some repeated quest errands could belong to any MMO island. The strongest sea and depth mechanics reach players after a start whose navigation can stall them. | `captures/123-low-tide-wreck.png`, `190-scuttle-landscape.png`, `200-old-hunger-emerges.png`, `211-zipline-ride.png` |
| M1 · Feels alive | 6 | Camp dialogue, sailors in the zone feed and an event that starts and expires while I am elsewhere form a credible local scene. Pip, Juno and Nana have different occupations and different lines about the weather and wildlife. | The chat repeat rate grows quickly, and the same names often deliver hints. I only saw simulated adventurers and did not establish a range of convincing NPC schedules over a day. | `captures/17-pip.png`, `45-chat.png`, `130-wreck-deckhand-fail.png`, `154-juno.png` |
| M2 · Levels and con | 7 | Kills moved me through the first levels, and the sword physically changed at level 5. I met distinct level brackets and an elite, and the map legend relates band colours to route choices. | Rewards and incidental kills move through several early levels before the next main quest is complete. The level number is more obvious than the level-based eligibility of a quest giver. | `captures/32-crab-combo.png`, `126-wreck-map.png`, `146-stair-base-aligned.png`, `166-blade-growth.png` |
| M3 · Hub | 8 | Castaway Camp gives the player a keeper and merchant, a bounty clerk, a painter, a fire and a separate physical reward board within a small loop. The initial quest and the hunt rewards send the player back there with tangible reasons. | Nana handles story, supply and part of the tutorial in the same conversation, so repeated visits often reopen a line I have read. The shoreline camp has fewer reasons to gather once the boat and supplies are sorted. | `captures/10-koa-talk.png`, `17-pip.png`, `40-shop-buy.png`, `154-juno.png`, `156-bounties.png` |
| M4 · Quest, chat and shop systems | 7 | I accepted and turned in a quest, watched objective progress, opened chat, bought Coconut Water, sold a shell and used the drink. Currency and HP changed by the amounts the panels led me to expect. | Mouse-to-chat focus was awkward when the game held pointer lock. The shell title row did nothing when I clicked it, while clicking the separate green price performed the sale. | `opening-play.md` at 4:56–5:02, `captures/39-koa-reward.png`, `40-shop-buy.png`, `42-bag.png`, `44-sold.png`, `45-chat.png` |
| M5 · Loot and economy | 7 | Kills and first-kill bounties pay currency, the chest paid a consumable as well as cash, and food materially changed a fight. The shop also exposes boat fittings, which tie a sink to the new crossing loop. | The first cash sink I actually wanted was healing. Cash stacked quickly from events, bounties and one chest, and I did not establish a sustained endgame spend. | `captures/40-shop-buy.png`, `44-sold.png`, `55-frenzy-clear.png`, `157-bounties-claimed.png`, `209-cutthroat-cache.png` |
| M6 · Core loop | 7 | A crab fight paid XP, a title and a quest turn-in, then the next task gave purpose to the new level. The fifteen-minute sample had a completed quest, a won happening and a visible weapon growth. | The player can outlevel the first islands while still trying to secure the first boat. Getting stuck at the lookout shifted the session payoff from travel progression to incidental kills and rewards. | `opening-play.md`, `captures/36-four-crabs.png`, `39-koa-reward.png`, `55-frenzy-clear.png`, `166-blade-growth.png` |
| M7 · Fair and varied combat | 6 | A red strip warned me where the gull would dive, and I got a perfect dodge on Maw's ring into a hit. Powder Monkey bombs could be batted back, and Old Hunger gave me a different target from a normal lock-on enemy. | The boarding scrum let different sources hit at the same instant amid the moving rails. The combat camera and auto-facing sometimes sent me toward a wall, down a slope or away from the threat I was trying to resolve. | `captures/116-old-pincer.png`, `192-scuttle-start.png`, `198-maw-desktop.png`, `208-cutthroat-fight.png`, `later-play.md` |
| M8 · Movement and mounts | 7 | Jump, sprint, roll, swim and dive make different routes feasible. I used the boat at the Gull, landed a zipline and rode the root lift, and the story runner demonstrated the Skimmer route. | Slopes can steer Kit off the intending line, and boarding a boat below a quay can turn a short movement into a detour. I did not spend enough time hand-riding Skimmer to judge the mount's full steering range. | `captures/171-dive.png`, `188-harbour-whistle.png`, `190-scuttle-landscape.png`, `211-zipline-ride.png`, `214-lanternroot-arrival.png` |
| M9 · Camera controls | 7 | A ranged draw went fully first-person with a weapon model and crosshair. I tested Steady, Quick and Heavy, and short right-clicks on desktop could latch the draw and holster it after pointer lock was acquired. | The first desktop right-click acquired pointer lock and left the weapon holstered. In melee, automatic yaw changed sharply when enemies were nearby, making successive movement commands harder to predict. | `captures/194-quick-aim-landscape.png`, `197-maw-tell.png`, `198-maw-desktop.png`, `later-play.md` aim measurements |
| M10 · Audio coverage | 7 | The running game requested recorded English lines for the wreck, the Gull and the Keep, and its audio state changed from the Keep's boss cue to the Deep's regional cue on the lift visit. The score manifest includes tracks for sailing, towns, exploration, underwater travel and fights. | This score covers shipped coverage and actual runtime selection. Mix, impact and voice intelligibility are unjudged by ear. | `later-play.md` audio checks, `captures/181-rustjaw-intro.png`, `193-scuttle-fight.png`, `214-lanternroot-arrival.png` |
| M11 · World systems and return | 7 | Day and night, storms and low tide all changed what I saw and could reach. Tide windows, untaken bounty rewards and optional caches give three reasons to return, and the end card offers old-foe rematches. | The most obvious early repeat was a second Feeding Frenzy at the same camp. I saw the endgame invitation and did not play the rematch loop after the ending. | `captures/76-sailcloth-perch.png`, `123-low-tide-wreck.png`, `157-bounties-claimed.png`, `209-cutthroat-cache.png`, `src/tmp/road/r3/023-end.jpg` |
| M12 · Would play another zone | 7 | The lift, moving-ship fight, deep-city threshold and ending made me want to see how another zone would use the same movement and reward systems. There is a satisfying change in scale from the first crab to the fight under the sea. | I would want more predictable routes and cameras before a longer campaign. Those issues interrupted both the manual first session and the later unaided input runner. | `opening-play.md`, `later-play.md`, `captures/193-scuttle-fight.png`, `203-old-hunger-exchange.png`, `src/tmp/road/r3/023-end.jpg` |
| A1 · Main character model | 8 | Kit's curls, scarf, rolled sleeves, backpack and boots hold up on shore, in the character turntable and in the Throne. The driftwood growth and the large carried anchor change the visible gear. | Gear identity comes mainly from the weapon silhouette. The outfit reads similarly across many progression beats, and the inventory portrait is small relative to its space. | `captures/42-bag.png`, `166-blade-growth.png`, `198-maw-desktop.png`, `200-old-hunger-emerges.png` |
| A2 · Main character motion | 7 | Sprint, plant, jump and swim had recognisable postures at fixed-clock steps. Kit leans into the zipline and takes a different body position during the water dash. | Feet sometimes skate or hang against the cliff on uphill travel. Small landscape adjustments can read like a spin as the feet and camera try to recover together. | `opening-play.md` terrain and dive, `captures/113-headland.png`, `171-dive.png`, `205-palace-fight.png`, `211-zipline-ride.png` |
| A3 · Combat animation | 8 | The heavy anchor takes a visible path and freezes on a good connection, and a perfect dodge into a counter has its own clear silhouettes. In fixed-clock exchanges the attack cue, hit, flinch and loss of foe HP occurred in a readable sequence on the open floor. | Camera-side crabs and the boat deck obscure the contact point. Rapid hit numbers and flashes can momentarily overwhelm the pose against a large model. | `captures/31-crab-fight.png`, `185-rustjaw-hit.png`, `193-scuttle-fight.png`, `198-maw-desktop.png`, `later-play.md` |
| A4 · Enemy models | 8 | Biscuit Gulls carry their food, Rustjaw's shell and bell give him a broad silhouette, and the cool-armoured Maw reads instantly against the red banner. Old Hunger's face and tentacles have a scale and body language of their own. | Close-up texture detail on Rustjaw's mouth is uneven. Some similar crab bodies in the first island rely on colour, HP and the label to distinguish their role. | `captures/128-wreck-board.png`, `181-rustjaw-intro.png`, `197-maw-tell.png`, `203-old-hunger-exchange.png` |
| A5 · Enemy animation | 7 | I saw the gull line run into its dive, Rustjaw wind up a bell slam and a Palace angler lure before the attack. Maw's charge, ring recovery and stagger let me choose a different response from his marine's thrust. | Body tells are less readable through vegetation or a rail, leaving some attacks legible mainly through floor paint. Small enemies use similar flinch and launch shapes when the camera loses their feet. | `captures/116-old-pincer.png`, `185-rustjaw-hit.png`, `198-maw-desktop.png`, `206-palace-angler.png`, `later-play.md` |
| A6 · NPC models | 8 | Nana's red floral outfit and hair, Pip at the crates and Juno's distinct styling kept the camp roles recognisable. Portrait dialogues and the later Glimmerfolk settlement make the change of cast readable. | At game distance the composition can put a post, roof or bright effect between the camera and the face. The Deep's lighting sometimes puts differently coloured surfaces in the same range. | `captures/10-koa-talk.png`, `17-pip.png`, `154-juno.png`, `215-lanternroot-walk.png`, `src/tmp/road/r1/023-mq07_below_active_Find_Elder_Lumen_in_Lanternroot.jpg` |
| A7 · NPC animation | 7 | Nana used her hands as she spoke, and dialogue placed each speaker and subtitle in a clear beat. In ordinary play the camp had some walkers and guards who shifted stance rather than standing rigid. | Several settled actors repeat one or two idle actions between lines. I saw more authored variation in cutscenes and conversations than in the routine layer. | `captures/10-koa-talk.png`, `17-pip.png`, `154-juno.png`, `src/tmp/road/r3/019-end.jpg` |
| A8 · Mounts and creatures | 7 | The Sandpiper's sail, stern and wake read in motion in the boarding sequence. Gulls overhead and the Skimmer introduction give the water and sky a different population from the humanoid cast. | The visible boat can settle with the wake and hull in water the player cannot reach, breaking the illusion of a companion vehicle. My longest Skimmer material came from the story runner. | `captures/04-shipwreck.png`, `188-harbour-whistle.png`, `190-scuttle-landscape.png`, `src/tmp/road/r1/022-mq07_below_active_Ride_Skimmer_down_through_the_floor_of_the.jpg` |
| U1 · Title | 8 | The title establishes the planet, the hill and the sea before the first input. Wash Ashore is a single prominent action and Enter worked from the fresh profile. | The bold title and hint use a large fraction of portrait space. The loader and title repeat the same message, so there is little additional player information in the transition. | `captures/01-loading.png`, `03-intro.png`, `04-shipwreck.png` |
| U2 · Loading | 7 | Progress has thematic labels, a changing tip and a stone-skipping interaction. The loader shows the actual coastal palette, which gives the wait a sense of arrival. | The activity, tip carousel and eight progress labels compete for the lower half of the portrait screen. Several labels have little practical value once the sea scene is visible behind the panel. | `captures/01-loading.png`, `02-title.png` |
| U3 · General HUD | 6 | Health fades after the calm period and the event timer carries its own objective count. Most of the screen centre remains clear in a quiet moment. | During a fight the permanent quest, event, target, chat badge and reward lines can stack. This is several concurrent signals rather than the rubric's one chip and one brief toast. | `captures/48-beach-plank.png`, `98-lift-prompt.png`, `118-stair-foot-night.png`, `193-scuttle-fight.png` |
| U4 · Phone HUD | ? | In emulation, Rustjaw portrait had six visible combat buttons and a primary of 84 × 84 CSS px. Scuttle landscape had seven buttons, a 74 × 74 primary (18% of the height) and secondaries of 46–56 px. | During aim the fire control occupies both sides in landscape, and subtitles approach the centre-bottom HP slot. Real-device safe areas, hand reach and touch feel remain unmeasured under the rubric. | `captures/185-rustjaw-hit.png`, `192-scuttle-start.png`, `194-quick-aim-landscape.png`, `later-play.md` layout notes |
| U5 · Desktop HUD | 7 | The right map and quest, left identity, bottom-centre actions and bottom-right utility buttons provide a clear MMO layout. The boss bar adds a readable layer without displacing the map. | Desktop still has small fixed utility chips and faded context slots with little text until hovered. Dense stacked warnings in the centre of an active boss fight can cover the weapon and enemy. | `captures/197-maw-tell.png`, `198-maw-desktop.png`, `200-old-hunger-emerges.png` |
| U6 · Minimap | 7 | The player arrow, local danger dots, tide clock and goal fit at a glance when approaching a camp or nearby foe. I used it to orient the wreck approach and the early quest retry. | Small dense groups of dots on an island or ship are hard to distinguish in portrait. It showed the lookout and quest close together without conveying their vertical separation. | `captures/21-meadow-route.png`, `126-wreck-map.png`, `162-stair-ramp.png`, `185-rustjaw-hit.png` |
| U7 · Zone map | 8 | Surface, Sea and Dry Deep have their own layers, with a coherent legend, tracked quest pin, fog and rumoured place names. I used the map to choose the approach to the last plank and to locate Wrecker's Teeth off the Stepping Sands. | The large search ring can compete with the quest pin inside a tiny island. Local approach height and the entry you need at a dock or stair still have to be inferred from the ground. | `captures/08-map.png`, `20-meadow-map.png`, `57-plank-north-map.png`, `122-shoals-map.png`, `126-wreck-map.png` |
| U8 · Character and inventory | 7 | The Bag has separate melee, ranged and charm slots, quantities and a turntable. Hero exposes max health, attack, armour, crit, breath, XP, skills and earned titles without leaving the panel. | The portrait item grid has a lot of empty space early and the detail card sits far from the selected item. At phone width with keyboard input the right-click wear instruction dominates the inventory subtitle. | `captures/42-bag.png`, `43-hero.png` |
| U9 · Quest HUD and journal | 6 | The journal gave me a full quest paragraph, a current step, a location with bearing and the kill count. The HUD switches to specific instructions for water, stairs and raised objectives. | At the lookout, those switches were often too sensitive to my position, and the distance rose or fell without a line I could follow. The harbour tracker sent me down to a boat that I could see but could not board from the floor. | `captures/12-journal.png`, `72-nest-direction.png`, `90-lookout-turn.png`, `188-harbour-whistle.png` |
| U10 · Chat and shop UI | 7 | The Zone and Ledger split and the compact chat button give the system a clear home. Buy, Sell and Fittings are separate, and selecting an item exposes its description and price. | Clicking a sell row without its price gave me no change and the separate action is small. The open chat panel consumes much of portrait play space and its input state was easy to leave active. | `captures/40-shop-buy.png`, `41-shop-sell.png`, `44-sold.png`, `45-chat.png`, `61-third-plank.png` |
| U11 · Hints | 6 | The first move, look, swim and talk hints arrived as their controls were needed. Trying the sleeping lift produced a short clue with a destination. | The most important navigation hints could cycle at the same stair as I moved around it. A long-lived speech line and repeated route text could compete with the latest context cue. | `captures/06-koa-approach.png`, `16-camp-east.png`, `104-lift-board.png`, `106-lift-commit.png`, `151-stair-lip.png` |
| P1 · Placeholder audit | 7 | The first camp, wreck and boss arenas use actually modelled props, shaped surfaces and named interfaces. I saw functioning item art, marker art and weapon models throughout. | Some large flat cliff sections, thick steps and post silhouettes are very simple at the distance the camera permits. A few distant roofs and ledges read as blocks when rotated around. | `captures/13-stairs.png`, `90-lookout-turn.png`, `125-wreck-entry.png`, `198-maw-desktop.png` |
| P2 · Style cohesion | 7 | From Kit's clothing and the bright gulls to the deep stone and lanterns, the palette and faceted surfaces remain consistent in play. The title, quest icons and main silhouettes share the same cheerful tone. | Dither fades over some major props create a temporary stipple that sits apart from that clean style. The very bright effects at the Throne can hide well-made materials beneath them. | `captures/03-intro.png`, `10-koa-talk.png`, `193-scuttle-fight.png`, `200-old-hunger-emerges.png` |
| P3 · Polish from all directions | 6 | The camp and bay held together from beach level, lookout height and the water. Climbing or taking the zipline exposed real backs and undersides to the little structures. | Reverse angles at the camp cliff and directly under the lookout exposed sparse or confusing faces. The near view of the ship showed rails and sails crossing the frame. | `captures/84-lookout-base.png`, `151-stair-lip.png`, `190-scuttle-landscape.png`, `194-quick-aim-landscape.png`, `211-zipline-ride.png` |
| P4 · Physics and contact | 5 | The waterline supported a real shift between wading and swimming, and the moving deck carried Kit without dropping him in my tested exchange. Rolls, knockback and the zipline landing changed position consistently on the open floor. | I wedged between the back of a hut and the rock face, and the viewpoint penetrated or dissolved nearby scenery. A low shoreline and the harbour boat could be visually adjacent while separated by geometry. | `captures/113-headland.png`, `134-tide-rise.png`, `188-harbour-whistle.png`, `192-scuttle-start.png`, `212-zipline-landing.png` |
| P5 · Stability and recovery | 5 | The preview booted, the death route restarted me, and the supported saves loaded. I saw no crash or through-world fall during hand play, and the corrected story route reached the end. | The portrait bot stalled on the riser exit and recovered from a save in desktop. The harbour whistle blocker recurred from the save and required an open-water relocation for the road to continue in this review. | `captures/25-crabs.png`, `26-restart.png`, `188-harbour-whistle.png`, `src/tmp/road/r1/run.log`, `src/tmp/road/r2/run.log`, `src/tmp/road/r3/run.log` |
| P6 · Frame rate | ? | The fixed 60 Hz clock gives repeatable input and animation samples on this machine. I could exercise the layouts and action tells while it ran. | The shared Mac's headless performance does not establish frame rate, memory or heat on a phone. I left host slowdown out of the animation and control scores. | `opening-play.md` method and `later-play.md` fixed-clock notes |
| P7 · Fresh run sanity | 6 | The unaided opening started on a fresh profile, died and restarted with the quest intact. The real-input runner ultimately completed all 13 quests and six story bosses, reached supper and showed Keep exploring. | There was no unbroken fresh-to-end run on this SHA in my lane. It took a save retry, a form change and one debug boat relocation, and the hand-played late fights were checkpoint samples rather than a full manual clear. | `captures/25-crabs.png`, `26-restart.png`, `src/tmp/road/r1/run.log`, `src/tmp/road/r2/run.log`, `src/tmp/road/r3/run.log`, `src/tmp/road/r3/023-end.jpg` |

## Category scores

Means exclude unmeasured criteria. Overall gives the six category means equal weight before rounding.

| Category | Score / 10 | `?` count |
|---|---:|---:|
| G · Graphics | 7.67 | 0 |
| W · Good zone, good content, good world | 7.17 | 0 |
| M · Good and fun MMO | 6.92 | 0 |
| A · Animation and detail | 7.50 | 0 |
| U · UI and HUD | 6.90 | 1 |
| P · Polish | 6.00 | 1 |
| **Overall** | **7.03** | **2** |

## W9 timings

Elapsed game time from pressing Enter. Menu, held-dialogue and deliberate tool pauses stopped the game clock. Short unpaused reading and input gaps remain. Counts use the timestamps and distinctions in `opening-play.md`. The rates have rounded game-clock precision.

| Window | Notices | Interactions | Set pieces | What dominated |
|---|---:|---:|---:|---|
| 0:00–4:59 | 13 | 8 | 1 | Storm landing, camp, NPCs, first death and retry |
| 5:00–9:59 | 10 | 5 | 1 | Feeding Frenzy, planks, lookout, storm and the sleeping lift |
| 10:00–15:00 | 7 | 7 | 1 | Low tide and the wreck, bounties, Twin Palms and diving |
| Total | 30 | 20 | 3 | About one notice per 30 s, one interaction per 45 s and one set piece per 5 min |

The set pieces began at roughly 0:00, 5:13 and 10:24. The longest gap between counted interactions was about 2:24 from the last plank to the lift clue. The crowd of prompts in camp and the repeated attempts under the lookout platform were opposite problems inside the same sample.

## Top five strengths

1. The planet has a job in the world. Low tide let me walk approaches that flooded again, and the suspended sea overhead gives the Dry Deep and the Throne their own geography. `captures/123-low-tide-wreck.png`, `134-tide-rise.png`, `200-old-hunger-emerges.png`
2. The boss locations determine how I fight. On the Gull I managed moving deck edges, at Maw I answered a ring on a wide floor, and at Old Hunger I sprinted to and broke a separate tentacle. `captures/193-scuttle-fight.png`, `198-maw-desktop.png`, `203-old-hunger-exchange.png`
3. The family story pays out over the archipelago. Nana and Kit carry the opening, and the runner verified the sequence from the early errands through Marin, the Throne and supper. `captures/10-koa-talk.png`, `39-koa-reward.png`, `src/tmp/road/r3/run.log`, `src/tmp/road/r3/023-end.jpg`
4. Castaway Camp works as a small MMO hub. I could fight a local happening, buy and use healing, sell a drop and return to the physical board for a first-kill reward. `captures/44-sold.png`, `55-frenzy-clear.png`, `157-bounties-claimed.png`
5. Changing layers and islands has a physical payoff. The Twin Palms cable and the Lanternroot lift both carried Kit somewhere visible and useful under my inputs. `captures/211-zipline-ride.png`, `212-zipline-landing.png`, `214-lanternroot-arrival.png`

## Top ten gaps by impact on W and M

1. Port Barnacle's whistle and boarding need a reachable destination. Put the Sandpiper at a boardable spot from the player's current shore or tell them which route to take to open water. The issue stopped quest 9 from a natural save. `captures/188-harbour-whistle.png`, `src/tmp/road/r2/run.log`
2. Make the lookout stairs and other layered approaches reliable under normal input. Hold a waypoint at the actual entrance until the player is on the intended path, and visibly communicate the vertical change. `captures/90-lookout-turn.png`, `162-stair-ramp.png`, `opening-play.md`
3. Keep the active enemy, Kit and the useful escape space in the same view on the Gull and other tight arenas. Make nearby sails, rails and foreground rock a predictable part of the camera response. `captures/192-scuttle-start.png`, `193-scuttle-fight.png`
4. Make the Lanternroot exit transition recover with an unambiguous surface action. The portrait runner sat at the riser lip and the resumed desktop run worked its way to a boardable boat. `src/tmp/road/r1/run.log`, `src/tmp/road/r2/run.log`
5. Keep the first dangerous exchange readable as enemies join. The overlapping gull and crab damage in the opening and the instant multi-source hits on Scuttle's deck make the dodge lesson harder to apply. `captures/25-crabs.png`, `116-old-pincer.png`, `later-play.md`
6. Widen or simplify wedges between props and terrain on used routes. I had to reverse out from behind the camp hut and the near view gave little information about available space. `captures/113-headland.png`, `114-snags.png`
7. Let early level gains map more directly to new decisions. The first bounties, area discoveries and kills can take Kit several levels ahead while his main equipment and travel remain gated on the sailcloth. `captures/166-blade-growth.png`, `176-palms-zipline.png`, `src/tmp/road/r1/ledger.json`
8. Give the opening more side objectives with instructions and outcomes as legible as Feeding Frenzy. The bounty gives an extra payout, while the tide route and the hunt could give the player more distinct reasons to choose a path. `captures/48-beach-plank.png`, `126-wreck-map.png`, `156-bounties.png`
9. Tighten lower-priority overlays while underway. Retain the immediate attack tell and traversal input when quest text, chat, event and loot are competing at phone width. `captures/48-beach-plank.png`, `118-stair-foot-night.png`, `194-quick-aim-landscape.png`
10. Make side rewards more visible from the ordinary approach, especially the first kit alternatives and small glints. The Cutthroat chest gave a satisfying result when I met it, while the opening shoreline search mostly yielded map discovery and enemies. `captures/170-twin-palms.png`, `174-palms-fight.png`, `209-cutthroat-cache.png`

## Fix first

- Restore reliable whistle-to-board behaviour at Port Barnacle and repeat quest 9 from the in-game save without a debug transfer.
- Stabilise the lookout stair approach and tracker handoff, then run the opening from the camp with normal portrait input.
- Recheck the Lanternroot riser and swimming transition in portrait from the actual after-quest-8 save. Verify that a player and the runner can get afloat and move on.
- Repair the collision wedge behind Nana's hut and the tight-camera obstruction on the active Scuttle deck, then recheck the opening restart and boarding exchanges.

## Verdict

Driftwood Isle is a fun solo MMO zone at the indie bar. The world has authored reasons to move through tide, weather, height and darkness, and the story makes the jump from a beach camp to a boss beneath the sea feel earned. I would play another zone built around those strengths. The lookout route, harbour whistle and deck camera still interrupt normal play at moments when the world ought to be drawing the player forward. The ending is verified with one debug recovery and a checkpoint retry, with real-phone touch and performance still open.

```json
{
  "zone": "Driftwood Isle",
  "side": "cleanroom",
  "sha": "a7e9b133",
  "author": "codex",
  "scores": {
    "G1": 8,
    "G2": 7,
    "G3": 8,
    "G4": 7,
    "G5": 8,
    "G6": 8,
    "W1": 7,
    "W2": 8,
    "W3": 7,
    "W4": 7,
    "W5": 8,
    "W6": 7,
    "W7": 8,
    "W8": 7,
    "W9": 7,
    "W10": 4,
    "W11": 8,
    "W12": 8,
    "M1": 6,
    "M2": 7,
    "M3": 8,
    "M4": 7,
    "M5": 7,
    "M6": 7,
    "M7": 6,
    "M8": 7,
    "M9": 7,
    "M10": 7,
    "M11": 7,
    "M12": 7,
    "A1": 8,
    "A2": 7,
    "A3": 8,
    "A4": 8,
    "A5": 7,
    "A6": 8,
    "A7": 7,
    "A8": 7,
    "U1": 8,
    "U2": 7,
    "U3": 6,
    "U4": null,
    "U5": 7,
    "U6": 7,
    "U7": 8,
    "U8": 7,
    "U9": 6,
    "U10": 7,
    "U11": 6,
    "P1": 7,
    "P2": 7,
    "P3": 6,
    "P4": 5,
    "P5": 5,
    "P6": null,
    "P7": 6
  }
}
```
