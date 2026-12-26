# Nine Dragon · cleanroom · round 2

Author codex · 2026-12-26 · nine-dragon-clean-room ·
`620d5cd5e04a40bffe3511d1847235e1b097da94`. Reviewed the coordinator's
prepared production snapshot only. Origin parity and working tree status
were outside this assignment. No earlier score seen.

From `tmp/zone-review/nine-dragon-r2-cleanroom-codex/src`,
`node tools/media/serve.mjs --dir site --port 5505` worked. Used
`agent-browser --session zr-nine-dragon-r2-cleanroom-codex --args '--mute-audio,--enable-gpu,--ignore-gpu-blocklist,--enable-unsafe-webgpu' open about:blank`,
then the same named CLI session for all commands. The CLI reported a
relaunch with its default --mute-audio on navigation. On the actual page
navigator.gpu.requestAdapter() returned apple, metal-3,
isFallbackAdapter false, empty description. Fresh ephemeral profile,
bare `http://127.0.0.1:5505/`, Play, 402×874 then 874×402 then 1440×900.
Input by hand via keys, mouse and manually timed DOM key/pointer
sequences including repeated combat inputs. No walk bot, time scaling or
save file import. Shared Mac. Captures below are my own. Each stem means
`tmp/zone-review/nine-dragon-r2-cleanroom-codex/<stem>.png`. L
references are steps here.

## Scores out of ten

Equal category weights. Unknowns excluded within categories. Overall
**6.89/10** (3 ?).

|Category|Mean|?|
|---|---:|---:|
|G · Graphics|7.50|0|
|W · Zone, content and world|7.50|0|
|M · MMO|6.83|0|
|A · Animation and detail|7.43|1|
|U · UI and HUD|6.10|1|
|P · Polish|6.00|1|

## Play log and staging

- L1. W9 below. Unaided navigation, minimap and M, J, I, Escape →
  Unstuck, travel stop, no G flight. Only read clock and page state. E
  and mouse, WASD, Space, Q, X. Normal through the brake and into the
  ten. Switched to Easy in pause there and left that setting. Read
  ZONE-DESCRIPTION and GLOSSARY after timed play. Treated them as
  intent. Used walk and key files for hints thereafter.
- L2. Still no jumps in progression or position. Threw the last heavy
  after right strikes. Ho and Zhen followed. Blocked at the front, took
  hits, C at 12 HP advanced to the crash. Fought guards with pole and
  blade, reached level 2, used 2 and heavy/light against level 3
  sergeant. Advanced Fong dialogue, checked done(m1) true and The Rent
  available. Repeated E advanced some lines fast throughout. See heavy
  zhen ho2 duel2 duel4 wreck stand pole sgt sgt3 fong fong2 done1.
- L3. First put calls at night-market/trader and m2-start. Sold one
  scrap (185→188). Manually climbed with Yun, cut washing, traversed
  right, hooked from y224 to 235 and climbed out at 250. Used put at tea
  (203.1,251,16.6), footbridge (187,285,-4) and jump point
  (187,285,-0.7). Played talks, drop, thieves and Rail King. From 757 to
  698 with blade, techniques and attempted dodge. Death restored 15→117,
  retained 191 coins and 578 XP, boss still at 698 on first return read.
  See sell1 sell2 wash wall3 wall7 tea4 fei platform trainfight2 king
  king3 kingdeath kingdown retryKing.
- L4. From here, same session with staged saves via
  `?city=city&stories=all&from=…&stand=x,y,z`. Prior missions marked
  done by the game. m2.bag.six-forty at 192.5,279.18,8 skipped the King
  win. Returned via put to 2.6,226.1,94.6 and paid rent. Used put at
  136.3,186.4,23 for m3. Cleared six in the wardrobe fight and jumped to
  two stair targets with put. Fought Kang to 7 player HP, failed to move
  him. m3.door.hang at 169.25,193.04,49.3 skipped the middle. Held E,
  knocked, level 4. See bagscene3 rent rentdone yun3 ward ward2 kang3
  kang8 lift2 knock.
