# Round-1 brief: Driftwood

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Driftwood Isle (clean room), slug `driftwood`
- **Review:** `cleanroom-driftwood/REVIEW.md`, merged 2026-12-01, scored
  at room SHA `8e44c79f7d6ca7f9954bc94d54827b458733c680`
- **Scores:** overall **5.80**; G 6.67, W 6.25, M 5.42, A 6.25,
  U 4.90 (U4 `?`), P 5.33 (P6 `?`)
- **Weakest categories:** U (4.90), P (5.33), M (5.42); W and A tie at
  6.25 and G is 6.67, so all six are under 7. The worst rows: U2 0,
  U10 2, W10 3, then M1, M4, M5, A7, U3, P4 and P5 at 4.
- **Author:** merged (from `opus.md` and `codex.md`). **Date:**
  2026-12-01.

The zone has its content and its pillar: a sea held up over a glowing
Dry Deep, a boat, two real bosses and a finale. What holds it back is
friction and a missing MMO layer. So the order is: make every mechanic
work and every main-quest step reachable on foot, then add what an MMO
zone has and this one lacks: other people and chat, fair fights, a
quiet HUD, things worth buying, and happenings you can see and join.

## 1. Fix first

All of this is broken today and comes before any new work. Each item
says what is wrong, where a player meets it, and the check that shows
it is fixed.

### F1. The shop never opens

Choosing "Let me see your wares" at a vendor shows one line and a
"Done" button, and the shop panel never appears. It happens at Nana
Koa in Castaway Camp in the first two minutes, then at Odessa in Port
Barnacle and Granny Wren in Stiltwick, and so at every vendor that
opens its shop from talk (Tully the boatwright, the Lanternroot trader
and the forge smith too). The panel itself works when forced open (a
coconut bought for 12 sand dollars sells back for 6), so the break is
between the talk choice and the panel.

**Check:** at every vendor, from an ordinary save at the level the
vendor is first met, the wares choice opens the shop in one tap. At
Nana, buy one coconut: the purse drops by 12 and the bag gains one;
sell it back: the purse rises by 6. Trying to buy what the hero can't
afford leaves purse and bag unchanged. A purchase survives a reload.
At Tully, buy and fit one boat fitting and see its effect from the
boat. Closing the shop clears the dialogue and the hero moves at
once. Do the round trip by touch in portrait and by mouse on desktop,
and once with a bot that uses no debug calls.

### F2. Chat doesn't exist

There is no chat at all: no icon, no badge, no log, and Enter does
nothing. Add the entry point now; the people who fill it come in
borrow 1.

**Check:** a speech-shell icon with an unread badge sits at the screen
edge on touch and desktop, and Enter opens it on desktop. It opens a
local log with system lines from the world (the tide turning, a storm
coming in) and quick replies that post under the hero's name. One tap
posts one line, opening the log clears the badge, and closing it gives
touch and keys straight back to play.

### F3. No loading screen

While the game loads, the page is a flat dark-blue fill with no logo,
art or progress. Every player meets it on every cold start, and on a
phone over a slow link it lasts many seconds.

**Build:** a loading screen in the zone's own look, painted before any
3D is ready: the gold Driftwood Isle logo over a still of the toy isles
on the bright sea under the ringed planet, with a glimpse of the
glowing world below the water. A progress bar backed by real readiness,
with at least three named stages in the zone's voice ("Raising the
planet", "Filling the sea", "Waking the Dry Deep", or the like). One
tip at a time from a pool of at least 12, each shown for 5 to 6 s. A
small toy to pass the wait: tap the water to skip a stone, with a count
of skips.

**Check:** on a throttled cold load (a slow phone profile, cache
empty), in portrait, landscape and desktop, the first frame the page
paints is the loading screen, not a plain fill; the bar moves through
at least two stage changes and reaches full as the title becomes
ready; at least two tips show; the stone skip works. The title takes
over with no flash, and a warm load may go straight through.

### F4. Menus and talk don't pause; death and dialogue stack

The map, the bag, the journal, settings and dialogue all leave the
world running, so the hero dies while reading. A death screen drew
over an open dialogue, and a conversation with Nana survived death and
respawn and blocked movement until dismissed. A player meets it in
Castaway Camp in the first five minutes.

