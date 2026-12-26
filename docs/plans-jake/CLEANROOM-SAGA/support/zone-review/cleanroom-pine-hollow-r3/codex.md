# Pine Hollow · round 3 · cleanroom

Repo `~/projects/game-demos/pine-hollow-clean-room` · SHA
`ea3729114d32900f6cf36821f3b985b0ec39e7e5` · codex · 2026-12-26

Reviewed the supplied V3.1 snapshot only. Original checkout idle status
and parity with origin unverified by instruction. No earlier zone score
seen. All evidence paths below are relative to
`tmp/zone-review/pine-hollow-r3-cleanroom-codex/`. My captures and logs
are siblings of `src/`. Coordinator can clear that prepared source
folder (about 142 MB including 79 MB dist) after review.

Both launches worked from that folder. One muted agent-browser session
throughout, `--session zr-pine-hollow-r3-cleanroom-codex` with
`--args '--mute-audio'` at launch. Closed it and stopped both servers.

```sh
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5484 --strictPort
PH_PORT=5494 PH_NOHMR=1 node node_modules/vite/bin/vite.js --bypass-lock
```

## Play log and limits

1. Fresh bare `http://127.0.0.1:5484/`, 402×874, 874×402, 1440×900 and
   back to portrait. First 900 game seconds by hand, including mouse
   deltas for pointer lock, reading playTime and UI without changing
   game state. See opening.md. Two deaths cost position and the run
   back. After the first I still had 40 silver and three tonics, after
   the second 3/4 credit and full health. I saw no clear item penalty.
   Sold pelts and a tonic to Bess, bought and equipped Sage Sachet.
   Later returned via bare Continue with 122 max HP, four tonics and
   sample pending. Passed the cook and bench, turned to face Maren and
   handed in around second 970 (continue.png, resume.png, report2.png,
   report3.png, give.png, resume.json).
2. After that first quarter hour I read NEXT, ZONE-DESCRIPTION and
   docs/AUDIO in the snapshot. Counted 374 files with
   `find public/voice -name '*.mp3'` and checked resource entries on
   return. The notes list lodge, Stillwater, Ashridge, eastern woods,
   Hush and Heartpine music, dwarven and elven areas, combat escalation,
   bosses and victory, weather, river and positional loops, surface
   footsteps, hooves, shots, bolts, impacts, reload and warnings.
   Playback quality unknown.
3. Fresh dev `http://localhost:5494/?new&ui=landscape`. Used
   scripts/bot-clock.js at simulated 30 Hz and scripts/bot.js with
   __walk in the same page to avoid wrapper session creation or closure.
   No levels, skips, god mode, teleports or save edits in this story
   run. Watched the four-wave barrow, tower landings, Vane death and
   recovery, mine cart, forge defence, lift, ward ties and gallery work
   (barrow.png, landing.png, vane2.png, mine.png, forge.png, ward.png,
   walkA.json). Two prisms paid 236 XP apiece in place of fighting.
   Sampled rendering under load means some bot backgrounds lag the HUD,
   especially storm.png. I used event logs for those results.
4. At mq8_seed l1, 4/5, near (75, −182, −20), the walker reversed
   repeatedly trying to reach two crawlers around −195 from a home
   height near −176. Tried jump and right, stopped the walker and reran
   it in memory filtering c_hu_deep1 targets to y above −184. Same
   character reached l2 five seconds into that run. The old listener
   still logged completion, so walkA.json and walkB.json overlap. The
   latter shows King at 584, home at 695, done at 765 on its own clock.
   Selected dawn watch myself, read about Willem’s ordinary tracks, saw
   nine tales and ten legends left, clicked Keep Wandering (ending.png,
   dawn.png, after.png, finale.png). Replayed the home cut via
   ph.cut.start and held at 2.95 seconds for flame.png because it flew
   by under acceleration.
5. Watched scripts/bossplay.js in that page with __fromSave and __boss
   staging the other arenas. Level 15 Starstring won all three without
   death. Plate once for Ashmantle, lantern seven times for Tarnmother,
   pinion three times for Stormcrest (ash.json, tarn.json, storm.json
   with cumulative counters). Six live adds at peak in Tarnmother do not
   establish six simultaneous attacks.
