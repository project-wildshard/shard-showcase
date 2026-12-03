# Nalati — R1 room brief

> Written by Codex (`codex`)
>
> **State** Draft, 2026-12-03

Merged review SHA `62b9bfea7c548ab644e59092f26b5676d31e89f7`.
Overall **6.16/10**. G 6.33, W 7.08, M 6.42, A 5.88, U 4.90, P 6.33.
Below 7, in order, are U, A, G and P (tied), and M. Phone HUD feel
and phone frame rate are both unscored.

## Fix first

1. **Replace the blank boot.** The first visit shows a navy canvas
   until the live title appears. Show a painted view of the braided
   river and the summer aul from first paint, with actual progress
   through three visible stages and up to two short riding or combat
   tips. On a throttled cold start, see all three stages advance in
   portrait and landscape. On a warm start, hand off to the title as
   soon as it is ready.
2. **Separate the first wolf fights.** The first yearling hunt and
   Wolves at the Flock can pull overlapping groups before the level-1
   player has learned to defend. Keep the bridge, first camp approach
   and fire safe. Put the first quest wolf by itself on short grass
   and move the roaming pack out of pull range of both the hunt and the
   corral. Allow one attacker to commit in the lesson and at most two
   ordinary attackers to commit elsewhere, including mounted fights.
   Make a windup readable through grass and in the dark, including the
   wights and the Khan's attacks in both settings. Replace the flat
   orange strip with a mark that shows the danger footprint and put a
   directional cue on the screen edge before an off-screen strike.
   On a fresh save, survive the first wolf and then the raid with the
   starter sabre and no potion by reading the tells. Turn away from a
   charging wolf and verify the edge cue appears before damage. Repeat
   at night and check that the warning remains visible through grass.
3. **Keep the night host off the horse step.** Level-9 riders can kill
   a level-3 player arriving at the Horse-Master's yurt and send them
   275 m back to the fire. Give the host a route along a higher ridge
   beyond the approach to the yurt and the running ground. At level 3,
   follow the tracked route after dark, speak to the Horse-Master and
   start the stallion step without drawing the host. Verify the host
   still rides the upper ridge after dark.
4. **Open the way back to Sky Meadow.** The camp-respawn route can lead
   into the cliff foot and leave a walker stuck there for 15 game
   minutes. Mark the camp turn and the last approach to the yurt.
   Carry the route up the switchback, with protection where it skirts
   a lethal drop. Clear the wedges at the corral fence and cart,
   through the trees and between the balbal stones. From an actual
   fire respawn, reach the yurt with the tracked route in under three
   game minutes on foot, once by day and once by night. Traverse the
   tree and stone approaches in both directions and ride the safe
   grades through the switchback without sticking or stalling.
5. **Keep the camera clear.** A dismount and bow draw at the crag can
   bury the crosshair in rock. A wolf or yurt corner can fill the
   follow camera, and the talk camera can sit in the rider's hat or
   quiver. The Rim of the Sky reveal can end on dark grass. Repeat the
   crag dismount and draw facing into and along the rock, turn through
   a close wolf fight, and talk to the elder from both sides of the
   yurt. Keep the reticle or speaker clear in each case. Trigger the
   Rim reveal in daylight and after dark and keep the valley and peaks
   readable in both frames.
6. **Toggle desktop bow aim.** Right-click on a drawn bow currently
   drops aim on release. One click should enter aim and hold it through
   release, the next should exit aim. Holstering returns to third
   person and clears the toggle. Check the sequence on foot and from
   the saddle.
7. **Make panels and prompts predictable.** Escape can close the map
   and reopen Pause, then fail to close Pause. Close one layer per
   press and return to play after the last. Check Escape from a
   gameplay map, from a map opened via Pause, and from Pause itself.
   Switch between desktop and touch layouts while aiming, then resume
   play without a pointer-lock error or trapped input. In camp, circle
   the elder's and trader's yurts and verify that the visible prompt
   opens the person or object it names with one tap, including when a
   second use spot is nearby. On the map, separate the Horse-Master's
   Yurt and Running Ground labels so both can be read at phone size.
