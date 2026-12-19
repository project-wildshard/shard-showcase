// For checking the look: the spirit standing and breathing, where the shot says.
import * as THREE from 'three';
import { Figure, V } from '../figure.js';
import { stand } from '../../people/villagers.js';

export default async function still(root, ctx) {
  const { who = ['you'], at = [[0, 0]], yaw = 0, lamp = 0.9 } = ctx.options, all = who.map((name, i) => {
    const f = new Figure(ctx.set, root, { name, own: i === 0 }), l = new THREE.PointLight(0xffc37a, lamp, 4); root.add(l); return { f, l, at: at[i] };
  });
  return { update(f) {
    const eye = ctx.camera(f).p; let k = 0;
    for (const { f: g, l, at: [x, z] } of all) { stand(g.body, f, k * 2.1 + 0.4, { look: [0, 0] }); g.body.push(V(x, ctx.heightAt(x, z), z), yaw, 1); g.settle({ t: f / 30, look: eye, face: { smile: 0.4, part: 0.1, blink: 0.08, browIn: 0.6, browUp: 0.2 } }); g.cast(ctx.sample); g.rank(k++); l.position.copy(g.heart()); }
  } };
}