6. Manual staged play started with
   `?new&all&ui=landscape&lvl=3&skip=mq1_tracks,mq2_tanner`. Paused
   between inputs, stepped frames at 1/30, used debug movement, crouch,
   fire, button, equip and use calls. I chose aim from inspected
   positions and advanced to telegraphs. I moved between encounters by
   debug teleport, granted XP, started quests and advanced
   prerequisites. Ignore queued level and quest banners in this series.
   These are mechanic checks, with no unaided difficulty claim.
7. L3 rode and dismounted, saw the family bolt, joined Reed Turn, fired
   and dodged, warped away and saw failure at 55.3 (side.json). Backed
   off about 45 m for Old Whitemuzzle, used the advanced Starstring,
   took a lunge, sidestepped a tree, won 82 XP and returned proof after
   tracking and repositioning (trophy.json, aldo2.png). Later crept up
   on the family in portrait. I saw listen then cross by 3.42 seconds,
   doe ahead of the calf (quiet.json, family.png).
8. L6 pistol on Vane, 40/80 then 291 from shooting the bell during
   windup. Left around 3,789/4,400. Took the Fire-Line to the mill at
   89.5–100.3 and Glimmerdeep cart at 105.1–124.7. L7 crossbow killed a
   crawler, left a rare with 24 HP and I took 24 back (rides.json). L10
   crouched for the chimes, used them to advance to the moonwell and
   opened Weaver’s Hope for the pendant and silver. Burst a level 11
   sentinel from 390 to 67 and dodged, losing 60 HP (sky.json).
9. L13 charged Thunderbore then carbine on the raised piston during
   rivets for 438 and stagger. Left around 6,992/8,000. L15 Starstring
   and dodge on the King from 12,000 to 10,960, then explicitly set boss
   HP to 3,000 to test the last quarter. Body shot resisted, four pistol
   hits of 375 on each antler knot freed the stag (chief.json,
   engine.json, king.json). The walker fought the full story encounters
   separately.
10. Staged Keeper route zero at L15 via expedition start, warped between
    North Drift, Glimmer Drift, Shard Gallery and Glimmerdeep. Waited
    for green and used each spring manually under pressure at the third.
    First mastery, 7,756 to 8,026 silver and Amber bloom (keeper.json).
    Also staged the wheel brake and dam logs, used the brake and three
    logs and walked over the new bridge (mill.png, wheel.png, piers.png,
    dam.png, newbridge.png).

## Scores

Means omit unknowns. Overall weights the six unrounded category means
equally.

| Category | /10 | ? count |
|---|---:|---:|
| G · Graphics | 7.50 | 0 |
| W · World and content | 7.50 | 0 |
| M · MMO | 7.33 | 0 |
| A · Animation and detail | 6.75 | 0 |
| U · UI and HUD | 6.60 | 1 |
| P · Polish | 7.00 | 1 |
| **Overall** | **7.11** | 2 |

### G · Graphics

