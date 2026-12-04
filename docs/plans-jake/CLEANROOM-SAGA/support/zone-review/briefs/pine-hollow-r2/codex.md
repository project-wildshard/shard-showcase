# Pine Hollow — Round 2 brief

> Written by: codex
> **State:** draft, 2026-12-04.

V2 review SHA `035c546319348579e0e05c5d80d17a75182313fe`.
Reviewed overall **6.42/10**.

| G | W | M | A | U | P |
|---:|---:|---:|---:|---:|---:|
| 6.83 | 7.00 | 6.92 | 5.88 | 6.40 | 5.50 |

Below 7, weakest first, are P (polish), A (animation and detail),
U (UI and HUD), G (graphics) and M (MMO play).

## Fix first

Make these repairs before adding features. Every scored criterion
was above 2. Several ordinary play actions still stall or misfire.

- **Free the title and aim controls.** Closing title Settings on
  desktop captures the cursor and blocks New Journey. Close Settings
  twice, click New Journey directly and reach the South Track. In
  play, open and dismiss a panel with a ranged weapon drawn. The
  first right-click in play should toggle aim, and the second should
  lower the sights.
- **Agree on the current wave.** Reed Turn and Barrow Sawmill can
  show Wave 2 in the tracker while the toast announces Wave 1.
  Complete both Reed Turn waves and all four at the sawmill. The
  count starts at 1 in both places, advances once when the next wave
  starts, and clears when the event ends. At Reed Turn, also let the
  timer expire and check that the crossing receives the replacement
  wolves.
- **Unstick the bridge and banks.** The southbound bridge shoulder
  can drop the hunter into the river against the abutment. Castor
  Wood and Amber Shore can leave the hunter running in place. Walk
  the bridge in both directions along its centre and inside both
  edges, then enter the river deliberately on both sides and swim
  to a usable exit. From three headings on each bank, walk up the
  marked grade with ordinary forward input. The feet should agree
  with the motion. Repeat movement under attack in the late Hush,
  where the level-15 hunter once stopped responding for seconds.
  Check that any intended stagger or root has a readable tell and
  that ordinary movement resumes when it ends.
- **Let the gate-hall camp spawn.** A hunter inside the 20 m camp
  radius can keep the 26 m spawn exclusion active and leave "Clear
  the crawlers 0/5" stranded. Enter Brakkenhold's gate hall on the
  story step and stay at the centre. Engage and clear all five
  crawlers without having to retreat from the hall. Repeat after
  leaving and re-entering during the step. The count should match
  actual kills and the step should advance once.
- **Give talk and hand-in their own prompts.** The archive bench
  can take Caelith's interaction, and the lodge crowd or an event's
  Join prompt can take Maren's. At the archive, approach Caelith
  with the moonwell step active and interact once with him named in
  the prompt. Turn toward the bench and open crafting separately.
  At the lodge, accept and hand in with Maren while a nearby event
  is joinable. The named action should fire on the first press with
  keyboard or touch, and the event should still be joinable on its
  own prompt.
- **Show Willem's recovery after the rescue.** At Tanner's Camp,
  Willem talks as if his leg is mending before Aldo sends you. Visit
  before accepting, during the rescue and after reporting it. Each
  visit should match the current state, and reloading before and
  after the rescue should preserve the appropriate dialogue.
- **Keep supplies when selling junk.** Bess's Sell All can take
  the tonics a hunter is relying on. Make the bulk action "Sell
  junk" and show its contents and total before confirmation. With
  pelts, tonics and a draught in the bag, sell the pelts in bulk,
  verify the purse and supply counts, then deliberately sell one
  tonic and buy it back. Repeat in portrait and on desktop.
- **Replace the stand-ins on the played route.** The Wounded Carter
  has a red box for a wagon. Give him a visible injured pose, a
  hitched horse and a timber cart with wheels and an axle. At the
  Great Forge, replace the red cube with a working hearth and
  readable firebox. Give the thane's table a supported stone or
  timber form and Glimmerdeep's crystals varied fractures and
  surfaces that catch the mine light. Walk around the escort and
  forge at normal play distance, escort the cart to its existing
  destination, and inspect the table and crystals from two sides.
