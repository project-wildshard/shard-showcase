import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround,chippedCorners} from './market-aprons.mjs';

const C=s=>new T.Color(s),Rand=i=>{const n=Math.sin(i*25.41+17.7)*41097.27;return n-Math.floor(n);};
const stretches=[
 {name:'western door aprons',x0:-91.79,x1:-91.025,z0:36.56,z1:58.48,seam:[46.49,49.49]},
 {name:'small public side-court',x0:-91.69,x1:-80.07,z0:46.515,z1:49.473}
];
export function fitParkSideCourt({scene,floorY}){
 const d=drafter(),res=[];
 for(const [i,z] of stretches.entries()){
  const check=[],cache=new Map(),wet=C('#697265'),stone=C(i?'#958a72':'#9a927d');
  const floor=(x,p)=>{
   if(x<z.x0||x>z.x1||p<z.z0||p>z.z1||z.seam&&p>=z.seam[0]&&p<=z.seam[1])return null;
   const k=x.toFixed(4)+':'+p.toFixed(4);
   if(!cache.has(k)){
    const y=floorY(x,p);cache.set(k,y!==null&&y>-.06&&y<.17?y:null);
   }
   return cache.get(k);
  };
  let count=0,omitted=0,bedPatches=0;
  for(let p=z.z0+.028,j=0;p<z.z1-.152;j++){
   const s=i*8761+j*119,r=Math.min(z.z1-.024,p+(i?.225:.30)+(i?.177:.31)*Rand(s));
   if(z.seam&&p<z.seam[1]&&r>z.seam[0]){p=r;continue;}
   const right=z.x1-.029-.030*Rand(s+77);
   for(let x=z.x0+.025+(i?0:.019*Rand(s+37)),k=0;x<right-.09;k++){
    const n=s+k*193,b=Math.min(right,x+(i?.28:.32)+.26*Rand(n+31));
    const v=p+.012+.008*Math.sin(x*.55+j*.63),w=r-.015+.010*Math.sin(x*.69+(j+1)*.73);
    const damp=Math.sin(Math.max(0,Math.PI*(x-z.x0)/(z.x1-z.x0)))*(.14+.13*Rand(n+91));
    const tone=stone.clone().lerp(wet,damp).multiplyScalar(.84+.26*Rand(n+7));
    if(fitStoneToGround(d,chippedCorners(x,b-.012,v,w,n),floor,.020+.012*Rand(n+17),tone,n,'road'))count++;else omitted++;
    x=b+.012;
   }
   if(j%3===0){const x=(z.x0+z.x1)*.5,p0=(p+r)*.5,h=floor(x,p0);if(h!==null)check.push([x,h,p0]);}
   p=r+.005;
  }
  if(i){
   const columns=25,rows=8;
   for(let a=0;a<columns;a++)for(let b=0;b<rows;b++){
    const xx=k=>z.x0+.006+(z.x1-z.x0-.012)*k/columns;
    const zz=k=>z.z0+.006+(z.z1-z.z0-.012)*k/rows;
    const poly=[[xx(a),zz(b)],[xx(a+1),zz(b)],[xx(a),zz(b+1)],[xx(a+1),zz(b+1)]];
    const ys=poly.map(([x,v])=>floor(x,v));
    if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.032)continue;
    d.add('road',surf(poly.flatMap(([x,v],j)=>[x,ys[j]+.004,v]),[0,2,1,1,2,3]),
      C('#837968').lerp(C('#696c61'),.19+Rand(a*103+b*31)*.31),null,.024);
    bedPatches++;
   }
   if(bedPatches<175)throw Error('Park side-court mortar lacks original support '+bedPatches);
  }
  if(count<(i?100:50)||omitted>8)throw Error('Unsupported Park side-court stone '+[i,count,omitted]);
  res.push({zone:z.name,stones:count,omitted,bedPatches,originalFloor:check});
 }
 const root=new T.Group();
 root.name='Park side-court worn flagstones and door-joint apron';
 const batches=d.attach(root);scene.add(root);
 return {areas:res,batches,colliderChanged:false,maxRaise:.034};
}
