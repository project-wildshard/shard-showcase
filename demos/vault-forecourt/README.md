# Vault Forecourt · East E04 / E08

The polished E08 mockup shows a cyan ring at the head of a short stair, rust-coloured masonry and chimney stacks. This local exterior study puts those beats together around the existing Training Vault arch at the archived XZ datum `[224, -122]` from `project/layouts/e4-cover-bay-proof.json`. Coordinates here are local to that marker; portal-facing yaw, ground height, fixture placements and roofline are editorial, not native scene data. The earlier Pressure Gallery is the separately staged underground arrival room.

- **WSC-MODULE-047** is a nominal 3.28 m wide stair, seven 155 mm rises, sandstone cheeks and metal nosings. The standalone mesh uses the upper sill's plan origin and extends toward +Z.
- **WSC-PROP-095** is a cast flue head with patina ribs, bolted flange, copper crown and installed grille. The pivot is at the base.
- Arch, banners, sign, furnace, cover barrier and far planting/trees reuse tracked site donors. Brick cladding, raised pipes and yard paving are procedural. The cyan motion is a decorative surface shader, frozen by reduced-motion preference or the `still` query flag.

Serve repo root with Three 0.187.0 at the `__brasswick_deps__/three` symlink and Playwright 1.65.0 available to the scripts. Set `CHROMIUM_BINARY` for a standalone browser if appropriate.

```sh
node demos/vault-forecourt/bake.mjs http://127.0.0.1:5357/demos/vault-forecourt/
node demos/vault-forecourt/capture.mjs http://127.0.0.1:5357/demos/vault-forecourt/ /tmp/vault-forecourt
```

The capture checks sampled each tread, a local floor ribbon and the donor arch opening; the decorative field is deliberately excluded from geometry probes. No player controller, keycard, collision, enemy, native placement, transfer or release accompanies the catalogue.

## Slag Causeway route study

Open `demos/vault-forecourt/?route` and scrub **Cover bay to Vault steps** to inspect the connecting path at eye height. `?route&view=overview&still` shows both ends. This preserves the exact E04 cover bay origin and yaw and the Training Vault surface XZ datum from the tracked layout. The arch-facing direction is an editorial choice derived from those two measured points. The original bay shell and furnace are resituated together with their recorded offset; the cladding, roof edge, low rail, gantries and lane materials are new.

**WSC-MODULE-048** is a standalone 4.09 m cast slot-drain curb with alternating angled grates. Its geometry is rebuilt by `causeway.mjs`; its base is at Y=0, centered in X and Z. Install off the walking strip as in the route study.

```sh
node demos/vault-forecourt/bake-causeway.mjs http://127.0.0.1:5357/demos/vault-forecourt/
node demos/vault-forecourt/capture-causeway.mjs http://127.0.0.1:5357/demos/vault-forecourt/ /tmp/slag-causeway
```

The camera goes from the bay mouth to the foot of the steps, not between the centers of the two landmarks. Sampled geometry, fixed eye height and the scrubber are not a player controller, native collision validation or evidence of a live encounter.

### Vault Signal Crown (E04 → E08 art study)

`?route&skyline&view=signal-route`, `signal-step`, or `signal-detail` overlays an editable terracotta/forged-iron mast and two signal heads on the existing forecourt roof. The underlying gate, seven treads and route are unmodified. Amber and teal are a two-part silhouette cue for the blue Vault portal, not gameplay signals. Build sources are `skyline.mjs`; local asset coordinates use the assembly foot as origin. The light heads export as one module sharing the mast origin. Browser cameras and clearance tests are local, not a physical-device or full-zone playtest.