- **Clear the two blocked sights.** Holt's Lever Rifle and the
  Thunderbore put solid blocks over the target. Give both shaped
  sight pictures and reduce the portrait stock and gloves so a
  weak point stays visible. For each gun, draw, aim, shoot and
  reload or recharge as appropriate in both touch orientations and
  on desktop. Hold on a small target through the aim transition,
  then check that the impact and the target's reaction are visible
  as the weapon settles. Check that the pistol clears the desktop
  weapon bar too.
- **Keep threats and controls visible.** When the Reed Turn smoke
  reaches the ground it can mask the approach. Keep the high plume
  and thin its foot. At the Crown, keep the King's green attack
  local to its danger area so the hunter can still read the next
  tell and escape lane. Keep open cards clear of the landscape
  stick and give the waypoint and combat HP space. Trigger the
  herald, stack a reward with a quest update in combat, and dodge
  through a Crown phase in both touch orientations. The route,
  threat and relevant input should remain visible and usable.
- **Stop overlapping attacks and accidental legend pulls.** Hounds
  start their attacks together, Hush packs dogpile the hunter, and
  the Amber Hart can join Old Greybark. Allow one simultaneous attack
  in Stillwater and two elsewhere, including event reinforcements and
  the King's summons. Keep the two legends out of each other's
  engagement areas. Test a hound pack and a Hush pack for the limit,
  fight each legend alone and walk the path between them with neither
  boss bar activating.
- **Check prompts and feedback at first use.** Touch players see
  keyboard instructions, some bag controls have no accessible name,
  and the dodge cue is silent. On a fresh touch start, check the
  first walk, shot and reload against the actual controls. On desktop,
  check a keyboard user can identify the bag actions. Dodge twice in
  quick succession and check each successful dodge gives one audible
  cue at its start.

Done when those checks pass and a fresh level-1 save walks the story
to "The Heartpine Wakes", with ordinary movement and prompt presses
through the Ashcloak palisade, Glimmerdeep ledge, Silverbough heart
tree and the sap descent. Check one death and respawn along the way.

## Five borrows, ranked

### 1. Give each attacker its turn

**Expected** M7 6 → 7, A5 6 → 7.

**Build**

In Stillwater, one attacker may commit to a damaging move at a time.
Everywhere else, cap committed threats at two per hunter, counting
the wind-up through the last damaging part of the move and including
the King and his adds. Nearby enemies can stalk, reposition or recover
while they wait. Count across adjacent packs so luring two packs
together still gives the same limit. Break pursuit back at each pack's
home ground to keep a retreat usable.

Give the wolf lunge, Ashridge hound rush, Hush stalker strike and
King's root sweep distinct body tells followed by a recovery the
hunter can shoot into. When a damaging move starts outside the view,
show an edge cue on the side it comes from for at least 0.5 s before
impact. Keep it visible with sights raised. Plant animal feet when
they back off on slopes.

Check a Stillwater pack at level 1, two converging packs at Ashridge,
the Hush stalkers and a Crown phase with adds. Log the peak number of
committed threats in each fight. Turn away before a wind-up and verify
the cue gives the correct side at least 0.5 s before impact. Check one
tell, dodge and return shot per fight in portrait.

**Source**

Cratefall R3 uses one opening camp attacker and at most two outdoor
attackers, with directional edge warnings and distinct wind-up poses.
Its merge observed one peak attacker at level 1. The queue still
killed an idle player who had pulled several camps. The numbers come
from the M7 play check, with the telegraph shape in the current media
for `showcase-zone-clean-room` at `17710a1`,
`docs/media/combat/README.md`, “A telegraph: red means leave”.
[Cratefall R3 review, M7 and A5](../../cleanroom-cratefall-r3/REVIEW.md)

### 2. Make the next stretch of trail readable

**Expected** W10 5 → 7, M8 6 → 7, G4 6 → 7, P3 5 → 6,
P4 5 → 7. These gains include the bridge and bank repairs above.

**Build**

Dress and test five existing approaches. Use the lodge eaves from
South Track, a bridge-end lantern on the river path, the high-water
trail through Castor Wood and Amber Shore, the lit threshold into
the Brakkenhold gate hall, and the rail and landing at the Whisper
Lift into Silverbough. At each fork, make the next landmark visible
before the turn. Lead the waypoint along the safe route to the correct
deck, tunnel or bank. Use timber rails or rooted barriers wherever
the waymarked path runs beside a drop, with obvious exits at deliberate
water entries. Use packed duff, exposed roots and stone where the
camera can see the river edges close up.

