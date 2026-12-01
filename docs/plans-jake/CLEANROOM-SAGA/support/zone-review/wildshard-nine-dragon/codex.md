# Nine Dragon — Wildshard zone review

| Field | Value |
| --- | --- |
| Zone | Nine Dragon, published as **Nine Dragon Stack** (`nine-dragon-stack`) |
| Side | Wildshard |
| Repo | `/Users/raynos/projects/games/wildshard/shard-nine-dragon` |
| Reviewed SHA | `ef30ac6350f26b744fd8af7fad6373dab1178e38` (`origin/main` after fetch) |
| Checkout at start | `main...origin/main [behind 3]`, untracked `public/` |
| Author and date | codex, 2026-12-01 |
| Play state at start | Fresh guest at full health, with the starting Jian and no active quest or authored level displayed |

- **Local.** I used `git archive` at the reviewed SHA and linked
  `node_modules` from the zone repo. `pnpm exec wildshard dev src 5321`
  served the archive. The first browser run went blank after joining
  and the server exited. The retry at `http://127.0.0.1:5321/?skipintro`
  drew the city, but movement left the player at `(0.95, 125.02, 7.50)`
  with pointer lock active. The linked SDK was 0.9.1 and the archive
  pins 0.9.3. [Local build], [Local retry], [Local movement]
- **Staging.** I opened `https://staging.wildshard.io` with `--webgpu`
  in the `agent-browser` session `zr-nine-dragon-wildshard-codex`.
  Zone Select → Nine Dragon Stack → Enter Zone worked. Staging play
  used shell V0.1.111, shard 0.0.12 r13 and cook 1.37.0. The loaded
  index hash matches `published.json` for source
  `ddf716072a033715b18a2602b40e72f75d1c5352`. The diff to the reviewed
  SHA contains no gameplay or asset changes. I also opened
  `https://staging.wildshard.io/?tier=phone&touch=1` for the phone HUD.
  [Staging build], [Source audit], [Zone card]
- **Desktop viewport.** I played with the keyboard HUD at 1440×900
  while staging retained its phone graphics tier. After the timed
  walk, the Desktop graphics setting stayed on Reloading. A direct
  retry through `https://staging.wildshard.io/?tier=desktop` got past
  Zone Select and stalled on Loading. [Desktop], [Desktop reload]
- **Proof and inputs.** The local SDK walk proof returned no report
  in four minutes and was stopped. The shipped cook's own proof
  passed eight portal transfers. I walked the routes with game
  inputs. Keyboard steering used DOM input events with full key
  codes because the browser CLI omitted letter-key codes. Phone HUD
  play used browser pointer input to the visible controls.
  [Local proof], [Staging build], [Play trace]
- **Combat coverage.** There are no authored level-band fights,
  elites or boss in the reviewed city. I tried the Jian's light and
  heavy actions and dodge. After the timed play I checked the staging
  Developer mode, where Nine Dragon's card and in-world tools exposed
  no practice or arena entry. [Jian clip], [Source audit], [Dev card],
  [Dev tools]

```sh
pnpm exec wildshard prove src ../market.walk.mjs --base 'http://127.0.0.1:5321/?skipintro'
```

## Scores

### G — Graphics

