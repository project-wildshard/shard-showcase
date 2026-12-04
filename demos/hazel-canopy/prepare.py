"""Pin and bridge the archived Hazel Steps study without changing the original."""
import hashlib
from pathlib import Path
import subprocess,sys
p=Path(__file__).resolve().parent
for row in (p/'pins.sha256').read_text().splitlines():
    sha,name=row.split()
    assert hashlib.sha256((p/name).read_bytes()).hexdigest()==sha,name
subprocess.run([sys.executable,str(p/'../hazel-steps/prepare.py')],check=True)
base=(p/'../hazel-steps/baseline.mjs').read_text()
study=(p/'../hazel-steps/study.mjs').read_text()
a="await import('./study.mjs');"
assert base.count(a)==1
(p/'baseline.generated.mjs').write_text(base.replace(a,"await import('./terrace.generated.mjs');"))
a="from './kit.mjs';"
assert study.count(a)==1
study=study.replace(a,"from '../hazel-steps/kit.mjs';\nimport {installCanopy} from './canopy.mjs';")
a=" document.documentElement.dataset.ready='true';"
assert study.count(a)==1
study=study.replace(a," installCanopy({scene,camera,r,sky,spectator,track,bodies,t,seats});\n"+a)
(p/'terrace.generated.mjs').write_text(study)
