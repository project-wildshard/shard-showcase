// Smooth only pose-generated creases crossing the elbow/shoulder blend.
// The neck seam, bony wrist, and individual fingers are not affected.
const bindCache=new WeakMap();
export function bindJointSurface(rest,indices){
 const cached=bindCache.get(rest);if(cached)return cached;
 const count=rest.length/3,adj=Array.from({length:count},()=>new Set());
 for(let i=0;i<indices.length;i+=3){
  const tri=[indices[i],indices[i+1],indices[i+2]];
  for(let j=0;j<3;j++){const k=tri[j];adj[k].add(tri[(j+1)%3]);adj[k].add(tri[(j+2)%3]);}
 }
 const gauss=(x,c,w)=>Math.exp(-(((x-c)/w)**2)),active=[];
 for(let i=0;i<count;i++){
  const x=Math.abs(rest[3*i]),y=rest[3*i+1];
  const shoulder=gauss(x,.181,.039)*gauss(y,-.203,.064);
  const elbow=gauss(x,.304,.052)*gauss(y,-.286,.082);
  const weight=Math.min(1,.80*shoulder+.70*elbow);
  if(x>.126&&x<.389&&weight>.05&&adj[i].size>2)active.push([i,weight,Array.from(adj[i])]);
 }
 const correction=new Float32Array(active.length*3);
 const apply=dst=>{
  const pass=amount=>{
   for(let i=0;i<active.length;i++){
    const [p,w,n]=active[i],id=p*3;
    let x=0,y=0,z=0;
    for(const a of n){x+=dst[a*3];y+=dst[a*3+1];z+=dst[a*3+2];}
    x=x/n.length-dst[id];y=y/n.length-dst[id+1];z=z/n.length-dst[id+2];
    const scale=Math.min(1,.003/Math.max(.000001,Math.hypot(x,y,z)))*w*amount;
    correction.set([x*scale,y*scale,z*scale],i*3);
   }
   for(let i=0;i<active.length;i++){
    const id=active[i][0]*3;
    for(let j=0;j<3;j++)dst[id+j]+=correction[i*3+j];
   }
  };
  // Counter-inflate the second pass to avoid joint shrinkage.
  pass(.66);pass(-.42);
 };
 bindCache.set(rest,apply);return apply;
}
