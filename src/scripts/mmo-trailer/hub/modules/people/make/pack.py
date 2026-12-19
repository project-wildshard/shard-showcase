"""One gzipped file: a JSON head, then blocks of numbers. body.js reads it."""
import gzip, json, os, struct
import numpy as np


class Pack:
    def __init__(s): s.meta, s.at, s.blob = {}, {}, bytearray()
    def add(s, name, a, kind=None, lohi=None):
        """kind 'q16' squeezes floats into 16 bits over their own range, 'n8' is for directions"""
        rec = {}
        if kind == 'q16':
            a = np.asarray(a, float); lo, hi = float(a.min()), float(a.max()); hi = max(hi, lo + 1e-9)
            rec.update(lo=lo, hi=hi); a = np.round((a - lo) / (hi - lo) * 65535).astype('<u2')
        elif kind == 'n8': a = np.round(np.asarray(a) * 127).astype('i1')
        elif kind: a = np.asarray(a).astype(kind)
        rec.update(off=len(s.blob), n=int(a.size), t={'f4': 'f4', 'i4': 'u4', 'u4': 'u4', 'u2': 'u2', 'i2': 'i2', 'u1': 'u1', 'i1': 'i1'}[a.dtype.str[1:]], q=kind if kind in ('q16', 'n8') else None)
        raw = a.tobytes(); s.blob += raw + b'\0' * (-len(raw) % 4); s.at[name] = rec
    def write(s, path):
        h = json.dumps({'meta': s.meta, 'at': s.at}, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4)
        with open(path, 'wb') as f: f.write(gzip.compress(struct.pack('<I', len(h)) + h + bytes(s.blob), 9, mtime=0))
        print(f'{path}: {os.path.getsize(path) / 1e6:.2f} MB')