| ID and criterion | /10 | Strength | Weakness | Evidence |
| --- | ---: | --- | --- | --- |
| G1 Look and feel | 7 | The cinnabar paifang, umbrellas, wet stone and saturated calligraphy establish a recognisable city in one frame. The hard ink-like outlines give the buildings and figures a shared shape language. | A pale foreground shape covers roughly the top quarter of the opening view and changes shape during attacks. The grade leaves distant towers washed out from some angles. | [First look], [Jian clip], [Street] |
| G2 Materials and set dressing | 8 | There are carved rails, lion guardians, canopy trim, layered roof tiles and mahjong tables at walking height. Lighted windows, balconies, signs and fabric continue up the towers. | Several storefront faces beyond the gate repeat at regular intervals. Close side views expose flat or streaked surfaces behind the stronger front-facing detail. | [First look], [Gate], [Street], [Storefront] |
| G3 Light, shadow and sky | 7 | Multicoloured neon streaks across the dark wet paving, and warm lanterns pick out people and the stair. Pale depth haze puts readable distance between the crossings. | Areas at the road deck and street end flatten toward grey. The foreground occlusion competes with the sky and hides lit architecture in the top of the frame. | [First look], [Stair overlook], [Street limit], [Road deck] |
| G4 Composition | 5 | The gate frames the street and the lantern strings give it a clear vanishing point. Looking back from the stair landing puts the square into a readable layered view. | First-person foreground geometry cuts into the upper composition even while turning. The road deck and the view into adjacent facades expose long stretches of flat surface. | [Gate], [Stair overlook], [Road deck], [Storefront], [Jian clip] |
| G5 Distinct places | 6 | The tight market crowd, long straight neon street and lit stair flights read differently by silhouette. The Well adds a deep cool-coloured void beside the square. | These are precincts of one fragment with one time of day and a similar material palette. The long street repeats its lighting and facade rhythm once the gate is behind you. | [First look], [Street], [Stair foot], [Well approach] |
| G6 Effects | 7 | Drizzle, wet road reflections and the portal's coloured ring look like they belong in the city. The grapple has visible lock, cast and traversal feedback. | The local Jian effects are hard to read through the moving pale geometry. The rain and wet sheen stay at much the same intensity through the route. | [First look], [Portal], [Jian clip], [Stair grapple] |

### W — Good zone, good content, good world

| ID and criterion | /10 | Strength | Weakness | Evidence |
| --- | ---: | --- | --- | --- |
| W1 First five minutes | 6 | The gate and market draw you forward immediately, with stairs visible on a short turn. The glowing ring led to a road-deck trip and a working return before I knew the full layout. | The first visit gives no goal or introduction to the key people and routes. I found the portal by walking into it and learned the grapple controls from the Gear and Controls screens later in the walk. | [First look], [Play trace], [Portal], [Gear], [Controls] |
| W2 Depth and content | 4 | The square, road decks, street, stair and visible Well levels make the fragment feel bigger than its walkable footprint. Elevation changes let you see the same landmarks at different heights. | There is no level-range content behind that footprint. Doors and repeated facades on the long street lead to few distinct destinations, and the east stair stops at a short landing. | [Map], [Street limit], [Stair landing], [Source audit] |
| W3 Main and side quests | 0 | Entering from a road deck and crossing the Well each have an authored feat. Both attach a small reward to a concrete action in the world. | The shard has no main quest, side chain or turn-in. The live quest state stayed empty and the Journal binding opened no panel during play. | [Source audit], [Play trace], [Journal attempt] |
| W4 Enemy variety and bands | 0 | The opening walk is safe, including the road and stair loops. It gives a new visitor time to learn the unusual movement tools. | No enemies, rare variants, level bands or soft-gating elites populate those loops. The source and the live creature state both show the absence. | [Source audit], [Play trace] |
| W5 Boss and named elites | 0 | The city already has physical landmarks that could frame a bespoke encounter. The gate and the stair landing are both clear scene transitions during play. | They contain no named elite or final boss. There is no deliberate boss entrance, fight or end state to play. | [Gate], [Stair landing], [Source audit] |
| W6 Combat activities | 0 | The starting Jian lets the player swing and dodge on demand. A practice dummy is mentioned in the shard's own description. | The live street, square and stairs offered no enemy hunt, wave, contract or arena encounter. There is no combat activity to repeat or compare within the city. | [Jian clip], [Play trace], [Source audit] |
| W7 Non-combat activities | 7 | Walking the full stair, riding back down and making a real hook-assisted ascent offered three ways to move through the same architecture. The working two-way portal adds a route change with a dramatic elevation shift. | The Well's approach is hard to read from the square, and an apparently ready hook can miss. The route has few quiet verbs once the player has tried the board and grapple. | [Stair foot], [Descent], [Portal return], [Stair grapple], [Well grapple] |
| W8 Exploration rewards | 3 | The stair overlook rewards turning around, and the ring reveals a connected road deck. The ledger gives two named feats to discover. | I found no stash, cache, usable market secret or reward at the street's end. Gear gives a generic grapple instruction and little help choosing a productive anchor route. | [Stair overlook], [Street limit], [Gear], [Source audit] |
| W9 Density and flow | 3 | The first loop clusters the gate, market, portal and stairs close to spawn. The first successful stair grapple adds a second burst of activity after the visual tour. | Discoveries thin out quickly on the through-street and during the repeated search for a usable Well route. Several minutes offer movement practice without fresh objectives or people to interact with. | [Play trace], [Street], [Stair grapple], [Hand-play log] |
| W10 Traversal and route clarity | 5 | The open stair route climbed from about y125 to y146 smoothly, and the ring teleported both ways. After sidestepping the hawker stand, I could walk through the gate and all the way down the street. | The route toward the far rim stopped against narrow collision bands in two approaches. The street has a hard end at z≈−120.6 with no destination or sign of closure ahead. | [Play trace], [Gate], [Stair landing], [Well approach], [Street limit] |
| W11 Timed happenings | 0 | Rain and the portal make the square feel active at a distance. The source includes a separate timed grapple practice course. | No live city event telegraphed a start, displayed a timer or offered a fail branch. Neither the ledger entry nor the portal creates a recurring public happening. | [First look], [Portal], [Source audit], [Hand-play log] |
| W12 Identity and signature moment | 8 | The Yamen Well, gate, Jiehua Neon street and Fei Zhua belong to one vertical-city idea. Locking a stair hook and rising onto the next flight under lanterns is the strongest playable expression of it. | The city's identity has very little support from quests, inhabitants or local encounters. The Well crossing itself was harder to read and land than the stair hook. | [First look], [Well approach], [Stair grapple], [Well grapple] |

