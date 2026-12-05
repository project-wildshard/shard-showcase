import * as T from 'three';

const tones=['#5a6b66','#53645f','#62716b','#4e625b','#546561','#64716a'];
const noise=`
 float sluiceGateHash(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
 float sluiceGateNoise(vec3 p){
  vec3 q=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  vec2 a=mix(vec2(sluiceGateHash(q),sluiceGateHash(q+vec3(0.,1.,0.))),vec2(sluiceGateHash(q+vec3(1.,0.,0.)),sluiceGateHash(q+vec3(1.,1.,0.))),u.x);
  vec2 b=mix(vec2(sluiceGateHash(q+vec3(0.,0.,1.)),sluiceGateHash(q+vec3(0.,1.,1.))),vec2(sluiceGateHash(q+vec3(1.,0.,1.)),sluiceGateHash(q+vec3(1.,1.,1.))),u.x);
  return mix(mix(a.x,a.y,u.y),mix(b.x,b.y,u.y),u.z);
 }
`;
export function gateMasonry(original){
 const material=original.clone();material.name='Wet-cut stone for the sluice gate';material.color.set('#e7e8df');
 material.customProgramCacheKey=()=> 'rook-sluice-worn-ashlar-v1';
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 gateP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n gateP=position;');
  shader.fragmentShader='varying vec3 gateP;\n'+noise+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 q=gateP;
   float large=sluiceGateNoise(q*2.12);
   float small=sluiceGateNoise(q*11.9+vec3(2.,-3.,1.));
   float coarse=sluiceGateNoise(q*24.2);
   float fw=max(length(dFdx(q)),length(dFdy(q)));
   float pit=smoothstep(.46,.71,coarse)*(1.-smoothstep(.013,.039,fw));
   float seam=1.-smoothstep(.065,.22,abs(sin((q.y+.026*small+.034*large)*24.)));
   float deposit=smoothstep(.49,.77,sluiceGateNoise(vec3(q.x*8.,q.y*.77,q.z*7.))+large*.18)*(.52+.48*smoothstep(2.1,6.2,q.y));
   float splash=1.-smoothstep(.14,1.4,q.y+small*.27);
   diffuseColor.rgb*=mix(vec3(.67,.69,.63),vec3(1.13,1.12,1.063),large)*(.79+.25*small);
   diffuseColor.rgb*=1.-.19*pit-.075*seam-.22*deposit-.18*splash;
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.71,.83,.65),splash*.47);
   `);
 };
 return material;
}

const oak=new T.MeshStandardMaterial({color:'#584632',roughness:.87});
const slat=new T.MeshStandardMaterial({color:'#716049',roughness:.87});
const voidMat=new T.MeshStandardMaterial({color:'#252b29',roughness:1});
function cube(g,m,x,y,z,w,h,d){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o;
}
export function seatWatchLouvers(g,plane){
 // The reveal runs from the face trim back to the interior wall.
 const z=-.71,front=.381,back=.19,upper=5.221,lower=4.288;
 cube(g,voidMat,0,(upper+lower)/2,z+plane*back,1.36,upper-lower,.025);
 for(const x of [-.645,.645])
  cube(g,oak,x,(upper+lower)/2,z+plane*(back+front)/2,.085,upper-lower,front-back);
 for(const y of [lower,upper])cube(g,oak,0,y,z+plane*(back+front)/2,1.36,.053,front-back);
 for(let j=0;j<8;j++){
  const y=lower+.074+j*.111,z0=z+plane*(.302-(j%3)*.004);
  cube(g,slat,0,y,z0,1.208,.052,.116).rotation.x=plane*.56;
 }
 cube(g,oak,0,(upper+lower)/2,z+plane*.326,.063,upper-lower-.061,.056);
}
export function layRoofCourses(g,profile,roofY,z0){
 // Close the underside of the eaves, inside the existing octagonal rim.
 const soffit=new T.Mesh(new T.CylinderGeometry(1.912,1.36,.092,8),oak);
 soffit.position.set(0,roofY-.021,z0);soffit.name='Splayed timber eaves and soffit';g.add(soffit);
 const m=new T.MeshStandardMaterial({color:'#fff',vertexColors:true,roughness:.86,metalness:.06});
 const v=[],c=[],idx=[];
 const point=(row,t,u,lift)=>{
  const [r1,y1]=profile[row-1],[r2,y2]=profile[row],r=T.MathUtils.lerp(r1,r2,t)+lift;
  return [r*Math.sin(u),roofY+T.MathUtils.lerp(y1,y2,t)+lift*.27,z0+r*Math.cos(u)];
 };
 let courses=0;
 for(let row=1;row<profile.length;row++){
  const many=row<5?3:row<7?2:1;
  for(let edge=0;edge<8;edge++)for(let i=0;i<many;i++){
   const angular=Math.PI/4, start=edge*angular, eps=.006+row*.001;
   // Interpolate on each actual planar octagonal roof facet, not an inflated cone.
   const str=(t,u,lift)=>{
    const a=point(row,t,start,lift),b=point(row,t,start+angular,lift);
    return a.map((x,j)=>T.MathUtils.lerp(x,b[j],u));
   };
   const lo=i/many+eps,hi=(i+1)/many-eps;
   const f=row===1?.12:.01;
   const p=[str(f,lo,.026),str(f,hi,.022),str(.985,hi,.008),str(.985,lo,.009)];
   const k=v.length/3;
   p.forEach((a,j)=>{
    v.push(...a);const t=new T.Color(tones[(row*11+edge*19+i*17)%tones.length]).multiplyScalar(j<2?.79:1.02);
    c.push(t.r,t.g,t.b);
   });
   idx.push(k,k+1,k+2,k,k+2,k+3);courses++;
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3))
  .setAttribute('color',new T.Float32BufferAttribute(c,3))
  .setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2)).setIndex(idx);
 geo.computeVertexNormals();
 const o=new T.Mesh(geo,m);o.name='Lapped slate courses';g.add(o);return courses;
}
