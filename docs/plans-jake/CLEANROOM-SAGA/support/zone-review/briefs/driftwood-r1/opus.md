# Driftwood, round-1 brief (opus draft)

> Written by: Claude (author tag `opus`)

- **Room:** Driftwood Isle (clean room), slug `driftwood`
- **Review:** `cleanroom-driftwood/REVIEW.md`, merged 2026-12-01, scored
  at room SHA `8e44c79f7d6ca7f9954bc94d54827b458733c680`
- **Scores:** overall **5.80**; G 6.67, W 6.25, M 5.42, A 6.25,
  U 4.90 (1 `?`), P 5.33 (1 `?`)
- **Weakest categories:** U (4.9), P (5.3), M (5.4). All six are under
  7. The worst rows: U2 0, U10 2, W10 3, and a row of 4s (M1, M4, M5,
  A7, U3, P4, P5).
- **Author:** opus. **Date:** 2026-12-01.

The review's verdict in one line: the content and the pillar are there
(a sea held up over a glowing Dry Deep, a boat, two real bosses); what
stops it is friction and a missing MMO layer. So the order is: make
every mechanic work and every main-quest step reachable on foot first,
then add the four things an MMO zone has that this one lacks (other
people, fair fights, happenings you can see, things worth buying), and
quieten the HUD.

## 1. Fix first

Everything here is broken today and comes before any new work. Each
item: what is wrong, where a player meets it, and the check that shows
it is fixed. The "Lifts" line is for the merger, not the builder.

### F1. The shop never opens

Choosing "Let me see your wares" at any vendor shows one line and a
"Done" button; the shop panel never appears. A player meets it in the
first two minutes at Nana Koa in Castaway Camp, then at Odessa in Port
Barnacle, Granny Wren in Stiltwick and the Port Barnacle boatwright.
The shop panel itself works (buy and sell both behave when it is
forced open), so the break is between the dialogue choice and the
panel.

**Check:** at each of the four vendors, from a fresh save at the
level the vendor is first met, the wares choice opens the shop panel
in one tap. Buy one coconut at Nana: coins drop by its price and the
bag count rises by one. Sell one material back: coins rise by the sell
price. Close the shop: the dialogue is gone and the hero can move at
once. A bot does the same round trip at all four vendors with no
debug calls.

Lifts: U10 2 → 4, M3 5 → 6, M4 4 → 5, M5 4 → 5.

### F2. No loading screen

While the game loads, the page is a flat dark-blue fill with no logo,
art or progress. A player meets it on every cold start, and on a phone
over a slow link it can last many seconds.

**Build:** a loading screen in the zone's own look, drawn before any
3D is ready: the gold Driftwood Isle logo over a still of the
archipelago under the ringed planet; a progress bar that moves, with
at least three named stages in the zone's voice ("Raising the
planet", "Filling the sea", "Waking the Dry Deep", or the like); one
tip at a time from a pool of at least 12, each shown for 5 to 6 s.
For bonus weight, a tiny toy to pass the time: tap the water to skip
a stone, with a count of skips.

**Check:** on a throttled cold load (a slow 4G profile, cache empty),
the screen appears within 0.3 s of first paint, the bar advances at
least three times, at least two tips show, and no frame of the plain
fill lasts longer than 0.2 s. The title takes over with no flash.

Lifts: U2 0 → 6.

### F3. Menus and talk don't pause; death and dialogue stack

The map, the bag, the journal, the settings menu and dialogue all
leave the world running, so the hero dies while reading. A death
screen drew over an open dialogue, and a Nana conversation survived
death and respawn and blocked movement until dismissed. A player
meets it at Castaway Camp in the first five minutes: gulls, jellies
and lightning hit the hero mid-conversation.

**Check:** stand next to an attacking crab and open, in turn, the map,
the bag, the journal, settings and a dialogue, 30 s each: HP does not
change and no enemy moves. Kill the hero with a dialogue open: on
respawn no panel or dialogue is open, and the first stick input moves
the hero.

Lifts: P5 4 → 5, M7 (part), W1 (part).

### F4. The camp is walled off from its first quest

