# Review the zones: one rubric, twelve zones

> Written by: Claude

> **State:** draft, for review, 2026-11-30. The rubric comes first
> (Jake: *"we need to make a review rubric plan first"*). No zone is
> reviewed until he approves the rubric below and answers the open
> decisions. Ask: A28.

Saga: [cleanroom saga](2026-11-26-opus-cleanroom-saga-master-PLAN.md),
beside phase 1. Surveyed 2026-11-30 against this repo at `c2d1d85`.
The ground it stands on, from meta, singleplayer and this repo, is
[support/zone-review/WHAT-GOOD-LOOKS-LIKE.md](support/zone-review/WHAT-GOOD-LOOKS-LIKE.md).

## Why

Jake, 2026-11-30 (A28): *"what I actually wanted to do was to do a
full review: The 4 main zones of wildshard ( pine , driftwood ,
nalati , nine dragon ) and the 8 cleanrooms ( brasscap is not done
yet )"*, with up to 5 Codex lanes (GPT 6.2 sol). Then, in order:

- *"we need to make a review hubric plan first"*, *"like we should
  plan how do we review the zone"*;
- review it *"against the goal of the kitchen sink"*, *"against the
  goal of a fun zone"*, *"against the expected standards"*;
- read the parked plans first (PS5 feel, prototype to MMO, the Guild
  Wars 2 fun zone, WorldClaw), *"to kind of understand 'WTF is a good
  zone' lol."*, *"and also wtf is a good MMO"*, *"and also wtf is a
  good HUD"*, *"and also wtf is polished & finished"*.

His four questions are the rubric's four lenses. His three goals map
onto them: the fun zone is lens Z, the Kitchen Sink's goal is lens M,
and the expected standards are lenses H and P.

## The twelve zones

Wildshard shards are `~/projects/games/wildshard/shard-<slug>`; clean
rooms are `~/projects/game-demos/<slug>-clean-room`.

| #  | Zone         | Side       | Repo folder                    |
|----|--------------|------------|--------------------------------|
| 1  | Pine Hollow  | Wildshard  | `shard-pine-hollow`            |
| 2  | Driftwood    | Wildshard  | `shard-driftwood`              |
| 3  | Nalati       | Wildshard  | `shard-nalati`                 |
| 4  | Nine Dragon  | Wildshard  | `shard-nine-dragon`            |
| 5  | Cratefall    | clean room | `showcase-zone-clean-room`     |
| 6  | Signal Dunes | clean room | `signal-dunes-clean-room`      |
| 7  | Nalati       | clean room | `nalati-clean-room`            |
| 8  | Sky Reach    | clean room | `sky-reach-clean-room`         |
| 9  | Driftwood    | clean room | `driftwood-clean-room`         |
| 10 | Pine Hollow  | clean room | `pine-hollow-clean-room`       |
| 11 | Nine Dragon  | clean room | `nine-dragon-clean-room`       |
| 12 | Mossgate     | clean room | `mossgate-clean-room`          |

Brasscap joins as a 13th when its `NEXT.md` says it plays to its
final boss (ZC5). Four zones exist on both sides (Pine Hollow,
Driftwood, Nalati, Nine Dragon), so they also get a paired
comparison.

## The rubric (draft, for Jake)

Each criterion scores 0 to 4, with its evidence.

| Score | Means                                                   |
|------:|---------------------------------------------------------|
| 0     | Missing                                                 |
| 1     | Placeholder: there, but grey, broken or a stand-in      |
| 2     | Works, but flat: you would not show it to anyone        |
| 3     | Good: an indie game would ship it                       |
| 4     | AAA: it holds up next to a shipped PS5 game             |

**An unmeasured criterion is `?`, never 2.** Every score names its
evidence: a capture, a clip, a timing, or a step in the play log.
A score with no evidence is `?`. The "From" column names the source
tags in WHAT-GOOD-LOOKS-LIKE.

### Lens Z: a good zone (is it fun?)

| Id  | Criterion                                        | From       |
|-----|--------------------------------------------------|------------|
| Z1  | First five minutes: a hook, and the way is clear | WC06, GW2  |
| Z2  | Place, content and order designed together; it   | GW2        |
|     | ebbs and flows                                   |            |
| Z3  | Density, timed over 15 min of play: a notice per | GW2 §4.4   |
|     | 20–40 s, an interaction per 1–2 min, a set piece |            |
|     | per 5–15 min                                     |            |
| Z4  | Core loop: fight, reward, get stronger, go       | KS, GW2    |
|     | harder; a 15 min session ends on a payoff        |            |
| Z5  | Combat feel: weight, hit-stop, impact, readable  | BRIEF, RPG |
|     | foes                                             |            |
| Z6  | Fair fights: at most 2 attackers, telegraphs     | GW2, RPG   |
|     | before hits, off-screen warnings                 |            |
| Z7  | Organic fun: traversal toys, reveals, vistas     | WC D31     |
| Z8  | Exploring pays: hinted secrets, caches, finds    | WC, RPG    |
| Z9  | Happenings: a timer, a fail branch, a signal     | GW2 §7.2   |
|     | seen from afar                                   |            |
| Z10 | Variety: places differ in role and silhouette;   | WC06       |
|     | foes and set pieces don't repeat                 |            |
| Z11 | Its own pillars, a signature moment, the         | GW2, D32   |
|     | original zone's charm                            |            |
| Z12 | The boss is a climax you'd tell someone about;   | WC D67     |
|     | never fought by accident                         |            |
| Z13 | No friction: no dead walks, no long run back     | GW2 §11    |
|     | after death, no grind wall                       |            |
| Z14 | Verdict: after the boss, would you play another  | (new)      |
|     | zone?                                            |            |

