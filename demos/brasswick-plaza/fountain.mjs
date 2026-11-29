import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Bounds of tracked WSC-PROP-018: water <= 0.62 m, outer coping <= 4.26 m.
export const design = Object.freeze({ waterY:.64, waterRadius:3.64, copingRadius:4.26,
  startRadius:1.96, splashRadius:3.17, nozzleY:1.07, count:8 });
export function jetPoint(angle,u) {
  const d=design, r=T.MathUtils.lerp(d.startRadius,d.splashRadius,u);
  return new T.Vector3(Math.sin(angle)*r, T.MathUtils.lerp(d.nozzleY,d.waterY,u)
    + 1.93*u*(1-u), Math.cos(angle)*r);
}
const bronze = new T.MeshStandardMaterial({color:0x8d5832,roughness:.35,metalness:.72});
const patina = new T.MeshStandardMaterial({color:0x487b6c,roughness:.8,metalness:.26});
const rim = new T.MeshStandardMaterial({color:0xc7954b,roughness:.28,metalness:.67});
const hollow = new T.MeshStandardMaterial({color:0x152e28,roughness:.64});
const stream = new T.MeshStandardMaterial({color:0x99dfde,roughness:.24,metalness:.14,transparent:true,opacity:.68,depthWrite:false});
const ringMat = new T.MeshBasicMaterial({color:0xb8f2ec,transparent:true,opacity:.44,depthWrite:false,side:T.DoubleSide});
const waterMat = new T.ShaderMaterial({
  uniforms:{ time:{value:0} },
  vertexShader:`
  varying vec2 p; 
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
  uniform float time; varying vec2 p;
  void main(){
    float r=length(p);
    float cross1=sin(dot(p,vec2(11.,7.))+sin(p.y*5.-time*1.8)*1.9-time*1.5);
    float cross2=sin(dot(p,vec2(-8.,13.))+sin(p.x*3.+time*1.4)*2.4+time*1.9);
    float fine=sin(dot(p,vec2(37.,-33.))+cross1*2.4+time*2.4);
    float caustic=pow(clamp(1.-abs(cross1+cross2)*2.,0.,1.),6.);
    float n=.39+.15*cross1+.11*cross2+.06*fine;
    vec3 c=mix(vec3(.014,.115,.125),vec3(.095,.42,.44),n);
    float edge=smoothstep(3.21,3.63,r);
    c+=vec3(.035,.13,.12)*edge+vec3(.19,.34,.27)*caustic*.48;
    float glint=pow(max(0.,.59*cross1+.41*cross2),11.);
    c+=glint*vec3(.31,.70,.69);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
});
const nozzleProfile = [[0,0],[.16,0],[.17,.035],[.13,.073],[.09,.136],
  [.081,.22],[.103,.24],[.103,.286],[.078,.305],[.055,.295],[.052,.251],[0,.251]];
function lathe(points,mat) { return new T.Mesh(new T.LatheGeometry(points.map(([r,z])=>new T.Vector2(r,z)),20),mat); }

export function makeFountain() {
  const group=new T.Group(), d=design;
  group.name='Brasswick fountain · shaped patinated bronze and moving water';
  const water=new T.Mesh(new T.CircleGeometry(d.waterRadius,144),waterMat);
  water.name='In-basin animated water'; water.rotation.x=-Math.PI/2; water.position.y=d.waterY;
  group.add(water);
  const ripples=[], drops=[], buckets=new Map();
  function batch(mesh){
    const items=buckets.get(mesh.material)??[]; buckets.set(mesh.material,items);
    items.push(mesh.geometry.clone().applyMatrix4(mesh.matrixWorld));
  }
  const dropGeom=new T.SphereGeometry(.029,6,5);
  const dropMat=new T.MeshBasicMaterial({color:0xc9ffed,transparent:true,opacity:.56,depthWrite:false});
  const dropInst=new T.InstancedMesh(dropGeom,dropMat,d.count*3), matrix=new T.Matrix4();
  dropInst.frustumCulled=false; group.add(dropInst);
  for(let i=0;i<d.count;i++){
    const a=(i+.5)*Math.PI*2/d.count, end=jetPoint(a,1), mouth=jetPoint(a,0);
    const outward=new T.Vector3(Math.sin(a),.18,Math.cos(a)).normalize();
    const fitting=new T.Group();
    fitting.position.copy(mouth).addScaledVector(outward,-.29);
    fitting.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),outward);
    fitting.add(lathe(nozzleProfile,bronze));
    for(const [h,r,w,m] of [[.05,.155,.032,patina],[.21,.081,.013,patina],[.279,.088,.012,rim]]){
      const collar=new T.Mesh(new T.TorusGeometry(r,w,8,24),m);
      collar.position.y=h; collar.rotation.x=-Math.PI/2; fitting.add(collar);
    }
    const inset=new T.Mesh(new T.CircleGeometry(.051,18),hollow);
    inset.position.y=.25; inset.rotation.x=-Math.PI/2; fitting.add(inset);
    fitting.updateMatrixWorld(true); fitting.children.forEach(batch);
    const curve=new T.CatmullRomCurve3(Array.from({length:12},(_,k)=>jetPoint(a,k/11)));
    const body=new T.Mesh(new T.TubeGeometry(curve,24,.029,6,false),stream);
    batch(body);
    for(let k=0;k<2;k++){
      const ring=new T.Mesh(new T.RingGeometry(.87,1,28),ringMat.clone());
      ring.frustumCulled=false; ring.rotation.x=-Math.PI/2; ring.position.copy(end); ring.position.y+=.006+k*.001;
      group.add(ring); ripples.push({ring,offset:k*.5+i*.13});
    }
    for(let k=0;k<3;k++){
      drops.push({angle:a,offset:i*.143+k/3});
    }
  }
  for(const [material,items] of buckets){
    group.add(new T.Mesh(mergeGeometries(items),material));
    items.forEach(g=>g.dispose());
  }
  return {group,setTime(t){
    waterMat.uniforms.time.value=t;
    for(const {ring,offset} of ripples){
      const age=(t*1.45+offset)%1; ring.scale.setScalar(.026+.33*age); ring.material.opacity=.57*(1-age)**1.8;
    }
    drops.forEach(({angle,offset},i)=>{
      const u=(t*1.65+offset)%1;
      matrix.makeScale(1,1.6,1).setPosition(jetPoint(angle,u)); dropInst.setMatrixAt(i,matrix);
    });
    dropInst.instanceMatrix.needsUpdate=true;
  }};
}