| ID | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| G1 | 8 | The pale sky behind layered green needles and the small pool of light on the track made me want to walk in. The same amber runs through the UI, the diseased animal and the wood I cut. | The illusion gets weaker at conversation distance. Smooth faces, stiff cuffs and the broad cylinders of distant trunks pull the forest toward illustration despite the photoreal brief. | `start.png` `track.png` `pond.png` `cut.png` `aldo.png` `field.png` |
| G2 | 8 | Swerving off the trail still gave me fern beds, birch bark, moss and the timberwork under the bridge. Even the porch has pegs, hanging gear, log ends and a barrel with separate hoops. | The roof edge reads as a thin granular slab up close. Repeated foliage sheets turn into obvious dark patches when I stand inside them. | `ford.png` `bank.png` `lodge.png` `porch.png` `yard.png` `hunt.png` |
| G3 | 8 | Sun through the bank, lamp reflections and rain stippling the lake all sell time and depth. The galleries change to warm pools of light that lead me round a bend. | Some distant crowns turn into grey cutouts in the fog. At camp the characters can look evenly bright under an overhang while the background washes out. | `bank.png` `dock.png` `lake.png` `field.png` `underground.png` `shops.png` |
| G4 | 6 | The descent to the first bridge and the lamp at the end of the dock are natural sight lines. The wolf tracking shot brings the threat right to the edge of the light. | At the porch and stalls the camera can give most of the frame to a wall or awning. I also got black fragments above the pier and a horse across the avatar at the root. | `road.png` `dock.png` `pond.png` `camp.png` `page.png` `sample.png` |
| G5 | 7 | Wet woodland, the mine galleries and rope bridges above the mist read immediately at combat scale. A torch in stone and a lantern over open water belong to the same world. | Many surface labels change faster than the view does. Amber Reeds, Amber Shore and the west bank share so much slope, fern and pine that the map does most of the distinguishing. | `shore.png` `uphill.png` `trail.png` `pump.png` `plaza.png` |
| G6 | 8 | The wet sand catches the torch, a swimming stroke pushes out rings, and rifle shots throw brass through a little cloud. The gold specks at a kill make the ranger’s observation about light credible. | The orange lunge lane looks laid over the hillside and breaks up in the ground cover. From a distance the water flecks can resolve into separate pale ovals. | `pond.png` `ford.png` `swim.png` `three.png` `fourth.png` `duel.png` |

### W · World and content

| ID | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| W1 | 8 | Maren’s question about fire becomes a test I can watch at 141 seconds. I knew where to go from the bridge and had already found a cache by then. | The first wolf is a big jump from asking directions. I was back at the lodge with no kills before the fifth minute ended. | `opening.md` `road.png` `talk.png` `cache2.png` `pond.png` `spawn.png` |
| W2 | 8 | The trek earns its vertical range, from a working lakeshore down through galleries and up onto rope spans. I changed from following scent to riding rails to working chimes under a canopy. | Some of that distance is spent clearing similar landings in series. The third counter on the descent felt like another length of the same corridor. | `pond.png` `cart.png` `plaza.png` `chimes.png` `walkA.json` `walkB.json` |
| W3 | 8 | Proof from the root carried forward into a second job with my previous kills credited. Releasing a jam in a side job gave me a real crossing and cheaper weapon work. | Some chapters still ask for several consecutive packs before the next revelation. The final choice pays off more clearly in a line of dialogue than in any new route I saw. | `give.png` `next.png` `resume.json` `ward.png` `walkA.json` `dam.png` `newbridge.png` `works.json` `dawn.png` |
| W4 | 8 | A normal crawler died to one bolt while the blue rare lived to threaten me. From howling wolves to aerial sentinels I had to change where I searched for incoming attacks. | The rare felt mainly tougher in that exchange. Several packs still yielded to the same backpedal and repeat shot once I found open ground. | `nest.png` `rare.png` `web.png` `rides.json` `sentinel.png` `burst.png` `legend2.png` |
| W5 | 8 | Turning away from Vane to shoot the bell is an excellent risk. Breaking the engine’s rhythm and finally choosing where to shoot the stag make the larger health bars earn their time. | Much of the time between openings is ordinary sustained fire. The bell is easy to lose behind the camera and the best instruction on the stag came after a wasted shot. | `tell.png` `ring.png` `stall.png` `guard.png` `swap.png` `freed.png` `ash.json` `tarn.json` `storm.json` |
| W6 | 7 | I held a road with hunters and tracked an individual animal to its den for proof. The forge defence made holding ground matter beyond a payment. | Road, barrow and forge lean on another group arriving after the last falls. I got less tactical variety between waves than between bosses. | `wave.png` `side.json` `legend.png` `huntend.png` `aldo2.png` `barrow.png` `forge.png` `walkA.json` |
| W7 | 8 | Hushing the chimes moved the main objective on without the six kills. Riding the line, freeing the mill and waiting for green at four springs each asked me to pay attention to something different. | At the springs the same signal and use action repeat four times. The line and cart have wonderful views but gave me little to decide once aboard. | `aerie.png` `chimes.png` `zip.png` `cart.png` `wheel.png` `green.png` `bud3.png` `bloom.png` `keeper.json` |
| W8 | 8 | The lodge hint actually led me to a crate. Exploring the chime platform paid again with 150 silver and a Moonleaf Pendant beside the main route. | The page glint near the dock was much easier to see than to interact with. At the lodge a precise map pin took much of the search out of the hint. | `atlas2.png` `cachemap.png` `cache2.png` `opened.png` `page.png` `lore.png` `vista.png` `orbit3.png` |
| W9 | 6 | The torch encounter arrived early enough to give the hunt a purpose. My interaction rate held up through two deaths, trading and a return to the bank. | New sights averaged just outside the target and came in clusters. After the first three minutes there was no second staged beat to break up the long hunt. | `opening.md` `pond.png` `cost.png` `end15.png` |
| W10 | 6 | The bridge reliably led me into town and I could swim back to the hunt. The reopened deck and the mine cart both gave me useful connections. | The line back from the root ran me into a steep bank and I had to jump across it diagonally. The last few metres to the warden were harder to resolve than the road to her. | `ford.png` `swim.png` `return.png` `climb.png` `ridge.png` `turnin.png` `report3.png` `cart.png` `newbridge.png` |
| W11 | 7 | A horn called me from 80 metres with twenty seconds to spare and updated at fifteen metres. I joined a timed defence, then saw a failure and a recorded scar after leaving. | The failure was easy to lose among other reports. I could see the cooldown in state more clearly than I could read what my absence had cost the road. | `howl.png` `packevent.png` `wave.png` `event2.png` `side.json` |
| W12 | 8 | The wolf at the same flame tells me what saving the stag achieved. The doe waiting for her calf when I crept in gave me a smaller reason to care about this forest. | The crossing is very easy to rush through on horseback. The ordinary tracks line is tucked into a closing conversation when the completion tally is competing for attention. | `family.png` `quiet.json` `gallop.png` `pond.png` `kneel.png` `flame.png` `dawn.png` `finale.png` |

