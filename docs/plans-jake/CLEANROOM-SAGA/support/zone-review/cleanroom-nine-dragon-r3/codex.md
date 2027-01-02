# Nine Dragon · cleanroom · round 3

codex · 2027-01-01 · repo `/Users/jakeverbaten/projects/game-demos/nine-dragon-clean-room` · supplied SHA `aca740f3175def892e7d864959ee3c3386b13d7c` · last game change supplied as `14ee0a2ee`. Reviewed the prepared production snapshot only. Origin parity and checkout status were outside this assignment. No previous score seen.

## Launch and evidence

From `tmp/zone-review/nine-dragon-r3-cleanroom-codex/src` I served the supplied build. Browser commands used one fresh headless session. The following worked, with the touch correction run from the scratch parent before entering play.

```sh
node tools/media/serve.mjs --dir site --port 5525
agent-browser --session zr-nine-dragon-r3-cleanroom-codex --webgpu --args "--mute-audio,--use-mock-keychain,--password-store=basic" open about:blank
agent-browser --session zr-nine-dragon-r3-cleanroom-codex set device "iPhone 12"
node touch.mjs "$(agent-browser --session zr-nine-dragon-r3-cleanroom-codex get cdp-url)" 402 874
agent-browser --session zr-nine-dragon-r3-cleanroom-codex open http://127.0.0.1:5525/
```

WebGPU reported Apple, `apple` / `metal-3`, nonfallback, blank device name. The preset alone reported zero touch points so I corrected touch and reloaded before Play. Early portrait captures include the preset 390×844 viewport. The explicit 402×874 size held from `bought.png` onward. I reapplied emulation before loading landscape 874×402, then desktop 1440×900 with touch off. Five touch points on both phones. In landscape I measured five action diameters of 60, 60, 56, 60 and 92 CSS px, the largest 23% of height. Stick left, actions right, stable through the change to combat, but central tutorial and top right overlaps. See `gate2.png`, `duckhud.png`, `roofshot.png`, `landscape.png`, `roofduel.png`. U4 and P6 await a real phone.

Evidence paths below are relative to `tmp/zone-review/nine-dragon-r3-cleanroom-codex/`. All PNGs are my captures. Field notes in `opening.md`, `w9.md`, `bands.md`, `ending.md`, `after.md`, `late.md` include provisional scores. The tables supersede those. Keep the captures and notes. The coordinator can clear the 932 MB prepared `src/` after review. The audio source references inside it refer to the supplied SHA.

## Play log and limits

- **Fresh** · Bare URL and HUD on through 900 game seconds. I drove keys, timed chords and pointer actions individually. The CLI initially sent no useful movement code so the first minute includes watching the procession. My coded keyboard events sent to window triggered 469 logged errors involving `window.ke` and a DOM containment check. I switched the event target to the body. No unrelated errors in the final browser error list. I excluded those helper errors from P5. No test suite or automated fighting.
- **Unaided** · One Hand through inspection, hatch, both waves and the brake guard, still in mission one. Normal initially, Easy around 593 s after retries. An intentional fall from 262.83 to 250 cost no HP. Death restored health and the current pack, retained gains and later preserved a cleared wave. The coat accounts for 104 HP. Missing the brake landing sent me down under the umbrella and back to the boarding step. I finished One lamp is dark and reached Riverside. Continue after reload showed Hum Street then returned me to those same shutters. See W9 and `reload.png`, `landscape.png`.
- **Fights by hand** · After the timer I read the supplied description and glossary and used `?city=city&stories=all&from=<beat>&stand=x,y,z`, including marks from `tools/walks/mission-bosses-by-thumb.mjs`. The starts advanced progression. These are exchanges sampled by band, with no inference about natural gear balance or full boss wins.