Castaway Camp sits on a cliff above the crab meadow where Nana's first
task is; the only way down is a ramp to the east, and the first
waypoint pulls straight through the bank and up steep facets. A
player meets it in minute one.

**Check:** a walker that never jumps, never teleports and follows only
the waypoint goes from Nana Koa to the first crab in 30 s or less.
The waypoint (or a worn path, a sign, a rope rail) leads the walkable
way, not through a bank. Ten fresh walks in a row, ten arrivals.

Lifts: W10, W1, W9 (shared with F5 and F6).

### F5. The lookout's first step is 1.6 m high

The first stair step of the lookout sits 1.6 m above the slope, so a
walker ends up under the deck and needs a lined-up, held double jump
nobody teaches. The lookout is on the early main route (the vista,
the zipline, the view of Mossback), so every player meets it in the
first ten minutes.

**Check:** every step on the lookout climb is 0.4 m or lower; the
non-jumping walker climbs from the slope to the nest with no jump.
The walker can't end up under the deck (it is closed off or walkable).

Lifts: W10, P4, M8, P2.

### F6. Keeper Fitch can't be reached on foot

No walk route to Keeper Fitch on the Lighthouse Rock summit was found,
and he is a main-quest NPC. The zone's own quest runner teleports to
the nest and its pictures stop below the summit. A player meets it
around minute 11 to 15, right after the boat.

**Check:** from the Lighthouse Rock landing, the non-jumping walker
reaches Fitch in 60 s or less; the zone's own quest runner reaches him
with its teleport removed. A first-time player can see the route from
the landing (a path, steps, a rope or a lit lamp line).

Lifts: W10 3 → 5 (with F4, F5, F9), P5 → 6, P7, W3.

### F7. Fitch says Nana's line