- L5. put via marks to The Well stop then Yiu (a direct long put before
  streaming dropped me, excluded). Later query starts m8 at Chow, m12 at
  Stoker, m14 at Fok and First Station, m14.lin.lin in White Wards,
  m15.saw.under at Hanging Village, m18 at Four Towers and Kite Roofs.
  Additional put calls at stops, camps, heads, tailor, engine, toll,
  kite line and updraft. Walked up to Stoker, up First Station stairs,
  through clinic district and along the planks to the rope. Rode lift
  340→331. Jumped west from 171.2,395.1,-158 holding Space, glide
  y407.6→416.2 with stick neutral. Bought Jade, orbited engine roof with
  mouse. Cleared Spear, Dash sword and Twin knives, took kite line,
  steered and pulled to 30% vs 72%. See well yiu3 iron heat pipes
  powerwalk wardstreet lin2 planks saw ride quiet wind wind2 sky3 sky4
  sky5 sky6 toll3 kiteend.
- L6. m20.duel.runs and m20.zhen.clash both at -188,400.11,-196.4.
  Fought Zhen, 916→572 HP while her bar stayed 27607/46011 across
  samples. A try to stage m19 still showed the active duel, so no credit
  for that visit. Jumped to clash without winning. C, held 3 for hand,
  released and retried E until the lever went down, watched city
  response, approached door and used E, walked to ridge mark, held E to
  count floors. Saw window, title, mission done, +175275 XP and 1364
  coins. J showed complaints desk, kite job and side stories. put to
  Kite Roofs stop, walked for kite, put to engine to tie it (+1710 XP /
  264). put to Goodnight Bridge stop and Tsui, fought, then put to
  Engine Row. Reloaded ?city=city, done(m20) true, choice hand retained.
  put to fung-in, walked to Fung and fought. No named warden kills
  claimed. See finalduel finalduel2 choices hand2 leverdone home home2
  ridge3 lastlight endtitle post race tied reel reopen gate20 fung.
- L7. Settings and keyboard list after reload, Enter and slash in free
  play, no chat pane or binding found. F on train and at Chow, F and
  right click at Foundry, 5 at First Station. Still melee, aiming false
  after release. Prepared pages/one/game.ts lines 149–150 resets
  rangedMode and drawn every tick. Checked errors on final pages, none
  reported. Muted throughout. Checked settings buses,
  src/sound/{city,ear,score}.ts (three computed height cues with six
  metre tolerance, combat layers), src/one/{sound,beds}.ts (including
  market, pumps, drips, rain and train), and seen captions. No listening
  inference.
- L8. First portrait and landscape used mouse and keyboard. Repeated at
  First Station with synthetic touch pointer to expose thumb UI.
  Measured Jump 60, Dodge 60, Parry 56, Hook 60, Cut 92 and Rising Cut
  53 CSS px diameters in both. Cut top left (292,736) then (764,264),
  skill (324,601) then (634,233). No overlap among those six discs. No
  handset claim.


### G · Graphics

|Criterion|Score|Strength|Weakness|Evidence|
|---|---:|---|---|---|
|G1 Style|8|The red scarf leads the eye straight from the title into the rain. Rust, paper lanterns and occupied windows make an instantly recognizable city.|The same confidence slips away on the tower deck. A blank floor and a thin mast have to carry a major reunion.|title start market clash20c|
|G2 Detail|8|Check the ladder of hanging straps in car three and the bilingual warning beside the hatch. Even the trader has cases arranged by size.|Several room backs terminate in black recesses. Large lit window bands read as flat sheets up close.|jump stall yun sky3|
|G3 Light|8|Wet paving picks up separate cyan and amber shop lights. The foundry fire lights faces and the sunset throws the pair's shadows over the edge.|The clinic loses the opponent against its back wall. The brightest food lights wash out hands and steam together.|market heat leverdone lin2 fish2|
|G4 Composition|6|The gate finally frames a whole car between red posts. The last count turns a skyline into one family's window.|Two deliberate viewpoint cameras failed me. The Gorge cut through an awning and The Long Table showed ridges of metal twice.|square6 lastlight vista tableview2 long|
|G5 District identity|8|The lamps in the market give way to mint tile and operating lights in White Wards. The kite street opens onto enormous paper fish and a pink horizon.|Some indoor stair turns look interchangeable. I knew I had changed districts on one landing only from the banner.|market ward14 lin2 postmap turn|
|G6 Effects|7|Blade sparks and red strike lanes read against rain on metal. The updraft carries loose scraps past the umbrella.|The heat in the furnace yard is more convincing than the little floating damage numbers over it. Gold beams can obscure the object of a find.|hit fight wind heat sky5|

