# Round-1 brief: Sky Reach

**Author** codex · **Date** 2026-12-15 · **Reviewed SHA**
`7dfbbcf8ca594e8c840821921ae095557d98b773`

**Baseline** 5.84 overall. Graphics 6.3 · World 6.5 · MMO 5.5 ·
Animation 5.9 · UI 5.5 · Polish 5.3. The weakest are Polish, MMO and UI.
Phone HUD and phone frame rate were unscored. This is the brief for the
first build after V1.

## Fix first

Already fixed after review — `6db5ad0` added safe load and respawn
placement and Unstuck. `0530a0b` puts the moving shrine in place before
loading (its test wakes the hero on Mossback), lifts Mossback's walkable
deck clear of Kite Camp, fixes drift on repeat hops and raises the Crown
shrine's waking spot above its plaza.

1. **Finish the windglass gather with the starter fan.** Both fresh runs
   stopped at 2/5. Point the Kitewick quest at the Orchard Steps shelf,
   where Zephyrlings can swoop to fan height over solid ground. Show a
   jump-strike and its recovery opening once, in reach and away from the
   edge. Each quest kill grants one windglass directly, including a kill
   over cloud, and counts once. The marker leaves the shelf at 5/5 and
   points back to Tam. From accepting the job, a level-2 player with
   only the starter fan can hand in all five within three minutes.
2. **Make the first route survivable.** Give Westgate a safe start and a
   single attacking Cragram at a time in the first pull. Keep
   Zephyrlings' attack lanes off the two mandatory rope bridges, add
   catches or rails where a small shove would cause a fall, and give
   each crossing a nearby safe retry. Move L4 Old Butterhorn to a
   visible spur outside the L2 route and vent landing's aggro reach.
   Cross both bridges, land at Goatfell and follow the marker as a fresh
   player without drawing the elite or taking an involuntary fall. A
   deliberate jump still leads to a steerable dive and the usual fall
   consequences.
3. **Stop stacked and unreachable attacks.** The gate, flyer packs and
   Gull decks can stack three or four attackers because melee and ranged
   attacks have separate budgets. Give ordinary fights one shared limit
   of two active attackers including projectiles and event adds. Give
   ledge gunners cover on the approach and a marked route into counter
   range. Pull a mixed pack on the Heights and on the Gull, watch a
   third foe wait, and reach or break line of sight with every firing
   gunner using gear available on arrival.
4. **Clear the Crown floor seam and protect the fight edge.** Walk from
   the shrine to the Windheart and back on three lines without jumping
   or triggering Unstuck. Keep Harrow's shove dangerous, with an inner
   catch or rail at the fight rim and a marked way back from the Crown
   after victory. An accidental fall during the fight returns the player
   to a safe ledge at the current phase, with a short recovery before
   she can strike again. Check one knockback into the rim and one full
   fall in each phase. A full defeat can still restart the fight.
5. **Keep the finale objective and fight visible.** Label “Free Zephra”
   as required in both tracker and journal, show the three chain-locks
   and advance once per lock. The third unlock restores Harrow's
   targetability. Retune the 9,438 HP opening phase so an earned
   level-12 loadout makes visible progress on each clean punish window
   and sees the lock phase within two minutes. Defer new happenings and
   suppress their cards during bosses. A scheduled Mossback Sings start
   during Harrow waits until the fight is over, gives a full timer if it
   starts afterward, and never covers a lock or attack tell.
6. **Clear the snags on the marked journey.** Straighten Bartleby's
   approach past the balloon basket, leave a board-width lane past
   Kitewick's stalls and put Tam's interaction point clear of both
   bodies. Keep Cragrams on walkable ground and separate bodies after a
   ram. Clear the Gale Road through the meadow rise and make the Sunken
   Belfry glide marker point to the reachable landing, advancing only
   when the hero lands there. Walk and ride each marked approach twice,
   talk to the merchant from the marked side and have the bot glide
   through Belfry and on to the Crown without manual placement or a
   stall. Keep uphill footfalls planted, with a visible stop when the
   hero actually stops.
7. **Keep the camera clear and make right-click toggle.** Pull the
   camera toward the hero before a wall, mast or rope net intercepts it,
   then ease it back out. Offer room to aim at the Gale Shrine. Draw a
   ranged weapon, click and release to stay aimed, click again to leave
   aim, and holster to return to third person. Check a full turn by a
   Kitewick wall, on the Gull deck and beside a Crown pillar, with the
   hero and foe visible in third-person exchanges and a usable sightline
   at the shrine.