Keeper Fitch's idle line on Lighthouse Rock is Nana's ("Lighthouse
Rock is north of here..."). A player meets it when they reach him.

**Check:** every NPC's idle and greeting lines are their own; a pass
over every NPC's lines finds none spoken by the wrong person or
pointing at the place the NPC stands on.

Lifts: P2 6 → 7 (with F3, F5).

### F8. Right-click doesn't aim on desktop

On desktop, right-click plays the heavy swing and never aims. With a
ranged weapon drawn, right-click should toggle first-person aim on,
and again off.

**Check:** on desktop with the harpoon drawn, one right-click goes to
first person with the crosshair and stays there with the button
released; a second right-click returns to third person. Hold-to-aim
can be a setting, off by default. The heavy swing moves to another key
and still works.

Lifts: M9 6 → 7.

### F9. The new boat runs aground with no way off

On the first launch at low tide the Sandpiper grounds on sandbars and
needed four headings to free, with no sign of the deep channel. A
player meets it at about minute 9, the moment the zone opens up.

**Check:** a grounded boat can always push off: steering away (or a
"push off" action) frees it within 3 s, every time, at any tide. The
deep channel out of the camp dock reads on the water (darker blue,
buoys or stakes) at low tide.

Lifts: M8 6 → 7, W7, W10.

### F10. Main-quest steps that only a helper could finish

The review's fresh run had to force two steps: escaping the Marigold
wreck and boarding the pirate ship. Entering the Marigold before its
quest step also spawned its boss, a fight by accident. Captain
Scuttle has never been fought by a player or a fair bot.

**Check:** a run from a fresh level-1 save to the end of the main
quest, with no teleports, no forced steps, no level boosts and no
imported save, finishes. It escapes the Marigold and boards the
pirate ship with normal inputs, and fights Scuttle. Walking into the
Marigold before its step starts no boss fight. Death and respawn work
along the way, and the ending card shows.

Lifts: P7 6 → 7, P5, W5, W3.

## 2. Five borrows

Ranked by how much each lifts the weakest categories (U, P, M) and
the W and M scores. Expected changes are from the scores after the
fix-first list.

### B1. Other adventurers and a light chat

Lifts: M1 4 → 6, M4 5 → 7, U10 4 → 6, U5 5 → 6.

**Build.** The isles are one zone of a bigger world, joined to it by
roads off the four edge islands, so other adventurers come and go.
Simulate them: 8 to 12 named adventurers live in the zone at once,
each with a level inside the band of the place they work, a title
from the bounty board's joke titles under their name, and their own
small boat. They walk the roads from the edge islands, sail between
isles, fight their own foes in their own bands, rest at Castaway Camp,
Port Barnacle and Stiltwick, and drift towards a live happening. They
never join the hero's fights, take a kill or touch loot.

- **How many you meet:** two to four are in view at Castaway Camp in
  the first five minutes; on the surface by day, one passes within
  30 m at least every two minutes; at least one sails by while the
  hero is on the open sea. Fewer in the Dry Deep (it is far down),
  and none in boss arenas.
- **Chat:** a conch-shell icon with an unread badge (counts to 9,
  clears when opened). On the phone no chat lines print on the HUD;
  on desktop a small dock shows the last four lines, each fading after
  10 s. Lines run one or two a minute on average, three at most; at
  least half react to something real: the hero's level-up, a
  first-kill title on the board, a happening starting or lost, a
  storm coming in, a boss beaten, a rare golden crab sighted.
- **Talking back:** the player can't type. Four quick replies in the
  zone's voice ("Ahoy!", "Thanks, mate", "Sailing over", "Good
  catch") and two emotes (a wave, a cheer). An adventurer within 20 m
  answers a reply or a wave within 3 s, about half the time.
- **On the map:** adventurers show as small pale dots on the minimap
  within 40 m, never on the zone map.

**Check:** on a fresh save, 15 minutes of play by hand logs at least
six different named adventurers seen, 15 to 30 chat lines, at least
two that react to the hero, and a quick reply answered. The badge
clears on open. No adventurer takes a kill in a 30-minute bot run
(logged). Buy, sell, accept, track, turn in and chat all work from
the HUD.

**Source.** Cratefall (clean room), the best at feeling alive (M1 8)
and at chat (U10 7): named simulated adventurers with levels and
titles who fight beside you and gather at the drop, zone chat with
tabs and one-tap replies and emotes, "ding! grats" on a level. Its
review's weakness sets the amounts lower here: about seven lines a
minute read as noise, and a badge stuck at "9+" stopped meaning
anything. Media: `showcase-zone-clean-room/docs/media/features/
README.md` ("Simulated adventurers", "Zone chat", "An emote") and
`clips/town-life.mp4` (9 s, portrait).

### B2. Fair fights: two attackers, edge warnings, a safe camp

Lifts: M7 5 → 7, M3 6 → 7, M12 6 → 7 (shared with the fix-first
list).

**Build.** You lose a fight because you misread a warning, never
because a fifth foe joined.

- **Two at a time:** at most two foes may wind up or strike at the
  hero at once. The rest hold at 5 to 8 m, circle and posture, and
  step in when a slot frees. A boss counts as two; its adds wait.
- **Pull sizes:** on any main-quest route, no group of more than three
  foes stands within 10 m of each other at its band (the Lighthouse
  Rock climb, Anglers' Hollow, Emberpeak's ash hawks first).
- **Edge warnings:** when a foe out of view starts a wind-up, a red
  arrow at the screen edge points at it at least 0.6 s before the hit
  lands, and the hit's own ground warning still draws.
- **A safe camp:** foes give up 30 m from home and walk back. None
  follow the hero into Castaway Camp, Port Barnacle, Stiltwick or
  Lanternroot (a 25 m ring round each). The only fight in a town is a
  happening that says so first, and dialogue and vendors there are
  never interrupted.
- **Tuning:** a hero at the band's level who never dodges lives at
  least 15 s against a full pull; Old Hunger is beaten by the zone's
  fair bot at 60 % dodge with eight coconuts or fewer.

**Check:** a bot logs, once a second, how many foes are winding up or
striking the hero, over the Lighthouse Rock climb, Anglers' Hollow,
the Emberpeak hawks and both bosses: the maximum is 2. Every hit from
off screen logs an edge arrow at least 0.6 s before it. A 10-minute
idle at the Castaway Camp fire and at Pip's board takes zero damage.

**Source.** Outside bar: the fair fight from Jake's fun-zone plan (GW2
§7.2, RPG): at most two attackers, every hit telegraphed, a warning
for an attacker off screen; no room scores 7 on combat (catalogue,
M7). Closest today is Cratefall (clean room) at 6, which has
off-screen attacker arrows at the screen edge but lets three or four
attack slots fill ("three attack slots on the first gate road (downed
seconds later)"). Its review: `cleanroom-cratefall/REVIEW.md`, M7.