| Levels | Start and encounter | Result and capture |
|---|---|---|
|1–3|Fresh guards, then landscape `m1.zhen.fight`|Guard, cuts, parry cue. Zhen's bar looked empty during the fight. `roofduel.png`|
|4–6|`m5.strip.wu`|Tried jumping the conductors and got punished. `wu3.png`|
|7–9|`m8.shek.shek`|Traded through the strap attack, 3988 to 3927. `shekstrike.png`|
|10–12|`m12.past.yip`|3706 to 3665 and a knockdown. `pike2.png`|
|13–15|`m14.lin.lin`|9103 to 9077 by the patient, dodged left. `lin2.png`|
|16–18|`m17.mok.cut`|Waited to parry and took two hits. `mok2.png`|
|19–20|`m20.duel.gap`, `m20.duel.hers`|Death, perfect parry, then guard, light cuts, dodge and heavy, 13804 to 12884. `zparry.png`, `twins.png`|

- **Both Hands** · Jumped to `m20.zhen.clash`. Chose Cut with 1, released E+C early, then held it. Took the hat, used the game's position helper for the obscured last metre to the mat, answered and counted floors to the window and title. Returned via `m20.zhen.choice` after trying a local m19 save that appeared to retain earlier database progress. Chose 3, held E and saw Zhen join the pull and stand on the mat. Both runs registered done with distinct cut and hand choices. I skipped portions of film with Enter and did not try Turn your back. See `options3.png`, `solo.png`, `mat.png`, `finalwindow.png`, `together.png`, `shared.png`, `countshared.png`, `skip40.png`.
- **Further starts** · Used `one.game.put` for travel to the race, lift, activities and district marks, including camera adjustments to look behind and below the lift. After clearing only this disposable profile's save I loaded the supplied `tools/chain/kept/m1.json` then `m2.king.thieves`. The coach moved from x154 to x131. I cleared two cleavers, spoke with Rail King and immediately reloaded into the fight again. Used the supplied m3 character at level four on Normal for later free play.
- **Detours** · Played portions of The Goddess Wants Duck with Yee, The Odds with Miss Chau and The Long Hour with Old Chu through the clock fight and death at 1/4. No claim of three full clears. Tea then egg tart took 25 coins to 23 to 21 and changed the buff. At Red Door I passed the plate lesson, bought and fired the Arc, sold scrap and wore a plated coat. Balance 942 → 870 → 873. Big won ten on 6+2+5. I missed the first race hoop, developed a West Market exposure, offered the bird my hand until it perched and released it. The second wind run went from y259.76 through 248.64 back to 261.61 using dive then lift. See `buff.png`, `tart.png`, `bet.png`, `clock3.png`, `bolt.png`, `dicewin.png`, `takeout.png`, `history.png`, `call.png`, `secondrise.png`.
- **Reach** · Low stops included First Station, Black Streets and Riverside. At street level and on the way down I sampled Dragon Gate Square, The Well, Hum Street, Station Road, Red Door, Temple Street and West Market. High above I sampled Kite Roofs, Cloud Gardens, Engine Row and The New Tower. Also visited the Foundry and White Wards. This samples the city without independently verifying every district or story count. Browser, touch helpers and server stopped.

## Scores

Unknowns excluded within each category. The overall mean weights the six unrounded category means equally.

| Category | /10 | ? |
|---|---:|---:|
| G · Graphics | 7.17 | 0 |
| W · World and content | 7.17 | 0 |
| M · MMO | 7.17 | 0 |
| A · Animation and detail | 7.13 | 0 |
| U · UI and HUD | 7.00 | 1 |
| P · Polish | 5.50 | 1 |
| **Overall** | **6.85** | **2** |

### G · Graphics

