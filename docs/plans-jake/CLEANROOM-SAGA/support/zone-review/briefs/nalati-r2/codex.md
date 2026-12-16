# Round-2 brief: Nalati

**Author** codex · **Date** 2026-12-15 · **Reviewed SHA**
`08bc26a5523cfcd8e3a98497c584637227e9974e`
**Overall** 6.26, seventh of nine clean rooms.

| Graphics | World | MMO | Animation | UI and HUD | Polish |
|---:|---:|---:|---:|---:|---:|
| 6.33 | 7.17 | 6.25 | 6.00 | 6.00 | 5.83 |

Polish is lowest, followed by UI and animation. Start with combat and
the places where a ride, fight or quest can break. The V3 target is 7 or
better in each category. Keep the sixteen-chapter ride from the lent
mare and the Künes ford to the Khan's gold chamber and gallop, the
painterly steppe, and the forgiving riding assist. The findings below
are from the reviewed build. The end-of-V2 handoff also records newer
assisted-riding checks. Reproduce each fault on the V3 baseline and keep
its pass check if it already clears.

## Fix first

Every measured criterion scored above 2. Clear the following before
starting the borrows.

1. **Make damage fair and consequential.** At the corral and Wolf
   Meadows, grass swallows wind-ups, patrols join active packs, and a
   wounded wolf can fall from the player's view and return from 4 to 38
   HP. A full-heal flask also erases mistakes through to the Khan. Cap
   one flask at 35% of max HP, with a visible 25-second recovery before
   the next drink. Before level 4 allow one attacker at a time in the
   opening encounters. Elsewhere allow at most two simultaneous sources
   of incoming attacks, counting joining patrols and off-screen enemies.
   A waiting enemy can circle and take its turn. Make the direction and
   footprint of an attack readable before impact in grass, at dusk and
   in heavy rain. Signal a wolf's retreat and the edge of the pursuit. A
   quest wolf stays wounded on its way back and offers a clear re-engage
   window. Any full reset happens at its den with a visible cue. In the
   Storm Walker fight, clear the near rain and strike effects enough to
   see the giant commit. On the Khan's surface phase, replace the
   apparently stuck health readout with a clear chase objective and a
   visible opening for the mounted hit. Keep unrelated patrols out of
   the remount lane. **Pass** a three-foe pull plus a joining patrol
   never exceeds the cap. A strike aimed from behind gives time to
   answer, a fleeing quest wolf can be found again, and the Walker and
   Khan can be finished from the cues on screen. From below 30% HP, one
   drink restores at most 35 percentage points.
   *R1 carryover — still open for attack visibility and pack pressure.
   Flask balance, the hidden reset and the boss reads are R2 findings.*

2. **Get the mare moving and give each prompt one action.** At Ride Out,
   face Marat and mark him by name. After the loan, keep the mare in
   easy reach and resolve Mount on the first press even with Marat in
   range. Lead the rider to the ford's usable approach. Give the twelfth
   sheep a short gate, bell or herder reaction and immediately point to
   the next person. Mark the chapter-two quest wolf and bound the hunt
   to the meadow pocket so a retreat gives a next action and the path
   back to the Crossroads is clear. At Sky Circuit and at camp, keep
   dismount and yurt pitching in fixed slots. Display one ordinary
   interaction at a time and dispatch exactly what it labels. Put
   Farewell first in the elder and activity-giver menus. Start a race or
   courier ride only on an explicit activity selection. **Pass** on a
   direct fresh-save run, mount within 60 seconds of Ride Out and close
   the corral by five minutes. Log no opening mount or hunt gap longer
   than 60 seconds without a visible next action. With overlapping
   ranges, test Marat, the elder, the yurt and Sky Circuit on touch and
   desktop. Each labelled action succeeds on one press and Farewell
   closes the conversation.
   *R1 carryover — the fast first ride is still open. The prompt
   conflicts and stalled hunt are specific R2 findings.*

