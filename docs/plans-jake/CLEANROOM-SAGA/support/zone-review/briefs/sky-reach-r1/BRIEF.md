# Round-1 brief: Sky Reach

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Sky Reach (clean room), slug `sky-reach`, repo
  `~/projects/game-demos/sky-reach-clean-room`
- **Review:** the merged round-1 review at room SHA
  `7dfbbcf8ca594e8c840821921ae095557d98b773` (the room has not changed
  since)
- **Scores:** overall 5.8 (5.84). G 6.3, W 6.5, M 5.5, A 5.9, U 5.5,
  P 5.3 (U4 and P6 `?`)
- **Weakest categories:** P 5.3, then M 5.5 and U 5.5, then A 5.9.
  Lowest rows: U2 0; M1, M7, M11, A7, U3, U10, P4, P7 at 4.
- **Author:** merged
- **Date:** 2026-12-05

Sky Reach's strength is its traversal and its sky: the board, wind
rivers, vents, the dive you catch, riding Old Mossback, a storybook
golden hour, and a Kitewick hub with near-shipping menus. Its problem
is that a fresh player rarely gets there: the opening is hostile and
ends on a grind short of the board, the edges punish, fights can't be
read, the town stands still and the HUD is busy. The fix-first list
clears what is broken; the five borrows put flight in the first
minutes, make fights fair and readable, wake Kitewick up, make edges
and the camera hold, and quiet the HUD.

## 1. Fix first

Everything here is broken or unfair today. Do it before new work and
check each on a fresh save with no dev help.

1. **There is no loading screen.** A cold open shows a flat peach page
   until the title. Build a loading card: a painted view of a Reach
   landmark (Kitewick under the overhanging isle, or Westgate through
   the bridge ropes) in the game's palette, the Sky Reach name, one
   lore line, a rotating tip (at least 6, one every 4 s, in player
   words) and a progress bar with 3 to 5 named stages tied to real
   loading work, in the zone's voice ("Raising the islands",
   "Stringing the bridges", "Waking the wind"). It hands straight to
   the title camera. **Check:** on a throttled cold load, portrait and
   landscape, the card is up within 0.3 s of first paint and stays
   until the title; the bar moves through every stage; on a fast load
   the title takes over as soon as it is ready.
2. **The first road kills a level-1 hero.** Four Cragrams converge at
   the Westgate gate, and Zephyrlings blow a melee-only hero off the
   rope bridges to Orchard Steps and Kitewick. Give the spawn and each
   bridge approach safe ground; make the first ram a single-foe fight
   with room to dodge; on the road isles let only one foe attack at
   once and no pack exceed two; keep flyers' attacks clear of both
   bridge decks. **Check:** a careless attack-only bot, five fresh
   runs from Begin to Kitewick with the starter fan: no deaths, no
   falls from a bridge, never more than one attacker at once.
3. **The windglass step stalls.** Gathering 5 windglass from flyers
   ended at 2 of 5 after about 15 minutes in every run: flyers are hard
   to hit at level 2 and often die over the void. A shard from a flyer
   killed over open sky drifts to the nearest ground (or straight to
   the hero within 15 m); 5 come from at most 8 kills; some also lie on
   the hunting shelf as glinting pickups. Teach the jump strike once on
   safe ground at the step's start; put the gust lesson where the gust
   works; point the marker at the nearest good shelf, not back across
   the sky. **Check:** three fresh runs finish the step in 5 minutes or
   less from the moment it is given, with the starter fan and no dev
   grants.
4. **An elite waits on the level-2 route.** Old Butterhorn (elite,
   level 4) stands at the Goatfell landing of the Kitewick gust vent
   and kills a level-2 player who follows the marker. Move him at
   least 40 m off the marked route to a visible spur with its own
   approach, and keep 20 m of the landing clear. **Check:** take the
   vent three times at level 2 and reach the next leg with no elite
   pull; walk onto the spur on purpose and he still engages.
