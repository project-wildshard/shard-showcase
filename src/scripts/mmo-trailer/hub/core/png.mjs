// A PNG writer: 8-bit RGBA or 16-bit grey, straight alpha, nothing lost.
import { crc32, deflateSync } from 'node:zlib';

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
};

/** rows top to bottom; kind 'rgba8' (4 bytes a pixel) or 'grey16' (2, big endian) */
export function png(width, height, kind, pixels) {
  const bpp = kind === 'grey16' ? 2 : 4;
  const row = width * bpp;
  const raw = Buffer.alloc((row + 1) * height);
  for (let y = 0; y < height; y++) {
    const to = y * (row + 1);
    raw[to] = y ? 2 : 0; // "up" filter: small and quick
    for (let x = 0; x < row; x++) {
      raw[to + 1 + x] = y ? pixels[y * row + x] - pixels[(y - 1) * row + x] : pixels[x];
    }
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head[8] = kind === 'grey16' ? 16 : 8;
  head[9] = kind === 'grey16' ? 0 : 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', head),
    chunk('sRGB', Buffer.from([0])),
    chunk('IDAT', deflateSync(raw, { level: 3 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