| Criterion | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| G1 Identity | 8 | Ren's straw brim and vermilion scarf lead straight from the wet title into the lantern crowd. A carp slipping between tenements makes the skyline unmistakable. | The identity thins on the high roofs. Take away Mok and that pale expanse could belong to many games. | `loading.png`, `stalls.png`, `vista.png`, `mok.png` |
| G2 Detail | 7 | Basket rims, steam, hanging laundry and the rust around Engine Row reward close looking. Even the canal has curled ironwork picked out against the glow. | Repeated shutters take over behind the shops. Broad blank walls survive right down to walking height. | `step.png`, `secondrise.png`, `engine.png`, `blackstreet.png`, `riverwalk.png` |
| G3 Light | 8 | The temple candles stretch out in the polished floor under Shek. The canal picks up blue from below while the cook stands in warm lamplight. | Under the stairs much of the stone merges into one value. The black roof edges at the tower lose their drop against the sky. | `shek.png`, `blackstreet.png`, `understairs.png`, `gap.png` |
| G4 Framing | 6 | The telescope uses the alley walls as a frame. Turning in the lift lets the rails open onto a second skyline below. | A short dodge put the hospital camera behind black geometry. The switch assembly cuts across the final exchange at sword range. | `vista.png`, `below.png`, `side.png`, `lin2.png`, `gap.png`, `twins.png` |
| G5 Districts | 7 | The tiled operating room, grated station and cloudy garden read even with names covered. Looking down distinguishes the canal from the open tracks immediately. | Station Road and Hum Street share a lot of rail, bulbs and shutter frontage. The same food stall vocabulary bridges even the highest and lowest walks. | `lin.png`, `yip.png`, `mok.png`, `stationpath.png`, `hum.png`, `engine.png`, `blackstreet.png` |
| G6 Effects | 7 | Rain reads against both neon and sky. I could pick out sparks on the blade and a whole stream of lights in the updraft. | The big red floor warnings cover the surface under the fighter. In the roof scrum I read the text before I could place the impact. | `wet.png`, `engine.png`, `zcuts.png`, `updraft.png`, `climb.png`, `slash.png` |

### W · World and content

| Criterion | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| W1 First five | 7 | A visible car goal left me free to buy tea and follow the procession. Before five minutes I'd found a home with something to turn over. | The thief escaped while I was orienting at the stall. The temple railing stopped my direct approach to the point I had picked on the map. | `gate2.png`, `tea.png`, `job.png`, `vista.png`, `photoBack.png` |
| W2 Depth | 8 | I could go from restoring street lights to fighting in a moving coach to printing a picture. Patient, cook and rooftop general give different reasons to stop at different heights. | Some of the intervening height is long bare wall. My walk behind Riverside bought distance without a comparable new activity. | `turnin.png`, `cargo.png`, `prints.png`, `lin.png`, `blackstreet.png`, `mok.png`, `under.png`, `riverwalk.png` |
| W3 Stories | 7 | A goddess asking for duck turns into a very human complaint about a missing clock. The two ways of working the final switch carry through to who waits at the door. | On the well step the story gave me a destination without a convincing way up. The coin and clock stories had promising starts but I didn't establish their final payoffs. | `goddess.png`, `duckhud.png`, `well3.png`, `odds3.png`, `chu2.png`, `solo.png`, `shared.png` |
| W4 Enemies | 7 | A shield on the clockworks and cleavers in a carriage ask for different spacing. Yip can keep me down while the brake guard makes the edge dangerous. | A lot of the early pressure comes from more copies of the baton man. I saw stronger named opponents much more clearly than rare street variants within each band. | `clockfight.png`, `cargo.png`, `pike2.png`, `brakeguard.png`, `batons.png`, `sweep.png` |
| W5 Bosses | 8 | Wu made me watch my heels on live stripes. Lin's patient and Zhen's switch gave the duels stakes I could see in the room. | Mok had an unusually empty stage. Several fights still start with much the same invitation to stand and parry. | `wu1.png`, `wu3.png`, `lin.png`, `mok.png`, `gap.png`, `zparry.png` |
| W6 Combat activities | 7 | I fought across two cars, cleared a train compartment and tried to take a clock back before the hour. The moving floor and limited escape space change the decisions. | The second car adds bodies before it adds much new behaviour. Patrol trouble near the market interrupted the quieter activity I came for. | `wave.png`, `sweep.png`, `othercar.png`, `rail.png`, `clock2.png`, `marketfight.png` |
| W7 Other activities | 8 | I banked into lantern wind for a second ascent and rocked a tray to print my own market shot. Waiting still for the bird paid off in a new call. | On the six hoop course I was in Four Towers before I had sorted out the first ring. The tray result is awfully small for the effort of making it. | `secondrise.png`, `tray.png`, `prints.png`, `takeout.png`, `call.png`, `hoop.png`, `raceview.png` |
| W8 Finds | 8 | A glint by the water led to one of thirteen local finds. Turning a resident's photograph over paid twelve coins and gave me a reason to enter another door. | The map counts secrets better than it hints at their height. Shuttered back passages look as promising as the one that opened. | `spark.png`, `cache.png`, `inside.png`, `photoBack.png`, `southmap.png`, `riverwalk.png` |
| W9 Flow | 7 | I counted 25 new sights, twelve interactions and three peaks. The light repair was a good small finish after the roof. | The new sights bunch up at street level. A long stretch of repeated guard attempts breaks that pace. | `parade.png`, `vista.png`, `climb.png`, `guard5.png`, `turnin.png` |
| W10 Paths | 5 | A hook took me from a crowded lane straight to tiles. I could cross a real gap between cars under the umbrella. | A small sidestep at the well sent the guide from 3 to 17 m. One missed brake platform left me 650 m from boarding and my onward walk stretched that to 1190. | `hook.png`, `othercar.png`, `well2.png`, `well3.png`, `pit.png`, `w9end.png` |
| W11 Happenings | 6 | A thief got away without waiting for me. Later I came on trouble in a market with people ducking for cover. | The first strong clue I got about the theft was its failure message. I had little sense of where to intercept the next one from another street. | `job.png`, `approach.png`, `market.png`, `marketfight.png` |
| W12 Signature | 8 | A ticket inspection leads up through a hatch into a fight over a canyon of apartments. Losing altitude on purpose and then riding lantern wind back up made the same city feel playful. | The spectacle is fragile when I miss the landing. The long recovery puts the next attempt at that roof out of sight. | `inspection.png`, `bucket.png`, `hatch.png`, `climb.png`, `dive.png`, `secondrise.png`, `pit.png` |

