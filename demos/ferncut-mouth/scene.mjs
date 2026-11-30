import * as T from 'three';
import {Sky} from 'three/addons/objects/Sky.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {runnel,trailpost,shard} from './kit.mjs';
import {weather} from './strata.mjs';
const spec=await (await fetch('../../project/layouts/w9a-rock-squeeze-study.json')).json();
const view=new URLSearchParams(location.search).get('view')??'approach';
const sc=new T.Scene(), cam=new T.PerspectiveCamera(54,1,.045,250), r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
sc.environment=pm.fromScene(env,.09).texture;sc.environmentIntensity=.22;env.dispose();pm.dispose();
sc.fog=new T.FogExp2('#bfcbab',.024);
const sky=new Sky();sky.scale.setScalar(195);const S=sky.material.uniforms;S.sunPosition.value.set(-3,2.3,8);S.turbidity.value=3.1;S.rayleigh.value=1.9;sc.add(sky);
sc.add(new T.HemisphereLight('#e4ecc5','#6c7864',1.12));
const sun=new T.DirectionalLight('#ffdf9d',2.75);sun.position.set(-15,20,11);sun.target.position.set(0,1,1);sc.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,top:22,bottom:-22,far:70});sun.shadow.normalBias=.028;
const lant=new T.PointLight('#6fa89d',7,13,1.7);lant.position.set(0,1.05,-4);sc.add(lant);
const stone=['#75796c','#858476','#676d64','#8b806d','#686a61','#817d6b'].map(c=>mat(c,.94));
const leaf=['#778444','#465f43','#527142','#708452','#889354'].map(c=>mat(c,.88));
const soil=['#78745d','#776e58','#877963','#6b7057','#8b8269'].map(c=>mat(c,.98));
const lining=['#48514b','#635a49','#877962','#5c594b'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.96,side:T.DoubleSide}));
const building=new T.Group(),ground=new T.Group(), plants=new T.Group(), wall=new T.Group(),safe=new T.Group();
const local=(s,y,w,h)=>[[-w,0],[-w*.91,h*.42],[-w*.71,h*.82],[-.59,h],[0,h],[.59,h],[w*.71,h*.82],[w*.91,h*.42],[w,0],[0,0]].map(([x,d])=>[x,y+d,s-60]);
const south=spec.profile.filter(a=>a[0]>=43),rings=south.map(a=>local(...a));
function flatquad(g,m,[a,b,c,d]){
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));q.computeVertexNormals();return mesh(g,q,m);
}
for(let n=0;n<rings.length-1;n++)for(let j=0;j<10;j++){
 const k=(j+1)%10, a=rings[n], b=rings[n+1];
 flatquad(building,lining[j>=8?3:n===rings.length-2?2:(n*7+j)%8<2?1:0],[a[j],a[k],b[k],b[j]]);
}
// Join the original mouth profile to an editorial uneven outer face. Keep three
// connected rock layers with a hollow opening instead of filling it with a box.
const opening=rings.at(-1);
const middle=opening.slice(0,9).map(([x,y,z],i)=>[x*1.22+(seed(i+19)-.5)*.14,y*1.18+.05,z+.15+(seed(i+72)-.5)*.23]);
const outer=middle.map(([x,y,z],i)=>[x*1.8+(seed(i+28)-.5)*.32,y*1.36+.02,z-.20+(seed(i+83)-.5)*.74]);
for(let j=0;j<8;j++){
 flatquad(wall,lining[(j+1)%3],[opening[j],opening[j+1],middle[j+1],middle[j]]);
 flatquad(wall,lining[j%3],[middle[j],middle[j+1],outer[j+1],outer[j]]);
}
const peak=[[ -9,-.05,-2],[-8,2.5,-2],[-6.9,5.7,-2],[-3.3,7.6,-3],[-.6,8.3,-3],[2.8,7.9,-2],[5.5,5.6,-2],[7.2,3.1,-2],[8.2,-.05,-2]];
for(let j=0;j<8;j++)flatquad(wall,lining[0],[outer[j],outer[j+1],peak[j+1],peak[j]]);
function rock(g,x,y,z,w,h,d,i){
 const o=mesh(g,shard(w,h,d,i),stone[i%stone.length],x,y,z);
 o.rotation.y=(seed(i+111)-.5)*1.3;return o;
}
for(let i=0;i<37;i++){
 const side=i%2?-1:1,x=side*(2.94+4.61*seed(i+222)),z=-5.2+3.38*seed(i+34);
 const o=rock(wall,x,-.23,z,2.5+3.2*seed(i+135),2.8+4.7*seed(i+70),1.3+3*seed(i+93),i*3+2);
 const b=new T.Box3().setFromObject(o,true);o.position.x+=side*Math.max(0,1.93-(side>0?b.min.x:-b.max.x));
}
for(let i=0;i<17;i++){
 const x=(i-8)*.94,z=-2.27-seed(i+81)*1.56,y=4.17+seed(i+73)*1.71;
 rock(wall,x,y,z,1+seed(i+4)*2.3,.43+seed(i+78)*1.4,1.4+seed(i+267)*1.3,i+82);
}
for(let i=0;i<24;i++){
 const side=i%2?-1:1,x=side*(2.54+6.21*seed(i+401)),z=.8+7.36*seed(i+442);
 rock(safe,x,-.08,z,.43+1.11*seed(i+121),.19+.68*seed(i+191),.5+.82*seed(i+98),i+111);
}
function walkY(x,z){return .016*Math.sin(x*2.9)-.014*Math.sin(z*.41)+.08*Math.min(3,Math.max(0,Math.abs(x)-1.39))}
const pathVerts=[],pathIdx=[],cols=73,rows=81;
for(let k=0;k<rows;k++)for(let j=0;j<cols;j++){
 const x=(j-(cols-1)/2)*.50,z=k*.36;
 let y=walkY(x,z);if(z<.38&&Math.abs(x)<1.94)y*=z/.38;
 if(Math.abs(x)>2.0)y+=(seed(j*71+k)-.5)*.087+(Math.sin(x*.73+z)*Math.cos(z*.21))*.04;
 pathVerts.push(x,y,z);
}
for(let k=0;k<rows-1;k++)for(let j=0;j<cols-1;j++){
 const a=k*cols+j,b=a+cols;pathIdx.push(a,b,a+1,a+1,b,b+1);
}
const pg=new T.BufferGeometry(),colors=[];
pg.setAttribute('position',new T.Float32BufferAttribute(pathVerts,3));pg.setIndex(pathIdx);pg.computeVertexNormals();
for(let i=0;i<pathVerts.length;i+=3){
 const x=pathVerts[i],z=pathVerts[i+2],pat=seed(i+1),a=Math.abs(x-.18*Math.sin(z*.31));const c=soil[a<1.65?2:a<2.4?4:pat>.38?3:0].color.clone();
 c.multiplyScalar(.89+.23*pat);colors.push(c.r,c.g,c.b);
}
pg.setAttribute('color',new T.Float32BufferAttribute(colors,3));
const path=mesh(ground,pg,new T.MeshStandardMaterial({vertexColors:true,roughness:.99}));
const support=box(ground,soil[3],0,-.59,8,70,.12,100);
for(let i=0;i<50;i++){
 const z=3+seed(i+98)*25,x=(3.5+seed(i+200)*12)*(i%2?-1:1);
 rock(ground,x,walkY(x,z)-.34,z,.61+seed(i+170)*2.2,.36+seed(i+185)*1.7,1.4,i+171);
}
function fern(g,x,y,z,scale,offset){
 const n=6,v=[];
 for(let k=0;k<n;k++){
  const a=(k+.25*seed(k+offset))*Math.PI*2/n,s=Math.sin(a),c=Math.cos(a);
  const H=scale*(.59+.31*seed(offset+2*k)),W=scale*(.49+.32*seed(offset+4*k));
  const p=t=>new T.Vector3(x+c*t*W,y+H*Math.sin(t*2.21),z+s*t*W);
  for(let j=1;j<9;j++){
   const t=j/9,u=p(t),v2=p(t+.085),width=scale*Math.sin(Math.PI*t)*.21;
   for(const side of [-1,1]){const m=u.clone().add(new T.Vector3(-s*side*width,.045*scale,c*side*width)).lerp(v2,.3);
    v.push(...u.toArray(),...m.toArray(),...v2.toArray(),...v2.toArray(),...m.toArray(),...u.toArray());
   }
  }
 }
 const f=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(v,3));f.computeVertexNormals();mesh(g,f,leaf[offset%leaf.length]);
}
for(let i=0;i<138;i++){
 const x=(i%2?-1:1)*(2.04+seed(i+133)*8.4),z=seed(i+633)*18+.20;
 fern(plants,x,walkY(x,z)-.04,z,.26+.46*seed(i+883),i+19);
}
function skirt(radius,height,off){
 const v=[],ix=[],n=18;
 for(let j=0;j<5;j++)for(let i=0;i<n;i++){
  const a=Math.PI*2*i/n,fr=[.66,1,.66,.33,.026][j];
  const r=radius*fr*(i%2===0?1:.75)*(.87+.27*seed(off+13*i+j));
  const y=height*[.03,0,.32,.67,1][j]+height*(seed(off+i*19+j)-.50)*(j<2?.27:.14);
  v.push(r*Math.cos(a)+height*j*.012,y,r*Math.sin(a));
 }
 for(let j=0;j<4;j++)for(let i=0;i<n;i++){const x=j*n+i,y=j*n+(i+1)%n;ix.push(x,y+n,y,x,x+n,y+n);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);
 const flat=g.toNonIndexed();flat.computeVertexNormals();return flat;
}
for(let i=0;i<61;i++){
 const back=i>25,x=(i%2?-1:1)*(2.9+seed(i+941)*(back?23:9.2)),z=back?-13+seed(i+155)*9:3.9+seed(i+155)*19.6,height=(back?4.1:2.1)+3.9*seed(i+169);
 const treeY=walkY(x,z);rod(plants,soil[1],[x,treeY,z],[x-.13,treeY+height,z+.14],.097,.042,8);
 for(let j=0;j<4;j++){
  const h=height*(.43+j*.15),w=height*(.29-j*.038);
  const o=mesh(plants,skirt(w,height*.45,i*109+j*19),leaf[(i+j)%5],x-.1,treeY+h-height*.23,z+.12);o.rotation.y=seed(i)*3.14+j*.46;
 }
}
for(let i=0;i<14;i++){
 const x=(i-7)*4.9,z=30+7*seed(i+210);rock(ground,x,-.75,z,7+seed(i+333)*7,1.9+2*seed(i+91),5.3,i+243);
}
const add=g=>{const o=batch(g);sc.add(o);return o};
const terrain=path;
terrain.receiveShadow=true;sc.add(terrain);
ground.remove(path);add(ground);const liner=add(building),artWall=add(wall);add(plants);const near=add(safe);
weather([liner,artWall,near],terrain);
const mark=trailpost(), drain=runnel();
mark.position.set(-2.22,walkY(-2.22,2.84),2.84);mark.rotation.y=-.22;
drain.position.set(2.49,.08,2.07);drain.rotation.y=.035;
sc.add(mark,drain);
const water=new T.Mesh(new T.PlaneGeometry(.39,3.92),new T.MeshStandardMaterial({color:'#5c8074',metalness:.35,roughness:.26}));
water.rotation.x=-Math.PI/2;water.position.set(2.489,.179,2.07);water.rotation.z=-.035;sc.add(water);
const inside=new T.PointLight('#91b5a6',6,8,1.9);inside.position.set(.8,1.1,-2.7);sc.add(inside);
sc.updateMatrixWorld(true);
const pos=()=>{const phone=innerWidth/innerHeight<.72;
 const views={
  approach:[[phone?-1.1:-3.35,phone?2.30:2.52,phone?13.7:12.1],[.04,1.82,0]],
  return:[[phone?.04:.44,phone?.7:.68,phone?-4.32:-3.57],[.19,.05,5.8]],
  detail:[[phone?1.92:5.38,phone?2.6:2.25,phone?8.45:5.79],[phone?.01:.46,.74,.96]]
 };
 const [a,b]=views[view]??views.approach;cam.fov=phone?65:53;cam.position.set(...a);cam.lookAt(...b);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,cam);
};
window.addEventListener('resize',pos);pos();
const ray=new T.Raycaster(), V=(x,y,z)=>new T.Vector3(x,y,z);
const block=[mark,drain];
let walk=0,clear=0,facade=0,ramp=0;
for(let k=0;k<=45;k++)for(let j=-6;j<=6;j++){
 const z=k*.28+.021,x=j*.20;
 ray.set(V(x,2,z),V(0,-1,0));ray.far=3;
 const y=ray.intersectObject(terrain)[0]?.point.y;if(Number.isFinite(y)&&Math.abs(y)<.1)walk++;
 if(!ray.intersectObjects(block,true).length)clear++;
}
for(let i=1;i<=51;i++){
 const z=-i*.33-.011,f=south.findIndex(p=>p[0]-60>z),a=south[Math.max(0,f-1)],b=south[Math.max(1,f)];
 const ratio=(z+60-a[0])/(b[0]-a[0]),y=T.MathUtils.lerp(a[1],b[1],ratio);
 ray.set(V(.09,3,z),V(0,-1,0));ray.far=15;
 const hits=ray.intersectObject(liner,true);
 if(hits.some(s=>Math.abs(s.point.y-y)<.002))ramp++;
 // Sample a sight corridor through the facade from the apron, inside the
 // original mouth only; wall and decoration must not occupy it.
}
for(let i=-5;i<=5;i++)for(let j=0;j<9;j++){
 ray.set(V(i*.22,.35+j*.21,2),V(0,0,-1));ray.far=2.41;
 if(!ray.intersectObjects([artWall,...block],true).length)facade++;
}
window.ferncutProof=()=>({view,walk,clear,walkTotal:598,ramp,rampTotal:51,facade,facadeTotal:99,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
