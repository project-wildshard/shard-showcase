import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';

const M=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-8,0,0), inv=M.clone().invert();
const V=(x,y,z)=>new T.Vector3(x,y,z), toWorld=(u,y,v)=>V(u,y,v).applyMatrix4(M);
const grain=k=>{const f=Math.sin(k*91.163+.7)*49277.26;return f-Math.floor(f);};
const spring=6.245, half=6.10, rise=1.145;
const curve=(t,offset=0)=>[(half+offset*.42)*Math.cos(t),spring+(rise+offset)*Math.sin(t)+offset*.53];
const chiselled=(x,y,w,h,k)=>{
 const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,a=.022+.026*grain(k);
 return [[l+a,b],[r-a,b+.006],[r,b+a],[r-.008,t-a],[r-a,t-.005],[l+a,t],[l,t-a],[l+.005,b+a]];
};

export function fitEastGateMasonry({scene,base,floorY}){
 const d=drafter(), ray=new T.Raycaster(),solids=[];
 base.traverse(o=>{if(o.isMesh)solids.push(o);});
 const beam=base.getObjectByName('east_south_walls_and_three_gates_2'), label=base.getObjectByName('EAST_GATE');
 if(!beam?.isMesh)throw Error('Tracked East timber missing');
 const roof=[],jambs=[],floor=[];
 for(const u of [-5.9,-3,0,3,5.9])for(const v of [-.72,0,.72]){
  ray.set(toWorld(u,8,v),V(0,-1,0));ray.far=1.35;
  const h=ray.intersectObject(beam,false)[0];
  if(!h||Math.abs(h.point.y-6.995)>.015)throw Error('East timber top has changed');
  ray.set(toWorld(u,5.8,v),V(0,1,0));ray.far=.7;
  const low=ray.intersectObject(beam,false)[0];
  if(!low||Math.abs(low.point.y-spring)>.004)throw Error('East timber underside has changed');
  roof.push([u,v,h.point.y,low.point.y]);
 }
 for(const side of [-1,1])for(const face of [-1,1])for(const y of [.32,2.81,5.72]){
  ray.set(toWorld(side*6.77,y,face*1.82),V(-face,0,0));ray.far=1.13;
  const h=ray.intersectObjects(solids,false).find(s=>s.object.name==='east_south_walls_and_three_gates');
  if(!h||Math.abs(h.point.clone().applyMatrix4(inv).z-face*.9)>.025)throw Error('East pier backing has changed');
  jambs.push([side,face,h.point.y,h.object.name]);
 }
 for(const u of [-5.97,-3.51,0,3.51,5.97])for(const v of [-3.2,-1.17,0,1.17,3.2]){
  const {x,z}=toWorld(u,0,v),y=floorY(x,z);
  if(y===null||y<-.07||y>.21)throw Error('East original throat floor no longer supported');
  floor.push([x,y,z]);
 }
 // Hide only the timber span belonging to East. The other spans share this
 // render mesh. Leave the source GLB and the stored placement untouched.
 const src=beam.geometry,p=src.getAttribute('position'),idx=src.getIndex(),keep=[];
 const q=V(0,0,0), local=beam.matrixWorld.clone().premultiply(inv);
 let oldTriangles=0;
 for(let i=0;i<(idx?.count??p.count);i+=3){
  const ids=[0,1,2].map(j=>idx?idx.getX(i+j):i+j);
  const section=ids.map(id=>q.fromBufferAttribute(p,id).applyMatrix4(local).toArray());
  if(section.every(([u,y,v])=>Math.abs(u)<=6.102&&Math.abs(v)<.88&&y>=spring-.002&&y<7.001))oldTriangles++;
  else keep.push(...ids);
 }
 if(oldTriangles!==12)throw Error('Unexpected original East timber triangles: '+oldTriangles);
 beam.geometry=src.clone();beam.geometry.setIndex(keep);
 let hiddenLabels=0;
 base.traverse(o=>{
  if(o.isMesh&&(/east[^a-z]*gate/i.test(o.name)||o===label)){
   const v=o.getWorldPosition(V(0,0,0));
   if(v.distanceTo(V(-8.89,6.6,0))<.1){o.visible=false;hiddenLabels++;}
  }
 });
 if(hiddenLabels!==1)throw Error('Exact original East gate inscription missing: '+solids.filter(o=>/east[^a-z]*gate/i.test(o.name)).map(o=>o.name+':'+o.getWorldPosition(V(0,0,0)).toArray()));
 const ash=new T.Color('#a49a82'), lean=new T.Color('#897f6a'), mortar=new T.Color('#797365');
 const tone=(k,shade=1)=>ash.clone().lerp(lean,.10+.46*grain(k)).multiplyScalar(shade*(.94+.14*grain(k+91)));
 let stones=0,faces=0,coping=0,minSpanY=Infinity;
 const add=(m,poly,a,b,color)=>{
  const g=prism(poly,a,b);g.computeBoundingBox();
  if(g.boundingBox.min.x<half-.002&&g.boundingBox.max.x> -half+.002){
   minSpanY=Math.min(minSpanY,g.boundingBox.min.y);
   if(g.boundingBox.min.y<spring-.0001)throw Error('East masonry intrudes into source overhead envelope');
  }
  d.add(m,g,color,M,.019);
 };
 // The full depth of the bearing arch is visible from beneath. A gently
 // raised crown and a thicker inner ring set the outline at street scale.
 const n=23;
 for(let i=0;i<n;i++){
  const a=i*Math.PI/n,b=(i+1)*Math.PI/n,k=i*157+19,w=.34+.035*grain(k)+(i===11?.075:0);
  add('limestone',[curve(a),curve(b),curve(b,w),curve(a,w)],-.998, .998,mortar);
  const jl=.004,jr=.004;
  for(const side of [-1,1]){
   const af=a+jl,bf=b-jr,mid=(a+b)/2;
   const ring=[curve(af),curve(mid),curve(bf),curve(bf,w),curve(mid,w+(i===11?.029:.008)),curve(af,w)];
   const e=1.06+.034*grain(k+side);
   add('limestone',ring,Math.min(side*.972,side*e),Math.max(side*.972,side*e),tone(k+side,i===11?1.07:1));
   stones++;
   const top=7.958, x0=curve(af,w)[0],x1=curve(bf,w)[0];
   const lower=theta=>curve(theta,w)[1]-.010;
   const hi=[curve(b,w),curve(mid,w),curve(a,w)].map((q,j)=>[q[0],[lower(b),lower(mid),lower(a)][j]]);
   if(side===1)add('limestone',[...hi,[hi[2][0],top],[hi[0][0],top]],-.935,.935,mortar.clone().lerp(ash,.12));
   // Wedge-fit spandrels. A recessed seam remains above the voussoirs.
   const a0=lower(af)+.024,a1=lower(bf)+.023, course=[0,.43,.72,1];
   for(let j=0;j<3;j++){
    const bot=course[j],up=course[j+1];
    const q=[[x1-.008,a1+(top-a1)*bot+.007],[x0+.008,a0+(top-a0)*bot+.007],
     [x0+.008,a0+(top-a0)*up-.006],[x1-.008,a1+(top-a1)*up-.006]];
    if(Math.min(q[2][1]-q[1][1],q[3][1]-q[0][1])<.048)continue;
    const o=1.006+.017*grain(k+j*11+side);
    add('limestone',q,Math.min(side*.924,side*o),Math.max(side*.924,side*o),tone(k+j*398+side,.94));
    faces++;
   }
  }
 }

 // Match both pier faces to the masonry towers, covering only the
 // outer 1.5m returns. Leave their old stone intrados in place.
 for(const side of [-1,1])for(const face of [-1,1]){
  const left=side>0?6.103:-7.61,right=side>0?7.61:-6.103;
  const front=face*1.046,back=face*.882;
  for(let row=0;row<16;row++){
   const y=.207+row*.397,k=row*151+side*37+face;
   const gap=row%2?.57:.91,cut=left+gap+.06*grain(k);
   for(const [i,[l,r]] of [[left,cut],[cut+.018,right]].entries()){
    const c=face*(Math.abs(front)+.026*grain(k+i));
    add('limestone',chiselled((l+r)/2,y,r-l-.012,.381,k+i),Math.min(back,c),Math.max(back,c),tone(k+i,.98));
    faces++;
   }
  }
  for(const [y,h,s] of [[.166,.211,.052],[6.213,.142,.093]]){
   const c=face*(1.05+s);
   add('limestone',chiselled((left+right)/2,y,right-left-.008,h,y*17),
    Math.min(back,c),Math.max(back,c),tone(side+face*71,1.04));
  }
  // Packed stone haunch carries the top course down to the original piers.
  add('limestone',[[side*6.097,6.395],[side*7.60,6.395],[side*7.60,7.951],[side*6.097,7.951]],
   -.921,.921,lean);
  for(let j=0;j<4;j++){
   const a=face*.893,b=face*1.023,mid=side*(6.848+.05*grain(j*32));
   add('limestone',chiselled(mid,6.61+j*.389,1.45,.369,j+side),Math.min(a,b),Math.max(a,b),tone(j*97+side*13+face));
  }
 }
 const top=8.01,span=7.61;
 for(let j=0;j<27;j++){
  const w=span*2/27,x=-span+(j+.5)*w;
  add('limestone',chiselled(x,top-.043,w-.013,.155,j*19),-1.145,1.145,tone(j*163,1.07));
  add('tile',chiselled(x,top+.080,w-.015,.137,j*55),-1.205,1.205,new T.Color('#5e635a').multiplyScalar(.89+.21*grain(j*311)));
  coping++;
 }
 const root=new T.Group();root.name='East Gate shallow limestone segment and fitted pier work';
 const batches=d.attach(root);
 // Replace the floating timber label with a recessed two-sided bronze plaque.
 const cvs=document.createElement('canvas');cvs.width=512;cvs.height=100;
 const g=cvs.getContext('2d');g.fillStyle='#504f43';g.fillRect(0,0,512,100);
 g.strokeStyle='#d7bd85';g.lineWidth=2;g.strokeRect(6,6,500,88);
 g.fillStyle='#e6ce9a';g.font='bold 48px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText('E A S T   G A T E',256,52);
 const plaque=new T.CanvasTexture(cvs);plaque.colorSpace=T.SRGBColorSpace;
 for(const side of [-1,1]){
  const item=new T.Mesh(new T.PlaneGeometry(2.05,.40),new T.MeshStandardMaterial({map:plaque,roughness:.70,metalness:.15}));
  item.position.copy(toWorld(0,7.743,side*1.116));item.rotation.y=side*Math.PI/2;item.receiveShadow=true;root.add(item);
 }
 scene.add(root);
 return {protectedWidth:12,originalUnderside:spring,newMinimumSpanY:minSpanY,crownUnderside:spring+rise,
  oldTriangles,hiddenLabels,stones,faces,coping,batches,roof,jambs,floor,visualOnly:true,nativeCollisionChanged:false};
}
