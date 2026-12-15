import * as T from 'three';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const brown='#61503d',wire='#977646',sail='#bbb29d',red='#9a4d3d',glass='#dab06a';
const TONES=['#7e6948','#ae855a','#c1a574','#8f744b'];
export const nacreKitNames=['Basin porter','Coast courier','Flume runner','Salt clerk','Glass watch','Net seller'];
const gearSurface=new T.MeshStandardMaterial({vertexColors:true,roughness:.81,metalness:.07});
const swivel=new T.Quaternion(),transform=new T.Matrix4();
function baker(){
 const xyz=[],rgb=[],normal=[];
 function add(g,colour,p=V(),rotation=V(),size=V(1,1,1)){
  const m=g.index?g.toNonIndexed():g,co=new T.Color(colour);
  swivel.setFromEuler(new T.Euler(rotation.x,rotation.y,rotation.z));
  transform.compose(p,swivel,size);m.applyMatrix4(transform);
  const q=m.attributes.position,n=m.attributes.normal;
  for(let i=0;i<q.count;i++){
   xyz.push(q.getX(i),q.getY(i),q.getZ(i));normal.push(n.getX(i),n.getY(i),n.getZ(i));
   const f=.92+.12*Math.sin(.31*Math.floor(i/3));
   rgb.push(co.r*f,co.g*f,co.b*f);
  }
  if(m!==g)m.dispose();g.dispose();
 }
 function finish(){
  const q=new T.BufferGeometry();
  q.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  q.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
  q.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  q.computeBoundingSphere();return new T.Mesh(q,gearSurface);
 }
 return {add,finish};
}
const curve=(pairs,n=16)=>new T.LatheGeometry(pairs.map(([r,y])=>new T.Vector2(r,y)),n);
function weave(k,c=V()){
 const outer=curve([[.0,-.21],[.121,-.21],[.146,-.154],[.169,.042],[.157,.158],[.132,.175],[.0,.175]],18);
 k.add(outer,TONES[1],c,V(.15,0,0),V(1,1,.84));
 for(let i=0;i<10;i++){
  const f=i/9,y=-.192+f*.356,r=.129+.032*Math.sin(f*Math.PI*.83);
  k.add(new T.TorusGeometry(r,.0055,4,18),TONES[i%4],c.clone().add(V(0,y,0)),V(Math.PI/2,0,0),V(1,.83,1));
 }
 k.add(new T.TorusGeometry(.149,.012,5,18),brown,c.clone().add(V(0,.173,0)),V(Math.PI/2,0,0),V(1,.83,1));
}
function roll(k,c,r,length,cloth){
 k.add(new T.CylinderGeometry(r,r*1.03,length,13,2),cloth,c,V(.1,0,Math.PI/2));
 for(const dx of [-.34,.34])k.add(new T.TorusGeometry(r,.008,4,13),brown,c.clone().add(V(dx*length,0,0)),V(0,Math.PI/2,0));
}
function hood(k,colour){
 const shape=curve([[.033,.335],[.086,.331],[.132,.289],[.146,.228],[.187,.214],[.265,.160],
  [.284,.176],[.265,.197],[.192,.238],[.149,.255],[.128,.305],[.09,.344],[.033,.350]],24);
 k.add(shape,colour,V(0,-.005,-.034),V(.08,0,.08),V(1,1,1.16));
 k.add(new T.TorusGeometry(.152,.015,5,20),brown,V(0,.241,-.034),V(Math.PI/2,0,0),V(1,1.14,1));
}
function lantern(k,c){
 k.add(curve([[.0,-.10],[.055,-.10],[.060,-.074],[.049,-.060],[.049,.047],[.059,.054],
  [.047,.088],[.018,.115],[.0,.122]],11),wire,c);
 k.add(new T.CylinderGeometry(.051,.049,.105,10),glass,c.clone().add(V(0,-.006,0)));
 for(let i=0;i<5;i++){
  const t=i*Math.PI*2/5;
  k.add(new T.CylinderGeometry(.004,.005,.111,5),'#493c2c',c.clone().add(V(Math.sin(t)*.051,-.006,Math.cos(t)*.051)));
 }
 k.add(new T.TorusGeometry(.023,.0046,5,10),wire,c.clone().add(V(0,.131,0)));
}
export function makeNacreTravellerKit(role){
 const body=baker(),cap=[0,2,3,5].includes(role)?baker():null;
 if(role===0){
  weave(body,V(.02,.27,-.318));roll(body,V(.01,.49,-.344),.056,.38,sail);
 }else if(role===1){
  roll(body,V(.04,.40,-.284),.078,.47,'#9a9b88');
  body.add(curve([[0,-.09],[.066,-.09],[.084,-.052],[.076,.065],[.051,.097],[0,.105]],14),red,V(-.164,.17,-.273),V(.2,0,-.15));
 }else if(role===2){
  roll(body,V(.04,.43,-.296),.093,.38,'#757f81');weave(body,V(-.12,.20,-.242));
 }else if(role===3){
  body.add(new T.BoxGeometry(.267,.196,.090),red,V(.108,.13,-.269),V(.24,.13,-.32));
  body.add(new T.BoxGeometry(.23,.166,.012),sail,V(.108,.13,-.322),V(.24,.13,-.32));
 }else if(role===4){
  lantern(body,V(-.252,.13,-.032));
 }else{
  weave(body,V(.02,.24,-.301));roll(body,V(.03,.45,-.39),.076,.43,'#8a9383');
 }
 if(cap)hood(cap,TONES[role%TONES.length]);
 const pack=body.finish(),hat=cap?.finish()??null;
 pack.name=nacreKitNames[role]+' kit';if(hat)hat.name=nacreKitNames[role]+' reed hat';
 return {pack,hat,dispose(){pack.geometry.dispose();hat?.geometry.dispose();}};
}
