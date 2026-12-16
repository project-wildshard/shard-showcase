"""Compact the collar's localized normal morph without touching other GLB data."""
from pathlib import Path
import json
import struct
import numpy as np


def compact_tuck_normals(model, epsilon=.0001):
    path = Path(model)
    raw = path.read_bytes()
    magic, version, length, count, kind = struct.unpack_from('<4s4I', raw)
    if (magic, version, length, kind) != (b'glTF', 2, len(raw), 0x4e4f534a):
        raise ValueError('Expected an uncompressed glTF binary')
    doc = json.loads(raw[20:20 + count])
    n, kind = struct.unpack_from('<2I', raw, 20 + count)
    if kind != 0x004e4942:
        raise ValueError('Expected a glTF BIN chunk')
    data = raw[28 + count:28 + count + n]
    cape, = (m for m in doc['meshes'] if 'ForearmTuck' in m.get('extras', {}).get('targetNames', []))
    primitive, = cape['primitives']
    i = cape['extras']['targetNames'].index('ForearmTuck')
    index = primitive['targets'][i]['NORMAL']
    accessors = doc['accessors']
    normal = accessors[index]
    if 'sparse' in normal:
        return
    views = doc['bufferViews']
    view_index = normal['bufferView']
    view = views[view_index]
    a = view.get('byteOffset', 0)
    b = a + view['byteLength']
    if (normal['componentType'], normal['type'], normal.get('byteOffset', 0),
        view.get('byteStride', 12), view['buffer']) != (5126, 'VEC3', 0, 12, 0):
        raise ValueError('Expected dedicated contiguous float VEC3 normals')
    if sum(acc.get('bufferView') == view_index for acc in accessors) != 1:
        raise ValueError('The collar normal buffer must be private to the morph')
    for j, other in enumerate(views):
        if j == view_index:
            continue
        start = other.get('byteOffset', 0)
        if start < b and start + other['byteLength'] > a:
            raise ValueError('Unexpected overlapping GLB buffer ranges')
    samples = np.frombuffer(data[a:b], dtype='<f4').reshape(normal['count'], 3)
    kept = np.flatnonzero(np.max(np.abs(samples), axis=1) > epsilon)
    dtype, component = ('<u2', 5123) if normal['count'] <= 65536 else ('<u4', 5125)
    picked = kept.astype(dtype).tobytes()
    vectors = samples[kept].tobytes()
    if not len(kept) or len(picked) + len(vectors) >= b - a:
        return
    savings = (b - a) - len(vectors)
    for j, other in enumerate(views):
        if j != view_index and other.get('byteOffset', 0) >= b:
            other['byteOffset'] -= savings
    view['byteLength'] = len(vectors)
    view.pop('target', None)
    view.pop('byteStride', None)
    body = data[:a] + vectors + data[b:]
    body += b'\x00' * (-len(body) % 4)
    idx = len(views)
    views.append({'buffer': 0, 'byteOffset': len(body), 'byteLength': len(picked)})
    body += picked
    doc['buffers'][0]['byteLength'] = len(body)
    body += b'\x00' * (-len(body) % 4)
    del normal['bufferView']
    normal.pop('byteOffset', None)
    normal['sparse'] = dict(count=int(len(kept)),
                            indices=dict(bufferView=idx, componentType=component),
                            values=dict(bufferView=view_index))
    meta = json.dumps(doc, separators=(',', ':')).encode('utf-8')
    meta += b' ' * (-len(meta) % 4)
    path.write_bytes(struct.pack('<4s4I', b'glTF', 2, 28 + len(meta) + len(body),
                                 len(meta), 0x4e4f534a)
                     + meta + struct.pack('<2I', len(body), 0x004e4942) + body)
