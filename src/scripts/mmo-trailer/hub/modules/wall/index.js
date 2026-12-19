// What a border does to the land it stands on. The wall itself, its light and
// the world behind it are laid on by lap/border.mjs; here the air of the other
// world comes through it and lies the grass down, and a ring runs out along
// the ground when someone touches it. Options:
//   at: [x, z], way: [x, z]   where the wall stands and the way in, unit length
//   hit: 108                  the frame it is touched
//   speed: [[f, v], ...]      how fast time runs, as the take's (lap/page/path.js): wind and cloud slow down with the runner
// List it after `grass`.
import '../../../lap/page/path.js';

const { line } = globalThis.LAP_PATH;

export default {
  build(root, ctx) {
    const { THREE, hub } = ctx, o = { at: [0, -225], way: [0, -1], hit: 108, power: 1, ...ctx.options };
    hub.uWall = { value: new THREE.Vector4(o.at[0], o.at[1], o.way[0], o.way[1]) };
    hub.uWallPush = { value: new THREE.Vector4(o.power, 0, 0, 0) }; // strength, seconds since the touch, the ring's strength, time
    const C = THREE.ShaderChunk, was = 'vec2 hubSway(vec3 root,float ph){';
    if (!C.hub_wind.includes(was)) throw new Error('wall: hub_wind has changed');
    C.hub_wind = C.hub_wind.replace(was, 'uniform vec4 uWall,uWallPush;\nvec2 hubSwayFree(vec3 root,float ph){') + /* glsl */ `
vec2 hubSway(vec3 root,float ph){
  vec2 r=root.xz-uWall.xy; float d=-dot(r,uWall.zw), u=r.x*uWall.w-r.y*uWall.z; // metres before the wall, and along it
  vec2 out2=-uWall.zw*sign(d+1e-4); float a=abs(d), t=uWallPush.w;
  float gust=.55+.75*hubNoise(vec2(a*.35-t*2.6,u*.22+3.))+.3*hubNoise(vec2(a*1.3-t*6.,u*.9));
  float shiver=sin(t*21.+ph*6.28+a*2.)*.10;
  vec2 push=out2*(gust+shiver)*(1.25*exp(-a/2.2)+.5*exp(-a/7.5));
  float far=length(vec2(d,u)), ring=uWallPush.y*7.5; vec2 from=normalize(r+1e-4);
  push+=from*uWallPush.z*exp(-pow((far-ring)/.8,2.))*1.5/(1.+ring*.12);
  return hubSwayFree(root,ph)*(1.-.5*exp(-a/4.))+push*uWallPush.x; }
`;
    if (o.speed) { // the land's clock is the runner's
      const all = []; let t = 0; for (let f = 0; f <= ctx.frames; f++) { all.push(t); t += line(o.speed, f); } all.push(t);
      const T = (f) => { if (f <= 0) return f; const i = Math.min(Math.floor(f), all.length - 2); return all[i] + (all[i + 1] - all[i]) * (f - i); };
      let v = 0; Object.defineProperty(hub.uHubTime, 'value', { get: () => v, set: (x) => { v = (ctx.start + T(x * 30 - ctx.start)) / 30; } });
      this.time = T;
    } else this.time = (f) => f;
    this.o = o;
    return {};
  },
  update(f, ctx) {
    const u = ctx.hub.uWallPush.value, age = (this.time(f) - this.time(this.o.hit)) / 30, real = (f - this.o.hit) / 30;
    u.y = Math.max(0, real); u.z = real > 0 ? Math.exp(-real * 2.2) * Math.min(1, real * 12) : 0; u.w = (ctx.start + f) / 30 * 0.35 + age * 0.65;
  },
};
