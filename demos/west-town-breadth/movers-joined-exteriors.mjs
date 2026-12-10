import * as T from 'three';
import {fitThresholdSeams} from './threshold-seams.mjs';
const C=s=>new T.Color(s);
const rnd=k=>{const v=Math.sin(k*51.713+.88)*43261.91;return v-Math.floor(v);};
const sections=[
 {id:'Rope Loft curtain footing',axis:'x',length:[-111.72,-101.12],first:[-62.08,-60.47],last:[-61.82,-60.47],seed:672,step:.42,line:0,base:'#938972',grout:'#76674f',edge:'#80775f',low:.026,high:.037,min:28},
 {id:'Caravan Office curtain footing',axis:'x',length:[-88.88,-79.42],first:[-61.91,-60.49],last:[-61.60,-60.49],seed:312,step:.54,line:0,base:'#9b8e77',grout:'#756652',edge:'#8d8069',low:.025,high:.036,min:23},
];
// Replace the visible sky cut along the west gable. The closure spans
// from behind the original infill to the returned eave, and remains at
// the original ridge and slope. Both pieces are present from either side.
export function closeCaravanVerge({d,t,s,y,radius,lo,hi,ridgeY,ridgeZ,surf}){
 if(s.id!==15||s.hips!==0||ridgeZ<=lo||ridgeZ>=hi)throw Error('Missing caravan gable donor');
 const outer=-radius-.022,inner=-radius+.300,rise=ridgeY-y;
 const oak=C('#645442'),lead=C('#6e6d5f'),stone=C('#95846d');
 const quad=(m,a,b,c,e,c0)=>{d.add(m,surf([...a,...b,...c,...e],[0,1,2,0,2,3]),c0,t,.013,380);d.add(m,surf([...a,...b,...c,...e],[0,2,1,0,3,2]),c0,t,.013,380);};
 let segments=0;
 for(const end of [lo,hi]){
  const n=Math.ceil(Math.abs(ridgeZ-end)/.352);
  const f=(x,u,dy)=>[x,y+rise*u+dy,end+(ridgeZ-end)*u];
  for(let j=0;j<n;j++){
   const a=j/n,b=Math.min(1,(j+1.085)/n);
   quad('tile',f(inner,a,.066),f(outer,a,.054),f(outer,b,.054),f(inner,b,.066),lead.clone().multiplyScalar(.86+.23*rnd(j*19+end)));
   // The turned lip overlaps the deep oak fascia and closes the final line of daylight.
   quad('iron',f(outer,a,.054),f(outer,a,-.173),f(outer,b,-.173),f(outer,b,.054),lead.clone().multiplyScalar(.70+.16*rnd(j*39+end)));
   quad('oak',f(outer+.014,a,-.119),f(outer+.014,a,-.321),f(outer+.014,b,-.321),f(outer+.014,b,-.119),oak);
   segments++;
  }
 }
 d.box('oak',.38,.221,hi-lo+.023,-radius+.106,y-.099,(lo+hi)/2,oak,t,0,380);
 d.box('limestone',.238,.148,hi-lo+.021,-radius+.181,y-.229,(lo+hi)/2,stone,t,0,380);
 return {segments,joinedSlopes:2,westHeelClosed:true,ridgeHeight:ridgeY,extraWidth:.022,originalOpeningsUnchanged:true};
}
function screeMaterial(){
 const m=new T.MeshStandardMaterial({roughness:.97,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 m.customProgramCacheKey=()=> 'movers-footing-drifts-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 w221uv; varying vec2 w221world;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n w221uv=uv; w221world=(modelMatrix*vec4(transformed,1.)).xz;');
  s.fragmentShader=`varying vec2 w221uv; varying vec2 w221world;
float w221h(vec2 p){p=fract(p*vec2(.1061,.1113));p+=dot(p,p.yx+28.77);return fract(p.x*p.y);}
float w221n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(w221h(i),w221h(i+vec2(1,0)),f.x),mix(w221h(i+vec2(0,1)),w221h(i+1.),f.x),f.y);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{
 vec2 P=w221world; float u=w221uv.x,v=w221uv.y;
 float broad=w221n(P*vec2(.61,1.12)),fine=w221n(P*15.6),flecks=w221n(P*43.);
 vec3 earth=mix(vec3(.156,.112,.066),vec3(.287,.235,.147),broad);
 vec3 moss=mix(vec3(.101,.130,.057),vec3(.175,.181,.098),broad);
 float cover=smoothstep(.29,.91,u+.35*(broad-.5));
 vec3 wallStone=vec3(.36,.296,.206);
 vec3 color=mix(earth,moss,cover);
 color=mix(color,wallStone,smoothstep(.65,.84,fine)*(1.-cover)*.39);
 diffuseColor.rgb=color*(.86+.23*flecks+.19*fine);
 diffuseColor.a*=smoothstep(.0,.18,v)*(1.-smoothstep(.88,1.,v))*(1.-smoothstep(.53,1.,u+.19*(broad-.5)))*.91;
}
`);
 };
 return m;
}
export function joinMoversExteriorFootings({scene,floorY}){
 const paved=fitThresholdSeams({scene,floorY},sections);
 const root=new T.Group();root.name='Movers curtain edges turn from limestone into grass';
 const m=screeMaterial(),drifts=[];
 for(const s of sections){
  const [a,b]=s.length,n=43,k=12,depth=s.id.includes('Rope')?3.22:2.89,pos=[],uv=[];
  const seat=(i,j)=>{
   const v=i/n,u=j/k,x=a+(b-a)*v;
   const z=-61.62-u*(depth+.56*Math.sin(v*7.8)+.19*Math.cos(v*22.2));
   const y=floorY(x,z);
   return {u,v,x,y,z};
  };
  let cells=0,excluded=0;
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){
   const c=[seat(i,j),seat(i+1,j),seat(i+1,j+1),seat(i,j+1)],h=c.map(x=>x.y);
   if(h.some(y=>y===null||y<-.09||y>.221)||Math.max(...h)-Math.min(...h)>.073){excluded++;continue;}
   for(const i of [0,2,1,0,3,2]){
    const {u,v,x,y,z}=c[i];
    if(x>-101.10&&x<-88.89)throw Error('Movers gate travel width crossed');
    pos.push(x,y+.046,z);uv.push(u,v);
   }
   cells++;
  }
  if(cells<340)throw Error('Movers footing lacks native support '+s.id);
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.computeVertexNormals();
  const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;mesh.renderOrder=4;root.add(mesh);
  const stems=[],colors=[];
  let stands=0;
  for(let i=0;i<108;i++){
   const k=s.seed+i*73,along=.045+.91*rnd(k+1);
   if(.51+.35*Math.cos(along*22.7+s.seed)<rnd(k+35))continue;
   const x=a+(b-a)*along,z=-61.91-(.49+1.53*rnd(k+6)),y=floorY(x,z);
   if(y===null||y<-.085||y>.214)continue;
   for(let j=0;j<7;j++){
    const q=k+j*547,h=.07+.22*rnd(q+49),a=j*2.39996+rnd(q+35),dx=Math.cos(a),dz=Math.sin(a),w=.014+.017*rnd(q+15),lean=(.22+.31*rnd(q))*h;
    const tint=C('#626c43').lerp(C('#948854'),rnd(q+4)*.71).multiplyScalar(.84+.27*rnd(q+65));
    const A=[x-dz*w,y+.026,z+dx*w],B=[x+dz*w,y+.026,z-dx*w];
    const M=[x+dx*lean*.58,y+.026+h*.62,z+dz*lean*.58],P=[x+dx*lean,y+.026+h,z+dz*lean];
    const M0=[M[0]-dz*w*.59,M[1],M[2]+dx*w*.59],M1=[M[0]+dz*w*.59,M[1],M[2]-dx*w*.59];
    for(const v of [A,B,M0,B,M1,M0,M0,M1,P]){stems.push(...v);colors.push(...tint.toArray());}
   }
   stands++;
  }
  const leaf=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(stems,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3));
  leaf.computeVertexNormals();
  const grass=new T.Mesh(leaf,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.96}));
  grass.receiveShadow=true;root.add(grass);
  drifts.push({id:s.id,cells,excluded,stands,start:a,end:b,retainedGateWidth:12.22});
 }
 scene.add(root);
 return {paved,drifts,originalFloorUnchanged:true,originalCollisionUnchanged:true};
}
