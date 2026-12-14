import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),{lerp:L}=T.MathUtils;
const N=(a,b)=>{const t=Math.sin(a*31.569+b*93.32+.22)*46462.981;return t-Math.floor(t);};
const P=new T.BoxGeometry(1,1,1),UP=V(0,1,0);

function layer(name,rough,metal=0){
 const store=[],mat=new T.MeshStandardMaterial({vertexColors:true,roughness:rough,metalness:metal});
 function add(s,c){const a=new Float32Array(s.attributes.position.count*3);for(let i=0;i<a.length;i+=3)a.set(c.toArray(),i);s.setAttribute('color',new T.Float32BufferAttribute(a,3));s.deleteAttribute('uv');store.push(s.index?s.toNonIndexed():s);}
 return {add,m:()=>{const o=new T.Mesh(mergeGeometries(store),mat);o.name=name;o.castShadow=true;o.receiveShadow=true;return o;}};
}
function boxes(o){const p=o.geometry.attributes.position;return Array.from({length:6},(_,i)=>{const z=new T.Box3();for(let j=0;j<24;j++)z.expandByPoint(V().fromBufferAttribute(p,i*24+j).applyMatrix4(o.matrixWorld));return z;});}
export function buildRangeTrialRails(scene,base){
 const prefix='yard_78x54m_-_open_8m_alley_-_Range_Gate_approach';
 const low=base.getObjectByName(prefix+'_4'),cap=base.getObjectByName(prefix+'_5'),course=base.getObjectByName(prefix);
 if(!course?.isMesh||[low,cap].some(o=>!o?.isMesh||o.geometry?.attributes.position.count!==144||o.geometry.index?.count!==216))throw Error('Six original Range rail pieces required');
 scene.updateMatrixWorld(true);
 const refs=[low,cap,course].map(o=>[o.geometry,o.visible,o.material]);
 const bs=boxes(low),cs=boxes(cap),baseTone=C('#867b64'),oakTone=C('#786348'),ironTone=C('#514e45'),railTone=C('#a66f42');
 const stone=layer('Raised stone footings in the original yard alignment',.97);
 const wood=layer('Squared oak posts and spliced longitudinal guardrails',.87);
 const cast=layer('Cast seam plates, washers and original amber alignment cue',.60,.32);
 const root=new T.Group();root.name='Range training yard · rebuilt six continuous guardrail runs';
 let meters=0,posts=0,joints=0;
 for(const [i,b] of bs.entries()){
  const t=cs[i],w=b.max.x-b.min.x,d=b.max.z-b.min.z,longX=w>d,length=Math.max(w,d),outer=Math.min(w,d),centre=b.getCenter(V());
  const y0=b.min.y,top=t.max.y;
  if(length<4.2||outer<.34||outer>.46||Math.abs(top-1.325)>.02||b.min.y<-.05)throw Error('Range guardrail source shape changed');
  const loc=(slide,normal,y)=>longX?V(b.min.x+slide,y,centre.z+normal):V(centre.x+normal,y,b.min.z+slide);
  function bar(kind,clr,a,e,width,depth=width){
   const v=e.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(UP,v.clone().normalize());
   kind.add(P.clone().applyMatrix4(new T.Matrix4().compose(a.clone().lerp(e,.5),q,V(width,v.length(),depth))),clr);
  }
  function box(kind,clr,slide,normal,y,W,H,D){
   const p=loc(slide,normal,y);kind.add(P.clone().scale(longX?W:D,H,longX?D:W).translate(...p.toArray()),clr);
  }
  const steps=Math.ceil(length/1.93);
  for(let j=0;j<=steps;j++){
   const s=L(.205,length-.205,j/steps),sh=.86+.20*N(i,j);
   const foot=loc(s,0,y0+.075);
   stone.add(new T.CylinderGeometry(.173,.191,.15,7,1).scale(1,.99,.93).rotateY(j*.35).translate(...foot.toArray()),baseTone.clone().multiplyScalar(sh));
   bar(wood,oakTone.clone().multiplyScalar(sh),loc(s,0,y0+.138),loc(s,0,top-.089),.175,.174);
   for(const sign of [-1,1]){
    box(cast,ironTone,s,sign*.095,.923,.168,.176,.037);
    const p=loc(s,sign*.120,.923);
    const bolt=new T.CylinderGeometry(.031,.032,.020,8).rotateX(Math.PI/2);
    if(!longX)bolt.rotateY(Math.PI/2);
    cast.add(bolt.translate(...p.toArray()),C('#95816a').multiplyScalar(.81+.19*N(i,j)));
   }
   posts++;
  }
  for(let j=0;j<steps;j++){
   const a=j===0?.032:L(.205,length-.205,j/steps),f=j===steps-1?length-.032:L(.205,length-.205,(j+1)/steps);
   for(const [k,y] of [.28,.58,.87,1.171].entries()){
    const h=k===3?.139:.112,corner=k===3?.169:.151,tint=(k===3?railTone:oakTone).clone().multiplyScalar(.83+.20*N(i*17+j,k));
    box(wood,tint,(a+f)*.5,0,y,f-a-.018,h,corner);
    if(k===3){box(cast,railTone.clone().multiplyScalar(.97+.12*N(i,j)),(a+f)/2,0,top-.026,f-a-.022,.046,.216);joints++;}
   }
  }
  meters+=length;
 }
 if(meters<75||posts<42)throw Error('Range guardrail surveyed coverage mismatch');
 for(const k of [stone,wood,cast])root.add(k.m());scene.add(root);
 const toggle=on=>{for(const [i,o] of [low,cap,course].entries())if(o.geometry!==refs[i][0]||o.material!==refs[i][2])throw Error('Native course or rail geometry changed');low.visible=on?false:refs[0][1];cap.visible=on?false:refs[1][1];root.visible=!!on;};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,originalCourseUnchanged:true,originalRailCollisionUnchanged:true,nativeOpeningsUnchanged:true,guardrailRuns:6,guardrailMeters:+meters.toFixed(2),stoneFootingsAndPosts:posts,visibleAmberCaps:joints,addedColliders:0,drawBatches:3}};
}
