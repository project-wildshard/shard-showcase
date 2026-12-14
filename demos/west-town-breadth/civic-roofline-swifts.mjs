import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=c=>new T.Color(c);
const seed=(i,j)=>{const q=Math.sin(i*105.731+j*79.93+18.93)*43131.184;return q-Math.floor(q);};
const tau=2*Math.PI;
const n=13;
const loop=new T.CatmullRomCurve3([
 V(-82,21.0,7),V(-76,17.4,-5),V(-66,16.2,-10),V(-54,18.1,-15),
 V(-43,22.4,-18),V(-30,25.6,-13),V(-20,24.8,-3),V(-29,24.3,12),
 V(-47,20.7,19),V(-62,18.7,16),V(-77,20.2,14)
],true,'centripetal');
loop.arcLengthDivisions=864;
const W=V(0,1,0);
function bodyGeometry(){
 const p=[],col=[],sides=[],ix=[];
 const back=C('#273630'),wing=C('#37463d'),tip=C('#243730'),front=C('#746c52'),breast=C('#77715d');
 const at=(x,y,z,c,flex=0)=>{const i=p.length/3;p.push(x,y,z);col.push(...c.toArray());sides.push(flex);return i;};
 const t=(a,b,c)=>ix.push(a,b,c);
 const nose=at(0,.015,.14,front),head=at(0,.039,.092,back),rump=at(0,.015,-.091,back),belly=at(0,-.031,-.005,breast);
 const L=at(-.039,.002,.035,back),R=at(.039,.002,.035,back),TL=at(-.032,.004,-.114,tip),TR=at(.032,.004,-.114,tip);
 t(nose,L,head);t(nose,head,R);t(L,rump,head);t(R,head,rump);t(nose,R,belly);t(L,nose,belly);t(belly,R,rump);t(L,belly,rump);
 t(TL,rump,L);t(R,rump,TR);t(TL,TR,rump);
 for(const s of [-1,1]){
  const shoulder=at(s*.035,.007,.041,back,.025),arm=at(s*.119,.015,.060,wing,.17),
   flight=at(s*.209,.018,.039,wing,.43),point=at(s*.312,.006,-.049,tip,1),
   sweep=at(s*.203,.012,-.064,tip,.68),lobed=at(s*.109,.011,-.081,wing,.34),
   low=at(s*.037,.003,-.045,back,.055),ridge=at(s*.138,.028,.007,wing,.28);
  for(const [a,b] of [[shoulder,arm],[arm,flight],[flight,point],[point,sweep],[sweep,lobed],[lobed,low],[low,shoulder]])t(a,b,ridge);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('color',new T.Float32BufferAttribute(col,3)).setAttribute('wingFlex',new T.Float32BufferAttribute(sides,1)).setIndex(ix);
 g.computeVertexNormals();
 g.setAttribute('swiftPhase',new T.InstancedBufferAttribute(Float32Array.from({length:n},(_,i)=>tau*seed(i,41)),1));
 return g;
}
export function addCivicRooflineSwifts(scene){
 const geometry=bodyGeometry(),material=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide}),
   phase={value:0};
 material.customProgramCacheKey=()=> 'wildshard-civic-swifts-v1';
 material.onBeforeCompile=s=>{
  s.uniforms.swiftsSeconds=phase;
  const key='#include <begin_vertex>';
  s.vertexShader='attribute float wingFlex,swiftPhase;uniform float swiftsSeconds;\n'+s.vertexShader.replace(key,key+`
   float flap=sin(swiftsSeconds*17.35+swiftPhase);
   float glide=smoothstep(.35,.64,sin(swiftsSeconds*1.97+swiftPhase*.49)*.5+.5);
   transformed.y+=wingFlex*flap*mix(.023,.126,glide);
   transformed.x*=1.-.19*wingFlex*abs(flap)*glide;
  `);
 };
 const flock=new T.InstancedMesh(geometry,material,n),p=new T.Object3D(),bank=new T.Quaternion(),heading=new T.Matrix4(),origin=V();
 flock.name='Civic roofline · a loose assembly of bent-wing swifts';flock.frustumCulled=false;
 const group=new T.Group();group.name='Civic roofline – moving swifts above the signed town';group.add(flock);scene.add(group);
 const data=Array.from({length:n},(_,i)=>({delay:-.022*i,side:(i%2?1:-1)*(1.45+.26*i),vertical:(seed(i,9)-.5)*3.0,
  spread:seed(i,3)*tau,scale:.82+.46*seed(i,5)}));
 const length=loop.getLength(),period=length/8.8;
 let previous=0;
 function frame(t){
  if(!Number.isFinite(t))throw Error('Roofline time must be finite');
  phase.value=t;
  for(let i=0;i<n;i++){
   const h=data[i],u=((t/period+h.delay)%1+1)%1;
   const center=loop.getPointAt(u),tangent=loop.getTangentAt(u),side=V(-tangent.z,0,tangent.x).normalize(),
    d=h.side*(.74+.23*Math.cos(h.spread+t*.72)),rise=h.vertical+.68*Math.sin(h.spread+t*1.28);
   p.position.copy(center).addScaledVector(side,d).addScaledVector(W,rise);
   heading.lookAt(tangent,origin,W);p.quaternion.setFromRotationMatrix(heading);
   bank.setFromAxisAngle(V(0,0,1),.34*Math.sin(t*.96+h.spread)*Math.sin(u*tau*3+.5));
   p.quaternion.multiply(bank);p.scale.setScalar(h.scale);p.updateMatrix();
   flock.setMatrixAt(i,p.matrix);
  }
  flock.instanceMatrix.needsUpdate=true;previous=t;
 }
 let minimum=Infinity,seats=0,away=Infinity;
 for(let i=0;i<156;i++){
  const p=loop.getPointAt(i/156);minimum=Math.min(minimum,p.y);away=Math.min(away,Math.hypot(p.x+34,p.z));seats++;
 }
 if(minimum<15.7||away<9.4)throw Error('The overhead flock would cross the signed landmark');
 frame(0);
 return {time:frame,toggle:on=>{group.visible=!!on;},root:group,receipt:{birdInstances:n,routeProbeCount:seats,
  overheadLoopMeters:+length.toFixed(2),minimumCenterlineAltitude:+minimum.toFixed(2),closestHorizontalToBeacon:+away.toFixed(2),
  wingFlex:true,phaseDistinct:true,drawBatches:1,authoredColliders:0},get timeSeconds(){return previous;}};
}
