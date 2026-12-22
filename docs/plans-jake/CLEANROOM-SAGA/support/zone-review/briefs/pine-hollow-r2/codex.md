# Round-2 brief: Pine Hollow

> Codex · 2026-12-22 · Round 2 refresh

Reviewed at `035c546319348579e0e05c5d80d17a75182313fe` . Merged score
**6.42** , seventh of nine clean rooms. The catalogue now includes
Driftwood R3 at 7.56, first of nine. Pine Hollow still has its December
4 review scores.

| P Polish | A Animation | U UI/HUD | G Graphics | M MMO | W Zone/content |
|---:|---:|---:|---:|---:|---:|
| **5.50** | **5.88** | **6.40** | 6.83 | 6.92 | 7.00 |

Polish, animation and UI are the weakest categories, in that order.

## Fix first

**Landed since review.** `7fe9870` and `c819ab9` add automatic terrain
recovery and Journey → Unstuck, harden Continue and other placements,
and correct the old bridge's obstructed respawn. Keep that recovery. The
review's southbound deck drop and named bank approaches still need clean
traversal.

No scored criterion was 0–2. Clear these player-facing failures before
the five borrows.

- **Bridge, banks and signed routes.** Keep the southbound bridge lane
  on the deck and give the river a walkable exit clear of the abutment.
  Give the Castor Wood and Amber Shore approaches a clear footing line
  and route the opening waypoint along the signed road to the lodge.
  Walk both edges of the deck in both directions, swim out from the
  abutment, and follow both bank approaches without a sideways jump,
  forced relocation or stalled stride.
- **Camera through solid scenery.** At the bridge foot, forest banks,
  canopy rail and Crown rim, draw the camera in before a solid fills the
  frame and fade foreground foliage before it hides the hunter or a
  target. Walk and turn through a full circle at each spot in portrait
  and landscape without the lens entering a solid or a pale slab
  covering the player.
- **Gate-hall spawns.** The camp's 20 m radius and 26 m spawn exclusion
  can leave the objective at 0/5. Put five reachable crawlers in play
  from the centre as well as from the doorway, with room to react to the
  first one. Clear all five from a fresh approach on each route without
  stepping out to trigger a spawn. The next story step must open on the
  fifth kill.
- **Talk and hand-in prompts.** Let the player select Caelith beside the
  archive bench and Maren on the crowded porch with an event running.
  Interact once with each talk prompt and advance the quest. The bench
  and Join remain separately selectable.
- **Wave numbering.** Have the Reed Turn and Barrow Sawmill tracker and
  toast use the same current wave. Check both displays on every wave,
  including first spawn and the last wave, and verify the tracker clears
  on success or timeout.
- **Title and desktop pointer.** Close Settings on the title and click
  New Journey directly. In play, close a panel and check that the first
  right-click toggles aim and the next click lowers the weapon.
- **Willem's story state.** Speak to him before taking Aldo's lead,
  during the rescue and after it. His recovery line plays only after the
  rescue.
- **Bulk selling and bag controls.** Sell all junk with a pelt and a
  tonic in the bag. The pelt sells and appears in Buy Back, and the
  tonic count stays put. Give bag controls readable accessible labels
  and check that a keyboard user can identify and activate each focused
  control.
- **Attack pileups.** In the opening wolf-and-boar overlap, a Hush pack
  and the Amber Hart and Old Greybark encounter, cap simultaneous
  committed attacks at two, including boss adds. Give each legend its
  own readable engagement boundary. Check that the second legend stays
  out of the first fight, every imminent off-screen hit has a
  directional warning, and the hunter can move as soon as a visible
  stagger ends.
- **Input hints and the dodge cue.** The loading tip and first-use
  prompts must tell touch players which control to tap and desktop
  players which key or button to use. Dodge once in each layout and hear
  one cue when the move starts.