### M · MMO

| ID | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| M1 | 7 | Hunters were already killing wolves while I approached the horn. Asking for directions and thanking a scout gave the company a purpose outside combat. | Oskar’s repeated flank advice soon sounded canned. A rider right across my sampling spot made the company feel less aware of me than the reports imply. | `route.png` `mira.png` `trunk.png` `seam.png` `sample.png` `side.json` |
| M2 | 7 | The first kill paid eight XP and a seam shot helped take me into level two. Area ranges and the higher-level sentinel gave me a useful warning before I engaged. | The number and colour over a moving enemy were easier to lose than the region label. I did not see a clear locked versus available giver pair to teach the level rule. | `opening.md` `pair.png` `cost.png` `sentinel.png` `burst.png` `walkA.json` |
| M3 | 8 | I could ask a cook about the lake, consult Aldo, take a contract and spend pelts in one circuit. The waterside and mounted hunters make the lodge a believable base. | Vendors and other speakers bunch together at just the distance where I need their labels. The bench and cook both got my attention while I was trying to report. | `nell.png` `offer.png` `contracts.png` `hunts.png` `shops.png` `bess.png` `report2.png` `report3.png` |
| M4 | 7 | I accepted Thin the Pack, got credit while on another job and returned proof on a separate bounty. The horn let me respond and the merchant handled both sides of a trade. | My replies were limited to offered actions. Selecting a person among overlapping prompts was unreliable enough to make me step away and approach again. | `bounty.png` `resume.json` `aldo2.png` `route.png` `sell.png` `purchase.png` `report.png` `report3.png` |
| M5 | 8 | Two pelts and a tonic got me from 88 to 101 silver. Spending 100 on the sachet immediately moved my maximum health from 112 to 122 and the dam gave me another reason to invest. | I could afford a lasting health boost after just three kills and a little exploring. Later finds and a 270 silver mastery payment look generous against that price, though I did not balance-test the staged purse. | `sell.png` `purchase.png` `equip.png` `stats.png` `vista.png` `works.json` `keeper.json` |
| M6 | 7 | Dying with three credits gave me a reason to shop, gear up and return for the fourth. The sample was a tangible prize by minute fourteen. | The first confirmed kill took over eight game minutes in my run. Even with the objective done I missed the first formal hand-in inside fifteen minutes. | `opening.md` `cost.png` `stats.png` `duel.png` `cut.png` `end15.png` `next.png` |
| M7 | 7 | The lunge lane and off-screen warning gave me a real dodge decision. A bolt, a burst and a shot at the bell solve different problems. | The horn could block my line on a second wolf. I could separate two attackers in the opening but could not establish a universal two-attacker limit in the larger waves. | `fourth.png` `pair.png` `web.png` `burst.png` `sky.json` `ring.png` `tarn.json` |
| M8 | 7 | Galloping to the bridge made the distance shrink and dismounting put me back in control on the road. Swimming, jumping out and taking the elevated line made water and height useful. | Getting up the shore took several attempts to find an angle. Near the lodge my view of the landing was often dominated by buildings or company. | `ride.png` `gallop.png` `horn.png` `swim.png` `climb.png` `ridge.png` `zip.png` `camp.png` `sample.png` |
| M9 | 8 | Drawing put me behind the barrel and releasing right-click kept the sights up. Reload lowered them and brought them back, and stowing returned me to a useful third-person view. | The change in visible surroundings is abrupt with a wolf already close. Losing the sight picture during reload made following the second animal difficult. | `opening.md` `track.png` `gun.png` `ads.png` `reload.png` `flank.png` `return.png` |
| M10 | 7 | Distinct area, threat, boss and victory cues accompany a broad inventory of ambience, steps and weapon sounds. I counted 374 MP3 files under public/voice and saw the browser fetch three during my return. | Some optional answers and incidental chatter remain text only according to the audio notes. This is coverage only, with mix, performance and impact unheard under mute. | `resume.json` `src/docs/AUDIO.md` |
| M11 | 7 | Rain changed the feel of the water and event scars survived into the late run. I could come back for a bounty, another expedition star or the remaining works. | I saw more variation in weather than in what people actually did at different hours. Six route entries share three careers and the spring loop already repeated itself in one outing. | `field.png` `lake.png` `hunts.png` `walkB.json` `bud.png` `bud4.png` `bloom.png` `src/src/game/expeditions.ts` |
| M12 | 8 | Yes, I stayed after the ending to try the springs and the mill. A closing image that answers the first hunt makes me want another story from this team. | I would hesitate at another long early pack quota. I would also want the horn out of the sight picture before tackling another crowded fight. | `finale.png` `flame.png` `green.png` `bloom.png` `wheel.png` `pair.png` `seam.png` |