3. **Put the drawn bow in the rider's hands.** On foot and in the saddle
   the drawn bow switches to eye-level first person with two hands,
   string, arrow and an aligned reticle. Stowing it or switching to
   melee returns smoothly to third person. Preserve aim through changes
   of gait and let the rider shoot back across a flank. The weapon wheel
   highlights the actual selection. Default desktop right-click to
   toggle and provide a touch toggle. **Pass** at a stand, canter and
   gallop, draw, hit an aimed target to the side or rear, and holster.
   Each transition settles within about 0.3 seconds. On a clean desktop
   profile, release the first right click and remain aimed, then click
   again to return. Verify the same draw and stow on foot.
   *R1 carryover — the default desktop toggle is still open. The mounted
   draw is an R2 failure.*

4. **Make the running mount repeatable at night.** In Taken on the Run
   the horse can approach at a walk on the slope or stop 8 m short. Show
   the required gait and offer a clear run-up. A whistle during the
   lesson brings the horse past within reach at a gait that counts,
   including at night. Keep the approach retryable from the same step.
   At Sky Circuit, make the available gait and Burst legible and verify
   that the advertised medals are earnable. Check that a clean Kokpar
   pickup, carry and score can finish the activity. **Pass** one whistle
   and one mount complete the lesson within 10 seconds on flat and
   sloping approach lines, at midday and at night. One clean race meets
   its displayed gold time. Run the assisted riding checks across six
   seeds, including Kokpar, and check that an idle rider still fails.
   *R1 carryover — new R2 riding checks. R1's first ride carries over in
   the opening fix above.*

5. **Free the routes and keep the camera outside the world.** Pull the
   camera in ahead of yurt walls, cliffs and cave rock, and ease it back
   out after the obstruction. Fade near spray at the Veil just enough to
   keep the rider, plug and channel visible. Keep the Guardian's upper
   body, tell and player in view during its closest wind-up, including
   on portrait. Use hoof-worn trail, cairns and shallow bends to lead
   from the ford to Panlong, around the Coiling Dragon spruce and up to
   Sky Meadow. Smooth the cliff and the Running Ground east edge where
   the horse wedged, and give riders space to turn away from rock lips
   and wet ground. At the barrow chasm, show the far landing and give
   the takeoff a readable edge before the player commits. A missed jump
   returns the player to the near ledge without the 25% HP charge.
   **Pass** ride the marked ascent from Panlong on six seeds, then
   approach the east edge from both directions and turn away under
   normal input. Enter and leave the Veil, orbit the Guardian and cross
   the chasm in both directions. Check for zero lens entries into solid
   scenery and zero forced uses of Rest or Unstuck. Look back from the
   Rim of the Sky by day and night and see the valley below.
   *R1 carryover — trail snags, the camera and readable approaches to
   the high ground are still open in the reviewed build. The barrow trap
   is an R2 finding.*

6. **Keep Strike and navigation available during a fight.** At the flock
   fight, a target plate or event mark can cover the primary touch
   action. Give touch controls protected space and move or suppress a
   mark before it crosses them. Keep the minimap on during threats and
   mounted desktop travel. Switch at the barrow stairs to a local
   underground view, then restore the surface on exit. **Pass** start
   the flock fight in landscape, change target and fire during an event
   update, then rotate to portrait mid-fight. Strike stays in its
   reserved slot and receives every press. Ride into a fight, enter and
   leave the barrow, and verify that the map shows the current paths,
   facing and exit each time.
   *R1 carryover — HUD crowding is still open. The strike obstruction
   and wrong map layer are R2 failures.*

7. **Make the flock attack happen in the valley.** The countdown and
   fail branch exist, but the alert can be missed even across the first
   15 minutes. Make the existing raid surface on the first ride past the
   corral after the opening hand-in. Give it a horn, a raised herder's
   signal and wolves converging on a visibly endangered lamb. Put the
   timer and remaining work in the single objective slot. On success,
   show the lamb led back to the pen. At expiry, show the herder
   checking the depleted flock, record the loss and let the story
   continue. **Pass** within a fresh 15-minute session with ambient
   messages closed, spot the signal from the ford approach, reach the
   lamb with time to act, and observe the success and expiry outcomes in
   separate runs.
   *R1 carryover — still open for a visible raid signal and outcome. The
   timer and fail branch already work.*