### W · Zone, content and world

|Criterion|Score|Strength|Weakness|Evidence|
|---|---:|---|---|---|
|W1 First five|6|The waiting car is a concrete goal. Even a wrong turn immediately found vendors, treasure and a real job.|I went over the edge in under a minute. The objective switched to a long distance via the very district I had just fallen from.|W9 p1 gate market|
|W2 Depth|8|I visited more than a dozen named districts and found playable differences all the way from y7 to y465. The climb with Yun and the job under the houses make different uses of height.|Some of the long routes advertise very similar three-man work. Staged visits leave the density of connecting roads uncertain.|L3 L5 L6 power wardstreet planks gate20|
|W3 Quests|8|One Hand plants a joke about a bucket before making me fight the people collecting blades. The Rent makes a climb into a conversation about who died when the power failed.|I advanced several conversations just to get a usable target again. The job fetching ice has a much thinner payoff in story terms and I missed the delivery.|L2 L3 run9 talk wall3 ice4 melt|
|W4 Enemies|8|The stair packs a gun, cleavers and dockers onto two flights. The upper toll mixed knives, spear and a dashing swordsman near a drop.|The opener spends many bodies on baton variants. I could tell the tougher one by HP long before I could tell by shape, and did not establish rare frequency.|ward ward2 toll toll2 easy5live|
|W5 Bosses|9|Yiu makes the moving floor part of damage timing. Yeung punished my heavy stroke for spilling tea and Tsui put my actual habits on the wall. Each had a conversation or story entrance.|Zhen's late shared block and health bars gave me less information about what to change. Staging past the duel leaves the last phase's fairness open.|yiu3 quiet tsui3 reel finalduel L6|
|W6 Combat activities|8|A bounded rooftop wave let me throw guards into open air. The bridge contract paid immediately for clearing a mixed group and led straight into a delivery.|Contracts often reduce to a body count. The long wave reused the same attack and throw lesson well after I had understood it.|fight hit2 ten toll2 toll3|
|W7 Peaceful play|9|I could bet on a handful of beads, steer a cutting kite and float twenty metres up on paper. Even buying soup gave me a little scene with a cook.|The table opened with stake five while every option capped it at four. Kite feedback explained my short line more clearly than it showed how to regain length.|beads win kitefight kiteend wind2 fed|
|W8 Exploration|7|I saw a sparkle from the stairs and found another behind a cart. Map counts updated and both paid XP and different amounts of cash.|Both prizes were called Hidden thing. Two failed lookout shots reduce the value of following the telescope icon.|stair loot cart thing2 vendor vista long|
|W9 Flow|6|The market offered several decisions in just a few minutes. Boarding led to conversation, climbing and waves without another long walk.|Repeated falls put minutes of retracing between those bursts. The new sights per minute fell below target despite a strong start.|W9 gate cable2 run9|
|W10 Paths|5|At the right angle the gate, rails and ramp make sense together. Travel and Unstuck both returned me to useful ground.|Aiming for the marker repeatedly took me off the approach or against the rail. A stair detour swapped districts without revealing a clear way back.|heremap path3 path5 cable2 turn travel run8|
|W11 Happenings|7|The goldfish run issues a real twenty-second deadline and resets the pickup on failure. I also broke up a quarrel and watched thefts expire without me.|The thief was much easier to find in the log than in the crowd. The timed delivery starts at a board, with little signal across the district.|ice4 fish2 melt square part cable|
|W12 Signature|9|A passenger inspection becomes a double jump through a hatch, a fight, then a hook between two cars. Landing in the market I already knew made the damage personal.|The brake target was easy to lose after crossing. I spent part of the return looking at the underside of the car.|guard2 roof swing back stand L2|

### M · MMO

