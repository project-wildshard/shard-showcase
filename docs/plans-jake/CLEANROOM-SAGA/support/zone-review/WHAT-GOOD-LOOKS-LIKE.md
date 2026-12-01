# What good looks like: zone, MMO, HUD, polished

> Written by: Claude

Jake, 2026-11-30 (A28): *"to kind of understand 'WTF is a good
zone' lol."*, *"and also wtf is a good MMO"*, *"and also wtf is a good
HUD"*, *"and also wtf is polished & finished"*. This page gathers what
his own plans already say about each, from meta, singleplayer and this
repo. It is the ground the
[review rubric](../../2026-11-30-opus-zone-review-PLAN.md) stands on.
Searched 2026-11-30. Quotes are Jake's unless marked.

## The sources

Short tags are used below. `SC` is this repo, `SP` is
`~/projects/games/wildshard-singleplayer`, and `META` is
`~/projects/games/project-wildshard-meta`.

| Tag   | Source                                              | State    |
|-------|-----------------------------------------------------|----------|
| GW2   | SP `docs/plans/GW2-ZONES.md` (fun like GW2 zones)   | draft    |
| WC    | SP `docs/plans/WORLDCLAW-SHARD.md`                  | draft    |
| WC06  | SP `docs/design/worldclaw/06-shard-flow.md`         | design   |
| PS5   | SC `CLEANROOM-SAGA/2026-11-11-opus-ps5-feel-PLAN.md`| parked   |
| PTM   | SC `CLEANROOM-SAGA/...-prototype-to-mmo-PLAN.md`    | parked   |
| VN    | SC `support/prototype-to-mmo/evidence/` voice notes | evidence |
| KS    | SC `KITCHEN-SINK-SAGA/...-kitchen-sink-PLAN.md`     | draft    |
| UIP   | SC `KITCHEN-SINK-SAGA/UI-PICKS.md`                  | decided  |
| HUDM  | SC `KITCHEN-SINK-SAGA/hud-character-mini-plan.md`   | draft    |
| RPG   | SC `CLEANROOM-SAGA/...-procedural-rpg-lessons-PLAN` | review   |
| BRIEF | SC `CLEANROOM-SAGA/support/zones/BRIEF.md`          | live     |
| DEC   | SC `docs/decisions.md` (D32, D33, D35, D40)         | live     |
| HUDG  | META `project/grill/2026-11-19-phone-hud-layout.md` | done     |
| HT    | META `project/archive/HUD-TIDY-PLAN.md`             | archived |
| QA    | META `project/archive/QA-FEEDBACK-2026-11-*.md`     | archived |
| VIS   | META `docs/vision/VISION.md`                        | history  |
| FL    | SP `docs/plans/FINISH-LINE.md`                      | live     |
| E108  | SP `docs/design/audit-e108/game.md`                 | audit    |
| OB    | SP `docs/plans/OCTOBER-BACKLOG.md`                  | draft    |
| JK    | SP `docs/process/JAKE.md`                           | living   |
| DW    | SP `docs/HOW-DRIFTWOOD-GOT-BUILT.md`                | history  |

Not read yet: Cratefall's own `docs/HUD-STUDY.md`, `HUD.md` and
`AAA-PLAN.md` in `~/projects/game-demos/showcase-zone-clean-room`.

## A good zone

- Content, place and order are designed together: *"At no point
  during the development of a shard are we designing content,
  scenarios, quests, what people are going to discover, what order
  they're going to discover in … they have to go together, and they
  have to ebb and flow."* (GW2, 2026-10-01)
- *"we're building real fun worlds … not … random ass dioramas that
  look cute"*, and *"Content and world are equal weight."* (WC,
  2026-10-01)
- His fun is *"organic stuff, just seeing cool stuff"*: traversal
  toys, big reveals and vistas, discovery and secrets (WC D31).
  Combat is an equal pillar (WC D34).
- Density as a measurable claim: a notice every 20–40 s, an
  interaction every 1–2 min, a set piece every 5–15 min (GW2 §4.4).
- Four loops: a ~30 s moment, a session of 15 min or less with a
  payoff and a clean stop, a 30–120 min arc, and a reason to return
  (GW2).
- Fair fights: no more than 2 attackers at once, telegraphs drawn
  before the hit, warnings for attackers off screen (GW2 §7.2, RPG).
- Happenings, not only places: a timer, a fail branch, a signal seen
  from afar (GW2 §7.2).