- **Visible stand-ins.** Give the Wounded Carter a recognisable wheeled
  wagon, a horse and a visible carter. Replace the Great Forge's red
  cube with a forge part with a readable purpose. Give the lever rifle
  and Thunderbore finished iron sights, distinct profiles and working
  hands. Walk around the wagon and forge, then aim, fire and reload both
  weapons in each layout. The target and the next shot's sight picture
  must stay legible.

## Five borrows

### 1. Finish the world at walking distance

**Lift:** P1 5 → 7, P2 5 → 7, P3 5 → 7, G4 6 → 7, G6 6 → 7.

**Build.** Finish the ordinary approaches and reverse views in all three
realms. At the bridge, give the fallen log intact bark and the underside
credible supports. In Brakkenhold, give the market vault and outer
stalls readable structure above lantern height, dress one deep gallery
through to its far end, and give the thane's table a worked stone edge
and Glimmerdeep's crystals fractured faces with mineral texture. Against
the canopy sky, finish the undersides of the Whisper Lift landing and
the Crown's far limbs. Use a lit stall, deck lantern or break in the
trunks to draw the eye toward the next walkable opening. At the Reed
Turn, keep smoke readable from 100 m and thin it near the ground so the
crossing stays visible. On the Crown, put the King's warning light along
the roots and ground it threatens.

Check a walking approach and a full turn at the bridge foot, market
hall, deep gallery, lift landing and Crown rim. Include a look up from
below the canopy and a look back from the high deck. From normal play
distance those views should hold up without smeared bark, flat glow
across the lens or lit props floating in a black void. Shoot one
uninterrupted 10-second portrait take each through the Reed Turn and
across a Crown attack.

**Source.** Driftwood R3 leads G4, G6 and P1 and shares the best P2 and
P3. The port holds up through a full turn, and the view off the cable
and from the water shows finished undersides. Its distant tower and near
rails guide the eye, and foam marks the tide line in the world. Take the
coverage and how effects mark a physical edge.
[Driftwood R3 finish review](../../cleanroom-driftwood-r3/REVIEW.md)

### 2. Make the first hunt teach the Crown fight

**Lift:** A3 6 → 8, A4 6 → 7, A5 6 → 7, W1 6 → 7, M6 6 → 7, M7 6 → 7.

**Build.** Give Maren's four wolves two dry clearings on the signed
trail. Use a crouch and weight shift before the lunge. A wounded wolf
can retreat to the edge of its clearing and face the hunter again. Keep
enough room to read the wind-up and fire before it can reset. Put the
root clue at the end of that route so the first rifle fight leads
directly to Maren's revolver. Have one weak-spot shot change the
exchange visibly, with a flinch, exposed recovery and a brief impact
beat that leaves aim responsive. Give bark, hide and metal distinct
impact reads. Check the Lodge Rifle, lever rifle and Thunderbore for
distinct recoil, reload and recovery silhouettes from first person, with
impact and death readable through the shot.

Carry that timing into the late fights. Give Duskmantle articulated
wings with a distinct bank and dive, give the Amber Hart a clear chest
and leg silhouette, and build the Hollow King from layered living bark
with branching antlers. Show three different readable tells for the
King's charge, stomp and root sweep before their markers, then give each
a punish window. In a fresh 15-minute walk, find one fight by minute
three and turn in the first hunt for the revolver by minute eight. In
the Hush and on the Crown, have a player call the attack from the motion
before reading its marker, dodge it and land a shot during the recovery.

**Source.** Driftwood R3 led W1, M6, A3 and A5, and tied for M7 and A4.
One lane turned in the first quest in five minutes. The first session
paid off in a boss or an event and a weapon upgrade. Wind-ups show in
the body before the ground tell, and hit-stop, knockback and a distinct
recovery make timed attacks pay. The eight-second portrait sword-fight
clip shows how much feedback a short exchange can carry.
[Driftwood R3 combat review](../../cleanroom-driftwood-r3/REVIEW.md)

### 3. Give the hunter and lodge cast faces, gear and gestures