|Criterion|Score|Strength|Weakness|Evidence|
|---|---:|---|---|---|
|M1 Life|7|Porters crossed my path, people argued and a dragon procession passed the board. A passerby worried about a missing cousin while I was trying to navigate.|That cousin line followed me for a long time. I found no other adventurers or usable conversation channel among the crowds.|market part car square3 L7|
|M2 Levels|7|Killing guards opened level 2 and a new attack during play. District ranges, crowned Wardens and the red level 3 sergeant all helped assess danger.|Mission rewards and sightseeing also level the hero. The riding HUD reported a high district under a beginner fight, and I saw no clear grey giver convention.|pole sgt retryKing loot rentdone shoptry L3|
|M3 Hub|8|Night Market let me take work, trade, wager and find treasure on adjoining aisles. Mrs Fong turned that same space into a story destination.|The traders' prompts are easy to miss across a laden stall. The local map stacks their labels on top of work and food.|stall contracts beads shop rent local2|
|M4 Working systems|6|I changed tracking in J, cashed in a job, bought gear and sold one scrap for three. The kite assignment carried through the ending.|Enter and slash gave me no chat input. Auto-accepting another contract can overwrite the side objective I was watching.|follow quarrel sell1 sell2 toll3 tied chat L7|
|M5 Economy|8|Two early purchases emptied most of my purse and immediately changed my stats. Later I found a better sword, bought a visible green coat and saw a 462-coin wrist upgrade.|The full mission payout dwarfed early shop prices. At the end a single reward paid more than the visible tailor catalogue.|shop bag blade upgrade tailor sky5 post|
|M6 Reward loop|7|The first timed session paid in gear, food and a stronger sword I put on. My next level arrived in a fight and the new technique went straight into use.|I had no completed main mission at fifteen minutes. Spending so much of that session just returning to the ramp delays the first combat lesson.|W9 blade equipped pole L2|
|M7 Combat|7|Q sending a weakened guard over the rail felt decisive. Attack strips, direction arrows and named counters made several threats readable at once.|Block feedback alone did little to explain the stalled Zhen duel. Multiple bodies hid individual swings on the narrow roof, and my later Easy fights cannot prove Normal's attack limit.|fight hit roof2 easy3live finalduel L2|
|M8 Movement|8|The hatch jump, lamp hook and umbrella lift all let me use space above or beside the route. Train and cable car combat preserved a moving skyline.|A lamp post stopped my forward run and the boarding edge repeatedly cost a trip back. The return hook left me hanging with little context for the next move.|run4 jump2 swing back king3 wind2|
|M9 Camera controls|3|Mouse look gave me a full orbit on the engine roof. The game also takes over to line up important conversations.|F and 5 failed to leave the blade stance, despite the key list. Right click produced a swing and I could not enter or test persistent first-person sights.|sky3 sky4 sky5 sky6 keys fkey aim12 L7|
|M10 Audio coverage|6|Settings separate voices, music, blows and steps, streets and rain. I verified height and combat selection plus mission ambience definitions and saw bilingual calls in play.|The free-city list groups much of the map under just three computed height pieces. Sound, delivery and mix remain ? under mute.|settings wave2live ward14b L7|
|M11 Return|7|Stock turns over by clock and the table limits losses per night. The returned save offered jobs, side stories and an active rooftop opponent.|The high streets kept a similar dusk palette through my visits. I did not verify a complete weather cycle or a daily event reset.|shop upgrade win post tied reopen fung|
|M12 Would I continue|8|I followed the ending with a kite delivery and two more challengers. Tsui made me want to try a different attack routine in another district.|Long travel estimates and the repeated early falls would discourage a quick second session. I would want the route back to a fight marked much more precisely.|post race tied tsui3 reel gate20 L6|

### A · Animation and detail

