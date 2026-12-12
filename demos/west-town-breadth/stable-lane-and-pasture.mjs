import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x),L=T.MathUtils.lerp,S=T.MathUtils.smoothstep;
const R=k=>{const x=Math.sin(k*113.77+.419)*19931.43;return x-Math.floor(x);};
const z0=-44.05,x0=-35.04, left=-7.43,right=7.36;
const oak=C('#675743'), aged=C('#4c4a3a'),roof=C('#53635d'),edge=C('#9a8866'),stone=C('#9b947e');

export function buildStableLaneLoft({scene,base,floorY}){
 const ds=drafter(),mounts=[],native=[];base.traverse(o=>{if(o.isMesh&&/LOT_22_house|Stable_lime_plaster/i.test(o.name))native.push(o);});
 const ray=new T.Raycaster(), root=new T.Group(),mat=new T.Matrix4().makeTranslation(x0,0,z0);
 root.name='Paired cantilevered Stable Lane hay lofts';
 for(const end of [-1,1])for(const offset of [-.91,.86]){
  const z=z0+offset;
  ray.set(V(-36,4.72,z),V(end,0,0));ray.far=8.21;
  const hit=ray.intersectObjects(native,false)[0];
  const edge=end<0?-42.4:-27.85;
  if(!hit||Math.abs(hit.point.x-edge)>.265)throw Error('Stable loft footing does not contact original wall '+[end,offset,hit?.point.x]);
  const ground=floorY(hit.point.x-end*.36,z);
  if(ground===null)throw Error('Stable loft bearing has no original street footing');
  mounts.push({end,z:offset,wall:hit.point.x,name:hit.object.name,ground});
 }
 let height=Infinity, slates=0;
 const append=(m,g,c,k)=>{
  g.computeBoundingBox();
  const b=g.boundingBox;
  if(b.min.x<5.04&&b.max.x> -6.95){
   const ps=g.attributes.position;
   for(let j=0;j<ps.count;j++)if(ps.getX(j)>-6.95&&ps.getX(j)<5.04){
    height=Math.min(height,ps.getY(j));if(ps.getY(j)<4.47)throw Error('Loft breaches carriage clearance');
   }
  }
  ds.add(m,g,c,mat,.019,k);
 };
 const board=(m,p,a,b,c,k)=>append(m,prism(p,Math.min(a,b),Math.max(a,b)),c,k);
 const box=(m,w,h,z,x,y,z0,c,k)=>append(m,new T.BoxGeometry(w,h,z).translate(x,y,z0),c,k);
 const beam=(m,a,b,w,deep,c,k)=>{
  const A=V(...a),B=V(...b),n=B.clone().sub(A);
  append(m,new T.BoxGeometry(w,n.length(),deep).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),n.normalize())).translate(...A.lerp(B,.5).toArray()),c,k);
 };
 // The middle stays open: from the gate the civic obelisk is a useful
 // destination marker, not something to hide behind a single long beam.
 const wings=[{a:left,b:-2.40,end:-1,peak:7.65},{a:2.25,b:right,end:1,peak:7.26}];
 for(const {a,b,end,peak} of wings){
  const span=b-a,tip=end<0?b:a,wall=end<0?a:b;
  const u=x=>Math.abs(x-wall)/span;
  const under=x=>4.55+.69*u(x)**1.55;
  const lower=Array.from({length:24},(_,j)=>{const x=L(a,b,j/23);return [x,under(x)];});
  board('oak',[...lower,[b,5.70],[a,5.70]],-1.22,1.22,oak,21+end);
  const openings=[[-.23,.23],[-.72,-.31]].map(([l,r])=>[(a+b)*.5+l*span*.53,(a+b)*.5+r*span*.53]);
  const cap=peak-.91;
  // Draw the bearing web down to the measured wall, visible below the
  // outboard box. The apron under it remains open on the native road.
  for(const t of [-1,1]){
   const z=t*1.04,inner=wall+(tip-wall)*.53,foot=wall-end*.075;
   box('oak',.210,1.11,.239,foot,4.56,z,aged,77+t+end);
   const knee=end<0?wall+.34:wall-.45;
   beam('oak',[foot,4.36,z],[knee,4.70,z],.234,.212,oak,81+t+end);
   beam('oak',[knee,4.70,z],[inner,under(inner)+.023,z],.202,.215,oak,82+t+end);
   box('iron',.095,.263,.239,foot,4.37,z,edge.clone().multiplyScalar(.62),133+t+end);
  }
  const back=wall+end*.23,braceSpace=Math.abs(back-wall)+.85;
  if(end>0){
   // The actual stable is low along this wall. Show a timber weathered
   // bearing curb embedded into its roof edge to avoid a floating loft.
   box('oak',braceSpace,1.08,2.41,wall+.49,5.39,0,aged,109);
   for(const z of [-.86,0,.86])box('oak',1.26,.142,.130,wall+.42,5.95,z,oak,98+z);
  }
  for(const s of [-1,1]){
   const z=s*1.233;
   const shape=new T.Shape([[a,5.68],[a,cap],[b,cap],[b,5.68]].map(q=>new T.Vector2(...q)));
   for(const [l,r] of openings)shape.holes.push(new T.Path([[l,5.854],[r,5.854],[r,cap-.148],[l,cap-.148]].map(q=>new T.Vector2(...q))));
   append('oak',new T.ExtrudeGeometry(shape,{depth:.073,bevelEnabled:false}).translate(0,0,z-(s>0?.072:0)),aged,39+s+end);
   for(let j=0;j<19;j++){
    const x=L(a+.011,b-.016,j/19),xx=L(a+.011,b-.016,(j+1)/19)-.011,k=j*73+s+end*17;
    const cut=openings.some(([l,r])=>x<r+.025&&xx>l-.025);
    const wood=oak.clone().lerp(aged,.08+.31*R(k)).multiplyScalar(.85+.28*R(k+85));
    for(const [y,top] of cut?[[5.68,5.835],[cap-.128,cap+.031]]:[[5.68,cap+.031]])
     board('oak',[[x,y+.013],[xx,y],[xx-.008,top],[x+.011,top-.012]],z,z+s*.038,wood,k);
   }
   for(const [l,r] of openings){
    box('oak',r-l,.66,.05,(l+r)*.5,(5.854+cap-.148)*.5,z-s*.169,aged.clone().multiplyScalar(.61),91+s);
    for(let j=0;j<4;j++){
     const y=L(5.879,cap-.184,j/3);
     beam('oak',[l+.027,y,z-s*.034],[r-.027,y+.010,z-s*.034],.048,.083,oak.clone().multiplyScalar(.81+.26*R(j+s+end)),81+j);
    }
    box('oak',r-l+.115,.091,.159,(l+r)*.5,5.840,z+s*.021,edge.clone().multiplyScalar(.73),33+s);
   }
   const back=wall+(tip-wall)*.147,brace=wall+(tip-wall)*.78;
   beam('oak',[back,under(back)+.06,s*1.07],[brace,5.54,s*1.113],.197,.205,edge.clone().multiplyScalar(.83),11+end+s);
   box('oak',span,.109,.135,(a+b)*.5,5.685,z+s*.038,oak,83+s);
   box('oak',.146,cap-5.653,.127,tip-end*.038,(5.68+cap)*.5,z+s*.013,oak,22+s);
  }
  append('oak',prism([[-1.223,5.70],[-1.223,cap],[1.223,cap],[1.223,5.70]],-.038,.022).rotateY(Math.PI*.5).translate(tip,0,0),aged,121+end);
  // Tapered upturned slate tips and rounded hipped edges, not a flat box.
  const y=(x,z)=>{
   const w=1.58,t=Math.abs(z)/w,hip=S(u(x),.73,1.009);
   return cap+.089+(.894-.81*hip)*Math.max(0,1-t**.91)+.074*t*t*hip;
  };
  // Closing fascia under the hipped covering prevents a bright air gap.
  box('oak',span+.066,.142,2.596,(a+b)*.5,cap+.065,0,aged,63+end);
  for(const side of [-1,1]){
   for(let row=0;row<6;row++)for(let j=0;j<17;j++){
    const x=L(a-.045,b+.045,j/17)+.005,xx=L(a-.045,b+.045,(j+1)/17)-.005;
    const z=side*1.58*row/6,zz=side*1.58*Math.min(1,(row+1.27)/6);
    const q=[[x,y(x,z)+.016,z],[xx,y(xx,z)+.016,z],[x,y(x,zz)+.024,zz],[xx,y(xx,zz)+.024,zz]];
    append('tile',surf(q.flat(),side>0?[0,2,1,1,2,3]:[0,1,2,1,3,2]),roof.clone().multiplyScalar(.82+.30*R(j*71+row*701+side+end)),j*11+row);
    slates++;
   }
   for(let j=0;j<11;j++){
    const x=L(a-.04,b+.04,j/11),xx=L(a-.04,b+.04,(j+1)/11),z=side*1.577;
    beam('oak',[x,y(x,z)-.031,z],[xx,y(xx,z)-.031,z],.104,.112,aged,71+j);
   }
  }
  for(let j=0;j<13;j++){
   const x=L(a,b,j/13),xx=L(a,b,(j+1)/13);
   beam('tile',[x,y(x,0)+.043,0],[xx,y(xx,0)+.041,0],.095,.116,roof,31+j);
  }
 }
 const batches=ds.attach(root);scene.add(root);
 return {mounts,skySlot:4.65,lowestNewHeadroom:height,slates,batches,noNewStreetPosts:true,originalCollisionUnchanged:true};
}

