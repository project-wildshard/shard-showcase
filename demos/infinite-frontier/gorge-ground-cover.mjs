import {morrowTarnPlantGround} from './morrowpine-headwater-field.mjs';
import {nacreZone,nacreLocal,nacreShore} from './nacre-sound-field.mjs';
import {opalWaterAt} from './opal-terraces.mjs';
import {rainwoodTrailDistance} from './rainwood-trail-math.mjs';
import {iceSurfaceCut} from './highfold-ice-route.mjs';
import * as T from 'three';
import {TILE,SEED,WATER,hash,noise,land,renderedHeight,NEAR} from './world.mjs';
const grassColors=['#486e37','#718848','#929b57','#b8aaa0','#536342'].map(s=>new T.Color(s));
const scree=['#7f7660','#a08c67','#464b44','#a18869'].map(s=>new T.Color(s));
const clayMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
function build(label,positions,colors,index){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(index);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.Mesh(g,clayMat);m.name=label;m.receiveShadow=true;return m;
}
export function coverGorgeChunk(cx,cz,n=NEAR,sample=null){
 const P=[],C=[],I=[],x0=cx*TILE,z0=cz*TILE;
 let tufts=0,slabs=0;
 const ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n));
 const add=(x,y,z,c)=>{P.push(x-x0,y,z-z0);C.push(...c.toArray());return P.length/3-1;};
 for(let j=0;j<44;j++)for(let i=0;i<44;i++){
  const a=cx*44+i,b=cz*44+j;
  const x=x0+(i+.10+.80*hash(a,b,SEED+971))*TILE/44,z=z0+(j+.10+.80*hash(a,b,SEED+972))*TILE/44;
  if(opalWaterAt(x,z))continue;
  if(nacreZone(x,z)>.55){const q=nacreLocal(x,z);if(Math.abs(q.v-nacreShore(q.s))<210)continue;}
  const seat=land(x,z),{d,bank,macro}=seat,y=ground(x,z),slope=Math.hypot(ground(x+1.4,z)-y,ground(x,z+1.4)-y)/1.4,
   texture=noise(x*.039,z*.039,SEED+109);
  if(y<WATER+.25||!morrowTarnPlantGround(x,z,y,.61))continue;
  if(iceSurfaceCut(x,z,y))continue;
  if(rainwoodTrailDistance(x,z)<2.68)continue;
  if(slope>.46&&hash(a,b,SEED+973)>.88){
   if(Math.abs(y-seat.y)>.98&&slope>.83)continue;
   const c=scree[Math.floor(hash(a+9,b,SEED+982)*scree.length)],
    r=.22+.85*hash(a,b,SEED+983),h=.14+.42*hash(a,b,SEED+984),ids=[];
   for(let k=0;k<6;k++){
    const t=k*Math.PI/3+.46*hash(a+k,b+7,SEED+979),r0=r*(.72+.47*hash(a+3*k,b,SEED+980));
    const u=x+Math.cos(t)*r0,v=z+Math.sin(t)*r0;
    ids.push(add(u,ground(u,v)-.18,v,c.clone().multiplyScalar(.83+.28*hash(a+k,b,SEED+985))));
   }
   const peak=add(x+.15*r,y+h,z-.13*r,c.clone().multiplyScalar(1.11));
   for(let i=0;i<6;i++)I.push(ids[i],peak,ids[(i+1)%6]);slabs++;
   continue;
  }
  const snow=(macro?.weight??0)>.5&&macro.blend[0]>.40&&y>200;
  const sand=(macro?.weight??0)>.5&&macro.blend[1]>.62;
  if(snow||(sand&&hash(a,b,SEED+997)<.98))continue;
  const fen=(macro?.weight??0)>.5&&macro.blend[2]>.63&&y<WATER+5.5;
  const riverMargin=fen||Math.abs(d-bank)<80;
  if(slope>.53||texture<.28||hash(a,b,SEED+986)<(riverMargin?.21:.49))continue;
  for(let k=0;k<5;k++){
   const u=x+(hash(a+k,b,SEED+987)-.5)*1.83,v=z+(hash(a,b+k,SEED+988)-.5)*1.83;
   if(opalWaterAt(u,v))continue;
   const y0=ground(u,v);if(!morrowTarnPlantGround(u,v,y0,.39))continue;
   const t=hash(a+k,b,SEED+990)*Math.PI*2,xh=Math.cos(t),zh=Math.sin(t);
   const h=(.16+.44*hash(a,b+k,SEED+991))*(fen?2.90:riverMargin?1.21:1),w=.025+.049*hash(a+k,b,SEED+992);
   const c=grassColors[Math.floor(hash(a,b+k,SEED+993)*grassColors.length)];
   const lo=c.clone().multiplyScalar(.69),mid=c.clone().multiplyScalar(.93),hi=c.clone().lerp(grassColors[3],.31);
   const e=add(u-xh*w,y0-.025,v-zh*w,lo),f=add(u+xh*w,y0-.025,v+zh*w,lo);
   const j=add(u-xh*w*.48+.07,y0+h*.66,v-zh*w*.48+.035,mid),k2=add(u+xh*w*.47+.07,y0+h*.66,v+zh*w*.47+.035,mid);
   const top=add(u+.21*xh,y0+h,v+.21*zh,hi);I.push(e,f,j,f,k2,j,j,k2,top);
  }
  tufts++;
 }
 return {mesh:build('Native rooted gorge grasses and scree',P,C,I),tufts,slabs};
}
