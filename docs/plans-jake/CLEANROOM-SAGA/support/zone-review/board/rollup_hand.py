TAKES = {
    'pine-hollow': '''**The clean room wins overall, 6.42 to 4.59, now by the widest margin
of the four pairs.** After its V2 build (round 2) the clean room leads
on 47 criteria, with banded levels, a camera that goes to the sights,
and happenings with heralds and fail branches. The engine zone keeps
one row: its NPC models (A6), Brandt and Hale, beat the clean room's
look-alike humans. The clean room's weak spots are still animation
(5.9) and polish (5.5).''',
    'driftwood': '''**The clean room wins overall, 5.80 to 5.24, and the engine
zone wins the most criteria of any pair (13).** The engine zone's three
hand-made puzzles, sea-glass trail and Sea Chart make its non-combat
content and exploring better than the clean room's, its quest and shop
systems work end to end, and it has a real loader where the clean room
has none (U2, 4 against 0). The clean room wins on combat, bosses,
animation and polish. Its brief should borrow the engine zone's puzzle
shape, its chat and shop UI, and its zone-complete card.''',
    'nalati': '''**The clean room wins clearly, 6.16 to 4.88, leading on 36
criteria to the engine zone's 4.** The engine zone's wins are its camp
NPCs in costume, a detailed loader where the clean room has none, a
quieter HUD and a map with neighbours and fog. The clean room's world
(7.08, the best W of any room after Cratefall) and its MMO systems are
far ahead. Its brief should take the engine zone's loader and HUD rules
and its NPC costume bar.''',
    'nine-dragon': '''**The clean room wins on almost everything, 6.14 to 3.00.**
The engine zone's review played very little of it: it does not play
under `wildshard dev` and on staging its content was thin, so its W, M
and A scores sit near 2. Its two wins are real, though: neon on wet
paving is the best light of any Nine Dragon (G3, 7), and its desktop
HUD is quieter (U3). The clean room's brief should borrow that light.''',
}

CAT_NOTES = {
    'G': '''Graphics is the strongest category: every clean room is at 6.0 or
more, and Mossgate R2 and Cratefall R3 (both 7.2) and Brasscap R2 (7.0)
clear 7. Mossgate and Cratefall share the best look (G1, 8).
Composition from the road (G4) is still the weak row: no zone reaches
7 (best 6), because the rebuilt rooms put the camera inside the
scenery and show seams up close.''',
    'W': '''Content is plentiful: Cratefall R3 and Brasscap R2 (7.4), Mossgate R2
(7.3), Nalati (7.1) and Pine Hollow R2 (7.0) clear 7. Density (W9)
reaches 8 in Mossgate; built well (W10: paths, edges, snags) still
tops out under 7, and both new round-2 reviews name a traversal trap.''',
    'M': '''Mossgate R2 (7.3) and Cratefall R3 (7.2) clear 7; Pine Hollow R2
(6.9) and Brasscap R2 (6.8) are close. Feeling alive (M1) now reaches 7
in Cratefall, Mossgate and Pine Hollow. Fair fights (M7) reach 7 only
in Cratefall R3: both new round-2 reviews put packs past the
two-attacker rule at the top of their gaps.''',
    'A': '''No zone reaches 7; Mossgate R2 is closest at 6.9, then Cratefall R3 at
6.8. Enemy models (A4) reach 8 in Cratefall and Mossgate, and Mossgate
alone reaches 8 on mounts and creatures (A8). NPC animation (A7) is
still the weakest row in the rubric (best 6). Pine Hollow's clean room
rose from 4.2 to 5.9 but its look-alike humans stay the low point.''',
    'U': '''Mossgate R2 and Cratefall R3 clear 7 (7.1); Brasscap R2 follows at
6.7, Pine Hollow R2 at 6.4, and the rest sit under 6. Mossgate alone
reaches 8 on the minimap and the maps (U6, U7). Loading screens (U2)
reach 8 only in Cratefall and Mossgate, and a HUD that is never quiet
(U3: best 6) still pulls every room down.''',
    'P': '''No zone reaches 7; Mossgate R2 leads at 6.7, then Cratefall R3 at 6.5.
Mossgate is the first room at 7 or more on no placeholder (P1, 8) and
no slop (P2, 7). Physics and camera collision (P4, best 6) are the
common fault, and frame rate (P6) waits on a real phone.''',
}