### M — Good and fun MMO

| ID and criterion | /10 | Strength | Weakness | Evidence |
| --- | ---: | --- | --- | --- |
| M1 Feels alive | 4 | Umbrellas, diners and the lit stalls fill the square with a convincing crowd at a glance. The shell supplies live text and voice entry points. | The figures held their poses during a twelve-second watch, and I saw no talk, response or independent event around them. The review session showed no other adventurers or chat activity. | [First look], [Crowd clip], [Chat], [Source audit] |
| M2 Level bands and con | 0 | The opening area is approachable without level requirements. The starter kit works on entry. | No kills, XP bands, con-coloured enemies or level-gated quest markers appeared. The live level array and the authored encounter list are empty. | [Play trace], [Source audit], [Gear] |
| M3 A hub | 2 | Lantern Square is an obvious meeting point with the road portal, stalls and sheltered groups. The landmark layout is easy to recall after one return. | The apparent vendors and social groups offer no dialogue, service or contract. Interact at the market stall opened no service or turn-in. | [First look], [Portal return], [Market stall], [Play trace], [Source audit] |
| M4 Quest, chat and shop systems | 1 | The chat panel opened and exposed a text field and voice control. The two road/square portals respond to traversal without a separate menu. | No quest can be accepted, tracked or completed in the city and I found no vendor window. I verified the chat UI without sending messages to a staging room. | [Chat], [Journal attempt], [Storefront], [Source audit] |
| M5 Loot and economy | 0 | The gear view makes the starting sword and tools easy to identify. The pack has a visible inventory grid. | The pack stayed empty and no authored drop, spending loop or upgrade opportunity appeared. There is no creature progression or merchant to anchor an economy. | [Gear], [Pack], [Play trace], [Source audit] |
| M6 Fight, reward, grow | 1 | Grapple and board improve what a player can do as they learn the controls. The portal and first working stair zip gave the walk two short payoffs. | There is no playable fight–reward–power progression. A full visit leaves the starter loadout and health unchanged. | [Play trace], [Stair grapple], [Gear], [Hand-play log] |
| M7 Combat feel and fairness | 2 | The Jian offers light and heavy inputs and a distinct dodge. Dodge visibly moved the player and the controls list lock-on options. | In the city I could swing only at the air and scenery. No enemy attacks exposed telegraphs, pressure, aggro limits or off-screen warning behaviour. | [Jian clip], [Controls], [Play trace], [Source audit] |
| M8 Movement and mounts | 7 | Walk, jump, dodge and stair stepping all respond to inputs. The hoverboard increased speed from about 4.3 to 14 m/s on the descent, and the grapple reached a valid higher tread. | Walking straight into some props or rails can feel like a silent stop. The board makes the city feel small, and the Well-side hook prompt was more reliable than the actual traversal. | [Play trace], [Descent], [Stair grapple], [Well grapple], [Phone hover] |
| M9 Camera | 3 | Mouse pan and the phone look pad both steer promptly. The settings expose sensitivity, swing sensitivity and lock-follow options. | The live exploration and Jian swings use first person. The loadout offered no ranged weapon, so a draw transition and right-click aim toggle could not be exercised there. | [Controls], [Gear], [Play trace], [Jian clip], [Desktop] |
| M10 Audio coverage | 8 | The source routes market, Well and fight music separately, with two ambient beds and positional lantern hum. Surface footsteps, Jian and grapple cues, and a gust chime are declared. | An encounter-specific mix could not be exercised in the live city. Sound quality, impact weight and transition balance remain unjudged in this lane. | [Source audit], [Local build] |
| M11 World systems and return | 2 | The rain ties the streets together and the two feats are sensible reasons to try the city again. The connected road gives the fragment a world position. | Rain stayed constant through the walk, and I saw no day cycle, rotating event, reset route or third reason to return. Once the traversal is learned there is little activity to pursue. | [Hand-play log], [Source audit], [Road deck] |
| M12 Play another zone after the boss | ? | The city and the stair grapple made me want to see the complete route. They give Nine Dragon a reason to exist beside other zones. | No boss or completion state exists to anchor the rubric's after-boss question. My verdict concerns the walkable fragment. | [Stair grapple], [Hand-play log], [Source audit] |

