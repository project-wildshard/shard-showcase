"""Small test for the exact sparse GLB layout written by the featured builder."""
import json
from pathlib import Path
import struct
from tempfile import TemporaryDirectory
import unittest

from pack_tuck_normals import compact_tuck_normals


def json_padding(doc):
    data = json.dumps(doc, separators=(',', ':')).encode('utf-8')
    return data + b' ' * (-len(data) % 4)


def make_model(path):
    # Prefix and suffix sections model unrelated position/texture buffers.
    samples = [(0, 0, 0)] * 16
    samples[3] = (.00004, 0, 0)
    samples[11] = (.03, 0, -.028)
    dense = b''.join(struct.pack('<fff', *sample) for sample in samples)
    body = b'abcd' + dense + b'xYz!'
    doc = dict(
        asset={'version': '2.0'}, buffers=[{'byteLength': len(body)}],
        bufferViews=[
            {'buffer': 0, 'byteOffset': 0, 'byteLength': 4},
            {'buffer': 0, 'byteOffset': 4, 'byteLength': len(dense), 'target': 34962},
            {'buffer': 0, 'byteOffset': len(dense) + 4, 'byteLength': 4},
        ],
        accessors=[{'componentType': 5126, 'type': 'VEC3', 'count': 16, 'bufferView': 1}],
        meshes=[{
            'primitives': [{'targets': [{'NORMAL': 0}]}],
            'extras': {'targetNames': ['ForearmTuck']},
        }],
    )
    meta = json_padding(doc)
    path.write_bytes(struct.pack('<4s4I', b'glTF', 2, 28 + len(meta) + len(body),
                                 len(meta), 0x4e4f534a)
                     + meta + struct.pack('<2I', len(body), 0x004e4942) + body)


class SparseNormals(unittest.TestCase):
    def test_compact_only_tuck_and_keep_remaining_layout(self):
        with TemporaryDirectory() as folder:
            p = Path(folder, 'study.glb')
            make_model(p)
            before = len(p.read_bytes())
            compact_tuck_normals(p)
            raw = p.read_bytes()
            self.assertLess(len(raw), before)
            n, = struct.unpack_from('<I', raw, 12)
            doc = json.loads(raw[20:20 + n])
            body = raw[28 + n:]
            a = doc['accessors'][0]
            self.assertNotIn('bufferView', a)
            sparse = a['sparse']
            self.assertEqual(sparse['count'], 1)
            self.assertEqual(sparse['indices']['componentType'], 5123)
            views = doc['bufferViews']
            def read_view(index):
                v = views[index]
                s = v.get('byteOffset', 0)
                return body[s:s+v['byteLength']]
            self.assertEqual(read_view(0), b'abcd')
            self.assertEqual(read_view(2), b'xYz!')
            self.assertEqual(read_view(sparse['indices']['bufferView']), struct.pack('<H', 11))
            self.assertEqual(read_view(sparse['values']['bufferView']), struct.pack('<fff', .03, 0, -.028))
            compact_tuck_normals(p)
            self.assertEqual(raw, p.read_bytes())


if __name__ == '__main__':
    unittest.main()
