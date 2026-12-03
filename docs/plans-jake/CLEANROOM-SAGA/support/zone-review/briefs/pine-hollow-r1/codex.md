# Pine Hollow · R1 builder brief

> Written by Codex (`codex`)
>
> **Draft · 2026-12-03.** R1 redo against the rebuilt catalogue.
> Reviewed build `3602db843b9a5bd51addbb7f8dad2ca7a76cbd60`.

**Overall 5.40/10.** G 5.83 · W 6.08 · M 5.42 · A 4.25 · U 5.50 ·
P 5.33. All six are below 7. Animation and detail (A), polish (P)
and MMO feel (M) are the lowest. Repair the blockers first, then
spend the new work on fights, the first session and the people and
creatures the hunter meets.

## Fix first

The merged review has no scores of 0–2.

1. **Grounded lodge respawn.** Death puts the hunter on Hollow
   Lodge's roof and strands wolves under the eaves. Die once by
   Stillwater, once in Birch Run and once outside the lodge. Each
   time wake on walkable ground within the safe lodge yard, keep
   bag and quest progress, and walk out through the gate on foot.
2. **Walkable banks and grounded packs.** The dock boulders pin the
   hunter, the pond bank can trap swimmers, a lore page sits
   underwater, Birch Run wolves hang off the slope and mill enemies
   pile onto one raised point. Clear the snags at the dock,
   watermill, cabin and pond. Run both ways past the dock boulders,
   swim out by the waymarked bank and pick up the page on foot. At
   Birch Run and the mill, watch a full chase and retreat. Each
   creature stays grounded and takes a hit where its body appears.
3. **Quest markers that lead along the trail.** The lodge-to-dock
   diamond leads through the pond, the dock hunt keeps pointing to
   an empty rally point, and the mill counter credits distant boars.
   Lead to the bridge, dry bank or entrance before the destination.
   For a target above or below, point to the lift, stair or door on
   the hunter's current level. On foot, follow the first dock and
   mill steps, and one route each to the mines and crowns. Stay on
   a marked path the whole way. A kill outside the marked mill
   hunt area leaves its counter unchanged. The last live dock hunt
   target is findable within the marked area.
4. **Safe lodge and starter trail.** Wolves attack during Maren's
   greeting, and high-level stalkers roam close to the opening.
   Keep the lodge yard, south track arrival and first quest path
   clear of roaming threats. Hold a full conversation with Maren
   with her face in view. Lure a wolf toward the porch and walk the
   opening trail at level 1. The wolf turns back before the porch
   and the route stays clear of later-band enemies.
5. **Safe ride exits.** Whisper Landing and Glimmerdeep put the
   hunter inside active packs. Give each dismount a clear landing
   with room to turn and draw, then a visible threshold into the
   fight. Ride both ways with a nearby pack alive. Stand at each
   landing for five seconds, turn, and draw before choosing to
   cross into range.
6. **Camera clearance and aim toggle.** The boom clips rock and
   walls at the dock, mill and Heartpine roots. Orbit once at each,
   then walk the dock and cart approaches with the camera turned
   toward the tight side. The camera pulls in smoothly and clears
   solid surfaces throughout. On desktop, draw a ranged weapon
   into first person, right-click and release to keep sights up,
   right-click again to drop sights, then holster into third person.
7. **Fair attack windows.** A split cap lets up to four enemies
   strike together. Old Whitemuzzle's big hits are hard to read,
   and direction arrows show up with the damage. Share a cap of
   two committed attackers across bite, projectile and boss
   attacks, including adds. Show a visible windup and threatened
   ground before heavy hits, with an edge cue before off-screen
   hits. Test a dock overlap, a mixed ranged pack and Old
   Whitemuzzle. Count at most two attackers from windup through
   recovery and read the heavy and off-screen threats at least
   one second before impact.
8. **Boss wins on one life.** Vane, the Taproot Engine and the
   Hollow King depend too much on huge health pools and bosses
   healing less after each death. Tune the existing attacks and
   openings for the gear earned by that chapter, and reset each
   boss to the same state on retry. Beat each from its own
   checkpoint in one life with story gear. On a deliberate death,
   verify the retry has the same boss health and rules as the
   first attempt.
9. **Touch prompts and landscape sightline.** Interact shows a
   keyboard E on touch, and the waypoint overlaps the tracker in
   landscape. Open talk, loot and boarding prompts in both phone
   layouts and use them by touch. In a landscape dock fight with
   the quest tracked, read the objective and aim at the target
   with its plate clear of the waypoint and other plates.
10. **Title and save recovery.** A fresh profile offers Continue,
    starting over causes a second load with a black interval, and
    the review reports a lost save on reload during development.
    A blank profile offers New Journey. Accept Maren's quest, gain
    an item and reload at the same address. Continue returns to
    that journey with the quest and item intact. Starting over
    through the title takes one visible transition into a fresh
    journey. During those checks, the repeating geometry warning
    seen at boot clears.

## Five borrows, ranked

### 1. Make the crown a fight you can learn

