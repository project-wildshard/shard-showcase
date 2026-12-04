"""Regenerate the exact v495 fixture and a standalone browser comparison."""
import hashlib
from pathlib import Path
import subprocess,sys
here=Path(__file__).resolve().parent
for line in (here/'pins.sha256').read_text().splitlines():
    digest, name=line.split()
    if hashlib.sha256((here/name).read_bytes()).hexdigest()!=digest:
        raise ValueError('Unexpected archived source: '+name)
subprocess.run([sys.executable,str(here/'../cairnlight-belvedere/prepare.py')],check=True)
src=(here/'../cairnlight-belvedere/study.mjs').read_text()
where="import {arcade,surveyTable,tread,terrace,footings} from './kit.mjs';"
assert src.count(where)==1
src=src.replace(where,where.replace('./kit.mjs','../cairnlight-belvedere/kit.mjs')+"\nimport {installValleyWalk} from './valley.mjs';")
where="document.documentElement.dataset.ready='true';"
assert src.count(where)==1
src=src.replace(where,"installValleyWalk(host, {base, art, q, phone});\n"+where)
(here/'study.generated.mjs').write_text(src)