OUTSIDE = {
    'G4': '''Wind Waker's framing, which Jake names for a zone (*"squeeze
all of Wind Waker into a 500 meter square"*, VN): from every road and
edge a framed view with a landmark in it, and *"not … a low texture,
blurry cliff"* (OB13). Concretely: the play camera never sits inside a
wall, porch or tent; a fight keeps the foe and the hero in frame; and
the far country reads as shapes with light and shade, not stacked
boxes. No screenshot cheats: it holds in a 360° orbit (JK).''',
    'P2': '''Jake's slop rule (WC D39, D40): *"things that don't sit right,
no composition, style drift"*, and no *"placeholder shit"*: no size
stencils, grid floors, plain blocks or a course still labelled "TEST"
(KS 19ab). One style from the wide shot to the close-up: a first-person
weapon, a talk-camera face and a rock face up close are made to the
same bar as the hero shot.''',
    'W9': '''GW2's density, from Jake's own fun-zone plan (GW2 §4.4): a
notice every 20–40 s, an interaction every 1–2 min and a set piece every
5–15 min, timed on a fresh save. A notice is a new place, NPC, event,
sighting or reveal; loot lines, chat and repeated toasts are noise
(rubric anchor, W9).''',
    'W10': '''Roads that lead and edges that hold. Wind Waker's rule of a
landmark always in view, and Jake's own: no enemies near spawn and no
boss by accident (WC D67, WC06), and *"not … a low texture, blurry
cliff"* from the road (OB13). Concretely: a railed or blocked lethal
edge wherever a path runs beside it, no snag on a waymarked route, and
the level band rising with distance from the hub, never a 7–9 pack
beside a 1–3 quest.''',
    'M7': '''GW2's fair fight (GW2 §7.2, RPG): at most two attackers on the
hero at once, every hit telegraphed before it lands, and a warning for an
attacker off screen. The reference feel is a Monster Hunter or Zelda
telegraph: you lose because you misread it, not because a fourth robot
joined.''',
    'A7': '''A WoW or GW2 hub: NPCs on routines (open the shop, walk to the
well, sit at night), an idle and a talk loop each, and a few ambient
townsfolk who aren't quest givers. *"Feels alive like an MMO"* starts
here.''',
    'U3': '''Jake's own HUD rulings (UIP 2026-11-03, HUDG 2026-11-19):
nothing permanent and busy, one chip under the minimap that an activity
takes over, one toast slot for 2.5 s, HP only in combat, chat as an icon
with a badge, and right-thumb buttons that never move. Genshin's and
Where Winds Meet's phone HUDs are his references for how little shows at
rest.''',
    'U4': '''Unscored until Jake plays on a real phone (the rubric holds
touch feel `?` for every lane). The bar is Genshin on an iPhone 17 Pro:
thumbs reach every action without moving, nothing overlaps in portrait
or landscape.''',
    'P4': '''The PS5-feel plan's order (PS5, 2026-11-11): a camera spring
arm that never ends up inside rock, then props and bodies that react.
The reference is Breath of the Wild: things you hit move, nothing you
walk on snags, and the camera pulls in rather than clipping through.''',
    'P6': '''Unscored everywhere: lanes shared one machine, so frame rate
waits for Jake's phone. The bar is the PS5-feel plan's *"60 fps running
full feature, full graphics quality in the browser"*.''',
}

ENGINE = {
    'G3': 'tone mapping, ambient occlusion and soft shadows as one shared lighting stack (the PS5-feel plan\'s first gap).',
    'G6': 'a shared hit, spark and weather effect library, so every zone gets readable impacts.',
    'W11': 'a happenings framework: a clock, a fail branch, a beacon seen across the zone, and a payout.',
    'M1': 'presence: async ghosts, leaderboards and notes first, then chat and other players (GW2 §7).',
    'M4': 'quests, chat and shops as engine systems with one data shape, not rebuilt per zone.',
    'M7': 'an attack-slot cap (at most two attackers) and off-screen warnings in the combat core.',
    'M8': 'a movement kit (sprint, jump, roll, climb, mounts) with one tuned feel.',
    'M9': 'the D35 camera rig: over the shoulder, first person on aim, and a spring arm with collision.',
    'M10': 'an audio director: music by place and fight state, with one mix.',
    'M11': 'world clocks: day and night, weather, resets and return reasons.',
    'A2': 'locomotion with starts, stops and turns, shared by every hero.',
    'U1': 'a title screen frame each zone dresses with its own art.',
    'U2': 'the detailed loading screen (OB8: *"the detailed loading screen is the only loading screen we want"*).',
    'U3': 'one HUD spec for every zone (FL M3), with Jake\'s rules built in.',
    'U4': 'portrait and landscape phone layouts from that same HUD spec.',
    'U5': 'the desktop MMO HUD from that same spec.',
    'U6': 'the minimap.',
    'U7': 'the zone and world map.',
    'U8': 'character and inventory screens.',
    'U9': 'the quest tracker and log.',
    'U10': 'chat and shop UI.',
    'U11': 'hints once, and no dev chrome in a player build.',
    'P4': 'physics and the camera\'s collision with the world.',
    'P5': 'crash, soft-lock and save handling.',
    'P6': 'a frame-rate governor tuned on real phones.',
}
