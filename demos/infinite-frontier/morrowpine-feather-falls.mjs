import * as T from 'three';
import {MORROW_FEATHER_FALL,morrowCascadePoint,morrowCascadeY,morrowCascadeWidth,MORROW_CASCADE_LENGTH} from './morrowpine-cascade-field.mjs';
import {hash,WATER} from './world.mjs';
import {MORROW_TARN_Y} from './morrowpine-headwater-field.mjs';
const O=MORROW_FEATHER_FALL;
export const morrowFallsNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<2130;
const inks=['#abbab1','#7eaba2','#cee5d3','#63918d'].map(c=>new T.Color(c));
export function buildFeatherFalls(){
 const root=new T.Group();root.name='Morrowpine · Feather Falls';root.position.set(O.x,0,O.z);
 const P=[],C=[],U=[],F=[],count=Math.ceil(MORROW_CASCADE_LENGTH/2.45),W=8,clock={value:0};
 for(let i=0;i<=count;i++)for(let j=0;j<=W;j++){
  const k=-28+MORROW_CASCADE_LENGTH*i/count,l=j/W*2-1,
   width=morrowCascadeWidth(k)*(.88+.12*Math.sin(k*.057)),off=l*width*.83,q=morrowCascadePoint(k,off),y=Math.min(q.y,MORROW_TARN_Y-.085)-.06+.25*(1-l*l),
   cr=Math.max(0,morrowCascadeY(k+3)-morrowCascadeY(k-3)),u=(i*(W+1)+j),
   shade=inks[1].clone().lerp(inks[3],Math.abs(l)**2*.90).lerp(inks[2],Math.min(.72,cr*.28));
  P.push(q.x-O.x,y,q.z-O.z);C.push(...shade.toArray());U.push(j/W,k);
  if(i&&j)F.push(u-W-2,u-1,u,u-W-2,u,u-W-1);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('uv',new T.Float32BufferAttribute(U,2)).setIndex(F);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.95});
 mat.onBeforeCompile=sh=>{
  sh.uniforms.fallClock=clock;
  sh.vertexShader='varying vec2 featherFallPos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n featherFallPos=uv;');
  sh.fragmentShader='uniform float fallClock; varying vec2 featherFallPos;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float s=featherFallPos.x,k=featherFallPos.y,phase=.84*k+fallClock*3.9;
   float spine=smoothstep(.45,.94,sin(12.*s+.21*sin(k*.113)+.26*cos(phase*.27))*.45+.55);
   float fine=sin(s*58.+1.7*sin(k*.25)+.52*cos(phase*.64));
   float flash=sin(phase+.81*sin(s*44.)+.24*cos(phase*1.3));
   float shine=smoothstep(.17,.88,flash*.72+fine*.28);
   float foothold=(1.-smoothstep(.27,1.44,fwidth(phase)));
   float foam=.26+.40*spine+.37*shine*(.37+.63*foothold);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.733,.853,.842),foam*.78);
   diffuseColor.a*=(1.-smoothstep(.68,1.,abs(2.*s-1.+.041*sin(k*.43+phase*.22))))*(1.-smoothstep(1101.,1130.,k));
  `);
 };
 const fall=new T.Mesh(g,mat);fall.receiveShadow=true;fall.renderOrder=2;root.add(fall);
 const fogPositions=[],fogColors=[],fogOp=[];
 const fogShader=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{mistClock:clock},
   vertexShader:`attribute float fogOp;attribute vec3 fogColor0;varying vec3 ink;varying float opacity;uniform float mistClock;
    void main(){vec3 p=position;float wave=sin(mistClock*.83+p.x*.023+p.z*.07);
     p.y+=wave*3.7;p.x+=2.7*sin(mistClock*.62+p.z*.04);
     vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
     gl_PointSize=clamp(1900./max(1.,-v.z),1.5,30.);
     ink=fogColor0;opacity=fogOp*(.85+wave*.13);
    }`,
   fragmentShader:`varying vec3 ink;varying float opacity;void main(){
    vec2 p=gl_PointCoord-.5;float a=exp(-15.*dot(p,p))*(1.-smoothstep(.37,.50,length(p)));
    gl_FragColor=vec4(ink,opacity*a);
   }`});
 for(let i=0;i<126;i++){
  const mid=[557,711,779,944][i%4],k=mid+38*(hash(i,1,67021)-.5),
   q=morrowCascadePoint(k,20*(hash(i,2,67021)-.5)),y=q.y+1.5+17*hash(i,3,67021)**1.4;
  fogPositions.push(q.x-O.x,y,q.z-O.z);fogColors.push(.79,.87,.82);fogOp.push(.047+.11*hash(i,4,67021));
 }
 const fog=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(fogPositions,3)).setAttribute('fogColor0',new T.Float32BufferAttribute(fogColors,3)).setAttribute('fogOp',new T.Float32BufferAttribute(fogOp,1));
 root.add(new T.Points(fog,fogShader));
 return {root,tick(t){clock.value=t;},state(){return {clock:clock.value};},receipt:{flowMetres:MORROW_CASCADE_LENGTH,verticalFall:morrowCascadeY(1100)-WATER,ribbonFaces:F.length/3,mistSamples:fogOp.length},
 dispose(){g.dispose();mat.dispose();fog.dispose();fogShader.dispose();}};
}