**Pass the route as a whole.** Take one earned save from level 1 through
the Khan, hand-in and Keep Riding. Include a death and wake at the fire,
save and resume, and a late mounted-bow fight. The ending keeps the
horse's name and earned progress. Sample the known camp hitch, a wooded
gallop and the high-camp storm at play quality. Record frame times,
stalls, draw calls, triangles and heap where available. The real-phone
bar is steady 60 fps at full features and quality, with the touch run
checked in both orientations. Emulated layout and headless timings are
separate evidence.
*R1 carryover — fresh-start ride coverage continues. The whole earned V3
run and real-phone readings are fresh checks.*

## Five borrows

### 1. Fight, earn, ride into a harder band

**Expected lifts** M7 5 → 7, M6 6 → 7, M2 5 → 7, M5 6 → 7.

**Build**

Use the encounters already on the road. At the corral, one wolf gives a
readable guard or dodge lesson and a short counter window. The meadow
pair alternates lunges and flank pressure. At the Lotus ambush, a rider
commits to a marked pass. Beat the pass by stepping across it and taking
the recovery with a spear, or by riding ahead and shooting back from the
saddle. Give the stone spearman a distinct long reach and recovery.
Give an ordinary committed attack at least 0.5 seconds of warning and
make the longer elite wind-ups visibly different from a quick attack.
The timing must work at the actual speed of a mounted pass.

Mark the existing level bands at their approaches, on the map and at the
bounty board. Show foe level and a readable difficulty colour with a
distinct danger mark for a far-higher band. Use yellow quest offers for
available work and grey with a stated level for future work. Make kills
in each band visibly move the XP bar. Tune the first hunt and its
hand-in so pelts and tenge can buy one useful weapon or tack improvement
before the next harder encounter. Offer one intermediate improvement
later, so earning coin between the starter purchase and expensive tack
has a purpose. Show the difference before purchase.

**Check** play one matched encounter per band, an elite and the Khan. A
level-matched rider who stands and trades through every tell is downed
in a standard field fight, while a rider who answers correctly wins the
same fight on the starter kit without a flask. A level-3 rider who
ignores a level-9 or 10 warning needs to disengage. Win the Lotus
encounter once by each of its two answers. In the first 15 minutes a
fresh rider can fight, cash in the reward, afford and equip the
improvement and feel it on the next harder fight. On a repeat with the
same inputs, record at least one fewer clean hit to fell its standard
foe with the purchased weapon.

**Source** Cratefall R3 leads M7 and shares the lead for M2 and M6. Its
attack slots, orange and red warnings and distinct elite answers work in
play. Kills, camp clears and bounties took fresh runs to level 3 in
about ten minutes, with band labels and a first-session gate fight after
a purchase. Its 9-second elite clip shows one actionable counter, and
its warning gallery notes a 0.5-second minimum. Signal Dunes R2 shares
the lead for M5. Selling drops funded a visible weapon upgrade at minute
nine. [Cratefall R3 review](../../cleanroom-cratefall-r3/REVIEW.md) ·
[Signal Dunes R2 review](../../cleanroom-signal-dunes-r2/REVIEW.md)

*R1 carryover — the first wolf lesson and fair, visible tells are still
open. The useful purchase and the harder next fight are new.*

### 2. Finish the ride from road to rock

**Expected lifts** P1 6 → 7, P2 6 → 7, P3 5 → 7, G2 6 → 7, G4 5 → 7
together with the camera fix.

**Build**

