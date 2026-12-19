// The sky's colour by direction, in GLSL for pictures and in JS for light, and
// the presets for sun, sky and air that a shot picks by name.
import { Vector3 } from 'three';

export const SKY_GLSL = /* glsl */ `
uniform vec3 uZenith,uHorizon,uHorizonSun,uGlow,uBelow;
// clear air: pale and warm low toward the sun, deep overhead
vec3 hubSkyBase(vec3 d){
  float h=d.y; vec2 s=normalize(uSunDir.xz); float az=dot(normalize(d.xz+1e-5),s)*.5+.5;
  float sd=max(dot(d,uSunDir),0.);
  vec3 hor=mix(uHorizon,uHorizonSun,pow(az,6.));
  vec3 c=mix(hor,uZenith,1.-pow(1.-clamp(h,0.,1.),2.6));
  c=mix(c,uBelow,smoothstep(0.,-.35,h));
  c+=uGlow*(pow(sd,9.)*.22+pow(sd,90.)*.5+pow(sd,1400.)*2.2);
  return c;
}
// what haze is made of in that direction: the sky just over the horizon
vec3 hubAir(vec3 d){ vec3 e=normalize(vec3(d.x,max(d.y,0.)*.6+.035,d.z)); return hubSkyBase(e); }
`;

/** the same gradient for the sky light, without the glow round the sun */
export function skyRadiance(look, sun, d) {
  const c = new Vector3();
  const az = (d.x * sun.x + d.z * sun.z) / (Math.hypot(d.x, d.z) * Math.hypot(sun.x, sun.z) + 1e-6) * 0.5 + 0.5;
  c.fromArray(look.horizon).lerp(new Vector3(...look.horizonSun), az ** 6);
  return c.lerp(new Vector3(...look.zenith), 1 - (1 - Math.max(d.y, 0)) ** 2.6);
}

/** az: degrees from north, clockwise; el: degrees up */
export function sunVector({ az, el }) {
  const a = az * Math.PI / 180, e = el * Math.PI / 180;
  return new Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
}

export const SUNS = {
  day: { az: 128, el: 42, color: [1.0, 0.9, 0.74], power: 5.0, size: 0.6 },
  dawn: { az: 84, el: 9, color: [1.0, 0.62, 0.34], power: 3.6, size: 0.9 },
};

// radiance; light = gain of the sky as a lamp, bounce = light off the ground,
// haze = density, 1/height it thins over, metres before it starts, most it may hide
export const SKIES = {
  day: {
    zenith: [0.075, 0.205, 0.56], horizon: [0.5, 0.7, 0.95], horizonSun: [1.28, 1.14, 0.9],
    glow: [1.5, 1.2, 0.76], below: [0.6, 0.72, 0.88], light: 0.72, bounce: [0.34, 0.34, 0.17],
    haze: [0.0006, 1 / 60, 14, 0.93], exposure: 0.72, cloud: 0.5, cloudLit: [1.75, 1.62, 1.42], cloudShade: [0.4, 0.5, 0.68],
  },
  dawn: {
    zenith: [0.1, 0.17, 0.42], horizon: [0.42, 0.4, 0.6], horizonSun: [1.35, 0.68, 0.36],
    glow: [1.5, 0.75, 0.32], below: [0.42, 0.4, 0.56], light: 0.85, bounce: [0.22, 0.16, 0.11],
    haze: [0.0016, 1 / 28, 8, 0.93], exposure: 0.95, cloud: 0.46, cloudLit: [1.9, 0.98, 0.56], cloudShade: [0.3, 0.27, 0.44],
  },
};