### M · MMO

| Criterion | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| M1 Life | 7 | Porters crossed my path, a parade passed and market people crouched when fighting broke out. Tin Cup even had a specific place to send me. | The Wire offered a small offline circle and selectable exchanges. I saw less evidence of independent adventurers sharing the difficult routes. | `parade.png`, `step.png`, `marketfight.png`, `line.png`, `cup.png`, `reply.png` |
| M2 Levels | 6 | The train pair moved my XP from 485 to 508. Engine Row clearly warned my level four character about levels 19–20. | I could finish the 4–6 lamp job at level one. The map key gave me less help judging giver difficulty than the district banner did. | `cargo.png`, `railreload.png`, `fuse.png`, `turnin.png`, `southmap.png`, `engine.png` |
| M3 Hub | 8 | In one short walk I could eat, hear the elder, meet Yee and find a viewpoint. The work offer further down spelled out the errand and its pay. | The busy square makes passersby hard to separate from people with work. At the counter I needed to back out to find the buying position. | `tea.png`, `board.png`, `yee.png`, `vista.png`, `work.png`, `fuse.png`, `counter.png` |
| M4 Systems | 7 | I accepted, tracked and handed in the fuse. I could sell scrap and get a direction from a contact while keeping my story tracked. | Wire questions follow fixed branches. Pinning the gate gave me another dot to reconcile with the existing objective. | `track.png`, `turnin.png`, `sold.png`, `cup.png`, `reply.png`, `pinned.png`, `mapdesk.png` |
| M5 Economy | 8 | I could test a weapon, hit both plates and spend 72 coins on the working bow. Scrap sold back for cash and cheap food gave immediate benefits. | The starting purse would need substantial saving for the bow. The coat suggestion was easy to misread when changing gear actually cost ten maximum health. | `lesson.png`, `joined.png`, `own.png`, `sale.png`, `sold.png`, `worn.png`, `fitted.png`, `bought.png` |
| M6 Loop | 7 | Roof kills paid even on a failed attempt. Cash, scrap and a visibly relit bridge gave me something to show for the first quarter hour. | I was still level one and further from the car. My meaningful weapon purchase came on an older supplied character, so the natural time to that upgrade is uncertain. | `slash.png`, `down.png`, `turnin.png`, `inventory.png`, `w9end.png`, `own.png` |
| M7 Fighting | 7 | A timed block against Zhen earned a clear perfect parry. Using guard, a skill and close cuts to get past the two cleavers felt rewarding. | Three warning arrows can pile up behind me. The narrow roof let me swing from outside the rail and I couldn't establish a two attacker limit on Normal. | `zparry.png`, `zcuts.png`, `cargo.png`, `rail.png`, `climb.png`, `braked2.png` |
| M8 Travel | 8 | I could jump, hook, glide, ride a train and climb 145 vertical metres in a cage. Diving under the kites to get a second lift was worth learning. | I overshot the race line easily. The cage gave me a fine view but deposited me farther along an unwanted route. | `hook.png`, `othercar.png`, `train.png`, `ascent.png`, `top.png`, `dive.png`, `secondrise.png`, `raceview.png` |
| M9 Camera | 8 | Drawing the Arc put the stock in front of me in first person. Right click stayed aimed after release and I could also look out from inside the lift. | The bow and hands take up a lot of the lower view. The practice prompts compete with the plates while learning the switch. | `draw.png`, `sight.png`, `charged.png`, `bolt.png`, `cageview.png` |
| M10 Audio coverage | 6 | I found separate low, street and high music with alert and full fight layers. Ambience, work sounds, speech and attack cues have dedicated support. | The score table groups places by three broad heights and lists generated stand-ins. Playback was muted so mix, impact and musical quality remain unknown. | `settings.png`, `bands.md`, `src/src/sound/score.ts`, `src/src/audio/ambience.ts`, `src/src/audio/sfx.ts` |
| M11 Return | 7 | I saw night roofs, daylight stalls and rain on the upper walk. I would come back for the bird, a better race and the rest of my roll. | Some changes of light followed mission starts. I couldn't separate scripted weather from a long independent cycle or establish how long trust lasts. | `roofduel.png`, `market.png`, `engine.png`, `call.png`, `race.png`, `rollfilm.png` |
| M12 Another zone | 7 | Yes. After seeing the ending I went back for the kite, a weapon lesson and several little stories. | I'd hesitate before another long mandatory crossing. The street offered a more inviting next step than my route back from the fall. | `cleared.png`, `windride.png`, `lesson.png`, `odds3.png`, `pit.png` |