### A — Well animated, well detailed

| ID and criterion | /10 | Strength | Weakness | Evidence |
| --- | ---: | --- | --- | --- |
| A1 Main character model | 2 | The Jian and tools have named slots and separate illustrations. The board's cyan shell is visible below the camera while ridden. | I could see neither a full playable avatar nor gear worn on it. The first-person equipment view includes a large pale shape that loses most readable weapon and hand detail. | [Gear], [Descent], [Jian clip], [Desktop] |
| A2 Main character motion | 5 | Walking, jumping and dodging have distinct acceleration and vertical motion. The on-foot stairs and a grapple landing show a stable change in player height. | Starts and slopes are read almost entirely through the camera and controls. I could not check foot planting, turns or climbing poses on a visible player body. | [Play trace], [Stair grapple], [Phone jump], [Jian clip] |
| A3 Combat animation | 3 | Light inputs, a charged right-button action and dodge have different movement and timing. Brief lateral sweeps are visible in the first-person clip. | The foreground shape often hides the blade path. With no live opponents, reactions, deaths and convincing contact have no city encounter in which to read. | [Jian clip], [Descent], [Source audit] |
| A4 Enemy models | 0 | The city demonstrates a clear silhouette and material style for inhabitants. It could carry enemy silhouettes in the same visual language. | No authored enemies appear to test for model detail or distinction. The crowd figures are scenery and supply no hostile roster. | [First look], [Play trace], [Source audit] |
| A5 Enemy animation | 0 | The avatar has combat inputs on entry. The source documents a separate platform practice arena for testing attacks. | The walk supplies no moving or attacking enemy. There is no enemy idle, telegraph, recoil or death sequence to judge within the city. | [Jian clip], [Play trace], [Source audit] |
| A6 NPC models | 5 | Umbrellas, long coats, uniforms and seated figures around the mahjong table tell different stories by pose and prop. Colour variation breaks up the crowd at street distance. | Close encounters expose angular, simplified faces and a repeated set of umbrella silhouettes. I found no named characters with distinct models to recognise on return. | [First look], [Well approach], [Source audit] |
| A7 NPC animation | 1 | Poses imply pedestrian movement, sheltering and mahjong play. The staging crowd makes the scene readable from a distance. | I found no actual talk, social reaction or routine around the figures. The source places the crowd as instanced poses. | [First look], [Well approach], [Play trace], [Source audit] |
| A8 Mounts and creatures | 5 | The cyan-lit hoverboard is readable in first person and tilts along the rendered stair descent. Its rise, glide and settle are distinct from walking. | Only the front of the board was visible in normal play, and there is no creature mount to inspect. The game gives few close views of the rider and board as a whole. | [Descent], [Phone hover], [Play trace] |

