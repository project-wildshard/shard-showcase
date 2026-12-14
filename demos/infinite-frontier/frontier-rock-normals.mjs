// Soften joined surface triangles, not the intentional sharp fractures.
// The identical positions and indices remain available to collision.
export function softenRockNormals(g,amount=.64,crease=.57){
 const p=g.getAttribute('position'),n=g.getAttribute('normal'),map=new Map(),stride=10000;
 const prior=n.array.slice();
 for(let i=0;i<p.count;i++){
  const key=[p.getX(i),p.getY(i),p.getZ(i)].map(q=>Math.round(q*stride)).join(':');
  const a=map.get(key);
  if(a)a.push(i);else map.set(key,[i]);
 }
 for(const a of map.values()){
  if(a.length<2)continue;
  for(const i of a){
   const j=i*3,px=prior[j],py=prior[j+1],pz=prior[j+2];
   let x=px,y=py,z=pz,weights=1;
   for(const v of a){
    if(v===i)continue;
    const k=v*3,nx=prior[k],ny=prior[k+1],nz=prior[k+2];
    const dot=px*nx+py*ny+pz*nz;if(dot<crease)continue;
    const weight=.08+.92*Math.pow((dot-crease)/(1-crease),.71);
    x+=nx*weight;y+=ny*weight;z+=nz*weight;weights+=weight;
   }
   if(weights===1)continue;
   const h=Math.hypot(x,y,z);if(h<1e-9)continue;
   x=px+(x/h-px)*amount;y=py+(y/h-py)*amount;z=pz+(z/h-pz)*amount;
   const l=Math.hypot(x,y,z);if(l>1e-8)n.setXYZ(i,x/l,y/l,z/l);
  }
 }
 n.needsUpdate=true;
 return g;
}
