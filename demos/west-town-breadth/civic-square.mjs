import * as T from 'three';
import {civicLayout,area} from './civic-paving-layout.mjs';

const rand=k=>{const r=Math.sin(k*83.173+17.27)*31877.31;return r-Math.floor(r);};
const zones=[
 // Separate civic uses by stone size, direction and setting bed rather than by obstacles.
 ['west processional walk',-55.5,-39.65,-3.86,3.86,.51,1.42,'#868277','#645e50',false],
 ['east processional walk',-28.28,-16.45,-3.86,3.86,.51,1.42,'#868277','#645e50',false],
 ['north monument landing',-39.65,-28.28,-6.11,-3.82,.64,1.33,'#a3947b','#696252',true],
 ['south monument landing',-39.65,-28.28,3.82,6.11,.64,1.33,'#a3947b','#696252',true],
 ['north civic shelter court',-52.65,-37.15,-15.08,-8.30,.27,.61,'#7e7a6b','#605749',true],
 ['south civic shelter court',-45.72,-32.65,8.43,15.03,.28,.67,'#807c6e','#5b5548',true],
 ['east waiting apron',-25.35,-16.55,8.46,15.62,.29,.59,'#817468','#5e5448',false],
 ['north vendor apron',-27.22,-20.78,-9.06,-4.25,.30,.68,'#8d8270','#605747',false],
 ['west plinth collar',-39.65,-36.5,-3.82,3.82,.47,.91,'#9a8d76','#615949',true],
 ['east plinth collar',-31.5,-28.28,-3.82,3.82,.47,.91,'#9a8d76','#615949',true],
 ['north plinth collar',-36.5,-31.5,-3.82,-2.51,.42,.85,'#a2947b','#625a4b',false],
 ['south plinth collar',-36.5,-31.5,2.51,3.82,.42,.85,'#a2947b','#625a4b',false],
 ['north board approach',-36.98,-34.99,-16.3,-6.18,.35,.78,'#8d8373','#62594d',true],
];
const material=new T.MeshStandardMaterial({name:'Civic square fitted sedimentary stone and packed joints',vertexColors:true,roughness:.91});
material.customProgramCacheKey=()=> 'civic-square-stone-64b';
material.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 civicSurface;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncivicSurface=position;');
 s.fragmentShader='varying vec3 civicSurface;\n'+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  vec2 p=civicSurface.xz+civicSurface.y*vec2(.38,.63);
  float jitter=sin(p.x*11.9+sin(p.y*10.2)*1.7)*cos(p.y*8.1-sin(p.x*8.3));
  float grain=sin(p.x*105.7+p.y*78.1)*cos(p.x*82.4-p.y*113.0);
  float detail=1.0-smoothstep(.012,.043,max(length(dFdx(p)),length(dFdy(p))));
  float seam=sin(p.y*27.3+p.x*12.81+jitter*2.4);
  float damp=smoothstep(.10,.84,sin(p.x*.55+p.y*.17)*sin(p.y*.62-p.x*.31));
  diffuseColor.rgb*=.965+.088*jitter+.064*seam+.068*grain*detail-.13*damp;
 `);
};

export function fitCivicSquare({scene,base,floorY,newLayout=false}){
 const P=[],C=[],up=new T.Vector3(0,1,0);
 const faces=[],support=[];let missing=0,maxLift=0;
 const pos=(p,color)=>{
  P.push(...p);C.push(color.r,color.g,color.b);
 };
 const tri=(a,b,c,tint)=>{
  const n=new T.Vector3().subVectors(new T.Vector3(...b),new T.Vector3(...a))
     .cross(new T.Vector3().subVectors(new T.Vector3(...c),new T.Vector3(...a)));
  if(n.dot(up)<0)[b,c]=[c,b];
  pos(a,tint);pos(b,tint);pos(c,tint);
 };
 const quad=(a,b,c,d,tint)=>{tri(a,b,c,tint);tri(a,c,d,tint);};
 function patch(rect,color,lift){
  const [x0,x1,z0,z1]=rect;
  const points=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(([x,z])=>{
   const y=floorY(x,z);return y==null?null:[x,y+lift,z];
  });
  if(points.some(p=>!p))return false;
  quad(...points,color);return true;
 }
 for(let i=0;i<zones.length;i++){
  const [id,x0,x1,z0,z1,course,unit,base,bed,rotate]=zones[i];
  const tint=new T.Color(base),mortar=new T.Color(bed),major0=rotate?z0:x0,major1=rotate?z1:x1,minor0=rotate?x0:z0,minor1=rotate?x1:z1;
  const map=(a,b)=>rotate?[b,a]:[a,b];
  let stones=0;
  const plan=newLayout?civicLayout(id,[x0,x1,z0,z1]):null;
  // A segmented bed follows the measured floor, even where underlying original pavers vary.
  for(let z=z0;z<z1-.001;z+=.52)for(let x=x0;x<x1-.001;x+=.52)
   if(!patch([x,Math.min(x+.52,x1),z,Math.min(z+.52,z1)],mortar,.014))missing++;
  if(plan){
   const colors={walk:'#a69b83',edge:'#5a625d',field:'#9b9180',setts:'#777672',court:'#827a68'};
   let planArea=0;
   for(const {poly,stone,tone,id} of plan.cells){
    planArea+=area(poly);
    const c=new T.Color(colors[stone]).multiplyScalar(tone);
    const mid=poly.reduce((p,[x,z])=>[p[0]+x,p[1]+z],[0,0]).map(x=>x/poly.length);
    const height=.028+.007*rand(id+11);
    const yAt=([x,z],lift)=>{const y=floorY(x,z);return y===null?null:[x,y+lift,z];};
    const inset=stone==='edge'?.043:.058;
    const low=poly.map(([x,z])=>yAt([x+(mid[0]-x)*inset*.29,z+(mid[1]-z)*inset*.29],.017));
    const top=poly.map(([x,z])=>yAt([x+(mid[0]-x)*inset,z+(mid[1]-z)*inset],height));
    const ctr=yAt(mid,height+.001);
    if(!ctr||top.some(p=>!p)||low.some(p=>!p)){missing++;continue;}
    for(let k=0;k<poly.length;k++){
     const j=(k+1)%poly.length;
     tri(ctr,top[k],top[j],c.clone().multiplyScalar(.975+.04*rand(id+k*19)));
     quad(top[k],low[k],low[j],top[j],c.clone().multiplyScalar(.68+.16*rand(id+2*k)));
    }
    stones++;maxLift=Math.max(maxLift,height+.001);
    if(stones%31===1)support.push(mid);
   }
   faces.push({id,bounds:[x0,x1,z0,z1],stones,layout:plan.kind,coverage:+(planArea/((x1-x0)*(z1-z0))).toFixed(4)});
   continue;
  }
  for(let b=minor0,row=0;b<minor1-.085;row++){
   const edge=row===0||minor1-b<course*1.25;
   const bend=Math.min(minor1,b+(edge?course*.61:course*(.91+.18*rand(978*i+33*row))));
   for(let a=major0,j=0;a<major1-.065;j++){
    const seed=6031*i+151*row+17*j;
    const end=Math.min(major1,a+unit*(j===0&&row%2?.52:.69+.66*rand(seed+3)));
    const gap=.005+.005*rand(seed+7);
    const [u0,u1,v0,v1]=[a+gap,end-gap,b+gap,bend-gap];
    if(u1-u0<.062||v1-v0<.052){a=end;continue;}
    const e=Math.min(.058,.19*(u1-u0),.19*(v1-v0));
    const outline=[[u0+e,v0],[u1-e*.8,v0],[u1,v0+e*.81],[u1,v1-e],[u1-e,v1],[u0+e*.71,v1],[u0,v1-e],[u0,v0+e]];
    const mid=[(u0+u1)/2,(v0+v1)/2];
    const yAt=([u,v],lift)=>{
     const [x,z]=map(u,v),y=floorY(x,z);
     return y===null?null:[x,y+lift,z];
    };
    const lift=.031+.012*rand(seed+10),center=yAt(mid,lift);
    const low=outline.map(uv=>yAt(uv,.018));
    const top=outline.map(uv=>yAt(uv.map((n,k)=>n+(mid[k]-n)*.044),lift));
    if(!center||top.some(p=>!p)||low.some(p=>!p)){missing++;a=end;continue;}
    const col=tint.clone().multiplyScalar((edge?.87:1)*(.81+.31*rand(seed+12)));
    if(i!==0&&i!==1)col.lerp(new T.Color('#898374'),rand(seed+15)*.20);
    for(let k=0;k<8;k++){
     const l=(k+1)%8;
     tri(center,top[k],top[l],col.clone().multiplyScalar(.972+.055*rand(seed+21+k)));
     quad(top[k],low[k],low[l],top[l],col.clone().multiplyScalar(.70+.15*rand(seed+41+k)));
    }
    stones++;maxLift=Math.max(maxLift,lift);
    if(j%5===1&&row%4===0)support.push(map(...mid));
    a=end;
   }
   b=bend;
  }
  faces.push({id,bounds:[x0,x1,z0,z1],stones});
 }
 const groundTriangles=P.length/9;
 // Replace only the flat stone render primitive. Neither the signature
 // obelisk above it nor the gameplay collision/interaction is changed.
 let donor=null;
 base.traverse(o=>{
  if(o.isMesh&&/W0b stone$/i.test(o.material?.name??'')&&(/obelisk/i.test(o.name)||/obelisk/i.test(o.parent?.name??'')))donor=o;
 });
 if(!donor){
  base.traverse(o=>{
   if(!o.isMesh)return;
   const b=o.geometry.boundingBox??(o.geometry.computeBoundingBox(),o.geometry.boundingBox);
   if(Math.abs(b.min.x+36.5)<.002&&Math.abs(b.max.x+31.5)<.002&&Math.abs(b.max.y-1.3)<.002)donor=o;
  });
 }
 if(!donor)throw Error('Missing exact plaza plinth render primitive');
 const plinthBounds=new T.Box3().setFromObject(donor,true);
 if(plinthBounds.min.distanceTo(new T.Vector3(-36.5,0,-2.5))>.015||plinthBounds.max.distanceTo(new T.Vector3(-31.5,1.3,2.5))>.015)
  throw Error('Plinth donor bounds shifted');
 const blocks=new T.Color('#847962'),joint=new T.Color('#4f4b3d'),cap=new T.Color('#a5987e');
 const raw=(a,b,c,tint)=>{pos(a,tint);pos(b,tint);pos(c,tint);};
 const bevelStep=(size,h0,h1,tip,col)=>{
  function ring(y,r){
   const a=r-tip;
   return [[-a,-r],[a,-r],[r,-a],[r,a],[a,r],[-a,r],[-r,a],[-r,-a]].map(([x,z])=>[x-34,y,z]);
  }
  const low=ring(h0,size),high=ring(h1,size-.012);
  for(let j=0;j<8;j++){
   const k=(j+1)%8;
   raw(low[j],high[j],high[k],col);raw(low[j],high[k],low[k],col);
   tri([-34,h1,0],high[j],high[k],col);
  }
 };
 bevelStep(2.495,0,.235,.10,blocks);
 bevelStep(2.405,.235,1.19,.12,joint);
 bevelStep(2.465,1.19,1.30,.12,cap);
 let ashlar=0;
 for(let face=0;face<4;face++){
  const ang=face*Math.PI*.5;
  const M=new T.Matrix4().makeRotationY(ang).setPosition(-34,0,0);
  const t=(u,y,v)=>new T.Vector3(u,y,v).applyMatrix4(M).toArray();
  for(let row=0;row<3;row++){
   const bottom=.239+.31*row,top=bottom+.295;
   for(let x=-2.29,j=0;x<2.29-.10;j++){
    const k=face*199+row*61+j*7,end=Math.min(2.29,x+(j===0&&row%2?.38:.56+.38*rand(k)));
    if(end-x<.09)break;
    const bevel=.042;
    const outline=[[x+bevel,bottom],[end-bevel,bottom],[end,bottom+bevel],[end,top-bevel],[end-bevel,top],[x+bevel,top],[x,top-bevel],[x,bottom+bevel]];
    const color=blocks.clone().multiplyScalar(.80+.37*rand(k+15)),mid=t((x+end)*.5,(bottom+top)*.5,2.467);
    const out=outline.map(([u,y])=>t(u,y,2.405));
    const inr=outline.map(([u,y])=>t(u+(x+end-2*u)*.021,y+(top+bottom-2*y)*.031,2.453+.019*rand(k+41)));
    for(let a=0;a<8;a++){
     let b=(a+1)%8;
     raw(mid,inr[a],inr[b],color);
     raw(inr[a],out[a],out[b],color.clone().multiplyScalar(.79));
     raw(inr[a],out[b],inr[b],color.clone().multiplyScalar(.79));
    }
    ashlar++;x=end+.015;
   }
  }
 }
 donor.visible=false;
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(P,3));
 g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();
 const mesh=new T.Mesh(g,material);
 mesh.name='Fitted civic paving and four-sided stone plinth';mesh.receiveShadow=true;
 // Keep the underlying authoritative traversal and interaction meshes untouched.
 scene.add(mesh);scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
 let checked=0;
 for(const [x,z] of support){
  const y=floorY(x,z);ray.set(new T.Vector3(x,.63,z),down);
  const hit=ray.intersectObject(mesh,false)[0];
  if(!hit||hit.point.y<y+.008||hit.point.y>y+.049)throw new Error('Civic paving lift outside visual tolerance');
  checked++;
 }
 return {visualOnly:true,planBounds:[-56,-16,-20,20],faces,ashlar,plinthBounds:[plinthBounds.min.toArray(),plinthBounds.max.toArray()],groundTriangles,missing,checked,maxLift:Number(maxLift.toFixed(4)),triangles:P.length/9,draws:1};
}
