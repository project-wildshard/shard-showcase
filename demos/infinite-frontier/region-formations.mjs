import {frostglassZone} from './frostglass-inlet-field.mjs';
import {thunderRockDescriptor,appendThunderglassFaultRock} from './thunderglass-fault-rocks.mjs';
import {morrowZone} from './morrowpine-basin-field.mjs';
import {nacreZone} from './nacre-sound-field.mjs';
import {veilZone} from './veilbreak-field.mjs';
import {opalWaterAt} from './opal-terraces.mjs';
import {addCloudSchist,cloudSchistSite} from './cloudroot-schist.mjs';
import {glassCoilLocal} from './glasscoil-caldera.mjs';
import {glassArcAxis} from './glasscoil-volcanic-arc.mjs';
import {cinderwayNear} from './arc-cinderway.mjs';
import {fernTrailNear} from './fernreach-high-route.mjs';
import {fernLocal,fernValleyCentre} from './fernreach-fall-line.mjs';
import {ivoryTalusStyle} from './ivory-talus-field.mjs';
import {iceSurfaceCut} from './highfold-ice-route.mjs';
import * as T from 'three';
import {TILE,SEED,hash,noise,land,renderedHeight} from './world.mjs';
import {climate} from './frontier-climate.mjs';
const colors=[new T.Color('#a36342'),new T.Color('#b68a60'),new T.Color('#b6956f'),new T.Color('#987056'),new T.Color('#8e7358')];
const chalk=['#9f9280','#a9a290','#c7bda4','#aea89c','#d0c5ac'].map(x=>new T.Color(x));
const frost=[new T.Color('#8f999d'),new T.Color('#bdc4c1'),new T.Color('#798388')],green=[new T.Color('#64664f'),new T.Color('#767b60'),new T.Color('#9e9170')];
const shale=['#303936','#4c5550','#5b635b','#5e6255','#394640'].map(x=>new T.Color(x));
const MATH_TAU=2*Math.PI;
const arcRock=['#4c5154','#64615a','#837057','#4f605b','#353e46','#8c7658'].map(x=>new T.Color(x));
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
export function makeRegionFormations(cx,cz,n,sample=null){
 const ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n));
 const px=cx*TILE,pz=cz*TILE,ps=[],co=[],ix=[];
 let hoodoos=0,moraines=0,karst=0,ivoryTalus=0,fernShale=0,arcOutcrops=0,cloudSchist=0,thunderSlate=0;
 for(let r=0;r<6;r++)for(let q=0;q<6;q++){
  const D=cx*6+q,Z=cz*6+r,s=hash(D,Z,SEED+271);
  const x=px+(q+.09+.83*hash(D,Z,SEED+273))*TILE/6,z=pz+(r+.10+.80*hash(D,Z,SEED+274))*TILE/6;
  if(frostglassZone(x,z)>.52||Math.hypot(x+160,z+345)<1500||opalWaterAt(x,z)||veilZone(x,z)>.42||nacreZone(x,z)>.55||morrowZone(x,z)>.50)continue;
  const relief=land(x,z),c=climate(x,z,relief),y=ground(x,z);
  if(y<11||Math.abs(relief.y-y)>8.9)continue;
  if(iceSurfaceCut(x,z,y))continue;
  const delta=Math.max(...[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>Math.abs(y-ground(x+a*3,z+b*3))));
  if(delta>3.45)continue;
  const slate=thunderRockDescriptor({x,z,cx:px,cz:pz,ground,id:D,tileZ:Z});
  if(slate){
   if(slate.eligible){appendThunderglassFaultRock({P:ps,C:co,I:ix,cx:px,cz:pz,ground,root:slate});thunderSlate++;}
   continue;
  }
  const arc=glassCoilLocal(x,z),spread=arc.v-glassArcAxis(arc.u);
  const schist=cloudSchistSite(arc.u,arc.v,s);
  if(schist){
   if(schist.eligible&&x-px>17&&px+TILE-x>17&&z-pz>17&&pz+TILE-z>17){
    addCloudSchist({P:ps,C:co,I:ix,x,z,cx:px,cz:pz,h:y,ground,d:D,zid:Z,riparian:schist.riparian});cloudSchist++;
   }
   continue;
  }
  if(arc.u>7600&&arc.u<69200&&Math.abs(spread)<18300){
   // Replace unrelated chalk spires with weathered plates on both limbs of
   // the volcanic arc. They don't bleed into the actual graded footpaths.
   if(s<.56||(cinderwayNear(arc.u,arc.v)?.distance??Infinity)<17)continue;
   if(Math.hypot((arc.u-17198)*.8,arc.v-5867)<103||
      Math.hypot(arc.u-19912,arc.v-5791)<112||
      Math.hypot(arc.u-25338,arc.v-4528)<89)continue;
   const rand=hash(D,Z,SEED+771921),w=1.5+12.5*rand**1.8,l=w*(.31+.31*s),
    theta=.47+.77*Math.sin(spread*.00048)+.39*hash(Z,D,SEED+77123),ct=Math.cos(theta),st=Math.sin(theta);
   if(x-px<w+2||px+TILE-x<w+2||z-pz<w+2||pz+TILE-z<w+2)continue;
   const height=.8+8.75*rand*rand, pieces=2+Math.floor(s*3),sides=9;
   for(let bed=0;bed<pieces;bed++){
    const n=ps.length/3,sz=1-bed*.181;
    for(let row=0;row<3;row++)for(let k=0;k<sides;k++){
     const a=MATH_TAU*k/sides+.048*bed,fr=.73+.28*hash(D+k,Z+bed,SEED+77129);
     const t=row/2,bevel=row===2?.81:1,dx=w*sz*fr*Math.cos(a)*bevel,dz=l*sz*fr*Math.sin(a)*bevel,
      X=x+dx*ct-dz*st+bed*.41*ct,Z0=z+dx*st+dz*ct+bed*.41*st;
     const Y=row===0&&bed===0?ground(X,Z0)-.26:y+height*(bed+t)/(pieces+1)+dx*.11-dz*.07;
     ps.push(X-px,Y,Z0-pz);const ink=arcRock[(bed+row+(D&1))%arcRock.length].clone().multiplyScalar(.81+.29*hash(D+k,Z+row,SEED+27127));
     co.push(...ink.toArray());
     if(row){const i=n+row*sides+k,j=n+row*sides+(k+1)%sides;ix.push(i-sides,j-sides,i,i,j-sides,j);}
    }
    const crown=ps.length/3;
    ps.push(x-px+bed*.41*ct,y+height*(bed+1)/(pieces+1)+.025,z-pz+bed*.41*st);co.push(...arcRock[(bed+2)%arcRock.length].toArray());
    for(let k=0;k<sides;k++)ix.push(n+2*sides+k,n+2*sides+(k+1)%sides,crown);
   }
   arcOutcrops++;continue;
  }
  const basin=fernLocal(x,z),off=basin.u-fernValleyCentre(basin.v);
  if(Math.abs(basin.u)<1900&&Math.abs(basin.v)<2140){
   // Wetter rock breaks parallel to the bank, as thin sheets rather than
   // tall ochre pinnacles. No new obstacles on the checked creek routes.
   if(Math.abs(off)<82||Math.abs(off)>578||s<.55)continue;
   if((fernTrailNear(basin.u,basin.v)?.d??Infinity)<23)continue;
   const random=hash(D,Z,SEED+38671);
   const extent=3.5+13*random**1.7, depth=extent*(.30+.25*s);
   if(x-px<extent+2||px+TILE-x<extent+2||z-pz<extent+2||pz+TILE-z<extent+2)continue;
   const axis=1.21+.28*Math.sin(basin.v/116)+.17*(s-.5), cs=Math.cos(axis),sn=Math.sin(axis);
   const shelves=2+Math.floor(random*3),sections=10;
   for(let bed=0;bed<shelves;bed++){
    const base=ps.length/3,size=1-bed*.134;
    for(let row=0;row<3;row++)for(let k=0;k<sections;k++){
     const th=k*Math.PI*2/sections,edge=.77+.23*hash(D+k,Z+bed,SEED+38672);
     const t=row/2, A=extent*size*edge*Math.cos(th),B=depth*size*edge*Math.sin(th);
     const bevel=row===0?1.:row===1?.985:.86;
     const X=x+bevel*(A*cs-B*sn)+bed*.48*sn,Z0=z+bevel*(A*sn+B*cs)-bed*.48*cs;
     const hh=(row===0&&bed===0)?ground(X,Z0)-.24:y+(.22+.83*random)*(bed+t)+A*.058-B*.055;
     ps.push(X-px,hh,Z0-pz);
     const tint=shale[(bed+(row===1?0:2)+(D&1))%shale.length].clone()
       .multiplyScalar(.89+.24*hash(D+k,Z+row,SEED+38673));
     for(const value of tint.toArray())co.push(value);
     if(row){
      const a=base+row*sections+k,b=base+row*sections+(k+1)%sections;
      ix.push(a-sections,b-sections,a,a,b-sections,b);
     }
    }
    const m=ps.length/3;ps.push(x-px+bed*.48*sn,y+(.22+.83*random)*(bed+1.04),z-pz-bed*.48*cs);
    co.push(...shale[(bed+2)%shale.length].toArray());
    for(let k=0;k<sections;k++)ix.push(base+2*sections+k,base+2*sections+(k+1)%sections,m);
   }
   fernShale++;continue;
  }
  const talus=ivoryTalusStyle(x,z);
  if(talus){
   if(!talus.want||s<.39)continue;
   const choose=hash(D,Z,SEED+572821),width=2.65+12.5*choose*choose,H=(.87+4.5*choose)*(.55+.45*s);
   if(x-px<width+1||px+TILE-x<width+1||z-pz<width+1||pz+TILE-z<width+1)continue;
   const theta=.95*Math.sign(talus.u)+.52*hash(Z,D,SEED+572822),coo=Math.cos(theta),sii=Math.sin(theta);
   const at=ps.length/3,sides=11,L=[[0,1],[.16,.99],[.26,.90],[.61,.86],[.84,.73],[1,.33]];
   for(let l=0;l<L.length;l++)for(let k=0;k<sides;k++){
    const [w,f]=L[l],a=k/sides*Math.PI*2+.048*l,rr=(.78+.33*hash(D+k,Z,SEED+572826))*width*f;
    const rX=Math.cos(a)*rr,rZ=Math.sin(a)*rr*.51;
    const X=x+rX*coo-rZ*sii+Math.sign(talus.u)*w*width*.29,Z0=z+rX*sii+rZ*coo;
    const y0=l?y-.52+H*w+Math.cos(a)*.38*H*w:ground(X,Z0)-.28;
    ps.push(X-px,y0,Z0-pz);
    const tint=chalk[(l+(D&1))%chalk.length].clone().multiplyScalar(.82+.26*hash(D+k,Z+l,SEED+572828));
    co.push(...tint.toArray());
    if(l){
     const i=at+l*sides+k,j=at+l*sides+(k+1)%sides;
     ix.push(i-sides,j-sides,i,i,j-sides,j);
    }
   }
   const center=ps.length/3;ps.push(x-px+Math.sign(talus.u)*width*.25,y-.37+H,z-pz);
   co.push(...chalk[2].toArray());
   for(let k=0;k<sides;k++)ix.push(at+(L.length-1)*sides+k,at+(L.length-1)*sides+(k+1)%sides,center);
   ivoryTalus++;continue;
  }
  const red=c.w[1]>.34&&s>.53,ice=c.w[0]>.48&&s>.82,wet=c.w[2]>.62&&s>.83;
  if(!red&&!ice&&!wet)continue;
  const noise0=noise(x*.0039,z*.0041,SEED+278),f=hash(D,Z,SEED+290);
  const h=red?4.2+17*f**1.75:ice?1.6+4.9*f:5.2+12*f**1.18;
  const w=red?2.3+3.55*noise0:ice?4.5+5*f:2.3+3.89*noise0;
  const step=red?[[0,1],[.12,.85],[.35,.70],[.46,.62],[.53,.79],[.61,.78],[.66,.55],[.84,.39],[.91,.52],[.98,.45],[1,.07]]:
   ice?[[0,1],[.18,.98],[.51,.68],[.76,.44],[1,.06]]:
   [[0,1],[.14,.86],[.47,.69],[.71,.56],[.86,.5],[1,.08]];
  const piles=red?(f>.7?3:2):1;
  for(let v=0;v<piles;v++){
   const size=1.-.23*v,rotation=hash(D+v,Z,SEED+298)*Math.PI*2;
   const dx=v*w*.93*Math.cos(rotation),dz=v*w*.93*Math.sin(rotation);
   const u=x+dx,j=z+dz;
   if(u<px+2||u>px+TILE-2||j<pz+2||j>pz+TILE-2)continue;
   const base=ground(u,j)-Math.min(2.4,w*.49);
   if(Math.abs(base-y)>5.2)continue;
   const at=ps.length/3,sides=red?12:10;
   for(const [a,[t,factor]] of step.entries())for(let k=0;k<sides;k++){
    const th=k/sides*Math.PI*2+rotation+.09*t,fr=.79+.42*hash(D+k,Z+v,SEED+285);
    const nick=1.-.33*Math.max(0,Math.cos(th+(D%17)*.37))*Math.sin(t*Math.PI)**2;
    const wi=w*factor*size*fr*nick;
    const lean=(hash(D+v,Z,SEED+311)-.5)*w*t*t*2.5;
    ps.push(u-px+wi*Math.cos(th)+lean,base+t*h*size+.38*t*Math.sin(th*3.1+v)+.26*t*Math.cos(th*1.3+r),j-pz+wi*Math.sin(th)*(ice?.69:.89)+lean*.57);
    const family=red?colors:ice?frost:green,cl=family[(red?a:k+2*a)%family.length].clone();
    const rift=.83+.29*hash(D+k,Z+a,SEED+313);
    co.push(...cl.multiplyScalar(rift).toArray());
    if(a){
     const f=at+a*sides+k,g=at+a*sides+(k+1)%sides;ix.push(f-sides,g-sides,f,f,g-sides,g);
    }
   }
   if(red)hoodoos++;else if(ice)moraines++;else karst++;
  }
 }
 if(!ix.length)return null;
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ps,3)).setAttribute('color',new T.Float32BufferAttribute(co,3)).setIndex(ix);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mesh=new T.Mesh(g,mat);mesh.name='Geology · layered hoodoos, glacial scree, rainwood karst';mesh.receiveShadow=true;
 return {mesh,hoodoos,moraines,karst,ivoryTalus,fernShale,arcOutcrops,cloudSchist,thunderSlate};
}