W5 6 → 7 · M7 5 → 6 after the fairness repair.

**Build**

Enter the Heartpine crown by choosing to approach its threshold.
Give the Hollow King three readable phases. Bait an antler sweep
and step clear to expose a split in his bark. When he draws strength
through roots, let the hunter trace the glow to two exposed root
knots and shoot them from clear lanes. In the last phase, a pulse
runs through the crown in marked bands. Step into the visible gap
and take the shot at the open heart. Give each major tell 1.4–2.2
seconds and each punish window time for a full bow draw and shot.
Give the player a short wide view at each phase change to find the
King and the next safe lane. Let the Heartpine visibly settle on
victory, then return to Maren for the ending.

With level-15 story gear, a player or bot that answers all three
tells can win from full boss health in one life in roughly four
minutes and reach the ending. A damage-only attempt bogs down at
the roots. Check the tells, safe lanes and targets in live portrait
play, including with the bow drawn.

**Source**

Cratefall R3's W5 and M7 describe a deliberate arena entry, three
states that each ask for a different response, and a 221-second
no-death kill by a bot that used the openings. The 10-second
planted-fist clip shows a 2.6-second punish window.
[Review at f565b754b7a8](../../cleanroom-cratefall-r3/REVIEW.md).
Cratefall media at `17710a1`, `docs/media/clips/titan-fist.mp4`.

### 2. Give the first hunt a complete first session

W1 6 → 7 · W9 5 → 6 · M6 5 → 7 · U11 4 → 6.

**Build**

Let a new hunter reach Maren in 90 seconds on foot. Have her show
a strip of shed bark and send the hunter from Birch Run to track
one hollowed wolf on dry ground. Teach hold and release once at
the first draw, with a separate one-time cue for switching to the
next weapon. Move the always-on desktop controls into Help.
After the first wolf, keep the remaining hunt on reachable ground
in short encounters. Close the first hunt with a lodge hand-in,
level 2 and one usable reward. Have Bess loan a lever rifle, let
the hunter try it on a stump behind the lodge, then use it against
the boars on the way to the mill. Put the trail finds that teach
the forest where this walk passes them. Show the stopped wheel as
a problem the hunter can act on, and frame the Heartpine through
the last turn of the trail as a quiet set piece.

From New Journey, play the direct route and a second run with the
first board stop. The first fight lands by minute five, the hunt
pays and the loaner sees use by minute 15. Time the direct run by
the game clock. In 15 minutes, log 23–45 new sights or sounds,
8–15 meaningful actions and at least one set piece. A player who
leaves Howl alone still gets the payoff. Second use of each taught
action stays clear of the hint.

**Source**

Brasscap R2's W1, W9, M6 and U11 show a quick town lead, a first
hunt that pays, a borrowed weapon tried safely before the next
fight and one-time coaching. Its 15-minute sample logged 29
notices, 21 interactions and three set pieces.
[Review at 55cc2189f87d](../../cleanroom-brasscap-r2/REVIEW.md).
Brasscap media at `55cc2189f87d`, `docs/media/features/bottles-p.jpg`.

### 3. Let the hunters answer Howl over Stillwater

M1 3 → 5 · W11 6 → 7 · M4 6 → 7 · U10 4 → 6.

**Build**

Give two named local hunters a circuit between the lodge and the
pond. When Howl starts on its own, sound the ward horn and raise
smoke above the dock lantern, with a clear route in from shore.
The two hunters head there and call out what they see. One scouts
the approach and the other tends the ward lantern. Put their
reports in a field-talk panel opened by a single unread badge.
Offer two quick replies, asking where to go and acknowledging
the call, with a useful answer about the approach or the live
event state. Keep shop actions reachable as before.

Keep the three waves and the 150-second clock. If time runs out,
the lantern goes dark, the hunters retreat and the failure is
visible at the dock until the next cycle. A win leaves the lantern
lit and pays once. Watch one full success and one timeout, starting
from the lodge. See the smoke from two distinct trail approaches
before entering the event, see both hunters arrive under their own
steam, and get an answer to each reply. The event also starts and
ends with the hunter elsewhere. The defence cannot complete itself
and the main trail remains safe to follow.

**Source**

Cratefall R3's W11, M1 and U10 show an event that fires while the
player is elsewhere, a signal on the skyline, a timed objective, two
named adventurers who arrive and badge-led chat with quick replies.
[Review at f565b754b7a8](../../cleanroom-cratefall-r3/REVIEW.md).
Cratefall media at `17710a1`, `docs/media/features/zone-chat-p.jpg`.

### 4. Give six enemies their own bodies and tells

A4 4 → 6 · A5 5 → 6.

**Build**

Start with the wolf, boar, Ashcloak trapper, Glimmerdeep crawler,
Canopy Sentinel and Hollow King. Give each a readable outline and
surfaces that hold up beside the forest, mine and canopy materials.
Show a wolf gathering on its haunches, a boar digging in before a
charge, a trapper bracing, a crawler planting before a lunge, a
sentinel winding back before a throw and the King's weight moving
through his antlers and shoulders. Carry each action into a
recovery with planted feet or a clear brace, a readable hit
reaction and a finished fall. Give the rare wolf one recognizable
fur or bark shape before its glow is visible.

