import * as T from 'three';
const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp;
const names=['west pasture hollow','east pasture bend'];
const rootName='Stable paddock scalloped turf banks beyond the hoof track';
const cut=new T.Color('#667b53'),bleach=new T.Color('#9a976d'),earth=new T.Color('#847c5d');
const R=(a,b)=>{const u=Math.sin(a*34.877+b*58.78+2.32)*45378.319;return u-Math.floor(u);};
function course(z){return L(-36,-38,S(-z,71,82));}
function weave(m){
 const source=m,copy=m.clone();
 copy.customProgramCacheKey=()=>source.customProgramCacheKey()+'|stable-pasture-sightlines-v1';
 copy.onBeforeCompile=(s,r)=>{
  source.onBeforeCompile(s,r);
  s.fragmentShader=`
   float salH(vec2 p){vec3 a=fract(p.yxx*vec3(.12931,.1031,.11353));a+=dot(a,a.zyx+17.51);return fract((a.x+a.z)*a.y);}
   float salN(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(salH(i),salH(i+vec2(1.,0.)),u.x),mix(salH(i+vec2(0.,1.)),salH(i+1.),u.x),u.y);}
  `+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{
   vec3 v=-vViewPosition;
   vec3 worldP=cameraPosition+vec3(dot(viewMatrix[0].xyz,v),dot(viewMatrix[1].xyz,v),dot(viewMatrix[2].xyz,v));
   vec2 p=worldP.xz;
   float x=mix(-36.,-38.,smoothstep(71.,82.,-p.y));
   float a=abs(p.x-x);
   float z=smoothstep(68.2,74.,-p.y)*(1.-smoothstep(112.8,125.,-p.y));
   float edge=z*smoothstep(4.96,6.42,a)*(1.-smoothstep(10.3,15.4,a));
   if(edge>.001){
    float fx=salN(p*vec2(.2,.16)),deep=salN(p*vec2(.34,.58)),small=salN(p*4.9);
    float grain=salN(p*41.1)*(1.-smoothstep(.024,.1,length(fwidth(p))));
    float tuft=smoothstep(.23,.9,.37*fx+.44*deep+.23*small);
    vec3 dark=mix(vec3(.107,.148,.086),vec3(.163,.180,.099),fx);
    vec3 dress=mix(dark,vec3(.240,.224,.140),tuft);
    float dust=(1.-smoothstep(6.0,9.1,a))*.49*(.33+.65*deep);
    dress=mix(dress,vec3(.295,.259,.179),dust)*(.82+.22*small+.10*grain);
    diffuseColor.rgb=mix(diffuseColor.rgb,dress,edge*.79);
   }
  }
  #include <metalnessmap_fragment>`);
 };
 return copy;
}
export function buildStablePastureSightlines(scene,base,floorY){
 const berms=scene.getObjectByName(rootName),ground=base.getObjectByName('WIP_precinct_ground'),road=base.getObjectByName('Stable_to_paddock_approach');
 if(!berms||!ground?.isMesh||!road?.isMesh)throw Error('The original North Stable is required for the sightline pass');
 const native=ground.geometry,lane=road.geometry,oldMat=ground.material,mat=weave(oldMat),edits=[],proof=[];
 for(const [i,name] of names.entries()){
  const o=berms.getObjectByName(name),old=o?.geometry;
  if(!old||old.attributes.position.count!==1608||old.attributes.color.itemSize!==4)throw Error('Expected signed double pasture folds');
  const g=old.clone(),p=g.attributes.position,c=g.attributes.color;
  let oldCrest=0,newCrest=0,moved=0,preserved=0,sec=Infinity;
  for(let j=0;j<p.count;j++){
   const z=p.getZ(j),x=p.getX(j),y=p.getY(j),a=course(z),h=floorY(x,z);
   const offset=Math.abs(x-a);
   sec=Math.min(sec,offset);
   if(h===null||offset<6.1||c.getW(j)<.003||h<-.12||h>.12){
    preserved++;continue;
   }
   const raised=Math.max(0,y-h-.007),pocket=(.39+.19*Math.sin(z*.61+i)*Math.cos(x*1.17));
   const fold=(.26+.21*pocket)*raised+.027*S(raised,.13,.43)*Math.sin(z*1.71+i);
   if(fold>raised+.003)throw Error('The redesigned level unexpectedly went higher');
   oldCrest=Math.max(oldCrest,raised);newCrest=Math.max(newCrest,fold);
   p.setY(j,h+.007+fold);moved++;
   const t=cut.clone().lerp(bleach,.19+.28*pocket+.13*R(z,x)).lerp(earth,.09+.16*S(fold,.17,.63));
   c.setXYZW(j,t.r,t.g,t.b,c.getW(j)*(.68+.31*S(fold,.025,.31)));
  }
  if(moved<850||newCrest>.80||oldCrest-newCrest<.70||sec<5.849)throw Error('Seat coverage or eye-level view did not improve enough '+[name,moved,sec,oldCrest,newCrest]);
  p.needsUpdate=true;c.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();
  edits.push([o,old,g]);
  proof.push({name,reprofiledVertices:moved,preservedOriginalVertices:preserved,oldCrest:+oldCrest.toFixed(3),newCrest:+newCrest.toFixed(3),minimumOffsetFromHoofTrack:+sec.toFixed(3)});
 }
 const toggle=on=>{
  if(ground.geometry!==native||road.geometry!==lane)throw Error('Scenic low banks must not replace native footing');
  for(const [o,old,g] of edits)o.geometry=on?g:old;
  ground.material=on?mat:oldMat;
 };
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,keptNativePathGeometry:true,newColliderCount:0,newDraws:0,reshapedPastureBanks:proof}};
}
