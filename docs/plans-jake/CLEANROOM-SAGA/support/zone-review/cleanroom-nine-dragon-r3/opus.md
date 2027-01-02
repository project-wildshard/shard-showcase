# Nine Dragon (clean room, round 3): opus draft

Overall 7.65 out of 10. Blind review, one of two.

- Zone: Nine Dragon. Side: clean room. Author: opus (Opus 5.6).
- Repo: `nine-dragon-clean-room`, not opened. I used the prepared source
  copy and its production build.
- SHA: `aca740f3175def892e7d864959ee3c3386b13d7c` (game code last changed
  at `14ee0a2ee`, as my brief says). I did not check idle or level myself.
- Date: 2027-01-01.
- Launch: `node tools/media/serve.mjs --dir site --port 5524` from the
  copy, then the bare `http://127.0.0.1:5524/`. It worked first time.
- Browser: headless agent-browser with `--webgpu`, real hardware,
  adapter Apple metal-3. Desktop 1440x900; phone 402x874 and 874x402 at
  scale 2 with touch emulation set before the page loaded.
- Scores of this zone met elsewhere: none.

## How far I played, and by what means

About 7,200 s of active play, all input by real keys, mouse or touch.
After the first 15 minutes a small script of mine pressed those keys: it
walked to the arrow and answered the on-screen cues.

- **Unaided, from the bare address:** missions 1 and 2, and the start of
  3 (level 1 to 3). My browser tool then closed and that save was lost.
- **Mission 3:** taken up again with `?from=m3.one-step`, then played by
  keys to "Mission done".
- **With a start parameter (`?from=`):** parts of missions 5, 6, 9 to 11,
  14 to 17, 19 and 20, for one fight or more in every level band. Two of
  the three side stories below began this way too.
- **With the zone's own saves:** after missions 6 and 14, for side
  things and the tour. In the side things I sometimes placed the hero
  near a spot by script; I say "walked" only where he walked.
- **Bosses beaten by keys:** Zhen's first duel, the Rail King, Kang and
  Luk (Luk at level 7 against his 4).
- **Fought, not beaten:** Foreman Wu, Lady Sung, Master Lo, and the last
  duel with Zhen. I fought her 70 s and did no damage.
- **Endings:** both seen whole, from `?from=m20.zhen.clash`.
- **Crossbow:** refused at two smiths, then taught, bought for 72 coins
  and used in a fight at Red Door.
- **Bought, ate, sold:** bow, coat, noodles; one scrap sold. The coat I
  bought stayed in the bag: I did not press "Wear it". Boots and a blade
  found on the way were put on by the game itself.
- **Side stories:** The Goddess Wants Duck and The Long Hour to the end;
  the first chapter of The Odds.
- **Side things:** kite fight, dice, porters' race, photograph and
  darkroom, lantern wind with the second ascent, pigeon, a thief, two
  hidden things, one viewpoint.
- **Travel:** hook, umbrella, cable car, sky cable, train, sledge. I did
  not manage to ride a lift.
- **Deaths and falls:** died about ten times, at no cost. Jumped off a
  roof 134 m up: the umbrella opened by itself, no damage.
- **Reload in mid-mission:** put me back on the same sledge, same prompt.
- **Not checked:** the sound itself, frame rate, rare enemies, arenas,
  sparring, cards, and levelling after level 3.

## Scores

| Category | Score | `?` |
|----------|------:|----:|
| G: Graphics | 8.17 | 0 |
| W: Zone, content, world | 8.17 | 0 |
| M: Good and fun MMO | 7.67 | 0 |
| A: Animated, detailed | 7.12 | 0 |
| U: UI and HUD | 7.80 | 1 |
| P: Polish, no slop | 7.00 | 1 |
| **Overall** | **7.65** | 2 |

