# Round-3 brief: Driftwood Isle

> Written by: codex · 2026-12-26 · Round 3 refresh

Reviewed at `a7e9b133dcec0460ba436767edca9a2940c8e2d3`. **7.56
overall**, first of eight current rooms. Weakest first, polish 6.50, UI
7.30, MMO 7.67, world 7.83, animation 7.88, graphics 8.17. Only polish
falls below 7. A player who followed the arrow could still be on quest
two when another had beaten Rustjaw. Give both players a fair shot at
that first big win.

## Fix first

No scored row fell below 3. Do these repairs before adding anything.

**Already changed since review.** The mouse now owns the view
(9a267130, zero drift in eight seconds among four crabs). Automatic
restarts are limited to one per ten minutes (19a002a7). Lighter land,
fewer distant triangles and a lighter start or recovery on phones
landed in fce155e2, f133bf7a and 2b9d9370. The recovery comparison was
in the simulator. Whether the changes prevent the reported crash on
hardware remains open.

1. **Keep the iPhone session alive.** Jake saw a refresh or crash. On
   the affected iPhone compare the reviewed and shipping builds on the
   same five-minute opening, then sail into Port Barnacle, dive and
   fight in the Palace. Record peak memory, frame times, heat and any
   lost picture or reload at each stop. Isolate and fix any remaining
   failure. Repeat twice without a refresh, lost input or lost
   progress. A successful automatic restart still counts as a failure.
2. **Keep the stair target steady.** At the quest two lookout and the
   lighthouse, hold the foot until Kit steps onto the stair, then keep
   the landing until he reaches it or walks off. Follow the arrow alone
   from the first hand-in to the lookout in under 40 seconds. Pause
   midway at both climbs for ten seconds with zero reversals.
3. **Walk around walls.** Route the first errand past the open side of
   Nana Koa’s hut, then check the Stiltwick hut and Maw’s wall the same
   way. Walk each marker to the next opening without pressing against
   timber or stone. Close the gap behind the camp hut or widen it so
   Kit can run out both ways without Unstuck.
4. **Bring the Sandpiper to open water.** At Port Barnacle whistle from
   the quay at both tides. Put her outside the breakwater beside a
   reachable landing. Point down the usable approach, then at the
   actual hull, never back up the quay. Offer Board within two seconds
   of reaching her, even from underneath. Follow the outbound marker
   through open water for 15 seconds without pinning the bow.
5. **End the climb at the surface.** Clear the riser instruction as
   soon as Kit surfaces at Lanternroot and the Palace. Push away and
   whistle for Skimmer within two seconds. The old test player kept
   holding jump here and missed a kerb crossing at the port. Both
   routes were passable by hand. Teach the test player those inputs.
6. **Get the lens out of the fight.** Start with Old Hunger, then
   Scuttle and Rustjaw. Stop the view entering a body, sail or plank.
   Back into each arena edge in portrait and dodge through a full
   attack. Kit and the tell must stay visible. Separate overlapping
   melee bodies, and keep touch assistance from selecting a foe through
   a wall. On the Gull stagger the opening blows so one dodge can
   answer the first warning before the next lands.
7. **Give the flood a fair retry.** At the first flood, point to a
   vulnerable tentacle and say “Break the tentacles!” Replace the
   repeated roll tip with the missed action. On three consecutive
   deaths start each retry with at least two food uses, lending only
   the shortfall for that attempt. Leave the fight and check that
   borrowed food cannot be sold or banked.
8. **Release the tide.** In quest four let Race the Tide count through
   0:16 to zero. Show the sea refill the wreck, resolve the missed time
   bonus and leave a swimming route back to Rustjaw. Win once before
   the flood and once after it. Neither result may strand the story.
9. **Untangle the overlays.** Give each echo one name above its bar and
   move the purse clear. Test both hands at 402×874 and 874×402 with
   large text. No hint under Jump, toast under the stick or subtitle
   over health. On desktop the first right-click from play should both
   capture the mouse and aim, the second should holster. Opening chat
   must release the pointer and closing it must return control.
10. **Make the shop rows work.** Let the whole sell row select the item
    and expose a clear sale button. Add a quantity and total for
    supplies. Buy three in one transaction, sell one junk item by
    selecting its name, then sell the rest. Verify stock and purse
    after each action.