### U — UI and HUD well designed

| ID and criterion | /10 | Strength | Weakness | Evidence |
| --- | ---: | --- | --- | --- |
| U1 Title | 7 | The title offers an immediate route to Zone Select and a distinct Nine Dragon image and name. The card makes the vertical neon city premise clear before opening it. | The first landing screen is shared Wildshard branding. A stray DEV switch and version chip draw attention away from the title's main actions. | [Phone title], [Zone card] |
| U2 Loading | 5 | Start, Download and Load have separate progress, an elapsed clock and expandable detail. The phone view also reports what it is waiting on. | The loading screen uses a dark status panel and generic copy, with little of the card's city art. Some low-level file and application messages read like diagnostics. | [Loading], [Phone loading] |
| U3 Minimal HUD | 5 | Away from combat the central view is mostly open and there is no permanent health bar on the sampled route. The grapple uses a short contextual instruction when locked. | The chat entry and mic occupy fixed space, and the phone HUD has several labelled permanent controls. The touch attack button and its hold instruction use a prominent bottom-centre area. | [First look], [Phone portrait], [Phone landscape], [Hook lock] |
| U4 Phone HUD | ? | The on-screen move and look pads responded in browser emulation, and jump and hover were usable in portrait. Identifiable Lock, Dodge and Jump slots stayed above the look/attack row in both orientations. | In 402×874 emulation the main attack was about 96 px and the jump/dodge discs about 60 px. At 874×402 attack was 112 px against a target around 72 px, while both orientations include a 38 px-wide hover button and permanent text labels. Thumb placement and overlap on a real phone remain unmeasured. | [Phone portrait], [Phone landscape], [Portrait boxes], [Landscape boxes], [Phone jump], [Phone hover] |
| U5 Desktop HUD | 4 | The minimap, bag and chat stay easy to find at 1440×900. Control settings and key bindings are accessible without leaving the session. | Most of the MMO information layer is missing during play. The desktop view has no active objective track, readable progression, target status or group tools to give the HUD much work. | [Desktop], [Controls], [Desktop map] |
| U6 Minimap | 5 | The arrow, north indicator and recognisable square/stair/street footprint give quick bearings. The bag button and map open from the same corner. | Vertical routes flatten into the same small top-down silhouette. There is little nearby point detail and the Well and road deck are hard to read at a glance. | [First look], [Road deck], [Desktop] |
| U7 World and zone maps | 6 | The map shows neighbouring world cells, a location arrow, a POI/You key and multiple zoom levels. The zoomed zone inset outlines the T-shaped streets and stair footprint. | I could not tell the active floor from the map or plot a hook route from it. The world view helps with adjacency, and provides little guidance for moving between street and shaft levels. | [Map], [Desktop map], [World map], [Map zoom] |
| U8 Character and inventory | 4 | Gear and Pack have clear tabs, a character outline and easily scanned starter items. The Jian is labelled held and can be selected. | The character panel has almost no stats or progression information, and Pack remains twelve empty spaces. The grapple is labelled Nine Dragon Stack with a generic tool subtitle instead of its own name. | [Gear], [Pack], [Source audit] |
| U9 Quest HUD and journal | 0 | The HUD has room for a future objective chip. The controls screen lists a Journal binding. | There is no visible quest HUD or active objective, and J opened no journal in portrait or desktop play. The source adds no quests to populate either surface. | [Controls], [Journal attempt], [Desktop journal], [Source audit] |
| U10 Chat and shop UI | 3 | The phone chat affordance opens a compact panel with a visible empty state and Close action. The input and microphone controls have understandable labels. | Desktop leaves the text input and mic on-screen at rest, and the city has no buy/sell window. Opening chat is the only part I verified in the live room. | [Chat], [Desktop], [Storefront], [Source audit] |
| U11 Hints and dev chrome | 4 | The voice tip is dismissible, and a useful jump-to-fire instruction appears when the hook locks. The Gear description points to the same two-step action. | The first-look voice prompt and the phone graphics picker interrupt entry, and controls stay labelled on the phone HUD. Build/version or diagnostic chrome is still visible around title, loading and reconnect. | [First look], [Reconnect], [Hook lock], [Phone title], [Phone loading] |