| Id | Criterion | Score |
|----|-----------|------:|
| G1 | Look and feel | 9 |
| G2 | Detail | 8 |
| G3 | Light and image | 8 |
| G4 | Composition | 7 |
| G5 | Biomes distinct | 9 |
| G6 | Effects | 8 |
| W1 | First five minutes | 9 |
| W2 | Zone depth | 9 |
| W3 | Zone quests | 9 |
| W4 | Zone enemies | 8 |
| W5 | Special bosses | 8 |
| W6 | Combat activities | 7 |
| W7 | Non-combat activities | 9 |
| W8 | Exploring pays | 8 |
| W9 | Density and flow | 8 |
| W10 | Built well | 7 |
| W11 | Happenings | 7 |
| W12 | Pillars and signature | 9 |
| M1 | Alive like an MMO | 8 |
| M2 | Levels and con colours | 7 |
| M3 | A hub | 8 |
| M4 | Quests, chat, shops | 7 |
| M5 | Loot and economy | 7 |
| M6 | Core loop | 8 |
| M7 | Combat | 8 |
| M8 | Movement and mounts | 9 |
| M9 | Camera controls | 8 |
| M10 | Audio | 7 |
| M11 | World systems, return | 7 |
| M12 | Verdict | 8 |
| A1 | Hero model | 8 |
| A2 | Hero motion | 8 |
| A3 | Combat animations | 7 |
| A4 | Enemy models | 7 |
| A5 | Enemy animations | 7 |
| A6 | NPC models | 6 |
| A7 | NPC animations | 7 |
| A8 | Mounts and creatures | 7 |
| U1 | Title screen | 9 |
| U2 | Loading screen | 8 |
| U3 | HUD | 8 |
| U4 | HUD on the phone | `?` |
| U5 | HUD on desktop | 8 |
| U6 | Minimap | 7 |
| U7 | World and zone map | 8 |
| U8 | Character, inventory | 8 |
| U9 | Quest HUD and log | 7 |
| U10 | Chat and shop UI | 7 |
| U11 | Hints once | 8 |
| P1 | No placeholder | 8 |
| P2 | No slop | 7 |
| P3 | Every m2, 360 degrees | 7 |
| P4 | Physics | 6 |
| P5 | Stability | 8 |
| P6 | Frame rate | `?` |
| P7 | Sanity of done | 6 |

## Each score, with its evidence

Evidence names are frames in
`tmp/zone-review/nine-dragon-r3-cleanroom-opus/shots/<name>.jpg` (`d00-load`
and `d01-load` are .png). Names after a semicolon or a label show the
weakness.

### G: Graphics

**G1 Look and feel: 9**

- Strength: The title, the wet square and the fall past the neon all look like
            one confident film, and the style is the game's own: concrete,
            lacquer red, paper lanterns, carp kites. I kept stopping to look,
            which is the test.
- Weakness: A few things break it: the lion-dance model is crude beside
            everything else, and the photo-real portraits do not match the
            plainer faces they speak for.
- Evidence: d00-load d06 oe0 nb0 oj6 pi1; breaks: bf0 bd0 s3 db_0

**G2 Detail: 8**

- Strength: Streets are dense with hand-placed life: washing, cages, baskets,
            signs, posters, fruit, wiring. Interiors such as the darkroom and
            the clock room have the right objects in them.
- Weakness: Work interiors are thinner. The Hum Street switch hall has flat
            dark walls and a large floating corrugated box, and the sledge
            tunnel is plain facets.
- Evidence: abz ow0 pe0 ot_10 pt0; thin: gm_4 pl2

**G3 Light and image: 8**

- Strength: Time of day, rain and wet stone carry the mood. Lanterns pool on
            the paving, dusk from the Lantern Car is superb and the darkroom
            is lit by one red bulb.
- Weakness: Once, in a fight by the West Market bridge, the lit floor broke
            into hard 32 px squares; I could not repeat it in 14 later frames.
            Some towers round the square read as unlit black blocks at night.
- Evidence: ow1 po_0 pp1 pe1 pi1; faults: ph_6 pj0 pj5

**G4 Composition: 7**

- Strength: Viewpoints, arrivals and cut scenes are properly framed, and the
            square works from the street, from 20 m up and from inside the
            well.
- Weakness: The play camera is the weak part. In fights it climbs to a steep
            look-down, and stall poles, awnings, walls or a bystander often
            stand between me and the hero.
- Evidence: of4 oj6 pr0 br0; blocked: ph_2 pb_1 bn1 T-hum-streetstop-2
            T-hanging-villag-1

**G5 Biomes distinct: 9**

- Strength: I looked at 24 districts and could name each from one frame:
            incense coils, cage homes, canal teal, forge orange, white wards,
            tea terraces over the sea. Height changes the light and the air as
            well as the props.
- Weakness: The crowd does not change as much as the place: the same jackets
            and faces turn up everywhere. A few night streets lean on the same
            lantern-and-awning recipe.
