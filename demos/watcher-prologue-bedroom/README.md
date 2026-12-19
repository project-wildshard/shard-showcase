# Watcher prologue: the bedroom

Playable Three.js art checkpoint for the ordinary-world opening of Watcher MMO.
This is a real scene with an original environment, not a rendered background
standing in for level geometry. Not yet at the visual target.

## Run and inspect

From this folder, run `npm install` and `npm run serve`, then open
`http://localhost:16447`. Install Chromium with `npx playwright install chromium`
before running `npm run verify` from another shell. On a cloud machine, explicitly
set `CHROMIUM_BINARY` if using an existing headless Chromium build. Verification
captures five angles and checks movement, wall/furniture collision, and book interaction.

- Doorway, Window, Book and Night select authored eye-level views.
- WASD/arrows move; drag to look while in Walk mode. Use E or select the book from
  its close-up. Book text is a prototype, not final narrative.
- Night preserves level geometry. Day and Night are lighting passes, not a
  campaign state machine; scene progression and saving are not implemented.

## Art source

All geometry and textures are generated from small editable source files.
The axis is +Y up, negative Z toward the back window, scene units in meters.
`room.mjs` owns the 4.2 × 4.38 m room and the book placement; `viewer.mjs`
owns cameras, lights and prototype player. `book.mjs` exports the recurring
quest item as asset ID `watcher.prologue.threshold-book`. Reuse the same model
at the bookstore, in the bedroom, and after the crossing if story design calls
for it. `bed.mjs`, `study.mjs`, `dressing.mjs`, `curtains.mjs`,
`atmosphere.mjs`, and `exterior.mjs` are independent art modules. Keep review
captures and generated concept images outside Git. No references copied as assets.
See [art direction and references](ART-DIRECTION.md).

## Third-person morning opening

Add `?play` to the front page URL for the original short opening. This mode uses
the original Watcher protagonist and live in-engine HUD. The 4.65-second
wake-up lets the student lie, sit with feet planted, then stand. Use WASD
or the onscreen directions to move, drag to orbit, and E or the active prompt
to inspect. There is no required chain of room chores. The morning book is
hidden until a later story beat, which is not implemented in this slice.

The bedroom door takes the player directly to the outside doorstep without
a house interior. Ride the bicycle or ignore it and walk. Both paths work
through arrival at the school gate. Neither a playable school day nor the
bookstore has been implemented. The rig is articulated modeled geometry,
not a billboard, but is still a first art pass. No reference-game characters,
generated images, or franchise models are used by the playable scene.

`node bundle.mjs review/Watcher-opening.html --play` creates a standalone
browser HTML demo with the full 3D renderer included. Open it in a WebGL 2
browser rather than a static document preview. To capture the proof using the
same controller and HUD, run `node verify-opening.mjs http://localhost:16447/ review/opening-proof`.
The verification covers wake, walking, optional bag/notebook, door transition,
mount and school arrival, plus a fresh run to school on foot.

### Morning art pass
The wake/sit camera uses a sculpted, padded duvet with a depressed contact band,
a varied hanging hem, and a visibly separate cream lining. The silhouette,
mattress, and room collision footprint stay compatible with the opening rig.
The original window is unchanged: nearby foliage now uses smaller leaf detail,
with wooded ridges behind the rooftops. The early-morning sun crosses the bed
and wall, and the real-time voile shader scatters light through the modeled
folds. Night mode disables the forward scatter. No concept image is used as a
room or window texture.

## Four Rooms: environment-only art comparison

Open `room-studies.html` from the dev server, or run:

```sh
node bundle.mjs review/Watcher-Four-Rooms.html --studies
```

The bundled file opens on its own in a WebGL browser. Choose **01 Urban**, **02 Crafted**, **03 Lavender**, or **04 Cel**, then choose Doorway, Desk, Window or Reverse. Drag to turn; use WASD to move. The four studies share room dimensions and prop placement for comparison, with distinct chair/bed construction, textiles, color and lighting, and separately modeled Japanese neighborhoods. Houses, vegetation, roofs, utility wires, terraces and cloud volumes are real geometry, not backdrop images. There are no characters in the comparison, and it does not replace `index.html?play`.

The art review test captures all 20 room/angle combinations:

```sh
node verify-room-studies.mjs "http://localhost:16447/room-studies.html" review/four-rooms
```

## Playable neighborhood commute

**Play opening** launches the expanded commute. Direct URL: `index.html?commute`.
It starts in Room 02 (Crafted Oak), then cuts directly from the bedroom door
to the same doorstep for both choices. Take the bicycle or walk out without
mounting. Turn left at the Asahi corner shop, right at the pocket park, and
follow the school lane to Aoba High School. This is one continuous, roughly
67-metre street route, with no cut between the doorstep and the school gate.
The gate interaction ends this slice. The school interior and bookstore are
not part of it. The four character-free studies and the older `?play` test route
are still available separately.

```sh
node bundle.mjs review/Watcher-Walk-or-Cycle-to-School.html --commute
node verify-commute.mjs http://localhost:16447/index.html review/commute-proof
```

Use WASD / arrow keys, or touch arrows on a phone; drag to look. Press E or
tap the prompt to leave, mount or dismount, and arrive at the gate. The
single-file HTML needs a browser with WebGL 2. The test loads the real viewer,
follows both turns with the normal movement controller, and checks independent
on-foot and bicycle arrivals using the visible gate interaction.
