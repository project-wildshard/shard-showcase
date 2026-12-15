import * as T from 'three';

// All baskets, lines and hardware share one static vertex-coloured draw batch.
const timber=new T.Color('#774c35'), iron=new T.Color('#403a34'), coil=new T.Color('#a4825a'),
      canvas=new T.Color('#8a6a3e'), waxed=new T.Color('#5e3329'), brass=new T.Color('#af7a49');
export function buildOpalPierCargo(localize,height) {
 const P=[],C=[],J=[];
 function tube(frame,f,r,segments,sides,col) {
  const base=P.length/3, up=new T.Vector3(0,1,0), zed=new T.Vector3(0,0,1);
  for(let i=0;i<=segments;i++){
   const t=i/segments,A=f(t),tangent=f(t+.001).sub(f(t-.001)).normalize();
   const U=new T.Vector3().crossVectors(tangent,Math.abs(tangent.y)>.90?zed:up).normalize(),V=new T.Vector3().crossVectors(tangent,U);
   for(let j=0;j<sides;j++){
    const b=j/sides*Math.PI*2,p=A.clone().addScaledVector(U,Math.cos(b)*r).addScaledVector(V,Math.sin(b)*r);
    const q=localize(frame[0]+p.x,frame[1]+p.z,frame[2]+p.y);P.push(...q);C.push(...col.clone().multiplyScalar(.91+.1*Math.sin(b+2.6)).toArray());
    if(i>0){const a=base+(i-1)*sides+j,b=base+(i-1)*sides+(j+1)%sides;J.push(a,b,b+sides,a,b+sides,a+sides);}
   }
  }
 }
 const v=(x,y,z)=>new T.Vector3(x,y,z);
 const ring=(y,r)=>t=>v(r*Math.cos(t*2*Math.PI),y,r*Math.sin(t*2*Math.PI));
 function basket(s,d,k){
  const f=[s,d,height(s)+.04],r=.25+.08*k,h=.36+.17*k;
  const wall=t=>r*(.79+.19*Math.sin(t*2.65)+.10*t);
  for(let line=0;line<10;line++){
   const y=line*h/9,r=wall(line/9);
   tube(f,t=>{const a=t*2*Math.PI;return v(r*Math.cos(a),y+.015*Math.sin(a*12+Math.PI*line),r*Math.sin(a));},.015,38,4,line%3?canvas:coil);
  }
  for(let rib=0;rib<12;rib++){
   const a=rib*Math.PI/6;
   tube(f,t=>v(Math.cos(a)*wall(t),t*h,Math.sin(a)*wall(t)),.016,9,4,coil);
  }
  tube(f,ring(h,wall(1)),.028,32,5,timber);
  tube(f,t=>v(.32*Math.cos(t*Math.PI),h+.39*Math.sin(t*Math.PI),.001),.034,17,5,coil);
 }
 function rope(s,d){
  const f=[s,d,height(s)+.045];
  tube(f,t=>{const a=t*9.5*Math.PI,r=.07+.28*t;return v(r*Math.cos(a),.008+.022*Math.sin(a*.28),.90*r*Math.sin(a));},.025,68,6,coil);
  tube(f,t=>v(-.2-.40*t,.018+.018*Math.sin(t*Math.PI),.18+.17*Math.sin(t*3)),.024,12,5,coil);
 }
 function lantern(s,d){
  const f=[s,d,height(s)+1.88],h=.39;
  tube(f,t=>v(0,-t*.28,0),.016,8,5,iron);
  for(const y of [-.28,-.28-h]){
   tube(f,ring(y,.113),.037,21,6,brass);
   tube(f,ring(y,.162),.023,21,5,iron);
  }
  for(let j=0;j<6;j++){
   const a=j*Math.PI/3;
   tube(f,t=>{const r=.135+.036*Math.sin(Math.PI*t);return v(r*Math.cos(a),-.28-t*h,r*Math.sin(a));},.020,10,5,iron);
  }
  tube(f,t=>v(0,-.32-.22*t,0),.075,8,8,waxed);
 }
 basket(76.9,3.92,.65);basket(78.1,4.49,.94);basket(77.8,-4.28,.30);basket(81.5,-4.72,.78);
 rope(79.6,3.71);rope(82.7,-4.51);rope(73.2,2.93);
 lantern(75.1,2.23);lantern(75.1,-2.23);
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(J);
 g.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:T.DoubleSide});
 const mesh=new T.Mesh(g,m);mesh.name='Reed Pier · woven survey gear';mesh.castShadow=true;mesh.receiveShadow=true;
 return {mesh,counts:{opalGearBaskets:4,opalGearCoils:3,opalGearLanterns:2},dispose(){g.dispose();m.dispose();}};
}