**Check:** next to a foe mid wind-up outside a town, open in turn the
map, the bag, the journal, settings, a shop and a dialogue, and wait
10 s in each: health, the tide and every happening's clock hold, and
the wind-up resumes where it stopped on close. Kill the hero just as a
conversation opens: on respawn at Castaway Camp and at Port Barnacle,
no panel or dialogue is open, and the first stick input walks and the
first tap talks.

### F5. The hubs aren't safe

Jellies and gulls chase a fresh hero back into Castaway Camp, local
lightning hits for 20 health a strike, and the Feeding Frenzy swarm
kills players at the bounty board and mid-talk. Both test runs died in
camp in the opening minutes.

**Build:** a protected core of about 25 m round each town's fire,
stalls, board, givers and respawn point (Castaway Camp, Port Barnacle,
Stiltwick, Lanternroot). Foes give up the chase at its edge and walk
home; lightning doesn't strike inside it. A happening that comes to a
town (the gull frenzy, a raid) plays at the town's edge, the beach or
the dock, announces itself first, and never interrupts talk or trade
in the core.

**Check:** lure a gull and a jelly to the camp edge three times each:
neither crosses into the core. Stand 10 minutes at the camp fire and
at the board through a live frenzy and a storm: no damage.

### F6. The camp is walled off, and the lookout's first step is 1.6 m

Castaway Camp sits on a cliff above the crab meadow where Nana's first
task is; the only way down is a ramp to the east, and the first
waypoint pulls straight through the bank and up steep facets. The hero
also catches on the stall counter. Then the lookout's first stair step
sits 1.6 m above the slope, so a walker ends up under the deck and
needs a lined-up, held double jump nobody teaches. Every player meets
both in the first ten minutes.

**Build:** make the east ramp the plain way out (a worn path, shell
posts, a rope rail), and point the waypoint at the ramp until the turn
is made. Clear counter corners out of the walking line. Run one
continuous stair from the slope to the lookout's nest, every step
0.4 m or lower; close off the space under the deck, or make it
walkable with a clear way back out.

**Check:** a walker that never jumps, never teleports and follows only
the waypoint goes from Nana to the first crab in 30 s or less, ten
fresh walks in a row. The same walker climbs from the slope to the
nest with no jump from three different approaches, feet on every
tread, then takes the zipline. Walk Nana to the crabs and back past
the stall without a snag.

### F7. Keeper Fitch can't be reached on foot, and speaks Nana's line

No walk route to Keeper Fitch on the Lighthouse Rock summit was found,
and he is a main-quest giver; the quest helper teleports up and the
zone's own pictures stop below the summit. A player meets it around
minute 11 to 15, just after getting the boat. When reached, his idle
line is Nana's ("Lighthouse Rock is north of here..."), said on
Lighthouse Rock.

**Build:** one continuous route from the landing to his cottage, seen
from the landing (a path, steps, a rope or a line of lit lamps), that
stays walkable round its bends, with its drop edges railed. Give Fitch
his own lines, about his lamp and the waters off the rock.

**Check:** from the landing, the non-jumping walker reaches Fitch in
60 s or less, from a swim approach and from a boat approach, advances
the quest and walks back down. A pass over every NPC's idle and
greeting lines finds none spoken by the wrong person or pointing at
the place the NPC stands on.

### F8. The new boat runs aground with no way off, and the slopes stall

On the first launch at low tide the Sandpiper grounds on sandbars and
needed four headings to free, with no sign of the deep channel. A
player meets it at about minute 9, the moment the zone opens up. On
the Mossback slopes a melee fighter stalled against the hill and
couldn't reach its foe.

**Build:** keep a deep channel out from the camp jetty at both tides,
marked on the water (darker blue, paired floats or stakes), and give a
grounded boat a plain "push off" (steering away works too).

**Check:** ground the boat on purpose on two different banks at low
tide: it frees within 3 s every time and sails out. At Mossback, walk
and roll across the slope that stalled, approach a foe of the band
across it and land a hit.

### F9. The chase camera jams at pinch points

The camera squeezes under the camp awnings, into palm fronds on the
zipline, against the Marigold's hull, behind the sail on boarding, and
frames a wall in dialogue; in the Rustjaw fight inside the wreck the
boss fills the screen. At night the Marigold reads as a black mass.

**Build:** pull the camera in before solid things rather than through
them, fade fronds and the sail when they hide the hero, give close
dialogue a clear angle, and light the wreck's walking line and the
boss's attack surface enough to read at night.