### A · Animation and detail

| ID | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| A1 | 7 | Shoulder cloth, belt pouches, boots and the long gun across the back give the ranger a readable trade. The first-person pistol carries the wood and metal palette into the sights. | The coat hangs as a single broad shape around the hips. Switching the sachet changed my sheet more visibly than my silhouette. | `family.png` `orbit2.png` `ring.png` `equip.png` `stats.png` |
| A2 | 6 | A running stride, a lower crouch, swimming and hanging from the line were easy to tell apart. Turning out of the water and jumping back into a run worked predictably. | The legs looked straighter than I expected on the steep return. The torso stayed upright through big direction changes and I saw little bracing at stops. | `run.png` `climb.png` `ridge.png` `swim.png` `zip.png` `family.png` |
| A3 | 8 | A rifle kick, spent casing and dip to reload put a rhythm into the hunt. Vane losing his shot and the engine stalling gave a physical answer to my timing. | The carbine’s small consecutive hits read mostly as numbers. The last wolf vanished into light quickly enough that I relied on the counter to confirm the kill. | `three.png` `reload.png` `duelist.png` `stall.png` `burst.png` `duel.png` |
| A4 | 7 | A spread of legs low across stone, wings overhead and the crown of branching antlers all read before their names. The lit seams pick out anatomy worth aiming at. | Glimmerback’s blue colour does more work than its shape. The ordinary wolf at close range has a comparatively rigid, pointed muzzle and simple paws. | `rare.png` `crawler.png` `sentinel.png` `stag.png` `pond.png` `flame.png` |
| A5 | 7 | I could read the pause before a lunge and shoot into a windup. The stag losing its amber after the knots broke is a particularly legible change of state. | The lane often tells me about danger earlier than the body does. At close range I read the stag’s submission more clearly from the text than the bend in its legs. | `fourth.png` `legend2.png` `kingwind.png` `evade.png` `freed.png` `kneel.png` |
| A6 | 6 | Apron, hair, belts and different layers gave the people at camp clear occupations. Faces hold up well enough to carry a short exchange. | The rounded shoulder joints, long straight arms and small hands recur across speakers. I relied on nameplates when looking for a particular person in the market. | `nell.png` `talk.png` `aldo.png` `bess.png` `shops.png` |
| A7 | 6 | People gesture by the fire and hunters ride out and take shots on their own. I saw actual movement toward danger to back up the chatter. | In direct conversations much of the storytelling passes to the text. Nell’s pose and hands convey little of the exasperation in the stew line. | `nell.png` `answer.png` `mira.png` `ride.png` `wave.png` `side.json` |
| A8 | 7 | When I crouched, the doe paused and the calf trailed across behind her. Arriving at speed scattered them and I could see my rider seated above the moving horse. | The rider and saddle looked quite rigid together at speed. Mounted company crowded into my avatar without much visible adjustment at the shore. | `family.png` `quiet.json` `ride.png` `gallop.png` `sample.png` |