11. **Match the opening and the beacon to the island.** Replace the old
    loading picture with the painted sky, planet and foam seen at
    landfall. Show one current step of eight and keep the tip outside
    the skipping stone’s path. Soften the event beam into spray near
    the player. Sight it from the next island, then stand at its foot
    and still see a crab wind up.
12. **Prove one continuous crossing.** On the shipping build take one
    fresh level-one save through all 13 quests, a death and retry,
    supper and Keep exploring on the phone. No relocation, edited save
    or skipped leg. Separately quit with a hand-in pending and verify
    Continue pays it exactly once.

## Five borrows

### 1. Keep the attacker in sight

P4 6 → 8, G4 7 → 8, M7 7 → 8

**Build**

Give the chase camera room to move along the line from Kit’s shoulder
to the lens. Pull it forward before scenery crosses that line, fade
only the near obstruction if space runs out, then ease back out without
turning the player. Keep the striking limb and its landing visible
above the foam. Put a directional warning on the edge for an unseen
attacker. Reserve at most two simultaneous attacks, counting incoming
bombs until they land.

Orbit once in each direction at the camp awning, wreck rail, Gull mast
and Throne in both phone layouts. Repeat while rolling and drawing the
harpoon. In ten attacks per boss, every damaging move must have a
visible warning before contact, with no frame filled by a belly or wall
and no forced mouse turn.

**Source**

Outside bar for P4 and composition. The Breath of the Wild comparison
calls for a camera arm that shortens against solid objects. The outside
combat standard adds two attackers and advance warnings. Brasscap R3 P4
still saw a whole frame of boss underside. No room clears 6 on
collision.

### 2. Show the next safe foothold

W10 5 → 7, U9 6 → 8, U6 7 → 8

**Build**

Carry a visible landmark from one turn to the next. Use painted shell
marks on stair posts, paired harbour buoys and a strand of rising
bubbles at the riser. Draw the same turns on the chart. At the lookout,
lighthouse and riser, turn the minimap sideways to show Kit, the
landing and the remaining height. Return to plan view on arrival. Keep
the tide readable. Give the next race ring the same high-contrast
pointer.

Walk all three changes of height with the tracker hidden, then repeat
with it visible. At each turn the next mark must be in sight, the
single instruction and distance must agree with it, and taking a wrong
turn must give a walkable way back. Miss a race ring and recover it
without opening the full chart.

**Source**

Outside W10 bar for a landmark always in view and a snag-free marked
path. Pine Hollow R3 U6 switches to a side section inside a vertical
landmark, and U9 narrows a short instruction from place to person. Its
W10 line still crosses obstacles, so take the view and wording only.

### 3. Let the urgent order take the helm

U3 6 → 8, U11 7 → 8

**Build**

Keep one line under the chart. A joined event takes it from the errand,
and a boss rule takes it from either. Restore the current step when
danger passes. Keep a displaced event’s real remaining time and record
its outcome in the ledger. Give new tricks one hint each. Fold
simultaneous rewards into one line for 2.5 seconds and leave chat as an
unread badge.

Collect a plank as Feeding Frenzy starts, then earn loot during a fight
and enter an echo with a pending reward. Check both phone orientations
and desktop. At most one order and one toast may appear together. Keep
the middle clear of banners, the thumb buttons fixed and the full
health bar hidden after combat. Revisit the same trick and count zero
repeat tutorials.

**Source**

Mossgate R3 U3 alone reaches 7. An event takes the objective slot and
health fades on quiet roads. Its review still saw three loot lines at
once. The single timed toast comes from the outside HUD bar.

### 4. Take the harbour watch

W6 7 → 8, M5 7 → 8

**Build**

Add a repeatable watch to the camp bounty board alongside the
first-kill jokes. Accept it there and ring the quay bell to start three
waves in three minutes. A lookout calls the approach before each wave.
Repel boarders, bat bombs away from the nets, then break a captain’s
guard before the last mooring parts. Offer a level-20 watch after
supper. Show it in the empty quest log.