### P — Polished and detailed

| ID and criterion | /10 | Strength | Weakness | Evidence |
| --- | ---: | --- | --- | --- |
| P1 Placeholder-free | 2 | The gate, stair and square are built from a consistent set of detailed models. Stalls and props have materials and clear roles in the scene. | The pale viewmodel-shaped geometry reads like a stand-in during idle and swings, and occasionally fills a substantial part of the screen. The road deck also exposes large undecorated panels. | [First look], [Jian clip], [Road deck], [Local retry] |
| P2 One coherent finish | 4 | The urban material palette, outlines, lanterns and neon repeat coherently across the main route. The hoverboard and grapple feedback borrow colour from that vocabulary. | Close storefront views show long diagonal streaks behind a wall and isolated flat panels. The large pale foreground shape separates the held equipment from the rest of the style. | [Storefront], [Jian clip], [Stair grapple], [Descent] |
| P3 Coverage around the player | 4 | The east and west ends of the stair overlook have architectural detail into the distance. The gate and first market block hold up on the return walk. | The 360° stair orbit exposes abrupt blank surfaces and repeated facade faces. The hard street end and thin road deck show how quickly the dressed fragment runs out. | [Desktop orbit], [Desktop], [Gate], [Street limit], [Road deck] |
| P4 Physics and collisions | 5 | Stairs support both running and hoverboard travel, and a successful grapple lands on solid treads. Jump, dodge, and the road portal all preserve a usable player position. | Approach collisions can stop movement while velocity still reports input, including near the Well rim and the stair side. A confirmed lock at the rim missed and reeled without travel. | [Play trace], [Stair grapple], [Well grapple], [Phone jump], [Portal return] |
| P5 Stability | 3 | Staging ran the traversal circuit and rejoined a saved stair position following a transient reconnect. The city was playable there. | The local browser initially went blank and the dev server subsequently stopped listening. The clean retry drew the city, accepted pointer lock, and still left the player at the same coordinates after movement input. | [Local build], [Local retry], [Local movement], [Local proof], [Reconnect], [Play trace] |
| P6 Frame rate | ? | A six-second landscape browser sample averaged about 60 rAF callbacks/s with 105 draws, around 525k triangles and about 260 MB of JS heap. The separate developer overlay showed 124 draws, 749k triangles and a 1.1 GB memory indicator at its sampled view. | The overlay's FPS line held stale data around pause and reload. The callback sample and memory readings came from shared desktop Chromium and leave actual phone frame pacing unmeasured. | [Frame sample], [Perf overlay], [Landscape boxes], [Staging build] |
| P7 End-to-end sanity | 2 | A fresh guest could enter, travel to a road deck, return and reach the upper stairs. The zone's built-product QA covers movement and resume, and staging resumed a stair pose after reload. | A fresh level-1-to-boss run and a zone-complete moment are absent with the encounter and quest content. The road-deck drop briefly hurt the player, who recovered and made it back without dying. Death and respawn remain unobserved. | [Portal return], [Phone edge], [Road drop], [Play trace], [Source audit] |

## Category scores

Unknowns are omitted from their category means. All six categories
have equal weight in the overall score, calculated before rounding.

| Category | /10 | `?` |
| --- | ---: | ---: |
| G Graphics | 6.67 | 0 |
| W Zone, content and world | 3.00 | 0 |
| M MMO | 2.73 | 1 |
| A Animation and modelling | 2.63 | 0 |
| U UI and HUD | 4.30 | 1 |
| P Polish | 3.33 | 1 |
| **Overall** | **3.78** | **3** |

## W9 first 15 minutes