|Criterion|Score|Strength|Weakness|Evidence|
|---|---:|---|---|---|
|A1 Ren model|8|The hat weave, embroidered hem and length of the scarf read even from behind. I could pick out the jade cloth immediately after changing at the tailor.|Plated coat and boots were much harder to identify by appearance. The fixed portrait still shows the original costume.|pick talk bag sky5 post|
|A2 Locomotion|7|Ren leans into a turn and tucks his knees for the roof transition. The loose scarf and umbrella give starts and descents a visible direction.|At the stair rail his boots could balance on almost nothing. The climb sometimes framed the pair as a single stiff silhouette.|walk jump2 rail drop wall wind2|
|A3 Combat motion|8|There is a readable sequence from drawn-back blade to contact to the guard sailing outward. The final handclasp makes a striking quiet counterpart to the locked blades.|In a crowd the transition into another target was hard to follow. I could not assess shot animation or isolate hit-stop.|hit fight hit2 clash20c hand2 L7|
|A4 Enemy models|7|Ho's hard hat and the sergeant's broad chest identify them before they speak. Zhen's long purple coat stays legible across the whole deck.|Several guards have nearly the same outline despite large toughness differences. Lin almost disappears against the dark clinic furniture.|run9 guard duel easy5live lin2|
|A5 Enemy motion|7|The baton rise, waiting strike and stagger show different balance. Guard bodies clear the railing with real separation from the player.|The cluster at the end of the car puts several idle weapons through the same space. It is hard to tell the next attacker from the waiting line.|death hit2 easy5live toll2|
|A6 NPC models|7|The cook's apron, vendors' sleeves and porters' hats give the market recognizable occupations. Ho has a face I could recognize when he came back.|The market repeats several tunics and builds. Some passengers and spectators look much plainer in close shot than the main cast.|market fed guard2 ho2 home3|
|A7 NPC animation|8|Ho extends a palm while asking for blades. People actually carry a dragon through the square, and an audience gets up as a door opens.|Some seated passengers hold much the same pose through a confrontation. At the evening door a few people look parked in rows even after standing.|run9 ho car guard2 home home2|
|A8 Mounts and creatures|?|I saw goldfish in a tank and a dragon carried on poles. The moving cars were substantial rides.|Neither the procession nor the kite establishes creature locomotion. I lacked a sustained animal or mount sample to score.|fish2 car kitefight|

### U · UI and HUD

|Criterion|Score|Strength|Weakness|Evidence|
|---|---:|---|---|---|
|U1 Title|8|Rain and a single rear silhouette under the Chinese title establish scale. Play is obvious and rolls into the same street.|The three broad controls cover much of the lower artwork in portrait. The technical readiness strip feels separate from the composition.|title start|
|U2 Loading|7|Neighborhood name, level and a short line of gossip gave me something useful to read. The fill and step list showed progress across long waits.|I saw the same square painting used for different destinations. Shader counts, file totals and lamp counts dominate space a local picture could use.|travel unstuck kingdown|
|U3 Restraint|4|The central fighting lane usually stays usable. The kite activity and meals clear most of the permanent interface.|Health persists at full out of battle. The log, job panel, area banner and reward stack compete with FPS and Fly even in quiet streets.|market loot kitefight fed|
|U4 Phone HUD|?|Six visible touch discs are comfortably sized. The movement pad is separate and the large primary stays on the right.|The skill disc changes sides relative to Cut. Narrow screens wrap the objective and still show instrumentation, and real touch feel remains unmeasured.|portrait land p1 L8|
|U5 Desktop|7|Target health, XP progress and context-sensitive action names helped me decide when to throw. Compact letter shortcuts open the main panels.|The blocked skill slots stay visible early. Card counters and the fight feed collide at lower left in Tsui's room.|fight2 hit market reel|
|U6 Minimap|6|The north mark and rotating footprints helped line me up with the ramp. Enemies remain visible when bodies obscure the next swing.|Stacked places collapse into a knot at Night Market. I could not read which rail or level led to the car at a glance.|square6 roof2 market gate|
|U7 City and local maps|7|Four separated heights make the larger geography intelligible. I could select a street stop from below and read district ranges and side stories.|On the local sheet several labels cover each other. The two views left me to work out the actual vertical connection between pins.|stop3 citymap local2 heremap|
|U8 Character and bag|8|K and I gave me equipment slots, health, breath, XP and a comparison for the carp blade. One Enter swapped it and the trader later listed the old sword.|A visually clothed hero begins with empty equipment slots. Understanding why new purchases vanished from the bag required checking worn gear.|table character blade equipped sale sell1|
|U9 Quest tracking|6|J separates running and available stories. Following One Hand put it back above the delivery and the roof instructions changed with the action.|The diamond frequently gave bearing without a usable approach. A new contract could take priority and some late objectives reduced to a name and distance.|return follow ice4 gate ridge3 hat|
|U10 Chat and shop|5|Buy and Sell sit together, with current funds and a clear item explanation. Selling scrap immediately refreshed the totals.|The feed is persistent and has no obvious reply affordance. I found neither a badge nor a writable chat panel.|shop sell1 sell2 chat keys L7|
|U11 Hints and release UI|3|The hatch explains a double jump where it is needed. The Stoker's hose and the tea rule get specific instructions.|The default build shows FPS, frame timing, Fly and a rough-version disclaimer. Some prompts repeat or persist into later action.|roof heat quiet market settings|

