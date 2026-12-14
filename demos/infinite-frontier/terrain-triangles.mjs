import {TILE,clip} from './world.mjs';
// Seat streamed scenery directly on the vertices already sent to the GPU,
// rather than querying the full geological field four times at each plant.
export function terrainTriangles(position,cx,cz,n) {
 const get=(i,j)=>position.getY(j*(n+1)+i);
 return (x,z)=>{
  const dx=clip((x/TILE-cx)*n,0,n),dz=clip((z/TILE-cz)*n,0,n);
  const i=Math.min(n-1,Math.floor(dx)),j=Math.min(n-1,Math.floor(dz)),u=dx-i,v=dz-j;
  const a=get(i,j),b=get(i+1,j),c=get(i,j+1);
  if(u+v<=1)return a+(b-a)*u+(c-a)*v;
  const d=get(i+1,j+1);return d+(c-d)*(1-u)+(b-d)*(1-v);
 };
}