### A · Animation and detail

| Criterion | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| A1 Ren | 8 | The woven brim, bound scarf edge and layered blue coat hold up in dialogue. A cup and the working gold bow change what I see in hand. | The coat change is clearer in the panel than on the back. Some hard seams are very obvious around the sleeves at bow distance. | `ho.png`, `bought.png`, `bolt.png`, `worn.png`, `fitted.png` |
| A2 Motion | 7 | Ren banks under the canopy and tucks into a roof approach. Landing among pedestrians gives a convincing change back to walking scale. | The body can settle partly through furniture. At the carriage lip the feet lose any convincing support. | `well.png`, `hook.png`, `afterdrop.png`, `counter.png`, `ledge.png` |
| A3 Attacks | 7 | The crossbow draws back before the shot. A parry interrupts the rhythm of cuts and Yip's knockdown sells the reach of his pole. | In the crowd the XP line sometimes told me more than the finishing motion. Edge strikes carry on even when the footing disappears. | `charged.png`, `joined.png`, `zparry.png`, `pike2.png`, `slash.png`, `braked2.png` |
| A4 Enemy design | 6 | I could spot Yip's long point and the shield on the gear from a distance. The inspector has convincing armour details up close. | Several named human foes need the overhead name to stand out. Mok's narrow grey figure reads much like another bystander at rest. | `yip.png`, `clockfight.png`, `inspection.png`, `mok.png`, `wu1.png` |
| A5 Enemy motion | 7 | Shek changes his attack height and Zhen brings the point round into a dangerous short cut. I could learn when to catch it on guard. | The parry text often carries the warning for small motions. Stacked guards make the rear windups especially hard to see. | `shekstrike.png`, `shekthrow.png`, `zparry.png`, `twins.png`, `combo.png` |
| A6 People | 7 | The Rail King's beard and the sergeant's headgear make strong portraits. I could pick out the cook by dress and posture alone. | Repeated builds and hairstyles show up fast near the well. The smith's face all but vanishes when I raise the weapon beside him. | `rail.png`, `inspection.png`, `blackstreet.png`, `well3.png`, `fitted.png` |
| A7 Routines | 7 | The cook bends to his work and the porter threads the market. People take cover while a fight is on. | Conversation often holds on one pose for a whole line. The coin exchange has little of the market's bustle. | `blackstreet.png`, `step.png`, `marketfight.png`, `shektalk.png`, `odds2.png` |
| A8 Creatures and rides | 8 | Nineteen closes the gap to the offered arm, perches and leaves me with a call. Watching streets pass the cage and cargo coach sells their scale. | The little ring is easier to understand from its message than at arm's length. Contact with the moving car is less convincing along the outside edge. | `still.png`, `perch.png`, `fly.png`, `call.png`, `below.png`, `cargo.png`, `ledge.png` |

