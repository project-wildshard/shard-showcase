import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const pick=i=>{const n=Math.sin(i*176.937+.61)*73935.71;return n-Math.floor(n);};
const wood=new T.MeshStandardMaterial({name:'Rook shop counter, worn smoked oak',vertexColors:true,roughness:.82});
const iron=new T.MeshStandardMaterial({name:'Rook counter plate and peened pins',metalness:.58,roughness:.66,vertexColors:true});
const timberGL=`
varying vec3 vCounterBoard;
float cnHash(vec2 p){
 p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);
}
float cnNoise(vec2 p){
 vec2 i=floor(p),f=fract(p),w=f*f*(3.-2.*f);
 return mix(mix(cnHash(i),cnHash(i+vec2(1,0)),w.x),mix(cnHash(i+vec2(0,1)),cnHash(i+vec2(1)),w.x),w.y);
}
vec3 cnRelief(vec3 p,vec3 n,float h){
 vec3 x=dFdx(p),y=dFdy(p),s=cross(y,n),t=cross(n,x);
 float d=dot(x,s);return normalize(abs(d)*n-sign(d)*(dFdx(h)*s+dFdy(h)*t));
}
`;
wood.customProgramCacheKey=()=> 'rook-counter-smoked-oak-v1';
wood.onBeforeCompile=s=>{
 s.vertexShader='attribute vec3 counterBoard; varying vec3 vCounterBoard;\n'+s.vertexShader
  .replace('#include <begin_vertex>','#include <begin_vertex>\nvCounterBoard=counterBoard;');
 s.fragmentShader=timberGL+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 q=vCounterBoard;
  vec2 st=q.xy;
  float id=floor(abs(q.z)+.1);
  float knotX=.073+cnHash(vec2(id,16.))*.14, knotY=.24+cnHash(vec2(id,2.))*.46;
  vec2 knot=st-vec2(knotX,knotY);
  float bulge=exp(-(dot(knot,knot*vec2(42.,11.))))*.030;
  vec2 bend=vec2(st.x+bulge*sign(knot.x+.001)+.011*cnNoise(st*vec2(3.4,5.2)+id),st.y);
  float ring=cnNoise(bend*vec2(54.,3.3)+id*.12),fine=cnNoise(bend*vec2(184.,19.4)+9.12);
  float streak=pow(max(0.,sin(bend.x*234.+ring*3.4)),10.);
  float core=1.-smoothstep(.013,.060,length(knot*vec2(1.7,.74)));
  float endRing=sin(length((knot+vec2(.26,.13))*vec2(.94,.42))*215.+ring*2.)*.5+.5;
  float face=q.z<0.?mix(.54,1.17,endRing):mix(.70,1.31,ring)-streak*.13-core*.57;
  float minWet=1.-smoothstep(.02,.58,st.y);
  float moisture=cnNoise(st*vec2(9.,4.7)+id*1.18)*.18;
  float scrape=smoothstep(.66,.86,cnNoise(st*vec2(45.,6.2)+9.4*id));
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.57,.67,.66),minWet*scrape*.32);
  diffuseColor.rgb+=vec3(.036,.021,.011)*scrape*(1.-minWet)*.37;
  diffuseColor.rgb*=face*(.81+.25*fine+moisture);
  float close=1.-smoothstep(.0017,.011,max(length(dFdx(st)),length(dFdy(st))));
  float relief=((ring-.5)*.0013+(fine-.5)*.00053-streak*.0005-core*.00089)*close;
 `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   normal=cnRelief(-vViewPosition,normal,relief);
 `);
};
function part(bin,frame,w,h,d,x,y,z,index,bevel,dir){
 const S=new T.Shape();
 const a=w/2,b=h/2,e=bevel*1.21;
 const coords=[[-a+e,-b],[-a+e+w*.38,-b+.003*(pick(index+3)-.51)],[a-e,-b],[a,-b+e],
  [a+.0012,b-e],[a-e,b],[-a+w*.30,b-.0028*pick(index+29)],[-a+e,b],[-a,b-e],[-a,-b+e]];
 coords.forEach(([u,v],j)=>S[j?'lineTo':'moveTo'](u,v));S.closePath();
 const g=new T.ExtrudeGeometry(S,{depth:d,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,steps:1});
 if(dir==='top')g.rotateX(-Math.PI*.5);
 const norm=g.attributes.normal,xyz=g.attributes.position,attribute=[],colors=[];
 for(let j=0;j<xyz.count;j++){
  const X=xyz.getX(j),Y=xyz.getY(j),Z=xyz.getZ(j);
  const across=dir==='y'?X+w*.51:dir==='top'?Z+h*.51:Y+h*.51;
  const along=dir==='y'?Y+h*.51:X+w*.51;
  const end=(dir==='y'?Math.abs(norm.getY(j)):Math.abs(norm.getX(j)))>.82;
  attribute.push(across,along,(index+1)*(end?-1:1));
  const grain=.77+.29*pick(index), touch=.04*Math.cos(along*7.1+index)
   -.13*(dir==='y'?Math.max(0,1-along/.21):0);
  const c=dir==='top'?[.160,.098,.060]:frame?[.110,.064,.041]:[.138,.085,.054];
  colors.push(...c.map(u=>u*(grain+touch)));
 }
 g.setAttribute('counterBoard',new T.Float32BufferAttribute(attribute,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.translate(x,y,z);
 bin.push(g);
}
function pins(){
 const pieces=[];
 const p=(x,y,z,r)=>pieces.push(new T.CylinderGeometry(r,r*1.14,.008,7).rotateX(Math.PI*.5).translate(x,y,z));
 for(let i=0;i<7;i++){
  const x=(i-3)*.237;
  p(x+.023*Math.sin(i*2),.249,.427,.009+.002*pick(i));
  p(x-.038*Math.sin(i*2+1),.730,.429,.009+.003*pick(i+2));
 }
 for(const x of [-.895,.895])for(const y of [.209,.754]){
  // A hand-cut strap with tapered ends, rather than a rectangular plaque.
  const shape=new T.Shape();
  const edges=[[-.063,-.015],[-.052,-.028],[.044,-.025],[.067,-.016],
   [.070,.009],[.059,.024],[-.044,.027],[-.065,.016]];
  edges.forEach(([u,v],j)=>shape[j?'lineTo':'moveTo'](u,v+.0017*(pick(j+1+x*7+y*3)-.5)));
  shape.closePath();
  const a=new T.ExtrudeGeometry(shape,{depth:.007,bevelThickness:.0025,bevelSize:.003,bevelEnabled:true,bevelSegments:2,steps:1})
   .rotateZ(Math.sin(x+y)*.073).translate(x,y,.424);
  a.deleteAttribute('uv');pieces.push(a);
  for(const i of [-.043,.044])p(x+i,y,.442,.009);
 }
 const plain=pieces.map((geo,i)=>{
  const h=geo.index?geo.toNonIndexed():geo;
  const pos=h.attributes.position,n=h.attributes.normal,c=[];
  const steel=new T.Color('#53463b'),edge=new T.Color('#746454');
  for(let j=0;j<pos.count;j++){
   const p=pick(i*9+.43+Math.floor(pos.getX(j)*271)*.7+Math.floor(pos.getY(j)*319)*.4);
   const t=Math.min(.76,(1.-Math.abs(n.getZ(j)))*.62+.12*p);
   c.push(...steel.clone().lerp(edge,t).multiplyScalar(.84+p*.21).toArray());
  }
  h.setAttribute('color',new T.Float32BufferAttribute(c,3));h.deleteAttribute('uv');return h;
 });
 const g=mergeGeometries(plain);
 for(const geo of new Set([...pieces,...plain]))geo.dispose();
 if(!g)throw Error('counter strap merge failed');
 return new T.Mesh(g,iron);
}
export function joinersCounter(){
 const a=[],group=new T.Group();
 group.name='Rook counter joinery visual';
 // Same broad counter, inset panels, shaped rails and shallow pegged joints.
 for(let i=0;i<7;i++){
  const x=(i-3)*.239,z=.397+.003*Math.sin(i*2.32);
  part(a,false,.224+pick(i+4)*.007,.599,.022,x,.49,z,17+i,.004,'y');
 }
 for(const x of [-.954,.954])part(a,true,.183,.755,.027,x,.485,.388,41+x,.009,'y');
 for(const y of [.169,.792])part(a,true,2.09,.092,.038,0,y,.382,21+y,.008,'x');
 // Slab is split into long planks with actual shallow seams. Top remains pinned.
 for(let i=0;i<3;i++){
  const z=.293+(i-1)*.276;
  part(a,true,2.217,.264,.084,0,.887,z,i+5,.007,'top');
 }
 const merged=mergeGeometries(a);
 a.forEach(g=>g.dispose());if(!merged)throw Error('counter joinery mesh failed');
 const o=new T.Mesh(merged,wood);const hardware=pins();
 for(const n of [o,hardware]){n.receiveShadow=true;group.add(n);}
 const b=new T.Box3().setFromObject(group,true);
 if(b.min.x< -1.125||b.max.x>1.125||b.min.y<.094||b.max.y>.979||b.min.z<-.132||b.max.z>.719)throw Error('counter joinery exceeds pinned face '+JSON.stringify(b));
 return group;
}
