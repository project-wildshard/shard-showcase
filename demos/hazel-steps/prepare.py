"""Validate archived Millstone fixtures; create a local-only hook at its render boundary."""
import hashlib
from pathlib import Path

root=Path(__file__).resolve().parents[2]
fixture={"demos/millstone-run/scene.mjs":"4d5d054361b810d50555659974d389735808877b","demos/millstone-run/kit.mjs":"1f060bd83752cba10a79ea80999dac50f47abb68","demos/park-gate-verge/kit.mjs":"4270452880b38126804cdcfbbd80033c799b88f9","project/layouts/w4b-skittle-bench.json":"ae9d57c322d3bb583c3e019cceff60a100c05254","project/layouts/w4b-player-lever-proof.json":"9f11a1215e8c3ebe2aa613d0e8e732c02e69d3d0"}
for name,expected in fixture.items():
 raw=(root/name).read_bytes()
 actual=hashlib.sha1(f'blob {len(raw)}\0'.encode()+raw).hexdigest()
 if actual!=expected: raise ValueError((name,expected,actual))
donors={
 'w4b-ball-gate-bar':'904f00c4786f491114112a165e516eb2ff3ae5aabe76a886bcb8bfd72165c960',
 'w4b-ball-gate-yoke':'bfc8d29690d27da4bafe01feee379aaabb875aec6db0f01781ba3f4dcb79624c',
 'w4b-release-stand':'c81fe635452ec55a31bdbd6db1980a26a252f0c3dbc945aefa89cd1b462eb54d',
 'w4b-skittle-scoreboard':'1963bbb38549ace71df0408271b0b0457299cc99313f75f394f56cc05e32ac74',
 'wsc-plan-004-rolling-ball':'c04881c87359049db80b6f17772628543628688dd6fee3c58e1bf6f7f3ebe171',
 'wsc-plan-005-skittle-pin':'6863ee9338d4859d2a7ef68dd556e16cdeb2949c6cb33a9ca90c808531fe1d43',
 'wsc-prop-012-deciduous-tree-far':'33f381e232b215c9fa21e81ceb020212f092b8ca669b2fe76d9f1627a910ada9',
 'wsc-prop-046-conifer-tree-far':'43362bfe9c1673367c0065eef2eb88759564a69df379feb2f27dc140e9a699a6'
}
for name,expected in donors.items():
 raw=(root/'public/assets/wildshard-art'/f'{name}.glb').read_bytes()
 if hashlib.sha256(raw).hexdigest()!=expected:raise ValueError(name)
source=(root/'demos/millstone-run/scene.mjs').read_text()
cut='const mode=new URLSearchParams(location.search)'
assert source.count(cut)==1
source=source[:source.index(cut)].replace("from './kit.mjs';","from '../millstone-run/kit.mjs';",1)
source += "\nconst {addTerrace}=await import('./study.mjs');\nawait addTerrace({scene,camera,r,sky,track,spectator,bodies,bench,lever,props});\n"
Path(__file__).with_name('baseline.mjs').write_text(source)
