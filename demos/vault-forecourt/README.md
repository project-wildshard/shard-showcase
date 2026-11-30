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