### U · UI and HUD

| ID | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| U1 | 8 | The pine seal and the line about wolves losing their fear of fire give the first hunt a premise before I touch anything. New Journey and Settings were the only decisions on a fresh profile. | The start controls take time to fade up against a very dark pier. The title and load use almost exactly the same framing, so readiness is easy to miss during that transition. | `title.png` `start.png` `load.png` `intro.png` |
| U2 | 7 | A lamp, boat and tiny pier give scale to the trunks even through the wash. A progress stripe and a practical sight tip fit below the scene. | The lower gradient swallows much of the boat. There is little change in the picture as loading gives way to play selection. | `load.png` `title.png` |
| U3 | 5 | The health strip retreats at peace and the rifle brings up reload and sights. A single gold diamond kept me on the hunt even when the compass was crowded. | Hunters’ Horn repeatedly wrote across the reticle, including while I landed hits. Level, loot, chat, objective, ammo and subtitle competed at two important payoffs. | `track.png` `gun.png` `call.png` `pair.png` `duel.png` |
| U4 | ? | The forced landscape layout moved the map to the left and kept fire on the right. At 874×402 I measured an 82 px primary and 44–56 px companions, with the portrait primary about 86 px at 402×874. | I counted eleven visible landscape action circles including two fire buttons, tonic and mount, plus four 38 px slots and 31 px menu icons. Resizing alone produced overlapping desktop ammo and quest text, and portrait chat obscured aim. No device touch test. | `land.png` `landing.png` `vane.png` `wide.png` `gun.png` `aim.png` |
| U5 | 6 | The full-size desktop arrangement put ammo by the selected gun and the job under the map. I could see the hillside between those groups while tracking incoming damage. | The long health bar floats well above the bottom edge and the weapon strip looks sparse with one gun. This layout also engaged when I resized down to 874×402 with a mouse, where its text collided. | `desktop.png` `flank.png` `wide.png` |
| U6 | 7 | The fork, bank and dock were legible enough to recover after swimming under the bridge. The facing wedge, red contacts and dashed route helped me turn toward wolves outside the sight. | At the lodge I could see a knot of dots without knowing which was Bess. The portrait circle also takes about two fifths of the screen width before labels and shortcuts. | `ford.png` `atlas.png` `notice.png` `shops.png` `turnback.png` |
| U7 | 7 | I used the forest sheet to find a cache behind the lodge and to align with the west bank. Shaded terrain, a scale, discovery fog, route and keyed symbols made the trip reproducible. | Zooming pushed the lodge pins under the legend and Find Me reset the scale. Several nearby services compress into numbered groups on the default view. Single-zone cap applies. | `atlas2.png` `cachemap.png` `local.png` `vendors.png` `pins.png` |
| U8 | 7 | Hunter gave actual body and weak-point damage plus rested XP and travel totals. I could compare a new charm against the empty slot and see health change after equipping. | The useful slot buttons fell below the initial item pane on portrait. The equipment sheet devotes a lot of space to empty and undiscovered positions, and Hunter is largely a ledger. | `bag.png` `hunter.png` `sachet.png` `equip.png` `stats.png` `mira.png` |
| U9 | 8 | The brief changed from a destination to a count, then to a particular root and a named person. The illustrated sketch showed the seam and taught an interrupt in the hunter’s own words. | At close range the metre readout disappeared even when I had the wrong interaction. I opened the bench while trying to report to Maren, and overlapping porch prompts cost me the hand-in inside fifteen minutes. | `journal.png` `sketch.png` `duel.png` `cut.png` `turnin.png` `end15.png` |
| U10 | 5 | The sale list separated one from all and let me fund a charm to the last silver. The horn gave me immediate actions to mark a report or thank its sender. | A report opens as a large dark card even during a rifle exchange. The same flank line kept resurfacing and there is little room beside the card to see the target. | `route.png` `sell.png` `purchase.png` `trunk.png` `seam.png` |
| U11 | 6 | Hints progressed from walking to drawing, firing, aiming, reloading and dodging. I saw no developer panel during the fresh run. | Several keyboard tips remained on the touch layout. The reload tip was still there after death with the gun stowed and the dodge tip persisted into the lodge. | `intro.png` `bank.png` `shot.png` `spawn.png` `cost.png` `land.png` |

