import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=s=>new T.Color(s),V=(...p)=>new T.Vector3(...p);
const stone=C('#a1957e'),cap=C('#b9aa8a'),mortar=C('#77776b'),slate=C('#5b625b'),oak=C('#594e40');
const rand=n=>{const u=Math.sin(n*72.365+1.29)*12427.16;return u-Math.floor(u);};
const gateX=-36,gateZ=60;
const poly=(d,kind,points,t,c,k)=>d.add(kind,surf(points.flat(),[0,1,2,0,2,3]),c,t,.021,k);

// Four battered returns make the thin gate pylons read as masses carrying
// the wall. Every stone stays outside the full existing twelve metre mouth.
export function buildRangeLandingStructures({scene,base,floorY}){
 const meshes=[];base.traverse(o=>{if(o.isMesh)meshes.push(o);});
 const d=drafter(),ray=new T.Raycaster(),root=new T.Group(),proof=[];
 root.name='Range Gate, limestone wing buttresses';
 for(const side of [-1,1])for(const end of [-1,1]){
  const from=V(gateX+side*6.74,1.4,gateZ+end*2.7);
  ray.set(from,V(0,0,-end));ray.far=2.65;
  const hit=ray.intersectObjects(meshes,false).find(h=>Math.abs(h.point.z-gateZ)<1.61);
  if(!hit)throw Error('Range buttress missing native pier');
  const donor=Math.abs(hit.point.z-gateZ),z0=donor-.10,z1=donor+(end>0?.96:1.11);
  const samples=[];
  for(const x of [6.21,6.95,7.84])for(const z of [z0+.15,(z0+z1)*.5,z1-.13]){
   const y=floorY(gateX+side*x,gateZ+end*z);
   if(y!==null&&y>=-.12&&y<=.62)samples.push(y);
  }
  if(samples.length<6)throw Error('Range buttress missing ground '+samples);
  const floor=Math.min(...samples);
  const mat=new T.Matrix4().makeTranslation(gateX,0,gateZ);
  const add=(kind,g,c,k)=>{
   g.computeBoundingBox();
   if(side>0?g.boundingBox.min.x<6.13:g.boundingBox.max.x> -6.13)throw Error('Blocked Range aperture');
   d.add(kind,g,c,mat,.024,k);
  };
  const profile=(lo,high,x,top,sz,ez)=>
    new T.ExtrudeGeometry(new T.Shape([[x,sz],[top,sz],[top,ez],[x,ez]].map(p=>new T.Vector2(...p))),{depth:high-lo,bevelEnabled:false})
      .rotateX(-Math.PI/2).translate(0,lo,0);
  const slab=(lo,hi,a,b,c,e,tone,k)=>add('limestone',
     profile(lo,hi,Math.min(side*a,side*b),Math.max(side*a,side*b),Math.min(-end*c,-end*e),Math.max(-end*c,-end*e)),tone,k);
  let blocks=0;
  // A tapered stepped breast is built as offset solids, not markings on a box.
  const count=15,h=.27;
  for(let j=0;j<count;j++){
   const t=j/count, l=floor-.043+j*h, r=l+h-.019, edge=z1-(z1-z0-.12)*t**1.57;
   const inside=6.14+.11*t,outside=7.91-.69*t;
   slab(l-.013,r+.014,inside+.039,outside-.037,z0,edge-.035,mortar,j+44);
   const cut=j%2?inside+.78*(outside-inside):inside+.36*(outside-inside);
   for(const [i,a,b] of [[0,inside,cut-.015],[1,cut+.012,outside]]){
    slab(l+.008*rand(j*23+i),r-.009*rand(j+i*29),a,b,z0,edge-.032*rand(j*83+i*44),
      stone.clone().lerp(cap,.13+.4*rand(j*33+side*7+end*4+i)).multiplyScalar(.84+.27*rand(j*64+i*83)),j*9+i);
    blocks++;
   }
  }
  for(const [j,c] of [[0,1],[4,.943],[9,.714],[15,.195]]){
   const l=floor-.043+j*h+.003, edge=z0+(z1-z0)*c;
   slab(l-.047,l+.085,6.135+.066*j/15,7.99-.65*j/15,z0,edge+.055,cap.clone().multiplyScalar(.87+.15*rand(j+end)),81+j);
  }
  proof.push({side,end,seat:[gateX+side*6.95,floor,gateZ+end*(z1-.13)],donor:hit.object.name,minOffset:6.135,footingSamples:samples,blocks});
 }
 const batches=d.attach(root);scene.add(root);
 return {piers:proof,batches,clearWidth:12,baselineUnchanged:true};
}

