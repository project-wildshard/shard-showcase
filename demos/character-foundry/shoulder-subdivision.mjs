import {MathUtils} from 'three';
const own=(x,y)=>{
 const a=Math.abs(x),h=.489+y,S=MathUtils.smoothstep;
 return S(a,.104,.143)*(1-S(a,.232,.274))*S(h,.235,.269)*(1-S(h,.369,.395));
};
export function refineShoulder(reference,sculpt){
 const {positions:p,indices:id}=reference,n=p.length/3,edges=new Map(),adj=Array.from({length:n},()=>new Set());
 const key=(a,b)=>a<b?a*n+b:b*n+a,coverage=Array.from({length:n},(_,i)=>own(p[3*i],p[3*i+1]));
 const put=(a,b,c)=>{
  const k=key(a,b),e=edges.get(k);
  if(e)e.opp.push(c);
  else edges.set(k,{a,b,opp:[c]});
  adj[a].add(b);adj[b].add(a);
 };
 for(let i=0;i<id.length;i+=3){
  const a=id[i],b=id[i+1],c=id[i+2];put(a,b,c);put(b,c,a);put(c,a,b);
 }
 const out=Array.from(p),morph=Array.from(sculpt),idx=[];
 // Preserve vertex IDs and the complete neckline and wrist boundaries.
 for(let i=0;i<n;i++){
  const f=coverage[i]*.236;
  if(!f||adj[i].size<3)continue;
  for(let d=0;d<3;d++){
   let avg=0,off=0;for(const j of adj[i]){avg+=p[3*j+d];off+=sculpt[3*j+d];}
   out[3*i+d]=p[3*i+d]+f*(avg/adj[i].size-p[3*i+d]);
   morph[3*i+d]=sculpt[3*i+d]+f*(off/adj[i].size-sculpt[3*i+d]);
  }
 }
 for(const e of edges.values()){
  const {a,b,opp}=e,w=Math.min(coverage[a],coverage[b]);
  if(w<.135||opp.length!==2)continue;
  const [c,d]=opp,mid=out.length/3,loop=.105*w;e.mid=mid;
  for(let j=0;j<3;j++){
   out.push((.5-loop)*(p[3*a+j]+p[3*b+j])+loop*(p[3*c+j]+p[3*d+j]));
   morph.push((.5-loop)*(sculpt[3*a+j]+sculpt[3*b+j])+loop*(sculpt[3*c+j]+sculpt[3*d+j]));
  }
 }
 const tri=(a,b,c)=>idx.push(a,b,c);
 for(let i=0;i<id.length;i+=3){
  const a=id[i],b=id[i+1],c=id[i+2],x=edges.get(key(a,b)).mid,y=edges.get(key(b,c)).mid,z=edges.get(key(c,a)).mid;
  if(x&&y&&z){tri(a,x,z);tri(x,b,y);tri(z,y,c);tri(x,y,z);}
  else if(x&&y){tri(a,x,c);tri(x,y,c);tri(x,b,y);}
  else if(y&&z){tri(b,y,a);tri(y,z,a);tri(y,c,z);}
  else if(z&&x){tri(c,z,b);tri(z,x,b);tri(z,a,x);}
  else if(x){tri(a,x,c);tri(x,b,c);}
  else if(y){tri(b,y,a);tri(y,c,a);}
  else if(z){tri(c,z,b);tri(z,a,b);}
  else tri(a,b,c);
 }
 return {positions:new Float32Array(out),sculpt:new Float32Array(morph),indices:new Uint16Array(idx)};
}