Start with the Snow Lotus approach and Veil basin, the Coiling Dragon
switchbacks and Sky Meadow rim, and the barrow route from the threshold
to the chasm. Give each exposed rock face a readable landform at riding
distance and layered stone, broken ledges and grass or loose scree where
it meets the ground. Carry the same planes and painted blue-violet
shadow around the back and onto the high faces. In the barrow, use
fitted stone courses, carved thresholds and small offerings to
distinguish the rooms and bring depth to the chasm. At Aq Bulaq, finish
Temirkhan's stall on all sides with felt over a frame, working tools and
tack. Replace luminous columns at race gates and finds with ribboned
poles and small physical objects with a restrained glint. Give the
Veil's working pieces profiles a rider can recognise through spray.

**Check** stop at six points on the main ride: the forge, Snow Lotus
entrance, Veil basin, Coiling Dragon turn, Sky Meadow rim and barrow
chasm. At each, inspect a full orbit at normal play height and six
evenly spaced headings. Repeat the exterior ride head-on and in reverse
by day and at dusk. At each major fork, a landmark or waymark leads to
the next leg. A phone-sized view shows continuous ground contacts,
finished backs and no box cliff silhouette or full-height marker
occluding the rider. Check one race gate, one find and one operable
basin piece up close.

**Source** Signal Dunes R2 shares the lead on G2 and P1–P3. Its review
shows finished awnings, pottery and layered rock across town and road,
and six-way orbits at the Salt Road gate and in Wormgrave. The zone
gallery also shows named road gates and the well from different
approaches. For G4, use the catalogue's outside bar: landmarks from road
and edge, readable fights in frame and a view that holds in a full
orbit. [Signal Dunes R2
review](../../cleanroom-signal-dunes-r2/REVIEW.md) · [Strengths
catalogue](../../CATALOGUE.md)

*R1 carryover — the barrow's material pass and views that hold on the
high routes are still open. The stall and marker finish are R2 scope.*

### 3. Give the fight the middle of the screen

**Expected lifts** U3 5 → 7, U6 5 → 7, U5 6 → 7, U10 4 → 6, U11 6 → 7,
U9 6 → 7, U2 6 → 7, M4 6 → 7. U4 needs real-phone evidence.

**Build**

Keep the quiet ride to a minimap, one next-step chip, the menu and
relevant controls. A timed event borrows the chip and gives it back on
resolve. Show HP in combat, and give one-line notices one 2.5-second
toast slot. Queue skill teaching until the screen is quiet and show it
once for the current input. Keep the longer lines and completed
objectives in the journal. Make the chip name the next person, turn or
action and show its count or distance. Include the actual vantage point
for the Rim and the approach condition for the running mount. The
always-available minimap distinguishes exits, quest targets and threats
at a glance, with matching marks in the barrow layer.

On touch, fix the control positions to the safe area. Use at most seven
combat actions including flask and eagle, with icons, targets of at
least 44 pt and a primary action about 18% of landscape height. Keep the
central play area for the crosshair, in-world prompts, waypoint and
combat cues. On desktop, put a key-labelled action row, level and HP,
target or boss frame, active effects and minimap around the edge. Keep
the riding actions and map findable while mounted. Add one badged
camp-talk icon. It opens recent local reports and one-tap replies,
including a useful route answer. At Temirkhan's stall, show price, purse
and comparison in the item row so the player can buy or sell directly
and undo an accidental sale through buyback. The loading card gets a
finished painted view of the ford, three named stages tied to progress,
and a short rotating riding tip.

**Check** in portrait, landscape and desktop, run exploration, talk,
ride, mounted aim, flock combat and a boss transition. Trigger a skill,
loot, a new objective and a subtitle during combat. There is one visible
toast and one objective. Every active thumb control stays reachable in
its slot. Reopen and close panels twice and verify hints stay dismissed
and touch shows touch controls. Open the unread report, get a route
reply, buy one item, sell two pelts and buy one back. Confirm the bag
and purse after each. On a cold load, verify all three stages appear in
order and hand over cleanly to play.