### Lens M: a good MMO (the Kitchen Sink's goal)

*"it plays like an MMO zone"* (KS §1). Scored on what a player meets,
not on how it is authored.

| Id  | Criterion                                        | From       |
|-----|--------------------------------------------------|------------|
| M1  | Levels from kills, across clear level bands      | KS, D32    |
| M2  | Enemies: several types per band, rare variants,  | KS         |
|     | con-coloured nameplates                          |            |
| M3  | Elites as soft gates; a final boss with an intro | KS, D32    |
| M4  | Main quest of several steps; side quests; grey   | KS, D32    |
|     | or yellow "!" givers by level                    |            |
| M5  | A hub: NPCs who talk, vendors, a contract board  | KS         |
| M6  | Weapons: melee and ranged, each with a use       | KS, D32    |
| M7  | Loot and economy: drops, a currency with a sink, | KS, GW2    |
|     | upgrades worth buying                            |            |
| M8  | A peaceful half and a combat half, a gate between| KS         |
| M9  | World systems: day and night, weather, night foes| KS         |
| M10 | Reasons to return: at least 3 of meta clock, fail| GW2 §7     |
|     | branches, long sink, resets, presence            |            |
| M11 | Presence: a name and title, chat, leaderboards   | VIS, GW2   |
|     | or ghosts                                        |            |
| M12 | Audio: music by place and fight, SFX, ambience   | KS         |

### Lens H: a good HUD

| Id  | Criterion                                        | From       |
|-----|--------------------------------------------------|------------|
| H1  | Minimal: nothing permanent and busy; banners fade| UIP, HUDM  |
| H2  | One chip under the minimap; an activity takes it | HUDM       |
| H3  | One toast slot, one line, about 2.5 s            | HUDG, UIP  |
| H4  | HP in combat only; ammo only with a ranged weapon| HUDG       |
| H5  | No overlaps with every optional element on       | HUDG, HT   |
| H6  | Thumb controls never move; no dead buttons       | HUDG, UIP  |
| H7  | Phone portrait and landscape, touch that works   | BRIEF      |
| H8  | Desktop: a full MMO HUD (GW2, Black Desert)      | BRIEF      |
| H9  | Quest, chat and map UI thought through           | QA 11-19   |
| H10 | First-time hints once; no dev chrome for players | FL, E108   |

### Lens P: polished and finished (the expected standards)

| Id  | Criterion                                        | From       |
|-----|--------------------------------------------------|------------|
| P1  | A wow from the first frame; never AI-concept slop| BRIEF, D40 |
| P2  | No placeholder: no stencils, grid floors, plain  | KS 19ab    |
|     | blocks, grey                                     |            |
| P3  | One style; everything sits right; composed views | WC D39     |
| P4  | Grounded image: tone mapping, AO, soft contact   | PS5        |
|     | shadows                                          |            |
| P5  | Motion: starts, stops, foot IK, camera spring arm| PS5        |
| P6  | Camera rule: third person; a drawn ranged weapon | D35        |
|     | goes first person; smooth swaps                  |            |
| P7  | Every seen m² polished; holds up in a 360° orbit | WC D60, JK |
| P8  | Steady frame rate at phone size, no hitches      | PS5, JK    |
| P9  | Finishable from level 1 to the boss; death and   | BRIEF, FL  |
|     | restart; a "zone complete" moment                |            |
| P10 | No errors, soft locks or falls through the world | FL         |

### What a review hands back

One file per zone, `support/zone-review/<side>-<slug>.md`:

- the score table, all 46 criteria, with evidence for each;
- each lens's average, with the `?` count beside it;
- the Z3 timings as their own small table;
- the top five strengths and the top ten gaps, ranked by how much
  fixing each would raise lens Z;
- a one-paragraph verdict: is it a fun MMO zone at the bar, and what
  stops it.

## How a zone is reviewed

1. **Read** the zone's own description: `ZONE-DESCRIPTION.md` for a
   clean room, and its `docs/prd.md` and quests for a Wildshard
   shard.