- Evidence: m-t1 m-t2 m-t3 m-t4 po_2 T-temple-streets-0 T-drowned-market-0
            T-white-wardstra-0

**G6 Effects: 8**

- Strength: Rain, splashes, steam, fireworks and the bank of rising lanterns
            all belong to the style. The crossbow bolt crawling over wet floor
            to a second man is a lovely, readable effect.
- Weakness: Sword hits are mostly numbers and a small spark. The tiled-light
            fault above is an effect failure too.
- Evidence: of4 oj7 nv_0b nl0 oj4; fault: ph_6

### W: Zone, content, world

**W1 First five minutes: 9**

- Strength: In five minutes of play: a festival square, a cable car, a roof
            fight, a second car, a hook across, ten guards, a duel with your
            sister and a fall to the title card. The goal was clear at every
            step.
- Weakness: I died once by standing still to read the parry cue. The parry
            lesson arrives in the middle of a fight.
- Evidence: d06 e2 h2 l3 z5 w1 w3; play log 0-330 s

**W2 Zone depth: 9**

- Strength: 24 districts stacked over 400 m, 20 missions, about 30 side
            stories, and I did not meet a filler district in the 24 I stood
            in. Places also change after missions: the crater I made in the
            Night Market stays.
- Weakness: Care is uneven. Red Door, West Market, the square and the Night
            Market are far richer than Hum Street's works or the tunnels.
- Evidence: m-t1 m-t4 w5 y4 oz0 qd2

**W3 Zone quests: 9**

- Strength: The best thing here. Quests have a human reason, a job that
            differs each time, and an answer that the world keeps: the thief
            goes down to face the woman he robbed, and she asks if he has
            eaten. The two endings I saw play out differently to the last
            line.
- Weakness: Stories start themselves and take the tracker; in West Market
            three different quests owned it within about three minutes.
            Foreman Wu's fight never names the red handle that matters.
- Evidence: oo_0 op_8 oq_1 oq_choice ot_11 ng_3 fb5 la2 lg3; churn: ot_6 ou_z
            rb_7

**W4 Zone enemies: 8**

- Strength: I fought about fifteen kinds: cleavers, runners, dockers, toll
            gun, spear, rifle, twin knives, dash sword, batons, shields,
            sergeants, drones. They ask for different answers, and elites sit
            as soft gates.
- Weakness: I met no rare variant. Street gangs of one band share a
            silhouette, and a warden's 2,366 HP is long rather than harder
            when one is over level.
- Evidence: or_4 jf_4 gk_4 qc1 kb_4 pb_0 nt0; source lists 24 kinds

**W5 Special bosses: 8**

- Strength: Each head has his own rule. Kang must be stood still against, the
            Rail King is fought on a moving train, Luk swings two cans and
            then the bare pole, Lady Sung reads honest blows. I beat Zhen (1),
            Rail King, Kang and Luk by keys.
- Weakness: Foreman Wu killed me three times with a hint that under-tells. In
            70 s I took nothing off Zhen's 46,011 HP in the last duel, so I
            saw the endings only by a start parameter.
- Evidence: dg6 dh3 fb5 rb_3 gr0 jc_4 jd_5 kf_4

**W6 Combat activities: 7**

- Strength: Real variety: street camps, holding a doorway beside Kang against
            fourteen, seven men on a net over a temple, a timed night shift,
            gangs on the Work board.
- Weakness: Most of the free-roam fights are still three or four men in a
            lane. I did not play the sparring, rematch or arena content, so
            this is not scored higher.
- Evidence: gh_10 op_6 rc0 qc5 nv_1b pb_1

**W7 Non-combat activities: 9**

- Strength: I took a photo in the market, and in the darkroom my own picture
            hung on the line and came up in the tray as I rocked it. Besides
            that I flew a kite fight, won gold in the porters' race, played
            dice, fed trust to a pigeon and rode the lantern wind. None felt
            like filler.
- Weakness: Some are easy to miss: the wind ride is offered for a few seconds
            after the view. The kite fight gives little idea of what was done
            wrong.
- Evidence: oy2 pe0 pf1 pf3 oc3 ox_3 ox_z ol1 pv1 oj5

**W8 Exploring pays: 8**

- Strength: Every district counts its viewpoints and hidden things, and
            walking about gave me a better blade and boots. Finds point
            onward: the pigeon's ring names a man on Engine Row, five
            districts up.