- No boss fight by accident, and no enemies near spawn (WC D67, WC06).
- Each zone has its own pillars and a signature moment (GW2), and
  keeps *"the heart & charm of each original zone"* (cleanroom grill).
- The zone bar: levels 1–10 at least, a multi-step main quest, side
  quests, NPCs, elites, a boss, several weapons, peaceful and combat
  content (D32).
- A zone is *"squeeze all of Wind Waker into a 500 meter square"*
  (VN, 2026-11-16).
- It looks right from the road and its edges, not like *"a low
  texture, blurry cliff"* (OB13).

## A good MMO

- *"it plays like an MMO zone"* (KS §1): levels 1–20 from kills only,
  level bands, con-coloured nameplates, grey or yellow "!" givers
  *"like WoW"*, a hub with givers, vendors and a contract board,
  elites as soft gates.
- What turns 30 minutes into hours: a meta clock, fail branches, a
  currency with a long sink, resets, and other people. Build the
  solo, phone-sized version of each first; async presence
  (leaderboards, ghosts, notes) before real-time (GW2 §1, §7).
- References: Black Desert for the open world, GW2 for parkour,
  WoW-style chat, a name with a title under it (VIS).
- A prototype gets *"Normalise[d] the HUD and the UI to be
  consistent with the MMO"* (PTM, VN).
- *"We're now an MMO … we don't want to pop open the settings menu
  when you go back to the app."* (QA 11-19)

## A good HUD

- *"too fucking busy … we can't have those permanent banners"*; he
  wants *"a really more minimalist, lightweight"* one (UIP,
  2026-11-03). Nothing permanent and busy; one chip under the
  minimap that an activity takes over; one-line toasts; no dead
  buttons; hints once.
- *"every optional element is such a mess lol"* (HUDG, 2026-11-19):
  chat is an icon with a badge, HP shows only in combat, one toast
  slot for 2.5 s, and the right-thumb buttons never move: *"dont
  fucking tuch shit bro"*.
- *"the Quest UI and the Chat UI and Microphone UI, none of that has
  been thought out at all."* (QA 11-19)
- *"Controls should be fun. HUD should be fun"* (OB).
- Phone portrait and landscape (landscape after Genshin, Where Winds
  Meet, Honkai Impact 3rd), and a full desktop MMO HUD like GW2,
  Black Desert and Crimson Desert (BRIEF).
- One controls and HUD spec for every shard; no dev chrome for
  players (FL M3, E108).

## Polished and finished

- *"feel like a real PS5 game polished, 60 fps running full feature,
  full graphics quality in the browser."* (PS5, 2026-11-11). The gaps
  in order: light and image (tone mapping, AO, soft shadows), motion
  (locomotion, camera spring arm), one content scale and material
  language, then 60 fps.
- *"poisoned by the placeholder stuff … doesn't look like placeholder
  shit"* (KS ruling 19ab): no size stencils, grid floors or plain
  blocks.
- Slop is *things that don't sit right, no composition, style drift*;
  the slop score is Jake's first walk, and an L-size note reopens the
  gate (WC D39, D40).
- *"Every seen m², full polish."* (WC D60) No screenshot cheats: the
  world holds up in a 360° orbit (JK).
- Finished: a definition of done per shard, a gate that plays the
  game, a "shard complete" card, onboarding hints, death and restart,
  no dev chrome (FL, after E108: *"How do we get it more polished,
  less buggy, closer to finished?"*).
- *"Done when you can play it on a phone from level 1 to beating the
  main quest's final boss, and it looks and feels like a AAA game the
  whole way."* (BRIEF)

## Where the sources disagree

The newest word is listed last in each line.

1. **Camera:** first person (VIS, GW2, DW), then third person with
   first person for a drawn ranged weapon (D35, 2026-11-26).
2. **Landscape:** *"Landscape doesnt exist btw lol"* (HUDG, 11-19),
   then portrait and landscape layouts (BRIEF, 11-26).
3. **Done:** phone, audit and golden frames (BRIEF, D33), then
   "implemented" (D33 amended, 11-30).
4. **Who judges fun:** no bot metric is a gate (WC D54); bots measure
   and Jake judges (GW2).
5. **How high:** *"60 % execution reads as finished"*, so pick a style
   the engine hits fully (DW), against AAA PS5 the whole way (BRIEF,
   PS5).
6. **Loading screens:** hide the technical detail (FL, E108), then
   *"the detailed loading screen is the only loading screen we want"*
   (OB8).
7. **Levels:** horizontal progression only (GW2 Q6), then levels 1–20
   (KS) and levels required (D32).
