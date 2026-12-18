import {plateXY,plateTriangles} from './sera-lark-sheet.mjs';
import {larkSurface} from './sera-lark.mjs';
// Replace old oral cavity, nose and chin topology with a closed, continuous
// constrained facial sheet. The outermost loop REUSES original head indices.
// Interior stations are sampled on a jittered hexagonal lattice.
export function traceLarkBorder(points,source,index){
 const edges=new Map(),coincident=new Map(),kept=[],v=(i,j)=>source[3*i+j]*1000;
 function vertex(i){const k=[0,1,2].map(c=>Math.round(v(i,c)*100)).join(',');if(!coincident.has(k))coincident.set(k,i);return coincident.get(k);}
 const edge=(a,b)=>{const i=vertex(a),j=vertex(b),key=Math.min(i,j)+':'+Math.max(i,j);edges.set(key,1+(edges.get(key)||0));};
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2],cent=k=>(v(a,k)+v(b,k)+v(c,k))/3;
  if((cent(0)/49)**2+((cent(1)+41)/40)**2<1&&cent(2)>38){edge(a,b);edge(b,c);edge(c,a);}
  else kept.push(a,b,c);
 }
 const adj=new Map();
 for(const [key,n] of edges)if(n===1){const [a,b]=key.split(':').map(Number);for(const [x,y] of [[a,b],[b,a]]){if(!adj.has(x))adj.set(x,[]);adj.get(x).push(y);}}
 const roots=[...adj.keys()].sort((a,b)=>v(b,1)-v(a,1)),loop=[];let id=roots[0],prev=-1;
 while(!loop.includes(id)){loop.push(id);const n=adj.get(id).filter(x=>x!==prev);if(!n.length)throw Error('Lark: non-cyclic boundary');prev=id;id=n[0];}
 const xy=i=>[points[i*3]*1000,points[i*3+1]*1000];
 const area=loop.reduce((a,i,j)=>{const [x,y]=xy(i),[u,v]=xy(loop[(j+1)%loop.length]);return a+x*v-u*y;},0);
 if(area<0)loop.reverse();
 if(loop.length<40||loop.length>200)throw Error('Lark: external patch boundary not found');
 const co=loop.map(i=>[...xy(i),points[3*i+2]*1000]);return {kept,loop,co};
}
export function cutLarkMidface(points,source,index){
 const {kept,loop,co}=traceLarkBorder(points,source,index);
 const position=Array.from(points),remap=[...loop];
 const dzs=co.map(([x,y,z])=>z-larkSurface(x,y));
 if(loop.length!==62)throw Error('Lark: rebuild constrained sheet for this boundary');
 for(let j=0;j<plateXY.length;j+=2){
  const x=plateXY[j]*.01,y=plateXY[j+1]*.01;let sum=0,dz=0,min=1e4;
  for(let k=0;k<co.length;k++){const [ax,ay,az]=co[k],[bx,by,bz]=co[(k+1)%co.length],dx=bx-ax,dy=by-ay,
   t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-10))),xx=ax+t*dx,yy=ay+t*dy,
   d=Math.hypot(x-xx,y-yy),w=1/(.22+d*d)**1.5,delta=(1-t)*dzs[k]+t*dzs[(k+1)%co.length];
   sum+=w;dz+=w*delta;min=Math.min(min,d);
  }
  const t=Math.max(0,Math.min(1,1-min/10)), z=larkSurface(x,y)+(dz/sum)*t*t*(3-2*t);
  remap.push(position.length/3);position.push(x*.001,y*.001,z*.001);
 }
 for(const i of plateTriangles)kept.push(remap[i]);
 return {positions:Float32Array.from(position),indices:Uint16Array.from(kept),border:loop};
}