- Weakness: Two hidden things in the square were a bundle and a bag to open,
            with a count and no story. The count itself gives no hint where to
            look.
- Evidence: pt0 pt1 pt2 of7 pv1 qd0 or_10

**W9 Density and flow: 8**

- Strength: About 45 notices in 950 s (one per 21 s), about 25 interactions
            and six set pieces, with quiet walks between. It breathes.
- Weakness: The longest gap was 65 s, lost at a wall on Station Road. Between
            far quest goals the long walks carry only street life and the same
            gangs.
- Evidence: timings table below; cu0 cu3 cv0

**W10 Built well: 7**

- Strength: The city is really joined up. I walked 350 m of street by the
            arrow, climbed cages to a net, and dropped from a cable car to the
            river quarter with no seam or load.
- Weakness: I lost a minute where the arrow points through a wall, and
            furniture, stall poles and narrow nooks catch the hero. Vertical
            goals ('Climb the well', '40 m above') do not say where the way up
            is.
- Evidence: or_8 on0 pq3 pr2; snags: cu3 om_9 pc1 pr4 ng_10

**W11 Happenings: 7**

- Strength: Thieves run whether I care or not and get away if I do nothing;
            contracts carry a real clock; a dragon dance goes round the square
            through the middle of a fight. Gold beams mark events and views
            from afar.
- Weakness: 'Stop, thief' was over in one press for 311 XP. Contracts started
            without my choosing them, twice in the same place.
- Evidence: ok0 ok1 op_12 qc5 rb_7 oe0

**W12 Pillars and signature: 9**

- Strength: Dive off the lantern wind, fall between carp kites into the lit
            well, catch the air and rise through fireworks over the gorge: I
            have not seen that elsewhere. Both hands, doors and windows run
            through the story, the controls and the last lever.
- Weakness: The signature ride sits behind a viewpoint prompt that many
            players will pass.
- Evidence: oi1 oi2 oj3 oj5 oj7 w3 lh2

### M: Good and fun MMO

**M1 Alive like an MMO: 8**

- Strength: Crowds sit at shows, eat, carry, queue, and talk about what I did:
            'Forty metres, three signs, and he's kept his hat on.' Events and
            weather go on without me.
- Weakness: The other adventurers are four city characters on the Street Wire.
            I met one, Hem, in person, and his menu of questions was muddled.
            Repeated people thin the illusion in the busiest places.
- Evidence: nb0 pt0 abz fb9 bi0 bh0; quote: notes.md, 581-950 s

**M2 Levels and con colours: 7**

- Strength: Bands are printed on map, arrival card and name plates, with
            green, yellow and red by level, and '!' givers on the street and
            the map.
- Weakness: Gangs scale to the hero, so the printed band means less than it
            says. The New Tower card reads 'Levels 16 to 18' and under it
            'Gangs a level above you'; and a level 8 patrol killed me at level
            7 in the square marked 'Levels 1 to 3'.
- Evidence: oz0 qd2 qc1 rd_4 rd_z oq_9 nb0

**M3 A hub: 8**

- Strength: Dragon Gate Square has smith, tailor, food, tea, dice, cards,
            board, two givers, kite stall, viewpoint and travel stop in one
            readable ring, and it is the best-looking place in the game.
- Weakness: The smith there refused the crossbow lesson every time, from each
            spot I tried at his counter. The board offers three short jobs.
- Evidence: oe0 rc0 nb1 ol0 om0; fault: nc3 nda

**M4 Quests, chat, shops: 7**

- Strength: Accept, track, turn in, buy, sell, undo a sale, improve, eat and
            bet all worked by hand. Talk scenes have held choices and short
            lines.
- Weakness: The tracker changes owner by itself. Hem's talk menu is the
            weakest writing I met, and the lesson that unlocks the bow fails
            at some smiths.
- Evidence: nm1 rc1 na3 jb_6 ot_6 ou_z bh0

**M5 Loot and economy: 7**

- Strength: Small honest numbers, up arrows, auto-wear for better gear,
            take-apart scrap that feeds 'Improve', and fittings that trade one
            habit for another. The 72-coin bow is worth wanting.
- Weakness: Upgrades are mostly a few per cent. Death takes nothing and I
            rarely lacked coins, so money has little pull past the first
            hours.
- Evidence: nb1 nm0 nm1 qe0 rc2 or_10

**M6 Core loop: 8**