// A tall north pump gallery cut into the actual street wall. Deep openings
// in one connected masonry mass are structural at walking distance; there
// are no freestanding props and the north door retains its original axis.
export function buildPumpNorthGallery({d,t,w,h,s,frontWall}){
 const openings=[{x:-4.18,r:1.38,l:.57,s:2.65,v:.61},{x:3.62,r:1.74,l:.51,s:2.44,v:.87}];
 const curve=(p,e=0)=>[[p.x-p.r-e,p.l-e],[p.x+p.r+e,p.l-e],...Array.from({length:22},(_,i)=>{
  const a=Math.PI*i/21;return [p.x+(p.r+e)*Math.cos(a),p.s+(p.v+e)*Math.sin(a)];
 })];
 const add=(m,ps,a,b,c,k)=>d.add(m,prism(ps,a,b),c,t,.022,k);
 const rect=(a,l,b,h)=>[[a,l],[b,l],[b,h],[a,h]];
 frontWall(d,w,h,t,s,{doors:true,back:true,serviceFace:{cuts:openings.map(p=>curve(p))},foundation:()=>{
  for(let j=0;j<10;j++){
   let a=-w*.50+.01,k=0;const l=.075+j*.313,hi=l+.286;
   while(a<w*.50-.065){
    const seed=j*71+k*781,b=Math.min(w*.50-.015,a+.45+.46*rand(seed));
    if(![...openings,{x:0,r:1.04,l:0,s:2.17,v:.62}].some(p=>a<p.x+p.r+.22&&b>p.x-p.r-.22&&l<p.s+p.v+.21&&hi>p.l-.20))
     add('limestone',[[a+.025,l],[b-.019,l+.012],[b,hi-.041],[b-.034,hi],[a+.019,hi-.017],[a,l+.045]],-.064,.055+.047*rand(seed+9),stone.clone().lerp(cap,.25+.4*rand(seed+7)),seed);
    a=b+.015;k++;
   }
  }
 }});
 for(const [i,p] of openings.entries()){
  add('oak',curve(p),-.36,-.32,oak.clone().multiplyScalar(.64),2+i);
  for(const side of [-1,1])for(let j=0;j<6;j++){
   const y=p.l+j*(p.s-p.l)/6,dy=(p.s-p.l)/6;
   add('limestone',rect(p.x+side*p.r-.108,y+.009,p.x+side*p.r+.108,y+dy-.008),-.294,.14-.024*rand(j*41+i),cap.clone().multiplyScalar(.87+.18*rand(j*71+side+i)),j+i*41);
  }
  for(let j=0;j<17;j++){
   const a=Math.PI*(j+.075)/17,b=Math.PI*(j+.93)/17,e=j===8?.285:.218;
   const P=(s,a)=>[p.x+(p.r+s)*Math.cos(a),p.s+(p.v+s)*Math.sin(a)];
   add('limestone',[P(0,a),P(e,a),P(e,b),P(0,b)],-.29,.157,cap.clone().multiplyScalar(.83+.26*rand(j*61+i*37)),j+i*19);
  }
  add('limestone',rect(p.x-p.r-.21,p.l-.139,p.x+p.r+.21,p.l+.042),-.33,.219,stone,i);
  for(let j=0;j<13;j++){
   const u=(j+.5)/6.5-1,x=p.x+p.r*u,y=p.s+p.v*Math.sqrt(1-u*u)-.09,r=p.r/13-.011;
   add('oak',rect(x-r,p.l+.051,x+r,y),-.278,-.22,oak.clone().multiplyScalar(.85+.29*rand(j*83+i*17)),j+i*19);
  }
  for(const y of [1.09,1.68])d.box('iron',p.r*1.91,.041,.037,p.x,y,-.185,C('#505346'),t);
 }
 // Continuous pitched cap joins the two recessed spaces and round door.
 const y=(x,z)=>3.86-.67*z+.088*Math.cos(x*.43);
 for(let i=0;i<35;i++){
  const a=-6.22+i*.355,b=a+.345;
  for(let j=0;j<3;j++){
   const k=i*37+j*171,u=j*.127,v=u+.14;
   poly(d,'tile',[[a,y(a,u),u],[a+.019,y(a,v),v],[b-.014,y(b,v),v],[b,y(b,u),u]],t,slate.clone().multiplyScalar(.83+.29*rand(k)),k);
  }
 }
 d.box('oak',12.41,.128,.092,0,3.59,.378,oak,t);
 for(const x of [-5.89,-2.42,1.22,5.87]) d.bar('oak',[x,3.26,.024],[x,3.579,.37],.091,.08,oak,t);
 return {lot:34,face:'north',openings:2,depth:.32,canopyProjection:.424,keptDoor:true};
}