const banks=[
 {id:'west pasture hollow',s:-1,a:74.2,b:105.5,lip:6.47,width:6.0,rise:2.16,phase:.39},
 {id:'east pasture bend',s:1,a:77.1,b:108.3,lip:7.10,width:7.2,rise:1.51,phase:2.97},
];
const midpoint=z=>L(-36,-38,S(-z,71,82));
export function shapeStablePasture({scene,base,floorY}){
 const root=new T.Group(),reports=[],terrain=[],ray=new T.Raycaster();
 root.name='Stable paddock scalloped turf banks beyond the hoof track';
 base.traverse(o=>{if(o.isMesh&&/Paddock.central.route|Stable.to.paddock.approach|fence|training|course|station/i.test(o.name))terrain.push([o,new T.Box3().setFromObject(o,true)]);});
 for(const q of banks){
  const P=[],colors=[],I=[],seat=[],nx=23,nz=66,grass=C('#7b8455'),loam=C('#827853'),chalk=C('#a69a7c');
  let max=0,min=Infinity,blocked=0;
  for(let j=0;j<=nz;j++)for(let k=0;k<=nx;k++){
   const t=j/nz,u=k/nx,z=-L(q.a,q.b,t),inner=q.lip+.40*Math.sin(t*7.6+q.phase)+.22*Math.sin(t*19.);
   const x=midpoint(z)+q.s*(inner+u*q.width*(.84+.16*Math.cos(t*5+q.phase)));
   const ground=floorY(x,z);
   const hit=terrain.filter(([_,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o);
   ray.set(V(x,2.7,z),V(0,-1,0));ray.far=2.72;
   const noTrack=ray.intersectObjects(hit,false).length===0;
   const ok=ground!==null&&ground>=-.11&&ground<=.055&&noTrack;
   if(!ok)blocked++;
   const edgeRise=S(u,.01,.37)*(1-S(u,.57,1));
   const fade=S(t,0,.21)*(1-S(t,.74,1));
   const amplitude=.63+.29*Math.sin(t*8.1+q.phase)+.15*Math.sin(t*19.9+q.phase);
   const h=Math.max(0,edgeRise*fade*(q.rise*amplitude+.18*Math.sin(t*17+u*12)+.17*Math.cos(t*36-u*8)));
   const grit=.54*R(j*351+k*13)+.46*(Math.cos(t*17+u*7)**2);
   const bluffs=S(h,.31,1.1)*(1-S(u,.28,.58))*(.39+.61*grit);
   const tint=grass.clone().lerp(loam,.16+.22*grit+.39*bluffs).lerp(chalk,bluffs*.55).multiplyScalar(.82+.3*grit);
   P.push(x,(ground??0)+.007+h,z);colors.push(...tint.toArray(),S(h,.022,.31));seat.push(ok);
   if(ok){max=Math.max(max,h);min=Math.min(min,Math.abs(x-midpoint(z)));}
   if(k&&j){const a=j*(nx+1)+k,b=a-nx-1;
    if([a,a-1,b,b-1].every(v=>seat[v])) I.push(...(q.s>0?[b-1,b,a-1,b,a,a-1]:[b-1,a-1,b,b,a-1,a]));}
  }
  if(I.length<2000||max<1.02||min<5.85)throw Error('Stable field overlaps original tracks or lacks terrain '+q.id+' '+[I.length,max,min]);
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(colors,4)).setIndex(I);
  g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.98,transparent:true,depthWrite:false});
  m.customProgramCacheKey=()=> 'stable-pasture-folds-v2';
  m.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 foldedPastureP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n foldedPastureP=position;');
   s.fragmentShader='varying vec3 foldedPastureP;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    {
     vec3 p=foldedPastureP;
     float px=max(length(dFdx(p)),length(dFdy(p)));
     float stratum=sin(p.y*8.1+1.3*sin(p.z*.61)+p.x*.58);
     float grass=sin(p.x*132.5+p.z*45.1)*cos(p.z*121.9-p.x*11.39);
     diffuseColor.rgb*=.96+.078*stratum*clamp(p.y,0.,1.)+.10*grass*(1.-smoothstep(.023,.089,px));
    }`);
  };
  const o=new T.Mesh(g,m);o.name=q.id;o.receiveShadow=true;root.add(o);
  reports.push({id:q.id,maxRise:max,nearestTrackCentre:min,triangles:I.length/3,rejectedNodes:blocked});
 }
 scene.add(root);
 return {banks:reports,originalFloorAndFencesRetained:true,originalCollisionUnchanged:true};
}
