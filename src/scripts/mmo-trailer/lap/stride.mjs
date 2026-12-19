// How a take's hero ran, for another body to run the same: every joint in the
// runner's own space (x to their left, y up from the road, z the way they go),
// and where that stands in the hub. border.mjs lays it beside the lens in one
// file, which hub/modules/runner reads.
const unit = ([x, z]) => { const l = Math.hypot(x, z); return [x / l, z / l]; };

/** take: take.json recorded with "skeleton": true; way: its sheet's; lens: its camera-border.json */
export function stride(take, way, lens) {
  if (!take.frames[0].joints) throw new Error('this take has no skeleton: put "skeleton": true in its sheet and record it again');
  const [ax, az] = unit(way), [bx, bz] = unit(lens.dir), r = (v) => Math.round(v * 1e5) / 1e5, turn = Math.atan2(-bx, -bz) - Math.atan2(-ax, -az), c = Math.cos(turn), s = Math.sin(turn), o = take.frames[lens.cross].world;
  const own = (x, y, z) => [r(x * az - z * ax), r(y), r(x * ax + z * az)];
  return { yaw: Math.atan2(bx, bz) * 180 / Math.PI, frames: take.frames.filter((f) => f.joints).map((f) => {
    const [X, Y, Z] = f.world, x = X - o[0], z = Z - o[2];
    return { at: [lens.at[0] + x * c + z * s, lens.at[1], lens.at[2] - x * s + z * c].map(r), joints: Object.fromEntries(Object.entries(f.joints).map(([k, j]) => [k, [...own(j[0] - X, j[1] - Y, j[2] - Z), ...own(...j.slice(3, 6)), ...own(...j.slice(6, 9)), ...own(...j.slice(9, 12))]])) };
  }) };
}
