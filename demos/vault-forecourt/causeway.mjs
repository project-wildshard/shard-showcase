import * as T from 'three';
import {batch,box,mat,pipe,rod,seed} from './kit.mjs';

const dark=mat('#303e43',.72,.51), iron=mat('#536262',.65,.60), copper=mat('#a36c46',.66,.54);
const steel=mat('#5b6763',.76,.48), ceramic=mat('#92765e',.85,.17);
const amber=new T.MeshStandardMaterial({color:'#f8cc81',emissive:'#e88f38',emissiveIntensity:.53,roughness:.62});
export function slotDrain(){
 const g=new T.Group();g.name='WSC-MODULE-048 cast slot-drain curb';
 box(g,ceramic,0,.052,0,.49,.104,4.08);
 box(g,dark,0,.098,0,.330,.047,4.04);
 for(const x of [-.177,.177]){
  box(g,iron,x,.139,0,.057,.055,4.04);
  for(let k=0;k<8;k++){
   const z=-1.82+k*.52;
   rod(g,copper,[x,.161,z],[x,.169,z],.019,.014,6);
  }
 }
 for(let k=0;k<25;k++){
  const z=(k-12)*.158;
  const slat=box(g,k%5===0?copper:steel,0,.148,z,.328,.038,.048);slat.rotation.y=k%2?.22:-.22;
 }
 for(const z of [-1.99,1.99])box(g,dark,0,.133,z,.48,.132,.11);
 return batch(g);
}
const v=(x,y,z)=>new T.Vector3(x,y,z);
export function routeFrame(a){
 const dx=a.map_anchor_x_z[0]-a.arch_x_z[0],dz=a.map_anchor_x_z[1]-a.arch_x_z[1];
 const markerDistance=Math.hypot(dx,dz),yaw=Math.atan2(dx,dz),cs=Math.cos(yaw),sn=Math.sin(yaw);
 const worldToLocal=([x,z])=>v((x-a.arch_x_z[0])*cs-(z-a.arch_x_z[1])*sn,0,(x-a.arch_x_z[0])*sn+(z-a.arch_x_z[1])*cs);
 const localToWorld=p=>[a.arch_x_z[0]+cs*p.x+sn*p.z,a.arch_x_z[1]-sn*p.x+cs*p.z];
 const angle=a.world_yaw-yaw, bay=worldToLocal(a.map_anchor_x_z);
 const mouth=bay.clone().add(v(Math.sin(angle)*2.16,0,Math.cos(angle)*2.16));
 const points=[mouth,v(.12,0,33.4),v(-.30,0,29.2),v(.35,0,23.1),v(.46,0,18.5),v(.20,0,12.3),v(0,0,7.84),v(0,0,3.32)];
 const path=new T.CatmullRomCurve3(points,false,'centripetal');
 path.arcLengthDivisions=300;
 return {markerDistance,yaw,angle,bay,mouth,path,worldToLocal,localToWorld};
}