### P · Polish

| ID | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| P1 | 8 | I found finished timber, iron fittings, textiles and lit stone even on transport routes. The far end of the story has a specific visual identity right down to the arena floor. | Some raised wooden surfaces look very plain from above. Simple support posts and angular rails sell the construction less well than the lodge does. | `lodge.png` `cart.png` `underground.png` `crown.png` `orbit2.png` |
| P2 | 6 | The lodge materials follow the player up to the platforms. Amber light consistently connects a clue, an enemy and the final release. | Black fragments over the dock interrupt that consistency. Roof edges and the top platform’s disk look surprisingly thin beside the heavier timberwork. | `page.png` `porch.png` `orbit2.png` `cut.png` `freed.png` |
| P3 | 6 | I turned a full circle at the Aerie and found a chest, cloth awnings and sight lines out through the trees. The approach and the working side reward a closer look. | The reverse view spends a lot of space on a bare circular deck. Similar distant boughs and sparse silhouettes undercut the depth when facing away from the props. | `orbit0.png` `orbit1.png` `orbit2.png` `orbit3.png` `orbit4.png` |
| P4 | 6 | A tree stopped a shot at Whitemuzzle and moving sideways opened it again. I could swim under a bridge and walk across the restored one. | The camera crowded into structures by the porch and a horse intersected my view at the root. In the deep gallery I also found two crawlers far below their home elevation, though I cannot establish how they got there. | `legend2.png` `alpha3.png` `ford.png` `newbridge.png` `camp.png` `sample.png` `pump.png` `walkA.json` |
| P5 | 8 | Both builds launched and I came back from two deaths and a reload. The same dev world reached the ending after the walker stalled and I found no uncaught browser error at close. | I had to intervene to continue the scripted walk in the first deep gallery. The targeting issue limits confidence in unattended repetition even though the game itself kept responding. | `cost.png` `continue.png` `resume.png` `pump.png` `walkA.json` `walkB.json` `finale.png` |
| P6 | ? | Both phone sizes rendered and accepted actions on the shared Mac. I could follow the attack sequence in the opening. | Commands sometimes took several seconds and I have no reliable frame rate or GPU and heap series. The accelerated and stepped runs are unusable as device measurements. | `opening.md` `land.png` `vane.png` |
| P7 | 8 | A fresh walker reached the King at level fifteen and the nine-tale ending without a forged save. Death sent me to the lodge with credit intact and Continue restored my pending hand-in. | The walker needed a target filter correction mid-run. I saw the home scene clearly only on a debug replay and did not complete the whole campaign unaided. | `cost.png` `resume.json` `walkA.json` `walkB.json` `kills.json` `finale.png` `flame.png` |

## W9 · fresh game clock

