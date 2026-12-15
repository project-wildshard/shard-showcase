const clip=t=>Math.max(0,Math.min(1,t));
const ease=(a,b,t)=>{const u=clip((t-a)/(b-a));return u*u*(3-2*u);};
export const NEEDLE_CLIMB_NODES=Object.freeze([
 [0,-13,9.6],[-2,-19.2,10.45],[-10,-21.0,11.83],[-19,-20.0,14.20],[-28,-18.7,16.75],[-37,-17.2,19.52],
 [-44,-18.3,21.85],[-47,-23.8,23.5],[-43,-29.0,25.42],[-36,-31.3,27.83],[-25,-31.7,30.5],
 [-16,-32.2,32.80],[-8,-34.3,34.89],[-2,-37.4,36.88],[5.5,-40.5,39.12],[11,-41.6,40.41]
]);
function split(nodes){
 const out=[];
 for(let i=0;i<nodes.length-1;i++){
  const a=nodes[Math.max(0,i-1)],b=nodes[i],c=nodes[i+1],d=nodes[Math.min(i+2,nodes.length-1)];
  const count=Math.max(6,Math.ceil(Math.hypot(b[0]-c[0],b[1]-c[1])/1.6));
  for(let j=0;j<count;j++){
   const t=j/count,u=t*t,v=u*t;
   out.push(b.map((m,k)=>.5*(2*m+(-a[k]+c[k])*t+(2*a[k]-5*m+4*c[k]-d[k])*u+(-a[k]+3*m-3*c[k]+d[k])*v)));
  }
 }
 out.push(nodes.at(-1));return out;
}
const walk=split(NEEDLE_CLIMB_NODES);
let cumulative=0;
const line=walk.slice(1).map((b,i)=>{
 const a=walk[i],x=b[0]-a[0],z=b[1]-a[1],len=Math.hypot(x,z),d=cumulative;
 cumulative+=len;return {a,b,x,z,len,d};
});
export const NEEDLE_CLIMB_METRES=cumulative;
export function needleClimbPoint(w,u){
 if(w< -58||w>22||u< -51||u> -8)return null;
 let best;
 for(const l of line){
  if(Math.abs(l.a[0]-w)>18||Math.abs(l.a[1]-u)>18)continue;
  const x=w-l.a[0],z=u-l.a[1],t=clip((x*l.x+z*l.z)/(l.len*l.len)),dist=Math.hypot(x-l.x*t,z-l.z*t);
  if(dist<13&&(!best||best.distance>dist)){best={distance:dist,metres:l.d+t*l.len,height:l.a[2]+t*(l.b[2]-l.a[2])};}
 }
 return best??null;
}
export function needleClimbStep(m){
 m=Math.max(0,Math.min(NEEDLE_CLIMB_METRES,m));
 const a=line.find(q=>m<=q.d+q.len)??line.at(-1),t=(m-a.d)/a.len;
 return {w:a.a[0]+a.x*t,u:a.a[1]+a.z*t,y:a.a[2]+(a.b[2]-a.a[2])*t};
}
export function needleClimbGrade(w,u,terrain){
 if(w< -61||w>25||u< -56||u> -8)return terrain;
 const a=needleClimbPoint(w,u);
 let graded=terrain;
 if(a){
  const head=.18+.82*ease(0,8,a.metres);
  const r=(1-ease(4.15,10.4,a.distance))*head;
  graded=terrain+(a.height-terrain)*r;
 }
 // Cut a real level seat into the slope under the lookout; otherwise deck
 // edges may intersect the old cliff between heightfield sample points.
 const pad=1-ease(1.18,1.63,Math.hypot((w-11)/8.7,(u+41.6)/7.9));
 const padY=40.41+.40*Math.min(0,w-5.2);
 return graded+(padY-graded)*pad;
}