Pay 300 sand dollars per clear. Offer a reef sail that tightens turns
for 2,400 and a string of night buoys lighting the port approach for
3,600. With 5,700 saved, either is affordable and one watch buys the
difference. Lose once, retry, win twice and check each payout. Sail the
same turn before and after fitting the sail and revisit at night after
Continue to see the lights.

**Source**

Brasscap R3 W6 has three timed waves with a direction called for each.
M5 pairs costly personal equipment with spending on the town. Its late
raid stayed ten levels behind and the purse still overflowed. Price
these purchases against the actual ending balance.

### 5. Put the quay crew to work

M1 7 → 8, A7 7 → 8

**Build**

Bring the work rounds into the view from Port Barnacle’s landing. A net
mender hauls and knots, a porter takes the bundle to the crane, and a
lamp tender trims the wicks at dusk. Let the porter stop to take the
load with both hands. At the watch bell, have the crew stow the nets
and take shelter. After supper let them hang Marin’s colours on the
returning boats.

From the same spot see a work gesture within 12 seconds and a complete
handoff within a minute. Return at dusk, during a watch and after
supper. Each visit should read differently with chat hidden. Interrupt
a worker to trade and see the round resume without a dropped bundle or
a missing vendor.

**Source**

Brasscap R3 M1 and A7 show distinct street jobs, people carrying
luggage and a celebration that survives the return to player control.
The media compares the same street at the first and last of four
stages. The review caught seated guests ignoring a raid, hence the
crew’s response to the bell.

## Projected scores

| Category | Reviewed | Projected | Changes counted once |
| --- | ---: | ---: | --- |
| Polish | 6.50 | 7.67 | P2 7 → 8, P4 6 → 8, P5 4 → 7, P7 7 → 8 |
| UI | 7.30 | 8.10 | U2 7 → 8, U3 6 → 8, U6 7 → 8, U9 6 → 8, U10 7 → 8, U11 7 → 8 |
| MMO | 7.67 | 7.92 | M1, M5 and M7 each 7 → 8 |
| World | 7.83 | 8.08 | W6 7 → 8, W10 5 → 7 |
| Animation | 7.88 | 8.00 | A7 7 → 8 |
| Graphics | 8.17 | 8.33 | G4 7 → 8 |
| **Overall** | **7.56** | **8.02** | Equal weight across six unrounded means |

The phone run earns the largest recovery. Pine Hollow R3 P5 and P7 set
the comparison with one earned run through death to free play and a
restored hand-in. Its walker used a simulated clock. Here the reported
crash needs a real device. Keep U4 and P6 unknown pending Jake’s
measurements. Without the P5 and P7 gains, polish reaches only 7.00 and
overall 7.91. Even one missed UI point takes the full projection back
to 8.00.

## Not this round

- Side kills can put Kit three levels ahead. Recheck the gap after the
  lookout stops wasting minutes.
- The story can miss every bottle and cache. Save a trail of Marin’s
  clues for the next pass.
- Uphill foot sliding and weightless turns still need a separate
  movement pass.
- The bare seabed and blocked Kraken’s Teeth vista still need dressing.
- The sound mix awaits a listening pass. Coverage alone cannot settle
  it.

```json
{"room":"Driftwood Isle","slug":"driftwood","author":"codex",
 "review_sha":"a7e9b133dcec0460ba436767edca9a2940c8e2d3",
 "fix_first":["Keep the iPhone session alive","Keep the stair target steady","Walk around walls","Bring the Sandpiper to open water","End the climb at the surface","Get the lens out of the fight","Give the flood a fair retry","Release the tide","Untangle the overlays","Make the shop rows work","Match the opening and the beacon to the island","Prove one continuous crossing"],
 "borrows":[
   {"title":"Keep the attacker in sight","criteria":["P4","G4","M7"],"source":"outside"},
   {"title":"Show the next safe foothold","criteria":["W10","U9","U6"],"source":"outside and Pine Hollow R3"},
   {"title":"Let the urgent order take the helm","criteria":["U3","U11"],"source":"Mossgate R3"},
   {"title":"Take the harbour watch","criteria":["W6","M5"],"source":"Brasscap R3"},
   {"title":"Put the quay crew to work","criteria":["M1","A7"],"source":"Brasscap R3"}],
 "projected":{"G":8.33,"W":8.08,"M":7.92,"A":8.00,"U":8.10,"P":7.67}}
```