Approximate seconds, menus and scene pauses excluded by playTime. Count
distinct sightings once, one exchange per interaction and no repeats,
loot or chatter. Full sequence and frame names in opening.md. Capture
and input latency stretched the fights.

| Game seconds | Notices | Interactions | Set pieces | What changed |
|---|---:|---:|---:|---|
| 0–179 | 9 | 4 | 1 | Crew, Maren, crate, torch at 141, pack |
| 180–359 | 5 | 2 | 0 | Death, cook, Aldo, weather, dock |
| 360–539 | 2 | 2 | 0 | Board, canoes, page, first kill at 518 |
| 540–719 | 3 | 3 | 0 | Uphill pair, death, trade, last fight |
| 720–900 | 2 | 2 | 0 | Fourth credit at 777, sample at 811, bench at 886 |
| Total | 21 | 13 | 1 | One per 42.9 s, 69.2 s and 15 min respectively |

## Five strengths

1. The last shot at the antlers explains the first wolf at the fire. The
   return to the same torch lets me see the result.
2. Bells, pistons and knots change where I look and when I pull the
   trigger.
3. Chimes and prisms let observation advance a chapter, and fixing the
   dam actually changes a route and a price.
4. A poor hunt still paid for a permanent health boost that I could take
   straight back to the bank.
5. The forest has small rewards for slowing down, from a waiting calf to
   illustrated advice about a wolf’s seam.

## Ten gaps ranked by likely gain in world and MMO play

1. Collapse the horn to a badge while aiming. A social call currently
   hides the wolf I need to shoot.
2. Give the first pack a shorter first success, for example credit an
   observed seam interrupt before asking for four kills.
3. Prefer the tracked hand-in over the bench and neighbouring speakers.
   Keep the marker visible until the correct prompt is active.
4. Route the player out of the root hollow via a readable slope so the
   return trip rewards finding the sample.
5. Vary the landing and defence quotas with more of the chime-style
   alternatives.
6. Show the cost of losing Reed Turn on the road itself and let a
   returning hunter explain it.
7. Let party reports remember which flank advice I have already heard
   and what I did with it.
8. Give rare crawlers a tell or tactic that changes the next shot as
   clearly as their colour changes the first impression.
9. Vary the timing task across the four springs so mastery tests a new
   decision at the last one.
10. Keep riders clear of the sampling position and give porch cameras
    room to show who is speaking.

## Fix first

No P score of 0–2 and no confirmed campaign blocker. Fix the reticle
obstruction (pair.png) and the desktop layout collision at phone width
(wide.png). Recheck prompt selection at Maren and Aldo, especially after
moving into range. In staged play I saw an Aldo prompt followed by Pip’s
reply before repositioning (proof.png, aldo2.png). Separately fix the
walker’s gallery target selection and investigate the elevation
difference before treating that as a player collision fault.

## Verdict

Yes, I would play another zone. The pleasure is noticing what has
changed, from a wolf’s response to fire to a bridge I can now cross. The
best fights ask me to look away from the health bar and understand the
place. The opening spends too long on the same pack, the horn gets
between me and the animal, and finding the right person on a crowded
porch takes too much care. Those are the main things keeping a strong
hunt from feeling equally good minute to minute.

```json
{"zone":"Pine Hollow","side":"cleanroom","sha":"ea3729114d32900f6cf36821f3b985b0ec39e7e5","author":"codex","scores":{"G1":8,"G2":8,"G3":8,"G4":6,"G5":7,"G6":8,"W1":8,"W2":8,"W3":8,"W4":8,"W5":8,"W6":7,"W7":8,"W8":8,"W9":6,"W10":6,"W11":7,"W12":8,"M1":7,"M2":7,"M3":8,"M4":7,"M5":8,"M6":7,"M7":7,"M8":7,"M9":8,"M10":7,"M11":7,"M12":8,"A1":7,"A2":6,"A3":8,"A4":7,"A5":7,"A6":6,"A7":6,"A8":7,"U1":8,"U2":7,"U3":5,"U4":null,"U5":6,"U6":7,"U7":7,"U8":7,"U9":8,"U10":5,"U11":6,"P1":8,"P2":6,"P3":6,"P4":6,"P5":8,"P6":null,"P7":8}}
```
