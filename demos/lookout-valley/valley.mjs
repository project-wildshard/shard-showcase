import * as T from 'three';
import {site, trailZ, trailY, seed} from '../rock-lookout/rock.mjs';

const v=(x,y,z)=>new T.Vector3(x,y,z),down=v(0,-1,0), smooth=T.MathUtils.smoothstep;
const rail=(x)=>-11.7+2.8*Math.sin(x*.168-1.1)+.93*Math.sin(x*.39+.3);
const fieldPlans=[
 {x:41.0,z:-18.61,w:7.9,d:7.0,yaw:.16,seed:11,groove:.48,colors:[0x71663f,0xab8b55,0x514934]},
 {x:51.1,z:-17.5,w:9.7,d:7.1,yaw:-.20,seed:23,groove:.52,colors:[0x575e36,0x92944b,0x4b4c33]},
 {x:42.0,z:-2.3,w:8.9,d:7.5,yaw:.28,seed:34,groove:.55,colors:[0x5e4033,0x856045,0x4a3e2e]},
 {x:52.5,z:-1.6,w:8.1,d:6.7,yaw:.17,seed:45,groove:.46,colors:[0x665c36,0x86874b,0x535436]}
];
const gradeSafeY=.075;
function plot(f,u,w) {
 const bend=.29*Math.sin(u*5.7+f.seed)+.22*Math.sin(u*9.2+f.seed*.4);
 const a=(u-.5)*f.w*(.91+.14*w)+.29*Math.sin(w*3.5+f.seed);
 const b=(w-.5)*f.d*(.93+.11*u)+bend;
 const cs=Math.cos(f.yaw),sn=Math.sin(f.yaw);
 return [f.x+a*cs-b*sn,f.z+a*sn+b*cs,a,b];
}

