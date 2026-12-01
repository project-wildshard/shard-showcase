import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {seed} from '../bracken-deck/kit.mjs';
import {origin,grade,size} from './kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'shoulder',mobile=innerWidth/innerHeight<.72;
const shots={
 shoulder:[[[-160,3.02,-133.5],[-124,2.3,-144.9]],[[-150.4,3.02,-130.9],[-109,2.15,-142.4]]],
 overview:[[[-146,41,-102],[-137,0,-145]],[[-140,56,-99],[-133,0,-156]]],
 bells:[[[-134.48,1.05,-131.30],[-132.20,.94,-133.30]],[[-133.37,1.12,-131.65],[-132.33,1.01,-133.38]]],
};
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='overview'?65:57):51,innerWidth/innerHeight,.057,350);
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.96;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#9eafb9');scene.fog=new T.FogExp2('#adbdbe',.0055);
const sky=new T.Mesh(new T.SphereGeometry(315,34,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;
 float h(vec2 x){return fract(sin(dot(x,vec2(117.7,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float e=max(0.,d.y);vec3 sky=mix(vec3(.86,.79,.67),vec3(.12,.45,.69),smoothstep(0.,.88,sqrt(e)));
 vec2 uv=d.xz/(e+.21)*2.7;float q=n(uv)*.44+n(2.*uv)*.29+n(uv*4.)*.19+n(uv*7.)*.08;
 sky=mix(sky,vec3(.88,.87,.79),smoothstep(.575,.725,q)*smoothstep(.022,.18,e)*.92);
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;sky.position.x=from[0];sky.position.z=from[2];scene.add(sky);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.105).texture;scene.environmentIntensity=.24;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#d4e8fc','#665542',.74));
const sun=new T.DirectionalLight('#ffdfad',2.45);sun.position.set(-167,34,-98);sun.target.position.set(-126,0,-146);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-56,right:56,bottom:-51,top:51,near:.3,far:130});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#a1c6da',.48);rim.position.set(20,15,39);scene.add(rim);

function grain(b,colors,repeat){
 const c=document.createElement('canvas');c.width=c.height=512;const p=c.getContext('2d');p.fillStyle=b;p.fillRect(0,0,512,512);
 for(let i=0;i<10380;i++){
  const x=seed(i*47+32)*512,y=seed(i*29+5)*512,r=seed(i*81+12);
  p.globalAlpha=.08+r*.21;p.fillStyle=colors[i%colors.length];p.fillRect(x,y,.33+r*2.37,.27+r*1.57);
 }
 for(let i=0;i<119;i++){
  const x=seed(i*807+72)*512,y=seed(i*649+1)*512; p.globalAlpha=.044+seed(i*343)*.072;p.fillStyle=colors[i%colors.length];p.beginPath();
  p.ellipse(x,y,8+seed(i*55)*48,5+seed(i*29)*28,i*2.39996,0,6.28);p.fill();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);
 return new T.MeshStandardMaterial({map:t,roughness:.95});
}
const V=(...x)=>new T.Vector3(...x);
const TAU=Math.PI*2;
const read=async p=>{const r=await fetch('../../project/layouts/'+p);if(!r.ok)throw Error(p);return r.json()};
const L=new GLTFLoader(),load=p=>L.loadAsync(p).then(d=>d.scene);
const [X,Y,Z]=origin;
const ovalD=(x,z)=>Math.hypot(Math.max(Math.abs(x+122)-60,0),z+186);
const source=(x,y,z)=>[x,z,-y];
const place=(o,x,y,z,yaw=0,s=1)=>{
 o.position.set(x,y,z);o.rotation.y=yaw;o.scale.setScalar(s);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});
 scene.add(o);o.updateMatrixWorld(true);return o;
};
const r=(k,a,b)=>T.MathUtils.lerp(a,b,seed(k));
const earth=grain('#a68d67',['#c9a879','#958162','#baaa83','#60503a'],[57,68]);
const turf=grain('#e2d5a8',['#62602f','#b8af78','#bdb47d','#4e4a31'],[19,9]).map;
const floor=(x,z)=>{
 const dx=Math.max(X-x,0,x-X-58),dz=Math.max(Z-z,0,z-Z-27),d=Math.hypot(dx,dz);
 return -.34*Math.exp(-d*.61)-.007+.007*Math.exp(-d*8);
};
function base(){
 const g=new T.PlaneGeometry(410,310,180,160).rotateX(-Math.PI/2).translate(-122,0,-177);
 const p=g.attributes.position,c=[],col=new T.Color(),a=new T.Color('#767d4b'),b=new T.Color('#a99b68'),dry=new T.Color('#aa9875');
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),d=ovalD(x,z);
  const h=(.8+2.0*Math.sin(x*.045+z*.027)**2+2.20*Math.cos(z*.044-x*.036)**2)*Math.max(0,Math.min(1,(Math.abs(d-38)-20)/25));
  const y= (x>=X-.16&&x<=X+58.16&&z>=Z-.16&&z<=Z+27.16 ?-.6 : floor(x,z))+h;
  p.setY(i,y);col.copy(a).lerp(b,.47+.24*Math.sin(x*.14+z*.26)+.16*Math.sin(x*.40-z*.31)).lerp(dry,Math.max(0,1-Math.abs(d-38)/7)*.70);
  col.multiplyScalar(r(i*7+26,.87,1.11));c.push(col.r,col.g,col.b);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,map:grain('#f4e8c0',['#807646','#d7ce9c','#a69d71','#555130'],[95,83]).map}));m.receiveShadow=true;scene.add(m);
}
function track(){
 const pts=[];
 for(let i=0;i<=48;i++)pts.push([-182+120*i/48,148]);
 for(let i=1;i<=48;i++){const t=-Math.PI*.5+Math.PI*i/48;pts.push([-62+38*Math.cos(t),186+38*Math.sin(t)])}
 for(let i=1;i<=48;i++)pts.push([-62-120*i/48,224]);
 for(let i=1;i<48;i++){const t=Math.PI*.5+Math.PI*i/48;pts.push([-182+38*Math.cos(t),186+38*Math.sin(t)])}
 const p=[],ix=[],uv=[],N=pts.length;
 for(let i=0;i<N;i++){
  const [x,y]=pts[i],a=pts[(i+N-1)%N],b=pts[(i+1)%N],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);
  for(const side of [-6,6]){
   const q=x-dy/d*side,w=y+dx/d*side;p.push(q,.04,-w);uv.push((q+224)/210,w/235);
  }
  const n=2*i,k=(n+2)%(2*N);ix.push(n,n+1,k,k,n+1,k+1);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 earth.side=T.DoubleSide;const mesh=new T.Mesh(g,earth);mesh.receiveShadow=true;scene.add(mesh);mesh.updateMatrixWorld(true);return {mesh,pts};
}
function sward(){
 const p=[],c=[],ix=[],col=new T.Color();
 for(let i=0;i<45500;i++){
  const x=r(i*199+50,.15,57.85),z=r(i*107+81,.15,26.85),key=i*67+913;
  const f=.57+.24*Math.sin(x*.275+z*.79)+.10*Math.sin(x*.89-z*.39);
  if(seed(i*41+77)>f||Math.abs(z-(5+.8*Math.sin(x*.19)))<.68||Math.hypot(x-35.15,z-7.55)<1.35)continue;
  const y=grade(x,z)-.01,h=r(i*49+11,.06,.30)*(z<1.3?.49:1),a=r(i*99+1,0,TAU),w=r(i*151+20,.0038,.014),dx=Math.cos(a)*w,dz=Math.sin(a)*w,n=p.length/3;
  p.push(X+x-dx,y,Z+z-dz,X+x+dx,y,Z+z+dz,X+x+dx*.55+h*.103,y+h*.59,Z+z+dz*.55+h*.093,X+x-dx*.55+h*.103,y+h*.59,Z+z-dz*.55+h*.093,X+x+h*.29,y+h,Z+z+h*.23);ix.push(n,n+1,n+2,n,n+2,n+3,n+3,n+2,n+4);
  col.set(['#667641','#90814b','#a8a46e','#bfb47a','#798851'][Math.floor(seed(key)*5)]);for(const m of [.58,.58,.96,.96,1.21])c.push(col.r*m,col.g*m,col.b*m);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1}));m.receiveShadow=true;scene.add(m);m.updateMatrixWorld(true);return m;
}
function scatterPebbles(){
 const m=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:1}),260);
 const o=new T.Object3D(),c=new T.Color();
 for(let i=0;i<m.count;i++){
  const x=r(i*89+1,1,57),z=5+.8*Math.sin(x*.19)+r(i*61+7,-1.39,1.39);
  const s=r(i*31+87,.037,.17);o.position.set(X+x,grade(x,z)-s*.08,Z+z);o.rotation.set(r(i*3,.1,.85),i*.792,r(i*21,-1,1));o.scale.set(s,s*.44,s*.67);
  o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(['#8d7654','#bca786','#82775d','#a5977d'][i%4]));
 }
 m.receiveShadow=true;scene.add(m);m.updateMatrixWorld(true);return m;
}
async function main(){
 const layout=await read('w10b-riding-course-study.json');
 if(layout.oval.center_blender_xy_m.join()!=='-122,186'||layout.oval.track_width_m!==12||layout.oval.half_straight_m!==60||layout.oval.centerline_radius_m!==38||layout.rings.placements.length!==8)throw Error('W10b source changed');
 const names=['ring','gantry','timer','jump','oak','conifer'];
 const [bank,flower,...donors]=await Promise.all([load('./wsc-module-080-foxglove-bank.glb'),load('./wsc-prop-137-ridgeline-foxglove.glb'),...names.map(k=>load('../../'+layout.donor_meshes[k].path))]);
 const [ring,gantry,timer,jump,oak,fir]=donors;
 base();const {mesh,pts}=track(),props=[];
 const A=place(bank,...origin),plants=[],R=Math.PI/180; A.traverse(o=>{if(o.isMesh){o.material.map=turf;o.material.needsUpdate=true;}});
 function plant(x,z,sc=1,yaw=0){plants.push(place(flower.clone(true),X+x,grade(x,z),Z+z,yaw,sc))}
 for(const [x,z,s] of [[36.75,5.7,1.2],[36.25,5.73,.97],[37.35,5.30,.82],[37.24,6.15,1.04],[35.91,5.18,.73],[38.06,5.63,.74],[35.35,6.18,.86]])plant(x,z,s,x*2.39996);
 for(let i=0;i<88;i++){
  const x=r(i*797+44,1.4,56.9),z=r(i*641+53,2,25.3);
  if(seed(i*77+58)<.33+.43*Math.sin(x*.25+z*.46)**2&&Math.hypot(x-36.5,z-5.8)>1.35)plant(x,z,r(i*43+48,.55,1.27),i*2.39996);
 }
 const G=sward(),stones=scatterPebbles();
 for(const [x,z,s] of [[9.6,16.7,1.17],[15.9,20.4,.86],[25.8,18.3,1.36],[39.2,19.9,1.12],[51.6,17.33,.95]])props.push(place(oak.clone(true),X+x,grade(x,z)-.03,Z+z,x*2.39996,s));
 for(let i=0;i<34;i++)place(fir.clone(true),-244+i*7.12,0,-242+r(i*51+3,-7.1,5.8),i*2.3999,r(i*13+24,.73,1.46));
 for(const p of layout.rings.placements)place(ring.clone(true),...source(...p.origin_blender_m),R*p.yaw_deg,layout.rings.uniform_scale);
 for(const [x,y] of layout.jumps.r02_wip_blender_xy_m)place(jump.clone(true),...source(x,y,0),Math.PI/2);
 place(gantry,...source(...layout.timer.gantry_blender_xy_m,0),Math.PI/2);
 place(timer,...source(...layout.timer.timer_blender_xyz_m),Math.PI/2);
 const ray=new T.Raycaster(),down=V(0,-1,0);let floorHits=0,minSetback=Infinity,bankHits=0,gradeDelta=0;const additions=[A,G,stones,...plants,...props];
 for(let i=0;i<pts.length;i+=3){
  const [x,y]=pts[i],a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);
  for(let w=-5.86;w<=5.87;w+=1.172){
   ray.set(V(x-dy/d*w,5,-(y+dx/d*w)),down);const h=ray.intersectObject(mesh,true)[0];
   if(h&&Math.abs(h.point.y-.04)<1e-6)floorHits++;
  }
 }
 for(const o of additions){const box=new T.Box3().setFromObject(o,true);minSetback=Math.min(minSetback,box.min.z+142)}
 for(let i=1;i<=56;i+=2)for(let j=1;j<=26;j+=2){
  ray.set(V(X+i,5,Z+j),down);const h=ray.intersectObject(A,true)[0];if(h){bankHits++;gradeDelta=Math.max(gradeDelta,Math.abs(h.point.y-grade(i,j)))}
 }
 window.bankProof=()=>({view,laneProbes:floorHits,bankProbes:bankHits,gradeDelta:+gradeDelta.toFixed(7),minSetback:+minSetback.toFixed(5),trackVertices:pts.length*2,course:layout.oval,rings:layout.rings.placements.length,jumps:layout.jumps.count,foxgloveClumps:plants.length,reusedOaks:props.length,renderCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles});
 renderer.render(scene,camera);document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;throw e});