**Lift:** A1 6 → 7, A2 6 → 7, A6 5 → 7, A7 6 → 7.

**Build.** Refine the hunter's face, fingers and boots at dialogue
distance, and let two equipped charms show on the cloak or belt. At the
lodge, make Maren, Aldo and Bess identifiable by outfit silhouette and
face. Give each a short action suited to the work already going on in
the yard. Let Maren inspect the root and then look back up at the hunter
during hand-in, and have the nearest worker turn toward an active fight
and step clear. Give the hunter planted stops and slope turns and
separate the vault from the climb.

At the lodge, hide nameplates and identify all three characters by
outline, then watch each at talk distance and see their job action
within 30 seconds. Play the root hand-in in portrait and check that
prop, hands and face stay visible for both beats. On a bank, film a
start, stop, turn and vault in one unbroken play take, with the feet
settling where the body stops.

**Source.** Driftwood R3 is the clear A6 leader and shares the best A1,
A2 and A7. Its hero visibly carries changing equipment and his ordinary
starts and stops flow. Keeper Fitch holds up in a close talk shot, and
the crown scene gets a story beat across with face, hands and a held
prop. Borrow that amount of acting for one existing hand-in and the
silhouette differences for the three characters a fresh player meets.
[Driftwood R3 animation review](../../cleanroom-driftwood-r3/REVIEW.md)

### 4. Give the Hunters' Horn a badge and the fight room to breathe

**Lift:** U3 5 → 7, U5 5 → 7, U10 6 → 7, U11 6 → 7.

**Build.** In phone travel, put the next step in one small chip beneath
the map. Let an event take over that slot while joined and return it
when the event ends. Put Horn messages behind a single unread badge and
keep replies and marked leads in the opened Horn. Give rewards and
progress one line in one toast slot for 2.5 seconds, combine duplicate
notices and hold large quest cards until the fight clears. Show health
in combat. Let first-use prompts fade when the player performs the
action and keep the instructions available in Help. Keep stick and
action anchors fixed within each orientation, up to seven thumb buttons
in a fight, with one large primary and other targets at least 44 pt.

On desktop give the ranger a keyed weapon and utility hotbar with ammo
and cooldown, a target frame with level and health, an XP strip and an
edge chat window with Horn and combat tabs. Bag and journal open as
windows. Check travel, drawn combat, an event wave and a hand-in with
unread Horn messages and a reward arriving together at 402 × 874, 874 ×
402 and 1440 × 900. The centre stays clear of panels, the stick,
waypoint and health stay clear of one another, and the Horn never covers
play until opened. Repeat the first actions after Continue and check
that their tips stay dismissed.

**Source.** Mossgate R3 leads U3 at 7. Its travel view fades health and
the large tracker and lets an event take over the next-step slot.
Driftwood R3 shares the U5 lead at 8 and scores 7 on U10 and U11. Its
desktop hotbar has key labels and cooldowns, plus a target frame, XP and
small chat. On phone chat is an icon and badge, and hints show at the
moment of use. Use the catalogue's outside bar for touch reach and
overlap.
[Mossgate R3 review, U3](../../cleanroom-mossgate-r3/REVIEW.md) ·
[Driftwood R3 HUD review](../../cleanroom-driftwood-r3/REVIEW.md)

### 5. Make the lodge horse read at every gait

**Lift:** A8 6 → 7, M8 6 → 7.

**Build.** Give the lodge horse a shaped shoulder and neck, a bay winter
coat and a worn leather bridle and saddle that hold up at mounting
distance. Show a planted walk for the paddock, a clear trot on the road
and a gallop with a longer stride, lower rider posture and distinct
footfall timing. Give the owl by the lodge a perched pose and two
deliberate wingbeats as it leaves. Let the horse come to an open spot
beside the road on a whistle and give enough room at the paddock gate to
turn or dismount.

