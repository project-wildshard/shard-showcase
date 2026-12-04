# Nine Dragon — round 1 brief

- **Author:** codex · 2026-12-04
- **Review SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308`
- **Reviewed scores:** Overall 6.14 · G 6.50 · W 6.92 · M 6.25 ·
  A 6.00 · U 5.70 · P 5.50
- **Weakest categories:** P (polish), U (UI and HUD), A (animation
  and detail), then M (MMO feel). All six are below 7. Phone HUD
  and phone frame rate each have one unmeasured criterion.

## Fix first

No criterion scored 0–2. Clear these failures before adding content.

1. **Route guidance over safe ground.** The marker points past Lam
   at spawn, through shopfronts toward the pawnshop and Rat Alley,
   off the Coin Well and the Throat, and into the Sump's black water.
   Mark the next walkable turn or connector, name its destination
   floor, and show the water and well edges on the minimap. Rail or
   block lethal edges along signed sidewalks while keeping deliberate
   launch points open. Walk those five approaches on foot with only
   the in-game guidance. Reach each objective on the intended level
   with zero wrong-floor drops, blocked bearings or water damage.
   Then take The Leap on purpose and land under the umbrella.
2. **A clean retry on the Crown.** Dying in phase two fills the
   dragon's health while leaving that phase active, and the Courier
   can respawn 19 m below the checkpoint. Start a new attempt with
   matching full health and phase one, clear the last attempt's adds
   and warnings, and put the Courier on solid Crown ground outside
   the active fight. Die once in each phase, including a fall from the
   ring. Each revival must hold its footing and stay out of combat
   until the player re-enters. Confirm the phase-one opener plays once
   on each re-entry.
3. **Reachable wall tap.** A Cut the Taps target is inside a solid
   frontage and no grapple anchor reads from the alley. Put the tap
   within reach of a solid standing ledge and make one or two
   fire-escape anchors visible from the entrance and the approach.
   From street height, use the hook to reach the ledge, cut all
   three taps, and see Rat King Lo arrive. Repeat after leaving and
   returning mid-step.
4. **Separate the Fort Breach door and dock.** The dock steals the
   door's interact and sends the Courier 270 m away. Give the door
   and station separately labelled prompts at separate approach
   points. Approach each from both directions. One input at the
   breach must open the quest door and advance the step, and one
   input at the attuned dock must open travel. The sleeping line
   offers no call action.
5. **Open Mr. Ho's counter.** Both approaches end at solid frontage
   with Ho's name showing through. Put a visible service opening
   on the signed route. Walk to it from the south and the square
   side, start a conversation, and complete a buy and a sale
   through the advertised counter.
6. **Fair attack turns and visible tells.** At the Rain Well stair,
   the Red Pole Den, the Storm Temple and the Crown, gunfire, casts
   and elite moves can land together or arrive from off screen.
   Count melee, ranged, casters, elites and active boss attacks
   against the same two-attacker limit from wind-up through the last
   damaging beat. Give consequential attacks a visible body cue
   and a matching aim line, ground mark or directional edge warning
   before damage. Use distinct silhouettes for the gun raise,
   the talisman charge and the elite lunge. In a mixed pull at each
   of those four spots and during a dragon phase with adds, record
   at most two active attackers and verify the first cue on every
   heavy hit leads damage by at least 0.6 seconds. Turn away and
   dodge on the edge warning, then face the pack and dodge on the
   body cue.
7. **Keep the camera and bodies clear.** The camera hides Rat King
   Lo and the Courier inside a wall, catches the Heart Pavilion roof
   and dialogue posts, and lets a station lamp or white enemy fade
   take over the monorail or melee view. Pull the camera inside the
   available space and keep blockers and close enemies from washing
   over the target. Clear the low-prop snags and give pursuing enemies
   a way around solid corners. Circle Rat King Lo, talk at the
   pavilion, and board and ride the monorail in portrait and
   landscape. Check that the intended subject stays readable, the
   camera stays clear of solids, and both the Courier and a pursuer
   can round the alley props under normal input.
8. **Credit earned kills.** Stair climbs and freefalls award kills
   and XP even with no attack. Make floor streaming and untouched
   enemies falling yield no combat credit. Climb a flight and dive
   through two floors without attacking or carrying over a fight.
   Kills, XP and bounty counters must stay flat. Then grapple a foe
   over a rail and check that the player-caused kill pays once.
9. **Toggle sights on desktop.** Right-click aim drops as soon as
   the button is released. With the crossbow drawn, click and
   release to enter and keep the sights, click again to lower them,
   then holster to return to third person. Drawing again starts
   unzoomed. Repeat the sequence after opening and closing a panel.
10. **Keep offers and turn-ins deliberate.** Dialogue can stop the
    Courier mid-stride, turn-ins can fire before a choice, and a
    quest branch can hide a shop. Walking past a ready contact
    should give a prompt and leave movement in the player's hands.
    A reward choice commits only on confirmation. Check Mei's buy
    and sell access before, during and after a hand-in, then verify
    the selected reward, bag and wallet change once.

Close the repair pass with a fresh level-1 run through all 22 main
quests and the dragon using normal inputs, with a death and retry
along the way. Verify that the completion card returns control when
the player chooses “Walk the Stack” and that the endgame board opens
afterward.

## Five borrows

### 1. An atlas for the nine floors

**Lift** — U7 5 → 7.

**Build.** Turn the floor list into nine selectable, top-down
street plans drawn like ink survey sheets. Open on the Courier's
floor. Keep the band and seal count visible and give stairs,
bridges, docks and lifts matching symbols in a single legend. Mark
where each up or down route comes out. Show the water and shaft
edges, the tracked target, and the approach to the next connector.
Use a wash for unexplored streets, with zoom and a way back to the
Courier. On a fresh save, plan a dry route from the Lantern Market
to the Fort Breach using the atlas and follow it to the quest door.
On a return trip, plan a route from the Sump up two floors. In
portrait and landscape, verify all nine floors are selectable and
every connector used in the two trips matches its landing.

**Source.** Mossgate R2. Two maps split above and below ground and
share an index with level bands, pins, exploration fog, legend, zoom
and re-centre. Both reviewers planned routes from them. See U7 in
`cleanroom-mossgate-r2/REVIEW.md` and the hills and under-hills maps
in Mossgate's `docs/media/hud/README.md`.

### 2. A ward radio with people on it

**Lift** — M1 5 → 7, M4 6 → 7, U10 4 → 6.

**Build.** Give the ward radio three named local voices who can also
be met walking their beats, such as a runner crossing the square, a
night-market porter and a rail signal tender. They call out actual
city state, such as an event starting, a local route change or a
seal relit by the Courier. On the phone, an icon with an unread badge
opens a compact transcript with six short replies in the Courier's
voice. At least three replies ask for something specific, such as a
route, a local job or the state of a warning. Answers use the
speaker's district and the current state. Keep exchanges infrequent
enough that the same line does not repeat in a 15-minute walk. On a
normal solo run, see two speakers on their beats, receive one call
about an event without joining it and one response to a player
action. Send three quick replies, get three relevant answers, and
verify that opening the transcript clears the badge and dismissing
it returns control. Buy and sell one item after closing it.

**Source.** Mossgate R2. Named walkers cross the yard and thicket
and react to fires the player lit. A badged sheet offers six quick
replies and NPCs answer in chat. See M1, M4 and U10 in
`cleanroom-mossgate-r2/REVIEW.md`, including the observed chat reply
in the U10 evidence.

### 3. Rumours you can follow off the main street

**Lift** — W8 5 → 7, W9 6 → 7.

**Build.** Put ten of the Stack's existing finds on short clue
trails. Place three along the opening walk through the ward, Rat
Alley and the Lantern Market, and one on each of the other seven
floors. Start each with a local rumour, receipt or chalk note that
names a real feature, then put a visible second clue at the turn
and a unique prompt at the find. Log the clue and whether the
Courier found it. Use the city's details: a porter mentions a
shelf below a dripping fire escape, or a shop receipt points to a
reversing sign above a canopy. Pay the detour with currency and a
useful item or trade material. Let one of the finds also count for
a recovery job from the bounty wall.

Place opening clues on the long approach to Rat Alley and the
walk beyond the raid. On the longer gaps, put genuine street
notices on the through-route, such as a lift crossing the well or
a vendor drawing an awning in the rain. Check all ten trails with
normal movement in under 90 seconds each from clue to find. On a
fresh 15-minute run, find at least two of the three opening stashes
using only local clues. Time the walk on the game clock. Aim for a
new notice every 20–40 seconds on average, a meaningful interaction
every 1–2 minutes, and a deliberate set piece within 5–15 minutes.
Count a discovery once.

**Source.** Pine Hollow R2. A spoken hint becomes a journal entry
and leads to a cache with a distinct prompt. The played cache paid
40 silver and a recipe, helped earn a level and counted for a daily
contract. The same opening logged a notice every 32–38 seconds.
See W8 and W9 in `cleanroom-pine-hollow-r2/REVIEW.md` and the
cache notebook and contract board in Pine Hollow's
`docs/media/hud/README.md`.

### 4. Spend street pay at the smith

**Lift** — M5 6 → 7, M6 6 → 7.

**Build.** Offer two first-visit fittings at the ward smith for
文 and an ordinary material from the opening route. Make the choice
matter in a fight. A jian fitting could raise the damage on the
first counter after a dodge by 10%, while a crossbow fitting could
shorten a reload by 10%. Show the effect, price and what the Courier
already owns at the counter. Price one fitting within what the
opening jobs and one ordinary pack pay, with room left for a tonic.
Add three higher-tier orders across the middle and late bands
using materials from those bands and prices that require choosing
which order to fill first. Reduce first-band elite cash spikes
and keep ordinary fights and turn-ins worth their time. A fresh
15-minute run should pay for a fitting without repeating a job,
show its effect in the next on-level fight and end on a hand-in
or encounter clear. Check a normal late-game wallet against the
three orders. It should cover at least one, with another giving
the player a reason to earn and return.

**Source.** Mossgate R2. A vendor takes cash plus fight oddments
for upgrades, and the early +12% staff purchase gave the first
session a visible payoff. Other stock and bag upgrades give
earnings another use. See M5 and M6 in
`cleanroom-mossgate-r2/REVIEW.md` and the kiln screen in Mossgate's
`docs/media/hud/README.md`.

### 5. One line of orders on the street

**Lift** — U3 4 → 6, U11 5 → 6.

**Build.** On the phone, show one compact objective chip under the
minimap. An active raid or blackout takes it over for the current
timer and count. Restore the tracked step at resolution or expiry.
Give level-up, loot and water warnings one 2.5-second toast slot,
with repeat lines folded into the same entry and detailed loot
kept in a log. Show HP in combat and keep XP in the Bag between
level-ups. Keep the explore, aim and fight buttons in fixed
safe-area positions, with contextual actions reusing slots.
Show one spatial hint at the first qualifying hook anchor and one
at the first umbrella launch. Each clears on the first successful
use and stays cleared after reload.

Check a walk, a crossbow draw, a Blackout fight with loot and a
level-up, and a water recovery at 402 × 874 and 874 × 402. At each
size verify one chip and one toast, at most seven fight buttons,
stable thumb positions through draw and holster, and unobscured
warnings and prompts. Check the two first-use hints again on a
fresh save.

**Source.** Outside bar. The catalogue's U3 entry captures Jake's
phone HUD rules: one activity chip, one 2.5-second toast, combat-only
HP and fixed right-thumb controls. The first-use hint rule is in
“A good HUD” in `WHAT-GOOD-LOOKS-LIKE.md`.

## Projected scores

| Category | Reviewed | Projected | Changed criteria |
| --- | ---: | ---: | --- |
| G | 6.50 | 6.67 | G4 5 → 6 |
| W | 6.92 | 7.33 | W8 5 → 7, W9 6 → 7, W10 4 → 6 |
| M | 6.25 | 6.92 | M1 5 → 7, M4 6 → 7, M5 6 → 7, M6 6 → 7, M7 5 → 7, M9 6 → 7 |
| A | 6.00 | 6.13 | A5 6 → 7 |
| U | 5.70 | 6.40 | U3 4 → 6, U7 5 → 7, U10 4 → 6, U11 5 → 6 |
| P | 5.50 | 6.17 | P2 5 → 6, P4 4 → 6, P5 6 → 7 |
| **Overall** | **6.14** | **6.60** | Equal weight across the six categories |

The Fix first pass accounts for G4, W10, M7, M9, A5 and the P
changes. U4 and P6 remain unmeasured and are excluded from their
category averages. These are projected scores conditional on the
checks above.

## Not this round

- Cast shadows, close-range facade detail and a full orbit polish pass.
- Distinct NPC sculpts, talk gestures and full daily routines for
  quest givers.
- Enemy variant remodels and close-up detail on the dragon and rides.
- Con colours, grey quest givers and a full level curve rebalance.
- Fail branches and long-range signals for the existing happenings.
- A detailed loading card, a desktop HUD pass and district music mixes.
- Real iPhone touch, safe-area, streaming and frame-rate measurements.

```json
{
  "room": "Nine Dragon",
  "slug": "nine-dragon",
  "author": "codex",
  "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
  "fix_first": [
    "Route guidance over safe ground",
    "A clean retry on the Crown",
    "Reachable wall tap",
    "Separate the Fort Breach door and dock",
    "Open Mr. Ho's counter",
    "Fair attack turns and visible tells",
    "Keep the camera and bodies clear",
    "Credit earned kills",
    "Toggle sights on desktop",
    "Keep offers and turn-ins deliberate"
  ],
  "borrows": [
    {
      "title": "An atlas for the nine floors",
      "criteria": ["U7"],
      "source": "Mossgate R2"
    },
    {
      "title": "A ward radio with people on it",
      "criteria": ["M1", "M4", "U10"],
      "source": "Mossgate R2"
    },
    {
      "title": "Rumours you can follow off the main street",
      "criteria": ["W8", "W9"],
      "source": "Pine Hollow R2"
    },
    {
      "title": "Spend street pay at the smith",
      "criteria": ["M5", "M6"],
      "source": "Mossgate R2"
    },
    {
      "title": "One line of orders on the street",
      "criteria": ["U3", "U11"],
      "source": "outside"
    }
  ],
  "projected": {
    "G": 6.67,
    "W": 7.33,
    "M": 6.92,
    "A": 6.13,
    "U": 6.40,
    "P": 6.17
  }
}
```
