import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x);
const {lerp}=T.MathUtils;
const L=lerp;
const fl=x=>+x.toFixed(3);
const rn=i=>{const v=Math.sin(i*17.717+.7)*48761.28;return v-Math.floor(v);};

// A dressed road portal in the cliff at the end of the existing East
// approach. The source first-person route and collision are left alone.
export function installShardbreakPassage({scene,sampleEast}){
 const rock=scene.getObjectByName('Stratified rock and vegetated cap');
 if(!rock)throw Error('Shardbreak passage needs the native shaped cliff preview');
 rock.updateWorldMatrix(true,false);
 const source=rock.material;
 const ray=new T.Raycaster();
 const east=V(1,0,0);
 const bearing=(y,z)=>{
  ray.set(V(72,y,z),east);
  const h=ray.intersectObject(rock,false)[0];
  if(!h)throw Error('Missing rock at road portal '+[y,z]);
  return h.point.x;
 };
 const depth=18.6,radius=7.48,spring=4.76,rise=5.45;
 const center=.43;
 const root=new T.Group();root.name='Shardbreak Pass · East road rock portal';
 const d=drafter();
 const light=C('#a59174'),dark=C('#645b50'),edge=C('#b6a182'),bronze=C('#5d716c'),oak=C('#624735');
 const supports=[];
 let front=Infinity,far=-Infinity;
 for(let j=0;j<=18;j++)for(let i=0;i<=6;i++){
  const z=center+lerp(-radius,radius,j/18),y=lerp(.11,spring+rise,i/6);
  const x=bearing(y,z);front=Math.min(front,x);far=Math.max(far,x);
 }
 const mouth=front-1.26,back=Math.max(far+2.15,mouth+depth);
 const g=sampleEast(mouth,0);
 if(!Number.isFinite(g)||Math.abs(g)>.12)throw Error('East centre road altered at tunnel threshold');
 function poly(a,thick=0){
  return [spring+(rise+thick)*Math.sin(a),center+(radius+thick)*Math.cos(a)];
 }
 for(let j=0;j<32;j++){
  const a0=Math.PI*(j+.025)/32,a1=Math.PI*(j+.975)/32,vs=[];
  for(const inner of [false,true]){
   for(const [a,e] of [[a0,0],[a1,0],[a1,.80],[a0,.80]]){
    const [y,z]=poly(a,e),x=inner?(e?bearing(y,z)+.43:back):mouth+.26-.38*e;
    vs.push(x,y,z);
   }
  }
  const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vs,3))
   .setIndex([1,0,2,2,0,3,4,5,6,7,4,6,4,0,5,5,0,1,2,3,6,6,3,7,5,1,6,6,1,2,0,4,7,0,7,3]);
  geom.computeVertexNormals();
  d.add('limestone',geom,(j===15||j===16?edge:light).clone().lerp(dark,rn(j)*.27),null,.045,j*3);
 }
 for(const sign of [-1,1]){
  const z=center+sign*(radius+.53);
  const ground=sampleEast(mouth,z);
  if(!Number.isFinite(ground))throw Error('East rock passage pillar unsupported');
  for(let j=0;j<11;j++){
   const y=lerp(ground,spring,(j+.5)/11),x=bearing(y,z)+.32,len=x-mouth+.47;
   d.box('limestone',len,(spring-ground)/11-.012,1.02,mouth+len/2,y,z,light.clone().lerp(dark,.12+.22*rn(j*19+sign)));
  }
  supports.push([fl(mouth),fl(ground),fl(z)]);
  // Drain-flanking posts are outside the former terrain road.
  const p=center+sign*(radius+1.78);
  d.box('limestone',2.42,.64,1.67,mouth-.16,ground+.18,p,dark);
  d.box('limestone',1.62,1.5,1.18,mouth-.18,ground+.94,p,light);
  d.add('iron',new T.CylinderGeometry(.21,.41,1.07,10).translate(mouth-.18,ground+2.47,p),bronze,null,.03,sign+70);
  d.add('iron',new T.ConeGeometry(.44,.69,10).translate(mouth-.18,ground+3.21,p),bronze,null,.04,sign+71);
  const lantern=new T.Mesh(new T.CylinderGeometry(.23,.26,.36,12),new T.MeshStandardMaterial({color:'#ffd288',emissive:'#f69144',emissiveIntensity:1.45}));
  lantern.position.set(mouth-.18,ground+2.91,p);root.add(lantern);
 }
 // A dark gate detail well behind the threshold. It is a visual object
 // outside gameplay; do not silently change native nav or weapon logic.
 const cornerStations=[mouth+3.4,mouth+7.9,back-3.2];
 for(const [index,x] of cornerStations.entries()){
  const color=index%2?dark:light;
  const upper=[];
  for(let j=0;j<=34;j++){
   const a=j/34*Math.PI,[y,z]=poly(a,-.25);
   upper.push([x,y,z]);
   if(j)d.bar('limestone',upper[j-1],upper[j],.38,.49,color);
  }
  for(const sign of [-1,1])d.bar('oak',[x,.05,center+sign*(radius-.15)],[x,spring,center+sign*(radius-.15)],.30,.41,oak);
 }
 const gate=new T.Shape();
 gate.moveTo(center-radius,-.62);gate.lineTo(center+radius,-.62);gate.lineTo(center+radius,spring);
 for(let j=0;j<=30;j++){const [y,z]=poly(j/30*Math.PI,.01);gate.lineTo(z,y);}
 gate.closePath();
 const innerDark=C('#4d4941'),doorTone=C('#64513b');
 // Seal the throat with actual stone side walls; the old black card left
 // triangles of lit terrain visible on either side of the inner arch.
 for(const side of [-1,1]){
  const z=center+side*(radius+.064);
  for(let i=0;i<21;i++){
   const a=L(mouth-.11,back+.18,i/21),b=L(mouth-.11,back+.18,(i+1)/21);
   for(let j=0;j<8;j++){
    const a0=j*spring/8,a1=(j+1)*spring/8;
    const tint=light.clone().lerp(innerDark,.40+.48*i/20).multiplyScalar(.81+.23*rn(i*11+j));
    d.box('limestone',b-a+.006,a1-a0-.011,.37,(a+b)/2,(a0+a1)/2-.047,z,tint);
   }
  }
 }
 const backing=new T.Mesh(new T.ShapeGeometry(gate),new T.MeshStandardMaterial({color:'#34352f',side:T.DoubleSide,roughness:.96}));
 backing.geometry.rotateY(-Math.PI/2);backing.position.x=back+.18;root.add(backing);
 const gateX=back-.075,gateBase=.038,doorSpring=spring-.12;
 for(let j=0;j<32;j++){
  const z=center+L(-radius+.18,radius-.18,j/31),t=(z-center)/radius;
  const h=doorSpring+rise*.972*Math.sqrt(Math.max(0,1-t*t))-gateBase;
  d.box('oak',.138,h,.398,gateX,gateBase+h/2,z,doorTone.clone().multiplyScalar(.77+.27*rn(j*17)));
 }
 for(const y of [1.0,2.45,4.48]){
  for(const gain of [-1,1]){
   const z=center+gain*radius*.493;
   d.box('iron',.121,.185,radius*.952,gateX-.098,y,z,bronze.clone().multiplyScalar(.66));
   for(let j=0;j<6;j++)d.add('iron',new T.SphereGeometry(.057,7,4).translate(gateX-.167,y,z+L(-2.56,2.56,j/5)),light,null,.04,j);
  }
 }
 d.box('iron',.192,doorSpring+rise*.95,.116,gateX-.078,(doorSpring+rise*.95)/2,center,innerDark);
 for(const gain of [-1,1]){
  const z=center+gain*.42,y=1.86;
  d.add('iron',new T.TorusGeometry(.151,.027,8,28).rotateY(Math.PI/2).translate(gateX-.187,y,z),light);
 }
 if(back>110.12){
  const gx=(110.03+back)/2;
  d.box('road',back-110.01,.102,2*radius+.24,gx,-.063,center,innerDark);
 }
 const bulbG=new T.SphereGeometry(.119,11,8);
 const bulbM=new T.MeshStandardMaterial({color:'#ffe0a1',emissive:'#ef8a31',emissiveIntensity:2.3});
 for(const side of [-1,1])for(const x of [mouth+3.8,back-2.35]){
  const z=center+side*(radius-1.32),y=2.27;
  d.bar('iron',[x,y-.31,z],[x,y+.18,z],.093,.102,bronze);
  d.add('iron',new T.CylinderGeometry(.201,.147,.104,8).translate(x,y+.19,z),light);
  const b=new T.Mesh(bulbG,bulbM);b.position.set(x,y+.062,z);root.add(b);
  const lamp=new T.PointLight('#ffb265',5.9,4.9,2);lamp.position.set(x-.15,y+.04,z-side*.21);root.add(lamp);
 }
 const mats=d.attach(root);scene.add(root);
 const cut=`{vec3 p=basinCliffP;float side=abs(p.z-(${center.toFixed(4)}))/${radius.toFixed(4)};
  float cap=${spring.toFixed(4)}+${rise.toFixed(4)}*sqrt(max(0.,1.-side*side));
  if(side<.996&&p.y>-.48&&p.y<cap&&p.x<${(back+.17).toFixed(4)})discard;
 }`;
 const m=source.clone(),cache=source.customProgramCacheKey();
 m.customProgramCacheKey=()=>cache+'/road-portal-v1';
 m.onBeforeCompile=(s,r)=>{
  source.onBeforeCompile(s,r);
  s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+cut);
 };
 function enable(on){root.visible=!!on;rock.material=on?m:source;}
 enable(true);
 return {enable,receipt:{draftWidth:2*radius,openingTop:fl(spring+rise),mouthX:fl(mouth),depth:fl(back-mouth),originalFloor:fl(g),supports,stoneTris:Object.values(mats).reduce((x,y)=>x+y,0),renderOnly:true}};
}
