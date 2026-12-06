import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const places=[
 {gate:'Movers',x:-101.76,z:-63.1,w:2.09,d:1.18,rot:0,road:'x',roadC:-95,colour:['#988a70','#6a6850','#77824c','#827457']},
 {gate:'West',x:-136.44,z:-8.01,w:2.31,d:1.17,rot:0,road:'z',roadC:0,colour:['#9b8871','#6d6653','#768654','#807253']},
 {gate:'Range',x:-43.88,z:66.02,w:1.28,d:2.63,rot:Math.PI/2,road:'x',roadC:-36,colour:['#988e75','#675e4c','#75855e','#7d7656']},
];
const n=k=>{const s=Math.sin(k*93.139+.957)*25019.12;return s-Math.floor(s);};
const C=x=>new T.Color(x);
// All features are distinct low, open verge stops. No structures are placed
// across the source approach. Landscaping carries no game collision.
export function plantVergeTerraces({scene,floorY,outerTrees=[]}){
 const mesh={soil:[],stone:[],plant:[],wood:[]}, proof=[];
 function add(type,g,col,seed,t){
  g.applyMatrix4(t);
  const a=g.index?g.toNonIndexed():g;if(a!==g)g.dispose();
  const rgb=new Float32Array(a.attributes.position.count*3);
  if(!a.attributes.uv)a.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(a.attributes.position.count*2),2));
  for(let j=0;j<rgb.length;j+=3){
   const k=.88+.19*n(seed+Math.floor(j/15)*2.91);rgb[j]=col.r*k;rgb[j+1]=col.g*k;rgb[j+2]=col.b*k;
  }
  a.setAttribute('color',new T.BufferAttribute(rgb,3));mesh[type].push(a);
 }
 for(const [i,p] of places.entries()){
  const y=floorY(p.x,p.z);if(y===null||y<-.12||y>.19)throw Error('Verge terrace unsupported '+p.gate);
  const T0=new T.Matrix4().makeRotationY(p.rot).setPosition(p.x,y,p.z);
  const [rock,soil,growth,timber]=p.colour.map(C),seed=i*773;
  let sample=0,lim=Infinity;
  const ground=(w,d,num=0)=>{
   const a=new T.Vector3(w,0,d).applyMatrix4(T0),b=floorY(a.x,a.z);
   const dist=Math.abs((p.road==='x'?a.x:a.z)-p.roadC);
   if(dist<4.55||b===null||Math.abs(y-b)>.085)throw Error('Terrace floor/support outside checked zone '+p.gate+' '+dist);
   if(outerTrees.some(t=>Math.hypot(t.center[0]-a.x,t.center[2]-a.z)<.46+num))throw Error('Terrace overlaps previous planting '+p.gate);
   sample++;lim=Math.min(dist,lim);
   return {x:w,y:b-y,z:d};
  };
  const pts=[],faces=[];
  const localClear=ground(0,0,.55);pts.push(0,localClear.y+.29,0);
  const ring=[];
  for(let j=0;j<44;j++){
   const a=j*Math.PI*2/44,r=.965+.034*n(seed+j*147);
   const w=p.w*r*Math.cos(a),d=p.d*r*Math.sin(a),b=ground(w,d);
   pts.push(w,b.y+.25,d);const next=1+(j+1)%44;faces.push(0,next,j+1);
   ring.push(b);
   for(let l=0;l<2;l++){
    const k=seed+j*31+l*14;
    const brick=new T.IcosahedronGeometry(1,0).scale(.19+.14*n(k),.105+.085*n(k+5),.17+.13*n(k+13)).rotateY((n(k+9)-.5)*1.8);
    brick.translate(w*(1-l*.022),b.y+.062+l*.127,d*(1-l*.06));
    add('stone',brick,rock.clone().lerp(soil,.20+.21*n(k+91)),k,T0);
   }
  }
  const cap=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3));cap.setIndex(faces);cap.computeVertexNormals();
  add('soil',cap,soil,seed+191,T0);
  // Bench sits at the inner edge of the planted basin, not the main road.
  const bend=i===1?-1:1;
  for(const x of [-.65,.65]){
   ground(x,bend*.54);
   add('stone',new T.BoxGeometry(.195,.345,.30).translate(x,.383,bend*.54),rock,seed+880+x,T0);
  }
  for(let k=0;k<4;k++)add('wood',new T.BoxGeometry(1.68,.069,.09).translate(0,.571,bend*(.41+k*.104)),timber.clone().multiplyScalar(.92+.12*n(seed+k)),seed+k,T0);
  for(let j=0;j<172;j++){
   const u=seed+j*137,angle=2.399963*j,R=Math.sqrt(n(u))*.84,xx=Math.cos(angle)*p.w*R,zz=Math.sin(angle)*p.d*R;
   if(Math.abs(xx)<.94&&(zz*bend)>.31)continue;
   const c=ground(xx,zz),base=.235+c.y,w=.023+.033*n(u+41),h=.08+.27*n(u+10);
   const vex=[];
   for(let f=0;f<5;f++){
    const a=n(u+f*7)*6.2831, s=.14+.14*n(u+f*53),y=base+h*(.67+.42*n(u+f));
    vex.push(xx-w*Math.cos(a),base,zz+w*Math.sin(a),xx+w*Math.cos(a),base,zz-w*Math.sin(a),xx+s*Math.cos(a),y,zz+s*Math.sin(a));
   }
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vex,3));g.computeVertexNormals();
   add('plant',g,growth.clone().lerp(timber,.14*n(u+11)).multiplyScalar(.79+.32*n(u+28)),u,T0);
  }
  proof.push({gate:p.gate,center:[p.x,y,p.z],semiaxes:[p.w,p.d],newOriginalGroundSamples:sample,minOriginalApproachOffset:lim,existingRoadUnchanged:true});
 }
 const group=new T.Group();group.name='Three planted verge stops outside original gate traffic';
 for(const [kind,list] of Object.entries(mesh)){
  const g=mergeGeometries(list);list.forEach(x=>x.dispose());
  const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:kind==='plant'?T.DoubleSide:T.FrontSide}));
  m.castShadow=kind==='wood'||kind==='stone';m.receiveShadow=true;m.name=kind+' verge terraces';group.add(m);
 }
 scene.add(group);
 return {places:proof,triangles:group.children.reduce((v,m)=>v+m.geometry.attributes.position.count/3,0),batches:group.children.length,collidersChanged:false};
}
