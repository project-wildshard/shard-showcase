# Brasscap — round 1

| Field | Value |
|---|---|
| Review SHA | `6bb9a5f` |
| Overall | 6.17 / 10 |
| Category scores | G 6.67 · W 6.92 · M 5.92 · A 6.12 · U 5.40 · P 6.00 |
| Weakest categories | U 5.40, M 5.92, P 6.00, A 6.12, G 6.67, W 6.92 (all below 7, lowest first) |
| Author | codex |
| Date | 2026-12-01 |

## Fix first

1. **Cold start and Save & Quit.** A fresh boot drops straight into play, and the pause menu opens a confirmation whose Quit button is invisible and inert. Give Brasscap a title with the sunset water tower above the depot, one primary action (New Game on an empty save, Continue on a populated save), and Settings. Make Cancel return to the same pause state and Quit visibly confirm, save and land on that title. Check a fresh boot and the entire quit-and-continue loop in portrait, landscape and desktop. After earning a level and equipping a gun, Quit, reload from the title and Continue with the same level, loadout, quest count and safe position. A second New Game requires a separate confirmation before replacing progress.
2. **Band boundaries and concurrent attackers.** Old Scratch and his pack can catch a level-1 player on the first coyote road. Level 7–9 Tin Hands can reach level 1–3 play at Pruitt's, and the Lazy K, Narrows and Voss can stack four to ten attackers. Move Old Scratch behind a visible approach away from the coyote route. Keep the homestead, Old Wire landing and Rim Run gates clear of off-band pursuit. Across all camps, count attacks on the player from wind-up through impact or projectile arrival and allow at most two at once across overlapping packs. Other enemies can take positions and wait. Give every hit a readable lead-in, including delayed explosives and a directional edge warning for off-screen threats. Check the first hunt and fence lesson on a fresh save, then deliberately cross two pack boundaries and fight Voss with his escort. Record peak concurrency of two or fewer and a visible tell before each hit.
3. **Wanted Man failure and the fence lesson.** Failed quarry and escorts can linger at Pruitt's Fence and kill the player during a mandatory drill. Clear the event's quarry, escort aggro and live hazards on timeout, death or success, and keep the drill post and its firing line outside event combat. Make Fitch's first usable gun equip from the reward flow, point to the actual prompt and give the qualifying region on the rustler kill step. Trigger the event before visiting the fence, test timeout and death separately, and complete the lesson after each. One qualifying rustler advances the count once. A rustler outside the marked area leaves it unchanged and the objective explains where to go.
4. **Lethal lips and snagged approaches.** The north town exit, Telegraph Hill, the ground below the Long Drop and the Mission forecourt each put a fatal drop beside ordinary play. Give each travelled lip a solid rail, bank or catch ledge, with both lift landings clearly leading to safe ground. At the Mission protect the combat apron at least through the open lip 5 m north of the door. Guide the path around the well and water-tower legs, give Telegraph Hill a walkable line past the steep slope, and free the ranch porch corner for a mounted turn. At the Lazy K, give the cleft a visible way out and have enemies disengage cleanly when they lack a path to it. Walk, sprint and back-roll every protected edge, then run the routes on foot and ride the ranch turn in both directions. Pass with zero falls, snagged inputs or deaths on those marked approaches. Deliberate jumps off the wild rim still have fall consequences.
5. **Camera clearance and Wen's conversation.** Telegraph Hill can fill the view with flat rock, two Brasscap Halt bearings show only wall, and the boom pushes into the drifter's hat at Pruitt's. Pull the camera in before an obstruction and ease it back out when clear. At Wen's cage, give talk a clear shoulder or a readable medium shot from normal prompt range. Run eight 45° bearings at each of the three sites, including backing into the slope or wall, and take Wen's prompt from both accessible sides. Check for zero frames inside solid geometry and a readable Wen and dialogue panel on both approaches.
6. **Travel arrival banners.** Travel to Underhalt has intermittently shown “The Stage Road, Lv 1–3.” Name the destination and its level band when the player lands. Make ten round trips from town to Underhalt and back, with one reload between trips. The first region banner on every arrival names the correct destination. Underhalt always reads Lv 16–18.
7. **Desktop aim and input hints.** Right mouse currently has to stay down, and switching inputs can leave a desktop hint on touch. One click enters aimed sights and the next leaves them, with the right hint for the current input. Check click, release, fire, click again and holster. A release leaves aim on, the second click leaves the drawn gun in first person, and holstering returns to third person. Swap mouse and touch during the lesson and check the hint uses the current input and the aim state clears cleanly on holster.
8. **Boiler Bess and the Deacon.** At Boiler Bess, the live gun attempt died in 20 seconds under crew fire. Split her 13 crew across the approach and the encounter, with a clear point of entry, a covered retreat and a readable recovery window after Bess commits to an attack. Count Bess against the two-attacker limit. For the Deacon, prove the existing move-to-evade lesson from the Mission door with the forecourt secured. Clear each fight twice at its intended band and with gear obtainable by then, once in portrait. Use normal approaches, damage and healing. Capture a complete dodge-and-punish cycle and a successful retreat or reset before the kill.
9. **Recoverable rewards and range results.** A full saddlebag stops a quest hand-in, and an empty range score currently registers a first record and pays out. Show which reward needs space, keep the hand-in ready and let the player free a slot and claim it exactly once. At Fitch's gallery, leave a zero run in the results as a practice attempt and award a first record only for a qualifying score. Test full bags through a reload and successful claim, then run the gallery at zero, at a first qualifying score and at a lower score. Check the tally, dollars and best after each.