As the hunter turns near trunks, walls and porch posts, draw the
camera in before the lens intersects a solid. Keep nearby boughs and
stippled fronds from filling the image. Walk all five approaches in
portrait with one full turn at each junction or landing. Check the
next bearing at every fork, one clear swim exit on either side of the
bridge and one horse ride along the bank route. The track should keep
forward motion and the turn should keep the hunter and a usable lane
in view.

**Source**

Outside bar. The catalogue's W10 asks for visible landmarks, edges
that hold and a clear waymarked path. G4 asks for ordinary road angles
that hold through a full turn. P4 calls for a camera that pulls in at
rock and paths that stay clear underfoot.
[Catalogue, W10, G4 and P4](../../CATALOGUE.md)

### 3. Pay off Amber in the Tracks in five minutes

**Expected** W1 6 → 7, M6 6 → 7.

**Build**

Keep Maren's briefing and the wolves dissolving into amber light.
From the porch, mark one dry glade on a short trail within sight of
the lodge approach. Lay one readable set of amber tracks into it.
Put the four quest wolves in two pairs on either side of the glade;
leave enough clear ground for the hunter to dodge and for the waiting
wolf to circle. A wounded wolf can break line of sight briefly and
reappear within the glade while the hunter stays within the hunt.
After the fourth kill, expose the root sample in view and point the
hunter back up the dry trail. Give the current XP and Marshal's Six
on the return. Let the hunter try one cylinder on a practice stump
by the lodge before Aldo points them onward.

Time two fresh portrait starts from first movement, with ordinary
aiming and no shortcuts. Reach Maren by 1:30, see the first attack by
2:30, and turn in the root and receive the revolver by 5:00. In each
run, wound one wolf and let it retreat. It should remain possible to
finish the same exchange from dry ground. In a 15-minute sample, the
new gun should have a clear use in the next hunt.

**Source**

Cratefall R3 chains one legible first job, five foes and a quick
hand-in that gives a level and funds a different weapon. Codex reached
the range with the new weapon inside five minutes. Its current media
shows the handoff in a seven-second opening and the single counted job
on the quest panel (`showcase-zone-clean-room` at `17710a1`,
`docs/media/clips/README.md` and `docs/media/hud/README.md`).
[Cratefall R3 review, W1 and M6](../../cleanroom-cratefall-r3/REVIEW.md)

### 4. Let the hunter open the Horn

**Expected** U3 5 → 7, U10 6 → 7, U11 6 → 7.

**Build**

Make the Hunters' Horn an icon with an unread badge. Open reports,
replies and lead marking from that icon. Put the tracked objective in
one short chip under the minimap. Let an active happening use that
chip for its current wave and time left, then restore the story step.
Use a single edge toast slot for 2.5 s at a time. Combine repeats from
one kill and keep the full result available in the journal. Hold
large quest cards until the hunter is out of combat. Show HP in combat
and keep the aim, fire and reload buttons in their usual places.

Show walk, draw, aim, fire and reload hints once each, in the current
input's terms. Check a fresh save and a reload in portrait, landscape
and desktop. Over two minutes with Horn traffic, accept a quest, join
a defense and finish a wave and a contract together. The unread badge
should advance with the Horn closed, lead marking should still work,
and the single chip and toast should leave the stick and sightline
clear. Repeat the actions and check that the first-use hints stay seen.

**Source**

Outside bar. Jake's U3 rulings call for one activity chip, one toast
for 2.5 s, combat-only HP and chat behind a badge. The catalogue also
credits Cratefall R3 for its badged chat with quick replies and six
first-use tips at the action that needs them.
[Catalogue, U3](../../CATALOGUE.md)
[Cratefall R3, U10 and U11](../../cleanroom-cratefall-r3/REVIEW.md)

### 5. Let the lodge crew read by face and work

**Expected** A6 5 → 7, A7 6 → 7.

**Build**

Make Maren, Aldo and Bess recognisable by their outline at 10 m and
by their face and hands in the talk camera. Give Maren a rain-dark
warden's cloak with a braided shoulder cord, Aldo a short split coat
with a roll of trail notes, and Bess sleeves rolled for sorting stock
and a bandolier of pouches. Give each a different face shape, stance,
working idle and two talk beats keyed to the line. Maren checks the
trail from the porch, Aldo updates the board, and Bess carries stock
from a shelf and sets it on her counter. Let two existing background
workers do a woodlot or stable task so the activity extends past
the quest givers. When danger reaches the yard, pause the work and
have the crew look toward the threat or step under cover, then return
to their stations. Keep quest and shop access reliable when work ends.