**Source** Mossgate R3 leads U3 and shares the lead on U6, U9 and U11.
Its resting HUD gallery shows one objective at rest and a separate cave
minimap. Its review confirms combat HP, an event taking the next-step
slot, and contextual one-time tips. Signal Dunes R2 shares the lead on
U2, U5, U10 and M4. Its 1440×900 HUD has a keyed bar and target frame,
and the reviewed chat reply yielded a route pin. Its shop gallery shows
prices and worn-item comparisons in all three layouts. U4 uses the
catalogue's outside phone bar for reach, safe areas and overlaps.
[Mossgate R3 review](../../cleanroom-mossgate-r3/REVIEW.md) · [Signal
Dunes R2 review](../../cleanroom-signal-dunes-r2/REVIEW.md) · [Strengths
catalogue](../../CATALOGUE.md)

*R1 carryover — quiet HUD, one-time hints, badged talk and richer
loading are still open. The painted loading card and contextual ride
controls are already in place.*

### 4. Give each hit, leap and landing weight

**Expected lifts** A2 5 → 7, A3 5 → 7, A4 6 → 7, A5 6 → 7, G6 6 → 7.

**Build**

Give the rider planted on-foot starts, stops and turns, a downhill step
and a clear landing. Distinguish the sabre's quick committed cut, the
longer spear thrust and the recurve's draw, release and follow-through.
Show contact and a short recoil or stagger before the damage number. A
mounted assist hit must still pass within the attack's shown reach. Keep
the easy riding response through these animations.

Give a meadow wolf, crag leopard, mounted raider and stone spearman
distinct wind-up, strike and recover poses. Polish their hit and defeat
reactions. Start with the common and rare wolf and leopard pairs. Give
each rare a distinctive build and profile that holds without its colour
or plate. In grass and rain, hold enough near contrast for the enemy's
leading edge and the attack footprint to survive the effects. Keep hit
flashes short and locally placed. Leave room to see the Storm Walker's
shoulders and raised arm before impact.

**Check** on foot, sprint, turn, brake and land on the Lotus incline
without a visible foot slide. In a ten-second portrait capture for each
of the four enemy types, identify its tell before the hit and see its
contact, hit reaction and recovery or death. Hide plates and identify
the common and rare animals from a still in daylight and at dusk. Record
one mounted swing that connects where the blade passes and one swing
beyond reach that misses. In a storm capture, identify the Walker's next
attack from movement and the warning shape before damage lands.

**Source** Signal Dunes R2 leads or shares the lead on A3–A5. Its review
distinguishes the heavy mallet from the sword, names the jackal crouch
and rider pass, and records enemies readable by silhouette. Its combat
gallery puts each weapon or attack in its own portrait, landscape and
desktop scene. Cratefall R3 shares the lead on A2 with distinct
acceleration, turns and traversal poses. Driftwood R2 leads G6 with
readable cones, rings and strike traces in weather. Its storm clip shows
the squall moving through an eight-second portrait sequence. [Signal
Dunes R2 review](../../cleanroom-signal-dunes-r2/REVIEW.md) · [Cratefall
R3 review](../../cleanroom-cratefall-r3/REVIEW.md) · [Driftwood R2
review](../../cleanroom-driftwood-r2/REVIEW.md)

*R1 carryover — attack visibility in grass and darkness is still open.
V2 established the horse and giants, so the silhouette work starts with
small enemies.*

### 5. Let the aul go about its work

**Expected lifts** M1 6 → 7, A6 6 → 7, A7 5 → 6.

**Build**

Give the existing camp cast work a player can recognise at road distance
and in a chest-up talk shot. Start with Marat, Sarybai, Temirkhan and
one named herder. Give each a distinct face, clothing outline,
occupation prop and two purposeful gestures. Marat checks a ewe and
opens the gate, the smith works at the bench then checks tack, and the
herder takes a turn from the corral to the ford and back. Give Sarybai a
different idle and a hand-in reaction. Put three named riders on short,
visible circuits with a destination and one changed task after dark or
when the camp moves. A rider can bring a real report about the flock or
trail to the conversation log. Their routes stay outside the player's
fight and their talk prompt remains reachable.

