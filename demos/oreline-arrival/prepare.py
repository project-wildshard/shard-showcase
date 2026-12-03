"""Build disposable Oreline Arrival context from the exact released Oreline Portal."""
from pathlib import Path
from hashlib import sha256
from subprocess import run
from sys import executable
d=Path(__file__).resolve().parent
prior=d.parent/'oreline-portal'
for f,h in {
 'prepare.py':'ee26625ec3449600c0fc65daa7951103d2a276659355e41f1d9bb10555121b7f',
 'pins.json':'62c0ac9caede7a1ee99bbf06392677ea710a69dfcc2544aa4de471d96484dd76',
 'kit.mjs':'9d4046d27bc1c1d865607a0dcba40a6d04542e195f9d448a037ad34dd7a7bf34',
 'study.mjs':'4804c1fa332f2d40c0cce77998f6e4af952c4416af18be6942fbc6ab109714ce',
}.items():
 assert sha256((prior/f).read_bytes()).hexdigest()==h,f
run([executable,str(prior/'prepare.py')],check=True)
study=(prior/'study.mjs').read_text()
study=study[:study.index(" window.exportModels=")]+'\n finish({T,scene,camera,renderer,sky,zone,mb,fixtures,shapes});\n}\n'
study=study.replace("from './kit.mjs';","from '../oreline-portal/kit.mjs';\nimport {finish} from './arrival.mjs';")
(d/'context.generated.mjs').write_text((prior/'context.generated.mjs').read_text().replace("from './study.mjs'","from './base.generated.mjs'"))
(d/'base.generated.mjs').write_text(study)
print('Exact Oreline Portal and Copperline Yard pins verified.')