Check all six in their normal habitats. At about 20 m identify
each with plates hidden. At about 4 m, inspect a side turn and
one full windup, attack, recovery and death in portrait. Check
the common and rare wolf together in the same light.

**Source**

Cratefall R3's A4 and A5 show six families built around separate
silhouettes and ways of moving. The mite gathers and leaps, the
drone hovers and dives, and the pallet jack rides low and rams.
[Review at f565b754b7a8](../../cleanroom-cratefall-r3/REVIEW.md).
Cratefall media at `17710a1`, `docs/media/combat/robot-pallet-p.jpg`.

### 5. Put the lodge staff to work

A7 3 → 5.

**Build**

Give Maren a short gate-to-porch inspection, Bess a shelf-to-counter
restock and Aldo a board round. For each, give one work motion,
one idle and one talk gesture tied to a line. Let them acknowledge
one another when their rounds meet. Put a wood carrier at the
yard edge who goes about their work between visits. Keep each service
available along its short round. Draw the player into a steady
view of the speaker, pause the round while they talk and resume it
when the player leaves.

Watch for two minutes from the lodge gate. See all three do their
job and the wood carrier cross the yard without a prompt. Talk to
each during their work, use the shop and board, then walk back and
see them resume. The people and prompts stay within reach in
portrait and landscape.

**Source**

Outside bar, A7. The rebuilt catalogue calls for a WoW or GW2 hub
with visible rounds, a separate idle and talk loop, and ambient
workers who have jobs of their own.
[Catalogue, NPC animations](../../CATALOGUE.md#a7-npc-animations).

## Projected scores

Estimates after the repairs and borrows pass their checks. Arrows
show the merged score, any intermediate repair gain and the final
estimate for each changed criterion.

| Category | Merged | Projected | Changed criteria |
| --- | ---: | ---: | --- |
| G | 5.83 | 6.00 | G4 4 → 5 |
| W | 6.08 | 6.58 | W1 6 → 7, W5 6 → 7, W9 5 → 6, W10 4 → 6, W11 6 → 7 |
| M | 5.42 | 6.08 | M1 3 → 5, M4 6 → 7, M6 5 → 7, M7 4 → 5 → 6, M9 6 → 7 |
| A | 4.25 | 4.88 | A4 4 → 6, A5 5 → 6, A7 3 → 5 |
| U | 5.50 | 5.90 | U10 4 → 6, U11 4 → 6 |
| P | 5.33 | 5.83 | P4 3 → 5, P5 6 → 7 |
| **Overall** | **5.40** | **5.88** | Equal weight across the six category means |

U4 and P6 remain unscored pending real-phone evidence. The round is
ready to rescore after a fresh, unboosted journey reaches Maren's
final hand-in and the ending, with the timed opening and both event
outcomes also checked.

## Not this round

- Authored faces and outfits for the lodge staff, plus visible hunter
  gear. The work rounds and enemy bodies take the animation time.
- Full phase reworks for Vane and the Taproot Engine.
- Day and night, more event conversions and persistent world changes.
- A mount, climbing and steering the existing rides.
- Full layer-aware map art, a new loading screen and a desktop MMO
  hotbar.
- A light and dressing pass on the Market Hall vault, Heartchamber
  and mine interiors.

```json
{
  "room": "Pine Hollow",
  "slug": "pine-hollow",
  "author": "codex",
  "review_sha": "3602db843b9a5bd51addbb7f8dad2ca7a76cbd60",
  "fix_first": [
    "Grounded lodge respawn",
    "Walkable banks and grounded packs",
    "Quest markers that lead along the trail",
    "Safe lodge and starter trail",
    "Safe ride exits",
    "Camera clearance and aim toggle",
    "Fair attack windows",
    "Boss wins on one life",
    "Touch prompts and landscape sightline",
    "Title and save recovery"
  ],
  "borrows": [
    {
      "title": "Make the crown a fight you can learn",
      "criteria": ["W5", "M7"],
      "source": "Cratefall R3"
    },
    {
      "title": "Give the first hunt a complete first session",
      "criteria": ["W1", "W9", "M6", "U11"],
      "source": "Brasscap R2"
    },
    {
      "title": "Let the hunters answer Howl over Stillwater",
      "criteria": ["M1", "W11", "M4", "U10"],
      "source": "Cratefall R3"
    },
    {
      "title": "Give six enemies their own bodies and tells",
      "criteria": ["A4", "A5"],
      "source": "Cratefall R3"
    },
    {
      "title": "Put the lodge staff to work",
      "criteria": ["A7"],
      "source": "outside"
    }
  ],
  "projected": {
    "G": 6.00,
    "W": 6.58,
    "M": 6.08,
    "A": 4.88,
    "U": 5.90,
    "P": 5.83
  }
}
```