I used the game clock across the hand-play segments, trimming loading,
the local retry, hidden tabs, recording waits and longer review pauses.
I counted first sightings of distinct world elements, successful
interactions with the world, and set pieces. I left HUD messages,
repeat traversals, menu use and failed inputs out of the counts. The
last trace mark is 15:00.8. [Hand-play log], [Play trace]

| Play time | Notices | Interactions | Set pieces | What changed |
| --- | ---: | ---: | ---: | --- |
| 00:00–05:00 | 10 | 3 | 2 | Square and market, portal out and back, stair climb and board descent, then the gate and long street. |
| 05:00–10:00 | 3 | 1 | 1 | Well-side rail and bridge sighting, hook search and one stair zip. Touch practice used routes already seen. |
| 10:00–15:00 | 2 | 0 | 0 | Road-side underside and banyan-side stall. The second gate run and repeated hook attempts added no encounter or objective. |
| **Total** | **15** | **4** | **3** | |
| Mean time per event | **60 s** | **225 s** | **300 s** | Rubric targets 20–40 s, 60–120 s and 300–900 s respectively. |

## Top five strengths

1. **A recognisable city in one glance.** Its lanterns, rain, umbrella
   silhouettes and reflective paving sell the Jiehua Neon style.
   [First look], [Street]
2. **Traversal with real height.** Walking 21 m up the stair, then
   boarding down, makes elevation an actual part of the route.
   [Stair landing], [Descent], [Play trace]
3. **A grapple that changes the route.** From the stair foot the Fei
   Zhua lifted the player and landed them roughly eight metres away on
   higher treads. [Stair grapple]
4. **A working vertical entry.** The ring transfers between the road
   deck and Lantern Square in both directions. [Portal return],
   [Staging build]
5. **Two scales of actual map.** Zooming out places the city on the
   shared grid. Zooming in exposes the drawn streets near the player.
   [World map], [Map zoom]

## Top ten gaps by impact on W and M

1. Build a main quest from Lantern Square to a deliberate final set
   piece and a visible completion. Give the Well a payoff tied to the
   city's premise. W3, W5, M6, M12.
2. Add distinct fights, readable enemy bands and a named elite that
   changes how a player approaches the next place. Put XP and combat
   rewards on that route. W4, W6, M2, M7.
3. Give the crowded square a few named people who move, talk and
   respond. Make the stalls and a contract board usable. W3, M1, M3,
   M4.
4. Connect encounter drops and route finds to spending and a meaningful
   loadout change. M5, M6, W8.
5. Put a signalled, timed activity in the city with a fail and retry
   path. Use it to break up the street walk and give players a reason to
   come back. W6, W9, W11, M11.
6. Make the playable Well route visible from the square, and give the
   Fei Zhua a reliable ready signal for reachable landings. W7, W8,
   W10, M8.
7. Break up the long lantern street with a second destination or a
   short side objective. Mark or dress its hard end. W2, W9, W10.
8. Explain the portal, the first hook and the first destination in
   play. The first visit currently relies on guessing at scenery and
   reading bindings. W1, W7, M8.
9. Add floors and route pins to the zone map so players can distinguish
   a balcony from the street directly below it. W8, W10, M8.
10. Meet the third-person baseline and test a drawn ranged weapon with
    right-click toggle. M9.

## Fix first

- **P1 (2).** Repair the pale first-person geometry at rest and in the
  Jian swing. Verify clear gate, stair and street views in all three
  viewports. [First look], [Jian clip], [Desktop]
- **P7 (2).** Run a natural fresh guest through the finished progression
  to completion, and verify death and restart on that route.
  [Portal return], [Source audit]
- **Local spawn.** Make the printed dev URL accept movement after the
  city loads and make the walk proof return a result. Recheck with the
  pinned SDK before isolating a cause. [Local movement], [Local proof]
- **Grapple feedback.** A ready lock at the Well should lead to a
  reachable zip, or tell the player what blocks the cast before they
  jump. [Well grapple], [Stair grapple]
- **Journal binding.** Open the journal when it is available and avoid
  advertising a dead key in the current zone. [Controls],
  [Desktop journal]

