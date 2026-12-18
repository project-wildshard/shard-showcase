// Fit the acromial surface as one continuous mass. The high crown gets
// region-limited relaxation while the throat, axilla and wrist stay exact.
const smooth=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const g=(x,m,w)=>Math.exp(-(((x-m)/w)**2));
const cached=new WeakMap();

export function seraCrownWeight(x,y){
 const a=Math.abs(x),h=.489+y;
 return smooth(a,.134,.166)*(1-smooth(a,.235,.267))*
   smooth(h,.246,.285)*(1-smooth(h,.365,.401))*
   g(a,.197,.055)*g(h,.326,.052);
}
export function bindSeraShoulderFlow(rest,index){
 const n=rest.length/3;
 let draft=cached.get(rest);
 if(!draft){
  const adjacent=Array.from({length:n},()=>new Set());
  for(let i=0;i<index.length;i+=3){
   const a=index[i],b=index[i+1],c=index[i+2];
   adjacent[a].add(b).add(c);adjacent[b].add(a).add(c);adjacent[c].add(a).add(b);
  }
  draft=[];
  for(let i=0;i<n;i++){
   const w=seraCrownWeight(rest[i*3],rest[i*3+1]);
   if(w>.035&&adjacent[i].size>2)draft.push([i,w,[...adjacent[i]]]);
  }
  cached.set(rest,draft);
 }
 const delta=new Float32Array(draft.length*3);
 return function flow(dst){
  for(const force of [.65,.49,-.21]){
   for(let i=0;i<draft.length;i++){
    const [p,w,near]=draft[i],j=p*3;let x=0,y=0,z=0;
    for(const q of near){x+=dst[q*3];y+=dst[q*3+1];z+=dst[q*3+2];}
    x=x/near.length-dst[j];y=y/near.length-dst[j+1];z=z/near.length-dst[j+2];
    const f=Math.min(1,.0046/Math.max(1e-8,Math.hypot(x,y,z)))*w*force;
    delta[i*3]=x*f;delta[i*3+1]=y*f;delta[i*3+2]=z*f;
   }
   for(let i=0;i<draft.length;i++){
    const j=draft[i][0]*3;
    dst[j]+=delta[i*3];dst[j+1]+=delta[i*3+1];dst[j+2]+=delta[i*3+2];
   }
  }
 };
}