### P · Polish

|Criterion|Score|Strength|Weakness|Evidence|
|---|---:|---|---|---|
|P1 Finished assets|6|The lantern streets and train interiors are dressed down to stall fittings and warning signs. I saw no measurement stencils in these routes.|At close range the tower's glowing window belt looks like a blank panel. The broad empty room behind Yeung needs more than wall trim.|market jump sky7 quiet|
|P2 Consistency|6|Cloth colors, warm lamps and red painted iron link the train, stalls and roofs. A switch and a lamp fit the story as well as the street.|The square loading plate recurs even on a different journey. The black shop opening and floating reward columns break the illusion of ordinary working premises.|travel kingdown yun sky5|
|P3 All angles|5|Rotating around the kite engine revealed more roofs, hoops and distant lights. The stairs have undersides and rails even below the main route.|Lanterns and metal fill the foreground at several angles. Two staged sightseeing shots were substantially worse than the walk to them.|sky3 sky4 sky5 sky6 sky7 below vista long|
|P4 Physics|5|I could stand on moving cars, cross between them and land after the hook. Wind lifted and held the open umbrella above the street.|The rail let me perch awkwardly and foreground architecture repeatedly swallowed the camera. The precise edge of the car approach was hard to reconcile with the visible railing.|swing hang wind2 rail up cable cable2|
|P5 Stability|7|The page survived repeated falls, a long campaign sample and many menus. The ending flag and chosen branch survived a reload.|I needed Unstuck twice for awkward landings. A staged jump back to m19 retained an active later duel, so I exclude that attempt from ordinary stability evidence.|unstuck reset L6 L7 reopen|
|P6 Performance|?|Headless desktop play often reported 24–30 FPS with hardware WebGPU. The FPS counter showed frame times as well as the longest frame.|I also saw a 350 ms longest frame during the Ho sequence. Shared load, no handset and no reliable draw, triangle or heap sample preclude a device verdict.|market ho2 settings L8|
|P7 Completion check|7|The fresh save got through all of One Hand. Death restarted the fight, and the staged finale delivered title, reward, free play and a saved choice.|I did not prove an unbroken level 1–20 run. Beat starts bypassed the Rail King win, middle of Kang's mission, large campaign sections and the final victory.|L2 L3 L4 L5 L6 endtitle post reopen|

## W9 · first 15 minutes

Approximate simulation seconds. Sampled one.drift.gone, divided deltas
by its speed 2.5. The ice timer went 20→12→4→expired at readings
503→523→542→557. Map and pause froze it. First clock read 118 in the
map, so the opening is reconstructed from page times and play start,
origin about 40 units, uncertainty roughly 10 s. No load, menu or tool
wait with the game stopped counts. Live time spent looking, aiming and
choosing inputs counts. No credit for repeated thefts, chat, pickups as
toasts or XP. N = new sight or event, I = meaningful action sequence, S
= set piece.

| Game time | Observed | Captures |
|---|---|---|
|0:00–0:40|N lantern promenade, N drop through car structure into Night Market. Opened the layered map.|p1 walk gate citymap|
|0:40–1:20|N canopy and produce aisle, N bright sack by telescope. I looked out and collected it.|down market stair vista loot|
|1:20–2:10|N stair to The Well. Rail and ceiling, doubled back and used Unstuck.|turn rail drop unstuck|
|2:10–2:55|N paper birds and second glint, I searched cart, N jobs board, I chose Before it melts.|cart thing2 contracts ice|
|2:55–3:55|N ice sign, I fetched ice, N goldfish tank, timer expired just by it.|ice2 ice4 fish2 melt|
|3:55–4:40|I retried, still short. N Counting beads past tank.|retry5 retry7 paid|
|4:40–5:10|I bet on three. Dealer showed 70, two left, lost two.|beads bet win|
|5:10–5:40|N trader and marked stop. I bought sword and coat, I traveled back.|shop bag stop3 travel|
|5:40–6:20|N quarrel, I parted them. N dragon procession, N thief escaped.|square part car path2|
|6:20–8:45|N twin cars behind rail. Fell again, recovered, tried to realign around post, cart and stalls. No new encounter for well over a minute.|path3 path5 reset run2 run4|
|8:45–9:35|I ate noodles. N lit gate seen head on.|meal fed fed2 square6|
|9:35–11:50|Missed narrow approach again. Back through same stalls and post. Longest stretch without a new activity.|cable cable2 fell3 run5 run7|
|11:50–12:45|I boarded, S moving car inspection, N bucket demand, N guards among passengers.|run9 ho guard2|
|12:45–13:40|N hatch, I double jumped and fought, N second wave. Died and retried.|roof jump2 fight death hit3|
|13:40–14:30|N brake guard across gap. I threw enemies, hooked across and equipped dropped carp sword.|wave2live cross hook blade equipped|
|14:30–15:00|I pulled brake, N men hanging from car, hooked back, climbed roof into ten more.|lever swing hang roof2|

