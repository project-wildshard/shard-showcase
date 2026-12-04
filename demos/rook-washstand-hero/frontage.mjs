import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {finish} from './materials.mjs';

// All dimensions are in the archived frontage's local metres. The large old
// sign remains at the centre; these are actual upper storey openings, not labels.
const map=new Map();
const V=(x,y,z)=>new T.Vector3(x,y,z);
const rand=n=>{const f=Math.sin(n*75.39+.47)*10619.42;return f-Math.floor(f)};
const oak=new T.MeshStandardMaterial({color:'#513228',roughness:.86,name:'Tarred oak headers'});
const endgrain=new T.MeshStandardMaterial({color:'#75533c',roughness:.84,name:'Endgrain and splices'});
const trim=finish('bronze');trim.name='Cast zinc retaining strips';
const stone=finish('foot');stone.name='Cast masonry sill';
const brass=new T.MeshStandardMaterial({color:'#736952',metalness:.73,roughness:.43,name:'Old casement fittings'});
function use(bin,geom,mat){
 if(geom.index)geom=geom.toNonIndexed();
 if(!geom.hasAttribute('normal'))geom.computeVertexNormals();
 if(!geom.hasAttribute('uv'))geom.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(geom.attributes.position.count*2),2));
 if(!bin.has(mat))bin.set(mat,[]);bin.get(mat).push(geom);
}
function solid(bin,a,b,span,depth,mat){
 const L=a.distanceTo(b),g=new T.BoxGeometry(span,L,depth),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());
 use(bin,g.applyQuaternion(q).translate(...a.clone().lerp(b,.5).toArray()),mat);
}
function profile(bin,cx,y,z,w,h,d,m){
 const bevel=.045;
 const ss=new T.Shape();
 [[-.50,0],[-.50,.80],[-.40,1.], [.40,1.], [.50,.80],[.50,0],[.43,-.14],[-.42,-.14]]
   .forEach(([xx,yy],j)=>ss[j?'lineTo':'moveTo'](xx*w,yy*h));
 ss.closePath();
 use(bin,new T.ExtrudeGeometry(ss,{depth:d,bevelEnabled:true,bevelSize:bevel,bevelThickness:.019,bevelSegments:2,steps:1})
  .translate(cx,y,z),m);
}
function casement(bin,cx,lower,w,rise,arch){
 const face=.179,sp=.107;
 const Z=(y)=>face+.020+y*.002;
 const A=(xx,y,z)=>V(cx+xx,y,z);
 profile(bin,cx,lower-.078,.037,w+.31,.069,.268,stone);
 for(const j of [-1,1]){
  const x=w*.50*j;
  solid(bin,A(x,lower,Z(lower)),A(x,lower+rise,Z(lower+rise)),sp,.174,oak);
 }
 const rung=(y,k,m)=>solid(bin,A(-w*.5,y,Z(y)+k),A(w*.5,y,Z(y)+k),.059,.104,m);
 rung(lower+.031,.014,oak);
 rung(lower+.37*rise,0,oak);
 if(arch){
  const ps=Array.from({length:13},(_,i)=>{const a=Math.PI*i/12;return A(w*.5*Math.cos(a),lower+rise+rise*.31*Math.sin(a),.194);});
  for(let j=0;j<12;j++){
   solid(bin,ps[j],ps[j+1],.111,.162,oak);
   const u=ps[j].clone().lerp(ps[j+1],.14),v=ps[j].clone().lerp(ps[j+1],.88);
   u.z+=.091;v.z+=.091;
   solid(bin,u,v,.024,.026,endgrain);
  }
 }else rung(lower+rise,.008,oak);
 const yTop=lower+rise;
 for(const fraction of [-.26,0,.26]){
  const xx=w*fraction;
  solid(bin,A(xx,lower+.033,.229),A(xx,yTop-.013,.229),fraction===0?.054:.026,.061,oak);
 }
 for(const j of [-1,1]){
  const x=j*(w*.5-.09),y=lower+rise*.26;
  for(const dy of [0,.43*rise]){
   const hinge=new T.CylinderGeometry(.019,.022,.087,8);
   use(bin,hinge.translate(cx+x,y+dy,.276),brass);
  }
 }
 const g=new T.Shape();
 g.moveTo(-w*.5,0);g.lineTo(w*.5,0);g.lineTo(w*.5,rise);
 if(arch)g.absellipse(0,rise,w*.5,.31*rise,0,Math.PI,false,0);
 g.lineTo(-w*.5,rise);g.closePath();
 const s=new T.ShapeGeometry(g).translate(cx,lower,.153);
 const pos=s.attributes.position,uv=s.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)-cx)/w+.5,(pos.getY(i)-lower)/rise);
 const glazing=glass();
 use(bin,s,glazing);
}
function glass(){
 if(map.has('pane'))return map.get('pane');
 const g=new T.ShaderMaterial({name:'Wavy upper glazing',vertexShader:`
 varying vec2 vPane;varying vec3 vWorld;
 void main(){vPane=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 vPane;varying vec3 vWorld;
 void main(){
  vec3 dir=normalize(cameraPosition-vWorld);
  vec2 uv=vPane, q=uv+dir.xy*.074;
  vec3 c=mix(vec3(.049,.032,.020),vec3(.115,.096,.070),smoothstep(.31,1.21,q.y));
  float drape=(1.-smoothstep(.42,.51,abs(q.x-.19)))*smoothstep(.11,.24,q.y);
  drape*=.58+.25*cos(70.*q.x+6.*q.y)+.05*sin(267.*q.x);
  c=mix(c,vec3(.18,.115,.055),drape*.55);
  float w=sin(q.x*31.7+q.y*18.1)*.03+sin(q.y*58.9+q.x*64.)*.016;
  float light=smoothstep(.38,.83,dir.y+uv.y*.61+w);
  float fres=.10+.51*pow(1.-abs(dir.z),3.);
  vec3 sky=mix(vec3(.075,.107,.142),vec3(.141,.197,.232),light);
  float glaze=.88+.12*sin(uv.x*70.1)*sin(uv.y*59.1)+.08*sin(uv.x*258.1+uv.y*28.);
  c=mix(c,sky,fres)*glaze;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
 `});
 map.set('pane',g);
 return g;
}
export function addClerestory(rook,keepBraces=true){
 const bin=new Map();
 casement(bin,-5.05,2.99,1.63,.91,true);
 casement(bin,4.91,2.995,1.38,1.11,false);
 if(keepBraces)for(const [x0,x1,yp] of [[-7.11,-6.13,3.81],[-4.05,-3.21,2.98],[6.02,7.11,2.98],[3.24,4.15,3.88]]){
  const p=V(x0,2.74+(yp<3.2?.92:0),.060),q=V(x1,yp,.060);
  solid(bin,p,q,.105,.071,oak);
  for(const t of [.103,.89]){
   const v=p.clone().lerp(q,t);
   use(bin,new T.CylinderGeometry(.019,.020,.025,9).rotateX(Math.PI*.5).translate(v.x,v.y,.108),trim);
  }
 }
 // Chevrons on the long header are not repeated fillers. Mark the repair only.
 for(let k=0;k<5;k++){
  const x=-6.89+k*.073,y=2.702+rand(22+k)*.012;
  solid(bin,V(x-.012,y-.02,.284),V(x+.014,y+.025,.284),.013,.006,endgrain);
 }
 for(const [mat,segments] of bin){
  const geometry=mergeGeometries(segments);
  if(!geometry)throw new Error('Rook clerestory merge failed');
  segments.forEach(g=>g.dispose());
  const p=new T.Mesh(geometry,mat);
  p.name=mat.name;
  p.castShadow=!mat.isShaderMaterial;
  p.receiveShadow=!mat.isShaderMaterial;
  rook.add(p);
 }
}