- Strength: Fifteen minutes took me from arrival to a train-roof boss and a
            bag of loot, and each mission level brought a new move that
            changed how I fought.
- Weakness: From mission 3 on I relied on staged starts, so I cannot say how
            the levelling feels after level 3.
- Evidence: dh3 x1 ng_4 or_6 play log 0-950 s

**M7 Combat: 8**

- Strength: Named blows, a ring that turns blue when to press, off-screen
            arrows, one attacker at a time, then Counter and Finish. Bosses
            teach by short sentences, and hook, throw and bow mix in.
- Weakness: A bow bolt goes straight through a man who has not seen me, at 10
            m and at 4 m, with no damage and no reaction, so the bow cannot
            open a fight. The high camera hides some tells.
- Evidence: op_4 pa2 rb_2 nv_0b qc4; fault: nr_0a nr_0b ns_0a ns_0b

**M8 Movement and mounts: 9**

- Strength: Run, climb, hook, swing, glide and ride are all quick and sure. I
            jumped the rail of a cable car at 412 m, opened the umbrella and
            landed on a roof 190 m below, then dropped another 134 m to the
            river.
- Weakness: There is no mount of one's own; trains, cars, sledge and lifts
            stand in for it. He sometimes sticks in tight corners.
- Evidence: pp1 pq1 pq4 pr2 l3 o3 pl3 oj6

**M9 Camera controls: 8**

- Strength: D35 is met. Drawing the bow goes to first person with a proper
            held weapon, right click toggles the sights, and the sword comes
            back by itself at arm's length. T gives first person at any time.
- Weakness: Third person is often tight or steep, which I count under G4 and
            P4. Nothing on screen tells a new player about T.
- Evidence: ni0 ni1 nj2 nv_0a nv_2b oy0

**M10 Audio: 7**

- Strength: Coverage is broad: nine score moods, street, fight and scene beds,
            around 160 named effects, twelve loops, per-district modules and
            thousands of recorded voice lines.
- Weakness: I could not hear it, so this scores coverage read from the source
            only. The sound itself is '?'.
- Evidence: src/src/sound (read, not heard); play log

**M11 World systems, return: 7**

- Strength: Day and night, rain and fog change the same street. Reasons to
            come back: stories that go on later, medals, hidden counts, the
            pigeon, photographs, warden rematches and a free city after the
            end.
- Weakness: I saw little that makes day two differ from day one. No system
            links players, real or pretended, in something shared.
- Evidence: oe0 pi1 of7 pv1 ox_z os_4 li_10

**M12 Verdict: 8**

- Strength: Yes, I would play another. Places and people stayed with me:
            Kang's ticket, the net, the darkroom, the last list of windows.
- Weakness: It is a superb single-player city with an MMO's bones, not a place
            that feels shared.
- Evidence: the whole log; ng_1 pf3 le_10

### A: Animated, detailed

**A1 Hero model: 8**

- Strength: Hat, red scarf, layered coat, scroll and umbrella read from any
            distance, and the cloth work holds up close.
- Weakness: Close-ups show a stiffer face than the portrait beside it. I did
            not check whether a change of coat or boots shows on him.
- Evidence: qa0 nb0 pv1 oo_0

**A2 Hero motion: 8**

- Strength: Climbs, hangs, glides, carries a pole, sits, eats, offers a hand:
            each has its own pose, and the scarf and coat follow. Landings
            settle well.
- Weakness: In the first cut scene he stands a beat before he lies down.
            Against walls and eaves he runs on the spot.
- Evidence: br0 bw1 pq1 ox_1 na3 pv1; w4 pr4

**A3 Combat animations: 7**

- Strength: Parry, counter, finish and thrown men read clearly, and beaten men
            fall where they were hit or over the rail on their tethers.
- Weakness: Light swings look weightless beside the heavy ones. My capture ran
            at a capped 30 fps, so timing is judged with care.
- Evidence: h3 op_2 op_8 pb_1 qc0 kf_6

**A4 Enemy models: 7**

- Strength: Guards, sergeant, Luk, Kang, Mok and Lady Sung are distinct by
            outline and dress, and gangs wear colours that belong to their
            street.
- Weakness: Rank-and-file gang men share faces and builds, and up close their
            surfaces are simpler than the hero's.
- Evidence: rb_0 fb5 jj_4 jc_4 qc1 nt0

**A5 Enemy animations: 7**

