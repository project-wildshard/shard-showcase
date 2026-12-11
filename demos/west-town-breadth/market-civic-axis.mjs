import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),L=T.MathUtils.lerp;
const V=(...p)=>new T.Vector3(...p);
const rig=[
 {id:'Guild crossing',x:-80.60,outer:[-6.37,6.37],ends:[6.19,6.53],dip:1.11,two:[-1.88,1.69],width:[1.69,1.08],drop:[1.36,1.08]},
 {id:'Civic approach',x:-63.40,outer:[-6.15,6.15],ends:[6.73,6.45],dip:1.15,two:[-2.50,2.27],width:[1.33,1.27],drop:[1.10,1.06]},
];
const cable=(q,u)=>L(...q.ends,u)-Math.sin(u*Math.PI)**1.12*q.dip;
const swatch=[['#294f47','#a68649'],['#694338','#b49154'],['#445d54','#b49c61'],['#36514b','#ac8e50']];
function maskPanel(u,v){
 const diamonds=Math.abs(u-.5)*3.5+Math.abs(v-.39)*2.4;
 if(diamonds<.34||Math.abs(diamonds-.58)<.092)return 1;
 if(u<.075||u>.925||v>.84&&v<.92)return 1;
 return 0;
}
function panel(d,q,k,i){
 const center=q.two[i],w=q.width[i],span=q.drop[i];
 const P=[],I=[[],[]],nx=32,ny=32;
 let low=Infinity;
 for(let j=0;j<=ny;j++)for(let m=0;m<=nx;m++){
  const u=m/nx,v=j/ny,z=center+(u-.5)*w*(1-.105*v*v)+.082*v*v*Math.sin(v*4.3);
  const top=cable(q,(z-q.outer[0])/(q.outer[1]-q.outer[0]));
  const cut=.18*Math.max(0,1-Math.abs(u-.50)*5.7)*v**1.8;
  const y=top-.06-span*v+cut+.033*Math.sin(u*17.0+k)*v;
  const x=q.x+.11*Math.sin(v*5.6+u*2.1)+.102*Math.sin(u*14.6+k)*v+.18*v*v;
  P.push(x,y,z);low=Math.min(low,y);
  if(m&&j){
   const a=j*(nx+1)+m,b=a-(nx+1),mask=maskPanel((m-.5)/nx,(j-.5)/ny);
   I[mask].push(b-1,b,a-1,b,a,a-1);
  }
 }
 const count=P.length/3;
 for(let j=0;j<2;j++){
  const f=I[j],back=[];
  for(let m=0;m<f.length;m+=3)back.push(count+f[m],count+f[m+2],count+f[m+1]);
  d.add('linen',surf([...P,...P],[...f,...back]),C(swatch[k][j]),null,.022,987+k+j);
 }
 for(const u of [.10,.50,.90]){
  const z=center+(u-.5)*w,y=cable(q,(z-q.outer[0])/(q.outer[1]-q.outer[0]));
  d.bar('iron',[q.x-.012,y+.014,z],[q.x+.072,y-.101,z],.027,.026,C('#786745'));
 }
 return {center,width:w,minY:low,paintedCells:I[1].length/6};
}

export function hangMarketAxis({scene}){
 const d=drafter(),g=new T.Group();g.name='Tensioned cloth at two market street crossings';
 const links=[];
 for(const [n,q] of rig.entries()){
  const P=[];
  for(let i=0;i<=36;i++){
   const u=i/36;P.push(V(q.x,cable(q,u),L(...q.outer,u)));
  }
  const line=new T.CatmullRomCurve3(P);
  d.add('iron',new T.TubeGeometry(line,52,.025,7,false),C('#62563e'),null,.019,71+n);
  for(const [i,z] of q.outer.entries()){
   const y=q.ends[i],side=i?1:-1;
   d.box('iron',.302,.353,.09,q.x,y,z-side*.036,C('#65614a'));
   d.bar('oak',[q.x,y-.53,z+side*.027],[q.x,y+.019,z-side*.217],.147,.143,C('#65543f'));
   d.bar('iron',[q.x-.02,y,z-side*.02],[q.x+.007,y,z-side*.248],.056,.053,C('#8d7854'));
  }
  const panels=q.two.map((_,i)=>panel(d,q,n*2+i,i));
  if(panels.some(p=>p.minY<3.55))throw Error('Street cloth exceeds overhead clearance');
  links.push({id:q.id,x:q.x,span:q.outer[1]-q.outer[0],mountY:q.ends,panels});
 }
 const batches=d.attach(g);
 scene.add(g);return {links,triangles:Object.values(batches).reduce((a,b)=>a+b,0),noPosts:true,collisionChanged:false};
}

const look=({name,parent,material,b})=>(b.max.y<.32||name==='Fitted civic paving and four-sided stone plinth')&&b.min.y>=-.2
 &&b.max.x>-108&&b.min.x<-26&&b.min.z<10.4&&b.max.z>-10.4
 && /paving|setts|carriage|road|flagstone|circulation|civic square|plaza|civic stone/i.test([name,parent,material].join(' '));
