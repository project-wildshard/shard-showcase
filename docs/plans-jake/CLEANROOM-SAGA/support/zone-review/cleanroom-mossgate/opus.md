# Zone review: Mossgate Hollow (clean room), opus draft

> Written by: Claude (opus reviewer, blind)

- **Zone:** Mossgate Hollow
- **Side:** cleanroom
- **Repo:** `/Users/raynos/projects/game-demos/mossgate-clean-room`
- **SHA:** `3fa7f64919a847b1077499d4aa4972a02abca252` (`origin/main`,
  `HEAD` level with it, `git status -sb` clean: `## main...origin/main`)
- **Author:** opus
- **Date:** 2026-12-01
- **Scratch:** `tmp/zone-review/mossgate-cleanroom-opus/` (captures in
  `shots/`; paths below are relative to it unless they start `media/`,
  which means the zone's own `docs/media/`)

## How it was run

- `git archive <sha>` into `src/`, `node_modules` linked to the repo's.
- `npx vite build --outDir ../dist`: worked (281 ms, one chunk-size
  warning).
- `npx vite preview --port 5300 --strictPort`: worked, but the server
  and the `agent-browser` session were killed from outside twice during
  the run (the machine is shared; each time the page went to
  `about:blank`, the port went dead, and the browser profile and its
  save were wiped). After that I served `dist/` with a tiny node static
  server on 5300 (`zr-serve.mjs`), kept a copy of the save in
  `save.json` (`snap.sh`, `boot.sh`), and carried on. None of the
  resets were the game's fault.
- Browser: `agent-browser --session zr-mossgate-cleanroom-opus`, phone
  portrait 402×874 (DPR 2), phone landscape 874×402, desktop 1440×900
  with `?hud=desktop`.
- Input: keyboard events on `window` (WASD, E, R, M, B, C, J, Esc,
  digits) and touch `PointerEvent`s on the HUD's own buttons and
  dialogue options, the way a phone tap lands. Real CDP mouse clicks on
  dialogue options did nothing in headless because the canvas held
  pointer lock; the game does release the lock when a window opens, so
  I do not count that as a bug.
- Bots: the zone's own `tools/walk.js` (A* over the real colliders,
  hero made invulnerable while it walks) for walks between fights.
- Boosts: the zone's media adapter `tools/media/adapter.js`
  (`story()`, `place()`, `spawn()`) staged the save at later chapters
  and levels, placed the hero, and spawned band foes, the elite and the
  boss. Every fight after that was played for real (hero mortal,
  attacks and dodges through the HUD buttons, honey cakes on 1).

## What was played

- **First 15 minutes by hand** in portrait, from a fresh save: Wren
  Tallow, First Light (three Hollow braziers), chapter complete, The
  Meadow Wakes, out the south gate, Dewfall Meadow, the Ford, killed by
  Old Gulper (L10 elite) at level 1, woke at the Shrine Brazier, back
  out to the Archery Green. The browser reset there; I staged The
  Meadow Wakes again (same state) and played on: mossling and burrback
  packs, Stile and Millpond braziers, the pack, character, quest and
  map windows, Marigold's cart (bought a cake, opened Sell). About 14
  minutes of game clock in all, in three stretches.
- **One fight per band** (all real, staged level): 1–3 mosslings and
  burrbacks at L1–2; 4–6 snuffers and Snipwick (L6 elite) at L5; 7–9
  marsh wisps at L8 (the Walking Hill strode past mid-fight); 10–12
  Cobble and Pebble Pelter at L11; 13–15 Tor Ram and Gale Crow at L14;
  16–18 Stone Warden and Barrow Bogle at L17.
- **Elite:** Mother Brindle (L7 gate elite) at L7: she killed me.
- **Boss:** Old Hush (L20 final boss) at L20 in the Cold Hearth: he
  killed me after about 25 s; my button-mashing took about a tenth of
  his 9,720 HP.
- **Screens:** title, (no) loading screen, minimap, map (over and
  under tabs), character, pack, quests, dialogue, shop (buy, sell), in
  portrait, landscape and desktop. There is no chat.
- **Media read:** `media/golden/` (18), `media/features/` (12 of 23),
  `media/combat/` (12 of 34), as contact sheets in
  `shots/60-golden-a.jpg`, `shots/60-golden-b.jpg`,
  `shots/61-features.jpg`, `shots/62-combat.jpg`.

## Scores

Every criterion: score, strength, weakness, evidence.

### G: Graphics