8. **Show the equipped Felt Shapan.** The shop and bag show a white
   coat, but the rider stays in blue. Buy and equip it, then see the
   white coat in the world and the armour change in Saddlebags. Reload
   and verify both persist. Swap back and see the look and armour
   return with the next equipped coat.
9. **Make the lamb prompt reachable.** A player can circle a found
   lamb because the pick-up needs an approach within about one metre.
   Offer the prompt within two metres on open ground. Approach one
   lamb from either side, collect it with one tap, and finish the
   quest with exactly five credited lambs.

## Five borrows, ranked

### 1. Earn a first ride

**Expected lift** W1 6 → 7, W9 6 → 7, M6 6 → 7, U11 4 → 6.

**Build**

Make the first wolf lesson into a short camp job. Let Sarybai offer it
within 15 seconds of opening the conversation. At the meadow edge,
show a one-time guard hint at the first visible windup and a dodge
hint at the next. Give the player an opening to land a sabre skill
after either defence. Hand in at the corral for the level-2 payoff
and a loan of a steady aul mare. Let the player steer a 45–75 second
ride through three ribbon markers along the river terrace. The last
rise should reveal the wild herd across the valley. Return the mare
at the corral and put the next bow lesson in view. The later stallion
step is where the player earns and names their own horse.

From a fresh touch save, reach the hand-in by minute five and ride by
minute ten, before the bow hunt. Check that successful guard and dodge
each leave time for the skill, and that first-use hints match the
current input and stay dismissed after a retry. Time two 15-minute
openings by the game clock, one going straight to the job and one
taking a camp detour. Aim for a new sight or sound every 20–40 seconds
on average, an interaction every 1–2 minutes and the herd reveal by
minute ten. Take the timing from the scene and player actions, with
reward banners and repeated messages excluded.

**Source**

Brasscap R2 (`brasscap-clean-room` at `55cc2189f87d`) sets up a
first hunt and hand-in within the opening minutes, offers a borrowed
tool and a safe place to try it, then alternates low-pressure
activities with fights. The W9 runs averaged about 30–31 seconds per
notice. U11 records first-use coach hints. The new ride takes the role
of this practice beat. The riding course's visible gates are in
`docs/media/features/README.md` under Round the Rim.
[Brasscap R2 merged review](../../cleanroom-brasscap-r2/REVIEW.md)

### 2. Riders answer the flock alarm

**Expected lift** M1 5 → 7, M4 6 → 7, W11 6 → 7, U10 4 → 6.

**Build**

Add two named local riders who pass through Aq Bulaq and take short
routes out to the grazing ground. After the first wolf lesson, let
Wolves at the Flock start on its own, even while the player is
shopping or riding. A shepherd raises smoke visible from the bridge
and the river terrace. Within sight or hearing of the alarm, show
the direction and a 90-second countdown in the activity chip while
the story objective stays pinned. The riders head to the corral on
their own and turn the flock toward the gate. The player's job is
to drive off the wolves. Show the full flock back inside on success,
or a damaged hurdle and one missing lamb on expiry, before the
next reset.

Add one Camp Talk drawer behind an icon with an unread badge. The
same riders who appear in the world report the attack and its outcome
there, and answer three quick replies for location, help and thanks.
Check while browsing the trader that the alarm fires independently,
then open the drawer and ask where help is needed. Find both named
riders at the pen, verify that the countdown survives a pinned main
quest, and play the success and expiry branches. The flock, riders'
lines and reward should agree on which branch happened.

**Source**

