import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), c=x=>new T.Color(x);
const id='MOVERS_|_';
const material=(color,roughness,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide});
const envelope=o=>new T.Box3().setFromObject(o,true);
const keys=['Station_marker_4','Station_marker_5','Station_marker_6'];
const bronzeTints=['#746247','#91815c','#a08c63','#766950'].map(c);
const woodTints=['#463d31','#57483a','#73583d','#6b604e'].map(c);
const copperTints=['#394e49','#4a6457','#536e5c','#6c7964','#52725f'].map(c);
const seed=(i,j)=>{const x=Math.sin(i*71.342+j*112.331+13.78)*43138.77;return x-Math.floor(x);};
function facades(){
 const layers=new Map();
 // All procedural surfaces share world coordinates, uvs, vertex tints,
 // and material batching. Existing station meshes are never rescaled.
 const add=(m,g,t,pose)=>{
  if(!layers.has(m))layers.set(m,[]);
  if(pose)g.applyMatrix4(pose);
  const p=g.getAttribute('position'),rgb=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){
   const b=p.getY(i),f=.82+.18*seed(i,3)+.05*Math.min(Math.max(b,0),20)/20;
   rgb.set([t.r*f,t.g*f,t.b*f],i*3);
  }
  g.setAttribute('color',new T.BufferAttribute(rgb,3));layers.get(m).push(g);
 };
 return {parts:layers,add,attach(root){
  for(const [mat,p] of layers){
   const g=mergeGeometries(p,false);if(!g)throw Error('Unable to batch Junction workshop fabric');
   p.forEach(z=>z.dispose());g.computeBoundingSphere();
   const f=new T.Mesh(g,mat);f.name=mat.name;f.receiveShadow=true;f.castShadow=true;root.add(f);
  }
 }};
}
const noise=`
float jwaa(vec2 p){vec3 a=fract(p.xyx*vec3(.11369,.1031,.13787));a+=dot(a,a.yxz+19.19);return fract((a.x+a.y)*a.z);}
float jwan(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(jwaa(i),jwaa(i+vec2(1.,0.)),a.x),mix(jwaa(i+vec2(0.,1.)),jwaa(i+vec2(1.)),a.x),a.y);}
`;
function patina(o,old){
 const m=old.clone();m.name=old.name+' · Junction oxide and bronze';
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|lift-works-oxide-3';
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const frag=`
   vec3 p=-vViewPosition,w=cameraPosition+vec3(dot(viewMatrix[0].xyz,p),dot(viewMatrix[1].xyz,p),dot(viewMatrix[2].xyz,p));
   float age=jwan(w.xy*vec2(2.1,.79)+w.z*.65),wash=jwan(w.zy*vec2(1.5,.63)),chip=jwan(w.xy*37.4);
   vec3 alloy=mix(vec3(.112,.103,.071),vec3(.284,.216,.119),age*.78+wash*.19);
   float warm=smoothstep(.43,.72,age);
   diffuseColor.rgb=mix(alloy*(.80+.32*chip),vec3(.365,.265,.123),warm*.43);
   roughnessFactor=mix(.83,.57,warm);
   metalnessFactor=mix(.27,.43,warm);
   `;
  s.fragmentShader=noise+s.fragmentShader.replace('#include <normal_fragment_begin>','{'+frag+'}\n#include <normal_fragment_begin>');
 };return m;
}
function quad(a,b,c,d){
 const G=new T.BufferGeometry();
 G.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...d],3));
 G.setAttribute('uv',new T.Float32BufferAttribute([0,0,0,1,1,1,1,0],2));
 G.setIndex([0,1,2,0,2,3]);G.computeVertexNormals();return G;
}
export function buildWestJunctionLiftWorks(scene,base,floorY){
 const head=base.getObjectByName(id+'Station5_lift_head_beam'),lift=base.getObjectByName(id+'Station5_lift_cage_floor_STATIC_at6m'),
  deck=base.getObjectByName(id+'Station6_top_deck'),guide=base.getObjectByName(id+'Station5_lift_guide');
 if(!head?.isMesh||!lift?.isMesh||!deck?.isMesh||!guide?.isMesh)throw Error('Original lift stops must exist');
 base.updateMatrixWorld(true);
 const deckB=envelope(deck),headB=envelope(head),liftB=envelope(lift);
 if(Math.abs(deckB.max.y-18)>.005||Math.abs(headB.max.y-18.8)>.005||Math.abs(liftB.max.y-6)>.005)throw Error('Existing mover elevations changed');
 const original=[head,lift,deck].map(q=>[q,q.geometry]);
 const signs=keys.map((k,i)=>{
  const o=base.getObjectByName(id+k),b=o?envelope(o):null;
  if(!o?.isMesh||Math.abs(b.min.z+97.08)>.03||!o.material.name.includes('safety orange'))throw Error('Original station identifier not found '+k);
  const label=base.getObjectByName(id+'Route_label_'+(i+4)),labelBox=label?envelope(label):null;
  if(!label?.isMesh||labelBox.max.z-labelBox.min.z>.04||labelBox.max.x-labelBox.min.x>2.55)
   throw Error('The original station lettering cannot be seated '+k);
  return {o,geo:o.geometry,b,visible:o.visible,label,labelBox,labelGeometry:label.geometry,labelVisible:label.visible};
 });
 const root=new T.Group();root.name='West Junction · grounded lift stops and weatherproof service apron';
 const oak=material('#ffffff',.84);oak.vertexColors=true;oak.name='Tapered stained ash channels and rails';
 const brass=material('#ffffff',.69,.42);brass.vertexColors=true;brass.name='Bronze platework, cast gussets and pins';
 const copper=material('#ffffff',.82,.32);copper.vertexColors=true;copper.name='Blue-green copper seams and wind louvers';
 const lamps=material('#dbac67',.50,.14);lamps.vertexColors=true;lamps.emissive=tintEmber();lamps.emissiveIntensity=.30;lamps.name='Warm inspection lamp cores';
 const mesh=facades(),Y=v(0,1,0);
 function tintEmber(){return c('#ac631f');}
 let supports=0,guideSlats=0,standingSeams=0,signalLamps=0;
 function bar(a,b,w,d,m,t){
  const p=v(...a),q=v(...b),mid=p.clone().lerp(q,.5),diff=q.clone().sub(p),mx=new T.Matrix4().compose(mid,
    new T.Quaternion().setFromUnitVectors(Y,diff.clone().normalize()),v(w,diff.length(),d));
  mesh.add(m,new T.BoxGeometry(1,1,1),t,mx);
 }
 function plate(p,size,m,t){
  const g=new T.BoxGeometry(...size).translate(...p);mesh.add(m,g,t,null);
 }
 function round(p,sz,m,t){
  const o=new T.CylinderGeometry(sz,sz*.86,.088,9).rotateX(Math.PI/2).translate(...p);
  mesh.add(m,o,t,null);
 }
 const control=[-147.05,-95.77],controlFloor=floorY(...control);
 if(!Number.isFinite(controlFloor)||Math.abs(controlFloor)>.14)throw Error('Native ground seat for turntable stop missing');
 const mounts=[
  {center:[control[0],controlFloor+1.68,control[1]],w:3.86,h:1.78,z0:-95.976,type:'freestanding grounded on original approach'},
  {center:[-157,11.38,-97.49],w:3.90,h:1.75,z0:-97.696,type:'hanging from two fastened upper-lift outriggers'},
  {center:[-164,18.98,-98.01],w:3.90,h:1.91,z0:-98.216,type:'mounted above the existing deck band'}
 ];
 const detached=mounts.map(({center:p,w,h,z0,type},i)=>{
  const target=v(...p),source=signs[i].labelBox.getCenter(v()),o=signs[i].label.clone(false);
  // Preserve the original number silhouette and material identity as a
  // bolted stencil on a new physical copper/wood panel.
  o.geometry=signs[i].labelGeometry.clone().applyMatrix4(signs[i].label.matrixWorld).translate(target.x-source.x,target.y-source.y,z0+.145-source.z);
  o.position.set(0,0,0);o.quaternion.identity();o.scale.setScalar(1);o.updateMatrix();
  o.material=material('#ead4a4',.73,.14);o.name='Grounded station number '+(i+4);o.receiveShadow=true;
  root.add(o);
  const x=target.x,y=target.y,z=z0;
  plate([x,y,z],[w,h,.18],oak,woodTints[0]);plate([x,y,z+.102],[w-.26,h-.25,.050],copper,copperTints[(i+1)%5]);
  for(const DX of [-w*.49,w*.49]){
   bar([x+DX,y-h*.48,z+.135],[x+DX,y+h*.48,z+.135],.091,.08,brass,bronzeTints[(i+2)%4]);
   for(const yi of [-.42,.42])round([x+DX,y+h*yi,z+.23],.052,brass,bronzeTints[2]);
  }
  for(const DY of [-h*.49,h*.49])bar([x-w*.49,y+DY,z+.13],[x+w*.49,y+DY,z+.13],.071,.078,brass,bronzeTints[1]);
  if(i===0){
   for(const u of [-1,1]){
    const X=x+u*1.43,Y0=floorY(X,z);
    if(!Number.isFinite(Y0)||Math.abs(Y0-controlFloor)>.16)throw Error('Turntable sign feet must be on original ground');
    plate([X,Y0+.06,z],[.47,.16,.48],brass,bronzeTints[0]);
    bar([X,Y0,z],[X,y+h*.34,z],.147,.159,oak,woodTints[1]);supports++;
   }
  }else if(i===1){
   for(const [u,a] of [[-1,-159.60],[1,-154.40]]){
    bar([a,12.58,-99.39],[x+u*1.61,12.50,z],.14,.17,brass,bronzeTints[0]);
    bar([a,11.33,-99.38],[x+u*1.62,12.45,z],.098,.11,brass,bronzeTints[2]);
    bar([x+u*1.62,12.54,z],[x+u*1.62,y-.64,z],.078,.104,oak,woodTints[0]);supports+=3;
   }
  }else{
   for(const u of [-1,1]){
    const X=x+u*1.58;
    // Entire mounting remains outside the signed landable deck boundary.
    bar([X,17.65,-98.035],[X,20.13,z],.119,.131,brass,bronzeTints[1]);supports++;
   }
  }
  for(const u of [-1,1]){plate([x+u*w*.37,y+h*.346,z+.21],[.142,.133,.105],lamps,c('#ffe0a6'));signalLamps++;}
  return {station:i+4,panelCenter:p,support:type};
 });
 // Three visible roadside piers become a working hoist, not an open set
 // of orange polygon bars. Add staggered weather screens in the dead space
 // ahead of the cage plane, with no narrow slit along the old crossing.
 for(const [i,x] of [-159.60,-154.40].entries()){
  for(const z of [-99.49,-106.51]){
   for(const y of [1.21,3.12,6.84,11.68,14.35,16.6]){
    if(Math.abs(y-6)<.88)continue;
    plate([x,y,z],[.52,.145,.55],brass,bronzeTints[(i+Math.floor(y))%4]);supports++;
   }
   for(const y of [2.42,8.67,14.72]){
    const sx=i===0?-.31:.31,sz=z>-102?.30:-.30;
    bar([x+sx,y-.81,z+sz],[x+sx,y+.81,z+sz],.051,.061,copper,copperTints[(i+2)%5]);
    for(let j=0;j<8;j++){
     const ry=y-.76+.207*j;
     bar([x+sx,ry,z+sz],[x+sx,ry+.027,z+sz+Math.sign(sz)*.69],.117,.057,copper,copperTints[(j+i)%5]);guideSlats++;
    }
   }
  }
 }
 // The service canopy sits beside the lower rig, away from the
 // reservoir route and away from the original cage landing span.
 const house={x:-151.51,z:-111.67,y:2.46,w:4.3,d:4.9};
 const corners=[];
 for(const a of [-1,1])for(const b of [-1,1]){
  const x=house.x+a*1.88,z=house.z+b*2.13,y=floorY(x,z);
  if(!Number.isFinite(y)||Math.abs(y)>.12)throw Error('Maintenance canopy no longer seats on the original precinct');
  corners.push([x,y,z]);
  plate([x,y+.108,z],[.38,.224,.38],brass,bronzeTints[1]);
  bar([x,y+.196,z],[x,house.y+.38,z],.142,.151,oak,woodTints[(a+3)%4]);
  bar([x,house.y-.48,z],[x-a*.58,house.y+.21,z],.079,.100,oak,woodTints[(b+3)%4]);
 }
 const roof=(u,w)=>[house.x+u*2.42,house.y+.61+.54*Math.pow(1-Math.abs(u),.8)+.081*Math.cos(w*2.7),house.z+w*2.75];
 for(let i=0;i<2;i++)for(let j=0;j<14;j++){
  const u=i-1,k=i,z=-1+2*j/14,zz=-1+2*(j+1)/14;
  for(let xi=0;xi<3;xi++){const a=u+(k-u)*xi/3,b=u+(k-u)*(xi+1)/3;
   mesh.add(copper,quad(roof(a,z),roof(a,zz),roof(b,zz),roof(b,z)),copperTints[(i+j+xi)%5],null);
  }
  bar(roof(u,z),roof(k,z),.029,.035,brass,bronzeTints[(j+i)%4]);standingSeams++;
 }
 bar(roof(0,-1),roof(0,1),.097,.079,brass,bronzeTints[0]);
 for(const z of [-1,1])bar(roof(-1,z),roof(1,z),.072,.049,oak,woodTints[1]);
 for(const x of [-1,1])bar(roof(x,-1),roof(x,1),.074,.071,copper,copperTints[1]);
 for(let j=0;j<13;j++){
  const dz=house.z-1.90+j*.318;
  bar([house.x-.26,1.52,dz],[house.x+.14,1.55,dz],.092,.064,brass,bronzeTints[(j+2)%4]);
 }
 plate([house.x-.21,.73,house.z],[.71,1.45,3.97],oak,woodTints[1]);
 plate([house.x-.14,1.485,house.z],[.93,.151,4.06],brass,bronzeTints[2]);
 for(const z of [-1.55,1.48]){
  const a=house.z+z;plate([house.x-.29,2.46,a],[.19,.22,.22],lamps,c('#ffdb98'));signalLamps++;
 }
 mesh.attach(root);
 const orange=[];
 base.traverse(o=>{
  if(o.isMesh&&o.name.match(/MOVERS_\|_Station(?:4_(?:centre_axle|sweep_arm_STATIC)|6_(?:deck_nosing|triangulated_truss\d*))/)&&o.material?.name?.startsWith('MOVERS safety orange'))
   orange.push([o,o.material,patina(o,o.material),o.geometry]);
 });
 if(orange.length!==9)throw Error('Native warm signal geometry set changed: '+orange.length);
 scene.add(root);
 function toggle(on){
  for(const [o,g] of original)if(o.geometry!==g)throw Error('Existing station structure changed during review');
  for(const row of signs){if(row.o.geometry!==row.geo||row.label.geometry!==row.labelGeometry)throw Error('Native overhead sign changed');row.o.visible=on?false:row.visible;row.label.visible=on?false:row.labelVisible;}
  for(const [o,m,q,g] of orange){if(o.geometry!==g)throw Error('Native warm metal changed');o.material=on?q:m;}
  root.visible=!!on;
 }
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,nativeCageAndDeckUnchanged:true,collidersAdded:0,stationIdentitiesRetained:detached,
  signalMetalParts:orange.length,structuralMounts:supports,guideSlats,standingSeams,signalLamps,
  canopyFootings:corners.length,combinedDrawBatches:root.children.length}};
}

