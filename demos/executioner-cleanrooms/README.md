# Five independent Foundry Executioners

These are five separately constructed meshes, with separate authored rest
joint positions. None imports the earlier Executioner mesh, rig or clips.
They intentionally use one material direction and the same camera, enemy
state machine and action timing so shape and build method can be compared.
`rig.py` generates comparison actions against each actor's joint map.

| ID | Editable source | What is meant to read differently |
| --- | --- | --- |
| panel | Blender Python, constructed curved panels | Asymmetric enclosed foreman: layered knee plates and broad segmented armor |
| sculpt | Blender Python, implicit forms with remeshing | Smoother anatomical volume, split worn coat, recessed armor seams |
| pattern | Blender Python, sewn and lofted patterns | Tall silhouette with layered cut cloth and a flat leather baldric |
| visual-hull | Blender Python, orthographic contours with a marching-tetrahedra surface | Sculptural asymmetry, low hood, hip-heavy drape |
| runtime | Three.js indexed ruled/lathed surfaces, Blender export bridge | Narrower build with long folded skirt and layered symmetrical shoulder shells |

From the repository root with Blender and Node available (tested with
the existing Forge Yard dependencies and Chromium):

```sh
npm --prefix demos/forge-yard ci
bash demos/executioner-cleanrooms/build-all.sh
node demos/executioner-cleanrooms/verify-attempts.mjs
bash scripts/blender/forge-walker/build-work-armor.sh
npm --prefix demos/forge-yard run build
python -m http.server 5355
```

Open `/demos/forge-yard/?study=executioner&attempt=panel` and replace
`panel` with another ID to fight it. WASD or the left touch pad moves,
Space/Cut attacks and Shift/Dodge evades. The default study endpoint without
`attempt` still loads the earlier Executioner. `&hero=base` loads the previous
Walker. Exported models and Blender output are generated, not versioned.

The smoke test in `demos/forge-yard/cleanroom-smoke.mjs` needs a Chromium
executable accessible to Playwright. It loads each build in the same yard,
checks natural pursuit and damage, lands a player strike, dodges the
special, defeats the actor, and restarts the encounter. Its screenshots
are browser renders, not concept imagery. The runtime test does not mean
a production build is deployed or that physical iPhone performance passed.
