# Mossgate's three trailers

> Written by: Claude (agent). 2026-12-08.

Jake, A45: "Can you make 3 trailers for mossgate": the main trailer
"remade from first principles, to show what a cool game it is", a world
& content trailer, and an action trailer on combat and quests. He chose
45/30/30 s, the game's own audio, and full quality at +56 MB.

- First principles: the zone's one idea is that light wakes a sleeping
  land, and the old cut never showed the land asleep. A new save is
  sepia under the mist; a lit brazier spreads colour 78 m over 5 s, and
  Morning Breaks spreads it 780 m over 9 s. The main trailer is built on
  that: asleep, the first flame, the land awake, the fights, then
  Morning Breaks over a land still asleep. The old `morning` shot staged
  it on an awake save, so the payoff was invisible.
- Shot from a scratch build of origin/main (`7d9ed0c7`, rebuilt when
  t1mt's save fix landed), never the clone, which another lane had
  dirty. 40 shots, reviewed as half-second contact sheets, then
  re-staged: the boar galloped into the ford's cliff; the glowworm lens
  ducked under a cap; the way down never fired until the hero stood on
  the lid; the scene's own Morning Breaks lens swings through the
  tower's rope and wall, so the shot stills `cineShot`/`cineMove` and
  holds its own; `A.at('beacon_ridge')` is the tower's foot, the fire's
  `pos` its bowl. Fights at boom zoom 0.72 (the old 1.4 left them tiny).
- New in the kit: `trailer/titles.mjs` draws an edit's title lines as
  PNGs in the game's title type; `cut.mjs` lays each over its own
  frames. The first try, looped PNG inputs time-shifted in one encode,
  deadlocked ffmpeg at 0% CPU for 30 min. The card is now the game's
  logo. In the master kit too; FM17 takes it to the other eight rooms.
- Under hc, `node`, `agent-browser` and `ffmpeg` are not on PATH (FM16's
  lesson again); my preview script exports the full PATH.
- Size: I said ~+35 MB when Jake picked lengths; the real number at the
  kit's 3.5 Mbps was +56 MB net (98 MB for six files). Asked again; he
  chose full quality. The media folder is ~180 MB against a 120 MB cap.
- Room commits `13d2ff61` (tools) and `badf747c` (media), pushed.