**Check:** in portrait and landscape, orbit at the camp awning, ride
the zipline, board the Sandpiper and circle Rustjaw along the wall:
the camera never sits inside a solid surface, and the hero, the next
step and any attack warning stay readable. Talk to Nana, Fitch and
Odessa: each frames the speaker, not a wall.

### F10. Right-click doesn't aim on desktop

On desktop, right-click plays the heavy swing and never aims.

**Check:** with the harpoon drawn, one right-click goes to first
person with the crosshair and stays there with the button released;
a second returns to third person. Three cycles with the harpoon and
three with the flintlock, firing once on each draw. The browser's
menu never opens, the heavy swing still works from its own key, hold
to aim is a setting (off by default), and the touch draw and holster
still work in both phone layouts.

### F11. The wreck escape and the pirate boarding only work forced

A test run had to force two main-quest steps: escaping the Marigold
and boarding the pirate ship. Walking into the Marigold before its
quest step starts the Rustjaw fight by accident. Captain Scuttle has
never been fought by a player or a fair bot.

**Check:** walking into the wreck before its step lets the player
explore the open hull and leave with no boss. On the step, walk in at
low tide, beat Rustjaw, swim out as the hold floods, and see the
objective advance once. Sail alongside the pirate ship, climb aboard
from the Sandpiper at a boarding point you can see, advance the quest
on reaching the deck and fight Scuttle by hand. Both still work after
a failed try and after a reload.

### F12. Fights that kill unfairly

Five foes aggro at once on the Lighthouse Rock climb; packs pile on at
Anglers' Hollow; band-level ash hawks at Emberpeak landed 18 hits in
nine seconds; Admiral Maw's bubbles hide its tells; Old Hunger's first
warnings land while its opening fills the screen, its flood flashes
hide the hero in portrait, and a fair bot needed 16 coconuts to win.
(The general fix is borrow 3's two-attacker rule; this item is the
places it must hold and the boss tuning.)

**Check:** clear foes off the main-quest stair on Lighthouse Rock and
space the first groups in Anglers' Hollow and at Emberpeak so no more
than two can attack at once; in a 30 s fight at each, with a hero at
the band's level, at most two attack and every hit had a warning. At
Maw, no bubble or ring covers a tell. At Old Hunger, camera and
controls return before the first wind-up and the flood never hides the
hero; with earned level-20 kit and eight coconuts a try, a player or a
bot dodging about 60 % of warned hits wins at least two of three tries
in 1 to 2 minutes each, and one that never dodges loses.

### F13. The whole chain, from the beach, unassisted

Every late step so far was finished with help: teleports, level
boosts, forced steps, a debug-opened shop or an imported save.

**Check:** after the fixes, a fresh level-1 save reaches the ending
with ordinary input, earned levels and the ordinary shops, at phone
size by touch (and on a real phone when one is to hand), with no
teleport, forced step, boost or imported save. Along the way: at least
one death and respawn, the wreck escape, the boarding, every boss on
the main quest and Old Hunger. The ending card shows, "Keep exploring"
works, and after a reload the quest stays done and the world is open.
Spot-check landscape and desktop on the same build for combat and
heals. Any failure is logged with what triggered it and fixed before
the chain is called clear.

## 2. Five borrows

Ranked by how much each lifts the weakest categories (U, P, M) and the
W and M scores. Arrows start from the score after the fix-first list
where a fix already moved the row.

### B1. Other adventurers on the water, and a light chat

Lifts: M1 4 → 6, M4 6 → 7, U10 5 → 6, U5 5 → 6.

**Build.** The isles are one zone of a bigger world, joined to it by
the roads off the four edge islands, so other adventurers come and go.
Simulate them: 8 to 12 named adventurers live in the zone at once,
each with a level inside the band of the place they work, a joke title
from the bounty board under their name, and their own small boat with
a pennant. They walk in off the edge-island roads, sail between isles,
fight their own foes in their own bands, fish, haul lines and rest at
Castaway Camp, Port Barnacle and Stiltwick, and drift towards a live
happening, then back to their round. They never join the hero's
fights, take a kill, touch loot or finish the hero's quest.

- **How many you meet:** two to four are in view at Castaway Camp in
  the first five minutes; on the surface by day, one passes within
  30 m at least every two minutes; at least one sails by while the
  hero is on the open sea. Fewer in the Dry Deep, none in boss arenas.
