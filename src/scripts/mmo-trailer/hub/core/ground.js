// The height of the village square's ground, in metres, at any x, z. Every
// module stands its things on this. (A plain stand-in until the land is built.)
import { fbm, smooth } from './rng.js';

export function heightAt(x, z) {
  const road = Math.min(Math.abs(x), Math.abs(z)), flat = smooth(4, 40, road) * smooth(30, 110, Math.hypot(x, z));
  return flat * (2.5 + 5 * fbm(x / 90, z / 90, 4));
}