function variant(old){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/market-civic-axis-v2';
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile.call(old,s,r);
  s.vertexShader='varying vec3 axisP;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n axisP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 axisP;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   {
    vec2 p=axisP.xz;
    vec3 N=abs(normalize(cross(dFdx(axisP),dFdy(axisP))));
    float lod=max(length(dFdx(p)),length(dFdy(p)));
    float grit=sin(p.x*92.1+.7*sin(p.y*89.7))*cos(p.y*110.4);
    grit=grit*(1.-smoothstep(.016,.125,lod));
    vec3 stock=diffuseColor.rgb;
    float dist=length(vec2(p.x+34.,p.y));
    float circle=1.-smoothstep(7.27,7.65,dist);
    float rim=(1.-smoothstep(.119,.269,abs(dist-7.04)));
    float foot=abs(p.y+.18*sin((p.x+85.)*.15));
    float lengthMask=smoothstep(-107.,-96.,p.x)*(1.-smoothstep(-53.,-47.,p.x));
    float lanes=lengthMask*(1.-smoothstep(2.60,3.30,foot));
    float gutters=lengthMask*(1.-smoothstep(.083,.31,abs(foot-3.33)));
    float crossing=(1.-smoothstep(.82,1.12,abs(p.x+70.7)))*(1.-smoothstep(4.17,5.67,foot));
    float spice=.52+.24*cos(p.x*.67+p.y*.92)+.14*cos(p.x*2.16-p.y*1.27);
    float compass=(1.-smoothstep(.18,.81,min(abs(p.x+34.),abs(p.y))*(.11+.20*dist)))*smoothstep(1.65,2.67,dist)*circle;
    float apply=smoothstep(.71,.98,N.y)*(1.-smoothstep(.245,.325,axisP.y));
    vec3 pale=stock*mix(vec3(.84,.82,.76),vec3(1.18,1.11,.97),.29+.58*spice);
    vec3 worn=stock*mix(vec3(.52,.62,.63),vec3(.91,.96,.89),.32+.58*spice);
    vec3 bed=mix(stock,worn,apply*(max(lanes*.81,circle*.69)));
    bed=mix(bed,pale,apply*(crossing*.68+compass*.72));
    bed=mix(bed,bed*vec3(.58,.62,.60),apply*gutters*.65);
    bed=mix(bed,stock*vec3(.84,.80,.70),apply*rim*.82);
    diffuseColor.rgb=mix(stock,bed*(1.+grit*.036),apply*max(max(lanes,gutters),max(crossing,circle)));
    roughnessFactor-=apply*(circle*.047+lanes*.043);
   }
  `);
 };
 return m;
}
export function surfaceMarketAxis(scene){
 const donors=[],table=new Map();
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||o.material.transparent||o.material.alphaTest>0)return;
  const b=new T.Box3().setFromObject(o,true),old=o.material;
  if(!look({name:o.name,parent:o.parent?.name??'',material:old.name,b}))return;
  if(!table.has(old))table.set(old,variant(old));o.material=table.get(old);donors.push(o.name);
 });
 if(donors.length<3)throw Error('No surveyed axial paving donors '+donors);
 return {donors,sections:['Main Street wear bands','Guild crossing','Civic plinth compass'],renderOnly:true};
}

// Retain the authored landmark collar exactly, including its silhouette and
// gameplay records. The old ochre material was flat against the new shaft.
export function finishCivicCollar(base){
 const o=base.getObjectByName('22m_obelisk_source_landmark_4');
 if(!o?.isMesh||o.material?.name!=='W0b ochre')throw Error('Authored obelisk collar missing');
 const old=o.material,b=new T.Box3().setFromObject(o,true);
 if(b.min.y<1.88||b.max.y>2.12||b.getSize(V()).x>2.87)throw Error('Authored collar bounds changed');
 const m=new T.MeshStandardMaterial({color:C('#827150'),roughness:.69,metalness:.34});
 m.customProgramCacheKey=()=> 'weathered-civic-bronze-collar-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 collarP;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n collarP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 collarP;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   {
    vec3 g=collarP;
    float along=abs(g.x+34.)>abs(g.z)?g.z:g.x+34.;
    float edge=smoothstep(.063,.100,abs(g.y-2.0));
    float dim=sin(along*8.55+g.y*33.)*cos(along*19.75-g.y*71.98);
    float broad=.51+.26*cos(along*3.37+g.y*11.)+.17*sin(along*7.1+g.y*23.0);
    float mark=1.-smoothstep(.018,.037,abs(fract(along*4.1)-.48)*.13+abs(g.y-2.)*.35);
    vec3 bronze=diffuseColor.rgb*mix(vec3(.55,.84,.76),vec3(1.19,.98,.71),broad);
    diffuseColor.rgb=mix(bronze,bronze*1.25,edge*.83)*(1.+.105*dim-.20*mark*(1.-edge));
    roughnessFactor=mix(.82,.61,broad)-.052*edge;
   }
  `);
 };
 m.name='Weathered bronze and verdigris on native civic collar';
 o.material=m;
 return {mesh:o.name,oldFinish:old.name,min:b.min.toArray(),max:b.max.toArray(),materialOnly:true};
}