- Strength: Wind-ups differ by weapon and are readable. Gangs idle by sitting,
            leaning and talking, and bosses change stance with each phase.
- Weakness: Groups waiting for their turn shuffle in a loose ring. Some hits
            give only a number.
- Evidence: rb_3 rb_7 op_6 kb_5 nt0

**A6 NPC models: 6**

- Strength: Named people are recognisable: Mrs Fong, Kang, the keeper, Doctor
            Lin, old Chu. Clothes suit the place.
- Weakness: The crowd is where money ran out. The same few faces in yellow,
            orange and green repeat in every district, and the Lantern Car's
            passengers look like plain mannequins.
- Evidence: ot_7 jg_3 ng_1; weak: pp3 pp5 be0 T-foundrystop-0

**A7 NPC animations: 7**

- Strength: People cook, sweep, queue, sell, pray, eat noodles and turn to
            watch a fight. A man waits with a pole on his shoulders and talks
            with it still there.
- Weakness: Lips and eyes are stiff in close talk. Walkers pass through one
            another and through the hero.
- Evidence: nf0 rb_0 pt0 fb9; weak: ok1 be1 db_2

**A8 Mounts and creatures: 7**

- Strength: The carp kites are beautiful, in design and in flight. Pigeons
            land on his wrist, and the long dragon moves through the square as
            one body.
- Weakness: The lion is crude. There are few living creatures besides birds.
- Evidence: oh5 oj5 pv2 op_13 ok0; weak: bf0 bf2

### U: UI and HUD

**U1 Title screen: 9**

- Strength: A living scene with a bold mark and three choices, on screen in
            under 3 s. On return it shows the district where I stopped and
            says so.
- Weakness: Nothing of weight.
- Evidence: d00-load d01-load pk_t qa0 qe1

**U2 Loading screen: 8**

- Strength: Each district has its own picture, its name, its band and one
            useful line of direction, with an honest bar. Travel inside the
            city skips it: 1.5 s.
- Weakness: On the phone the card lingers over play for a moment as it fades.
- Evidence: d04 ot_0 qa1; qa2

**U3 HUD: 8**

- Strength: It fades to almost nothing when I walk. HP shows in fights,
            prompts say what the key does, and one system holds across three
            layouts.
- Weakness: Two or three notices can stack: story card, 'Accepted' line and
            tracker at once. The cue pill sits small beside a busy fight.
- Evidence: or_9 op_4 oe0 qc5 rb_7

**U4 HUD on the phone: `?`**

- Strength: `?` for every lane by the anchor. Measured in touch emulation:
            attack 92 px, jump, dodge and hook 60, parry 56, move 53, bag 54,
            menu 44; seven in a fight, icons only, no overlap, and the parry
            button lights with the cue. I beat an elite and two guards with
            two thumbs.
- Weakness: In landscape the map legend is cut off at both ends. While I
            mashed attack beside a job, the job was accepted.
- Evidence: qa3 qb2 qc1 qc4 qe2 qe3 qc5

**U5 HUD on desktop: 8**

- Strength: A clear bar with real keys on it, boss plate with posture and the
            name of the next blow, minimap, tracker and four menu keys. The
            middle stays free.
- Weakness: It is lean for an MMO: no visible buffs list or target detail. Key
            labels under each icon repeat for ever.
- Evidence: rb_2 rb_3 op_8 oe0

**U6 Minimap: 7**

- Strength: Small, round and readable, with street shape, givers, stops, foes
            and height hints, and the district name under it.
- Weakness: In busy squares the icons pile on each other. Two levels of the
            city over one another are hard to tell apart.
- Evidence: oe0 qb0 qc1 pj7

**U7 World and zone map: 8**

- Strength: The city as four stacked sheets is the best answer to a vertical
            zone I have seen: bands, bosses, side stories, stops, counts and
            'Nearest to your quest first'. I planned each trip from it, on
            desktop and phone.
- Weakness: Labels overlap in the crowded middle of the district map. Scored
            at the cap for a single-zone room.
- Evidence: cg-map oz0 qd0 qd1 qd2; ba2 qe3

**U8 Character, inventory: 8**

- Strength: One sheet, four slots, twenty cells, plain words: '9% more
            damage', Put on, Take apart. The same on phone.
- Weakness: There is no model view of the hero in his gear. The stat behind a
            per cent is never shown.
- Evidence: ba0 qe0 nn0

