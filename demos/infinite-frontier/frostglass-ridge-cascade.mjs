import * as T from 'three';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
import {height,groundAtWalk} from './world.mjs';

// Two snowmelt channels joining below the cathedral saddles; the town and
// the crossing keep their old bounds, heights and collision.
const tributaries=[
 [[557,-1454,2.9],[557,-1419,4.6],[571,-1386,5.7],[579,-1350,6.2],[570,-1324,5.6],[559,-1289,7.9],[563,-1256,7.6],[557,-1221,8.5],[543,-1195,7.4],[538,-1163,7.7],[522,-1123,5.8],[521,-1085,4.8],[503,-1048,3.1],[502,-1005,1.6]],
 [[630,-1381,2.7],[614,-1350,3.55],[604,-1316,3.8],[590,-1290,4.1],[574,-1263,3.2],[563,-1256,3.5]]
];
const o=frostglassSeat(559,-1290),V=(x,y,z)=>new T.Vector3(x,y,z);
function bed(s,v){
 const p=frostglassSeat(s,v);
 return Math.max(height(p.x,p.z),groundAtWalk(p.x,p.z));
}
export function ridgeCascadeNear(x,z){return Math.hypot(x-o.x,z-o.z)<2340;}
export function buildRidgeCascade(clock){
 const root=new T.Group(),positions=[],uv=[],flow=[],ix=[];
 root.position.set(o.x,0,o.z);
 let maxDrop=0,length=0,streams=0;
 for(const branch of tributaries){
  const track=new T.CatmullRomCurve3(branch.map(([s,v,w])=>V(s,w,v)),false,'centripetal');
  const samples=Math.ceil(track.getLength()/2.3),start=positions.length/3;
  const rows=[];
  for(let i=0;i<=samples;i++){
   const t=i/samples,c=track.getPointAt(t),dir=track.getTangentAt(t),n=Math.hypot(dir.x,dir.z);
   rows.push({c,nx:-dir.z/n,nz:dir.x/n,y:bed(c.x,c.z)});
  }
  let arc=0;
  for(let i=0;i<rows.length;i++){
   const {c,nx,nz,y}=rows[i],a=rows[Math.max(0,i-1)],b=rows[Math.min(rows.length-1,i+1)];
   const slope=(a.y-b.y)/Math.max(.6,Math.hypot(a.c.x-b.c.x,a.c.z-b.c.z));
   if(i)arc+=Math.hypot(c.x-a.c.x,c.z-a.c.z);
   const w=c.y*(.85+.13*Math.sin(i*.23)+.09*Math.sin(i*.49));
   for(let j=0;j<=8;j++){
    const u=j/4-1,offset=u*w*.5,ss=c.x+nx*offset,vv=c.z+nz*offset;
    const floor=bed(ss,vv),p=frostglassSeat(ss,vv);
    const rise=.38+.40*minmax(slope)-.21*Math.abs(u);
    positions.push(p.x-o.x,floor+rise,p.z-o.z);
    uv.push(j/8,arc);flow.push(minmax(slope));
    if(i&&j){
     const k=start+i*9+j,p=k-9;ix.push(k-1,p-1,p,k-1,p,k);
    }
   }
  }
  length+=arc;streams++;
  maxDrop=Math.max(maxDrop,rows[0].y-rows.at(-1).y);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3))
  .setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('cascadeFall',new T.Float32BufferAttribute(flow,1)).setIndex(ix);
 const uniforms={...T.UniformsUtils.clone(T.UniformsLib.fog),time:clock};
 const mat=new T.ShaderMaterial({
  uniforms,fog:true,transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`
   #include <fog_pars_vertex>
   attribute float cascadeFall;varying vec2 waterUV;varying float fall;
   void main(){
    waterUV=uv;fall=cascadeFall;
    vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
   }
  `,
  fragmentShader:`
   #include <fog_pars_fragment>
   uniform float time;varying vec2 waterUV;varying float fall;
   void main(){
    float u=waterUV.x,v=waterUV.y;
    float fade=smoothstep(.014,.16,u)*(1.-smoothstep(.82,.986,u));
    float ridges=.51+.49*sin(u*21.+1.5*sin(v*.087));
    float run=v*.69-time*(2.4+1.1*fall);
    float sheets=pow(.5+.5*sin(run+1.8*sin(u*18.9+v*.10)),3.);
    float breaker=.57+.43*sin(v*.38-time*1.9+u*36.);
    float whiten=.36+.38*fall+.17*sheets+.09*breaker;
    vec3 water=mix(vec3(.076,.225,.247),vec3(.70,.82,.78),whiten);
    water*=.75+.25*ridges;
    gl_FragColor=vec4(water,fade*(.56+.37*fall+.045*sheets));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
   }
  `
 });
 g.computeBoundingSphere();const mesh=new T.Mesh(g,mat);mesh.renderOrder=6;root.add(mesh);
 return {root,receipt:{streams,length:Math.round(length),drop:Math.round(maxDrop),draws:1,groundAware:true},dispose(){g.dispose();mat.dispose();}};
}
function minmax(x){return Math.max(0,Math.min(1,x));}
