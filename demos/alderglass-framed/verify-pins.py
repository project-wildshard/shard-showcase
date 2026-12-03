from pathlib import Path
import hashlib
import json

root = Path(__file__).resolve().parent
for name, digest in json.loads((root / 'pins.json').read_text()).items():
    assert hashlib.sha256((root / name).read_bytes()).hexdigest() == digest, name
print('Both archived fixtures match their SHA-256 pins.')