Whistle from 20 m on the road and board within eight seconds. Walk a
tight turn by the paddock, trot out and sustain a gallop for eight
seconds on the first long straight. From a portrait side view identify
all three gaits from the footfalls and rider pose. Dismount on the open
shoulder with footing, and trigger the owl's departure from its perch
once in normal play.

**Source.** Nalati R2 ties Driftwood R3 at A8, and its mount is a better
reference for weight on four feet. Its horses have three readable gaits
and a rider who folds forward into the gallop. The media shows one
eight-second gallop and the review times a 30 m whistle approach at
about four seconds. Borrow the gait contrast, tack finish and a short
mounted route.
[Nalati R2 review, M8 and A8](../../cleanroom-nalati-r2/REVIEW.md)

## Projected scores

These are estimates from the merged review scores after the fix-first
work and all five borrows pass their checks. Scores already at 7 or
above carry forward. U4 and P6 stay **?** pending play on a real iPhone
in both orientations. Check touch reach and overlap, and record frame
time and heap over a 20-minute run that includes the lodge, market and a
fight.

| Category | Changed criteria | Projected |
|---|---|---:|
| P | P1 5 → 7, P2 5 → 7, P3 5 → 7, P4 5 → 7, P5 6 → 7 | 42/6 = **7.00** |
| A | A1 6 → 7, A2 6 → 7, A3 6 → 8, A4 6 → 7, A5 6 → 7, A6 5 → 7, A7 6 → 7, A8 6 → 7 | 57/8 = **7.13** |
| U | U3 5 → 7, U5 5 → 7, U10 6 → 7, U11 6 → 7 | 70/10 = **7.00** |
| G | G4 6 → 7, G6 6 → 7 | 43/6 = **7.17** |
| M | M6 6 → 7, M7 6 → 7, M8 6 → 7 | 86/12 = **7.17** |
| W | W1 6 → 7, W10 5 → 7 | 87/12 = **7.25** |
| **Overall** | Mean of the six category averages before rounding | **7.12** |

The P4 and W10 gains depend on clean walking and camera clearance,
following the catalogue's outside bar. The P5 gain depends on clearing
the title, camp and hand-in blockers in a fresh run and checking
Continue and death/retry. The horse and bank fixes together earn M8. M11
stays at 6.

## Not this round

- A day/night cycle and routes that change on a return visit.
- A late silver sink, wider gear progression and level colours across
  the bounty board.
- New conditions for wave events or an ambush for the Carter's escort.
- Changing the boss checkpoint attrition rule or adding another mount or
  race.

```json
{
  "room": "Pine Hollow",
  "slug": "pine-hollow",
  "author": "codex",
  "review_sha": "035c546319348579e0e05c5d80d17a75182313fe",
  "fix_first": [
    "Bridge, banks and signed routes", "Camera through solid scenery",
    "Gate-hall spawns", "Talk and hand-in prompts", "Wave numbering",
    "Title and desktop pointer", "Willem's story state",
    "Bulk selling and bag controls", "Attack pileups",
    "Input hints and the dodge cue", "Visible stand-ins"
  ],
  "borrows": [
    {"title": "Finish the world at walking distance", "criteria": ["P1", "P2", "P3", "G4", "G6"], "source": "Driftwood R3"},
    {"title": "Make the first hunt teach the Crown fight", "criteria": ["A3", "A4", "A5", "W1", "M6", "M7"], "source": "Driftwood R3"},
    {"title": "Give the hunter and lodge cast faces, gear and gestures", "criteria": ["A1", "A2", "A6", "A7"], "source": "Driftwood R3"},
    {"title": "Give the Hunters' Horn a badge and the fight room to breathe", "criteria": ["U3", "U5", "U10", "U11"], "source": "Mossgate R3"},
    {"title": "Make the lodge horse read at every gait", "criteria": ["A8", "M8"], "source": "Nalati R2"}
  ],
  "projected": {"G": 7.17, "W": 7.25, "M": 7.17, "A": 7.13, "U": 7.00, "P": 7.00}
}
```
