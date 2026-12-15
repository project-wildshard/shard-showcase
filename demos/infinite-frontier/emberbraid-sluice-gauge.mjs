import {makeBrushedDialRGBA} from './emberbraid-brushed-dial.mjs';
import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {EMBER_STATION,gaugeSeat,gaugePosts} from './emberbraid-gauge-field.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=a=>new T.Color(a),UP=V(0,1),h=(x,z)=>hash(x,z,647811);
const cedar=C('#70533a'),bone=C('#d1b48c'),brass=C('#c6964e'),steel=C('#49746b'),coal=C('#2e3936'),oat=C('#ddd2b7'),russet=C('#a36c53');
export function buildEmberSluiceGauge(){
 const root=new T.Group(),ground=groundAtWalk(EMBER_STATION.x,EMBER_STATION.z);
 root.name='Emberbraid · shaded sluice survey gauge';root.position.set(EMBER_STATION.x,ground,EMBER_STATION.z);root.rotation.y=EMBER_STATION.yaw;
 const geo=[new T.BoxGeometry(1,1,1),new T.CylinderGeometry(.49,.58,1,11),new T.DodecahedronGeometry(.63)];
 const generic=new T.MeshStandardMaterial({roughness:.91}),rows=[[],[],[]],O=new T.Object3D(),identity=new T.Quaternion();
 const floor=(u,v)=>{const p=gaugeSeat(u,v);return groundAtWalk(p.x,p.z)-ground;};
 const add=(i,p,s,c,r=identity)=>rows[i].push([p,s,c,r.clone()]);
 function rail(i,a,b,r,k,col){
  const d=b.clone().sub(a);add(i,a.clone().lerp(b,.5),V(r,d.length(),k),col,new T.Quaternion().setFromUnitVectors(UP,d.normalize()));
 }
 for(const [i,[u,v]] of gaugePosts.entries()){
  const y=floor(u,v);
  rail(1,V(u,y-.1,v),V(u-(i%2?.16:-.18),4.4+(i%2)*.47,v+.11),.38,.36,cedar);
  add(2,V(u,y+.053,v),V(.82,.67,.84),bone.clone().lerp(russet,h(i,92)*.44));
 }
 for(const [a,b] of [[0,1],[0,2],[1,3],[2,3]]) {
  const [u,v]=gaugePosts[a],[x,z]=gaugePosts[b];
  rail(0,V(u,4.13+(a%2)*.46,v),V(x,4.13+(b%2)*.46,z),.15,.18,cedar);
  rail(1,V(u,3.18+(a%2)*.36,v),V(u+(x-u)*.28,4.13+(a%2)*.46+(b%2-a%2)*.12,v+(z-v)*.28),.084,.10,cedar);
 }
 for(let course=0;course<3;course++)for(let j=0;j<10;j++){
  const v=-3.36+j*.32+(course%2)*.123;
  for(const u of [-2.15,2.14]){
   const y=floor(u,v),w=.55+.20*h(j*9,course),n=.067*(h(j,course+11)-.5);
   const rock=bone.clone().lerp(russet,.24+.38*h(j+course*71,14));
   add(2,V(u+n,y+.205+course*.252,v),V(w,.37,.50+.13*h(j,course+13)),rock,
    new T.Quaternion().setFromAxisAngle(UP,n*3.5));
  }
 }
 const profile=new T.LatheGeometry([new T.Vector2(.38,-.45),new T.Vector2(.66,-.45),new T.Vector2(.73,-.38),
   new T.Vector2(.70,-.28),new T.Vector2(.49,-.22),new T.Vector2(.43,.18),new T.Vector2(.51,.31),new T.Vector2(.72,.34),new T.Vector2(.68,.44)],64);
 const profileMat=new T.MeshStandardMaterial({color:russet,roughness:.93});
 const base=new T.Mesh(profile,profileMat);base.position.set(0,.45,-.88);base.castShadow=base.receiveShadow=true;root.add(base);
 const metal=new T.MeshPhysicalMaterial({color:'#b5824a',roughness:.46,metalness:.71,clearcoat:.20,clearcoatRoughness:.48});
 const darkMetal=new T.MeshStandardMaterial({color:'#5b5143',roughness:.63,metalness:.47});
 const outer=new T.TorusGeometry(.594,.052,14,72),collar=new T.TorusGeometry(.639,.031,12,72);
 const ring=new T.Mesh(outer,metal),footRing=new T.Mesh(collar,darkMetal);
 ring.position.set(0,1.63,-.508);footRing.position.set(0,1.63,-.611);root.add(ring,footRing);
 const mountGeo=new T.CylinderGeometry(.22,.29,.57,32);
 const mount=new T.Mesh(mountGeo,darkMetal);
 mount.position.set(0,1.02,-.68);mount.castShadow=true;mount.receiveShadow=true;root.add(mount);

 const texInfo=makeBrushedDialRGBA(),texture=new T.DataTexture(texInfo.pixels,texInfo.width,texInfo.height,T.RGBAFormat);
 texture.colorSpace=T.SRGBColorSpace;texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter;texture.needsUpdate=true;
 const dial=new T.CircleGeometry(.596,80),dialMat=new T.MeshStandardMaterial({map:texture,roughness:.61,metalness:.34}),face=new T.Mesh(dial,dialMat);
 face.position.set(0,1.63,-.527);root.add(face);
 const vertical=new T.Quaternion().setFromAxisAngle(V(1,0,0),Math.PI/2);
 const needle=new T.Group(),needleGeo=new T.ConeGeometry(.027,.429,18),pin=new T.SphereGeometry(.049,16,12);
 const pointer=new T.Mesh(needleGeo,metal),cap=new T.Mesh(pin,metal);
 pointer.position.set(0,.192,0);needle.position.set(0,1.63,-.455);needle.add(pointer,cap);root.add(needle);
 let target=.64;
 needle.rotation.z=.64;
 const core=V(0,1.63,-.512);
 for(let j=0;j<52;j++){
  const a=j*2*Math.PI/52,u=V(Math.sin(a),Math.cos(a),0),n=j%4===0?.085:.04;
  rail(0,core.clone().addScaledVector(u,.49-n),core.clone().addScaledVector(u,.49),.0125,.022,j%4===0?bone:brass);
 }

 const P=[],COL=[],F=[];
 // Compound catenary with genuine seams, sag and the last scalloped panel.
 const xSeg=34,zSeg=20;
 for(let j=0;j<=zSeg;j++)for(let i=0;i<=xSeg;i++){
  const a=i/xSeg,b=j/zSeg,x=-3.21+a*6.45,z=-3.14+b*5.92;
  const y=4.47+a*.45-1.4*Math.sin(Math.PI*a)*Math.sin(Math.PI*b)+.085*Math.sin(b*18+a*2.19);
  const hem=.11*Math.cos(14*Math.PI*b+a*1.3)*(1-Math.sin(a*Math.PI))**2;
  const color=oat.clone().lerp(russet,i<2||i>xSeg-2||j<2||j>zSeg-2?.52+.11*h(i,j):.052+.16*h(i,j));
  P.push(x,y+hem,z);COL.push(...color.toArray());
  if(i&&j){const n=P.length/3-1,N=xSeg+1;F.push(n-N-1,n-1,n,n-N-1,n,n-N);}
 }
 const crown=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(COL,3)).setIndex(F);
 crown.computeVertexNormals();
 const clothMat=new T.MeshStandardMaterial({roughness:.98,side:T.DoubleSide,vertexColors:true});
 const cloth=new T.Mesh(crown,clothMat);cloth.castShadow=cloth.receiveShadow=true;root.add(cloth);
 const meshes=rows.map((row,i)=>{
  const m=new T.InstancedMesh(geo[i],generic,row.length);
  for(const [j,[p,s,col,r]] of row.entries()){O.position.copy(p);O.scale.copy(s);O.quaternion.copy(r);O.updateMatrix();m.setMatrixAt(j,O.matrix);m.setColorAt(j,col);}
  m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();root.add(m);return m;
 });
 return {root,ground,receipt:{dialTicks:52,canopyFaces:F.length/3,posts:gaugePosts.length,draws:11,brushedFace:true,mountedDial:true},record(on){target=on?-1.06:.64;},tick(dt){needle.rotation.z+=(target-needle.rotation.z)*Math.min(1,dt*3.3);},needleAngle(){return needle.rotation.z;},dispose(){for(const n of meshes)n.dispose();for(const n of [...geo,generic,crown,clothMat,profile,profileMat,metal,darkMetal,outer,collar,texture,dial,dialMat,needleGeo,pin,mountGeo])n.dispose();}};
}