**G1 Look and feel: 5.** Strength: it has a real storybook voice. The
title over the misty Hollow, warm low sun, bunting on the Archery
Green with a beacon tower on the far hill, and the fire that wakes the
grass read as one cosy low-poly toon world. Weakness: it is a plain
kit, not Ni no Kuni. Awake grass goes a flat acid lime, the asleep mist
washes everything beige or grey, and many frames are a big blank green
slope with a few lollipop trees; no wow from the first frame of play.
Evidence: `shots/06-title-p.png`, `shots/30-green-lit.png`,
`shots/17-lit-gate.png`, `shots/60-golden-a.jpg`.

**G2 Detail of the zone: 4.** Strength: the grass is dense and moves,
the Hollow has lamps, washing lines, a painted cart, turf roofs and
window boxes, and the caves get mushrooms and glowworm specks.
Weakness: away from the Hollow the dressing thins out fast. Walls are
plain tan cuboids, cliff faces are pale banded slabs, the Thornring is
a field of plain cylinders, and cave floors (Cold Hearth, mill) are
flat untextured planes. Evidence: `shots/17-lit-gate.png`,
`shots/27-ford-look.png`, `media/golden/12-thornring.jpg`,
`media/golden/17-cold-hearth.jpg`.

**G3 Light and image: 5.** Strength: a working 26-minute day with
dawn, dusk and night, sun shadows, fog, and the "morning spreads" grade
that warms the ground around every lit fire. Weakness: shading is flat
and the fog is heavy and milky, so depth reads poorly and the asleep
zone looks washed out rather than misty and lit. No contact shadow or
AO to seat props. Evidence: `shots/16-lit-pond.png`,
`shots/23-road-south.png`, `media/features/day-night.jpg`.

**G4 Composition: 4.** Strength: some views are framed well: the
Archery Green toward the beacon, the Hollow from the pond, the title
lens. Weakness: the play camera is too close in portrait, so the hero
fills the middle and hides whoever you talk to or fight (Wren, Old
Hush, Brindle, every mossling). The camera sinks into tree trunks, and
dialogue never frames the speaker. Evidence: `shots/08-wren.png`,
`shots/09-talk-wren.png`, `shots/53-oldhush.jpg`,
`shots/52-a.jpg` (frame 3).

**G5 Biomes look distinct: 6.** Strength: under the hills each place
has its own colour key (orange mushroom market, blue glowworm caves,
root halls, the drowned places), and above, the thicket's dark crowns,
the pale quarry and the bog's water read differently. Weakness: the
surface biomes share one green and one grass; meadow, downs and ridge
blur together at a glance, and the downs' "barrow" read is weak.
Evidence: `shots/60-golden-b.jpg`, `shots/50-band-4-6.jpg`,
`shots/52-a.jpg`.

**G6 Effects: 6.** Strength: the toon flames are the best asset in
the game, and hits get sparks, damage numbers, xp pops and orange
ground telegraphs; the death fade and the damage vignette work.
Weakness: rain streaks are thin (the media index says so), the hit
flash is a crude full-body red tint, and the "morning breaks" moment is
a colour wash more than an effect. Evidence: `shots/16-lit-pond.png`,
`shots/35-fight-board.jpg`, `shots/50-band-4-6.jpg` (frame 4),
`media/combat/cobble-pelter.jpg`.

### W: Good zone, good content, good world

**W1 First five minutes: 5.** Strength: the hook is lovely: Wren's
dry lines ("the sun never comes up"), a flame in your cupped hands, a
timer on your staff, and three braziers that visibly wake the yard, all
inside four minutes. Weakness: chapter two's waypoint points at the
South Gate, which sits in the L16–18 Barrow Downs, not at the meadow
braziers; I followed it there at level 1. The Ford brazier the quest
needs sits next to Old Gulper (L10 elite), who killed me on approach.
Evidence: `shots/11-accept.png`, `shots/16-lit-pond.png`,
`shots/23-road-south.png`, `shots/24-map-p.png`; quest step `where:
'gate_south'` in `src/sim/quests/content/main.ts`.

**W2 Zone depth: 6.** Strength: a lot of zone: six surface regions
and eight under-hill places, 55 fires, 13 courses, 3 mini dungeons, a
wave arena and levels 1–20 across six bands. Weakness: I walked the
meadow, thicket, bog edge and Hollow; the rest I saw through staged
fights and media, and much of what I crossed was empty slope. Capped:
not all of it played. Evidence: `shots/41-char-p.png` (fires 4 of 55),
`shots/43-map-d.png`, `media/README.md`.

