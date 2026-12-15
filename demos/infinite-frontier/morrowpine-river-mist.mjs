import * as T from 'three';
import {MORROW,morrowSeat,morrowChannel,morrowWetRadius,morrowZone} from './morrowpine-basin-field.mjs';
export function buildMorrowMist(){
 const root=new T.Group();root.name='Morrowpine · layered river mist';root.position.set(MORROW.x,0,MORROW.z);
 const P=[],U=[],F=[],layers=6,across=12,rows=134,clock={value:0};
 for(let k=0;k<layers;k++){
  const base=P.length/3;
  for(let n=0;n<=rows;n++)for(let i=0;i<=across;i++){
   const s=-4670+9450*n/rows,v=i/across*2-1,
    bank=morrowChannel(s)+v*(morrowWetRadius(s)+190+k*49),
    pos=morrowSeat(s,bank),y=8.81+k*2.19+1.13*Math.sin(s*.0024+k*.67)+.83*Math.sin(s*.0041+v*3.3+k*.55);
   const j=base+n*(across+1)+i;
   P.push(pos.x-MORROW.x,y,pos.z-MORROW.z);U.push(s,v,k);
   if(n&&i)F.push(j-across-2,j-1,j,j-across-2,j,j-across-1);
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('fogSheet',new T.Float32BufferAttribute(U,3)).setIndex(F);
 geo.computeBoundingSphere();
 const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{mistTime:clock,tint:{value:new T.Color('#a4bcb1')}},
  vertexShader:`attribute vec3 fogSheet; varying vec3 info; varying vec3 localPoint; uniform float mistTime;
  void main(){
   info=fogSheet;
   vec3 p=position;
   p.y+=.32*sin(mistTime*.92+info.x*.012+info.y*4.7+info.z*.68);
   vec4 q=modelMatrix*vec4(p,1.0);
   localPoint=q.xyz;
   gl_Position=projectionMatrix*viewMatrix*q;
  }`,
  fragmentShader:`varying vec3 info;varying vec3 localPoint;uniform float mistTime;uniform vec3 tint;
   float mistH(vec2 a){vec3 p=fract(a.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
   float mistN(vec2 a){vec2 k=floor(a),u=fract(a);u=u*u*(3.-2.*u);return mix(mix(mistH(k),mistH(k+vec2(1.,0.)),u.x),mix(mistH(k+vec2(0.,1.)),mistH(k+1.),u.x),u.y);}
   void main(){
    float d=length(cameraPosition-localPoint);
    vec2 q=vec2(info.x*.0032,info.y*3.1)+vec2(-mistTime*.075,info.z*.58+mistTime*.022);
    float wisps=mistN(q)+.38*mistN(q*2.29+37.7)+.11*mistN(q*5.17-19.4);
    float blur=smoothstep(.30,1.11,wisps)*(1.-smoothstep(.48,1.,abs(info.y)));
    float extent=smoothstep(-4660.,-3700.,info.x)*(1.-smoothstep(3780.,4760.,info.x));
    float height=1.-smoothstep(.0,6.1,info.z);
    float range=smoothstep(29.,148.,d)*(1.-smoothstep(950.,2450.,d));
    float haze=(.022+.151*blur)*height*extent*range;
    gl_FragColor=vec4(tint*(.96+.06*blur),haze);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});
 const mesh=new T.Mesh(geo,mat);mesh.renderOrder=5;root.add(mesh);
 return {root,set(t){clock.value=t;},state(){return {clock:clock.value,sheets:layers,faces:F.length/3};},dispose(){geo.dispose();mat.dispose();}};
}
export const morrowMistNear=(x,z)=>morrowZone(x,z)>.35;