Cratefall R3 (`showcase-zone-clean-room` at `f565b754b7a8`) ties a
visible distant signal, timed event and named arrivals to the same
world activity. The timer ran while reviewers did other work and
one reviewer crossed the zone toward it. M1 records named arrivals
and quick replies, and U10 records the collapsed chat badge. See
`docs/media/features/README.md` at `17710a1`, under Zone event and
Zone chat. [Cratefall R3 merged review](../../cleanroom-cratefall-r3/REVIEW.md)

### 3. Keep the riding HUD quiet

**Expected lift** U3 4 → 6. Measure the phone layout in both rotations
and keep U4 unscored until a real phone run.

**Build**

Leave the way to the next objective visible as a short line under the
minimap. The same chip shows the flock alarm, courier clock or race
clock when relevant and returns to the objective on resolution. Give
the player's current timed activity priority over a distant alarm.
Show HP during combat and stamina when it is spent. Use one one-line
toast slot for 2.5 seconds, with overlapping rewards combined into one
line or saved in the log. Put infrequent actions behind one menu.

Keep the right-thumb slots fixed in each rotation. Use at most seven
fight buttons even when the rider has a bow, unlocked skills and a
stocked potion. The primary is about 18% of landscape screen height.
The other controls have at least 44 pt touch targets. Anchor to the
safe area and keep name tags clear of the controls. Outside menus,
keep the middle 30–70% of width and 22–75% of height for world prompts,
combat text, the crosshair and waypoints.

On an iPhone 17 Pro in portrait and landscape, ride, aim, fight on
foot and mounted, use a potion, then finish a courier run while the
flock alarm is active. Check that reachable controls keep their
positions between states and no controls or names overlap. Trigger
a discovery, quest update and loot reward together and count one
visible toast. When control returns to exploration, check the next
objective is back and the combat HP bar has gone.

**Source**