8. **Keep the main route when taking a side job.** Accepting Ora's quest
   should leave the main route in place. Explicit tracking may switch
   it, and the same active step and count must appear in the chip and
   journal. Land after a fall and see the next reachable leg from there.
   Clear “Talk” when leaving interaction range or entering combat, and
   remove the empty tonic action. Accept, switch, fall, recover and
   fight once in each touch orientation.
9. **Protect quest windglass from sale.** Pick up a shard, open Sell at
   Ilse's and Tam's, sell an ordinary horn and confirm the shard and its
   quest count survive. Protect quest goods in any stack sale too.
10. **Put Sky Reach on the loading screen.** Replace the bare peach boot
    with a finished illustration framed by a kite-maker's workbench, one
    short world line and named progress for actual stages, from
    preparing the Reach to warming the first view. Cold-load to the
    title and use Continue in portrait and landscape. Art and current
    status are visible while loading, readable against the sky and gone
    as soon as play is ready.
11. **Prove the whole journey from level 1.** Use ordinary inputs,
    earned gear and unedited saves from Begin to “The winds return.”
    Record the board unlock, the Belfry landing, the Gale Road arrival,
    each Crown phase and the completion tally. Include a death and
    shrine restart with quest progress intact and a normal quit and
    Continue. Finish one continuous save lineage without grants or
    repairs. Repeat the route after the five changes.

## Five borrows

### 1. Give the first fifteen minutes a wind road

**Criteria** W1 6 → 7, W9 5 → 7, M2 5 → 7, M6 6 → 7, M7 6 → 7.

**Build**

Use the opening's four beats to teach one thing each. Oda points out
Kitewick through the two bridges. A single Cragram teaches the dodge and
fan counter. Crossing the bridges brings the player to a real hand-in by
minute five. The windglass job pays off with Tam's board and a first
guided ride on a cyan wind road, ending at a safe shrine by minute
fifteen. Put a sheltered practice takeoff beside the board-wright and a
visible windsock at the first exit. A missed exit lets the player rejoin
from a lower shelf.

Make the Cragram ram and Zephyrling gust readable from windup through
recovery. Give each a named tell, a short direction cue at the edge if
off-screen and one window for a fan punish. Use a small level-difference
marker plus the foe's level, separate from the normal, rare and elite
badges. Show available yellow “!” and level-locked grey “!” on the giver
and map, with the required level when inspected. Show XP on kills and
enough of it on the marked opening route to reach level 2 by the first
hand-in.

Time two fresh runs. Seek a new sight or sound every 20–40 seconds,
something to do every one to two minutes and a wind-road set piece by
minute fifteen. Count the first board ride as the payoff and log the
longest gap. At Westgate and the Goatfell split, correctly identify an
equal-level foe, a dangerous foe and a locked offer before engaging or
accepting.

**Source**

- Signal Dunes R2 uses a landmark on the skyline, a fast first fight,
  four tracked steps into the hub and named directional tells. Copy the
  visible destination, short steps, five con bands and the sequence of
  early unlocks that led to a stopping point. Its 15-minute runs logged
  20–23 notices and four to six set pieces. Its third attacker and L8
  roadside ambush show where to put stricter limits. [W1, W9, M2, M6 and
  M7 in the Signal Dunes R2
  review](../../cleanroom-signal-dunes-r2/REVIEW.md)
- Cratefall R3 is the stronger fairness example. Copy its one-attacker
  opening, two-attacker outdoor ceiling, edge warning and counter after
  a tell. [M7 in the Cratefall R3
  review](../../cleanroom-cratefall-r3/REVIEW.md)

### 2. Make the Crown fight take flight

**Criteria** W5 6 → 7, M12 5 → 7.

**Build**

Make the three Chimes visibly wake the Windheart before the player
chooses to start the fight. Harrow's grounded duel yields to the
existing three chain-locks. At the third lock, Zephra's released wind
opens a short route around the outside of the Crown. Let the player
dive, catch the board and pass through two broad updrafts. The second
lifts her back over the arena for a plunge through Harrow's kite rig,
then the last exchange takes place on solid ground. Show the next
updraft and the return ledge before takeoff. A missed lift gives another
pass at the ring from the catch shelf. Completed locks stay open for
that fight.

