import * as T from 'three';
const rootName='Range ridge unchanging source envelope';
const hillName='Range south berm rounded planted sandstone slope';
const {smoothstep:S,lerp:L,clamp}=T.MathUtils;
const E=(p,c,d)=>Math.exp(-(((p-c)/d)**2)),q=x=>+x.toFixed(3);
const moss=new T.Color('#758269'),limestone=new T.Color('#9d9986'),warm=new T.Color('#9a896d');
export function skylineHeight(x,y,z){
 if(y<3.35||x<=-92.001||x>=-13.999||z<=156.001||z>=167.999)return y;
 const saddleX=-55.8+.57*Math.sin((z-160.97)*.35),phase=.21*z;
 const form=4.10*E(x,-72.0,11.0)+2.51*E(x,-33.7,8.1)-2.79*E(x,saddleX,7.6)-.59*E(x,-21.4,4.6);
 const weight=S(y,3.35,9.47)*S(x,-92,-83.4)*(1-S(x,-20.2,-14))*S(z,156,158.9)*(1-S(z,165.4,168));
 const layer=(.27*Math.sin(.467*x+phase)+.19*Math.sin(.94*x-.52*z))*weight;
 return y+form*weight+layer;
}
export function buildRangeCoppiceSkyline(scene,base){
 const root=scene.getObjectByName(rootName),hill=root?.getObjectByName(hillName);
 if(!hill?.isMesh||!hill.material||!base)throw Error('Need the signed 78 m Range berm review');
 const old=hill.geometry,p=old.attributes.position;
 const donors=[];base.traverse(o=>{if(o.isMesh&&/range.*land.*south.*landscape.*berm.*78.*12/i.test(o.parent?.name??''))donors.push([o,o.geometry]);});
 if(p.count!==201*49||old.index?.count!==57600||donors.length!==5)throw Error('Native Range berm signature changed');
 const g=old.clone(),v=g.attributes.position,paint=g.attributes.color;
 let locked=0,moved=0,peak=0;const delta=new Float32Array(p.count);
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const row=Math.floor(i/201),c=i%201,atToe=c===0||c===200||row===0||row===48||y<=3.35;
  const to=atToe?y:skylineHeight(x,y,z);
  delta[i]=to-y;peak=Math.max(to,peak);
  if(atToe){locked++;continue;}
  if(Math.abs(to-y)<.00015)continue;
  moved++;v.setY(i,to);
  const hue=new T.Color().fromBufferAttribute(paint,i);
  const bed=.49+.34*Math.sin(.73*to+x*.27+.32*Math.sin(z*.83+x*.091));
  const expose=S(Math.abs(to-y),.15,2.9);
  hue.lerp(moss,.23+.12*(1.-bed)).lerp(limestone,expose*(.13+.45*bed))
    .lerp(warm,.17*expose*(1.-bed)).multiplyScalar(.94+.107*bed);
  paint.setXYZ(i,hue.r,hue.g,hue.b);
 }
 if(moved<2500||locked<2200||peak<12.40)throw Error('Range silhouette too minor or invalid '+[moved,locked,peak]);
 const sample=(x,z)=>{
  const u=clamp((x+92)/.39,0,199.9999),v=clamp((z-156)/.25,0,47.9999),i=Math.floor(u),j=Math.floor(v),k=j*201+i;
  return L(L(delta[k],delta[k+1],u-i),L(delta[k+201],delta[k+202],u-i),v-j);
 };
 const surfacePatches=[],wood=root.getObjectByName('Range coppice · rooted trunks'),crown=root.getObjectByName('Range coppice · overlapping crowns'),chalk=root.getObjectByName('Range chalk seams · continuous bedding');
 let liftedStems=0,retintedRock=0;
 const colorAt=(a,i)=>new T.Color().fromBufferAttribute(a,i);
 if(wood||crown||chalk){
  if(!wood||!crown||!chalk)throw Error('Expected the full existing chalk and coppice study');
  const a=wood.geometry.attributes.position,b=crown.geometry.attributes.position;
  if(a.count%36||b.count!==a.count/36*168||chalk.geometry.attributes.position.count!==4*41*19)
   throw Error('Original coppice group or chalk topology has changed');
  const gwood=wood.geometry.clone(),gcrown=crown.geometry.clone(),gchalk=chalk.geometry.clone();
  const u=gwood.attributes.position,v=gcrown.attributes.position,z=gchalk.attributes.position,l=gchalk.attributes.color;
  for(let k=0;k<a.count/36;k++){
   let x=0,y=0;
   for(let i=0;i<6;i++){x+=a.getX(k*36+i);y+=a.getZ(k*36+i);}
   const dy=sample(x/6,y/6);
   if(Math.abs(dy)<.006)continue;
   for(let j=k*36;j<(k+1)*36;j++)u.setY(j,a.getY(j)+dy);
   for(let j=k*168;j<(k+1)*168;j++)v.setY(j,b.getY(j)+dy);
   liftedStems++;
  }
  for(let j=0;j<z.count;j++){
   const x=z.getX(j),y=z.getY(j),t=z.getZ(j),dy=sample(x,t),a=colorAt(l,j);
   if(Math.abs(dy)<.004)continue;
   z.setY(j,y+dy);
   // The existing rock ribbons share the new crest's moist-weather color,
   // rather than looking like silver sheets suspended across the slope.
   const moisture=.43+.28*Math.sin(x*.89+t*1.18)+.19*Math.cos(y*.85-t*.67);
   a.lerp(limestone,.20).lerp(moss,clamp(.10+moisture*.34,.15,.42)).multiplyScalar(.91+.14*moisture);
   l.setXYZ(j,a.r,a.g,a.b);retintedRock++;
  }
  for(const [m,path] of [[wood,gwood],[crown,gcrown],[chalk,gchalk]]){
   path.computeVertexNormals();path.computeBoundingBox();path.computeBoundingSphere();
   surfacePatches.push([m,m.geometry,path]);
  }
  if(liftedStems<60||retintedRock<2150)throw Error('Most of the signed chalk and coppice must keep their new seating '+[liftedStems,retintedRock]);
 }
 const sites=[],mat=new T.Matrix4(),pos=new T.Vector3();
 root.traverse(o=>{
  if(!o.isInstancedMesh)return;
  for(let i=0;i<o.count;i++){
   o.getMatrixAt(i,mat);pos.setFromMatrixPosition(mat);
   if(pos.x<-91.985||pos.x>-14.015||pos.z<156.015||pos.z>167.985)continue;
   const dy=sample(pos.x,pos.z);
   if(Math.abs(dy)<.009)continue;
   const a=mat.clone(),b=a.clone();b.elements[13]+=dy;sites.push([o,i,a,b]);
  }
 });
 if(sites.length<90)throw Error('Existing chalk coppice and shale seats were not preserved '+sites.length);
 v.needsUpdate=true;paint.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();
 const toggle=enabled=>{
  if(donors.some(([o,a])=>o.geometry!==a))throw Error('The original Range berm changed');
  hill.geometry=enabled?g:old;
  for(const [m,a,b] of surfacePatches)m.geometry=enabled?b:a;
  const changed=new Set();
  for(const [m,i,a,b] of sites){m.setMatrixAt(i,enabled?b:a);changed.add(m);}
  for(const m of changed){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();}
 };
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,nativeCollisionUnchanged:true,originalToeAndLowSlopeVertices:locked,
  reshapedCrownVertices:moved,reseatedExistingInstances:sites.length,rigidCoppiceReseated:liftedStems,drapedChalkVertices:retintedRock,highestCrest:q(peak),terrainLength:78,newColliders:0,addedDraws:0}};
}