// Demote placeholder orange to an aged ochre finish on the farther tower.
// Keep its cool anchor lights, rail markings and original silhouettes.
export function buildWestTowerWeatheredSignals(base,crown){
 if(!crown)throw Error('Install the existing West Tower roof assembly before tying in the reservoir finish');
 const paired=[];
 base.traverse(o=>{
  if(!o.isMesh||!o.name.includes('West_grapple_tower_|_')||!['Signal orange powdercoat','Orange painted edge'].includes(o.material?.name))return;
  paired.push([o,o.geometry,o.material,patina(o,o.material)]);
 });
 if(paired.length!==2)throw Error('The signed West tower paint scope changed');
 function toggle(on){
  crown.toggle(on);
  // The original roof keeps ownership of the structural shell look;
  // only override its paint while the linked West grounds package is on.
  if(on)for(const [o,g,,m] of paired){if(o.geometry!==g)throw Error('Grapple tower mesh changed');o.material=m;}
  else for(const [o,g,original] of paired){
   if(o.geometry!==g)throw Error('Grapple tower mesh changed');
   if(o.material===paired[0][3]||o.material===paired[1][3])o.material=original;
  }
 }
 toggle(true);
 return {toggle,receipt:{intactNativeMeshes:paired.length,towerSignalsPreserved:true,roofRidge:crown.receipt.roofRidge,slates:crown.receipt.roofSlates}};
}
