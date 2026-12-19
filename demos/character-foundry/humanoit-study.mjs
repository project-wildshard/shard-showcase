import { hinges, fairSurface } from './vendor/humanoit/fairing.mjs';
import { topology, smooth } from './vendor/humanoit/mesh.mjs';

export const foundryHumanoitStudy =
  typeof location !== 'undefined' && new URLSearchParams(location.search).get('study') === 'humanoit';

const cache = new WeakMap();
const bell = (p, c, w) => Math.exp(-(((p-c)/w)**2));

// Fair only the original CC0 cheeks and chin, in the solver's native mm.
// Lock lids, outer lip, and neckline; normal-only motion preserves vertex IDs.
export function foundryFaceFairing(rest, faces) {
  const visited = cache.get(faces);
  const mesh = visited ?? {n:rest.length/3,faces,...topology(rest.length/3,faces)};
  if (!visited) {
    mesh.edges = hinges(mesh);
    cache.set(faces,mesh);
  }
  const mm = Float64Array.from(rest, x => 1000*x);
  const sculpted = mm.slice();
  const rows = [];
  for(let i=0;i<mesh.n;i++){
    const k=3*i, x=mm[k], y=mm[k+1], z=mm[k+2], a=Math.abs(x);
    const cheek=bell(a,52,16)*bell(y,-29,16)*smooth(36,66,z);
    const chin=bell(a,22,13)*bell(y,-72,10)*smooth(40,69,z);
    const cheekGate=smooth(37,45,a)*smooth(-53,-42,y)*(1-smooth(-11,-7,y));
    const chinGate=smooth(-83,-77,y)*(1-smooth(-65,-62,y));
    const mask=Math.max(cheek*cheekGate,chin*chinGate);
    if(mask<.035)continue;
    // Move the cheek crest slightly upward and forward, then remove small
    // curvature discontinuities. The yaw silhouette is not globally scaled.
    sculpted[k+1]+=1.25*cheek*cheekGate;
    sculpted[k+2]+=1.75*cheek*cheekGate-.65*chin*chinGate;
    rows.push({id:i,mask});
  }
  fairSurface(sculpted,mesh,rows,16);
  for(const {id,delta} of rows)for(let j=0;j<3;j++)sculpted[3*id+j]+=delta.getComponent(j);
  // Reject if a candidate inverts a triangle. Preserve the input on failure.
  const n=(p,a,b,c)=>{
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
    const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
    return [y*w-z*v,z*u-x*w,x*v-y*u];
  };
  for(let f=0;f<faces.length;f+=3) {
    const a=3*faces[f],b=3*faces[f+1],c=3*faces[f+2];
    const p=n(mm,a,b,c),q=n(sculpted,a,b,c);
    if(p.reduce((s,x,i)=>s+x*q[i],0)<.5*p.reduce((s,x)=>s+x*x,0))return rest;
  }
  return Float32Array.from(sculpted,v=>v/1000);
}
