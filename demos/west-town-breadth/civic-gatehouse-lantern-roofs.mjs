import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),{lerp:L}=T.MathUtils;
const R=(a,b)=>{const k=Math.sin(a*51.976+b*90.031+7.3)*49987.2;return k-Math.floor(k);};
const BASE=new T.BoxGeometry(1,1,1),UP=V(0,1,0);
function layer(name,rough,metal,side=T.FrontSide){
 const l=[],m=new T.MeshStandardMaterial({vertexColors:true,roughness:rough,metalness:metal,side});
 const add=(g,c)=>{const b=new Float32Array(g.attributes.position.count*3);for(let i=0;i<b.length;i+=3)b.set(c.toArray(),i);g.setAttribute('color',new T.Float32BufferAttribute(b,3));g.deleteAttribute('uv');l.push(g.index?g.toNonIndexed():g);};
 return {add,mesh:()=>{const o=new T.Mesh(mergeGeometries(l),m);o.name=name;o.castShadow=true;o.receiveShadow=true;return o;}};
}

export function buildCivicGatehouseLanternRoofs(scene,base){
 const towers=scene.getObjectByName('Paired civic gatehouses with carved masonry');
 const landmark=base.getObjectByName('22m_obelisk_source_landmark_3');
 if(!towers?.isGroup||!landmark?.isMesh)throw Error('Verified gatehouse or native marker missing');
 scene.updateMatrixWorld(true);
 const materials=towers.children.filter(x=>x.isMesh);
 if(materials.length<3)throw Error('Paired exterior masonry shell is missing');
 const old=materials.map(o=>[o,o.geometry]),jewel=landmark.geometry;
 const root=new T.Group();root.name='Civic gate · paired open copper-roofed roof-lanterns';
 const oak=layer('Tall framed roof lanterns on existing gatehouses',.89,0);
 const oxid=layer('Patinated copper folds and standing seams',.68,.22,T.DoubleSide);
 const stone=layer('Gatehouse lantern feet and bearing shoes',.94,0);
 const trial=new T.Raycaster(V(0,20,0),V(0,-1,0),0,10);
 const hues=['#584f40','#596c61','#64776e','#728277','#788478'].map(C);
 const support=[];let bays=0,panels=0;
 function bar(kind,c,a,b,w,d){
  const v=b.clone().sub(a),o=new T.Quaternion().setFromUnitVectors(UP,v.clone().normalize());
  kind.add(BASE.clone().applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b,.5),o,V(w,v.length(),d))),c);
 }
 function box(kind,c,x,y,z,w,h,d){kind.add(BASE.clone().scale(w,h,d).translate(x,y,z),c);}
 for(const [side,i] of [[-1,0],[1,1]]){
  const xc=-12.49,zc=12.5*side,w=2.48,d=3.86,eave=13.75+i*.14,max=eave+1.75+i*.47;
  const xAt=(x)=>xc+x,zAt=(z)=>zc+z;
  const at=(u,v)=>V(xAt(u*(w+.18)),
   L(eave,max,Math.pow(Math.max(0,1-Math.abs(u)),.66))-
   (.39+i*.16)*Math.abs(v)**3+.040*Math.sin(v*5.1+u*3),
   zAt(v*(d+.20)));
  for(const po of [-1,1])for(const j of [-1,0,1]){
   const x=xAt(po*(w-.15)),z=zAt(j*(d-.04));
   trial.ray.origin.set(x,20,z);
   const h=trial.intersectObjects(materials,false).find(t=>t.point.y>11&&t.point.y<12.52);
   if(!h)throw Error('The new Civic roof frame lacks an original masonry bearing at '+[x,z]);
   const yy=h.point.y;
   support.push([x,+yy.toFixed(3),z]);
   box(stone,C('#a69b83').multiplyScalar(.84+.16*R(j,i)),x,yy+.08,z,.43,.21,.44);
   box(oak,hues[0].clone().multiplyScalar(.87+.23*R(j,i+po)),x,(yy+.145+eave-.10)*.5,z,.189,eave-.245-yy,.209);
   for(const dz of [-1,1])if(j===0||j*dz<0)bar(oak,hues[0],V(x,eave-.78,z),V(x,eave-.109,z+dz*.72),.094,.12);
   if(j!==0)bar(oak,hues[0],V(x,eave-.86,z),V(xAt(po*(w-.93)),eave+.42,z),.093,.121);
   bays++;
  }
  for(const po of [-1,1])bar(oak,hues[0],V(xAt(po*(w-.14)),eave-.11,zAt(-d-.11)),V(xAt(po*(w-.14)),eave-.11,zAt(d+.11)),.16,.19);
  const slices=24,rows=14;
  for(let c=0;c<slices;c++)for(let j=0;j<rows;j++){
   const u=L(-1,1,c/slices),uu=L(-1,1,(c+1)/slices);
   const v=L(-1,1,j/rows),vv=L(-1,1,(j+1)/rows);
   const pos=[at(u,v),at(uu,v),at(uu,vv),at(u,vv)];
   const k=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos.flatMap(a=>a.toArray()),3)).setIndex([0,2,1,0,3,2]);
   k.computeVertexNormals();
   oxid.add(k,hues[1+Math.floor(R(c,j+i*8)*4)].clone().multiplyScalar(.88+.23*R(c+75,j+i)));panels++;
  }
  for(let c=0;c<=slices;c+=2){
   const u=L(-1,1,c/slices);
   const seq=Array.from({length:17},(_,j)=>at(u,L(-1,1,j/16)).add(V(0,.025,0)));
   for(let j=1;j<seq.length;j++)bar(oxid,hues[1],seq[j-1],seq[j],.020,.028);
  }
  for(const end of [-.98,-.30,.30,.98]){
   const v=Array.from({length:18},(_,j)=>at(L(-1,1,j/17),end).add(V(0,-.07,0)));
   for(let j=1;j<v.length;j++)bar(oak,hues[0],v[j-1],v[j],.114,.101);
  }
  const beam0=at(0,-.99).add(V(0,.034,0)),beam1=at(0,.99).add(V(0,.034,0));
  bar(oxid,hues[1],beam0,beam1,.106,.093);
 }
 root.add(oak.mesh(),oxid.mesh(),stone.mesh());scene.add(root);
 const t=new T.Box3().setFromObject(root,true);
 if(t.max.y>16.42||t.min.x< -15.3||t.max.x> -9.6||support.length!==12)throw Error('Roof lantern extends outside the signed skyline envelope');
 const toggle=on=>{if(landmark.geometry!==jewel||old.some(([o,g])=>o.geometry!==g))throw Error('Native Civic geometry changed');root.visible=!!on;};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,originalRoofAndDoorsKept:true,originalCentralDeckKept:true,roofEaveAbove11mDatum:+(13.75-11).toFixed(2),nativeGameplayAndRoutesUnchanged:true,verifiedMasonryBearings:support,timberFrames:bays,foldedCopperSheets:panels,highestRoof:+t.max.y.toFixed(2),addedColliders:0,drawBatches:3}};
}
