// The light of the nine stones, for anything near the table: each is a small
// square lamp lying face up. A material calls stoneLight(place, normal).
import * as THREE from 'three';

export const LIT = {
  uStoneP: { value: Array.from({ length: 9 }, () => new THREE.Vector3(0, -1e3, 0)) },
  uStoneC: { value: Array.from({ length: 9 }, () => new THREE.Vector3()) },
  uStoneEdge: { value: 0.071 },
};
export const STONE_GLSL = /* glsl */ `
uniform vec3 uStoneP[9]; uniform vec3 uStoneC[9]; uniform float uStoneEdge;
// light arriving at a place from all nine, wrapped a little round the edge
vec3 stoneLight(vec3 p,vec3 n,float wrap){ vec3 s=vec3(0.);
  for(int i=0;i<9;i++){ vec3 d=uStoneP[i]-p; float r2=dot(d,d)+.0012; vec3 l=d/sqrt(r2);
    s+=uStoneC[i]*max(-l.y,0.)*max((dot(n,l)+wrap)/(1.+wrap),0.)*.0202/r2; } return s; }
// what a glossy surface mirrors of them
vec3 stoneGlint(vec3 p,vec3 r,float tight){ vec3 s=vec3(0.);
  for(int i=0;i<9;i++){ vec3 l=normalize(uStoneP[i]-p); s+=uStoneC[i]*pow(max(dot(l,r),0.),tight); } return s; }
`;
