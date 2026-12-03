import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rng} from './kit.mjs';
const sin=Math.sin,cos=Math.cos,smooth=T.MathUtils.smoothstep;
const V=(x,y,z)=>new T.Vector3(x,y,z),axis=V(0,1,0);
const colors=(hex)=>new T.Color(hex);
const gain=(x,z)=>sin(x*.149+z*.091)*.55+sin(x*.365-z*.234)*.25+cos(x*.82+z*.68)*.16;
const trees=[];
export function framing(scene,fixture,origin) {
 trees.length=0;
 const roll=rng(53279),ridges=new T.Group(),planting=new T.Group();
 const terrainMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.99});
 // Terrain begins beyond the archived yard and protected fixture. Slope runs along the water's long axis.
 const frames=[
  {cx:18,cz:-88,w:170,d:68,a:.22,h:24,k:1,pal:[0x283b3e,0x4f625e,0x6a6e62]},
  {cx:102,cz:-28,w:124,d:55,a:1.22,h:27,k:2,pal:[0x374143,0x53615e,0x777372]},
  {cx:38,cz:-130,w:220,d:75,a:.16,h:39,k:3,pal:[0x485e6e,0x687d82,0x7c8b8c]}
 ];
 const fields=[];
 for(const {cx,cz,w,d,a,h,k,pal} of frames){
  const p=new T.PlaneGeometry(w,d,Math.ceil(w/1.45),Math.ceil(d/1.4));p.rotateX(-Math.PI/2);
  const c=cos(a),s=sin(a),field=(u,v)=>{
   const x=c*u-s*v+cx,z=s*u+c*v+cz;
   const edge=smooth(w*.5-Math.abs(u),0,17)*smooth(d*.5-Math.abs(v),0,d*.34)*Math.max(smooth(-z,53,66),smooth(x,60,74));
   const shoulder=.67+.16*cos(u*.087+k)+.13*sin(u*.166-.7*k)+.14*sin(u*.039+k);
   const ledge=Math.tanh(1.65*cos(v*.27+u*.033+gain(x,z)))*.12;
   return [x,edge*h*(shoulder+ledge+gain(x,z)*.155)-.29,z];
  };fields.push({field,w,d,k});
  const q=p.attributes.position,cs=[];
  for(let j=0;j<q.count;j++){
   const [x,y,z]=field(q.getX(j),q.getZ(j));q.setXYZ(j,x,y,z);
   const strata=Math.pow(.5+.5*sin((y-z*.044)*3.2+sin(x*.21)),3);
   const shade=smooth(gain(x,z),-.72,.72), cc=colors(pal[0]).lerp(colors(pal[1]),shade*.81).lerp(colors(pal[2]),strata*.54);
   cs.push(cc.r,cc.g,cc.b);
  }
  p.setAttribute('color',new T.Float32BufferAttribute(cs,3));p.computeVertexNormals();ridges.add(new T.Mesh(p,terrainMat));
 }
 const rows=fixture.rows.filter(r=>r.installedInFixture).map(r=>[r.x-origin[0],r.z-origin[2]]);
 const packs=fixture.dayPacks.map(r=>[r.x-origin[0],r.z-origin[2]]);
 const safe=(x,z,r)=>{
  if(rows.some(([a,b])=>Math.hypot(x-a,z-b)<6.85+r)||packs.some(([a,b])=>Math.hypot(x-a,z-b)<8+r))return false;
  const wx=x+origin[0],wz=z+origin[2];
  if(wx+r>=122&&wx-r<=128.1&&wz+r>=-224&&wz-r<=-188)return false;
  return true;
 };
 const select=(x,y,z,h,style)=>{
  const r=h*.43;
  if(!safe(x,z,r)||trees.some(t=>Math.hypot(t.x-x,t.z-z)<(h+t.h)*.112))return;
  trees.push({x,y,z,h,style,r,a:roll()*6.28});
 };
 // Leave near screen apertures readable; gather canopy in banks separated by view windows.
 for(const [px,pz,n,spread] of [[6,-24,46,12],[25,-6,32,10],[18,16,25,8],[-16,-32,19,9],[28,-34,28,14],[-23,8,20,8],[6,-43,26,17]]){
  for(let i=0;i<n;i++){
   const t=roll()*6.283,rad=spread*Math.pow(roll(),.7),x=px+cos(t)*rad,z=pz+sin(t)*rad;
   if(Math.abs(x)<=11&&Math.abs(z)<12||x<0&&x>-13&&z>-23&&z<17)continue;
   select(x,-.08,z,3.4+roll()*5.6,roll()<.56?0:1);
  }
 }
 ridges.updateMatrixWorld(true);const groundRay=new T.Raycaster();
 for(const {field,w,d,k} of fields.slice(0,2))for(let i=0;i<210;i++){
  const u=(roll()-.5)*w*.97,v=(roll()-.5)*d*.89,[x,y,z]=field(u,v);
  if(y>.22&&gain(x,z)>-.23&&Math.abs(x)+Math.abs(z)<174&&
     !(k===1&&z>-54)&&!(k===2&&x<60)){
    groundRay.set(V(x,79,z),V(0,-1,0));
    const hit=groundRay.intersectObjects(ridges.children)[0];
    if(hit&&hit.face.normal.y>.71)select(x,hit.point.y-.21,z,2.1+roll()*4.7,2);
   }
 }
 const orient=new T.Quaternion(),matrices=new T.Object3D();
 for(let style=0;style<3;style++){
  const branch=[],leaf=[],set=trees.filter(t=>t.style===style);
  function tint(g,hex){
   const a=g.attributes.position,c=[];
   for(let i=0;i<a.count;i++){const p=colors(hex).multiplyScalar(.81+.21*roll()+.09*a.getY(i));c.push(p.r,p.g,p.b)}
   return g.setAttribute('color',new T.Float32BufferAttribute(c,3)).deleteAttribute('uv');
  }
  function stem(a,b,base,top,hex){
   const d=b.clone().sub(a),g=new T.CylinderGeometry(top,base,d.length(),5,1);
   orient.setFromUnitVectors(axis,d.normalize());g.applyQuaternion(orient);
   g.translate(...a.clone().lerp(b,.5).toArray());branch.push(tint(g,hex));
  }
  function tuft(x,y,z,sx,sy,sz,hex){
   const g=new T.IcosahedronGeometry(1,style===2||sx<.101?0:1),a=g.attributes.position;
   for(let i=0;i<a.count;i++){
    const f=.86+gain(a.getX(i)*5+x*4,a.getZ(i)*4+z*6)*.21+.13*cos(a.getY(i)*12);
    a.setXYZ(i,a.getX(i)*f,a.getY(i)*f,a.getZ(i)*f);
   }g.computeVertexNormals();g.scale(sx,sy,sz);g.translate(x,y,z);leaf.push(tint(g,hex));
  }
  const conifer=style!==0,bark=conifer?0x46372f:0x665c51;
  stem(V(0,-.04,0),V(.019,.52,-.018),.022,.011,bark);stem(V(.019,.52,-.018),V(-.046,.96,.022),.011,.002,bark);
  for(let j=0;j<(style===2?15:24);j++){
   const f=j/(style===2?15:24),ang=j*2.39996;
   const y=conifer?.285+.68*f:.43+.52*f,rad=(conifer?.26*(1-f)**.82:.24*sin((.16+f*.72)*Math.PI))*(.58+roll()*.46);
   const x=rad*cos(ang)-.03*f,z=rad*sin(ang);
   if(j%3===0)stem(V(.006,y-.08,0),V(x,y+(conifer?-.045:.075),z),.009*(1-f)+.001,.0018,bark);
   const palette=conifer?[0x35463b,0x435744,0x526045,0x495349]:[0x464e39,0x626b43,0x7a774d,0x546044];
   const size=(conifer?.123*(1-f)+.035:.115+.055*roll())*.68;
   tuft(x,y,z,size*(1.43+roll()*.23),size*(conifer?.62:.9),size*1.21,palette[j%4]);
   if(style!==2&&j%2===0)tuft(x*.75,y+.048,z*.66,size*.85,size*.67,size,palette[(j+1)%4]);
  }
  for(const geometries of [branch,leaf]){
   const m=new T.InstancedMesh(mergeGeometries(geometries),terrainMat,set.length);
   set.forEach(({x,y,z,h,a},i)=>{
    matrices.position.set(x,y,z);matrices.rotation.y=a;matrices.scale.set(h,h,h);
    matrices.updateMatrix();m.setMatrixAt(i,matrices.matrix);
    m.setColorAt(i,new T.Color().setScalar(.77+roll()*.23));
   });
   m.computeBoundingSphere();
   const pos=m.geometry.attributes.position;
   for(let j=0;j<pos.count;j++)if(Math.hypot(pos.getX(j),pos.getZ(j))>.43)throw Error('Crown clearance proxy too small');
   m.castShadow=style!==2;planting.add(m);
  }
 }
 // Sparse sedges seat on the flat staging yard, not on the archived basin or the walk.
 const blade=[],bladeColors=[];
 const grassRng=rng(81287);
 for(const tree of trees.filter(t=>t.style!==2))for(let j=0;j<22;j++){
  const a=grassRng()*6.28,r=.5+grassRng()*3.35,x=tree.x+cos(a)*r,z=tree.z+sin(a)*r;
  if(Math.abs(x)<=7.67&&Math.abs(z)<=8.47||x>-10.38&&x<-7.08&&z>=-8.22&&z<=13.22||!safe(x,z,.4))continue;
  const c=colors([0x4f5635,0x414c37,0x6c6846,0x5b5b37][j%4]);
  for(let b=0;b<5;b++){
   const yaw=b*2.399+a,h=.085+grassRng()*.14,wx=cos(yaw)*.043,wz=sin(yaw)*.043,
      lx=-sin(yaw)*h*.44,lz=cos(yaw)*h*.44;
   blade.push(x+wx*.36,.008,z+wz*.36, x-wx*.36,.008,z-wz*.36, x+lx,h,z+lz);
   for(const s of [.62,.68,1.1])bladeColors.push(c.r*s,c.g*s,c.b*s);
  }
 }
 const g=new T.BufferGeometry()
  .setAttribute('position',new T.Float32BufferAttribute(blade,3))
  .setAttribute('color',new T.Float32BufferAttribute(bladeColors,3));
 g.computeVertexNormals();
 const grass=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1}));
 grass.receiveShadow=true;planting.add(grass);
 scene.add(ridges,planting);
 return {ridges,planting,trees:[...trees],safe};
}
