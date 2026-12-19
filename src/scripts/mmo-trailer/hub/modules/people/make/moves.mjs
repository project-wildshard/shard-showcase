#!/usr/bin/env node
// Runs the elder's 126 frames without a picture and writes every bone, for
// cloth.py: node moves.mjs <out.json>. Frames -90 to -31 bring the body from
// its rest pose to its seat; -30 to -1 let the cloth come to rest.
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { Body, openPack, V } from '../body.js';
import { elder, keyed } from '../score.js';

const raw = gunzipSync(readFileSync(new URL('../elder.bin', import.meta.url)));
const { meta } = openPack(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
const body = new Body(meta.bones, meta.joints), n = meta.bones.length, out = [];
const at = (f) => { elder(body, f); body.push(V(), 0); return meta.bones.map((_, i) => new Matrix4().fromArray(body.skeleton.boneMatrices, i * 16)); };
const FIRST = -90, LAST = 128;
for (let f = FIRST; f <= LAST; f++) {
  const k = f >= -30 ? 1 : keyed([[-84, 0], [-34, 1]], f);
  if (f >= 0) { out.push(at(f).flatMap((m) => m.toArray())); continue; }
  // joints glide from rest to their places, each bone turning on its own joint
  elder(body, 0); body.push(V(), 0);
  const row = [];
  meta.bones.forEach((b) => {
    const r = new Quaternion().slerp(body.r[b], k), h = body.h(b), p = h.clone().lerp(body.p[b], k);
    row.push(...new Matrix4().compose(h.clone().negate().applyQuaternion(r).add(p), r, new Vector3(1, 1, 1)).toArray());
  });
  out.push(row);
}
writeFileSync(process.argv[2], JSON.stringify({ first: FIRST, bones: meta.bones, frames: out.map((r) => r.map((x) => +x.toFixed(6))) }));
console.log(out.length, 'frames,', n, 'bones');