About 22 notices, 14 grouped interactions and one extended set piece,
roughly 41 s, 64 s and 15 min per occurrence. Arrival times matter more
than these means. Most novelty came on the wrong street, then the second
half went quiet twice before the car.

## Five strengths, in order of impact on play

1. The cable car turns one journey into a conversation, climb, fight and
   rescue of the stalled line.
2. District heads use what is in the room. Tsui even makes prior button
   choices part of her counterplay.
3. A wrong landing can sustain an entire short visit with food, work, an
   actual tabletop game and finds.
4. The umbrella makes the space between buildings worth entering on
   purpose.
5. The repaired door, offered hand and final lit window give specific
   people a place in the ending.

## Ten gaps ranked by likely gain in W and M

1. Lead to the boarding ramp entrance first. Highlight its safe width
   and put a recovery point at its head.
2. Mark the nearest usable stair, hook or ride after a fall, including
   up or down and distance to that connection.
3. Restore the advertised ranged swap and persistent sights. This would
   add another answer to crowded approaches.
4. Show why a duel is stuck on Blocked and which opening just went by,
   especially Kang and Zhen.
5. Shorten the repeated baton waves or introduce a different threat
   earlier. Preserve the throws and brake crossing.
6. Give thefts an unmistakable street signal and a chase direction. The
   failure log often reached me before the thief did.
7. Give the square a usable social channel with a compact unread
   indicator. Street dialogue alone cannot carry a conversation.
8. Repair the two obstructed lookouts and give the generic finds a local
   name or story.
9. Keep the player's chosen objective when new work opens. Offer the
   next contract before taking it.
10. Strip release instrumentation and collapse stale reward lines so
    combat rules can occupy the same space safely.

## Fix first

No P score in 0–2. Reproduce F, 5 and right click at the Foundry with
the bindings shown in keys. Check the forced melee assignment in L7.
Repair the Gorge and Long Table camera paths, then retest the square's
boarding edge and stair camera with a fresh character. Clamp the initial
bead stake to a playable amount. Make the shipped HUD hide technical
overlays by default. Keep the staged travel and streaming anomalies
separate from player bugs.

## Verdict

I would play another district. The best moments let me do something only
this city could support, whether it was hauling myself across a gap
above the market or fighting a man while trying to keep tea in a cup.
The street life and fights reach the indie bar more often than the
systems around them. I lost too much of the opening finding the safe way
onto the car, and the missing ranged stance, thin social tools and
broken views keep the whole zone just short of that bar.

The coordinator may clear
`tmp/zone-review/nine-dragon-r2-cleanroom-codex/src` (about 917 MiB).
Keep the sibling captures. Browser closed and server stopped.

```json
{"zone":"Nine Dragon","side":"cleanroom","sha":"620d5cd5e04a40bffe3511d1847235e1b097da94","author":"codex","scores":{"G1":8,"G2":8,"G3":8,"G4":6,"G5":8,"G6":7,"W1":6,"W2":8,"W3":8,"W4":8,"W5":9,"W6":8,"W7":9,"W8":7,"W9":6,"W10":5,"W11":7,"W12":9,"M1":7,"M2":7,"M3":8,"M4":6,"M5":8,"M6":7,"M7":7,"M8":8,"M9":3,"M10":6,"M11":7,"M12":8,"A1":8,"A2":7,"A3":8,"A4":7,"A5":7,"A6":7,"A7":8,"A8":null,"U1":8,"U2":7,"U3":4,"U4":null,"U5":7,"U6":6,"U7":7,"U8":8,"U9":6,"U10":5,"U11":3,"P1":6,"P2":6,"P3":5,"P4":5,"P5":7,"P6":null,"P7":7}}
```