At the first arrival and on a return after a hunt, hide nameplates
and identify all three roles at 10 m. Get one close conversation with
each and see two distinct gestures across that conversation. Watch long
enough to see a full work cycle and both background tasks, then bring a
fight to the yard and check one threat reaction and a clean return to
the available hand-in and shop.

**Source**

Brasscap R2 gives three named roles distinct faces, silhouettes and
work clothes. The close-ups carry their eyes and brows as well as
their gear. See A6 and the talk and shop frames in
`brasscap-clean-room` at `55cc218`, `docs/media/hud/README.md`.
For A7, the catalogue's outside hub bar supplies a work route and
separate idle and talk loops, with ambient workers as well as givers.
[Brasscap R2 review, A6](../../cleanroom-brasscap-r2/REVIEW.md)
[Catalogue, A7](../../CATALOGUE.md)

## Projected scores

Estimates after the repairs and all five borrows. Each changed
criterion is listed once. U4 and P6 remain unmeasured and are excluded.
The overall uses the six unrounded category means.

| Category | Criterion changes | Reviewed → projected |
|---|---|---:|
| G | G4 6 → 7, G6 6 → 7 | 6.83 → **7.17** |
| W | W1 6 → 7, W10 5 → 7 | 7.00 → **7.25** |
| M | M6 6 → 7, M7 6 → 7, M8 6 → 7 | 6.92 → **7.17** |
| A | A2 6 → 7, A3 6 → 7, A5 6 → 7, A6 5 → 7, A7 6 → 7 | 5.88 → **6.63** |
| U | U3 5 → 7, U10 6 → 7, U11 6 → 7 | 6.40 → **6.80** |
| P | P1 5 → 7, P2 5 → 6, P3 5 → 6, P4 5 → 7, P5 6 → 7 | 5.50 → **6.67** |
| **Overall** | | 6.42 → **6.95** |

The fix-first checks account for the effects, stride, sight and
stability gains. The stand-in replacements and trail finish account
for the P1 and P2 gains.

## Not this round

- Remodel the Hollow King, Duskmantle and the Amber Hart and give
  fliers articulated wingbeats.
- Add an ambush to the Carter escort and give other wave events
  distinct win conditions.
- Add desktop target and party frames and a buff row.
- Add dusk and night, new routes on revisits and a late silver sink.
- Rebalance the full bounty ladder and mark out-of-band offers.
- Refine the hunter's outfit, the horse and the deep gallery lighting.
- Score touch feel and frame rate on an iPhone.

```json
{
  "room": "Pine Hollow",
  "slug": "pine-hollow",
  "author": "codex",
  "review_sha": "035c546319348579e0e05c5d80d17a75182313fe",
  "fix_first": [
    "Free the title and aim controls",
    "Agree on the current wave",
    "Unstick the bridge and banks",
    "Let the gate-hall camp spawn",
    "Give talk and hand-in their own prompts",
    "Show Willem's recovery after the rescue",
    "Keep supplies when selling junk",
    "Replace the stand-ins on the played route",
    "Clear the two blocked sights",
    "Keep threats and controls visible",
    "Stop overlapping attacks and accidental legend pulls",
    "Check prompts and feedback at first use"
  ],
  "borrows": [
    {
      "title": "Give each attacker its turn",
      "criteria": ["M7", "A5"],
      "source": "Cratefall R3"
    },
    {
      "title": "Make the next stretch of trail readable",
      "criteria": ["W10", "M8", "G4", "P3", "P4"],
      "source": "outside"
    },
    {
      "title": "Pay off Amber in the Tracks in five minutes",
      "criteria": ["W1", "M6"],
      "source": "Cratefall R3"
    },
    {
      "title": "Let the hunter open the Horn",
      "criteria": ["U3", "U10", "U11"],
      "source": "outside"
    },
    {
      "title": "Let the lodge crew read by face and work",
      "criteria": ["A6", "A7"],
      "source": "Brasscap R2"
    }
  ],
  "projected": {
    "G": 7.17, "W": 7.25, "M": 7.17, "A": 6.63, "U": 6.80, "P": 6.67
  }
}
```