- **Chat:** lines run one or two a minute on average, three at most,
  and no line repeats within 15 minutes. At least half react to
  something real: the hero's level-up, a new title on the board, a
  happening starting or lost, a storm coming in, low tide baring the
  shoals, a boss beaten, a rare golden crab seen. Asked about the
  tide, an adventurer answers from the real tide.
- **Quiet on screen:** on the phone, chat is only the shell icon and
  its badge; no lines print on the HUD. On desktop a small dock shows
  the last four lines, each fading after 10 s. The badge counts only
  lines that speak to or about the hero, so it means something, and
  clears when the log opens.
- **Talking back:** the player can't type. Four quick replies in the
  zone's voice ("Ahoy!", "Thanks, mate", "Sailing over", "How's the
  tide?") and two emotes (a wave, a cheer). An adventurer within 20 m
  answers a reply or a wave within 3 s, about half the time.
- **On the map:** adventurers show as small pale dots on the minimap
  within 40 m, never on the zone map.

**Check:** on a fresh save, 15 minutes of play, never starting a
conversation, logs at least six named adventurers seen, two moving
between different places, 15 to 30 chat lines, at least two reacting
to the hero, one correct tide answer and one answered quick reply.
Post a reply by touch and by keys. The badge clears on open. In a
30-minute bot run, no adventurer takes a kill, an item or a reward
(logged). Buy, sell, accept, track, turn in and chat all work from the
HUD.