After these checks, run the main quest from a new level-1 save through the Silver Queen hand-in with normal travel, gear and damage. Include a death and restart, verify the ending appears from the hand-in, then return to the title and Continue with the completed quest.

## Five borrows

### 1. Sign and pace the first circuit

W10 5 → 6 in fixes → 7 with the signed circuit, W9 6 → 7, M6 6 → 7.

**Build**

Make the first quarter-hour a circuit from Larkin's office through Fitch's and Pruitt's Fence, back past the depot for the Long Drop reveal. Put a named, two-way sign at each of the three decisions that currently send players off course. At the town fork use a little telegraph crossarm pointing to Pruitt's, at the fence turn use a whitewashed gate marker facing the road, and at the depot fork use a lift sign paired with a painted mine-level arrow. From each sign, make the next landmark or path entrance visible within roughly 30 m. At the Long Drop, lead the player to a railed turnout facing the trestle so the next passing locomotive crosses the view below.

Use the hunt hand-in, gear change and fence drill as distinct interactions. Put the first useful upgrade in the player's hands on this circuit and give them a clean stopping point after a story payout. Time two fresh 15-minute runs on the game clock with the route learned from signs and objectives. Target median gaps of 20–40 s between genuine new sights or discoveries and 60–120 s between interactions. Get the trestle reveal between minutes 5 and 15 and a visible reward by minute 15. Log deaths, route retries and any gap over 60 s between notices. Count the passing train as one reveal, and exclude repeat notifications, loot and chat from the timing.

**Source**

Outside bar, Catalogue W9 and W10. The density target comes from the GW2 zone brief, and the route target follows the Wind Waker landmark rule and the safe-road guidance. Cratefall's merged M6 note shows the resulting reward cadence in play, with a hunt, level and new weapon style inside eight minutes and a payoff on both quarter-hour runs.

### 2. Give the depot a working crew

M1 4 → 6, A7 4 → 6.

**Build**

Run three staggered jobs on a 90–120 s loop. Kenji Sato steps out to the platform to check the line, Fitch carries a rifle from the workbench to the rack, and a depot porter rolls a sack trolley between the platform and the mercantile. Give each job two work stops with a distinct 2–4 s gesture. Add two passing riders who cross Main Street, hitch up and check the bounty board on their own schedule. At a train pass the porter backs clear, Sato signals and one rider turns to watch. Give the three named town contacts on the opening route idle and talk motions, with one action specific to their work. Keep conversations and vendor access available at the stop nearest the player, then let the character resume the interrupted job.

Stand still at the depot for three minutes. See all three jobs progress and both riders arrive without using a prompt. Interrupt Fitch on his route, finish his dialogue and trade, and watch him resume at the next work stop. Start a fresh arrival while the loop is running and reach Larkin and Fitch by their markers.

**Source**

Outside bar, Catalogue A7. The hub pattern uses distinct idles, talk loops and chores at real locations. Cratefall's merged M1 and A7 notes show the adjacent MMO presence pattern at a larger scale, with 38 town and outpost NPCs, porters and named adventurers moving and gathering under their own steam. Its nine-second portrait street clip shows how passers-by read at walking speed. `docs/media/clips/README.md` (“Town life in Brasswick”).

### 3. Open the telegraph wire

U10 4 → 6, M4 6 → 7.

**Build**

Give the HUD one telegraph-key icon with an unread dot. Open a two-tab inbox, Wire and Ledger. Wire carries a short, in-world exchange about the train, local work or an event from a character involved in it. Give the player two one-tap replies on a line that asks a question. Ledger holds the latest job, loot and sale receipts for players looking for what they earned. Cap the two histories at 30 entries each and background Wire traffic at one unsolicited line per 45 s. Clear the dot on reading. Start with one exchange from Sato about the next train and one from the sheriff when a wanted notice resolves.

On portrait and desktop, receive one note, open it in one action, send one reply and see the sender's acknowledgement in the same thread. Sell a pelt, check the dollar and stack changes, see one Ledger entry, then close the panel and resume the tracked objective. With the panel closed, only the icon and unread dot represent incoming messages.

**Source**

Cratefall's merged M4 and U10 notes show one successful quick reply by touch, an icon with a badge, channel tabs, and completed shop transactions. Its media shows canned replies and emotes alongside five tabs. Take the one-tap exchange and use two local channels at a slower rate. `docs/media/features/README.md` (“Zone chat”).

### 4. Clear the gun sight and hold the thumb slots

U3 4 → 6. Touch layout gets measured in both orientations.

**Build**