Outside bar. Jake's HUD rulings call for one activity chip, one
2.5-second toast, combat-only HP and fixed thumb slots. The phone
reference is a clear safe area and reachable controls in both
orientations. [Catalogue, U3–U4](../../CATALOGUE.md#u3-hud)

### 4. Give the horse a readable head and working reins

**Expected lift** A8 6 → 7.

**Build**

Start with Tulpar and the loan mare, then use the same proportions
for the herd. Give the head a taper from brow to muzzle, separate
ears and cheeks, and a blaze that follows the face. Keep the felt
saddle blanket, leather straps and bit readable at riding distance.
Carry the reins from bit to hands through a hard turn, gallop,
jump and landing. When the horse grazes riderless, let them hang
with slack. Show a clear gather, take-off and landing recovery over
a corral-height rail. Keep the existing variety of herd coats.

Check a front, side and three-quarter view at the corral. Watch a
10-second portrait ride with a turn and rail jump, plus a close
riderless graze. The reins should stay attached throughout, with no
fold through the neck or hands. Ride alongside the herd at the
same camera distance and verify that the nearest animals share the
new silhouette and distinct gaits.

**Source**

Cratefall R3 (`showcase-zone-clean-room` at `f565b754b7a8`) A8
records a readable head, saddle and tack, and an articulated gallop
with recovery over fences. The mounted lap had 12 rings and four
fences, enough to see repeated acceleration, turns and landings.
The eight-second ride is indexed in `docs/media/clips/README.md`
at `17710a1`. [Cratefall R3 merged review](../../cleanroom-cratefall-r3/REVIEW.md)

### 5. Give the barrow and its defenders distinct forms

**Expected lift** A4 6 → 7, G2 6 → 7, P1 6 → 7.

**Build**

Dress three existing spaces at walking and fighting distance. Make
the antechamber a cut-stone threshold with horse carvings, the Hall
of the Forty a ring of weathered rider effigies, and the gold chamber
a corbelled burial vault with a low amber rim around its centre. Give
the Captain of the Watchers a forward-leaning carved-stone silhouette
with a narrow crest and the Khan an upright profile with layered
gold armour and a tall crown. The Khan's crown and shoulder outline
should still read against the sky in the saddle chase. Put enough
light on the silhouettes to read their windups and leave the lines
of travel and the view to the mound exit clear.

Walk and turn all the way around in each of the three spaces at phone
size, including looking back from its exit. Check that the setting
still reads from the floor and at the arena edges. In 10-second
portrait clips, identify each defender from its silhouette with its
name hidden, including the Khan in the chamber and on the surface.
On a fresh main-quest run, take the key, reach the chamber, follow
the breakout, and finish from the saddle.

**Source**

Cratefall R3 (`showcase-zone-clean-room` at `f565b754b7a8`) gives
its six enemy families and named opponents distinct silhouettes and
makes the boss hall identifiable through purpose-built stone and
metalwork, a runway and light from high windows. Use that division
of strong shapes and set dressing for the two defenders and three
spaces already in the barrow. See `docs/media/zone/README.md` at
`17710a1`, under The Crate Titan's arena.
[Cratefall R3 merged review, G2, A4 and P1](../../cleanroom-cratefall-r3/REVIEW.md)

## Projected scores

Estimates apply after all checks pass. Each category is the mean of
its scored criteria. U4 and P6 remain `?` and are omitted from the
means. Categories have equal weight in the overall score.

| Category | Fix first | Borrows | Before → after |
|---|---|---|---:|
| G | G4 6 → 7 | G2 6 → 7 | 6.33 → 6.67 |
| W | W10 6 → 7 | W1 6 → 7, W9 6 → 7, W11 6 → 7 | 7.08 → 7.42 |
| M | M7 5 → 6, M9 6 → 7 | M1 5 → 7, M4 6 → 7, M6 6 → 7 | 6.42 → 6.92 |
| A | A1 5 → 6 | A4 6 → 7, A8 6 → 7 | 5.88 → 6.25 |
| U | U2 0 → 6 | U3 4 → 6, U10 4 → 6, U11 4 → 6 | 4.90 → 6.10 |
| P | P4 5 → 6 | P1 6 → 7 | 6.33 → 6.67 |

**Projected overall 6.67/10**, calculated before rounding the six
category means.

## Not this round

- Camp residents' full day and night routines and a wider set of talk
  animations. This round follows two riders and one happening.
- Inventory comparisons, wider map planning and a desktop HUD refit.
- New bounties, a tenge sink and a rework of kill XP or level colours.
- A whole-valley art pass, eagle close-ups and a wider combat rebalance.
- Scoring sustained phone frame rate or judging the audio mix.

Done when the fix-first reproductions pass, all five borrows pass
their player checks, and a fresh touch save reaches the completion
card from level 1 through a death and Continue with progress intact.

```json
{
  "room": "Nalati",
  "slug": "nalati",
  "author": "codex",
  "review_sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
  "fix_first": [
    "Replace the blank boot",
    "Separate the first wolf fights",
    "Keep the night host off the horse step",
    "Open the way back to Sky Meadow",
    "Keep the camera clear",
    "Toggle desktop bow aim",
    "Make panels and prompts predictable",
    "Show the equipped Felt Shapan",
    "Make the lamb prompt reachable"
  ],
  "borrows": [
    {
      "title": "Earn a first ride",
      "criteria": ["W1", "W9", "M6", "U11"],
      "source": "Brasscap R2"
    },
    {
      "title": "Riders answer the flock alarm",
      "criteria": ["M1", "M4", "W11", "U10"],
      "source": "Cratefall R3"
    },
    {
      "title": "Keep the riding HUD quiet",
      "criteria": ["U3"],
      "source": "outside"
    },
    {
      "title": "Give the horse a readable head and working reins",
      "criteria": ["A8"],
      "source": "Cratefall R3"
    },
    {
      "title": "Give the barrow and its defenders distinct forms",
      "criteria": ["A4", "G2", "P1"],
      "source": "Cratefall R3"
    }
  ],
  "projected": {
    "G": 6.67, "W": 7.42, "M": 6.92, "A": 6.25, "U": 6.10, "P": 6.67
  }
}
```