### B3. Happenings you can see from afar and join

Lifts: W11 6 → 8, W6 6 → 7, W9 5 → 6.

**Build.** The zone already has seven timed happenings with a fail
line (Storm Front, Ghost Tide, Raid, Feeding Frenzy, Low-Tide
Treasure, the Flying-Fish Race and Whale Song). Make each one a thing
you see, join, win or lose.

- **A sign from afar:** each has a marker seen from at least 150 m and
  from the boat, in its own look: a spiral of gulls over the frenzy,
  a raider sloop with smoke over the raided dock, green ghost-lights
  on the water for the Ghost Tide, a glitter of spray for the
  flying fish, spouts for the whales, a glint on the bared reef at
  low tide.
- **One clock:** a single chip under the minimap shows its name, the
  time left and the distance. Only the nearest live happening owns
  the chip; it replaces, never stacks.
- **A pin:** a live happening has a pin on the zone map and the
  minimap.
- **Win and lose:** a win ends on a short card with the payout (sand
  dollars, a material, a shot at a rare title). A loss changes
  something you can see until the next one: the raiders sail off with
  the dock's crates and the rack stands empty, the gulls strip the
  camp's coconut palms, the treasure is under water again. Chat and
  the adventurers react either way.
- **Schedule:** on a fresh save the first happening starts between
  minute 2 and minute 5, 60 to 120 m from the hero, in view, and not
  in Castaway Camp, to pull the player outward. After that one starts
  every four to six minutes, never the same one twice in a row and
  never in the same place within ten minutes.

**Check:** in 15 minutes of fresh-save play by hand, at least three
happenings start; each shows its far marker, the chip and a pin. A
test run wins one and loses one, and the loss's change is visible at
the place afterwards. The first one starts outside camp before
minute 5.