5. **Ledge gunners shoot from out of reach.** Gull gunners and the
   Deadeye rare on high ledges in the Gale Heights killed a level-10
   hero who had neither a shot nor a way up. Give each such ledge cover
   on the approach and either a walkable flank or a clear firing angle
   from that cover, or have the gunner glide down to fight after 5 s.
   **Check:** at each gunner ledge, show one melee flank and one ranged
   answer from cover with level-appropriate gear.
6. **A save on Old Mossback loads below the world.** Loading a save on
   the whale's moving shrine dropped the hero under the world in a dive
   and charged 113 marks. A save on anything that moves (Mossback, the
   ferry, the Cinder Gull) restores the hero on it at its current
   place, or at the nearest fixed shrine, with no fee. **Check:** save
   on Mossback's back and reload at five points of his route: each time
   the hero stands on solid ground with marks, bag and quest unchanged.
7. **Routes that stop a player or the bot.** A flat-looking seam on
   the Storm Crown stops a straight walk to the Windheart, feet still
   running; the bot stalls about 90 s at the Sunken Belfry glide; the
   Gale Road's wind river runs through the meadow island; there is no
   marked way home from the Crown. Clear the seam, give the Belfry
   glide and the Gale Road's end a reachable landing, route the river
   clear, and mark a descent from the Crown (a down-river or glide
   chain to a broad shelf near the Gale Heights shrine). **Check:**
   walk across the Crown arena from each entry and in eight directions
   through its centre without a stop; take the Belfry glide, the Gale
   Road and the Crown descent three times each by normal inputs with no
   stall and no unmarked drop.
8. **Snags and bodies that pass through each other.** The balloon
   basket blocks Bartleby's front, the board snags on Kitewick's
   stalls, the hero clips into Tam and overlaps foes on knock-back, a
   Cragram stood on a pillar top mid-fight, and the sheathed glaive
   passes through the hero's head. **Check:** walk from Kitewick's dock
   to Bartleby along the marker and the talk prompt shows with no
   sidestep; ride a board-width path past the stalls; talk to Tam and
   trade hits beside a Cragram without bodies crossing; no foe stands
   on a pillar top; the glaive clears the head through run, jump and
   board turns.
9. **The Crown finale resets and drags.** The Crown has no rim, so one
   knock-back resets Captain Vane Harrow to full and costs the climb
   back; his first phase had 9,066 of 9,438 health after a full
   exchange; "Free Zephra" is tagged optional though Harrow stays
   untargetable until the three chain-locks break; Zephra and his
   hits wash out in light. Give the fighting floor a rim (low wall,
   rope rail or a wind curtain that throws her back once); a fall
   returns the hero to the arena in one updraft and the fight resumes
   in its current phase, never at full health; tune phase one to 60 to
   90 s for a level-12 hero with the shop's best gear; make the
   chain-lock step required, named in the tracker with a 0/3 count the
   moment Harrow withdraws. **Check:** a level-12 bot takes phase one
   in 60 to 90 s; a forced fall returns within 15 s with the phase
   kept; all three locks register and Harrow returns on the third;
   no "optional" tag shows.
10. **Pop-ups during fights.** Mossback Sings started during the Harrow
    fight and put its card mid-screen; the Talk prompt stayed
    mid-screen in a fight. No happening starts during a boss or elite
    fight (a due one waits until 30 s after it ends); Talk clears on
    leaving range or entering a fight. **Check:** start each boss fight
    with each happening due and none starts until it ends; pull a foe
    while Talk shows and the prompt clears.
11. **Desktop right-click aim is a hold.** Make it a toggle by default:
    one click raises the crossbow into first person and the sights
    stay up; the next lowers them. Keep hold as a setting. **Check:**
    click and release, still aimed after 5 s; click again, back to
    third person; the same after a menu closes; the setting switches
    to hold.