## Verdict

Nine Dragon is an enjoyable traversal and art prototype. Its strong
first impression comes from a recognisable rain-soaked city whose
stairs, portal and working Fei Zhua let you play with its height.
The shard falls below the MMO bar because the crowd is scenery and the
market, streets and landings lack quests, encounters and rewards. The
large first-person occlusion and frozen local spawn also cut into the
experience before the missing content comes into play.

[Chat]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-chat-portrait.png
[Controls]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-controls.png
[Crowd clip]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-crowd-watch.webm
[Descent]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-stair-descent.png
[Desktop]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-desktop-square.png
[Desktop journal]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-desktop-journal-attempt.png
[Desktop map]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-desktop-zone-map.png
[Desktop orbit]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/contact-desktop.jpg
[Desktop reload]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-desktop-reload-stalled.png
[Dev card]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-dev-zone-card.png
[Dev tools]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-dev-debug.png
[First look]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-first-look.png
[Frame sample]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/headless-frame-sample.json
[Gate]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-gate-clear.png
[Gear]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-gear-portrait.png
[Hand-play log]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/hand-play.md
[Hook lock]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-stair-hook-lock.png
[Jian clip]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-jian-and-dodge.webm
[Journal attempt]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-journal-attempt.png
[Landscape boxes]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/phone-landscape-clean.json
[Loading]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/staging-loading.png
[Local build]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/local-dev.log
[Local movement]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/local-retry-movement.json
[Local proof]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/local-walk-proof.log
[Local retry]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/local-retry-play.png
[Map]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-map-portrait.png
[Map zoom]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-desktop-map-zoom.png
[Market stall]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-market-stall-door.png
[Pack]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-pack-portrait.png
[Perf overlay]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-phone-perf-overlay.png
[Phone edge]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-touch-landing-edge-jump.png
[Phone hover]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-portrait-touch-hover.png
[Phone jump]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-portrait-touch-jump.png
[Phone landscape]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-landscape-touch-clear.png
[Phone loading]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-phone-loading.png
[Phone portrait]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-portrait-touch-clear.png
[Phone title]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-phone-title.png
[Play trace]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/staging-play-states.txt
[Portal]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-square-side.png
[Portal return]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-return-landing.png
[Portrait boxes]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/phone-portrait-clean.json
[Reconnect]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-portrait-touch-idle.png
[Road deck]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-road-deck.png
[Road drop]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-road-edge-hop.png
[Source audit]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/source-audit.md
[Staging build]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/staging-build.json
[Stair foot]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-stair-foot.png
[Stair grapple]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-stair-grapple.webm
[Stair landing]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-stair-landing.png
[Stair overlook]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-stair-overlook.png
[Storefront]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-storefront-interact.png
[Street]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-beyond-gate.png
[Street limit]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-street-limit.png
[Well approach]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-desktop-over-well.png
[Well grapple]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-well-grapple.webm
[World map]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/stage-desktop-world-map.png
[Zone card]: ../../../../../../tmp/zone-review/nine-dragon-wildshard-codex/staging-card-phone.png

```json
{"zone":"Nine Dragon","side":"wildshard","sha":"ef30ac6350f26b744fd8af7fad6373dab1178e38",
 "author":"codex","scores":{"G1":7,"G2":8,"G3":7,"G4":5,"G5":6,"G6":7,
 "W1":6,"W2":4,"W3":0,"W4":0,"W5":0,"W6":0,"W7":7,"W8":3,"W9":3,"W10":5,"W11":0,"W12":8,
 "M1":4,"M2":0,"M3":2,"M4":1,"M5":0,"M6":1,"M7":2,"M8":7,"M9":3,"M10":8,"M11":2,"M12":null,
 "A1":2,"A2":5,"A3":3,"A4":0,"A5":0,"A6":5,"A7":1,"A8":5,
 "U1":7,"U2":5,"U3":5,"U4":null,"U5":4,"U6":5,"U7":6,"U8":4,"U9":0,"U10":3,"U11":4,
 "P1":2,"P2":4,"P3":4,"P4":5,"P5":3,"P6":null,"P7":2}}
```
