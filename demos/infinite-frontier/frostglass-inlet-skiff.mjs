import * as T from 'three';
import {WATER,hash} from './world.mjs';
import {waterLift} from './blackglass-skiff-route.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=s=>new T.Color(s),UP=V(0,1);
const r=(a,b)=>hash(a,b,982712);
const timber=C('#3c312e'),rim=C('#97756a'),iron=C('#485d63'),sail=C('#454d60'),linen=C('#b3a795');
// Keep the clip in the skiff frame so pitch, roll, wave lift and floating
// origin all agree with the built planks. Width comes from the same section
// used by hull(), with a narrow safety margin inside the exterior.
export function frostglassWetHalfWidth(y,z){
 const t=(z+3.25)/6.83;
 if(t<=.005||t>=.995)return 0;
 const s=.069*Math.cos(t*6.28)+.18*t**6,dy=y+.34-s;
 if(dy<=0)return 0;
 const breadth=.16+1.02*(Math.sin(Math.PI*t)**.76);
 const angle=Math.acos(Math.max(-1,Math.min(1,1-dy/.60)));
 return Math.max(0,breadth*Math.sin(Math.min(1.50,angle))-.026);
}
export const FROST_SKIFF_WATER_MASK_GLSL=`
 if(frostHullMaskActive>.5){
  vec3 k=(frostHullInverse*vec4(surf,1.)).xyz;
  float u=(k.z+3.25)/6.83;
  if(u>.005&&u<.995&&abs(k.x)<1.2){
   float stem=.069*cos(u*6.28)+.18*pow(u,6.);
   float height=k.y+.34-stem;
   if(height>0.){
    float width=.16+1.02*pow(max(0.,sin(u*3.14159265)),.76);
    float angle=acos(clamp(1.-height/.60,-1.,1.));
    if(abs(k.x)<width*sin(min(1.50,angle))-.026)discard;
   }
  }
 }
`;
function hull(){
 const ps=[],col=[],ix=[],N=58,rows=8;
 for(let i=0;i<=N;i++)for(let j=0;j<=rows;j++){
  const t=i/N,z=-3.25+6.83*t,u=Math.sin(Math.PI*t)**.76,w=.16+1.02*u,l=j/rows,a=(l*2-1)*Math.PI*.56;
  const x=w*Math.sin(a),y=-.34+.60*(1-Math.cos(a))+.069*Math.cos(t*6.28)+.18*(t**6);
  ps.push(x,y,z);
  const ink=timber.clone().lerp(iron,.34+.17*Math.sin(l*9+t*14)).lerp(rim,(Math.max(0,Math.abs(l-.5)-.38)*5.4));
  ink.multiplyScalar(.81+.19*(.5+.5*Math.cos(t*102+3*j)));col.push(...ink.toArray());
  if(i&&j){const b=i*(rows+1)+j,k=b-rows-1;ix.push(k-1,k,b-1,k,b,b-1);}
 }
 const g=new T.BufferGeometry().setAttribute("position",new T.Float32BufferAttribute(ps,3)).setAttribute("color",new T.Float32BufferAttribute(col,3)).setIndex(ix);g.computeVertexNormals();return g;
}
function fabric(){
 const ps=[],co=[],ix=[],nx=17,ny=27;
 for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){
  const a=i/nx,b=j/ny,w=1.6+(.30-.29*b)*Math.sin(b*2.4),width=w*(1-.46*b);
  const x=(a-.42)*width,y=.62+3.74*b+.24*a*(1-b),
   z=.16+x*.82+(.20+.34*Math.sin(a*Math.PI)*Math.sin(b*Math.PI))*(.59+.41*b);
  ps.push(x,y,z);
  const ink=sail.clone().lerp(linen,.30+.33*(.5+.5*Math.sin(13*b+a*.9)));
  ink.multiplyScalar(.85+.16*Math.cos(a*18.9+b*2.72));co.push(...ink.toArray());
  if(i&&j){const q=i*(ny+1)+j,k=q-ny-1;ix.push(k-1,k,q-1,k,q,q-1);}
 }
 const g=new T.BufferGeometry().setAttribute("position",new T.Float32BufferAttribute(ps,3)).setAttribute("color",new T.Float32BufferAttribute(co,3)).setIndex(ix);g.computeVertexNormals();return g;
}
export function buildFrostglassSkiff(){
 const root=new T.Group(),boat=new T.Group(),trim=new T.Group();root.name='Frostglass · Splitter skiff';root.add(boat);boat.add(trim);
 const mats=[new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.85}),new T.MeshStandardMaterial({roughness:.86,vertexColors:false}),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94})];
 const own=[];function mesh(g,m){const a=new T.Mesh(g,m);own.push(g);return a;}
 const body=mesh(hull(),mats[0]);body.castShadow=true;body.receiveShadow=true;boat.add(body);
 const fabricSail=mesh(fabric(),mats[2]);fabricSail.castShadow=true;trim.add(fabricSail);
 const M=new T.BoxGeometry(),N=new T.CylinderGeometry(.5,.52,1,10),items=[[],[]];
 const add=(i,p,scale,c,q=new T.Quaternion())=>items[i].push({p,scale,c,q});
 const line=(a,b,w,d,c,i=1)=>{
  const v=b.clone().sub(a);add(i,a.clone().lerp(b,.5),V(w,v.length(),d),c,new T.Quaternion().setFromUnitVectors(UP,v.clone().normalize()));
 };
 for(let i=0;i<20;i++){
  const z=-2.78+i*.296,w=.24+.77*Math.sin((z+3.25)/6.83*Math.PI)**.81;
  add(0,V(0,.106,z),V(w*1.67,.087,.272),rim.clone().lerp(linen,.15+.33*r(i,13)));
 }
 for(let b=0;b<3;b++)add(0,V(0,.249,-1.8+b*1.58),V(1.38,.127,.241),rim);
 line(V(.025,.02,.3),V(.08,4.69,.28),.105,.108,iron);
 line(V(-.96,.39,-.84),V(1.47,2.07,1.61),.083,.083,rim);
 line(V(-1.1,.18,-1.06),V(.08,4.58,.29),.021,.021,linen);
 line(V(1.03,.21,-1.15),V(.08,4.58,.29),.020,.022,linen);
 const object=new T.Object3D(),instances=items.map((a,k)=>{
  const g=k?N:M,m=new T.InstancedMesh(g,mats[1],a.length);
  a.forEach((o,j)=>{object.position.copy(o.p);object.scale.copy(o.scale);object.quaternion.copy(o.q);object.updateMatrix();m.setMatrixAt(j,object.matrix);m.setColorAt(j,o.c);});
  m.computeBoundingSphere();m.receiveShadow=true;m.castShadow=true;boat.add(m);return m;
 });
 const rud=new T.BoxGeometry(.085,1.0,.51),rudMat=new T.MeshStandardMaterial({color:'#49586a',roughness:.83}),rudder=new T.Mesh(rud,rudMat);
 rudder.position.set(0,-.29,-3.14);boat.add(rudder);
 return {root,receipt:{hullMetres:6.83,clothSail:true,visibleParts:5},
  writeHullInverse(target){boat.updateWorldMatrix(true,false);return target.copy(boat.matrixWorld).invert();},
  update(x,z,yaw,t,speed=0,turn=0){
  root.position.set(x,WATER+waterLift(x,z,t),z);root.rotation.y=yaw;
  boat.rotation.z=.035*Math.sin(t*1.36)-turn*.028;
  boat.rotation.x=.017*Math.sin(t*1.87+1.2);trim.rotation.y=.047*Math.sin(t*3.2)+speed*.0043;
  rudder.rotation.y=-turn*.35;
 },dispose(){for(const a of instances)a.dispose();for(const g of [M,N,rud,...own])g.dispose();for(const m of [...mats,rudMat])m.dispose();}};
}
