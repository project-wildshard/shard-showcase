import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';
import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {UPPER_THRESHOLD} from './frostglass-coldwater-threshold.mjs';
const h=(a,b)=>{const u=Math.sin(a*51.326+b*68.1361)*48761.93;return u-Math.floor(u);};
const C=x=>new T.Color(x),slates=['#64807a','#777a70','#979284','#a39a89','#72766a','#696e60','#8a826e'].map(C);
const START=139,END=223;
const point=(along,across)=>{
 const p=coldwaterStep(along),a=coldwaterStep(along-.35),b=coldwaterStep(along+.35);
 const x=b.x-a.x,z=b.z-a.z,k=1/Math.hypot(x,z),u=p.x+across*z*k,v=p.z-across*x*k;
 return {x:u,y:groundAtWalk(u,v),z:v};
};
export function thresholdSettsNear(x,z){return Math.hypot(x-UPPER_THRESHOLD.x,z-UPPER_THRESHOLD.z)<560;}
export function buildThresholdSetts(){
 const root=new T.Group(),pos=[],cl=[],verts=[];
 root.position.set(UPPER_THRESHOLD.x,0,UPPER_THRESHOLD.z);
 let stones=0,verges=0,plants=0;
 const put=(p,y)=>[p.x-UPPER_THRESHOLD.x,p.y+y,p.z-UPPER_THRESHOLD.z];
 const face=(a,b,c,t)=>{for(const p of [a,b,c]){pos.push(...p);cl.push(...t.toArray());}};
 const fern=(a,b,c,t)=>{for(const p of [a,b,c])verts.push(p,t);};
 for(let line=0;line<7;line++){
  let a=START-.62*line;
  const edge=line===0||line===6;
  const centre=(line-3)*.742;
  for(let j=0;a<END;j++){
   const l=(edge?.62:.47)+(edge?.33:.69)*h(line+3,j),w=(edge?.63:.63)+.08*h(j+7,line+79),s0=h(j,line+23);
   const along=a+l*.50,across=centre+.078*Math.sin(along*.083+line)+.053*(s0-.5);
   const z0=a+.038,z1=a+l-.046,w0=across-w*.51,w1=across+w*.50;
   const outline=[
    [z0+.115*l,w0],[z1-.10*l,w0+.013],[z1,w0+.075*w],
    [z1-.024*l,w1-.14*w],[z1-.14*l,w1],[z0+.148*l,w1+.009],
    [z0,w1-.201*w],[z0+.009*l,w0+.138*w]
   ];
   const ring=outline.map(([z,w],i)=>put(point(z,w),.018+.012*h(j+i,70+line)));
   const kernel=put(point(along,across),.038+.010*s0);
   const tint=slates[(j+line*3)%slates.length].clone().multiplyScalar(.89+.19*s0);
   const lower=ring.map(p=>[p[0],p[1]-(edge?.072:.052),p[2]]);
   for(let i=0;i<ring.length;i++){
    const k=(i+1)%ring.length;
    face(ring[i],ring[k],kernel,tint.clone().multiplyScalar(.91+.16*h(i+j,line)));
    face(lower[i],lower[k],ring[i],tint.clone().multiplyScalar(.69));
    face(ring[i],lower[k],ring[k],tint.clone().multiplyScalar(.75));
   }
   if(edge)verges++;else stones++;
   a+=l;
  }
 }
 for(const s of [-1,1])for(let j=0;j<117;j++){
  const along=START+.35+j*.73+(h(s,j)-.5)*.24,across=s*(3.12+h(j,s+25)*.91);
  if(h(j+1,s)>.56)continue;
  for(let k=0;k<9;k++){
   const a=along+(h(j,k+1)-.5)*.6,b=across+(h(k,j+49)-.5)*.62,p=point(a,b),v=put(p,-.024);
   const n=h(k+5,j),H=.105+.19*n,t=.032+.043*h(j+7,k);
   const c=C('#434f30').lerp(C('#8c9060'),.33+.50*n);
   const v1=[v[0]-t,v[1],v[2]],v2=[v[0]+t,v[1],v[2]];
   const v3=[v[0]+.065*n,v[1]+H,v[2]-.093];
   fern(v1,v2,v3,c);
  }
  plants++;
 }
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(cl,3));geom.computeVertexNormals();geom.computeBoundingSphere();
 const mat=coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide}),{weight:.66});
 const m=new T.Mesh(geom,mat);m.receiveShadow=true;root.add(m);
 const plant=new T.BufferGeometry();
 const flatP=[],flatC=[];for(let i=0;i<verts.length;i+=2){flatP.push(...verts[i]);flatC.push(...verts[i+1].toArray());}
 plant.setAttribute('position',new T.Float32BufferAttribute(flatP,3));plant.setAttribute('color',new T.Float32BufferAttribute(flatC,3));plant.computeVertexNormals();plant.computeBoundingSphere();
 const grow=new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide});
 const greens=new T.Mesh(plant,grow);root.add(greens);
 return {root,receipt:{stones,verges,plants,metres:END-START,draws:2},dispose(){[geom,mat,plant,grow].forEach(a=>a.dispose());}};
}