### U · UI and HUD

| Criterion | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| U1 Title | 8 | Gold lettering and a red seal sit above the same wet street I walked into. The start button dominates without hiding Ren. | The fresh title already said Continue after a preplay reload. That suggests a history I hadn't made yet. | `loading.png`, `ready.png` |
| U2 Loading | 8 | Dragon Gate taught me which end had the temple while the bar filled. The destination views change with the place and show its level range. | The reload card named Hum Street before returning me to Riverside. A black travel transition loses the care of the district cards. | `opening.png`, `wu.png`, `lastroof.png`, `reload.png`, `landscape.png`, `cutafter.png` |
| U3 Restraint | 6 | Health leaves the ordinary street view. One tracker, a round map and compact corner buttons leave room to look ahead. | A story banner can land under dialogue right over the people. The film toast also writes over the quest area. | `gate2.png`, `duckhud.png`, `roofshot.png` |
| U4 Phone | ? | The five main action circles fit both shapes. Landscape kept a large primary and a clear left stick. | The boss tutorial occupies the middle and even shows a keyboard key with my input. Emulation cannot establish thumb feel on glass. | `gate2.png`, `landscape.png`, `roofduel.png` |
| U5 Desktop | 7 | A keyed bottom strip, target bar and small region map give me what I need for a duel. Exploration returns room to the street. | The entry banner can cover a big piece of the left view. The row of small similar icons takes a second look midfight. | `yip.png`, `twins.png`, `blackstreet.png`, `engine.png` |
| U6 Minimap | 6 | The gold rim and north tick stay readable against bright walls. The direction arrow helped with the last few metres to the job. | At the well several dots occupy almost one spot. The circle did little to explain whether my destination was a street or a roof. | `track.png`, `well2.png`, `well3.png` |
| U7 Maps | 7 | The four planes explain where the street layer sits. Using the local key I planned south past the noodle counter and viewpoint to Yee and later checked a friend's gate pin. | Names collide around the square and the upper plane. I couldn't trace the last vertical connection to the net with confidence. | `map1.png`, `citymap.png`, `southmap.png`, `vista.png`, `yee.png`, `pinned.png`, `atlas.png` |
| U8 Gear | 8 | I could compare a named coat, see its health and wear it from the grid. Desktop puts level, health and experience right by the portrait. | Portrait gave me the same compact view for character and inventory. It left less room for the statistics I wanted before changing coats. | `character.png`, `inventory.png`, `gear.png`, `worn.png`, `fitted.png` |
| U9 Quests | 6 | The log divides running work from leads and puts Follow under the selected step. The fuse even told me which bridge to cross. | The well direction flipped at close range. A four digit walking distance plus a suggestion to open the map gave me little help choosing stairs. | `journal.png`, `follow.png`, `track.png`, `well2.png`, `well3.png`, `w9end.png` |
| U10 Chat and shop | 7 | Tin Cup's response includes a button for the actual destination. Buy, improve, sell and buyback are easy to find in one shop. | The full conversation panel takes me away from the street. The narrow type in the smith list is much smaller than the item art merits. | `cup.png`, `reply.png`, `shop.png`, `sale.png`, `sold.png` |
| U11 Teaching | 7 | The smith let me practise before spending anything. The roof prompt explains exactly what to watch in Zhen's attack. | That instruction stayed prominent during live exchanges. The same map advice followed me across several districts without teaching the missing connection. | `lesson.png`, `sight.png`, `roofduel.png`, `duel4.png`, `w9end.png`, `engine.png` |