**W3 Zone quests: 7.** Strength: a 13-chapter main quest with steps,
summaries and rewards, and real side content: Granny Teasel alone
offered eight named side quests. The writing has charm throughout.
Weakness: I finished one chapter and part of a second; I did not see a
side quest through. Evidence: `shots/40-screens-p.jpg`,
`shots/81-talk-d.png`, `shots/21-chapter-complete.png`.

**W4 Zone enemies: 7.** Strength: two kinds per band in every band,
under-hill kin, a rare for each (Silverquill and Goldcap Mossling met
in play), five gate elites and six roaming ones; Brindle at her own
level is a real soft gate. Weakness: under-hill kin are palette swaps
of surface shapes (gloomling, mudlurk, hushling), and the Ford elite
blocks a level-1 objective. Evidence: `shots/33-fight-board.jpg`,
`shots/50-band-4-6.jpg`, `shots/52-a.jpg`, `shots/53-brindle.jpg`,
`src/src/data/roster.ts`.

**W5 Special bosses: 5.** Strength: Old Hush is a proper final boss:
huge, candle-hatted, barks on entry, a boss bar, telegraph floors and
adds; three dungeon bosses and the Thorn Queen exist with barks.
Weakness: I fought Old Hush in a flat grey cave, not a set piece, and
lost; Gulper fights you by accident on the main path. Not played to a
win, so capped. Evidence: `shots/53-oldhush.jpg`,
`media/combat/boss-sleeperking.jpg`, `media/combat/boss-foreman.jpg`.

**W6 Combat activities: 5.** Strength: the Thornring (five waves,
three rings, thorns close in), snuffer raids, a bounty board with joke
titles and a trophy wall. Weakness: I saw the bounty board and earned
titles, but did not run the Thornring or a bounty; media only. Capped.
Evidence: `media/features/thornring.jpg`, `shots/33-fight-board.jpg`
(title toasts).

**W7 Non-combat activities: 6.** Strength: 13 timed courses over and
under (crag, millrace, toadstool drop, updraft hall, rafts), a glide,
a boar to ride and the Walking Hill to climb; I met the Walking Hill
and the Millrace prompt live. Weakness: I did not finish a course, a
glide or a ride myself; media only. Capped. Evidence:
`shots/50-band-7-9.jpg`, `shots/51-walking-hill-1.png`,
`shots/61-features.jpg`.

**W8 Exploring pays: 5.** Strength: discovery banners with xp land
often, "mossy coffers" sit on hills and hedges, and treasures (30
bottled dewdrops, glowstones) trade with the moss spirit. Weakness: I
did not open a coffer; the treasure list is a counter, and nothing I
found was hinted. Evidence: `shots/40-screens-p.jpg` (Treasures),
interact list of meadow coffers in my log.