Check the phase change with an earned level-12 loadout and ordinary
controls. In one attempt miss the second lift, recover and finish
without replaying the locks. In another show the dive and return in a
readable ten-second portrait clip. On victory, the existing tally offers
a clear way to stay in the Reach and points to the dock, where the first
new board contract is posted. Verify the return to Kitewick after taking
that action.

**Source**

- Nalati R2 changes a grounded boss duel into a short chase on the
  movement mechanic the zone has taught, with a mounted hit paying off
  the chase. Copy the explicit entrance, one change of movement and a
  decisive hit that ends the movement phase. Its review also pairs a
  fresh approach with observed death, restart and the “Keep Riding”
  ending. Sky Reach's own completion check calls for all three on the
  same earned save. [W5, M12 and P7 in the Nalati R2
  review](../../cleanroom-nalati-r2/REVIEW.md)

### 3. Give Kitewick a working dock and a wind watch

**Criteria** M1 4 → 7, M4 6 → 7, M5 6 → 7, M11 4 → 6, A7 4 → 6, U10 4 →
7.

**Build**

Give three Kitewick regulars two jobs each on short rounds. Tam planes a
deck and tests it by the rail, Ilse fits fan ribs and checks the test
vane, and Corwin checks the pennants and walks to the ferry when it
docks. Two recognisable boarders take the ferry route and can be seen
leaving or arriving. A required hand-in and each shop remain reachable
while the regular is on a round. Give each regular a work gesture, a
reply and a different reaction to the ferry's arrival.

Put a Wind Watch chat icon with an unread badge in the menu area. Seed
it with a dock report, a hazard note and a lead from a boarder. Offer
three quick replies. Asking for directions returns a real pin to the
next sailing or active hunt, and reading clears the badge. At one
counter, let a player compare and buy, sell a stack of ordinary drops
and buy a sold item back with the purse and bag updating together. Put
one tangible late upgrade at Tam's within reach after two bounties at
the player's level, even from an empty purse. Show the cost and benefit
before purchase, such as steadier board braking, and test it on the same
marked landing before and after.

Keep the fixed sunset and run a twelve-minute wind watch. For two
minutes a visible crosswind folds the high pennants, exposes a side
landing and brings in a kite-pirate patrol away from the marked
through-road. Show the next watch at the dock. Give players three
distinct reasons to return after Harrow: a rotating bounty, an improved
Kite Raid time or medal, and a chime lead on the newly reachable shelf.
In one full watch, see both wind states, find and follow one useful
pinned reply, observe each regular work and see the ferry boarders move.
Leave and return and check that a different bounty is waiting after
rotation.

**Source**

