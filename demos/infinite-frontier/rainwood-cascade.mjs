import * as T from 'three';
import {groundAtWalk,riverX,WATER,hash,SEED} from './world.mjs';
const columns=[
 {z:3337,start:75,end:15,width:15.8},
 {z:3372,start:69,end:13,width:10.1},
];
const V=(...a)=>new T.Vector3(...a);
export function buildRainwoodCascade(){
 const P=[],U=[],I=[],trace=[];
 for(const [n,q] of columns.entries()){
  const begin=P.length/3,N=90,count=13,X=riverX(q.z);
  const widths=[];
  for(let i=0;i<=N;i++){
   const t=i/N,x=X+q.start+(q.end-q.start)*t,z=q.z+.8*Math.sin(t*3.1+n)+2.7*t*t;
   const h=groundAtWalk(x,z),width=q.width*(.42+.38*Math.sin((.10+t*.87)*Math.PI)+.18*t);
   widths.push(width);
   for(let j=0;j<count;j++){
    const b=2*j/(count-1)-1,Z=z+b*width*.5,X1=x+b*(.067+.17*t);
    const rock=groundAtWalk(X1,Z),sea=WATER+.062;
    const y=Math.max(rock+.45+1.04*Math.sin(Math.PI*t)*Math.cos(b*1.39),sea);
    P.push(X1,y,Z);U.push(j/(count-1),t);
    if(i&&j){
     const k=begin+i*count+j;I.push(k-count-1,k-1,k-count,k-count,k-1,k);
    }
   }
   if(i===0||i===N)trace.push({x,z,h,river:WATER,line:n,end:i===N});
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('uv',new T.Float32BufferAttribute(U,2)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const sheetMat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{clock:{value:0},air:{value:new T.Color('#98afba')}},
 vertexShader:`varying vec2 f;varying vec3 p;void main(){f=uv;vec4 v=modelMatrix*vec4(position,1.);p=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;}`,
 fragmentShader:`uniform float clock;uniform vec3 air;varying vec2 f;varying vec3 p;
 float h(vec2 a){vec3 p=fract(a.xyx*vec3(.1031,.1136,.1419));p+=dot(p,p.yzx+18.9);return fract((p.x+p.y)*p.z);}
 float n(vec2 a){vec2 g=floor(a),u=fract(a);u=u*u*(3.-2.*u);return mix(mix(h(g),h(g+vec2(1,0)),u.x),mix(h(g+vec2(0,1)),h(g+1.),u.x),u.y);}
 void main(){
  float skitter=n(vec2(f.x*28.,(f.y-clock*.41)*14.)), ribs=n(vec2(f.x*15.+.19*skitter,(f.y-clock*.25)*9.));
  float streaks=smoothstep(.53,.83,skitter*.58+ribs*.42),edge=smoothstep(.018,.24,min(f.x,1.-f.x));
  float fine=n(vec2(f.x*53.,(f.y-clock*.66)*36.));
  float breakup=.82+.18*smoothstep(.20,.68,fine+streaks*.42);
  float alpha=edge*(.57+.42*streaks)*smoothstep(.0,.08,f.y)*(1.-smoothstep(.89,1.,f.y))*breakup;
  float d=length(p-cameraPosition),fog=1.-exp(-d*d*.0000004356);
  vec3 c=mix(vec3(.52,.75,.76),vec3(.94,.965,.93),.43+.56*streaks);
  gl_FragColor=vec4(mix(c,air,fog),alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
 const root=new T.Group(),sheet=new T.Mesh(g,sheetMat);sheet.renderOrder=5;root.add(sheet);root.name='Rainwood · twin limestone cascades';
 const mistP=[],mistSeeds=[];
 for(const [i,q] of columns.entries())for(let j=0;j<175;j++){
  const x=riverX(q.z)+q.end+3*hash(j,i,SEED+128),z=q.z+6*(hash(j,i,SEED+129)-.50);
  mistP.push(x,WATER,z);mistSeeds.push(hash(j,i,SEED+131),hash(j,i,SEED+133));
 }
 const G=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(mistP,3)).setAttribute('seed',new T.Float32BufferAttribute(mistSeeds,2));
 const mistMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock:{value:0},screenY:{value:640}},
 vertexShader:`uniform float clock,screenY;attribute vec2 seed;varying float age;void main(){
 age=fract(clock*(.35+.24*seed.y)+seed.x);vec3 p=position;
 float len=age*(4.+seed.y*9.);
 p.x-=len*(.27+.49*seed.x);p.z+=len*(seed.y-.5);
 p.y+=.2+sin(age*2.33)*(2.4+seed.y*6.)+.4*sin(clock*1.13+seed.x*18.);
 vec4 view=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*view;gl_PointSize=clamp(screenY*(.32+1.60*age)/max(1.,-view.z),1.,39.);
 }`,
 fragmentShader:`varying float age;void main(){float r=distance(gl_PointCoord,vec2(.5))*2.;
 float a=(1.-smoothstep(.0,1.,r))*sin(age*3.14159)*.28;gl_FragColor=vec4(.82,.9,.90,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 const mist=new T.Points(G,mistMat);mist.frustumCulled=false;mist.renderOrder=6;root.add(mist);
 return {root,update(time,screen){sheetMat.uniforms.clock.value=time;mistMat.uniforms.clock.value=time;mistMat.uniforms.screenY.value=screen;},
 receipt:{channels:columns.length,riverElevation:WATER,startsGaugedToTerrain:trace,particleCount:mistP.length/3,visualOnly:true}};
}