12. **The tracker loses the main quest and quest items are sellable.**
    Accepting a side quest drops the main step until re-tracked; the
    tracker once said "0/5" against the journal's "2/4"; the marker
    can jump to a far leg during a fall; the shop's Sell tab offers
    quest windglass. The main step keeps the tracker's top line, a side
    quest shows under it only when tracked, and tracker, waypoint and
    journal always agree; quest items never appear in a sell list.
    **Check:** accept three side quests in a row, fall and Continue:
    the main step stays on top and every count matches the journal;
    with windglass held, it is absent from every Sell tab and horns
    still sell.
13. **Landscape HUD overlaps.** In landscape the waypoint sits over the
    health bar and a crowded fight puts names over the tracker; long
    tracker lines thin out over bright sky. **Check:** the longest
    tracked line over a bright-sky bridge view and a crowded landscape
    fight: every line readable on a soft backing, nothing over the
    vitals.
14. **No clean run from level 1 to victory.** The only full run died
    about ten times, needed five dev tonics and a hand-repaired save.
    After the items above, play a new game to "The winds return" with
    no dev grants and no save edits, earning all gear and healing in
    play, and write down its deaths and time; any place needing more
    than two tries is a balance fix before you finish. **Check:** one
    recorded run, new game to the victory card, zero grants and zero
    save edits; Continue works from a checkpoint and from victory.
    Repeat it after the five borrows.

## 2. Five borrows

Ranked by how much each lifts the weakest categories (P, M, U) and the
W and M rows. Build text stands alone; Source is for the record.

### Borrow 1. The sky in your hands by minute six

**Lifts:** W1 5 → 7, W9 5 → 7, M6 5 → 7, M12 5 → 6.

**Build:** Re-pace the first fifteen minutes around the zone's promise
so flight comes early and the session ends on a payoff: a set piece in
the first minute, another around minutes 5 to 7 and a third around
minutes 10 to 13; something new to see or hear every 20 to 40 s on the
marked route; a payoff at the end.

- **First minute: the wind is a road.** Before the first fight, Oda
  sends the hero over one short gap on a warm updraft she triggers and
  steers, along a visible run of streamers to a broad landing, with the
  cloud sea far below.
- **The board by minute six.** At the first hand-in in Kitewick, Tam
  lends a scuffed loaner board that rides wind rivers and updrafts.
  Its one new input is taught on a short cyan wind lane through two
  kite ribbons: a ten-second ride with Kitewick dropping away below
  and the next landing framed ahead. The windglass hunt then tunes the
  board to carry her on glow bridges, so glow bridges still gate the
  wider sky, but she has the zone's signature before any hunt.
- **Second set piece: catch the whale.** The first Mossback Sings
  starts within three minutes of the first board ride, with Old
  Mossback passing close behind Kitewick, so a fresh player can catch
  and ride him before minute 13.
- **Notices on the road.** Fill Westgate to Kitewick to Goatfell with
  small new things 20 to 40 s apart: a kite flock crossing, the
  ferry's horn, a glinting chime on a side rock, a fisher waving from a
  rim, a place banner, the balloon far off.
- **End on a payoff.** By 15 minutes the session reaches a hand-in, a
  level or a new verb (the glow-bridge tune, the first glow bridge),
  with a safe place to stop, never the middle of a hunt.

**Check:** three fresh runs by hand on a portrait phone screen, timed
on the game clock: first board ride at 6:00 or sooner; median gap
between new things 40 s or less, none over 90 s (count places,
characters and reveals; leave out tips, chat, loot lines and pauses);
an interaction every one to two minutes; at least three set pieces by
15:00; each run ends by 15:00 on a hand-in, a level or a new verb; at
most one death in the first five minutes.

