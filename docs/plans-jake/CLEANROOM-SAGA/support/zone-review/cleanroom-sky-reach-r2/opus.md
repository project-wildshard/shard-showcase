# Sky Reach R2 (clean room), blind review: opus

| Field    | Value                                                    |
|----------|----------------------------------------------------------|
| Zone     | Sky Reach, V2 full remake (Kitewick flies)               |
| Side     | cleanroom                                                |
| Repo     | ~/projects/game-demos/sky-reach-clean-room               |
| SHA      | e932bcdd7b436c6e29734798d21321c2eae600ac                 |
| Game SHA | d5d15e8 (later commits are NEXT.md and media only)       |
| Author   | opus (Opus 5.5, high effort)                             |
| Date     | 2026-12-17                                               |
| Port     | 5452, session zr-sky-reach-r2-cleanroom-opus             |

**Launch.** The room was not touched. I exported the SHA with
`git archive e932bcd | tar -x` into
`tmp/zone-review/sky-reach-r2-cleanroom-opus/src`, symlinked the room's
`node_modules`, ran `npx vite build` (worked: one 7.28 MB / 2.73 MB
gzip main chunk, a size warning) and served it with
`npx vite preview --port 5452 --strictPort` (worked). No typecheck,
no tests. The bare URL with a fresh Chrome profile gives the title
with "Begin your journey"; nothing else was passed. Later bands were
reached with the room's own save fixtures
(`tools/playtest/saves/gale_heights.json`, `mq10_start.json`), written
into localStorage the way `tools/playtest/play.sh` does, and with the
room's route bot (`tools/playtest/bot.js`, `BOT()`) carrying me
between hand-played parts. Server, browser, build, profiles and the
exported tree are gone; the captures stay in
`tmp/zone-review/sky-reach-r2-cleanroom-opus/cap/` (shortened to
`cap/` below). Room media is `media/` = the room's `docs/media/`.

**What I played.** Phone portrait 402x874 throughout, with real
keyboard and mouse input (camera turned with the `__dbg.cam` call in
place of a swipe):

1. Fresh profile, by hand, about 15 minutes of game clock: Westgate,
   Oda, the first Cragram, the board, a fall to the Underglow, Kitewick,
   Maren, Tam and the board shop, Goatfell, Old Butterhorn (elite, I
   died), the Kite Run, Starfall, Pim's lookout, the raider landing,
   Ilse, Corwin's crossbow, the dock targets. L1 to L4.
2. Abrupt browser kill (unplanned) and Continue: save intact.
3. Bot carried me from the dock to the Rootvault; I fought the Root
   Gallery by hand (Rootlings, Bloomling, Keel Sentinel, L5; died once,
   then cleared it, L4 to L5). Orderly close and reopen: save intact.
4. Fixture L10 (Gale Heights): bot rode the wind rivers; I fought the
   Galecaller elite by hand and won.
5. Fixture L12 (Storm Crown): bot rode the Gale Road; I fought Captain
   Vane Harrow by hand in phase 1 and 3, the bot shot Zephra's three
   collars and landed the last blows. The epilogue I played by hand:
   Brisa, Oda's dialogue, Oda's kite, the last ride past the Orchard
   (the bot landed it after I wedged under a bridge). "Quest complete
   · The Storm Crown".
6. Landscape 874x402 and desktop 1440x900: HUD, map, bag, first person
   and right-click aim.

Not played: the Keelwarden and Bosun Grask fights, steering Kitewick
on its line (the bot took the "ask Maren" branch), the Gale Ring, most
side stories, a 360 orbit of every area.

## Scores

| Cat | Name                      | Score | ? |
|-----|---------------------------|------:|--:|
| G   | Graphics                  |  7.17 | 0 |
| W   | Zone, content, world      |  7.08 | 0 |
| M   | Fun MMO                   |  6.67 | 0 |
| A   | Animated and detailed     |  6.63 | 0 |
| U   | UI and HUD                |  6.90 | 1 |
| P   | Polished, no slop         |  5.83 | 1 |
|     | **Overall**               |  6.71 | 2 |

