import * as T from 'three';

const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp,C=x=>new T.Color(x);
// These are landscape sections, not new terrain collision. The road and
// its verges are guarded separately from optional meadow ground coverage.
export const cuttings=[
 {id:'park-west',dir:'park',side:-1,from:80,to:113,inner:[7.8,9.75],width:13.5,height:4.45,steep:.39,phase:2.83},
 {id:'park-east',dir:'park',side:1,from:77,to:116,inner:[8.0,10.5],width:14.3,height:3.85,steep:.37,phase:4.27},
 {id:'west-north',dir:'west',side:-1,from:145,to:185,inner:[7.35,7.87],width:16.3,height:4.05,steep:.46,phase:1.71},
 {id:'west-south',dir:'west',side:1,from:152,to:186,inner:[7.22,7.96],width:12.7,height:3.14,steep:.31,phase:3.02},
];
const pos=(q,a,b)=>q.dir==='park'?[-95+q.side*b,a]:[-a,q.side*b];
const wedge=(t,f)=>Math.max(0,1-Math.abs(t-f)/.62);
function section(q,t,u){
 const a=L(q.from,q.to,t),lip=L(...q.inner,t)+.30*Math.sin(q.phase+t*12.4)+.13*Math.cos(t*31.7+q.phase);
 const b=lip+u*q.width*(.92+.10*Math.sin(q.phase+t*7)+.07*Math.sin(t*14.8));
 const face=S(u,.02,q.steep)*(1-S(u,.63,1));
 const lobe=(.68+.26*Math.sin(t*5.2+q.phase)+.09*Math.sin(t*15.9+q.phase))* .92
  +.23*wedge(t,q.dir==='park'?.70:.52);
 const end=S(t,0,.19)*(1-S(t,.78,1));
 const fracture=.54*Math.sin(11*t+4.7*u+q.phase)+.28*Math.sin(35*t-8*u+q.phase);
 const rib=fracture*(.42+.58*(1-S(u,.41,.77)));
 const height=Math.max(0,q.height*face*lobe*end+rib*face*end);
 const [x,z]=pos(q,a,b);
 return {x,z,along:a,off:b,height,face,rock:S(height,.51,1.33)*(1-S(u,q.steep+.10,.80))};
}
const roadName=/approach|precise_footprint_and_Park_Gate_route|threshold|gravel|station|observation_path|pads?|route/i;