2. **Play it**, never only read its code. A clean room runs with
   `pnpm dev` and its own `tools/play.sh` bot. A Wildshard zone runs
   with `wildshard dev .` and its walk proofs. Play in a headless,
   phone-sized portrait browser, then landscape, then desktop. Do the
   first 15 minutes by hand (timing Z3 as you go), then one fight in
   every band, an elite and the boss.
3. **Capture** what each score cites into `tmp/zone-review/<zone>/`.
   Clean rooms already have a media package (`docs/media/`, in the
   [index](support/media/README.md)), and its frames count as
   evidence. The Wildshard zones have none, so their lane shoots its
   own.
4. **Score** against the rubric, then write the file.

**What a lane can't measure:** a real iPhone. H7's touch feel and
P8 on the device stay `?` until Jake plays it. Headless frame rate
is noted, but it is not the phone's. Fun is judged by Jake in the
end; the lane's Z scores are evidence for him (GW2: bots measure,
Jake judges).

## Rows

Each row is one Codex lane's job, under an hour.

- [ ] **ZR1 Freeze the rubric.** Jake reviews the rubric above and
  answers the open decisions; it is frozen into
  `support/zone-review/RUBRIC.md`. Done when he approves and the
  file matches.
- [ ] **ZR2 Launch lines.** For each of the 12 zones, one verified
  command that serves it and one that plays it to the boss. Done when
  each line has run once and its output is noted in
  `support/zone-review/LAUNCH.md`.
- [ ] **ZR3 Calibrate.** Two lanes score Cratefall alone, without
  seeing each other's work. Done when every criterion where they
  differ by 2 or more has a sharper anchor in RUBRIC.md, and the
  lane's time is noted (over an hour splits ZR4 and ZR5 by lens).
- [ ] **ZR4 Review the four Wildshard zones,** one lane each. Done
  when four review files exist, every score with evidence or `?`.
- [ ] **ZR5 Review the eight clean rooms,** one lane each, in two
  waves of four. Done when eight review files exist, same bar.
- [ ] **ZR6 Paired comparisons.** Pine Hollow, Driftwood, Nalati and
  Nine Dragon, Wildshard against clean room. Done when each pair has
  one page: where each side wins, criterion by criterion.
- [ ] **ZR7 The board.** All 12 zones by 46 criteria as an artifact
  for Jake, with the gaps ranked across zones. Done when it is
  published and linked from this plan.

ZR4 and ZR5 are 12 lanes in three waves of at most 5.

## Seams

- **Read-only:** no lane edits a zone's repo. Captures and scratch go
  to `tmp/zone-review/` in this repo, and review files to
  `support/zone-review/`. This plan owns both.
- **Clean rooms** belong to Jake's Fable sessions (D34). A lane only
  runs a room that is idle and level with origin; all seven were on
  2026-11-30. Brasscap waits for ZC5.
- **Wildshard shards** have their own agents. Before ZR4, run `hc ls`
  for each repo and don't review one that is mid-change.
- **Ports:** each lane serves on its own port, so lanes never share a
  dev server.
- **Polish Brasswick**
  ([plan](2026-11-30-opus-polish-brasswick-PLAN.md)) takes
  Cratefall's review as the input for PB1–PB4.
- **Not read yet:** Cratefall's `docs/HUD-STUDY.md`, `HUD.md` and
  `AAA-PLAN.md`. ZR1 reads them before the rubric is frozen.

## Verification

ZR3's calibration is this plan's check: if two lanes can't score the
same zone within one point, the rubric isn't sharp enough to use.
After that, Jake spot-checks one review against his own play of that
zone.

## Sync

- `docs/prd.md`: none, because a review isn't a product change.
- `docs/decisions.md`: the rubric becomes a decision only if Jake
  makes it the standing bar for zones.
- `AGENTS.md`: none.
- Saga master: this plan is listed beside phase 1.

## Open decisions for Jake

- **The newest word wins?** His plans disagree in seven places
  (WHAT-GOOD-LOOKS-LIKE, the last section). The draft takes the
  newest each time: third person with first person for ranged (D35);
  landscape counts; "done" means implemented, but P9 still scores
  finishing; Jake judges fun and lanes measure; the bar is AAA (a 4),
  with 3 as good; levels count.
- **Kitchen Sink lens:** player-facing only (*"plays like an MMO
  zone"*), not its authoring goal (every engine feature, 0 % custom
  TypeScript). The draft recommends player-facing only, because clean
  rooms are free TypeScript by design.
- **How deep to play:** 15 minutes by hand, then one fight per band,
  an elite and the boss, with the bots doing the walk. A full hand
  playthrough of every zone costs about 12 times more.
- **Weighting:** the four lenses count equally, and gaps are ranked
  by lens Z. Say if one lens should count for more.
