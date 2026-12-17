// Split only the faces that cross the finished sleeve edge. Share
// each new edge vertex between panels and neighboring triangles.
export function splitSleeveEdges(field,count=field.length){
 const points=[],edges=new Map();
 const split=(a,b)=>{
  const key=a<b?a+':'+b:b+':'+a;
  const saved=edges.get(key);
  if(saved!==undefined)return saved;
  const f=field[a]/(field[a]-field[b]);
  if(f<1e-7)return a;
  if(f>1-1e-7)return b;
  const i=count+points.length;
  points.push([a,b,f]);edges.set(key,i);return i;
 };
 return {points,triangle(tri,cloth,skin){
  for(const [inside,out] of [[true,cloth],[false,skin]]){
   const cut=[];
   for(let i=0;i<3;i++){
    const a=tri[i],b=tri[(i+1)%3],inA=(field[a]>=0)===inside,inB=(field[b]>=0)===inside;
    if(inA)cut.push(a);
    if(inA!==inB)cut.push(split(a,b));
   }
   for(let i=1;i+1<cut.length;i++)if(cut[0]!==cut[i]&&cut[0]!==cut[i+1]&&cut[i]!==cut[i+1])out.push(cut[0],cut[i],cut[i+1]);
  }
 }};
}

const step=(v,a,b)=>{
 const t=Math.max(0,Math.min(1,(v-a)/(b-a)));
 return t*t*(3-2*t);
};

// Keep a single connected shoulder crown and cut the lower edge
// along the fitted upper-arm axis instead of the source pose's X.
export function shortSleeveField(upper,arm,restX,restY,axisY,L,fullShoulder){
 const x=Math.abs(restX);
 const cap=fullShoulder?step(restY,.202,.278)*Math.max(step(arm,.073,.172),step(x,.101,.169)*step(restY,.235,.304))*(1-step(restY,.365,.415)):0;
 const length=step(axisY/L,-.174,-.119);
 const upperSkin=upper*length;
 return Math.max(upperSkin,cap)-.60;
}