**Source.** Cratefall (clean room), the best at feeling alive (M1 8)
and at chat (U10 7, M4 7): named simulated adventurers with levels and
titles who gather at the live drop, chat with one-tap replies and
emotes, "ding! grats" on a level. Its weaknesses set the amounts lower
here: "Chat runs at about seven lines a minute, too busy to read as
people", "The badge sits at '9+' all the time, so it stops meaning
anything" (`cleanroom-cratefall/REVIEW.md`, M4 and U10). Media:
`showcase-zone-clean-room/docs/media/features/README.md` ("Simulated
adventurers", "Zone chat", "An emote") and `clips/town-life.mp4`.

### B2. One quiet HUD, fixed thumbs, and hints once

Lifts: U3 4 → 6, U11 5 → 7, W1 6 → 7 (U4 stays unscored).

**Build.** Show what changed, then get out of the way; teach each
thing once, at the moment it is needed.

- **One chip** under the minimap carries the tracked objective in one
  line (the full text a tap away); a live happening takes the seat
  while it runs and hands it back when it ends.
- **One toast slot:** one line at a time at the edge, 2.5 s each,
  queued, with repeats folded ("+3 shells"); XP and loot that land
  together fold into one line.
- **Banners:** level up and quest complete show one at a time for 2 s
  in the top band. The full "Discovered" banner shows only on a
  place's first discovery; later arrivals put the name in the chip
  for 2 s.
- **At rest:** health and the level ring show in a fight, for 4 s
  after, and whenever health is below full; sand dollars show when
  they change and in the shop and bag.
- **The middle is the game's:** nothing is drawn between 30 and 70 %
  of the width and 22 and 75 % of the height but prompts, combat
  numbers, the crosshair and the waypoint. The waypoint moves to a
  free edge when a control would cover it.
- **Thumbs that don't move:** attack and fire share one fixed primary
  seat, with roll and coconut in fixed seats beside it; sailing and
  diving swap the other seats by context. The whistle and rare actions
  sit behind one secondary button. On a phone, at most seven thumb
  buttons in a fight, ranged mode and a live context action included;
  in landscape the primary is about 18 % of the height; every other
  target is at least 44 pt in both layouts (the weapon swap is short
  of that today); all inside the safe areas.
- **Hints, once each per save, in the device's words, nine words or
  fewer, held 4 s in the toast slot,** at their trigger: the first foe
  in range (attack); the first ground warning (roll); health first
  under half (coconut); the first swim over a dive spot (look down to
  dive); the boat first more than 60 m off while the hero is ashore
  (whistle); the first grounding (push off); the first ranged weapon
  (draw to aim); the first happening chip (go and join). A "Replay
  hints" switch sits in settings. On desktop the pointer prompt shows
  once, small, and never over the hero.

**Check:** a screenshot a second over the first 15 minutes of a fresh
save, in portrait (402 × 874) and landscape (874 × 402): no frame with
two toasts, health hidden in at least 80 % of out-of-fight frames,
nothing in the middle band but the allowed four, and attack, roll and
coconut in the same place in every frame of each layout. Fire a
level-up, a discovery and loot at once: one toast at a time, each
2.5 s. Capture camp at rest, a melee fight, aimed fire, sailing, a
happening and Old Hunger's flood: no clipped or overlapping targets,
no fight with more than seven buttons. Each hint fires exactly once
per save (logged), survives a reload as seen, with touch words on the
phone and key names on desktop.

**Source.** Outside bar (no room scores over 5 on U3): Jake's HUD
rulings (UIP 2026-11-03, HUDG 2026-11-19) — nothing permanent and busy,
one chip under the minimap that an activity takes over, one toast slot
for 2.5 s, HP only in combat, chat as an icon with a badge, right-thumb
buttons that never move — and the measured phone budget of seven
buttons and 44 pt targets (catalogue U3, rubric U). For the hints,
Brasscap (U11 7): "Hints come once, in context, and match the device
('Left thumb walks. Right thumb looks around.', 'Hurt: tap the bottle
to drink a tonic.')" (`cleanroom-brasscap/REVIEW.md`, U11).

### B3. Fair fights: two attackers, a clear tell

Lifts: M7 6 → 7, M12 6 → 7 (with the fix-first list).

**Build.** You lose a fight because you misread a warning, never
because a fifth foe joined.

- **Two at a time:** at most two foes wind up or strike at the hero at
  once, on land, in the water and in a happening, even when two groups
  meet. The rest hold at 5 to 8 m, circle or feint with their way in
  in view, and step in when a slot frees. A boss counts as two and its
  adds wait; a many-part attack (tentacles, a volley) has at most two
  sources of damage live at once and always a lane out.
- **Pull sizes:** on any main-quest route, no group of more than three
  foes stands within 10 m of each other at its band.
- **Tells:** every attack draws its shape on the ground, or a readable
  volume in the water, from wind-up to impact: at least 0.65 s for an
  ordinary hit and 1.0 s for a heavy one.
- **Edge warnings:** when a foe out of view, or hidden by a bank,
  starts a wind-up, a red marker at the screen edge points at it until
  the hit lands or is cancelled.
- **Leash:** foes give up 30 m from home and walk back.
- **Answers:** each family keeps its own punish window: Old Pincer's
  guard opens after a missed claw, the ash hawk shows its line before
  the dive, the Hollow Stalker's web marks a lane you can roll out of
  sideways.
- **Tuning:** a hero at the band's level who never rolls lives at
  least 15 s against a full pull.

**Check:** in portrait and landscape, pull five foes across two
neighbouring groups and fight 30 s each on land, under the sea and in
a happening, while a bot logs once a second how many foes are winding
up or striking the hero: the maximum is 2. Every damage event matches
an earlier tell or edge marker; turn away before one attack in each
test to see the marker. Roll the three signature attacks above and
land a hit in each punish window. Repeat once with the sound muted and
once with every effect on.

**Source.** Outside bar: the fair fight from Jake's fun-zone plan (GW2
§7.2, RPG): at most two attackers, every hit telegraphed, a warning
for an attacker off screen; no room scores 7 on M7 (catalogue, M7).
Closest is Cratefall (clean room) at 6, with off-screen attacker
arrows at the screen edge but "three attack slots on the first gate
road (downed seconds later)" (`cleanroom-cratefall/REVIEW.md`, M7).

### B4. Gear worth buying, at every hub

Lifts: M5 5 → 6, M6 5 → 6, M3 6 → 7, U8 5 → 6.

**Build.** Sand dollars pile up (about 930 by level 13 and 2,800 by
level 19) with little but coconuts and a few charms to spend them on.
Give every vendor real stock.

- **Who sells what:** Nana Koa at Castaway Camp (levels 1 to 6), Granny
  Wren at Stiltwick and Odessa at Port Barnacle (the middle bands), the
  Lanternroot trader and the forge smith (the high bands), and Tully's
  boat fittings. Besides food, each sells four to six things worth
  having: charms (more damage against a family, more breath, faster
  coconut heals, less melee damage taken), two or three wearable
  pieces that show on the hero (a shell vest, coral greaves, a
  captain's coat) and a weapon finish or two. Later items show greyed
  with the level that opens them.
- **Prices:** from about 40 sand dollars at level 2 to about 900 in
  the late bands. The first real upgrade, about 60, is affordable
  around the first launch, so it competes with coconuts for the same
  purse. The whole stock costs about one and a half times what a
  player earns by level 19, so buying is a choice, not a sweep.
- **Drops that sell:** foes drop materials with a sell price (crab
  shell, gull quill, sailor's brass); a vendor buys one or all in one
  tap and buys back the last sale.
- **A compare card:** every wearable, charm and boat fitting, in the
  shop and the bag, shows its change against what is worn or fitted,
  in green or red ("+12 % damage to crabs", "+20 % boat speed"),
  before the player pays.

**Check:** on a fresh save, the player buys and wears an upgrade by
level 5, and it makes a measured difference (a band 4 to 6 foe dies
in one fewer swing, or the same ordinary hit does a set share less
damage with it on than off). Buy a boat fitting and see its effect
from the boat. By level 19 an all-buying bot still can't afford the
whole stock. A buy, a sell and a buy-back each take three taps or
fewer.

**Source.** Signal Dunes (clean room), level with the best on loot and
economy (M5 7): "shops have tiered weapons from 60 to 3375 marks gated
by level, bigger waterskins, charms, a saddle and a whistle, with
finite stock" (catalogue M5). Media:
`signal-dunes-clean-room/docs/media/hud/README.md`, "A shop: Brask's
Arms & Edge" (a card compared with the equipped weapon, Buy, Sell and
Buy back). Cratefall (M5 7) shows the effect: "a 60 scrip bow changed
how the game plays".

### B5. Happenings you see from afar and join

Lifts: W11 6 → 8, W6 6 → 7, W9 5 → 6.

**Build.** The zone already has seven timed happenings with a fail
line (Storm Front, Ghost Tide, Raid, Feeding Frenzy, Low-Tide
Treasure, the Flying-Fish Race and Whale Song). Make each one a thing
you see, join, win or lose.

- **A sign from afar:** each has a marker seen from at least 150 m and
  from the boat, in its own look: a spiral of gulls over the frenzy, a
  raider sloop with smoke over the raided dock, green ghost-lights on
  the water for the Ghost Tide, a glitter of spray for the flying
  fish, spouts for the whales, a glint on the bared reef at low tide.
- **One clock:** the nearest live happening takes the chip under the
  minimap with its name, the time left and the distance. It replaces,
  never stacks.
- **A pin:** a live happening has a pin on the zone map and the
  minimap.
- **Win and lose:** a win ends on a short card with the payout (sand
  dollars, a material, a shot at a rare title). A loss changes
  something you can see until the next one: the raiders sail off with
  the dock's crates and the rack stands empty, the gulls strip the
  camp's coconut palms, the treasure is under water again. Chat and
  the adventurers react either way, and nearby adventurers drift over
  to join.
- **Schedule:** on a fresh save the first happening starts between
  minute 2 and minute 5, 60 to 120 m from the hero and in view, and
  not the camp swarm, to pull the player outward. After that one
  starts every four to six minutes, never the same one twice in a row
  and never in the same place within ten minutes. A happening that
  comes to a town plays at its edge, never in its safe core.

**Check:** in 15 minutes of fresh-save play by hand, at least three
happenings start, each with its far marker, the chip and a pin. A test
run wins one and loses one, and the loss's change is visible at the
place afterwards. The first starts outside camp before minute 5. The
same 15 minutes logs at least 22 new sights, places or events (loot,
chat and repeated toasts not counted).

**Source.** Cratefall (clean room), the best at happenings (W11 8):
its supply drop has "a countdown, a gold beam seen across the zone,
three guards, a channel, a payout, other adventurers converging, and
a fail branch ('The freighter reclaimed the supply drop') with a chat
reaction" (catalogue W11). Its own weakness, ticking event cards that
shared the HUD with other timers, is why this one owns a single chip.
Media: `showcase-zone-clean-room/docs/media/features/README.md`, "Zone
event: a cratefall" (a countdown and distance in the tracker).

## 3. Projected scores

After the fix-first list and the five borrows, recomputed for this
merge. Only changed criteria are listed; every other row keeps its
review score. U4 and P6 stay `?` (they need a real phone) and are left
out of their category means.

| Id  | Now | After | Why                                      |
|-----|----:|------:|------------------------------------------|
| G4  |   5 |     6 | F9 camera at the pinch points            |
| W1  |   5 |     7 | F4, F5, F6; B2 hints; B5 early pull      |
| W6  |   6 |     7 | B5 happenings you join, win or lose      |
| W9  |   5 |     6 | Opening stalls gone; B5 by minute 5      |
| W10 |   3 |     5 | F6, F7, F8 routes, rails, channel        |
| W11 |   6 |     8 | B5 far sign, one clock, pin, loss scar   |
| M1  |   4 |     6 | B1 adventurers and chat                  |
| M3  |   5 |     7 | F1 vendors; F5 safe hubs; B4 stock       |
| M4  |   4 |     7 | F1 shop; F2 and B1 chat                  |
| M5  |   4 |     6 | F1 sink; B4 stock, drops that sell       |
| M6  |   5 |     6 | B4 gear in the loop; F6 no bottleneck    |
| M7  |   5 |     7 | F4, F12; B3 two attackers, edge markers  |
| M8  |   6 |     7 | F6 steps; F8 push off, slopes            |
| M9  |   6 |     7 | F10 right-click aim toggle               |
| M12 |   6 |     7 | Friction gone before the boat            |
| U2  |   0 |     6 | F3 loading screen                        |
| U3  |   4 |     6 | B2 quiet HUD                             |
| U5  |   5 |     6 | B1 chat dock on desktop                  |
| U8  |   5 |     6 | B4 compare card                          |
| U10 |   2 |     6 | F1 shop; F2 and B1 chat                  |
| U11 |   5 |     7 | B2 hints once, banners once              |
| P2  |   6 |     7 | F4, F6, F7, F9                           |
| P4  |   4 |     5 | F6, F7, F8, F9 (new snags likely)        |
| P5  |   4 |     6 | F1, F4, F7, F11                          |
| P7  |   6 |     7 | F13 fresh unassisted run to the end      |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.67 |  6.83 |
| W        | 6.25 |  6.92 |
| M        | 5.42 |  6.67 |
| A        | 6.25 |  6.25 |
| U        | 4.90 |  6.50 |
| P        | 5.33 |  6.17 |
| Overall  | 5.80 |  6.56 |

A doesn't move: nothing here touches how the hero, foes or NPCs move
(NPC routines, A7 4, wait for a later round). The overall lands near
6.5, not 7, because the bare cliffs (G2, P3), NPC routines (A7), the
zone map (U7) and con colours (M2) are left for later, and P4 will
likely turn up new snags beyond the named ones.

## 4. Not this round

- NPC routines and reactions (A7 4): Nana, Wren and the port folk stand
  at their marks; next round, once B1 brings people.
- Opt-in jobs on the bounty board with a place, level, payoff and
  turn-in, and a timed job that can fail (W6, M3).
- A first-five-minutes sea reveal: the foam drawing back off a shallow
  shelf to show the glowing world below, so the signature shows before
  the boat (W12, W9).
- Waymarks on every opening leg readable at night and in rain, beyond
  the fixed routes (W10).
- Con colours and grey or yellow "!" givers by level, and elites that
  gate (M2; W4 is already 7).
- Zone map: names for undiscovered places, fog, a legend, vendor and
  bounty pins, free pan (U7 6).
- Bare, untextured cliff planes at Lighthouse Rock, Skull Cove and the
  Mossback slopes, and reverse views (G2 6, P1, P3 5).
- Music by place: Emberpeak, Mossback and Skull Cove share the day
  theme (M10 is already 7).
- Hinted secrets and rumours that point at finds (W8 6).
- A paperdoll or hero preview on the character screen (U8).
- Daily rotations, and a look at the level-20 boss echoes (M11 is
  already 7).
- A Continue and New game choice on the first title (U1 is already 8).

## 5. Where the drafts differed

Fix first:

- **Chat entry (F2):** Codex put a working chat icon, badge and log in
  fix-first; Opus left chat to its borrow. Kept in fix-first: U10
  scored 2, and the writer brief puts every 0–2 row there.
- **Safe hubs (F5):** Opus had the safe camp inside its fair-fight
  borrow; Codex in fix-first. Moved to fix-first: deaths at the hub are
  the unfair deaths the review names (W1, M3, top gap 2). Opus's rule
  that town happenings play at the edge settles a clash in Codex's
  draft, which blocked the Feeding Frenzy from camp outright.
- **Camera pinch points (F9):** Codex only; Opus left the camera for a
  later round. Kept: the review supports it (G4 5, P4 4, top gap 10,
  the Marigold at night under G1 and G3).
- **Unfair deaths at named places (F12):** Codex only as a fix; Opus
  folded them into its fair-fight borrow. Kept as a fix (the review's
  top gap 5 and M7 name the places), with the borrow as the general
  rule.
- **The whole chain (F13):** Codex only as its own item; Opus had it
  inside its forced-steps item. Kept separate. Codex's "on an iPhone in
  Safari" is softened to phone size by touch, with a real phone when
  one is to hand.
- **Mossback slope (in F8):** Codex only. Kept: the review names it
  (W10, M8, P4).
- **Dropped from Codex:** sinking feet on Gull Rock's stair and a
  one-off invalid geometry error. Neither is in the review; both come
  from the room's own to-do list, the first marked unconfirmed. Also
  dropped: its specific heal-cooldown and Pearl Warden notes, for the
  same reason.
- **Corrected:** Codex had Odessa selling boat upgrades; the boat
  fittings belong to Tully the boatwright. Opus counted four vendors;
  the review confirmed three, so F1 names every vendor and checks all.
- **Joined:** the camp path and lookout (Opus F4, F5; Codex 5); Fitch's
  route and line (Opus F6, F7; Codex 6).

Borrows:

- **Both had** other adventurers and chat, fair fights, and a quiet HUD.
  Adventurers take Opus's amounts (8 to 12, sightings every two
  minutes), which match the review's M1 "no other adventurers" better
  than Codex's three sailors on fixed rounds, plus Codex's no-repeat
  rule, real tide answers and pennants. The badge counts only lines
  to or about the hero, from the source's stuck-badge weakness. The
  HUD joins Opus's toast, banner and hint rules with Codex's fixed
  thumb seats and seven-button budget (the review's U4 notes measured
  8 to 9 buttons and a 40–42 px swap).
- **Economy:** Opus's gear stock at every hub (kept) against Codex's
  two board jobs and one 60-dollar charm. Kept the stock: M5 is the
  room's lowest M row at 4, and with about 2,800 sand dollars by level
  19 one charm doesn't make a sink. From Codex: the first buy priced
  near 60 around the first launch, a damage-taken charm, and the boat
  fittings' benefit shown before buying. The board jobs go to Not this
  round.
- **Happenings (kept, Opus) against a tide-marked first voyage
  (dropped, Codex).** The voyage's route cues and rails overlap F6–F8,
  its hints overlap B2, and much of its W9 aim falls out of removing
  the opening stalls (the review's Codex run already averaged a notice
  every 35 s). Happenings were the review's named gap on W11 and W6
  (no visible countdown, toast-only, the camp swarm repeating), feed
  B1's chat and adventurers, and add set pieces to W9. Its sea reveal
  in the first five minutes goes to Not this round.

Projected overall: Opus 6.53, Codex 6.49; this merge recomputes to
6.56 (Codex's G4 lift from the camera fix, Opus's W11, U2 and U11
rows, W9 and W10 one lower than Codex's because its voyage borrow is
not in).

```json
{"room": "Driftwood", "slug": "driftwood", "author": "merged",
 "review_sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680",
 "fix_first": ["Shop never opens from talk",
               "No chat entry point",
               "No loading screen",
               "Menus and talk don't pause; death over dialogue",
               "Hubs aren't safe",
               "Camp walled from first quest; lookout step 1.6 m",
               "No walk route to Keeper Fitch; Fitch speaks Nana's line",
               "Boat runs aground with no way off; Mossback slope",
               "Chase camera jams at pinch points",
               "Desktop right-click isn't an aim toggle",
               "Marigold escape and ship boarding need forcing",
               "Unfair fights at named places and bosses",
               "Whole chain unassisted from a fresh save"],
 "borrows": [{"title": "Other adventurers on the water, and a light chat",
              "criteria": ["M1", "M4", "U10", "U5"],
              "source": "Cratefall (clean room)"},
             {"title": "One quiet HUD, fixed thumbs, and hints once",
              "criteria": ["U3", "U11", "W1"],
              "source": "outside (Jake's HUD rulings); Brasscap for hints"},
             {"title": "Fair fights: two attackers, a clear tell",
              "criteria": ["M7", "M12"],
              "source": "outside (GW2 fair fight); Cratefall closest"},
             {"title": "Gear worth buying, at every hub",
              "criteria": ["M5", "M6", "M3", "U8"],
              "source": "Signal Dunes (clean room)"},
             {"title": "Happenings you see from afar and join",
              "criteria": ["W11", "W6", "W9"],
              "source": "Cratefall (clean room)"}],
 "projected": {"G": 6.83, "W": 6.92, "M": 6.67, "A": 6.25, "U": 6.5,
               "P": 6.17}}
```