**W9 Density and flow: 7.** Strength: a notice every 15–40 s in the
opening (places, folk, a rain happening, an elite's bark), an
interaction about every minute, and a payoff inside four minutes.
Weakness: once out of the Hollow the gaps between things widen, and
much of the "noise" is repeated toasts. See the table below. Evidence:
`shots/07-start.png` to `shots/36-mill.png`.

**W10 Built well: 4.** Strength: the roads read, the walker bot passes
every leg (the zone's own QA), and climbing up most slopes works.
Weakness: walking a straight line I snagged on the Hollow yard wall,
on a cliff under the Ford Brazier (the brazier sits on a ledge between
a 262 m top and a 245 m foot) and under the Archery Green bank; the
Long Stair is 51° by the zone's own note. Evidence:
`shots/22-leaving-hollow.png`, `shots/27-ford-look.png`,
`shots/29-green.png`, `NEXT.md` "Known rough edges".

**W11 Happenings: 7.** Strength: things start without you: rain at
the shrine, the Walking Hill, snuffers putting your braziers out (a
real fail branch, with toasts), Mistfall, the stampede, the Thornring
timer. Weakness: the signal from afar is weak: a toast, not a column
of smoke or a sound you can follow, and three snuffer toasts at once
pile up. Evidence: `shots/50-band-4-6.jpg`, `shots/50-band-7-9.jpg`,
`shots/35-fight-board.jpg`.

**W12 Pillars and signature: 7.** Strength: "light wakes the land" is
real: every fire you light greens the ground, opens flowers and moves a
"the morning" meter, and your staff's flame is a timer you refuel at
fires. Weakness: the land waking is a ground tint, not mist visibly
rolling back; the signature beats (Morning Breaks, the long drift) live
in media, not my play. Evidence: `shots/15-light-2s.png`,
`shots/16-lit-pond.png`, `shots/41-char-d.png` (The morning 86%),
`media/features/morning-breaks.jpg`.

### M: Good and fun MMO

**M1 Feels alive: 3.** Strength: folk stand at their jobs, fidget and
turn to you; spirits live in the Hollow; the world runs happenings.
Weakness: nobody walks a routine, there are no other adventurers or
ghosts, and no chat at all; the Hollow feels like a diorama of
standing NPCs. Evidence: `shots/08-wren.png`, `shots/80-explore-d.png`,
`src/src/game/folk.ts` header.

**M2 Levels and bands: 7.** Strength: levels come from kills, every
region banners its band ("LEVELS 1–3 Dewfall Meadow"), nameplates
carry levels, and Old Ashby shows a grey "!" with "levels 13–20" while
Wren's is yellow. Weakness: I did not see con colours on nameplates,
and the band map is not on the map; the NEXT file admits five chapter
gates where you arrive one level short. Evidence: `shots/08-wren.png`,
`shots/23-road-south.png`, `shots/33-fight-board.jpg`.

**M3 A hub: 8.** Strength: three tiered givers, a pedlar, a charcoal
burner, a weaver, a stable, an inn with a trophy wall, a bounty board
and a moss spirit trader, all in one walled yard round a pond.
Weakness: it is small and static, and the hub's folk are hidden behind
the hero when you talk to them. Evidence: `shots/24-map-p.png`,
`shots/44-shop-p.png`, `shots/81-talk-d.png`.

**M4 Quests, chat, shops as systems: 6.** Strength: accept, track,
untrack, turn in, talk and buy and sell all work and feel finished.
Weakness: there is no chat system of any kind. Evidence:
`shots/11-accept.png`, `shots/21-chapter-complete.png`,
`shots/45-shop-sell-p.png`; no "chat" in `src/src/ui/`.

**M5 Loot and economy: 6.** Strength: brass acorns from kills,
oddments to sell, cakes to buy, weapons unlocked by level, kiln tiers,
and death costs acorns (24 at L7, 182 at L20), which is a real sink.
Weakness: by the late staged saves acorns pile into thousands with
little to spend on; loot is mostly acorns and grey oddments. Evidence:
`shots/35-fight-board.jpg` (loot lines), `shots/44-shop-p.png`, event
log "The mending cost 182 acorns".

**M6 Core loop: 6.** Strength: fight, acorns and xp, level, buy the
next weapon, go to the next band; a chapter ends on a reward card.
Weakness: I could not feel a 15-minute payoff past chapter one, and
the zone's own notes say quest-only play arrives under-levelled at five
gates. Evidence: `shots/21-chapter-complete.png`, `NEXT.md`.

**M7 Combat is fun: 6.** Strength: fair by design (two melee tokens),
wind-up states, orange ground telegraphs, stagger and poise, and
elites that can kill you; damage numbers and sparks land. Weakness:
the camera puts the hero over the target, a button-masher beats every
normal band, and floating wisps are out of reach of melee with no lock
or assist. Evidence: `shots/50-band-4-6.jpg`, `shots/50-band-7-9.jpg`,
`shots/53-oldhush.jpg`, `TUNING.maxMeleeTokens = 2` in
`src/src/game/combat/world.ts`.

**M8 Movement and mounts: 6.** Strength: about 6 m/s on foot (140 m in
23 s), climbing, ropes, a glide and a boar; it feels quick enough
across the meadow. Weakness: steep slopes and walls stop you dead, and
I rode and glided only in media. Evidence: my walk timings,
`media/features/boar-ride.jpg`, `media/features/glide-ridge.jpg`.

**M9 Camera controls: 6.** Strength: D35 is met: drawing the bow (R)
eases into first person in about 0.4 s and holstering returns to third
person. Weakness: on desktop right-click is the heavy attack, not an
aim toggle; the third-person boom is too close in portrait. Evidence:
`shots/84-fp-bow-d.png`, `media/combat/longbow-shot.jpg`,
`src/src/game/input.ts` (button 2 is heavy).

**M10 Audio: 7 (coverage).** Strength: a generative folk score with a
mode per zone, layers for under the hills, the hub, combat and bosses,
ambience beds with birds, owls, frogs and drips, about 86 SFX and
stingers. Weakness: I could not hear it; the sound itself is `?` until
Jake listens. Evidence: `src/src/audio/music.ts`, `ambience.ts`,
`sfx-*.ts`.

**M11 World systems and return: 7.** Strength: day and night, rain,
Mistfall, 55 fires to light, course personal bests and medals,
bounties and titles, collectibles: more than three reasons to return.
Weakness: no resets or async presence; return is all solo completion.
Evidence: `shots/41-char-d.png`, `media/features/day-night.jpg`,
`src/src/data/roster.ts` (course medals).

**M12 Verdict: 5.** Strength: the writing and the lamplighter idea
made me want to see the next chapter. Weakness: I lost to the boss, the
world between set pieces is thin and the camera fights you; I would
play another zone for the charm, not the play. Evidence: the whole
play log above.

### A: Well animated, well detailed

**A1 Main character model: 6.** Strength: a cute toon lamplighter with
a ginger tuft, cape, satchel and boots; the held weapon (staff, axe,
bow, billhooks) shows. Weakness: from behind, where you see it most,
the hair reads as a big orange gourd that fills the screen; little
gear variety beyond the weapon. Evidence:
`shots/20-hollow-view-awake.png`,
`shots/07-start.png`, `shots/53-oldhush.jpg`.

**A2 Main character motion: 5.** Strength: runs, turns, climbs, rides,
glides and falls into a ragdoll on death. Weakness: stills only; it
stood dead still against walls and slopes, and clipped into Wren while
talking. Evidence: `shots/09-talk-wren.png`, `shots/50-band-10-12.jpg`,
`shots/53-brindle.jpg` (frame 5).

**A3 Combat animations: 5.** Strength: wide staff swings, a heavy,
dodge, hit-stop, sparks and big numbers. Weakness: the hurt reaction
is a flat red tint over the whole body, and the hero's own swing is
hidden behind the hero from the camera. Evidence:
`shots/35-fight-board.jpg`, `shots/50-band-4-6.jpg` (frame 4).

**A4 Enemy models: 6.** Strength: clear, charming silhouettes per kind:
mushroom-capped mosslings, spiny burrbacks, hooded snuffers with
candle-snuffer hats, rock cobbles, menhir wardens, sheet-ghost bogles;
Old Hush is a striking scale-up. Weakness: simple low-poly forms with
little surface detail, and the under-hill kin reuse surface shapes.
Evidence: `shots/35-fight-board.jpg`, `shots/52-a.jpg`,
`shots/53-oldhush.jpg`.

**A5 Enemy animations: 5.** Strength: idle, wander, alert, strafe,
wind-up, attack, recover, stagger and flee states all ran in my fights,
with telegraph floors. Weakness: from stills I could not judge weight,
and deaths are a quick vanish. Evidence: fight logs (state lists),
`shots/52-a.jpg`.

**A6 NPC models: 5.** Strength: Wren's wide hat, Old Ashby's white
beard, the moss spirit Tuft, readable nameplates with roles. Weakness:
small, plain figures built from the hero's kit; at play distance they
blur together. Evidence: `shots/08-wren.png`,
`media/features/rain-at-the-shrine.jpg`.

**A7 NPC animations: 4.** Strength: breathing, fidgeting, turning to
look and to face you. Weakness: no routines, no talk gestures I could
see, and the dialogue camera does not show them at all. Evidence:
`shots/09-talk-wren.png`, `src/src/game/folk.ts`.

**A8 Mounts and creatures: 6.** Strength: the boar to ride, the
Walking Hill (a moss-backed spirit striding the east), the little wet
spirit at the shrine; all on style. Weakness: I did not ride; the
boar and spirits are as simple as the rest. Evidence:
`shots/50-band-7-9.jpg`, `media/features/boar-ride.jpg`,
`media/features/walking-hill.jpg`.

### U: UI and HUD

**U1 Title screen: 7.** Strength: big storybook serif over the live
Hollow at dawn, "A lamplighter's morning", "Tap to begin" or "Tap to
carry on"; it sets the tone. Weakness: the first frame of boot is a
broken upside-down render of the world, reproduced twice. Evidence:
`shots/06-title-p.png`, `shots/90-boot.jpg`, `shots/04-load-250ms.png`.

**U2 Loading screen: 1.** Strength: the world builds in about 1.4 s,
so the wait is short. Weakness: there is no loading screen: a dark
page, then the glitched upside-down frame, then the title. Evidence:
`shots/04-load-250ms.png`, `shots/90-boot.jpg`, console "world built
in 1385ms".

**U3 HUD minimal: 5.** Strength: the middle stays mostly clear, the
waypoint is one arrow, and the tracker is compact. Weakness: HP and
the xp bar are always on, five menu buttons are permanent, toasts stack
two or three deep (with duplicates of the same title), and loot lines
add a third channel. Evidence: `shots/07-start.png`,
`shots/36-mill.png`, `shots/33-fight-board.jpg`.

**U4 HUD on the phone: ?.** Per the rubric anchor, touch feel is
unmeasured. Notes from emulation: portrait has a floating stick bottom
left and six thumb buttons bottom right (attack the large one, about
17 % of width), a menu row of five at top left, HP top left, minimap
and tracker top right; landscape follows Genshin (stick left, buttons
right, HP bottom centre) and is clean. Overlap seen: in portrait the
toast stack runs into the tracker text. Evidence: `shots/36-mill.png`,
`shots/72-landscape.jpg`, `shots/16-lit-pond.png`.

**U5 HUD on desktop: 5.** Strength: an action bar with key badges
(LMB, RMB, Q, R, Space, Shift, 1, 2), minimap, tracker and a log
panel. Weakness: not a full MMO HUD: no chat, no target frame, small
type at 1440×900, and the log keeps a stale "Find Wren Tallow" hint at
chapter five. Evidence: `shots/80-explore-d.png`,
`shots/84-fp-bow-d.png`.

**U6 Minimap: 7.** Strength: round, readable, with fires (lit and
cold), folk, places, foes as red dots, roads and water, and the region
name under it. Weakness: it does not mark the next goal on its rim,
and over the downs it greys out. Evidence: `shots/30-green-lit.png`,
`shots/23-road-south.png`.

**U7 Zone map: 6.** Strength: parchment map with a legend, lit and
cold fires, folk, courses, your goal, zoom, a woken-area glow and over
and under tabs. Weakness: no region names or level bands on the map,
so you cannot plan a route by band, and the goal pin pointed into the
L16 downs. Single-zone clean room, capped at 8. Evidence:
`shots/24-map-p.png`, `shots/43-map-d.png`, `shots/72-landscape.jpg`.

**U8 Character and inventory: 7.** Strength: clear parchment windows:
slot grid with item cards, sell price, use button, titles, the morning
meter and a full stat sheet. Weakness: no hero model or gear doll on
the character screen; the desktop windows are small for the screen.
Evidence: `shots/40-screens-p.jpg`, `shots/41-char-d.png`.

**U9 Quest HUD and log: 6.** Strength: the log is excellent: chapters,
percent, step, objectives with counts, rewards, track and untrack. The
tracker is clear. Weakness: the waypoint for The Meadow Wakes points
at the South Gate in the wrong band, and an area goal points at the
pond's middle rather than the brazier. Evidence:
`shots/40-screens-p.jpg`, `shots/23-road-south.png`,
`shots/13-brazier.png`.

**U10 Chat and shop UI: 4.** Strength: the shop is quick and clear:
Buy and Sell tabs, level locks shown, tap to sell one, hold to sell a
stack. Weakness: chat does not exist. Evidence: `shots/44-shop-p.png`,
`shots/45-shop-sell-p.png`.

**U11 Hints once, no dev chrome: 6.** Strength: no dev chrome for
players; the stick hint is light. Weakness: on desktop the opening
hint line ("Find Wren Tallow by the hearth. WASD walk...") stays in the
log for good, long after it is true. Evidence: `shots/80-explore-d.png`,
`shots/84-fp-bow-d.png`.

### P: Polished and detailed, no slop

**P1 No placeholder: 5.** Strength: no grid floors, stencils or grey
boxes; everything is coloured and on style. Weakness: plain blocks do
stand-in work: the yard walls, the Thornring stones, the quarry
steps, the flat cave floors. Evidence: `shots/17-lit-gate.png`,
`media/golden/12-thornring.jpg`, `media/golden/09-giant.jpg`.

**P2 No slop: 5.** Strength: one style end to end, and the UI is
consistent and well made. Weakness: the lime grass after waking, the
milky mist, overlapping toasts and the camera's habit of hiding the
action read as unfinished. Evidence: `shots/36-mill.png`,
`shots/17-lit-gate.png`.

**P3 Holds up in a 360° orbit: 4.** Strength: from the hubs and paths
it holds. Weakness: turn off the road and you meet blank banded cliffs
and bare slopes; the camera passes into trunks and cliff faces.
Evidence: `shots/27-ford-look.png`, `shots/26-ford-lit.png`,
`shots/52-a.jpg` (frame 3).

**P4 Physics: 5.** Strength: slopes, climbing, swimming and knockback
work; nothing floated. Weakness: the hero clips into Wren in
conversation, stops dead on walls, and there is no fall damage (the
quarry jump is the fastest way down, per the zone's notes). Evidence:
`shots/09-talk-wren.png`, `shots/22-leaving-hollow.png`, `NEXT.md`.

**P5 Stability: 6.** Strength: no page errors in the console over the
whole run, no soft locks, deaths always woke me at a fire. Weakness:
the upside-down first frame on every boot. Evidence:
`shots/90-boot.jpg`, `agent-browser errors` empty.

**P6 Frame rate: ?.** Headless Chrome on the shared Mac, portrait
402×874,
in the Hollow: median frame 16.4 ms, p95 21.4 ms, max 23.7 ms; 446
draw calls, 1.33 M triangles, 793 geometries, 60 textures, 136 MB JS
heap; the frame-time governor had dropped pixel ratio to 1. No
in-game perf overlay. Not the phone.

**P7 Sanity check of done: 5.** Strength: death and restart work
(twice: "You wake by the Pondside Brazier. The mending cost 24
acorns."), and an epilogue scene fires when The Last Ember completes.
Weakness: I did not beat Old Hush or reach the end myself; the
zone's own run to the boss (`tools/play.sh --walk`, 129 legs) uses an
invulnerable hero, by its own note. No "zone complete" card, only a
dialogue. Evidence: `shots/53-brindle.jpg`, `shots/53-oldhush.jpg`,
`NEXT.md`, `src/src/game/trials.ts` (EPILOGUE_DIALOGUE).

## Category scores

| Category                     | Score | ? count |
|------------------------------|------:|--------:|
| G Graphics                   |  5.00 |       0 |
| W Zone, content, world       |  5.92 |       0 |
| M Good and fun MMO           |  6.08 |       0 |
| A Animated and detailed      |  5.25 |       0 |
| U UI and HUD                 |  5.40 |       1 |
| P Polished, no slop          |  5.00 |       1 |
| **Overall**                  |  5.44 |       2 |

## W9 timings

Game clock in seconds, first stretch from a fresh save (tool pauses
are inside the clock, so gaps run long). Stretch 2 is the staged
Meadow Wakes after the browser reset.

| t    | What                                         | Kind         |
|-----:|----------------------------------------------|--------------|
|   50 | Hollow at first light, marker to Wren        | notice       |
|   65 | Discovered The Yard; Wren and Old Ashby      | notice       |
|   80 | Talk to Wren, take the first flame           | interaction  |
|  176 | Pondside Brazier lit, the ground wakes       | interaction  |
|  218 | Gate Brazier lit                             | interaction  |
|  231 | Shrine Brazier; Tuft; "mist slides off"      | set piece    |
|  255 | Kettle and Wick; chapter complete card       | interaction  |
|  284 | Discovered Bounty Board                      | notice       |
|  303 | Dewfall Meadow, "LEVELS 1–3" banner          | notice       |
|  316 | Discovered The Boar Run                      | notice       |
|  322 | Barrow Downs, L16–18 (wrong way, waypoint)   | notice       |
|  412 | Discovered The Ford                          | notice       |
|  471 | Old Gulper's bark and boss bar               | notice       |
|  481 | Killed; wake at the Shrine Brazier           | interaction  |
|  505 | Discovered Bryony's Stable                   | notice       |
|  685 | Discovered The Archery Green, brazier lit    | interaction  |
| s2 70 | Rain at the shrine (happening)               | notice       |
| s2 84 | Mossling pack fight; title "Lawn Botherer"   | interaction  |
| s2 114 | Burrbacks; title "Prickle Picker"           | interaction  |
| s2 124 | Stile Brazier lit                           | interaction  |
| s2 139 | Millpond Brazier lit                        | interaction  |

About 14 minutes in all: a notice roughly every 25–40 s in the
Hollow, wider gaps (60–90 s) out on the meadow; an interaction about
every 60–90 s; a set piece at four minutes (the Hollow waking) and the
Walking Hill seen in a later fight. It ebbs and flows, but the first
set piece is small.

## Top five strengths

1. The lamplighter pillar works in play: fires you light warm and
   flower the ground, your staff's flame is a timer you refuel, and a
   "morning" meter tracks the land waking.
2. Writing and UI craft: witty, warm dialogue, and parchment windows
   (quests, pack, character, shop, map) that are clear and finished.
3. A full MMO skeleton: levels 1–20 in six bands, two kinds per band
   with rares, gate and roaming elites, three dungeon bosses, a final
   boss, a real hub with tiered givers and vendors.
4. Happenings with fail branches: snuffers put out your braziers, the
   Walking Hill strides past, rain at the shrine, Mistfall.
5. D35 met: the bow draws into first person and holsters back to
   third, smoothly; landscape HUD is clean and Genshin-like.

## Top ten gaps

Ranked by how much fixing each would raise W and M.

1. **Waypoints and band placement.** The Meadow Wakes points at the
   South Gate in the L16–18 downs; the Ford Brazier sits under a L10
   elite. Point area goals at the nearest open objective and move the
   brazier off Gulper's leash (W1, W5, U9, M2).
2. **Camera.** Pull the portrait boom out and up, shift the hero off
   centre, frame the speaker in dialogue and the target in fights
   (G4, M7, A3, A6, A7).
3. **No chat and no other people.** Add WoW-style chat, NPC
   routines, ghosts or other adventurers (M1, M4, U10).
4. **Thin world between landmarks.** Dress the bare slopes, cliffs,
   walls and cave floors; give each surface biome its own ground and
   palette (G1, G2, G5, P1, P3, W2).
5. **Traversal snags.** Walls and ledges that stop you dead, braziers
   on cliff lips, 51° stairs (W10, M8, P4).
6. **Combat depth.** A button-masher beats every normal band; add
   target lock or assist for floaters, hit reactions with weight, and
   make the boss a set piece in a dressed arena (M7, W5, A3).
7. **HUD noise.** HP only in combat, collapse menu buttons, one toast
   slot, no duplicate title toasts, keep toasts off the tracker (U3,
   U4).
8. **Loading screen and boot glitch.** Add a detailed loading card and
   hide the canvas until the title camera is set (U2, P5).
9. **Desktop HUD.** Chat panel, target frame, larger type, drop the
   stale hint line (U5, U11).
10. **A "zone complete" moment.** A card or cinematic after the Last
    Ember, not only a dialogue (P7, M6).

## Fix first

- **U2 loading screen: 1.** Missing; a dark page then the
  upside-down frame (`shots/90-boot.jpg`).
- **Broken mechanic: the chapter-two waypoint** sends a level-1 hero
  into the L16–18 Barrow Downs (`where: 'gate_south'`).
- **Broken placement: the Ford Brazier**, a level-1 objective inside
  a L10 elite's leash; it killed me on approach.
- **Boot frame:** the upside-down render before the title (P5).

## Verdict

Mossgate Hollow has a real heart: a funny, warm lamplighter story, a
signature mechanic that works in play, finished parchment UI, and an
MMO skeleton (bands, elites, hub, bosses, courses, happenings) that is
more complete than most. It is not yet a fun MMO zone at the bar. The
world between landmarks is a plain low-poly kit of bare green slopes,
block walls and flat cave floors; the camera sits so close that the
hero hides every NPC and enemy; the opening quest sends a level-1
player into the level-16 downs and past a level-10 elite; and there is
no chat, no one else in the world and no loading screen. Fix the
waypoints, the camera and the dressing between set pieces, and the
charm it already has would carry it a long way.

```json
{"zone": "Mossgate Hollow", "side": "cleanroom",
 "sha": "3fa7f64919a847b1077499d4aa4972a02abca252", "author": "opus",
 "scores": {"G1": 5, "G2": 4, "G3": 5, "G4": 4, "G5": 6, "G6": 6,
 "W1": 5, "W2": 6, "W3": 7, "W4": 7, "W5": 5, "W6": 5, "W7": 6,
 "W8": 5, "W9": 7, "W10": 4, "W11": 7, "W12": 7,
 "M1": 3, "M2": 7, "M3": 8, "M4": 6, "M5": 6, "M6": 6, "M7": 6,
 "M8": 6, "M9": 6, "M10": 7, "M11": 7, "M12": 5,
 "A1": 6, "A2": 5, "A3": 5, "A4": 6, "A5": 5, "A6": 5, "A7": 4,
 "A8": 6,
 "U1": 7, "U2": 1, "U3": 5, "U4": null, "U5": 5, "U6": 7, "U7": 6,
 "U8": 7, "U9": 6, "U10": 4, "U11": 6,
 "P1": 5, "P2": 5, "P3": 4, "P4": 5, "P5": 6, "P6": null, "P7": 5}}
```
