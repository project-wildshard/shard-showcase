# Graphics remaster manual moves here (2026-12-02)

- Jake: the graphics work belongs with the clean-room saga, not in
  meta. Moved meta `docs/graphics/` (the remaster manual, the audit of
  the nine rooms, 22 posts and seven games, and the research notes) to
  `docs/graphics/` at meta `7dc63601`. Rewrapped to 72; a
  whitespace-blind compare shows no word changed.
- New skill `remaster-room`: the way into the manual. It says a
  remaster runs only when Jake names the room and says so; today he
  wanted the manual only, and no room has been touched.
- Three small edits for the new home: the D40 cite is now a local link,
  `look-loop` is no longer "the meta" skill, and the State lines say
  where the docs came from.
- Room copies. Jake: give Brasscap and the showcase clean room
  (Cratefall) the skill and the manual. A room session can't see this
  repo, so `docs/graphics/room/room-copy.mjs` writes three files into a
  room: its starting point (`rooms/<room>.md`, under 400 words), a
  stand-alone manual (links to the audit and notes become plain text,
  the State line says where they are) and a room edition of the skill.
  One source here; rooms never edit their copy.
- The room copy was not enough. The builders run on the Mac mini,
  whose shard-showcase checkout was 30 commits old, so the notes the
  manual names were "not on this disk". `room-copy.mjs` now copies the
  audit and every note into the room (`docs/`, `docs/reference/`) with
  their links intact. The manual also gave the phone queue's old path;
  it is `src/scripts/memory/iphone/phone-queue.mjs` in engine, and the
  manual now says what to do on a machine that has no phone queue.
