import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround,chippedCorners} from './market-aprons.mjs';
const R=k=>{const q=Math.sin(k*72.010+.221)*33173.417;return q-Math.floor(q);};
const C=v=>new T.Color(v);
const strips=[
 {id:'lot 26 southern shoulder',x0:-29.60,x1:-15.48,z0:-19.98,z1:-18.84,hue:'#9d947e',seed:791},
 {id:'lot 42 northern shoulder',x0:-29.64,x1:-15.51,z0:18.81,z1:19.97,hue:'#9a8b78',seed:513}
];
export function fitEastShoulders({scene,floorY}){
 const d=drafter(),sections=[];
 for(const [i,p] of strips.entries()){
  const xs=[],known=new Map(),newFeet=[];
  const ground=(x,z)=>{
   if(x<p.x0||x>p.x1||z<p.z0||z>p.z1)return null;
   const k=x.toFixed(4)+'/'+z.toFixed(4);
   if(!known.has(k)){
    const y=floorY(x,z);known.set(k,y!==null&&y>-.071&&y<.215?y:null);
   }
   return known.get(k);
  };
  for(let j=0;j<=25;j++)for(const f of [.16,.46,.80]){
   const x=p.x0+(p.x1-p.x0)*j/25,z=p.z0+f*(p.z1-p.z0),y=ground(x,z);
   if(y===null)throw Error('Existing East shoulder unsupported '+p.id);
   newFeet.push([x,y,z]);
  }
  let bed=0,stones=0,drains=0,omitted=0;
  const colour=C(p.hue),dark=C('#777061');
  for(let x=p.x0+.012,j=0;x<p.x1-.130;j++){
   const k=p.seed+j*587,end=Math.min(p.x1-.019,x+.35+.26*R(k)),l=end-x;
   const z0=p.z0+.012,z1=p.z1-.012,mid=(p.z0+p.z1)*.5,slope=.061*Math.sin((x+end)*.84);
   const zMid=mid+slope+(i===0?-.04:.037);
   const isEdge=b=>i===0?b>0:b<=0;
   const tint=colour.clone().lerp(dark,.19+.21*R(k+93));
   for(let b=0;b<3;b++){
    const za=z0+(z1-z0)*b/3,zb=z0+(z1-z0)*(b+1)/3;
    const points=[[x,za],[end,za],[x,zb],[end,zb]],ys=points.map(([u,v])=>ground(u,v));
    if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.05)continue;
    d.add('road',surf(points.flatMap(([u,v],q)=>[u,ys[q]+.006,v]),[0,2,1,1,2,3]),dark.clone().lerp(tint,.32+.24*R(k+b)),null,.016);bed++;
   }
   for(const s of [-1,1]){
    const edge=isEdge(s),a0=s<0?z0+.026:zMid+.020,b0=s<0?zMid-.016:z1-.043;
    if(edge&&j%9===5&&l>.27){
     const cz=(a0+b0)*.5,cx=(x+end)*.5,y=ground(cx,cz);
     if(y===null)throw Error('Missing original sill under shoulder drain');
     const frame=C('#625f53'),metal=C('#4e524a');
     d.box('iron',l*.85,.015,b0-a0-.058,cx,y+.010,cz,frame);
     for(let m=0;m<7;m++)d.box('iron',.025,.015,b0-a0-.081,cx+(m-3)*l*.113,y+.019,cz,metal.clone().multiplyScalar(.82+.23*R(k+m)));
     drains++;continue;
    }
    const shift=.029*R(k+81+s),start=x+.012+shift,finish=end-.013;
    const col=tint.clone().lerp(C('#76806d'),.19*Math.max(0,Math.sin(x*.82+s))).multiplyScalar(.88+.25*R(k+s+197));
    if(fitStoneToGround(d,chippedCorners(start,finish,a0,b0,k+s),ground,.02+.010*R(k+s*17),col,k+s,'road'))stones++;else omitted++;
   }
   xs.push([x,end]);x=end+.002;
  }
  if(stones<45||bed<73||omitted>6||drains<2)throw Error('Incomplete East shoulder '+[p.id,stones,bed,omitted,drains]);
  sections.push({id:p.id,stones,bed,drains,omitted,originalSupports:newFeet,length:xs.at(-1)[1]-xs[0][0],bounds:[p.x0,p.x1,p.z0,p.z1]});
 }
 const g=new T.Group();g.name='Fitted stone shoulders either side of the East Gate court';
 const batches=d.attach(g);scene.add(g);
 return {sections,batches,visualOnly:true,nativeCollisionChanged:false};
}