**U9 Quest HUD and log: 7**

- Strength: The tracker gives distance, height, the next act, and 'Quicker:
            travel stop, 50 m' or 'Jump, and hold: the umbrella'. After a
            minute lost it offered Unstuck by itself.
- Weakness: It changes to whatever started last, and the marker can point
            through walls or floors.
- Evidence: ba1 pq6 oe0 cv0; ot_6 ou_z cu3

**U10 Chat and shop UI: 7**

- Strength: The shop is quick and clear: compare, buy, wear, sell, undo. Talk
            has portraits, a log and a skip.
- Weakness: The Work board and race results use a plain text list that looks
            like another game. The Street Wire is one more plain list.
- Evidence: nm0 nm1 rc1; rc0 rd_0 ox_z bh0

**U11 Hints once: 8**

- Strength: Move, look and parry hints came once. I met no dev text, and a bad
            start address gives 'The game could not start. Retry from last
            save'.
- Weakness: The refusal 'No clear shot. Try the other side of the counter.'
            sends the player round a counter for nothing.
- Evidence: d06 ot_1; nc3 nf0

### P: Polish, no slop

**P1 No placeholder: 8**

- Strength: I found no grey box, stencil or stand-in in 24 districts.
- Weakness: The landing discs on the square's approach and the crates on them
            are plain blocks. The sledge tunnel and switch hall are close to
            bare.
- Evidence: m-t1 m-t4; pj5 pl2 gm_4

**P2 No slop: 7**

- Strength: One hand seems to have chosen colours, words and props. Most
            corners hold up.
- Weakness: The lion, the portraits, the copied crowd and the plain list menus
            are below the rest.
- Evidence: oe0 nb0; bf0 db_0 rc0 pp5

**P3 Every m2, 360 degrees: 7**

- Strength: I turned a full circle in most of the districts I toured and
            looked down into the drop from several. Most directions are
            finished, and the far city holds as a view.
- Weakness: Far tower textures stretch, black unlit blocks stand near the
            square, and rooms show a black void over their walls when the
            camera rises.
- Evidence: po_0 po_1 po_2 po_3 pi2 pi4; p1 q1 pj5 pd0

**P4 Physics: 6**

- Strength: Falling men, tethers, washing, carried loads and the glide behave.
            I never fell through the world.
- Weakness: People clip into each other and the hero, a stool stood inside a
            woman, the camera leaves the room through the ceiling, and he
            wedged behind a stool and under an eave.
- Evidence: h3 ox_1 pq3; d08 ok1 rd_6 pd0 pc1 pr4

**P5 Stability: 8**

- Strength: About two hours of active play, some forty loads and dozens of
            jumps across the map without a page error or a crash. A reload in
            the middle of the coffin sledge put me back on it.
- Weakness: The lesson refusal is a small soft lock for the bow in two
            smithies. Three browser deaths were my tool's idle limit, not the
            game.
- Evidence: pk_t pk_u nc3; play log

**P6 Frame rate: `?`**

- Strength: `?`: the shared machine and a 30 fps cap in my browser tool leave
            no clean evidence.
- Weakness: Loads took 5 to 13 s; no long hitch showed in play.
- Evidence: none

**P7 Sanity of done: 6**

- Strength: From a bare address I played missions 1 and 2 to the end, and into
            3, with no forged save. Death and restart work: at the nearest
            stop, full health, nothing lost. Both endings lead to a title card
            and a free city.
- Weakness: I did not play the run from level 1 to the last boss: from mission
            3 on I used start parameters, and I did not beat her by hand.
            There is no plain 'complete' moment or tally, only the card.
- Evidence: w3 abz x1 nb0 kf_8 le_15 li_9

## W9 timings

Active game clock, tool pauses left out, first 950 s from a fresh game.

| Measure | Seen | Wanted |
|---------|------|--------|
| Notices | about 45, one per 21 s | one per 20-40 s |
| Longest gap | about 65 s, at a wall | under 40 s |
| Interactions | about 25, one per 38 s | one per 1-2 min |
| Set pieces | 6, one per 160 s | one per 5-15 min |

| Time (s) | Set piece |
|---------:|-----------|
| 60 | Fight on the cable car roof |
| 243 | Duel with Zhen |
| 306 | The fall and the title card |
| 344 | Guards and sergeant in the crater |
| 527 | Carried up the tower past searchlights |
| 814 | The Rail King on a moving train |

