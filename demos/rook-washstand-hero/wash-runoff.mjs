import * as T from 'three';

// The visible scupper sits beneath the existing return pipe. The last points
// follow the header course and meet the original south grate at -4.54,-2.83.
export const runoffCourse=Object.freeze([
 [-2.949,-4.71],[-2.89,-4.435],[-2.997,-4.065],[-3.435,-3.69],
 [-3.81,-3.35],[-4.22,-3.085],[-4.54,-2.83]
].map(Object.freeze));
const lens=runoffCourse.slice(1).map((p,i)=>Math.hypot(p[0]-runoffCourse[i][0],p[1]-runoffCourse[i][1]));
export const runoffLength=lens.reduce((a,b)=>a+b,0);
const num=f=>f.toFixed(6);
const segments=runoffCourse.slice(1).map((v,i)=>{
 const u=runoffCourse[i], d=lens.slice(0,i).reduce((a,b)=>a+b,0);
 return `rkSegment(p,vec2(${num(u[0])},${num(u[1])}),vec2(${num(v[0])},${num(v[1])}),${num(d)},best);`;
}).join('\n ');
const shade=`
uniform float rookRunoffTime;
void rkSegment(vec2 p,vec2 a,vec2 b,float start,inout vec2 best){
 vec2 dp=b-a;
 float t=clamp(dot(p-a,dp)/dot(dp,dp),0.,1.);
 float n=length(p-a-t*dp);
 if(n<best.x)best=vec2(n,start+length(dp)*t);
}
vec2 rkRill(vec2 ep){
 vec2 p=ep+vec2(sin(ep.y*24.1+ep.x*.64),cos(ep.x*31.7+ep.y*.82))*.008;
 vec2 best=vec2(99.,0.);
 if(p.x>-5.0&&p.x<-2.5&&p.y>-5.05&&p.y<-2.69){
  ${segments}
 }
 return best;
}
`;
// Applied to the assembled sidewalk rocks and to its existing gutter headers;
// no overlay quad that clips through individual stone tops.
export function applyRunoffShader(s,clock){
 s.uniforms.rookRunoffTime=clock;
 s.fragmentShader=shade+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 rkPath=rkRill(rookFlag.xz);
 float width=.073+.012*sin(13.1*rkPath.y)+.007*cos(29.*rkPath.y);
 float wetEdge=(1.-smoothstep(width+.018,width+.102,rkPath.x));
 float lip=(1.-smoothstep(.004,.037,abs(rkPath.x-width)))*.56;
 float wetCore=(1.-smoothstep(width*.46,width,rkPath.x));
 float rkPulse=cos(rkPath.y*39.-rookRunoffTime*12.+.8*sin(rookFlag.x*38.));
 float rkBright=pow(max(0.,rkPulse),5.)*(.35+.65*max(0.,sin(rkPath.y*9.6-rookRunoffTime*2.1)));
 diffuseColor.rgb*=1.-.19*wetEdge-.42*wetCore-.16*lip;
 diffuseColor.rgb+=vec3(.083,.101,.104)*wetCore*(.22+.91*rkBright);
 diffuseColor.rgb+=vec3(.044,.039,.026)*lip;
 `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.23,wetCore*.78);
 `);
}
export function makeScupper(scene,clock){
 const o=new T.Group();
 o.name='Washstand overflow scupper';
 const iron=new T.MeshStandardMaterial({color:'#384640',roughness:.76,metalness:.65});
 const bronze=new T.MeshStandardMaterial({color:'#846448',roughness:.62,metalness:.58});
 const water=new T.MeshStandardMaterial({color:'#89a6a1',roughness:.19,metalness:.19,transparent:true,opacity:.63});
 const start=new T.CatmullRomCurve3([[-2.775,.32,-5.47],[-2.85,.237,-5.365],[-2.945,.208,-5.19],[-2.959,.183,-4.91],[-2.952,.168,-4.823]].map(p=>new T.Vector3(...p)));
 const exit=new T.Vector3(-2.952,.168,-4.821);
 function mesh(g,m,x=0,y=0,z=0){
   const v=new T.Mesh(g,m);v.position.set(x,y,z);v.receiveShadow=true;o.add(v);return v;
 }
 mesh(new T.TubeGeometry(start,16,.041,10,false),iron);
 mesh(new T.TorusGeometry(.046,.008,6,16),bronze,exit.x,exit.y,exit.z+.008);
 mesh(new T.TorusGeometry(.048,.006,6,16),iron,exit.x,exit.y,exit.z+.019);
 const jet=new T.CatmullRomCurve3([[exit.x,.169,exit.z+.017],[-2.950,.154,-4.77],[-2.949,.114,-4.739],[-2.949,.077,-4.71]].map(p=>new T.Vector3(...p)));
 const j=mesh(new T.TubeGeometry(jet,12,.008,6,false),water);
 const bead=mesh(new T.SphereGeometry(.012,8,5),water);
 scene.add(o);
 return {root:o,setTime(t){
   clock.value=t;
   const u=(.37+t*2.73)%1;
   bead.position.copy(jet.getPoint(Math.abs(u)));
   bead.scale.setScalar(.70+.17*Math.sin(t*12.82)+.08*Math.cos(t*22.));
   j.visible=true;
 }};
}
export function runoffPoint(u){
 let f=T.MathUtils.clamp(u,0,1)*runoffLength;
 for(let i=0;i<lens.length;i++){
  if(f<=lens[i]||i===lens.length-1){
   const a=runoffCourse[i],b=runoffCourse[i+1],t=f/lens[i];
   return [T.MathUtils.lerp(a[0],b[0],t),T.MathUtils.lerp(a[1],b[1],t)];
  }
  f-=lens[i];
 }
}
export function verifyRunoff({paved,layers,curve}){
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
 let min=Infinity,max=-Infinity;
 for(let i=0;i<=48;i++){
   const [x,z]=runoffPoint(i/48);
   ray.set(new T.Vector3(x,1.8,z),down);
   const h=ray.intersectObjects([paved,layers],true)[0];
   if(!h||h.point.y<.025||h.point.y>.13)throw Error('Wash runoff lacks a floor sample '+x+' '+z);
   min=Math.min(min,h.point.y);max=Math.max(max,h.point.y);
 }
 const dryZ=Math.min(...Array.from({length:121},(_,i)=>curve.getPointAt(i/120).z))-.45;
 const nearest=dryZ-Math.max(...runoffCourse.map(p=>p[1]))-.18;
 if(nearest<.5)throw Error('Wash runoff overlaps the review corridor');
 return {course:runoffCourse,courseM:+runoffLength.toFixed(4),groundRays:49,
         drainCenter:[-4.54,-2.83],heightRange:[+min.toFixed(4),+max.toFixed(4)],
         routeMarginM:+nearest.toFixed(4),visualOnly:true};
}