| Id  | Criterion                         | Score |
|-----|-----------------------------------|------:|
| G1  | Look and feel                     |     8 |
| G2  | Detail of the zone                |     7 |
| G3  | Light and image                   |     7 |
| G4  | Composition                       |     6 |
| G5  | Biomes distinct                   |     8 |
| G6  | Effects                           |     7 |
| W1  | First five minutes                |     7 |
| W2  | Zone depth                        |     8 |
| W3  | Zone quests                       |     7 |
| W4  | Zone enemies                      |     8 |
| W5  | Special bosses                    |     7 |
| W6  | Combat activities                 |     7 |
| W7  | Non-combat activities             |     8 |
| W8  | Exploring pays                    |     6 |
| W9  | Density and flow                  |     7 |
| W10 | Built well                        |     5 |
| W11 | Happenings                        |     7 |
| W12 | Pillars, signature moment         |     8 |
| M1  | Feels alive                       |     6 |
| M2  | Levels and con colours            |     8 |
| M3  | A hub                             |     8 |
| M4  | Quests, chat, shops as systems    |     7 |
| M5  | Loot and economy                  |     6 |
| M6  | Core loop                         |     7 |
| M7  | Combat is fun                     |     6 |
| M8  | Movement and mounts               |     7 |
| M9  | Camera controls                   |     7 |
| M10 | Audio (coverage only)             |     7 |
| M11 | World systems and return          |     4 |
| M12 | Verdict                           |     7 |
| A1  | Main character model              |     7 |
| A2  | Main character motion             |     7 |
| A3  | Combat animations                 |     6 |
| A4  | Enemy models                      |     7 |
| A5  | Enemy animations                  |     6 |
| A6  | NPC models                        |     7 |
| A7  | NPC animations                    |     6 |
| A8  | Mounts and creatures              |     7 |
| U1  | Title screen                      |     8 |
| U2  | Loading screen                    |     6 |
| U3  | HUD minimal                       |     6 |
| U4  | HUD on the phone                  |     ? |
| U5  | HUD on desktop                    |     6 |
| U6  | Minimap                           |     7 |
| U7  | Zone map                          |     8 |
| U8  | Character and inventory           |     7 |
| U9  | Quest HUD and log                 |     8 |
| U10 | Chat and shop UI                  |     7 |
| U11 | Hints once, no dev chrome         |     6 |
| P1  | No placeholder                    |     7 |
| P2  | No slop                           |     6 |
| P3  | Every seen m2 polished            |     5 |
| P4  | Physics works                     |     4 |
| P5  | Stability                         |     6 |
| P6  | Frame rate at phone size          |     ? |
| P7  | Sanity check of done              |     7 |

## G: Graphics (7.17, 0 ?)

**G1 Look and feel: 8.** Strength: the first frame is a wow: a live
3D title with a red-and-gold kite you drag over Westgate, islands
hanging under islands, gold-to-plum sky and a serif "Sky Reach". The
painted, warm style holds across Kitewick, the Heights and the Crown.
Weakness: some assets fall out of the style: card-flat foliage on the
cherry trees, hexagon flower clumps at Fisher's Cove, and NPC faces
that read plastic up close. Evidence: cap/p-001-load.png,
cap/p-000-arrival.png, cap/h-002.png, cap/c-005.png.

**G2 Detail of the zone: 7.** Strength: Kitewick's market, the
Rootvault (stained-glass vane door, lanterns, crystals, a compass floor)
and the Gale Heights vane monument are densely dressed and on style.
Weakness: big surfaces go flat between the set dressing: the Rootvault
shaft walls are plain striped bands, the under-town ledge is raw rock,
and the foliage is thin cards. Evidence: cap/b-rv-5.png,
cap/b-rv-7.png, cap/h-003.png, cap/p-050.png.

**G3 Light and image: 7.** Strength: golden-hour light, warm lantern
glow, soft fog and lake reflections sit things in the world; the
Rootvault interior is lit like a place, not a box. Weakness: the light
is fixed (one time of day), and dithered fade-outs on occluders often
break the image. Evidence: cap/p-060.png, cap/b-rv-5.png,
cap/c-013.png, cap/p-041.png.

**G4 Composition: 6.** Strength: the set vistas are framed well:
Old Mossback overhead, the Heights cliff with its wind ribbons, the
Crown's chained towers. Weakness: the camera goes inside geometry
often (under Kitewick, inside a tent, under the Orchard bridge with
half the screen black, inside Harrow in first person), and the
starting kite and lamp posts block the view. Evidence: cap/h-002.png,
cap/p-051.png, cap/b-rv-4.png, cap/c-023.png, cap/c-004-ph3.png.

**G5 Biomes distinct: 8.** Strength: each place reads at a glance:
green Westgate, the busy timber town, the blue mushroom Underglow, the
warm Rootvault interior, the autumn-orange Heights and the stone and
red-sail Crown. Weakness: the islands between them share one rock
kit and one palette, so the open-sky stretches blur together.
Evidence: cap/p-018.png, cap/b-rv-11.png, cap/h-005.png,
cap/c-001-harrow.png.