**Source:** Mossgate R2 (W9 8, W1 7, M6 7), with Cratefall R3 (W1 7,
M6 7). Mossgate puts its signature verb in the hand in the first
minute and paces set pieces every 3 to 4 minutes: "Codex logged 38
notices (median gap 19 s), 41 interactions and 4 set pieces (the
Hollow waking at 0:59, the Millrace at 5:08, the meadow's four-light
reveal at 7:59, Burrbeard at 11:10)". Cratefall's first job "is clear
and pays at once" and "both 15-minute sessions ended on a payoff".
Media:
`~/projects/game-demos/mossgate-clean-room/docs/media/clips/README.md`
("Lighting a brazier", a 6 s clip).

### Borrow 2. Fights you can read before they hit

**Lifts:** M7 4 → 6, M2 5 → 7, G6 6 → 7, A3 6 → 7, A5 6 → 7.

**Build:** Make every fight fair and readable, and let the player
judge a foe before she pulls it.

- **Two attackers at most.** No more than two foes attack at once,
  counting melee, flyers, gunners and a boss's adds together (the boss
  itself does not count); the rest circle, posture or hang back. On
  the road isles and starter camps (levels 1 to 3) the cap is one.
- **Every attack has a tell and a recovery.** Each wind-up lasts at
  least 0.5 s with its own pose and a ground or lane shape; an attack
  that can knock her off an edge gets its own pale gust shape and at
  least 0.8 s. A Cragram ram, a Zephyrling puff and a gunner's shot
  look different from each other, and so do Harrow's dash, sweep and
  chain phase. After each attack the foe holds a visible recovery in
  which she can close or counter.
- **Warnings from off screen.** A foe winding up outside the view or
  behind her shows a red arc on the screen edge in its direction for
  the whole wind-up.
- **Hits you can see through.** Replace the white bloom on a hit with
  a short rim tint (80 ms or less) and a squash; the foe's outline
  stays readable on every frame and the next tell stays visible in sun
  glare; death dust lasts 0.4 s or less and stays below the body's
  mid-height.
- **Con colours and levelled givers.** Nameplate levels take a colour
  by the gap to her level: grey (3 or more below), green (1 or 2
  below), yellow (even), orange (1 or 2 above), red (3 or more above).
  A giver's "!" is yellow when the quest suits her level and grey when
  well below, on the map, the minimap and overhead; a quest above her
  level shows its level and is not offered yet.

**Check:** a bot logs attackers at once through 20 fights across all
four altitude bands: never more than two, never more than one at
levels 1 to 3. Time one tell of each type (none under 0.5 s); dodge an
off-screen shot by its arc; a missed attack of each type leaves a
visible counter window. In ten captured hits the foe's outline shows in
every frame. A level-2 hero sees Old Butterhorn's plate in orange or
red; the map shows grey and yellow "!" for one level-5 hero.

**Source:** Cratefall R3, M7 7 (the only zone at 7): "the game lets
one band-1 camp robot and at most two outdoor robots attack at once
(bosses aside) ... Orange and red ground rings telegraph attacks, a red
edge arc warns of off-screen hits". Its media,
`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/README.md`,
"A telegraph: red means leave": "each attack has its own wind-up pose;
the shortest is 0.5 s". A5 from Cratefall R3: "Attacks wind up behind
ground rings ... with a recovery window". Con colours from Brasscap R2,
M2 7: "plates show each foe's level with con colours, the minimap and
map show yellow '!' givers and '?' turn-ins".

### Borrow 3. Kitewick wakes up

**Lifts:** M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7.

**Build:** Make Kitewick a town that goes on without the player, with
other sky-farers in it and a light chat to hear them by.

- **Routines.** At least six named Kitewick NPCs walk a loop of 2 or 3
  stops on a cycle of about ten minutes: Ilse tests a fan at the rim,
  Tam carries a finished board to the dock, Corwin meets the ferry,
  Maren walks the square. A giver with something for the player is
  back at her post when the player comes near, so the marker never
  chases her. Each has an idle, a talk and at least one reaction:
  cheering a level, ducking as the balloon passes low, turning to
  watch Old Mossback when he sings.
