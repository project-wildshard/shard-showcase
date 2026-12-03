from pathlib import Path
import json,hashlib
here=Path(__file__).resolve().parent
base=here.parent.parent/'public/assets/wildshard-art'
proof=json.loads((here/'wall-fit.json').read_bytes())
assert len(proof['frames'])==12
pins={f'{stem}.glb':h for stem,h in proof['sha256_by_asset_stem'].items()}
for f,h in pins.items():
 assert hashlib.sha256((base/f).read_bytes()).hexdigest()==h,f
pins['../../demos/keepers-lamp/wall-fit.json']=hashlib.sha256((here/'wall-fit.json').read_bytes()).hexdigest()
(here/'pins.json').write_text(json.dumps(pins,indent=2)+'\n')
