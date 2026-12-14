import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const L=T.MathUtils.lerp,V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x);
const R=(i,j)=>{const x=Math.sin(i*59.258+j*135.69+.12)*39178.358;return x-Math.floor(x);};
const fabrics=[['#3d5b52','#668074','#7f8c70'],['#88634c','#a7845b','#a98f62']].map(row=>row.map(C));
const wood=['#64513d','#6d5842','#82715b'].map(C);
const stone=['#7c755d','#888167','#716e56'].map(C);
const greens=['#385449','#4d6951','#687e58','#6c886b','#8b9761'].map(C);

export function buildParkNurseryShelterCourts(scene,base,floorY) {
 const glasshouse=scene.getObjectByName('Park orchard · vaulted propagation house');
 const native=base.getObjectByName('WIP_precinct_ground');
 if(!glasshouse?.isGroup||!native?.isMesh||typeof floorY!=='function')throw Error('The signed Park glasshouse and ground are required');
 scene.updateMatrixWorld(true);
 const glass=glasshouse.children.filter(o=>o.isMesh&&o.material?.isMeshPhysicalMaterial), shell=new T.Box3();
 for(const p of glass)shell.union(new T.Box3().setFromObject(p,true));
 const x0=(shell.min.x+shell.max.x)/2,z=shell.max.z;
 if(glass.length!==29||Math.abs(x0+128.6)>.045||Math.abs(z-108.02)>.045)throw Error('Unexpected glasshouse extent');
 const donor=native.geometry,group=new T.Group(),cut=drafter(),sites=[];
 group.name='Park nursery · shaded growing courts beyond the glasshouse';
 const pairs=[
  {dx:9.7,behind:6.65,w:6.52,l:7.66,h:3.91,side:1,rot:.15},
  {dx:-9.4,behind:10.15,w:5.75,l:6.28,h:3.59,side:-1,rot:-.19}
 ];
 for(const [i,s] of pairs.entries()){
  const heartX=x0+s.dx,heartZ=z+s.behind,ct=Math.cos(s.rot),st=Math.sin(s.rot);
  const X=(u,v)=>[heartX+u*ct-v*st,heartZ+u*st+v*ct];
  let groundChecks=0,envelope=Infinity;
  const yAt=(u,v)=>{
   const [x,z]=X(u,v),y=floorY(x,z);
   groundChecks++;
   if(!Number.isFinite(y)||y<-.22||y>.95)throw Error('Signed Park court is missing '+[x,z,y]);
   return y;
  };
  const pp=(u,y,v)=>{const [x,z]=X(u,v);return [x,y,z];};
  const bounds=[];
  for(const u of [-s.w*.57,s.w*.57])for(const v of [-s.l*.58,s.l*.58]){
   const [wx,wz]=X(u,v);
   envelope=Math.min(envelope,Math.abs(wx-x0));
   bounds.push({x:wx,z:wz,nativeY:yAt(u,v)});
  }
  if(envelope<4.12||bounds.some(q=>q.z<shell.max.z+1.25))throw Error('New plant shade would obstruct the nursery or its original route');
  const baseY=yAt(0,0),top=baseY+s.h;
  const halfU=s.w*.5,halfV=s.l*.5;
  const roofs=[0,1];
  const yRoof=(u,v)=>{
   const saddle=.28*Math.cos(u/halfU*Math.PI*.70)-.38*(1.-(v/halfV)**2)+.11*Math.sin(v*.61+i);
   return top+saddle+.125*u*s.side+.105*Math.sin(v*.56+i);
  };
  for(const u of [-halfU*.89,halfU*.89])for(const v of [-halfV*.94,halfV*.94]){
   const p=pp(u,0,v),y=yAt(u,v),h=yRoof(u,v)-.06;
   cut.add('limestone',new T.CylinderGeometry(.32,.38,.44,8).translate(p[0],y+.19,p[2]),stone[i],null,.034,68+i*4);
   cut.add('oak',new T.CylinderGeometry(.105,.147,h-y-.30,9).translate(p[0],(h+y+.30)/2,p[2]),wood[i],null,.027,149+i*7);
   cut.bar('oak',pp(u,h-.61,v),pp(u*.79,h-.02,v*.86),.097,.14,wood[2]);
   cut.bar('oak',pp(u,h-.59,v),pp(u*.91,h-.02,v*.73),.084,.117,wood[0]);
  }
  // Ventilated two-piece canopy with a pinched raised seam and light warp.
  // Each roof leaves an open ridge slot, not a tiled lid on the greenhouse.
  let panels=0;
  for(const side of [-1,1]){
   const u0=side*(halfU+.30),u1=side*.19;
   for(let j=0;j<16;j++)for(let k=0;k<8;k++){
    const u=L(u0,u1,k/8),uN=L(u0,u1,(k+1)/8),v=L(-halfV-.27,halfV+.27,j/16),vN=L(-halfV-.27,halfV+.27,(j+1)/16);
    const at=(u,v)=>pp(u,yRoof(u,v)+.036*Math.cos(v*4.25+u*.73),v);
    const q=[at(u,v),at(uN,v),at(uN,vN),at(u,vN)];
    const p=q.flat(),t=fabrics[i][(j%5===4?1:k%7===0?2:0)].clone().multiplyScalar(.88+.13*R(j,k+i));
    const front=side===1?[0,2,1,0,3,2]:[0,1,2,0,2,3],back=side===1?[0,1,2,0,2,3]:[0,2,1,0,3,2];
    cut.add('linen',surf(p,front),t,null,.03,i*900+j*8+k);
    cut.add('linen',surf(q.map(([a,b,c])=>[a,b-.044,c]).flat(),back),t.clone().multiplyScalar(.83),null,.035,i*777+j*8+k);
    panels++;
   }
   for(const u of [u0,u1])for(let j=0;j<14;j++){
    const v=L(-halfV-.31,halfV+.31,j/14),w=L(-halfV-.31,halfV+.31,(j+1)/14);
    cut.bar('oak',pp(u,yRoof(u,v)-.028,v),pp(u,yRoof(u,w)-.028,w),.078,.068,wood[1]);
   }
  }

  // Adapt the large planters and irregular leaf masses to the native
  // courtyard. Leave open standing space beneath both skirts of canvas.
  let leaves=0;
  for(const side of [-1,1])for(let j=0;j<4;j++){
   const u=side*(halfU*.68+.13*R(i,j)),v=L(-halfV*.54,halfV*.54,j/3),by=yAt(u,v);
   const center=pp(u,by+.28,v),tr=C('#80664d');
   cut.add('limestone',new T.CylinderGeometry(.51,.43,.51,9,1,true).translate(...center),stone[(j+i)%3],null,.031,j+52*i);
   cut.add('oak',new T.CylinderGeometry(.453,.446,.095,9).translate(center[0],center[1]+.21,center[2]),tr,null,.033,j+74+i);
   for(let k=0;k<22;k++){
    const seed=i*440+(side===1?220:0)+j*30+k,ang=k*2.399963+R(seed,9),length=.32+.77*R(seed,31),h=.26+1.21*R(seed,44);
    const root=V(center[0],center[1]+.25,center[2]),axis=V(Math.cos(ang),0,Math.sin(ang)),b=V(-axis.z,0,axis.x);
    const q=[];
    for(let m=0;m<=7;m++){
     const t=m/7;const s0=root.clone().addScaledVector(axis,length*t).add(V(0,h*Math.sin(t*Math.PI*.70)-.12*t*t,0));
     const w=(.035+.12*R(seed,3))*Math.sin(.04+.94*Math.PI*t)**.74;
     const rib=s0.clone().add(V(0,.026,0));
     q.push(...s0.clone().addScaledVector(b,w).toArray(),...rib.toArray(),...s0.clone().addScaledVector(b,-w*.87).toArray());
    }
    const idx=[];
    for(let m=1;m<=7;m++)for(let a=0;a<2;a++){const v=m*3+a,n=v-3;idx.push(n,v,n+1,n+1,v,v+1);}
    const shade=greens[(k+j+i)%greens.length].clone().multiplyScalar(.83+.28*R(seed,18));
    cut.add('bed',surf(q,idx),shade,null,.025,seed);
    // A separate reversed underleaf avoids canceling the vertex normals.
    const reverse=idx.slice();for(let j=0;j<reverse.length;j+=3)[reverse[j],reverse[j+1]]=[reverse[j+1],reverse[j]];
    cut.add('bed',surf(q.map((v,j)=>j%3===1?v-.005:v),reverse),shade.clone().multiplyScalar(.86),null,.025,seed+3000);
    leaves++;
   }
  }
  sites.push({nativeGroundChecks:groundChecks,placedAt:[heartX,baseY,heartZ].map(x=>Math.round(x*100)/100),
   closestRouteCenter:Math.round(envelope*1000)/1000,panels,planters:8,sculptedLeaves:leaves,originalGlasshouseUntouched:true});
 }
 const batches=cut.attach(group);scene.add(group);
 return {root:group,toggle(on){if(native.geometry!==donor)throw Error('Park native geometry changed');group.visible=!!on;},
  receipt:{sites,newNativeGroundedShelterCourts:sites.length,sourceGlassPanes:glass.length,originalRouteUnchanged:true,
   newDrawBatches:Object.keys(batches).length,additionColliders:0}};
}