**Source.** Cratefall (clean room), the best at happenings (W11 8):
its supply drop has a countdown, a beam seen across the zone, guards,
a channel, a payout, adventurers converging and a fail line ("The
freighter reclaimed the supply drop") with a chat reaction. Its own
weakness (a ticking card that shared the HUD with other timers) is
why this one owns a single chip. Pacing from its W9 table: the first
drop at 480 s, its fail at 522 s, a second inbound at 611 s
(`cleanroom-cratefall/REVIEW.md`, "W9 timings"). Media:
`showcase-zone-clean-room/docs/media/features/README.md`, "Zone
event: a cratefall" (CRATEFALL 0:32, 15 m in the tracker).

### B4. Gear worth buying, at every hub

Lifts: M5 5 → 6, M6 5 → 6, U8 5 → 6.

**Build.** Sand dollars pile up (about 930 by level 13 and 2,800 by
level 19) with little to spend them on. Give each vendor real stock.

- **Who sells what:** Nana Koa at Castaway Camp (levels 1 to 6),
  Granny Wren at Stiltwick and Odessa at Port Barnacle (the middle
  bands), and a Dry Deep trader for the high bands, besides the
  boatwright's fittings. Each sells four to six items worth having:
  charms (more damage against a family, more breath, faster coconut
  heals), a few wearable pieces (a shell vest, coral greaves, a
  captain's coat) and a weapon finish or two. Later items show greyed
  with the level that opens them.
- **Prices:** from about 40 sand dollars at level 2 to about 900 in
  the late bands; the whole stock costs about one and a half times
  what a player earns by level 19, so it is a choice, not a sweep.
  The first real upgrade is affordable by level 4 or 5.
- **Drops that sell:** foes drop materials with a sell price (crab
  shell, gull quill, sailor's brass); vendors sell one or all in one
  tap and buy back the last sale.
- **A compare card:** every wearable or charm, in the shop and the
  bag, shows its change against what is worn, in green or red ("+12 %
  damage to crabs").
- Wearables show on the hero.

**Check:** on a fresh save, the player can buy and wear an upgrade by
level 5, and it makes a measured difference (a band 4 to 6 foe dies
in one fewer swing, or the hero takes a set share less damage). By
level 19, an all-buying bot still can't afford the whole stock. A
buy, a sell and a buy-back each take three taps or fewer.

**Source.** Signal Dunes (clean room), level with the best on loot and
economy (M5 7): "shops have tiered weapons from 60 to 3375 marks gated
by level, bigger waterskins, charms, a saddle and a whistle, with
finite stock" (`cleanroom-signal-dunes/REVIEW.md`, M5). Media:
`signal-dunes-clean-room/docs/media/hud/README.md`, "A shop" (a card
compared with the equipped weapon; Buy, Sell and Buy back tabs) and
`features/README.md` (an upgrade track, later ones greyed until
earned). Cratefall (M5 7) shows the effect: "a 60 scrip bow changed
how the game plays"; its weakness (scrip floods with little to spend
early) is why the stock is priced past what a player earns.

### B5. One quiet HUD, and hints once where they matter

Lifts: U3 4 → 6, U11 5 → 7, W1 6 → 7.

**Build.** Show what changed, then get out of the way; teach each
thing once, at the moment it is needed.

- **One toast slot:** one line at a time, top centre, 2.5 s each,
  queued, with repeats folded ("+3 shells").
- **Banners:** level up and quest complete show one at a time for
  2 s, in the top band. The full "Discovered" banner shows only on a
  place's first discovery; later arrivals put the name in the chip
  for 2 s.
- **At rest:** health and the level ring show in a fight, for 4 s
  after, and whenever health is below full; sand dollars show when
  they change and in the shop and bag. The quest tracker is one line,
  with the full text a tap away.
- **The middle is the game's:** nothing is drawn between 30 and 70 %
  of the width and 22 and 75 % of the height but prompts, combat
  numbers, the crosshair and the waypoint. The waypoint never sits
  behind a button.
- **Hints, once each, in the device's words, nine words or fewer, in
  the toast slot for 4 s,** at their trigger: the first foe in range
  (attack); the first ground warning (roll); health first under half
  (coconut); the first swim over a dive spot (look down to dive); the
  first time the boat is over 60 m away on a shore (whistle); the
  first grounding (push off); the first ranged weapon (draw to aim);
  the first happening chip (go join). A "Replay hints" switch sits in
  settings.

**Check:** a 1 Hz screenshot log over the first 15 minutes of a fresh
save shows two toasts at once in no frame, health hidden in at least
80 % of out-of-combat frames, and nothing in the middle band but the
allowed four. Each hint fires exactly once per save (logged), with
touch words on the phone and key names on desktop.

**Source.** Outside bar for the HUD (no room scores over 5, catalogue
U3): Jake's own rulings (UIP 2026-11-03, HUDG 2026-11-19), nothing
permanent and busy, one chip under the minimap, one toast slot for
2.5 s, HP only in combat, and the rubric's middle band rule. For the
hints, Brasscap (U11 7): "Hints come once, in context, and match the
device ('Left thumb walks. Right thumb looks around.', 'Hurt: tap the
bottle to drink a tonic.')" (`cleanroom-brasscap/REVIEW.md`, U11).

## 3. Projected scores

After the fix-first list and the five borrows. Only changed criteria
are listed; every other row keeps its review score. U4 and P6 stay
`?` (they need a real phone).

| Id  | Now | After | Why                                 |
|-----|----:|------:|-------------------------------------|
| W1  |   5 |     7 | F3, F4; B5 hints; B3 early pull     |
| W6  |   6 |     7 | B3: happenings you join and win     |
| W9  |   5 |     6 | No opening stalls; B3 by minute 5   |
| W10 |   3 |     5 | F4, F5, F6, F9                      |
| W11 |   6 |     8 | B3: far sign, chip, pin, fail scar  |
| M1  |   4 |     6 | B1 adventurers and chat             |
| M3  |   5 |     7 | F1 vendors work; B2 safe camp       |
| M4  |   4 |     7 | F1 shop; B1 chat                    |
| M5  |   4 |     6 | F1 sink; B4 stock and drops         |
| M6  |   5 |     6 | B4 gear in the loop                 |
| M7  |   5 |     7 | F3; B2 two attackers, edge arrows   |
| M8  |   6 |     7 | F5 steps; F9 boat pushes off        |
| M9  |   6 |     7 | F8 right-click aim toggle           |
| M12 |   6 |     7 | Friction gone before the boat       |
| U2  |   0 |     6 | F2 loading screen                   |
| U3  |   4 |     6 | B5 quiet HUD                        |
| U5  |   5 |     6 | B1 chat dock on desktop             |
| U8  |   5 |     6 | B4 compare card                     |
| U10 |   2 |     6 | F1 shop; B1 chat                    |
| U11 |   5 |     7 | B5 hints once                       |
| P2  |   6 |     7 | F3, F5, F7                          |
| P4  |   4 |     5 | F4, F5, F6, F9 (camera still clips) |
| P5  |   4 |     6 | F3, F6, F10                         |
| P7  |   6 |     7 | F10 clean fresh run                 |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.67 |  6.67 |
| W        | 6.25 |  6.92 |
| M        | 5.42 |  6.67 |
| A        | 6.25 |  6.25 |
| U        | 4.90 |  6.50 |
| P        | 5.33 |  6.17 |
| Overall  | 5.80 |  6.53 |

G and A don't move: none of this touches the look or the animation.
The overall lands near 6.5, not 7, because the camera (G4, P4), NPC
routines (A7) and the bare cliffs (G2, P3) are left for a later round.

## 4. Not this round

- NPC routines and reactions (A7 4): Nana, Wren and the port folk
  stand at their marks; next round, after B1 brings people.
- Camera collision: the chase camera jams under awnings, into palm
  fronds, against the Marigold hull and in the Rustjaw arena (G4 5,
  P4).
- Con colours and grey or yellow "!" givers by level, and elites that
  gate (M2 6; W4 is already 7).
- Zone map: names for undiscovered places, fog, a legend, vendor and
  bounty pins, free pan (U7 6).
- Bare, untextured cliff planes at Lighthouse Rock, Skull Cove and the
  Mossback slopes (G2 6, P1, P3 5).
- Music by place: Emberpeak, Mossback and Skull Cove share the day
  theme (M10 is already 7).
- Hinted secrets and rumours that point at finds (W8 6).
- Phone layout: the swap button under 44 pt, eight or nine buttons in
  ranged mode, slots that move between portrait and landscape (U4 `?`).
- A paperdoll or hero preview on the character screen (U8).
- Boss effects that bury the tells (Maw's bubbles, Old Hunger's flood
  flashes in portrait) (G6 7).
- The level-20 boss echoes, never looked at (M11 is already 7).

```json
{"room": "Driftwood", "slug": "driftwood", "author": "opus",
 "review_sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680",
 "fix_first": ["Shop never opens from dialogue",
               "No loading screen",
               "Menus and talk don't pause; death over dialogue",
               "Camp walled off from the first quest",
               "Lookout first step 1.6 m high",
               "No walk route to Keeper Fitch",
               "Fitch speaks Nana's line",
               "Desktop right-click isn't an aim toggle",
               "Boat runs aground with no way off",
               "Marigold escape and ship boarding need forcing"],
 "borrows": [{"title": "Other adventurers and a light chat",
              "criteria": ["M1", "M4", "U10", "U5"],
              "source": "Cratefall (clean room)"},
             {"title": "Fair fights: two attackers, edge warnings, a safe camp",
              "criteria": ["M7", "M3", "M12"],
              "source": "outside (GW2 fair fight); Cratefall closest"},
             {"title": "Happenings you can see from afar and join",
              "criteria": ["W11", "W6", "W9"],
              "source": "Cratefall (clean room)"},
             {"title": "Gear worth buying, at every hub",
              "criteria": ["M5", "M6", "U8"],
              "source": "Signal Dunes (clean room)"},
             {"title": "One quiet HUD, and hints once where they matter",
              "criteria": ["U3", "U11", "W1"],
              "source": "outside (Jake's HUD rulings); Brasscap for hints"}],
 "projected": {"G": 6.7, "W": 6.9, "M": 6.7, "A": 6.3, "U": 6.5,
               "P": 6.2}}
```