export function installValleyWalk(host,{base,art,q,phone}){
 const {scene,shelf,bench,camera,renderer}=host;
 const groundMesh=scene.getObjectByName('Western valley · open woods backdrop');
 if(!groundMesh)throw new Error('Missing original valley floor');
 const ray=new T.Raycaster();
 function hit(at,d,len,objs){ray.set(at,d);ray.far=len;return ray.intersectObjects(objs,true)[0];}
 const grid=groundMesh.geometry.attributes.position;
 let columns=1;while(grid.getZ(columns)===grid.getZ(0))columns++;
 const rows=grid.count/columns;
 if(!Number.isInteger(rows)||columns!==111||rows!==123)throw Error('Unexpected valley lattice');
 const dx=(grid.getX(columns-1)-grid.getX(0))/(columns-1);
 const dz=(grid.getZ(grid.count-1)-grid.getZ(0))/(rows-1);
 let gradeCrosschecks=0;
 function ground(x,z){
  const u=(x-grid.getX(0))/dx,w=(z-grid.getZ(0))/dz;
  const i=Math.floor(u),j=Math.floor(w),f=u-i,g=w-j;
  if(i<0||j<0||i>=columns-1||j>=rows-1)return undefined;
  const a=j*columns+i, b=a+1, c=a+columns, d=c+1;
  const y=f+g<=1?grid.getY(a)*(1-f-g)+grid.getY(b)*f+grid.getY(c)*g
                :grid.getY(d)*(f+g-1)+grid.getY(b)*(1-g)+grid.getY(c)*(1-f);
  if((Math.round(u*71)+Math.round(w*53))%199===0){
   const expected=hit(v(x,5,z),down,15,[groundMesh])?.point.y;
   if(!Number.isFinite(expected)||Math.abs(y-expected)>2e-5)throw Error('Drape does not match source triangles');
   gradeCrosschecks++;
  }
  return y;
 }
 const tread=(x,z)=>hit(v(x,20,z),down,8,[base])?.point.y;
 const geometry=[],positions=[],tints=[],ix=[];
 let terrainSamples=0,maxHeight=0,minFieldLaneGap=Infinity;
 const tint=new T.Color(), c1=new T.Color(),c2=new T.Color(),c3=new T.Color();
 function point(x,z,y,c){
  if(!Number.isFinite(y))throw Error('Missing valley grade at '+[x,z]);
  positions.push(x,y,z);tints.push(c.r,c.g,c.b);return positions.length/3-1;
 }
 function surface(nx,nz,fn){
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const [x,z,h,c]=fn(i/nx,j/nz,i,j),y=ground(x,z);
   terrainSamples++;maxHeight=Math.max(maxHeight,h);
   const k=point(x,z,y+h,c);
   if(i&&j)ix.push(k-nx-2,k-1,k-nx-1,k-1,k,k-nx-1);
  }
 }
 for(const f of fieldPlans){
  c1.setHex(f.colors[0]);c2.setHex(f.colors[1]);c3.setHex(f.colors[2]);
  surface(56,34,(u,w,i,j)=>{
   const [x,z,a,b]=plot(f,u,w);
   if(x>=32.9&&x<=57.6)minFieldLaneGap=Math.min(minFieldLaneGap,Math.abs(z-rail(x))-(1.12+.14*Math.sin(x*.58)));
   const outer=Math.min(u*f.w,(1-u)*f.w,w*f.d,(1-w)*f.d);
   const fur=.5+.5*Math.cos(6.283*(b/f.groove+.12*Math.sin(a*.8)+.08*Math.sin(a*1.8)));
   tint.copy(c1).lerp(c2,.66*fur+.14*seed((i>>2)*721+(j>>2)*31+f.seed));
   tint.lerp(c3,1-smooth(outer,.12,.62));
   tint.multiplyScalar(.83+.16*seed(i+311*j+f.seed)+.13*Math.sin(a*.71+b*1.6)*Math.cos(a*.37-b*.56));
   return [x,z,gradeSafeY+.08*fur*smooth(outer,0,.55),tint];
  });
 }
 if(minFieldLaneGap<.16)throw Error("Field encroaches on the dirt lane");
 c1.set('#7d664a');c2.set('#a18863');c3.set('#5e5d40');
 surface(136,14,(u,w,i,j)=>{
  const x=32.9+24.7*u,band=(w-.5)*2;
  const dz=band*(1.12+.14*Math.sin(x*.58));
  const dual=Math.exp(-((Math.abs(band)-.40)**2)/.030);
  tint.copy(c1).lerp(c2,dual*.58).lerp(c3,smooth(Math.abs(band),.70,1.)*.82);
  tint.multiplyScalar(.92+.12*seed(i*19+j*113));
  return [x,rail(x)+dz,gradeSafeY+.020*(1-band*band),tint];
 });
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(tints,3));
 g.setIndex(ix);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96}));
 m.name='Four worked fields and the approach lane';m.receiveShadow=true;scene.add(m);geometry.push(m);
 // Three irregular field boundaries, with separate sunk and dressed faces.
 const pieces=[],cols=[];const box=new T.BoxGeometry(1,1,1).toNonIndexed(), bp=box.attributes.position;
 function wall(x,z,yaw,len,i){
  const ht=.33+seed(i*419)*.18,h=ground(x,z);
  if(!Number.isFinite(h))throw Error('Field boundary missing its seat');
  const sx=len,sy=ht,sz=.29+seed(i*9)*.12;
  const co=Math.cos(yaw),si=Math.sin(yaw);
  for(let k=0;k<bp.count;k++){
   const a=bp.getX(k)*sx,b=bp.getZ(k)*sz;
   pieces.push(x+co*a-si*b,h+.46*ht+bp.getY(k)*sy,z+si*a+co*b);
   tint.set(i%5===0?'#887860':'#665f4d').multiplyScalar(.93+.13*seed(i*7+k));
   cols.push(tint.r,tint.g,tint.b);
  }
 }
 for(const [j,f] of fieldPlans.entries()){
  const edge=j<2?-.025:1.025;
  for(let i=0;i<24;i++){
   const [x,z]=plot(f,i/24,edge), [xx,zz]=plot(f,(i+1)/24,edge);
   const len=Math.hypot(xx-x,zz-z);
   wall((x+xx)/2,(z+zz)/2,Math.atan2(zz-z,xx-x),len*.95,100*j+i);
  }
 }
 const w=new T.BufferGeometry();
 w.setAttribute('position',new T.Float32BufferAttribute(pieces,3));w.setAttribute('color',new T.Float32BufferAttribute(cols,3));w.computeVertexNormals();
 const walls=new T.Mesh(w,new T.MeshStandardMaterial({vertexColors:true,roughness:.97}));walls.name='Fitted field walls';scene.add(walls);geometry.push(walls);
 scene.updateMatrixWorld(true);
 for(const o of geometry)o.visible=q.get('mode')==='yard';
 const pose=u=>{
  const x=-18.65+17.85*u, z=trailZ(x);
  return v(x,(tread(x,z)??trailY(x))+1.67,z);
 };
 let routeLength=0, previous=pose(0),samples=0,minMargin=Infinity;
 for(let k=0;k<=120;k++){
  const p=pose(k/120);routeLength+=p.distanceTo(previous);previous=p;
  for(const dx of [-.30,0,.30])for(const dz of [-.36,0,.36]){
   const x=p.x+dx,z=p.z+dz,y=tread(x,z);
   if(!Number.isFinite(y)||Math.abs(y-trailY(x))>.045)throw Error('Route leaves old tread: '+[x,z,y]);
   const o=v(x,20,z), obstruction=hit(o,down,5,[...art,...geometry,bench]);
   if(obstruction&&obstruction.point.y>y+.018)throw Error('Arrival is blocked');
   minMargin=Math.min(minMargin,site.footHalf-Math.abs(z-trailZ(x)));samples++;
  }
 }
 for(const [y,z] of [[0,0],[-.22,-.9],[.24,.9],[-.37,1.6]]){
  const a=v(...site.seatedEye),b=v(...site.seatedTarget).add(v(0,y,z));
  if(hit(a,b.clone().sub(a).normalize(),a.distanceTo(b),geometry))throw Error('Valley dressing blocks the bench vista');
 }
 const path={metres:routeLength,samples,minMarginM:minMargin,vistaRays:4,terrainSamples,gradeCrosschecks,minFieldLaneGap,fields:fieldPlans.length,terrainLiftMaxM:maxHeight,triangleDelta:ix.length/3+pieces.length/9};
 window.galleryProof=()=>({...window.study,...path,cut:q.get('mode')??'original'});
 window.setRouteTime=(u)=>{
  const p=pose(u); camera.position.copy(p);
  const look=v(19,16.5,-3.1).lerp(v(54,-.8,-8.8),smooth(u,.58,1.));
  camera.lookAt(look);camera.fov=phone?61:47;camera.updateProjectionMatrix();
  renderer.render(scene,camera);
 };
 window.setBankDetail=(u=0)=>{
  camera.position.copy(v(3.55+.32*u,18.10,-2.95+.26*u));camera.lookAt(v(51,.3,-9.2));
  camera.fov=phone?54:43;camera.updateProjectionMatrix();renderer.render(scene,camera);
 };
 window.rendererStats=()=>({draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
 window.measureAtLowRasterScale=()=>{renderer.setPixelRatio(.4);renderer.setSize(innerWidth,innerHeight,false);};
 window.setRouteTime(.88);
}
