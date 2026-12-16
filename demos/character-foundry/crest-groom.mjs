import * as T from 'three';

const seed=n=>{const x=Math.sin(n*117.37+32.23)*43758.545;return x-Math.floor(x);};
export function addCrest(parent,mat,cap,twin){
 const hair=mat.clone();hair.vertexColors=true;hair.roughness=twin?.63:.71;
 hair.customProgramCacheKey=()=> 'foundry-shaped-crest-v1';
 hair.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 crestUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncrestUV=uv;');
  s.fragmentShader='varying vec2 crestUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float f=crestUV.x*16.+.17*sin(crestUV.y*28.);
   float grain=.5+.5*cos(f*6.283185);
   diffuseColor.rgb*=.90+.22*mix(.5,grain,1.-smoothstep(.34,1.14,fwidth(f)));
  `);
 };
 const verts=[],faces=[],dye=[],uv=[];
 const P=cap.getAttribute('position'),N=cap.getAttribute('normal');
 function bind(u,v,lift){
  const x=((u%1+1)%1)*64,y=T.MathUtils.clamp(v,.001,.998)*40;
  const i=Math.floor(x),j=Math.floor(y),k=i+j*65,a=x-i,b=y-j;
  const p=new T.Vector3(),q=new T.Vector3();
  const sample=at=>new T.Vector3().fromBufferAttribute(at,k).lerp(p.fromBufferAttribute(at,k+1),a).lerp(q.fromBufferAttribute(at,k+65).lerp(p.fromBufferAttribute(at,k+66),a),b);
  return sample(P).addScaledVector(sample(N).normalize(),lift);
 }
 function strand(path,width,depth,key){
  const steps=25,sides=9,base=verts.length/3,c=new T.CatmullRomCurve3(path),m=c.computeFrenetFrames(steps,false),tone=.64+.41*seed(key+18);
  for(let i=0;i<=steps;i++){
   const t=i/steps,p=c.getPointAt(t),radius=width*(.24+.76*Math.sin(t*Math.PI)**.68)*(1-.81*t*t*t);
   for(let j=0;j<=sides;j++){
    const u=j/sides,a=2*Math.PI*u;
    const place=p.clone().addScaledVector(m.normals[i],radius*Math.cos(a)).addScaledVector(m.binormals[i],depth*radius*Math.sin(a));
    verts.push(...place.toArray());uv.push(u,t);
    const c=tone*(.78+.22*Math.abs(Math.cos(a)));dye.push(c,c,c);
    if(i<steps&&j<sides){const x=base+i*(sides+1)+j,y=x+sides+1;faces.push(x,x+1,y,y,x+1,y+1);}
   }
  }
 }
 if(twin){
  for(const sign of [-1,1]){
   const a=sign*.277,base=bind(a,.39,.012),anchor=base.clone().add(new T.Vector3(sign*.018,.010,-.014));
   const loops=23;
   for(let j=0;j<loops;j++){
    const g=j/loops,q=j*6.19,r0=.010+.027*Math.sqrt(seed(q)),phase=2*Math.PI*g;
    const points=[bind(a-.105*sign+g*.189*sign,.70-.19*seed(q+3),.002)];
    points.push(base.clone().add(new T.Vector3(sign*.004,.004+.011*Math.sin(phase),.010*Math.cos(phase))));
    for(let k=0;k<=10;k++){
     const t=k/10,angle=phase+2*Math.PI*(t*.92),r=r0*(.46+.54*Math.sin(t*Math.PI)**.58);
     points.push(anchor.clone().add(new T.Vector3(sign*(.003+.015*Math.sin(angle+t*.6)),r*Math.sin(angle),r*Math.cos(angle)-.004*t)));
    }
    strand(points,.0041+.0024*seed(q+9),.74,q);
   }
  }
 }else{
  for(let j=0;j<49;j++){
   const u=j/48,key=j*2.93,side=j%2?1:-1,track=u<.5?0:.5,latitude=.45+.54*Math.sin(u*Math.PI);
   const root=bind(track+(side*.032+.012*seed(key))*Math.sin(Math.PI*u),latitude,.004);
   const height=.017+.043*Math.sin(Math.PI*(.09+.67*u))+.012*seed(key+1);
   const path=[root,root.clone().add(new T.Vector3(side*.005,.32*height,.008)),
    root.clone().add(new T.Vector3(side*(.002+.013*seed(key+12)),height*.80,-.003+.013*Math.sin(u*4.2))),
    root.clone().add(new T.Vector3(side*.010,height,-.020-.011*seed(key+6))),
    root.clone().add(new T.Vector3(side*.019,height*(.80+.11*seed(key+11)),-.043-.019*seed(key+3)))];
   strand(path,.0061+.0031*seed(key+10),.53,key);
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
  .setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(dye,3)).setIndex(faces);
 geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,hair);mesh.name=twin?'scalp-rooted-twin-coils':'layered-swept-crest';mesh.castShadow=true;parent.add(mesh);
}
