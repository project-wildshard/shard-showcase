// Measured local paving polygons (metres). All parts tessellate inside the
// same stock zone rectangles; no stairs, collision or terrain edit.
const rand=i=>{const r=Math.sin(i*56.337+4.25)*41733.21;return r-Math.floor(r);};
const dist2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
export const area=p=>Math.abs(p.reduce((s,a,i)=>{
 const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0];
},0))*.5;
function clip(poly,height){
 const v=[];
 if(!poly.length)return v;
 for(let j=0;j<poly.length;j++){
  const a=poly[j],b=poly[(j+1)%poly.length],fa=height(a),fb=height(b);
  if(fa>=0)v.push(a);
  if((fa<0)!==(fb<0)){
   const t=fa/(fa-fb);
   v.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
  }
 }
 return v;
}
function clamp(poly,[a,b,c,d]){
 for(const f of [p=>p[0]-a,p=>b-p[0],p=>p[1]-c,p=>d-p[1]])poly=clip(poly,f);
 return poly;
}
const cell=(p,stone,tone,id)=>({poly:p,stone,tone,id});
function courses([a,b,c,d],axis,narrow,long,tone,seed){
 const result=[],vertical=axis==='cross',map=(u,v)=>vertical?[v,u]:[u,v];
 const A=vertical?c:a,B=vertical?d:b,C=vertical?a:c,D=vertical?b:d;
 const bands=Math.max(1,Math.round((D-C)/narrow));
 for(let k=0;k<bands;k++){
  const q=C+(D-C)*k/bands,r=C+(D-C)*(k+1)/bands;
  let u=A,j=0;
  while(u<B-1e-6){
   const id=seed+k*309+j*17;
   let v=Math.min(B,u+long*(j===0&&k%2?.52:.79+rand(id)*.42));
   if(B-v<.20*long)v=B;
   result.push(cell(rect(u,v,q,r).map(([u,v])=>map(u,v)),tone,.79+.28*rand(id+31),id));
   u=v;j++;
  }
 }
 return result;
}
function carriage([a,b,c,d],seed){
 const center=[a,b,c+2.76,d-2.76];
 return [
  ...courses([a,b,c,center[2]-.21],'cross',.71,1.22,'walk',seed),
  ...courses([a,b,center[2]-.21,center[2]],'along',.21,.50,'edge',seed+90),
  ...courses(center,'cross',.42,.32,'setts',seed+710),
  ...courses([a,b,center[3],center[3]+.21],'along',.21,.50,'edge',seed+1400),
  ...courses([a,b,center[3]+.21,d],'cross',.71,1.22,'walk',seed+2100),
 ];
}
function radius(bounds,seed){
 const [_,__,z0,z1]=bounds,s=z1<0?-1:1;
 // Offset the fan from the plinth so the first visible sector is broad.
 // Each wedge stays inside the prior landing bounds.
 const x=-34,z=s*.48;
 const on=(r,t)=>[x+s*r*Math.cos(t),z+s*r*Math.sin(t)];
 const rs=[0,2.43,3.16,3.40,4.27,4.51,5.38,6.23,6.48,7.40,8.25,9.15,10.1];
 const out=[];
 for(let j=0;j+1<rs.length;j++){
  const n=28,shift=(j%2)*.5,style=[2,4,7].includes(j)?'edge':j%2?'field':'walk';
  for(let i=-1;i<=n;i++){
   const u=Math.max(0,(i+shift)*Math.PI/n),v=Math.min(Math.PI,(i+1+shift)*Math.PI/n);
   if(v-u<.0003)continue;
   const p=clamp([on(rs[j],u),on(rs[j+1],u),on(rs[j+1],v),on(rs[j],v)],bounds);
   const id=seed+j*119+i;
   if(p.length>=3&&area(p)>.007)out.push(cell(p,style,.84+.29*rand(id),id));
  }
 }
 return out;
}
function court(bounds,seed){
 // Close-packed hand-set granite with real stagger and irregular edges.
 const [a,b,c,d]=bounds,step=.48,pts=[];
 for(let j=-2;j<=Math.ceil((d-c)/step)+2;j++)
  for(let i=-2;i<=Math.ceil((b-a)/step)+2;i++){
   const id=seed+j*169+i*7;
   pts.push({id,i,j,xy:[a+step*(i+.5*(j%2)+(rand(id)-.5)*.31),
    c+step*(j+(rand(id+1)-.5)*.36)]});
  }
 const out=[];
 for(const p of pts){
  if(p.xy[0]<a-.61||p.xy[0]>b+.61||p.xy[1]<c-.61||p.xy[1]>d+.61)continue;
  let poly=rect(...bounds);
  for(const q of pts){
   if(p===q||Math.abs(p.i-q.i)>3||Math.abs(p.j-q.j)>3)continue;
   poly=clip(poly,u=>dist2(u,q.xy)-dist2(u,p.xy));
   if(!poly.length)break;
  }
  if(poly.length>=3&&area(poly)>.006)out.push(cell(poly,'court',.79+.35*rand(p.id+139),p.id));
 }
 return out;
}
export function civicLayout(zone,bounds){
 switch(zone){
  case 'west processional walk': return {kind:'cross-set carriage lane and wide flagstone walks',cells:carriage(bounds,731)};
  case 'east processional walk': return {kind:'cross-set carriage lane and wide flagstone walks',cells:carriage(bounds,9907)};
  case 'north monument landing': return {kind:'granite fan with three dark stone arcs',cells:radius(bounds,34016)};
  case 'south monument landing': return {kind:'granite fan with three dark stone arcs',cells:radius(bounds,14033)};
  case 'north civic shelter court': return {kind:'close-set irregular working court',cells:court(bounds,6331)};
  case 'south civic shelter court': return {kind:'close-set irregular working court',cells:court(bounds,9271)};
  default:return null;
 }
}
