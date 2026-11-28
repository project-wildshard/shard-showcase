# Foundry Executioner: oxide firecoat

The previous dark armor and back cloth merged at normal play distance. The alternative uses a muted oxide shoulder panel and stronger, broad fabric folds. The asymmetrical hem and flared shape are in the source mesh, not made with an image. The first shape introduced a left rear contact in defeat; the selected shape uses a shorter, offset rear panel.

```sh
A=art/actors/foundry-executioner
blender -b "$A/executioner-forge-boots-study.blend" --python-exit-code 1 \
  --python "$A/forge_coat.py" -- /tmp/oxidecoat.blend
blender -b "$A/executioner-oxide-coat-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/oxidecoat-study.glb
blender -b "$A/executioner-oxide-coat-study.blend" --python-exit-code 1 \
  --python "$A/verify_forge_coat.py"
```

The editable source has the same rig and seven clips; the ignored mesh export is 1,488,012 bytes. The comparison script renders full body matched at rest and the same strike frame. Ten named garment pairs were sampled at 285 authored integer poses, not all contact pairs or swept blends. The new coat clears the rear overlaps in strike and stalk on those samples. Eight front-right defeat contacts remain from the original. The ground in that comparison is a neutral lit stage; the matched test distance also uses the actual local Forge Yard dressing.

Local opt-in: `?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play&face=cowl&turn=step&special=bellows&boots=forge&coat=oxide&light=furnace`. The coat does not alter move speeds, timings or damage. Run the Bellows smoke with that URL and the matched outfit viewer with `node demos/executioner-look/coat-smoke.mjs` against a local repository HTTP server. Default game and production game untouched.