export async function stageCauseway({scene,loader,place,brick,mortar,texture}){
 const layout=await (await fetch('../../project/layouts/e4-cover-bay-proof.json')).json();
 const frame=routeFrame(layout), roots=[],dress=new T.Group(),floor=new T.Group(),marks=new T.Group();
 const [bay,furnace]=await Promise.all(['e4-cover-bay-shell','wsc-prop-057-foundry-furnace'].map(async n=>(await loader.loadAsync('../../public/assets/wildshard-art/'+n+'.glb')).scene));
 const base=new T.Group();base.position.copy(frame.bay);base.rotation.y=frame.angle;scene.add(base);
 const cover=place(bay,0,0,0,0,1,base);roots.push(cover);
 roots.push(place(furnace,.52,0,-.56,0,1,base)); // archived Blender Y is inverted in Three.
 const rust=mat('#8b5639',.78,.42), chalk=mat('#c9a276',.88,.06);
 const street=['#806658','#987563','#91776d','#8e705d','#907669'].map(c=>mat(c,.94));
 for(const m of [...street,rust]){
  m.map=m.bumpMap=texture;m.bumpScale=.018;m.color.multiplyScalar(1.46);
 }
 for(let a=0;a<27;a++)for(let j=0;j<28;j++){
  const x=-10.197+j*.755+(a%2?.21:0),z=42.45-a*.76;
  box(floor,street[Math.floor(seed(a*130+j*81)*street.length)],x,-.034,z,.740,.068,.742);
 }
 const routeBase=batch(floor);scene.add(routeBase);
 const bayWings=new T.Group(), diffuse=mat('#626260',.90,.26);
 for(const s of [-1,1]){
  const xx=s*2.723;
  box(bayWings,rust,s*2.949,1.493,1.997,.31,2.76,.102);
  for(let j=0;j<7;j++){
   const z=-1.581+j*.49;
   box(bayWings,diffuse,xx,1.349,z,.083,2.401,.450);
   box(bayWings,iron,xx-s*.07,1.31,z+.19,.071,2.518,.071);
   for(const y of [.245,2.49])rod(bayWings,copper,[xx,y,z],[xx-s*.042,y,z],.024,.024,7);
  }
  pipe(bayWings,copper,[[s*2.83,.20,1.79],[s*2.81,.81,1.79],[s*2.81,1.95,1.78],[s*2.80,2.57,1.50],[s*2.80,2.65,.73]],.074,25);
  box(bayWings,amber,s*2.93,2.396,2.104,.181,.083,.040);
  for(let i=0;i<3;i++){
   const bar=box(bayWings,steel,s*2.955,1.13+i*.16,2.068,.185,.047,.054);bar.rotation.z=.46;
  }
 }
 box(bayWings,iron,0,2.82,-1.701,5.38,.134,.114);
 box(bayWings,dark,0,3.16,1.53,6.24,.174,.275);
 for(let j=0;j<25;j++){
  const g=box(bayWings,j%3?iron:steel,-2.99+j*.25,3.22,1.78,.240,.07,.73);
  g.rotateX(.10);
 }
 roots.push(place(batch(bayWings),0,0,0,0,1,base));
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const x=s*(8.90+j*3.55),h=4.06+j*.91,z=36.53+j*.85;
   box(dress,mortar,x,h*.5,z,3.40,h,5.90);
   box(dress,brick[(j+2)%brick.length],x,h*.77,z-2.92,3.41,h*.46,.25);
   box(dress,dark,x,h,z,3.57,.187,6.20);
   for(let k=0;k<3;k++){box(dress,iron,x+(k-1)*.82,h*.60,z-3.07,.571,.835,.13);box(dress,steel,x+(k-1)*.82,h*.58,z-3.136,.504,.033,.032);}
  }
 }
 const curb=slotDrain(),curbPoses=[];
 for(const side of [-1,1]){
  for(let i=0;i<4;i++){
   const z=16.56+i*4.14,x=side*(3.25+.31*Math.sin(i+.2));
   curbPoses.push([x,z,.02*side]);
  }
  for(let j=0;j<5;j++){
   const z=10.2+j*5.32,x=side*(6.56+.69*Math.sin(j*.71+side)),h=2.91+.18*Math.sin(j*2.77),d=4.72;
   box(dress,mortar,x,h*.5,z,1.73,h,d);
   for(let row=0;row<8;row++)for(let n=0;n<6;n++){
    const w=(n===0||n===5)&&row%2?.43:.72;
    box(dress,brick[(row+n+j)%brick.length],x-side*.896,.189+row*.319,z-1.935+n*.754+(row%2?.13:0),.137,.303,w);
   }
   box(dress,steel,x,h-.101,z,2.02,.18,d+.21);
   for(const cz of [-1.80,1.80]){
    box(dress,dark,x-side*.934,1.24,z+cz,.321,2.46,.176);
    for(let k=0;k<8;k++)box(dress,iron,x-side*1.088,.42+k*.279,z+cz,.062,.043,.183);
   }
   if(j===1||j===3){
    const xx=x-side*.975;
    box(dress,dark,xx,1.38,z,.148,1.39,2.31);
    for(let k=0;k<13;k++)box(dress,k%3?steel:iron,xx-side*.089,1.38,z+(k-6)*.158,.039,1.24,.124);
    for(const y of [.796,1.37,1.996])box(dress,iron,xx-side*.115,y,z,.055,.081,2.32);
    box(dress,copper,xx-side*.099,.713,z,.073,.07,2.33);
   }
   if(j%2===0){
    const xx=x-side*1.03;
    pipe(dress,copper,[[xx,.12,z+.69],[xx,.78,z+.69],[xx,1.18,z+.24],[xx,1.28,z-.17],[xx,1.85,z-.57]],.079,26);
    for(const yy of [.38,1.60])box(dress,iron,xx,yy,z+(yy<1?.69:-.50),.128,.056,.25);
   }
  }
 }
 // Cross-gantries punctuate the long strip; the center beam stays above 4.25 m.
 for(const [i,z] of [12.32,20.9,29.3].entries()){
  for(const s of [-1,1]){
   box(dress,iron,s*4.23,2.237,z,.20,4.50,.233);
   box(dress,dark,s*4.23,.133,z,.43,.266,.43);
   rod(dress,rust,[s*4.23,3.59,z],[s*3.39,4.42,z],.045,.045,7);
   box(dress,amber,s*3.97,2.71,z+.035,.037,.182,.151);
  }
  box(dress,dark,0,4.43,z,8.67,.223,.231);
  for(const oz of [-.19,.20])rod(dress,copper,[-4.52,4.61,z+oz],[4.52,4.61,z+oz],.071,.071,12);
  for(let j=-6;j<=6;j++)box(dress,steel,j*.60,4.543,z,.085,.332,.34);
  for(const x of [-3,-1.5,0,1.5,3])box(dress,i%2?rust:chalk,x,4.377,z+.12,.292,.073,.022);
 }
 for(let k=0;k<27;k++){
  const z=33.51-k*.755,x=frame.path.getPoint(Math.min(1,k/29)).x;
  for(const s of [-1,1]){
   const m=box(marks,k%3?chalk:copper,x+s*1.63,.009,z,.067,.018,.454);
   m.rotation.y=.05*Math.sin(k*.4);
  }
 }
 const drainGroup=new T.Group();
 drainGroup.name='Eight instanced slot drains';
 for(const part of curb.children){
  const o=new T.InstancedMesh(part.geometry,part.material,curbPoses.length);
  curbPoses.forEach(([x,z,yaw],i)=>o.setMatrixAt(i,new T.Matrix4().makeRotationY(yaw).setPosition(x,0,z)));
  o.castShadow=o.receiveShadow=true;o.computeBoundingSphere();drainGroup.add(o);
 }
 scene.add(drainGroup);roots.push(drainGroup);
 const structure=batch(dress),walkMarks=batch(marks);scene.add(structure,walkMarks);roots.push(structure);
 return {...frame,layout,routeBase,roots,cover};
}