### P · Polish

| Criterion | /10 | Strength | Weakness | Evidence |
|---|---:|---|---|---|
| P1 Finish | 6 | The temple, fuse bridge and foundry have purpose made surfaces and fixtures. Even the target range sits over a believable street. | The garden duel floor reads as a plain slab. Large flat sides on the tower hardware look rough at fighting distance. | `shek.png`, `turnin.png`, `furnace.png`, `sight.png`, `mok.png`, `gap.png` |
| P2 Consistency | 6 | The same red, gold and dark wood vocabulary runs from doors to menus. The return to the red door ties the last sequence back to street life. | A partly transparent smith stands over the weapon view. Repeated identical rear shutters feel much less considered than the shop fronts. | `hat.png`, `journal.png`, `fitted.png`, `riverwalk.png` |
| P3 All angles | 5 | Looking down from the cage reveals real lower routes. The reverse view over the canal has rail detail and a lit opposite bank. | The apartment loses half the image to black when backed into the furniture. A turn in a side lane gives the whole frame to a wall. | `below.png`, `side.png`, `blackstreet.png`, `wall.png`, `backlane.png` |
| P4 Physics | 4 | The deliberate roof drop ended on solid ground with full health. I stayed aboard the train through a fight. | At the counter Ren intersects the stall. Outside the cable car I could still strike the brake guard with my feet hanging in space. | `drop.png`, `afterdrop.png`, `cargo.png`, `counter.png`, `ledge.png`, `braked2.png` |
| P5 Stability | 6 | The city resumed at the same shutters and both finale sequences reached completion. I hit no persistent lock during the sampled starts. | Reloading after the Rail King spoke gave me both cleavers again with the earned XP still there. The lag between combat and story checkpoints can cost a whole encounter. | `w9end.png`, `landscape.png`, `rail.png`, `railreload.png`, `cleared.png`, `skip40.png`, `late.md` |
| P6 Performance | ? | The shared headless session sustained play through both phone layouts. I could time a parry and complete the wind recovery. | I saw slow updates and loading waits under shared load. I have no isolated frame trace or phone hardware measurement. | `opening.png`, `landscape.png`, `zparry.png`, `secondrise.png` |
| P7 Completion | 6 | Death returned me to a playable roof. I got the floor count, lighted windows, title and onward work and saw both chosen outcomes register. | I needed staged starts for later missions and the decision after the duel. Neither a continuous level one clear nor a complete boss kill is established by this run. | `down.png`, `guard5.png`, `count2.png`, `finalwindow.png`, `endtitle.png`, `cleared.png`, `shared.png`, `skip40.png` |

## W9 · fresh game timing

Approximate elapsed simulation seconds from last visit played time, then `city.1 parts.time.t` checked against hero played time. Save samples roughly 5–20 s apart bracketed 900 at 890 and 910. Excludes paused tool time. I counted distinct sights once, meaningful actions as episodes, and no loot lines, chat lines or repeated banners. Peaks may include sights and interactions.

| Seconds | New things noticed | Actions | Peak | Capture |
|---|---|---|---|---|
|0–109|4 · wet gate, dragon, porter, noodle stall|0|procession|gate2.png, parade.png, step.png|
|110–199|4 · tea cart, job site, seated elder, temple stair|2 · tea, tart|—|bought.png, tart.png, job.png, board.png|
|200–259|3 · lantern carp, bell doorway, resident's picture|2 · telescope, flip photo|—|vista.png, inside.png, photoBack.png|
|260–349|3 · thief in street, shrine gathering, Yee|1 · start duck story|—|approach.png, festival.png, yee.png|
|350–449|2 · well route, tiled lookout|2 · hook, expose frame|—|well2.png, hook.png, roofshot.png|
|450–514|3 · glint, inspection party, hatch|3 · find, board, climb|inspection to roof|cache.png, inspection.png, hatch.png|
|515–626|1 · baton squad|1 · fight and retries|—|climb.png, down.png, easy.png|
|627–746|2 · reinforcements, brake guard|0 additional · continuing encounter|cross between cars|sweep.png, othercar.png, ledge.png|
|747–849|2 · lower catwalk, unlit string|1 · take and deliver fuse|—|hum.png, fuse.png, turnin.png|
|850–900|1 · Riverside rear walk|0|—|stairs.png, w9end.png|