Use one line beneath the minimap for the tracked objective or the current activity and restore the objective when the activity ends. Give quest, region and loot notices one edge toast slot, one line for 2.5 s, merging duplicate pickups. Show HP in combat and fade it out on exit. Keep a countdown in the activity line and a boss phase with its boss bar. Leave the centre clear for the crosshair, world prompts, marks and combat feedback.

On touch, keep primary, jump and roll anchored to the safe area. Attack and fire share the primary spot. Give aim and reload permanent positions for the times they appear, and put infrequent actions in the menu. Limit each fight stance to seven visible action buttons. Keep the primary about 18% of landscape height and the others at least 44 pt. Check 402 × 874 and 874 × 402 through idle, melee, holster, aimed fire, reload, an activity and a boss. Trigger loot, a discovery and an event together, then time the only toast slot. Record the centres of every repeated thumb action before and after each stance change. Pass with matching centres, zero overlaps, zero padlocks and open sightlines in the middle 40% of the width and middle 53% of the height.

**Source**

Outside bar, Catalogue U3 and U4 and the rubric's U3–U5 anchors. The target is one chip, one 2.5 s toast, combat-only HP and stable, context-driven touch controls. The reference amount is at most seven actions, with one large primary above the safe area.

### 5. Load into the railroad

U2 3 → 5.

**Build**

Replace the ember gradient with a framed sunset trestle scene. Frame the train between the dark near rock wall and the far silver seam on a portrait phone. Show up to three honest load stages in railroad language, such as survey the mesa, lay track and ready the depot. Put one short field tip at a time under the bar, from a set of four about the lift rail, hitching posts, weapon draw and train boarding. On a slow load, let an optional tap ring the locomotive bell and swing the crossing signal in the illustration. Bring the player straight through when the requested game state is ready.

Check a throttled cold start and a warm Continue in portrait and landscape. On the cold start, identify the trestle, train and legible progress without sound, and ring the bell once while progress continues. On the warm start, compare the handoff with the time the game becomes ready. The screen releases immediately, even mid-tip or mid-animation, and a failed load gives a working retry.

**Source**

Cratefall's merged U2 note and loading media show one interactive loading toy, a rotating line of tips and four named stages on a throttled first visit. Take that amount of structure with a single railroad interaction and three progress stages. `docs/media/features/README.md` (“Install and loading”).

## Projected scores

| Category | Review → round 1 | Criterion changes |
|---|---:|---|
| G | 6.67 → 6.83 | G4 5 → 6 from the camera and route checks |
| W | 6.92 → 7.17 | W9 6 → 7 from the two timed runs. W10 5 → 6 with safe ground and 6 → 7 with legible approaches |
| M | 5.92 → 6.50 | M1 4 → 6, M4 6 → 7, M6 6 → 7, M7 4 → 6, M9 6 → 7 |
| A | 6.12 → 6.38 | A7 4 → 6 |
| U | 5.40 → 6.40 | U1 2 → 6 for a working title and return flow, U2 3 → 5, U3 4 → 6, U10 4 → 6 |
| P | 6.00 → 6.50 | P4 5 → 6 for camera, collision and route checks, P5 6 → 7 if the fix checks reproduce cleanly, P7 6 → 7 if the fresh run reaches the ending and continues from the completed save |

Projected overall **6.63 / 10**, averaging the six categories before rounding. U4 and P6 remain `?` pending real-device play. The projection assumes the play checks pass.

## Not this round

- The level-17 shop ceiling and a lasting use for endgame silver.
- A wider weather range and a lantern-light cycle within the long sunset.
- Face, hand and first-person gun remodels beyond restoring the conversation shot.
- Trails to optional caps and caches, off-road set dressing and the Underhalt lighting pass.
- Lariat boarding on a moving train and reworking the Queen's tunnel windows.
- Phone renderer optimisation and audio mix judgments, both awaiting an iPhone session.

```json
{
  "room": "Brasscap",
  "slug": "brasscap",
  "author": "codex",
  "review_sha": "6bb9a5f",
  "fix_first": [
    "Cold start and Save & Quit",
    "Band boundaries and concurrent attackers",
    "Wanted Man failure and the fence lesson",
    "Lethal lips and snagged approaches",
    "Camera clearance and Wen's conversation",
    "Travel arrival banners",
    "Desktop aim and input hints",
    "Boiler Bess and the Deacon",
    "Recoverable rewards and range results"
  ],
  "borrows": [
    {"title": "Sign and pace the first circuit", "criteria": ["W10", "W9", "M6"], "source": "outside"},
    {"title": "Give the depot a working crew", "criteria": ["M1", "A7"], "source": "outside"},
    {"title": "Open the telegraph wire", "criteria": ["U10", "M4"], "source": "Cratefall"},
    {"title": "Clear the gun sight and hold the thumb slots", "criteria": ["U3"], "source": "outside"},
    {"title": "Load into the railroad", "criteria": ["U2"], "source": "Cratefall"}
  ],
  "projected": {"G": 6.83, "W": 7.17, "M": 6.50, "A": 6.38, "U": 6.40, "P": 6.50}
}
```