**Check** over a 15-minute ride through Aq Bulaq and back, meet three
named riders away from their posts, see two workers change tasks and
receive one report tied to a world state. In the four close-ups with
plates hidden, identify each person by face, outline and prop. Play a
greeting and a hand-in, then come back at a different hour to confirm
the gestures and jobs change. Accept and finish the conversation while
their route is active.

**Source** Driftwood R2 leads M1 and shares the lead on A6. Its review
saw named sailors at sea and on tasks, tradespeople at work and
recognisable silhouettes for close talks. Signal Dunes R2 shares the
lead on A7. Specialists gesture during conversations, walkers change
jobs and travellers follow routes with state changes. [Driftwood R2
review](../../cleanroom-driftwood-r2/REVIEW.md) · [Signal Dunes R2
review](../../cleanroom-signal-dunes-r2/REVIEW.md)

*R1 carryover — readable jobs, close-up cast and purposeful routines are
still open. V2 already has named riders and some camp movement.*

## Projected scores

These are targets after the checks above pass. U4 and P6 remain unscored
in this projection pending real-phone evidence. The six category
averages use measured rows and count each improvement once. The overall
uses the unrounded category averages.

| Category | R2 | V3 | Criterion changes |
|---|---:|---:|---|
| G | 6.33 | 7.00 | G2 6 → 7, G4 5 → 7, G6 6 → 7 |
| W | 7.17 | 7.33 | W1 6 → 7, W10 6 → 7 |
| M | 6.25 | 7.00 | M1 6 → 7, M2 5 → 7, M4 6 → 7, M5 6 → 7, M6 6 → 7, M7 5 → 7, M9 6 → 7 |
| A | 6.00 | 7.00 | A2 5 → 7, A3 5 → 7, A4 6 → 7, A5 6 → 7, A6 6 → 7, A7 5 → 6 |
| U | 6.00 | 7.00 | U2 6 → 7, U3 5 → 7, U5 6 → 7, U6 5 → 7, U9 6 → 7, U10 4 → 6, U11 6 → 7 |
| P | 5.83 | 7.00 | P1 6 → 7, P2 6 → 7, P3 5 → 7, P4 5 → 7, P5 6 → 7 |
| **Overall** | **6.26** | **7.06** | |

## Not this round

- More story chapters, bosses, regions or races.
- A sky or title overhaul, and remodelling the whole herd.
- Live multiplayer, a full social simulation or a new endgame economy.
- Changing the lent mare's story gait or the general night riding rule.

```json
{
  "room": "Nalati",
  "slug": "nalati",
  "author": "codex",
  "review_sha": "08bc26a5523cfcd8e3a98497c584637227e9974e",
  "fix_first": [
    "Make damage fair and consequential",
    "Get the mare moving and give each prompt one action",
    "Put the drawn bow in the rider's hands",
    "Make the running mount repeatable at night",
    "Free the routes and keep the camera outside the world",
    "Keep Strike and navigation available during a fight",
    "Make the flock attack happen in the valley"
  ],
  "borrows": [
    {"title": "Fight, earn, ride into a harder band", "criteria": ["M7", "M6", "M2", "M5"], "source": "Cratefall R3"},
    {"title": "Finish the ride from road to rock", "criteria": ["P1", "P2", "P3", "G2", "G4"], "source": "Signal Dunes R2"},
    {"title": "Give the fight the middle of the screen", "criteria": ["U3", "U6", "U5", "U10", "U11", "U9", "U2", "M4"], "source": "Mossgate R3"},
    {"title": "Give each hit, leap and landing weight", "criteria": ["A2", "A3", "A4", "A5", "G6"], "source": "Signal Dunes R2"},
    {"title": "Let the aul go about its work", "criteria": ["M1", "A6", "A7"], "source": "Driftwood R2"}
  ],
  "projected": {"G": 7.00, "W": 7.33, "M": 7.00, "A": 7.00, "U": 7.00, "P": 7.00}
}
```