25 notices (36 s each), 12 interactions (75 s each), three peaks (five minutes each) on average. The last two peaks came close together. The retry stretch between them explains why it felt less even than those rates suggest.

## Five strengths in order of value to play

1. Height changes what I can do. The car transfer and second kite ascent make opposite uses of a fall.
2. Curiosity pays in different currencies, from the coins behind a photograph to a bird that will come when called.
3. Boss surroundings matter. Wu's floor, Lin's patient and Zhen's switch stay in memory after the health bars disappear.
4. A working street economy connects small comforts to serious kit. The Arc earns its price by letting me prove it first.
5. The finale remembers a physical choice all the way to who stands at the door.

## Ten gaps by likely gain to world and MMO play

1. Give the missed brake landing a nearby way back. Losing the entire approach discourages the most exciting jump.
2. Mark the actual stair, lift or hook for the next change of height. Stabilise the well step across small sidesteps.
3. Keep Ren's feet and attack reach on the same side of the carriage rail. A hanging attacker undermines the guard fight.
4. Keep the enemy and door mat visible near switch cabinets, furniture and hospital walls. These are places I needed precise movement.
5. Save defeated train enemies and story progress together with the XP. A reload should preserve the conversation I earned.
6. Separate the rear warnings and make the active attacker obvious during the second wave. Keep Zhen's roof health legible.
7. Signal street trouble earlier and show an intercept route before the thief can leave.
8. Put a useful clue, shortcut or encounter on the rear shutter walks. Reward looking below as reliably as looking up.
9. Give Mok's rooftop more to fight around and a more distinctive stance. The high city deserves as strong a duel space as the station.
10. Keep instruction, film result and new story notices out of the sightline to the next person or landing.

## Fix first

No P score is 0–2. Reproduce the outboard brake strike (`ledge.png`), body through counter (`counter.png`), camera occlusion (`wall.png`, `lin2.png`, `mat.png`), and lost train clear (`rail.png` → `railreload.png`). Check the apparently empty roof boss bar on a normal arrival as well as the direct start (`roofduel.png`). Check whether the fall should actually undo boarding (`pit.png`). The latter two need confirmation before calling them progression bugs.

## Verdict

Yes, this is a fun solo MMO city at the indie bar. I wanted to get back into the air after the ending, and the small business of making a print or earning a bird's confidence held up beside the duels. The biggest obstacle is the cost of a wrong step in a world built to invite them. A nearby recovery route, better directions between floors and reliable footing during a fight would do more for my next hour here than another district.

```json
{"zone":"Nine Dragon","side":"cleanroom","sha":"aca740f3175def892e7d864959ee3c3386b13d7c","author":"codex","scores":{"G1":8,"G2":7,"G3":8,"G4":6,"G5":7,"G6":7,"W1":7,"W2":8,"W3":7,"W4":7,"W5":8,"W6":7,"W7":8,"W8":8,"W9":7,"W10":5,"W11":6,"W12":8,"M1":7,"M2":6,"M3":8,"M4":7,"M5":8,"M6":7,"M7":7,"M8":8,"M9":8,"M10":6,"M11":7,"M12":7,"A1":8,"A2":7,"A3":7,"A4":6,"A5":7,"A6":7,"A7":7,"A8":8,"U1":8,"U2":8,"U3":6,"U4":null,"U5":7,"U6":6,"U7":7,"U8":8,"U9":6,"U10":7,"U11":7,"P1":6,"P2":6,"P3":5,"P4":4,"P5":6,"P6":null,"P7":6}}
```