## Top five strengths

1. **Stories with consequences.** Short lines, real reasons, answers the
   city remembers, and two endings that differ to the last word.
2. **A joined-up vertical city.** From a cable car at 412 m to the river
   at 79 m by jump and umbrella, with no load between.
3. **A look of its own,** held over 24 districts that each read at once.
4. **Side things made with love.** The darkroom that develops your own
   photograph, the pigeon, the kites, the porters' pole.
5. **Bosses and fights that teach.** One clear rule each, told in a few
   words, and the same cues on a phone.

## Top ten gaps

Ranked by how much the fix would raise W and M.

1. **The tracker is taken by whatever starts last.** Stories and
   contracts begin unasked; three owned it in about three minutes. Ask,
   or queue them. (W3, W11, M4, U9)
2. **The bow cannot open a fight.** Bolts pass through men who have not
   seen you; `hostile()` in `src/bow/current.ts` needs `awake`. (M7)
3. **The bow lesson refuses** at the counters in Dragon Gate Square and
   The Foundry: "No clear shot". Only Red Door taught me. (M3, M4, M5)
4. **The fight camera** goes high and behind things. Keep it lower, and
   fade what stands between. (M7, G4)
5. **Level bands that mean little.** Gangs scale to the hero, so a level
   8 patrol walks a "1 to 3" square. Keep low districts low. (M2)
6. **Ways up are not shown.** Goals above or behind walls need a marker
   at the foot of the climb. (W10, U9)
7. **Boss hints that under-tell.** Name Wu's red handle; give the last
   duel an easier first opening. (W5)
8. **The crowd repeats.** More faces and coats, by district, and no
   walking through the hero. (M1, A6, P4)
9. **Nothing is at stake.** Death is free, coins pile up, upgrades are a
   few per cent, and a thief falls to one press. (M5, W11)
10. **The fake players are thin.** Four named people on the Street Wire.
    Rewrite Hem's talk menu, and make them busier in the streets. (M1, M11)

## Fix first

No P criterion scored 0 to 2. Broken mechanics I met:

- Crossbow lesson refused at two smiths (`nc3`, `nda`, `nf0`).
- Bolts pass through unaware enemies (`nr_0b`, `ns_0b`).
- Contracts and stories start unasked and take the tracker (`ou_z`,
  `qc5`, `rb_7`).
- Lit floor broken into screen squares, seen once (`ph_6`).
- Room camera rises over the walls into black (`pc0`, `pd0`).
- Map legend cut off in phone landscape (`qe3`).

## Verdict

Yes: this is a fun zone at the bar, and in story, movement, look and
side things it is well over it. I came to test a list and found myself
wanting to see what the man in the net would say. What holds it under the
top is not ambition but handling: a tracker that will not stay put, a
camera that gets in the way of good fights, a new weapon that fails in
two plain ways, and a crowd that repeats. It is also a great
single-player city more than a shared one. The early game and the
endings are the parts I can vouch for most; the middle I saw in pieces.

## Captures

Everything cited is in
`tmp/zone-review/nine-dragon-r3-cleanroom-opus/shots/`. Once the merge is
done, `src/`, `profile/` and `shots/` in that folder can be cleared.

```json
{"zone": "Nine Dragon", "side": "cleanroom", "sha": "aca740f3175def892e7d864959ee3c3386b13d7c", "author": "opus", "scores": {"G1": 9, "G2": 8, "G3": 8, "G4": 7, "G5": 9, "G6": 8, "W1": 9, "W2": 9, "W3": 9, "W4": 8, "W5": 8, "W6": 7, "W7": 9, "W8": 8, "W9": 8, "W10": 7, "W11": 7, "W12": 9, "M1": 8, "M2": 7, "M3": 8, "M4": 7, "M5": 7, "M6": 8, "M7": 8, "M8": 9, "M9": 8, "M10": 7, "M11": 7, "M12": 8, "A1": 8, "A2": 8, "A3": 7, "A4": 7, "A5": 7, "A6": 6, "A7": 7, "A8": 7, "U1": 9, "U2": 8, "U3": 8, "U4": null, "U5": 8, "U6": 7, "U7": 8, "U8": 8, "U9": 7, "U10": 7, "U11": 8, "P1": 8, "P2": 7, "P3": 7, "P4": 6, "P5": 8, "P6": null, "P7": 6}}
```