export function buildApproachCuttings({scene,base,floorY}){
 const g=new T.Group();g.name='Park and West approach rock cuttings';
 const green=C('#5f6945'),olive=C('#777954'),ochre=C('#8d7b60'),stone=C('#8b8876'),limestone=C('#aea18a'),dark=C('#5a6053');
 const road=[];
 base.traverse(o=>{if(o.isMesh&&roadName.test(o.name))road.push([o,new T.Box3().setFromObject(o)]);});
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),v=new T.Vector3();ray.far=.69;
 const roadAt=(x,z)=>{
  const possible=road.filter(([,b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&z<=b.max.z).map(([o])=>o);
  if(!possible.length)return false;
  ray.set(v.set(x,.63,z),down);return ray.intersectObjects(possible,false).length>0;
 };
 const earth=new T.MeshStandardMaterial({vertexColors:true,roughness:.96});
 earth.onBeforeCompile=shader=>{
  shader.vertexShader='attribute float shelfRock; varying float vShelfRock; varying vec3 vShelfLocation;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\n vShelfRock=shelfRock; vShelfLocation=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader=`
   varying float vShelfRock;
   varying vec3 vShelfLocation;
   float cuttingHash(vec2 p){
     vec3 b=fract(vec3(p.xyx)*vec3(.1031,.1014,.0973));
     b+=dot(b,b.yzx+33.33);
     return fract((b.x+b.y)*b.z);
   }
   float cuttingNoise(vec2 p){
     vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
     return mix(mix(cuttingHash(a),cuttingHash(a+vec2(1.,0.)),u.x),
       mix(cuttingHash(a+vec2(0.,1.)),cuttingHash(a+vec2(1.,1.)),u.x),u.y);
   }
  `+shader.fragmentShader
   .replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    {
      vec3 p=vShelfLocation;
      float width=max(length(dFdx(p)),length(dFdy(p)));
      vec2 field=p.xz+vec2(.73,-.81)*p.y;
      float broad=cuttingNoise(field*.41);
      float rubble=cuttingNoise(field*1.44+17.8);
      float f=p.y*3.65+p.x*.29+p.z*.16+.86*broad+.28*rubble;
      float bed=(1.-smoothstep(.055,.25,abs(fract(f)-.27)))*smoothstep(.41,.78,rubble);
      float seam=(1.-smoothstep(.032,.135,abs(fract(p.x*.66+p.z*.55+p.y*.63+broad*.83)-.47)))*smoothstep(.36,.73,broad);
      float grit=(cuttingNoise(field*20.8)-.50)*(1.-smoothstep(.024,.115,width));
      float joins=smoothstep(.36,.64,.62*broad+.38*rubble);
      float exposed=vShelfRock*(.35+.65*joins);
      vec3 base=diffuseColor.rgb;
      vec3 turf=base*mix(vec3(.76,.82,.71),vec3(1.18,1.13,1.04),.55*broad+.40*rubble);
      vec3 rock=base*mix(vec3(.60,.61,.54),vec3(1.23,1.18,1.11),.48*broad+.46*rubble);
      diffuseColor.rgb=mix(turf,rock*(1.-.20*bed-.20*seam),exposed)*(1.+.16*grit);
      roughnessFactor -= .084*vShelfRock*(.2+bed*.8);
    }`);
 };
 earth.customProgramCacheKey=()=> 'approach-cuttings-stone-v2';
 const sections=[];
 for(const q of cuttings){
  const rows=65,columns=27,P=[],G=[],A=[],I=[],known=[];
  let maxRise=0,minOffset=Infinity,protectedNodes=0,missingNodes=0;
  for(let i=0;i<=rows;i++)for(let j=0;j<=columns;j++){
   const t=i/rows,u=j/columns,p=section(q,t,u),floor=floorY(p.x,p.z);
   const roadHit=roadAt(p.x,p.z);
   const ok=floor!==null&&floor>=-.046&&floor<=.036&&!roadHit;
   if(roadHit)protectedNodes++;
   if(!ok&&!roadHit)missingNodes++;
   known.push(ok);
   P.push(p.x,(floor??0)+.008+p.height,p.z);
   const moisture=.46+.22*Math.sin(t*25.7+u*14.1+q.phase)+.13*Math.cos(t*59.2-u*31.3);
   const weather=.49+.27*Math.sin(p.x*.91+p.z*1.1)+.15*Math.cos(p.x*2.2+p.z*.68);
   const soil=green.clone().lerp(olive,moisture).lerp(ochre,.30*(1-p.face));
   const rock=stone.clone().lerp(limestone,.52*weather).lerp(dark,.26*(1-weather));
   const prominence=p.rock*(.84+.14*Math.cos(t*27+u*18.2));
   G.push(...soil.lerp(rock,prominence).toArray());A.push(prominence);
   if(ok){maxRise=Math.max(maxRise,p.height);minOffset=Math.min(minOffset,p.off);}
  }
  for(let i=0;i<rows;i++)for(let j=0;j<columns;j++){
   const n=i*(columns+1)+j,c=n+columns+1;
   if(![n,n+1,c,c+1].every(r=>known[r]))continue;
   const wind=(P[c*3+2]-P[n*3+2])*(P[(n+1)*3]-P[n*3])-(P[c*3]-P[n*3])*(P[(n+1)*3+2]-P[n*3+2]);
   I.push(...(wind>0?[n,c,n+1,c,c+1,n+1]:[n,n+1,c,c,n+1,c+1]));
  }
  if(I.length<4300||maxRise<2.4||minOffset<6.65)throw Error('Unsupported approach profile '+[q.id,I.length,maxRise,minOffset]);
  const body=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(G,3)).setAttribute('shelfRock',new T.Float32BufferAttribute(A,1)).setIndex(I);
  body.computeVertexNormals();const mesh=new T.Mesh(body,earth);mesh.name=q.id+' eroded limestone bank';mesh.receiveShadow=true;g.add(mesh);
  sections.push({id:q.id,run:q.to-q.from,minOffset,maxRise,triangles:I.length/3,protectedNodes,missingNodes});
 }
 scene.add(g);return {sections,collisionChanged:false,nativeGroundChanged:false,roadGuardMeshCount:road.length};
}