- **Townsfolk.** Six to ten folk who give no quests: kite flyers on
  the rim, children chasing a kite, porters with crates, a fisher with
  a line over the edge. Each says a one-liner when passed.
- **Sky-farers.** Four named sky-farers with a level and a title (for
  example "level 7, Twice Fallen") on their plates: a kite courier, a
  spare-sail trader, a rookie board rider and a veteran. They travel
  between the dock, the stalls and the bounty board, ride the wind
  rivers, fight on the road isles and turn up at happenings; they
  never take the player's kills or loot.
- **Light chat.** A chat icon with an unread badge, never an open
  window. It opens a sheet of the sky-farers' lines, which react to
  what happens (a happening starting, a rare spotted, the player
  earning her board, Harrow beaten), four to six quick replies (wave,
  ask about the wind, ask where a merchant is, call for the raid) and
  three emotes. No typing. A reply never goes into an open shop or
  quest conversation.

**Check:** ten minutes watched from Kitewick square without starting a
quest: at least six NPCs in two or more places, at least six
townsfolk, two sky-farers travelling and one exchange on its own. In a
fifteen-minute session at least three sky-farers are seen, two at a
happening. Force a balloon arrival and the chat line names it; open the
badge by touch and on desktop, send two replies and get named answers
within 5 s; close it and the badge clears.

**Source:** Mossgate R2, M1 7 and U10 7: "Named adventurers with
levels ... cross the yard and thicket, bark overhead and react in chat
to the braziers you lit", and "a badge opens a readable sheet of six
quick replies". Cratefall R3, M1 7: "Simulated adventurers chat about
what is happening, turn up at the supply drop by name ... and answer
quick replies"; media
`~/projects/game-demos/showcase-zone-clean-room/docs/media/features/adventurers-p.jpg`
and `zone-chat-p.jpg`. Routines are the outside bar for A7 (best 6):
"NPCs on routines ..., an idle and a talk loop each, and a few ambient
townsfolk who aren't quest givers"; closest, Brasscap R2, whose trap
("Larkin walked off between visits so the waypoint chased her") is why
the back-at-post rule is here.

### Borrow 4. Edges that hold and a camera that stays out of the wall

**Lifts:** P4 4 → 6, W10 5 → 6, G4 6 → 7, M9 5 → 7 (with the aim
toggle fix).

**Build:** Falling stays the danger where the player chooses it,
never where she is just following the road, and the camera never
hides the fight inside the scenery.