export function surfaceRangeLanding(scene){
 const donors=[],styles=new Map();
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||!o.visible||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial)return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.y>.29||b.min.y<-.26||b.max.x<=-42.1||b.min.x>=-29.9||b.max.z<32||b.min.z>66)return;
  const old=o.material;
  if(!/stone|carriage|threshold|setts|paving|ground|route|road|gravel|saddle/i.test([o.name,o.parent?.name,old.name].join(' ')))return;
  if(!styles.has(old)){
   const m=old.clone();
   m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/range-landing-setts-v2';
   m.onBeforeCompile=(s,r)=>{
    old.onBeforeCompile.call(old,s,r);
    s.vertexShader='varying vec3 rangeLandingP;\n'+s.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\n rangeLandingP=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=`varying vec3 rangeLandingP;
     float rdlHash(vec2 p){p=fract(p*vec2(.1231,.113));p+=dot(p,p.yx+31.75);return fract(p.x*p.y);}
     float rdlNoise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(rdlHash(a),rdlHash(a+vec2(1,0)),b.x),mix(rdlHash(a+vec2(0,1)),rdlHash(a+vec2(1)),b.x),b.y);}
    `+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     {
      vec3 p=rangeLandingP;
      vec3 n=abs(normalize(cross(dFdx(p),dFdy(p))));
      float x=p.x+36.+.21*sin((p.z-55.)*.27);
      float z=p.z;
      float span=smoothstep(32.3,38.2,z)*(1.-smoothstep(63.,66.,z));
      float width=4.02+.36*cos(z*.23)+.21*sin(z*.71);
       float mixAmt=span*smoothstep(.71,.94,n.y)*(1.-smoothstep(4.7,5.95,abs(x)))*(1.-smoothstep(.19,.285,p.y));
      float across=1.-smoothstep(.16,.375,abs(abs(x)-width));
      float drains=(1.-smoothstep(.112,.29,abs(abs(x)-width-.36)))*.74;
      float crossBand=1.-smoothstep(.76,1.11,abs(z-51.7)+.12*sin(1.6*x));
      float sideways=rdlNoise(vec2(x,z)*.23);
       vec3 existing=diffuseColor.rgb;
      vec3 worn=existing*mix(vec3(.90,.94,.91),vec3(1.055,1.033,.992),sideways*.78+.22);
      float splash=smoothstep(.11,.81,rdlNoise(vec2(x*1.82,z*.37)));
      worn*=1.-.19*drains*(.50+.50*splash);
      worn*=1.+.094*across+.075*crossBand;
      diffuseColor.rgb=mix(existing,worn,mixAmt);
      roughnessFactor=mix(roughnessFactor,.82-.18*drains,.41*mixAmt);
     }`);
   };
   styles.set(old,m);
  }
  o.material=styles.get(old);donors.push(o.name);
 });
 if(donors.length<3)throw Error('Range landing finish missing terrain donors');
 return {donors,materials:styles.size,visualOnly:true};
}