**G6 Effects: 7.** Strength: wind ribbons, gust vents, the red charge
lane, ground rings, fan trails, stagger and hit bloom all match the
painted style. Weakness: there is no weather, the hit bloom can
white out the screen in a boss fight, and loot is a fast magnet with
no beat. Evidence: cap/p-011.png, cap/p-045-butterhorn.png,
cap/c-001-harrow.png, media/README.md (not shot: weather).

## W: Good zone, good content, good world (7.08, 0 ?)

**W1 First five minutes: 7.** Strength: the hook is clear ("The wind
has been stolen"), Oda explains the field signs, a ram fight comes at
1:40, the board at 1:50 and Kitewick at 4:00, with a waypoint all the
way. Weakness: I fell off the edge twice in the first three minutes
(the cloud sea returns you and takes a mark), and Oda's sign lecture
is a wall of text. Evidence: cap/p-008.png, cap/p-011.png,
cap/p-015.png, cap/p-020.png, cap/p-028.png.

**W2 Zone depth: 8.** Strength: ten chapters and 45 objectives run L1
to L12 over Westgate, Kitewick, the Orchard, the Underglow, Anchorhold
and the Rootvault, Goatfell, the Windfall, three Heights shrines and the
Storm Crown, with ten side stories. Weakness: I played about a third
by hand; the bands I skipped with fixtures I can't vouch for as free
of filler. Evidence: play log 1 to 5, cap/p-023-mapall.png,
cap/p-082-quests.png.

**W3 Zone quests: 7.** Strength: the main quest has reasons and
steps (stolen wind, Tam's heart for Kitewick, pirate orders, the
Keel Chime, the shrines, Zephra in chains) and side quests come from
people (Pim's lookout, Ilse's sailcloth, the vistas). Weakness: the
payoff at the end is soft: "Quest complete" toasts and a trophy line,
no ending card. Evidence: cap/p-066-pim.png, cap/p-071-ilse.png,
cap/b-rv-10.png, cap/c-030-end.png.

**W4 Zone enemies: 8.** Strength: each band has several types
(Cragrams, Zephyrlings, Kite Raiders; Rootlings, Bloomlings, Keel
Sentinels; Driftrays, Gull crews), with rares (Goldhorn, Crimson Kite,
Deadeye) and elites as soft gates (Old Butterhorn killed me at L3).
Weakness: the raiders are clones with one face, and some types are
only recolours. Evidence: cap/p-044-goldhorn.png,
cap/p-045-butterhorn.png, cap/p-068-raider.png, cap/b-rv-11.png.

**W5 Special bosses: 7.** Strength: Harrow is a real set piece: a
named health bar, phase 1 in melee, phase 2 where you free Zephra by
shooting three collars, phase 3 with a shrinking arena; Galecaller and
Butterhorn are distinct named elites. Weakness: by hand Harrow's 8712
HP felt spongy, the first-person camera ended up inside him, and the
collar phase was the bot's not mine. Evidence: cap/c-001-harrow.png,
cap/c-002.png, cap/c-004-ph3.png, cap/h-005.png,
media/combat/bosun-grask-d.jpg.

**W6 Combat activities: 7.** Strength: the dock range (three moving
targets), the raider landing, the Rootvault gallery clear, Starfall
and the Merchant Balloon each ask something different. Weakness: I
played only the range, the landing and the gallery; the encounter
list (bell, boarders, hauling ring, sidestep, signal flight) I saw in
code and media only. Evidence: cap/p-078-shot.png, cap/p-067.png,
cap/b-rv-11.png, media/clips/the-gale-ring-p.jpg.

**W7 Non-combat activities: 8.** Strength: the Kite Run line, wind
rivers, gust vents, updrafts, the dive and catch, vistas, Pim's
lookout, shrine lighting and flying Oda home are all things to do
without a fight, and they are the zone's best. Weakness: no puzzle
beyond "redirect the shutter", and the race line has no time to
beat that I saw. Evidence: cap/p-057-kiterun.png,
cap/p-052-dive.png, cap/p-053-catch.png, cap/c-021.png.

**W8 Exploring pays: 6.** Strength: places pay "Discovered" xp
(even falling into the Underglow paid +50), there are slivers and a
vistas quest, and the map's fog lifts. Weakness: I found no hinted
secret, cache or rare find off the waypoint in my play; exploring
mostly pays in views. Evidence: cap/p-018.png,
cap/p-023-mapall.png, play log 1.

**W9 Density and flow: 7.** Strength: about 21 notices in 15 minutes
(one per ~43 s), an interaction every one to two minutes, and set
pieces at 4:00, 6:50, 9:50 and 10:20 to 11:40; the ebb and flow is
real. Weakness: 7:10 to 9:50 sagged (death, then a snag under the
town), and the notices crowd 10:00 to 13:00. Evidence: W9 table
below.

**W10 Built well: 5.** Strength: roads, bridges and stairs read, and
the waypoint names each leg ("Go around the shaft to the signed
arch"). Weakness: it is easy to walk off edges; I got stranded on a
ledge under Kitewick, wedged my board under the Orchard bridge, and
even the room's own bot fell to Fisher's Cove twice on the epilogue
route. Evidence: cap/p-050.png, cap/p-051.png, cap/c-022.png,
cap/c-023.png, play log 5.

**W11 Happenings: 7.** Strength: Starfall (1:18 timer), the Merchant
Balloon (timer) and the raiders landing are seen from afar and come
and go on their own. Weakness: I saw the timers but did not see a
fail branch play out. Evidence: cap/p-063-pim.png, cap/c-007.png,
cap/p-067.png.

**W12 Pillars and signature: 8.** Strength: the pillars are clear and
its own: a kite town that flies, riding the wind, Old Mossback with an
island on its back, Pim's lookout as the signature shot, Oda's last
ride. Weakness: the big moment of steering Kitewick on its line I did
not get to (the bot asked Maren), and the media says it isn't shot
either. Evidence: cap/p-066-pim.png, cap/p-064.png,
media/clips/kitewick-casts-off.jpg, cap/c-021.png.

### W9 timings

Game clock from "Begin your journey", by hand, inflated a little by
my control latency.

| Time  | Notice or set piece                                   |
|-------|-------------------------------------------------------|
| 0:00  | Westgate Rest; Oda's kite                             |
| 0:40  | Oda, the field signs                                  |
| 1:40  | First Cragram, red lane telegraph                     |
| 1:50  | Board unlocked                                        |
| 2:10  | Fell: islands under islands, a balloon                |
| 2:30  | Fisher's Cove                                         |
| 2:50  | The Underglow discovered                              |
| 3:30  | Map opened (illustrated, layered)                     |
| 3:50  | Orchard Steps, rope bridge                            |
| 4:00  | Wind river ride; Kitewick discovered (set piece)      |
| 4:20  | Maren, the bell; L2                                   |
| 4:45  | Tam; patch choice; board shop                         |
| 5:30  | Gust vent to Goatfell; Old Mossback overhead          |
| 6:20  | Goldhorn Cragram (rare)                               |
| 6:50  | Old Butterhorn elite (set piece; died at 7:10)        |
| 8:00  | Snag under the town, dive and catch                   |
| 9:50  | Kite Run, The Windfall (set piece)                    |
| 10:20 | Starfall happening, 1:18 timer                        |
| 10:40 | Lookout: Mossback, the Cinder Gull, Pim               |
| 11:40 | Kite raiders land, Crimson Kite (set piece)           |
| 12:30 | Ilse, the merchant balloon                            |
| 13:00 | Corwin, the Bellows Crossbow                          |
| 14:30 | Dock targets 3/3                                      |

## M: Good and fun MMO (6.67, 0 ?)

**M1 Feels alive: 6.** Strength: named people in Kitewick, Reach
calls that ping you with news, Old Mossback drifting overhead, and
happenings that start without you. Weakness: no other adventurers, I
saw no NPC routines beyond Oda and Brisa's staged walks, and the
calls list was empty after a restart. Evidence: cap/p-031.png,
cap/p-083-reach.png, cap/p-040.png.

**M2 Levels and con colours: 8.** Strength: L1 to L4 in my first 12
minutes from kills, quests and finds, clear bands (L2 to 4 meadow, L5
Rootvault, L7 to 10 Heights, L12 Crown), level hexes on nameplates,
crowns and diamonds, and gold or grey "!" givers. Weakness: con
colours are taught in a lecture rather than shown, and fixtures, not
play, took me from L5 to L10. Evidence: cap/p-008.png,
cap/b-rv-11.png, cap/h-001.png.

**M3 A hub: 8.** Strength: Kitewick is a real hub: Maren, Tam, Ilse,
Corwin, Barrow's Boards, a call board, and it is the town that flies.
Weakness: few vendors beyond the board shop met in play, and no
contract board I could use. Evidence: cap/p-031.png,
cap/p-034-shop.png, cap/p-071-ilse.png, cap/p-073-corwin.png.

**M4 Quests, chat and shops as systems: 7.** Strength: accept,
track, turn in, buy, sell and buy back all worked; the journal splits
main, side, offered and completed. Weakness: a dialogue line reads
"Choose Take the line at the Kite Run pennant", Reach calls vanished
after a restart, and the epilogue's default choice loops Oda's sign
lecture. Evidence: cap/p-034-shop.png, cap/p-036-sell.png,
cap/p-082-quests.png, cap/p-083-reach.png, cap/c-012.png.

**M5 Loot and economy: 6.** Strength: marks are earned and spent
(fittings, 24 marks), death costs marks as a sink, and gear comes from
people (Bellows Crossbow). Weakness: drops are a quick magnet I barely
saw, the bag held little I cared about, and I bought one upgrade in
15 minutes. Evidence: cap/p-035-shopitem.png, cap/p-047-death.png,
cap/p-080-bag.png.

**M6 Core loop: 7.** Strength: fight, xp and marks, level, harder
band works, and my 15 minutes ended on a payoff (L4, a crossbow, the
Kite Run, the pirate orders). Weakness: by L10 my stats felt the same
in hand (melee hits stayed around 30 to 50), so "stronger" shows
more in numbers than in feel. Evidence: cap/p-060.png,
cap/p-074-fp.png, cap/h-004-galecaller.png.

**M7 Combat is fun: 6.** Strength: telegraphs (red lanes, windups),
an off-screen chevron, and the two-attacker rule holds: in the Root
Gallery I logged 53 samples with 12 at two attackers and none above.
Weakness: at my input rate fights were mashing one button; Harrow
fell slowly and hit hard, and three raiders landing at once crowd the
screen even if only two swing. Evidence: cap/p-011.png,
cap/p-041.png, cap/b-rv-11.png, cap/c-002.png.

**M8 Movement and mounts: 7.** Strength: the board at 15 to 16 m/s,
wind rivers, updrafts, the dive at 42 m/s with a "Catch" prompt and
the gust vents make moving the fun. Weakness: falling off edges is too
easy on foot, the cloud catch costs marks, and the board wedges under
low geometry. Evidence: cap/p-014.png, cap/p-052-dive.png,
cap/p-053-catch.png, cap/c-023.png.

**M9 Camera controls: 7.** Strength: third person by default, the
crossbow drawn (X) goes to first person with hands and the weapon,
and desktop right-click aim is a toggle (on, then off on the second
click). Weakness: after any Continue the first-person view lost its
hands and crossbow (crosshair only), and in melee range first person
puts the camera inside the boss. Evidence: cap/p-074-fp.png,
cap/p-075-fpaim.png, cap/p-077-aim.png, cap/d-003-ads.png,
cap/c-004-ph3.png.

**M10 Audio: 7 (coverage only; sound `?`).** Strength: procedural
WebAudio with 12 music moods (title, village, explore, underglow,
heights, crown, flight, combat, dungeon, boss, victory), 8 stings,
131 named SFX (footsteps per surface, fan combo, crossbow pump,
board, dive, catch) and wind, board and dive beds. Weakness: it is all
synthesised; I couldn't hear it, the media clips are silent, and the
Lantern Tide arrangements are the only recorded music. Evidence:
src/core/audio/types.ts, src/core/audio/beds.ts, music/ in the room.

**M11 World systems and return: 4.** Strength: reasons to come back
exist: side stories, trophies for Wick, repeat rides with Oda,
happenings and the Lantern Tide. Weakness: no day and night and no
weather (fixed golden hour; the media notes the same), so the world
doesn't change while you're away. Evidence: media/README.md (not
shot: day, night, weather), cap/h-006.png, play log 5.

**M12 Verdict: 7.** Strength: yes, I'd play another zone like this:
the flying, the town and the people carry it. Weakness: the snags,
camera clipping and a soft ending take the shine off, and the boss is
long by hand. Evidence: whole play log.

## A: Well animated, well detailed (6.63, 0 ?)

**A1 Main character model: 7.** Strength: goggles, braid, red scarf,
blue coat, satchel and boots, with the fan, glaive and crossbow shown
on the body and a patch colour choice. Weakness: the face is simple
and the model clips through Oda when standing close. Evidence:
cap/b-rv-7.png, cap/c-014.png, cap/p-081-char.png.

**A2 Main character motion: 7.** Strength: runs, board stance, a
flowing scarf and a dive pose read well. Weakness: stops and turns
are abrupt, and I saw no climb; on ledges the hero slides rather than
catches. Evidence: cap/h-002.png, cap/c-021.png, cap/p-052-dive.png.

**A3 Combat animations: 6.** Strength: fan swings with trails, the
gust, stagger states and hit numbers. Weakness: hits lack weight at
range: no hit-stop I could see, shots and hits are small, and the
bloom flash hides the hero. Evidence: cap/c-001-harrow.png,
cap/h-005.png, cap/p-078-shot.png.

**A4 Enemy models: 7.** Strength: Galecaller is a lovely crested
bird, Rootlings and Bloomlings are cute and distinct, the Keel
Sentinel reads as a golem, and Harrow has a giant fan. Weakness: the
raiders are one face cloned, and Galecaller's head up close is
blurred and dithered. Evidence: cap/h-005.png,
cap/h-004-galecaller.png, cap/b-rv-11.png, cap/p-068-raider.png.

**A5 Enemy animations: 6.** Strength: windup, attack, recover and
stagger states read, Butterhorn telegraphs a charge lane, Galecaller
flies. Weakness: deaths are quick fades, and the small mobs mostly
bob and slide. Evidence: cap/p-045-butterhorn.png, cap/h-005.png,
cap/c-002.png.

**A6 NPC models: 7.** Strength: Oda up close is detailed (silver hair,
medals, epaulettes), and each named NPC has a costume. Weakness:
Corwin's face is plastic and the camera clips into him. Evidence:
cap/c-012.png, cap/p-073-corwin.png, cap/p-071-ilse.png.

**A7 NPC animations: 6.** Strength: Oda walks to her kite post, Brisa
is staged (skid, kick, lead), and talkers face you. Weakness: most
townsfolk idle in place; no routines I saw. Evidence: cap/c-005.png,
cap/c-014.png.

**A8 Mounts and creatures: 7.** Strength: Old Mossback, the sky whale
with an island on its back, is the zone's best creature; the board has
glow and lights. Weakness: flying foes and the hawk aren't seen close
(media says the same), and Zephra I saw only in the bot's phase.
Evidence: cap/c-005.png, cap/c-030-end.png, cap/p-040.png.

## U: UI and HUD well designed (6.90, 1 ?)

**U1 Title screen: 8.** Strength: a live kite you drag over the zone,
the tagline and one "Begin your journey" button; Continue and New
Journey appear once a save exists. Weakness: the board sign and
lettering beneath the kite are busy, and "Drag to fly the kite" sits
on the scene. Evidence: cap/p-001-load.png, cap/p-002-kitedrag.png,
cap/r-000-restart-title.png.

**U2 Loading screen: 6.** Strength: boot is about three seconds and
fades straight into the live title, so there's little to wait for.
Weakness: there is no loading screen to look at; on a slow phone the
7 MB bundle will show a blank page first. Evidence:
cap/p-000-arrival.png, build output.

**U3 HUD minimal: 6.** Strength: one tracker, a minimap, a level ring
and a context thumb cluster; the HUD dims in dialogue and on the
ride with Oda. Weakness: the HP bar is always on, toasts stack
several lines deep, and hint banners sit in the middle of the screen.
Evidence: cap/p-026.png, cap/b-rv-7.png, cap/c-015.png.

**U4 HUD on the phone: ?.** Notes: portrait and landscape share one
layout: joystick bottom left, a large primary bottom right (about 160
of 874 px portrait), six more buttons (flask with count, gust, dodge,
jump, swap, board), five menu icons in a right column under the
minimap. Seven thumb buttons in a fight, icons only. Context swaps
(fan to arrow, gust to crosshair, dodge to boost on the board). In
landscape the tracker and menu column fit without overlap. Touch
feel is for Jake. Evidence: cap/p-041.png, cap/l-004-fp.png,
cap/l-001-hud.png, cap/c-021.png.

**U5 HUD on desktop: 6.** Strength: a centred hotbar with key hints
(LMB, Q, Shift, Space, R, X, 1), a minimap, a right tracker and
bottom-right menus. Weakness: it is the phone HUD rearranged: no target
frame, no chat window, no buffs; not a full MMO HUD. Evidence:
cap/d-001-hud.png, media/combat/bosun-grask-d.jpg.

**U6 Minimap: 7.** Strength: a compass ring with N, island shapes,
route lines, "!" givers and the quest diamond, readable at a glance.
Weakness: it rotates with the camera and the island fill changes
colour by layer, which takes a moment to read. Evidence:
cap/h-001.png, cap/b-rv-11.png, cap/c-005.png.

**U7 Zone map: 8 (capped).** Strength: an illustrated map with
layers (All, Underglow, Road, Heights), fog, route legs, a height
profile, shrines and a next-stop card; I could plan from it.
Weakness: no world beyond the zone (single-zone cap), and pins are
small on a phone. Evidence: cap/p-022-map.png,
cap/p-023-mapall.png, cap/l-002-map.png.

**U8 Character and inventory: 7.** Strength: the bag shows equipped
melee, ranged, board and charm, a 10/40 pack with filters; the
character sheet has a turnable 3D model and stats. Weakness: item
comparison and what a stat does are thin. Evidence:
cap/p-080-bag.png, cap/p-081-char.png, cap/l-003-bag.png.

**U9 Quest HUD and log: 8.** Strength: the next step is always clear,
with a sub-leg ("> Blowhole to Heights Dock") and a distance marker;
the log splits main, side, offered (with level and giver) and done.
Weakness: legs flip quickly when you fall (it chased Fisher's Cove
during the epilogue), and long steps wrap to three lines. Evidence:
cap/h-001.png, cap/p-082-quests.png, cap/c-007.png.

**U10 Chat and shop UI: 7.** Strength: chat is an icon with a badge
opening Reach calls (Calls, Journey, Battle tabs, mute); the shop
has buy, sell and buy-back tabs and is quick. Weakness: the calls
log didn't survive a restart, and the shop shows few items.
Evidence: cap/p-083-reach.png, cap/p-034-shop.png,
cap/p-036-sell.png.

**U11 Hints once, no dev chrome: 6.** Strength: no dev chrome in the
bare build; hints are short ("Step across the charge. Strike on the
turn."). Weakness: hints sit mid-screen, the Oda sign lecture comes
back as the default first choice in the finale, and a broken
"Choose ..." line shows. Evidence: cap/p-026.png,
cap/p-048-death2.png, cap/c-012.png.

## P: Polished and detailed, no slop (5.83, 1 ?)

**P1 No placeholder: 7.** Strength: no grey boxes, grid floors or
stencils in anything I saw. Weakness: hexagon flower clumps and
plain banded rock walls are close to stand-ins. Evidence:
cap/p-017.png, cap/b-rv-7.png.

**P2 No slop: 6.** Strength: one style throughout, with care in the
set pieces. Weakness: plastic faces, card foliage, cloned raiders and
frequent dithering are half-done corners. Evidence:
cap/p-068-raider.png, cap/p-073-corwin.png, cap/c-007.png.

**P3 Every seen m2 polished: 5.** Strength: the paths and set pieces
hold up. Weakness: off the path it falls apart: the ledge under
Kitewick, the underside of the Orchard bridge and cliff faces seen
in falls are raw. Evidence: cap/p-050.png, cap/p-051.png,
cap/c-023.png, cap/c-007.png.

**P4 Physics works: 4.** Strength: the board, dive and catch, and
wind rivers behave. Weakness: the camera clips into geometry often,
the hero clips into Oda, I got stuck under the town on foot and
under the Orchard bridge on the board (no motion for 30 s), and first
person sits inside Harrow. Evidence: cap/p-051.png, cap/c-014.png,
cap/c-022.png, cap/c-023.png, cap/c-004-ph3.png.

**P5 Stability: 6.** Strength: no crash, saves survived an abrupt
kill and an orderly close, and the run reached the ending. Weakness:
two near soft locks (ledge, bridge) and two state bugs after Continue
(no first-person viewmodel; empty Reach calls). I didn't check the
console. Evidence: cap/r-001-continued.png, cap/r-002-continue2.png,
cap/p-077-aim.png, cap/p-083-reach.png.

**P6 Frame rate at phone size: ?.** Notes: headless at a 30 fps cap
it ran 22 to 30 fps, about 600 draw calls and about 3 M triangles on
the high tier; one 7.28 MB main chunk. Not a phone.

**P7 Sanity check of done: 7.** Strength: the fresh run works by
hand L1 to L5 with no forged save; death and restart work (Butterhorn
and the Root Gallery: back to a shrine, marks lost, full HP); the
ending plays: Harrow falls, Zephra goes free, Oda's last ride, "Quest
complete · The Storm Crown". Saves held across an abrupt kill and an
orderly close (NEXT.md's older-checkpoint bug did not show in two
tries). Weakness: L5 to L12 came from the room's fixtures and bot
(NEXT.md records two assisted touch runs to L12), and "zone complete"
is a toast with no end card. Evidence: cap/p-047-death.png,
cap/r-000-restart-title.png, cap/r-001-continued.png,
cap/c-030-end.png, NEXT.md.

## Top five strengths

1. Flying is the game: board, wind rivers, gust vents, dive and catch,
   the Kite Run and Oda's last ride (W7, M8, W12).
2. The look: a painted gold-and-plum sky world with a wow title and
   distinct places (G1, G5, U1).
3. Kitewick: a real hub of named people that is also the town that
   flies (M3, W12, W3).
4. Always-clear guidance: a tracker with legs, a waypoint, an
   illustrated layered map (U9, U7, W1).
5. A full campaign to a phased boss: ten chapters, bands L1 to L12,
   rares and elites, Harrow and Zephra (W2, W4, W5).

## Top ten gaps (by W and M lift)

1. Edges and snags: easy falls, the ledge under Kitewick, the board
   wedged under the Orchard bridge; even the bot falls (W10, M8, P4).
2. Camera collision: inside walls, tents, bridges and the boss (G4,
   P4, M7, M9).
3. Melee lacks weight and the boss is long by hand; add hit-stop and
   bigger hit reads, tune Harrow's HP (M7, A3, W5).
4. A soft ending: a toast, no end card or credits beat after the last
   ride; `odaRideFinished` has no listener (W3, P7, M12).
5. No day, night or weather; give the world a reason to change
   (M11, G3).
6. Exploring pays only in views: add hinted caches and finds off the
   road (W8, M5).
7. Continue loses the first-person viewmodel and the Reach calls
   (M9, M4, P5).
8. A thin MMO crowd: no other adventurers, few routines (M1, A7).
9. Desktop HUD is the phone HUD: add a target frame and a chat
   window (U5).
10. HUD noise mid-screen: hint banners, stacked toasts, HP always on
    (U3, U11).

## Fix first

No P criterion scored 0 to 2. Broken mechanics:

- First person loses its hands and crossbow after Continue
  (cap/p-077-aim.png vs cap/p-074-fp.png).
- Board stuck under the Orchard bridge at about (-155, 235, 13), the
  camera half inside the deck (cap/c-022.png, cap/c-023.png).
- Ledge under Kitewick: no way back up but to jump off
  (cap/p-050.png, cap/p-051.png).
- The finale's Oda dialogue defaults to the looping "Ask how to read
  the field signs" choice (cap/c-012.png).
- Reach calls are empty after a restart (cap/p-083-reach.png).
- Dialogue text bug: "Choose Take the line at the Kite Run pennant".

## Verdict

Sky Reach V2 is a fun, good-looking flying zone with a whole campaign
behind it: the first fifteen minutes hook, Kitewick is a real hub,
moving by board and wind is a joy, and Harrow with Zephra is a proper
set-piece ending. It sits in "solid" on look and world but not yet at
the bar as an MMO zone: the world is easy to fall out of and the
camera into, melee is light and the boss long, nothing changes with
time or weather, and the end lands on a toast. Fix the edges and the
camera, give combat weight and the ending a beat, and it would rise
a full point.

```json
{"zone": "Sky Reach", "side": "cleanroom", "sha": "e932bcdd7b436c6e29734798d21321c2eae600ac", "author": "opus", "scores": {"G1": 8, "G2": 7, "G3": 7, "G4": 6, "G5": 8, "G6": 7, "W1": 7, "W2": 8, "W3": 7, "W4": 8, "W5": 7, "W6": 7, "W7": 8, "W8": 6, "W9": 7, "W10": 5, "W11": 7, "W12": 8, "M1": 6, "M2": 8, "M3": 8, "M4": 7, "M5": 6, "M6": 7, "M7": 6, "M8": 7, "M9": 7, "M10": 7, "M11": 4, "M12": 7, "A1": 7, "A2": 7, "A3": 6, "A4": 7, "A5": 6, "A6": 7, "A7": 6, "A8": 7, "U1": 8, "U2": 6, "U3": 6, "U4": null, "U5": 6, "U6": 7, "U7": 8, "U8": 7, "U9": 8, "U10": 7, "U11": 6, "P1": 7, "P2": 6, "P3": 5, "P4": 4, "P5": 6, "P6": null, "P7": 7}}
```