- **Hand-lines and rims.** Every rope bridge on a marked route gets
  side ropes at hip height that stop a knock-back (a jump still clears
  them). Every fighting floor at an edge (shrine arenas, the Crown, the
  Cinder Gull's decks, the Rootvault galleries) gets a low wall, a rope
  rail or a cyan wind curtain that throws her back once. Deliberate
  jump and dive launches show as a break in the rail with a wind
  ribbon to the landing; off the marked routes edges stay open.
- **The next landing in view.** At each choice on the main path, from
  normal player height, the next crossing and its landing show
  together: rope pennants on walking bridges, cyan streamers on
  board-only spans.
- **A quick way back.** After a fall from a marked route she can be
  back where she fell in 60 s or less: each wind shrine she wakes at
  has an updraft or gust vent up to its own island's road.
- **No snags.** Along every marked route she slides along props
  instead of stopping; NPCs nudge her aside instead of overlapping.
- **The camera pulls in, never through.** The follow camera pulls in
  before a wall, pillar, eave or rope net rather than sitting inside
  it, and thin things between it and the hero (masts, posts, lanterns)
  fade to see-through. In a fight it keeps the hero and her target
  both in frame.

**Check:** the bot walks every main-quest leg with no stop against
geometry longer than 1 s. On six rope bridges, ten forced knock-backs
each toward the drop never push her off, and a dive from a marked
launch still works. At each main-path choice the next landing is named
before moving. After a fall from any marked route the way back takes
60 s or less. Fifty frames from fights in Kitewick, on the Cinder Gull
and on the Crown: no frame has the camera inside geometry or a near
object over more than a quarter of the frame, and the target is in
every one.

**Source:** the outside bar (W10, G4 and P4 all best 6). W10: "a
railed or blocked lethal edge wherever a path runs beside it, no snag
on a waymarked route". P4: "a camera spring arm that never ends up
inside rock ... the camera pulls in rather than clipping through"
(Breath of the Wild). G4: "the play camera never sits inside a wall,
porch or tent; a fight keeps the foe and the hero in frame". Closest,
Brasscap R2, W10 6: "Roads, telegraph lines and pennants lead to
places ... the Longrope deck was crossed end to end without a fall".
The aim toggle is Pine Hollow R2, M9 8: "Right-click toggles the
sights by default (hold is a setting)".

### Borrow 5. A HUD that stays quiet

**Lifts:** U3 4 → 6, U11 6 → 7 (U4 stays `?`).

**Build:** At rest the screen shows the sky, the tracker, the minimap
and the thumbs; everything else appears when it changes and fades when
it doesn't.

- **Health only when it matters.** Health shows in a fight or when
  hurt, stamina while spent or recovering; both fade 3 s after they are
  full and the fight ends.
- **One notice at a time.** One notice slot high on the screen shows
  one thing for 2.5 s: level, place, quest done, a happening starting.
  Others queue. Loot lines go to a small feed at most two lines deep,
  away from the centre.
- **One chip under the minimap.** A joined happening or a timed board
  run takes a single chip there, with its name and timer, then the
  tracked route returns. No happening card mid-screen.
- **The middle belongs to the game.** Between 30 and 70 % of the width
  and 22 and 75 % of the height show only prompts, damage numbers, the
  crosshair and the waypoint.
- **Thumb buttons never move.** Board, swap, boost and aim fill fixed
  slots anchored from the safe area in each orientation; a context
  action swaps in its own slot without shifting the others; at most
  seven fight buttons, each at least 44 pt; an empty tonic slot hides.
- **Hints once.** Each hint (board, gust, hitting a flyer) shows once,
  at its first usable moment, in the notice slot for 4 s, and never
  repeats, even after Continue.

**Check:** a capture at rest while exploring shows only the tracker,
the minimap, the stick and the thumb cluster. Ten staged busy moments
(loot, a discovery and a level at once; a happening mid-fight) never
show more than one notice and nothing but the allowed items in the
centre box. The thumb buttons sit at the same pixels on foot, in a
fight, on the board and aiming, in portrait and landscape. Each hint
appears once in a fresh fifteen-minute run and not again after
Continue.

**Source:** the outside bar (U3 best 6): Jake's HUD rulings, "nothing
permanent and busy, one chip under the minimap that an activity takes
over, one toast slot for 2.5 s, HP only in combat, chat as an icon with
a badge, and right-thumb buttons that never move". Closest, Cratefall
R3, U3 6, media
`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/README.md`,
"A busy fight": "The notice lane shows one thing at a time and the
feed two". Hints once: Cratefall R3, U11 7, "Each tip ... appeared
once, near the action that needed it, in player terms".

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows; every
other row keeps its review score.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Camera pulls in, fights in frame (B4)       |
| G6  |   6 |     7 | Hits readable, no white-out (B2)            |
| W1  |   5 |     7 | Safe first road, flight early (F2, F4, B1)  |
| W5  |   6 |     7 | Crown rim, no reset, tuned phase one (F9)   |
| W9  |   5 |     7 | Notices 20-40 s, three set pieces (B1)      |
| W10 |   5 |     6 | Rails, landings, way back (F7, B4)          |
| M1  |   4 |     6 | Routines, townsfolk, sky-farers (B3)        |
| M2  |   5 |     7 | Con colours, grey and yellow "!" (B2)       |
| M4  |   6 |     7 | Tracker keeps main quest, chat (F12, B3)    |
| M6  |   5 |     7 | Windglass fixed, ends on a payoff (F3, B1)  |
| M7  |   4 |     6 | Attacker cap, tells, gunners fixed (F5, B2) |
| M9  |   5 |     7 | Toggle aim, camera out of walls (F11, B4)   |
| M12 |   5 |     6 | Opening and finale stop wearing (B1, F9)    |
| A3  |   6 |     7 | Rim tint and squash instead of bloom (B2)   |
| A5  |   6 |     7 | Distinct tells and recoveries (B2)          |
| A7  |   4 |     6 | Routines, idles, reactions (B3)             |
| U2  |   0 |     7 | A staged, painted loading card (F1)         |
| U3  |   4 |     6 | One notice, one chip, HP in fights (B5)     |
| U10 |   4 |     6 | Chat icon, badge, quick replies (B3)        |
| U11 |   6 |     7 | Hints once, at the moment of need (B5)      |
| P4  |   4 |     6 | Seam, snags, clipping, rails (F7, F8, B4)   |
| P5  |   5 |     7 | Mossback save, Belfry stall fixed (F6, F7)  |
| P7  |   4 |     7 | A clean level 1 to victory run (F14)        |

| Category | Now |   After |
|----------|----:|--------:|
| G        | 6.3 |     6.7 |
| W        | 6.5 |     7.0 |
| M        | 5.5 |     6.5 |
| A        | 5.9 |     6.4 |
| U        | 5.5 |     6.7 |
| P        | 5.3 |     6.5 |
| Overall  | 5.8 | **6.6** |

U4 and P6 stay `?` until a real phone. P7 reaches 7 only if the clean
run is recorded and a reviewer can repeat it; without that, 6. The
rows left furthest under 7 are M11 4 and the A and P rows at 6.

## 4. Not this round

- No day, night or weather (M11 4): passing squalls or a wind that
  turns on a cycle would fit the fixed golden hour; next round.
- Thin loot and an idle long sink (M5 6): caches give generic
  materials, 2,152 marks sat idle at level 10, the balloon's "rare
  goods" is one tonic; selling is one item per tap.
- Secrets are tallies found by position readout (W8 6).
- No arena or wave fight beyond bounties and the Kite Raid (W6 6).
- Plain block props (P1, G2 6): balloon basket, glow-bridge pylons,
  Crown pillars, the box-built crossbow.
- One warm grade from road to summit (G5 6).
- One body for all 16 NPCs, simple faces (A6 6); the hero's outfit
  never changes with gear (A1 6).
- Minimap without an altitude cue, givers as dots (U6 6); lean desktop
  HUD with no target frame or buffs (U5 6).
- Slopes halve running speed (M8, A2).
- Real-phone frame rate and heat (P6): 1.9 to 2.2 M triangles and up
  to 460 draw calls at Goatfell need a budget.

## Where the drafts differed

- **Board timing (B1).** Opus put a loaner board in hand by minute 6
  and made windglass a glow-bridge tune; Codex kept windglass as the
  board's gate and set the board at minute 10. Kept Opus's: both
  review runs reached Kitewick inside five minutes, so a board at the
  first hand-in is in reach, and it puts the zone's signature in the
  hand before any hunt (the source's own shape). Took Codex's first
  ride (a ten-second cyan lane through two kite ribbons) and its rule
  for what counts as a notice.
- **Con colours (B2).** Opus had them in B2; Codex left them for next
  round. Kept: M2 5 → 7 is a cheap lift in a weak category and five
  zones show the shape.
- **NPC routines and townsfolk (B3).** Opus had routines for every NPC
  plus townsfolk; Codex had three sky-farers only and left routines
  out. Kept routines (A7 4 is one of the lowest rows) but for at least
  six NPCs, not all sixteen; four sky-farers, a middle count.
- **Next-landing markers and Crown descent (B4).** Codex only. Kept
  the pennants and streamers in B4 and the Crown descent in fix
  first 7; both answer W10 notes. Opus's 60 s way back and rails
  stayed.
- **A5 recoveries (B2).** Codex only. Kept: same borrow, same source,
  and A5 is one of the A rows to lift.
- **Ledge gunners.** Codex had a fix-first item; Opus folded it into
  B2. Kept as fix first 5: the review names an unfair death.
- **Collisions and clipping (F8).** Codex had a fuller list (Tam, foes
  on knock-back, pillar tops, glaive through the head); Opus had only
  the basket and put snags in B3. Joined into one fix-first item; the
  review backs each one (A1, A5, P2, P4).
- **Talk prompt and marker jump on a fall.** Codex only; both are in
  the review (U3, U9). Joined into fix first 10 and 12.
- **Landscape HUD overlaps.** Codex only; kept as fix first 13, minus
  its "orphaned word", which the review does not record.
- **Kite Raid holding its ground.** Codex had it as fix first; Opus
  noted it as not this round. Dropped: the review never played the
  raid (it saw it in the media package) and names no fault in it.
- **The Cinder Gull gangway walk.** Codex only, inside a routes item.
  Dropped: the review records no fault there; the Gull's camera trouble
  is covered by B4.
- **Camera clearance.** Codex had it in fix first; Opus in B3. Kept in
  B4, where its check sits with the rails.
- **Crown fall rule.** Opus kept Harrow's damage; Codex retried from
  the phase start. Merged as "resumes in its current phase, never at
  full health".
- **Projections.** Recomputed for this five, not averaged: P7 7 if the
  clean run is recorded (Opus held 6, Codex 7), U2 7 for a staged
  painted card (Opus 7, Codex 6), M7 and U3 held at 6 (Codex 7) as a
  borrow seldom adds more than two.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "merged",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["No loading screen",
               "First road kills a level-1 hero",
               "Windglass step stalls",
               "Elite Old Butterhorn on the level-2 route",
               "Ledge gunners shoot from out of reach",
               "Save on Old Mossback loads below the world",
               "Crown seam, Belfry glide, Gale Road and Crown descent",
               "Snags and clipping bodies",
               "Crown finale resets on a fall and drags; Free Zephra optional",
               "Happenings and Talk prompt during fights",
               "Desktop right-click aim is a hold",
               "Tracker loses the main quest; quest items sellable",
               "Landscape HUD overlaps",
               "No clean level 1 to victory run"],
 "borrows": [{"title": "The sky in your hands by minute six",
              "criteria": ["W1", "W9", "M6", "M12"],
              "source": "Mossgate R2 (W9, W1, M6), Cratefall R3 (W1, M6)"},
             {"title": "Fights you can read before they hit",
              "criteria": ["M7", "M2", "G6", "A3", "A5"],
              "source": "Cratefall R3 (M7, A5), Brasscap R2 (M2)"},
             {"title": "Kitewick wakes up",
              "criteria": ["M1", "A7", "U10", "M4"],
              "source": "Mossgate R2 and Cratefall R3 (M1, U10); outside (A7)"},
             {"title": "Edges that hold and a camera that stays out of the wall",
              "criteria": ["P4", "W10", "G4", "M9"],
              "source": "outside (W10, P4, G4); Pine Hollow R2 (M9)"},
             {"title": "A HUD that stays quiet",
              "criteria": ["U3", "U11"],
              "source": "outside (U3); Cratefall R3 (U3, U11)"}],
 "projected": {"G": 6.7, "W": 7.0, "M": 6.5, "A": 6.4, "U": 6.7,
               "P": 6.5}}
```