- Signal Dunes R2 ties named walkers' jobs and gestures to routes, gives
  one useful map pin from a channel reply and makes shop compare, stack
  sale and buyback work. Copy the short loops, selective replies and
  shop transaction, with a clear price and benefit as on the reviewed
  armour upgrade. [M1, M4, M5, A7 and U10 in the Signal Dunes R2
  review](../../cleanroom-signal-dunes-r2/REVIEW.md) · [Market life in
  the media
  library](/Users/raynos/projects/game-demos/signal-dunes-clean-room/docs/media/features/README.md#lastwater-market-life)
- Nalati R2's high-camp storm and dusk spawns visibly change a familiar
  place, and the ending leaves contracts, medals and finds. Copy the
  change in conditions and the three reasons to revisit. A wind cycle
  fits a world where the sun stays put. [M11 in the Nalati R2
  review](../../cleanroom-nalati-r2/REVIEW.md)

### 4. Keep the sky clear in every HUD

**Criteria** U3 5 → 7, U5 6 → 7, U6 6 → 7, U11 6 → 7. Phone HUD is a
handset check.

**Build**

On a quiet walk show the minimap, one short route chip, menu access and
current thumb controls. Bring HP up for combat and fade it within three
seconds of safety. Give notifications one 2.5-second edge slot. Put
discoveries, loot and level-ups there in turn, with the rest in the log.
When a player follows a happening, its timer takes the chip and hands it
back when the happening ends. Keep the centre for prompts, aim and what
is happening in the world. On the minimap, use distinct giver, shrine
and destination icons, and use chevrons to tell an Orchard Steps marker
from one on the shelf above it.

Reserve the same thumb positions for the same jobs during travel, fight,
aim and board in each orientation. Use at most seven icon-only fight
actions, with a primary roughly 18% of landscape height and other
targets at least 44 pt. Keep controls and labels inside the safe area.
On desktop, add a keyed action bar, a target health and con frame, a
compact log and the same route slot. Teach jump-strike, board and ranged
aim once each, in the correct input wording.

Check portrait, landscape and desktop at rest, on a board, in aim and in
a boss fight. On touch, turn and strike together, rotate once mid-fight,
verify that the waypoint clears vitals and the thumb positions remain
fixed within each orientation. Test a discovery, level-up and event in
quick succession and see exactly one toast and one chip. Check real
reach and safe areas on an iPhone 17 Pro in Safari.

**Source**

- Signal Dunes R2 uses a keyed desktop bar and con target frame that
  stayed clear in boss samples, with one chip and in-context hints. Copy
  the desktop arrangement and one-time instruction, and keep its crowded
  combat captions out of the middle. [U3, U5 and U11 in the Signal Dunes
  R2 review](../../cleanroom-signal-dunes-r2/REVIEW.md)
- Mossgate R3 is the better quiet-state example. Copy the fading vitals,
  event takeover and distinct minimap marks. For fixed, reachable thumb
  positions in both orientations, use the catalogue's phone HUD outside
  bar. [U3 and U6 in the Mossgate R3
  review](../../cleanroom-mossgate-r3/REVIEW.md) · [Resting and combat
  views in the media
  library](/Users/raynos/projects/game-demos/mossgate-clean-room/docs/media/hud/README.md)

### 5. Finish the surfaces and silhouettes players see up close

**Criteria** G2 6 → 7, G5 6 → 7, G6 6 → 7, A1 6 → 7, A2 6 → 7, A3 6 → 7,
A4 6 → 7, A5 6 → 7, A6 6 → 7, P1 6 → 7, P2 6 → 7.

**Build**

Replace four plain forms players touch or aim past. Give the balloon
basket a woven rim and obvious gate, the glow-bridge pylons braced
sockets, the Crown pillars wind-cut stone courses and the pump crossbow
readable bellows and joinery. Give the road band apple canopies and warm
timber, the Underglow deeper amber lamps and layered fungal shelves, and
the Heights wind-bent pines and pale broken ridges. Carry rope lashings,
worked pink stone and sailcloth through the three bands at the same
scale. Use the fixed sun and keep cyan for the wind roads.

Show an earned flight vest on the hero in motion and let the
back-mounted glaive clear her head through a full run, jump and mount.
Give the start, hard stop and uphill stride their own poses. Give the
Deckhand, Powder Monkey and Gull Gunner distinct outlines through stance
and kit, and give a rare wisp a readable shape outside its glow. Give
Tam, Ilse and Corwin different work clothes and tools that read in their
talk close-ups.

On the first fan exchange, a Gull deck fight and the Crown duel, let the
body carry the motion. The fan commits and recovers differently from the
glaive, and the crossbow visibly pumps and kicks. Show a distinct
Cragram brace, Zephyrling swoop and Harrow windup, with a short contact
pause and a recoil that ends before the next tell. Keep warning colour
and shape distinct from cyan wind and keep hit particles small enough to
see the next pose. In ordinary portrait play, identify the three pirates
without nameplates and read two successive tells in each fight through
their hit effects. Inspect all four props from the path and the reverse
side, and name the three bands from their land and light alone.

**Source**

- Signal Dunes R2 uses purpose-built work props in the hub, distinct
  silhouettes and materials across bands, visible earned gear, and
  different commits and anticipation poses for each attack family. Copy
  that coverage from hand to horizon and from windup to recovery. [G2,
  G5, A1, A3–A6, P1 and P2 in the Signal Dunes R2
  review](../../cleanroom-signal-dunes-r2/REVIEW.md)
- Driftwood R2's effects show readable coloured traces for both ground
  and aerial attacks, with warning shapes and impact traces distinct
  from travel effects. Copy the distinction and keep the flashes small.
  Cratefall R3 is the stronger locomotion example for readable starts,
  stops and distinct movement poses. [G6 in the Driftwood R2
  review](../../cleanroom-driftwood-r2/REVIEW.md) · [A2 in the Cratefall
  R3 review](../../cleanroom-cratefall-r3/REVIEW.md)

## Projected scores

These are after-build estimates. The borrow headings show the gain after
any prerequisite repair. The table starts from the reviewed scores.
Camera and route fixes use the outside bar of a camera that pulls in
before rock and marked paths with protected lethal edges. A repeatable
clean run earns the completion gain.

| Category | Projected | Changed criteria from the merged review |
| --- | ---: | --- |
| G Graphics | 7.00 | G2 6 → 7, G4 6 → 7, G5 6 → 7, G6 6 → 7 |
| W World | 7.08 | W1 5 → 7, W5 6 → 7, W9 5 → 7, W10 5 → 7 |
| M MMO | 7.00 | M1 4 → 7, M2 5 → 7, M4 6 → 7, M5 6 → 7, M6 5 → 7, M7 4 → 7, M9 5 → 7, M11 4 → 6, M12 5 → 7 |
| A Animation | 6.88 | A1 6 → 7, A2 6 → 7, A3 6 → 7, A4 6 → 7, A5 6 → 7, A6 6 → 7, A7 4 → 6 |
| U UI | 7.10 | U2 0 → 7, U3 4 → 7, U5 6 → 7, U6 6 → 7, U10 4 → 7, U11 6 → 7 |
| P Polish | 6.83 | P1 6 → 7, P2 6 → 7, P4 4 → 6, P5 5 → 7, P7 4 → 7 |
| **Overall** | **6.98** | Six categories weighted equally, using the unrounded means. |

P5 includes the shipped shrine recovery and a clean repeat of load,
death and Continue. P4 still needs a wider collision pass for 7. Stress
the docked ferry at the deck contact noted by the unstuck pass and test
mixed knockback and camera turns in every band. A7 gets Animation to 7
if work, talk and event reactions hold beyond the three lead roles. U4
and P6 remain `?` pending the iPhone 17 Pro Safari check. Check touch in
both orientations, and log frame pacing and heat on an opening run
through Goatfell and a Crown attempt against the 60 fps bar. M12 depends
on how the earned finale plays.

## Not this round

- A new arena or dungeon. The Gull and Rootvault already give the room
  two distinct combat spaces.
- A full chime and cache rewrite. Use one chime lead to give the new
  shelf a reason to visit.
- Real multiplayer or unrestricted chat. The dock traffic and replies
  fit the solo zone.
- New title or character and inventory screens. Art time goes to the
  boot, close-up play and readable fights.

```json
{
  "room": "Sky Reach",
  "slug": "sky-reach",
  "author": "codex",
  "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
  "fix_first": [
    "Finish the windglass gather with the starter fan",
    "Make the first route survivable",
    "Stop stacked and unreachable attacks",
    "Clear the Crown floor seam and protect the fight edge",
    "Keep the finale objective and fight visible",
    "Clear the snags on the marked journey",
    "Keep the camera clear and make right-click toggle",
    "Keep the main route when taking a side job",
    "Protect quest windglass from sale",
    "Put Sky Reach on the loading screen",
    "Prove the whole journey from level 1"
  ],
  "borrows": [
    {
      "title": "Give the first fifteen minutes a wind road",
      "criteria": ["W1", "W9", "M2", "M6", "M7"],
      "source": "Signal Dunes R2"
    },
    {
      "title": "Make the Crown fight take flight",
      "criteria": ["W5", "M12"],
      "source": "Nalati R2"
    },
    {
      "title": "Give Kitewick a working dock and a wind watch",
      "criteria": ["M1", "M4", "M5", "M11", "A7", "U10"],
      "source": "Signal Dunes R2"
    },
    {
      "title": "Keep the sky clear in every HUD",
      "criteria": ["U3", "U5", "U6", "U11"],
      "source": "Signal Dunes R2"
    },
    {
      "title": "Finish the surfaces and silhouettes players see up close",
      "criteria": ["G2", "G5", "G6", "A1", "A2", "A3", "A4", "A5", "A6", "P1", "P2"],
      "source": "Signal Dunes R2"
    }
  ],
  "projected": {"G": 7.00, "W": 7.08, "M": 7.00, "A": 6.88, "U": 7.10, "P": 6.83}
}
```
