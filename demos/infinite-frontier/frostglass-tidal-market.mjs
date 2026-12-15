import * as T from 'three';
import {groundAtWalk} from './world.mjs';
import {FROSTGLASS,frostglassSeat,frostglassLocal} from './frostglass-inlet-field.mjs';
const X=610,Z=-663,Y=10.36,UP=new T.Vector3(0,1,0);
const v=(x,y,z)=>new T.Vector3(x,y,z),c=x=>new T.Color(x);
const decks=[[-34.0,18.0,-8.2,7.2],[7.4,14.4,-26.5,-3.0],[-32.8,-24.6,-5.2,17.1]];
export const TIDAL_MARKET={x:X,z:Z,floor:Y,stalls:3,segments:decks};
const seat=(u,w)=>frostglassSeat(X+u,Z+w);
export function tidalMarketNear(x,z){const p=frostglassLocal(x,z);return Math.hypot(p.s-X,p.v-Z)<825;}
export function tidalMarketFloor(x,z,bed,last){
 const a=frostglassLocal(x,z),u=a.s-X,w=a.v-Z;
 if(last<Y-1.25||u< -36||u>20||w< -29||w>20)return bed;
 return decks.some(([a,b,c,d])=>u>a&&u<b&&w>c&&w<d)?Math.max(Y,bed):bed;
}
const stalls=[
 {x:-19,z:1,w:11.2,d:6.1,h:5.0,gable:2.2,angle:.03,roof:'#834638',plaster:'#af9c79'},
 {x:-4,z:2.4,w:9.5,d:7.4,h:5.7,gable:2.9,angle:-.035,roof:'#345b59',plaster:'#c2a980'},
 {x:9.8,z:2.7,w:6.6,d:6.5,h:3.9,gable:1.8,angle:.037,roof:'#9b5540',plaster:'#c2a28a'}
];
export function tidalMarketClear(x,z){
 const p=frostglassLocal(x,z),u=p.s-X,v=p.v-Z;
 if(u< -26||u>16||v< -2.2||v>8)return true;
 return stalls.every(s=>{
  const x=u-s.x,z=v-s.z,co=Math.cos(s.angle),si=Math.sin(s.angle);
  return Math.abs(co*x-si*z)>(s.w/2-.16)||Math.abs(si*x+co*z)>(s.d/2-.16);
 });
}
const hash=(a,b)=>{const n=Math.sin(a*47.14+b*19.843)*30819.361; return n-Math.floor(n);};
export function buildTidalMarket(){
 const g=new T.Group(),b=seat(0,0);g.position.set(b.x,Y,b.z);g.rotation.y=FROSTGLASS.yaw;
 const items=[[],[],[]],mat=[],geo=[],modes=[],q=new T.Object3D();
 const wood=c('#5b3b2f'),end=c('#2c2726'),silver=c('#9e8c70'),iron=c('#4d595b'),salt=c('#9e4e38'),matte=c('#ac8d55'),teal=c('#3e625a');
 const add=(i,p,s,co,r=new T.Quaternion())=>items[i].push({p,s,co,r});
 const box=(x,y,z,w,h,d,co)=>add(0,v(x,y,z),v(w,h,d),co);
 function spar(i,a,b,w,t,co){const d=b.clone().sub(a);add(i,a.clone().lerp(b,.5),v(w,d.length(),t),co,new T.Quaternion().setFromUnitVectors(UP,d.clone().normalize()));}
 // Continuous planks and rooted timber. Water passage stays well clear.
 decks.forEach(([a,b,c0,d],k)=>{
  for(let z=c0;z<d;z+=.44){const z1=Math.min(z+.423,d);box((a+b)/2,-.10,(z+z1)/2,b-a,.20,z1-z,wood.clone().lerp(silver,.50+.44*hash(z,k)));}
  for(let x=a+.71;x<b;x+=6.35)for(let z=c0+.42;z<d;z+=5.8){
   const at=seat(x,z),low=groundAtWalk(at.x,at.z)-Y-.69;
   if(low<-.22)spar(1,v(x-.13,low,z+.12),v(x,-.17,z),.41,.49,wood);
  }
 });
 for(const s of stalls){
  const co=Math.cos(s.angle),si=Math.sin(s.angle);
  const p=(x,y,z)=>v(s.x+co*x+si*z,y,s.z+co*z-si*x);
  const yrot=new T.Quaternion().setFromAxisAngle(UP,s.angle),t=c(s.roof),wall=c(s.plaster);
  const W=s.w/2,D=s.d/2;
  const local=(x,y,z,w,h,d,color)=>add(0,p(x,y,z),v(w,h,d),color,yrot);
  local(0,.22,0,2*W+.15,.46,2*D+.28,wood);
  local(0,s.h/2,D-.08,2*W,s.h,.22,wall);
  local(0,s.h/2,-D+.43,2*W,s.h,.15,end);
  local(0,s.h-.47,-D,s.w,.99,.23,wall);
  local(0,.63,-D,s.w,1.27,.23,wall);
  for(const side of [-1,1]){
   local(side*(W-.07),s.h/2,0,.22,s.h,2*D,wall);
   for(let z=-D+.35;z<=D;z+=1.46)local(side*(W+.066),s.h/2,z,.15,s.h,.12,wood);
   for(const y of [.73,s.h*.54,s.h-.46])local(side*(W+.088),y,0,.15,.13,2*D,wood);
   local(side*(W+.15),s.h*.61,.42,.19,1.04,1.81,end);
   for(let z=-.13;z<1.03;z+=.40)local(side*(W+.271),s.h*.61,z,.12,1.02,.055,wood);
  }
  for(let x=-W+.35;x<W;x+=1.94)local(x,2.08,-D-.03,.38,2.94,.26,wall);
  for(const sign of [-1,1]){
   for(let x=-W+.2;x<W+.15;x+=1.58)spar(0,p(x,.18,sign*(D+.08)),p(x,s.h+.46,sign*(D+.08)),.14,.19,wood);
   for(const y of [.59,2.59,s.h-.33])spar(0,p(-W-.17,y,sign*(D+.14)),p(W+.16,y,sign*(D+.14)),.154,.15,wood);
  }
  // The waterfront has a complete shop front, not a texture rectangle.
  const face=-D-.18;
  for(let x=-W+.92;x<W-.32;x+=1.94){
   local(x,2.40,face+.068,1.37,.35,.25,wood);
   local(x,1.46,face-.21,1.49,.18,.62,silver);
   local(x,1.98,face+.128,1.35,.071,.21,wood);
   for(let j=0;j<3;j++){
    const xx=x+(j-1)*.35,hh=.22+.19*hash(j+x,s.x),colors=[matte,teal,salt];
    add(1,p(xx,1.56+hh*.5,face-.25),v(.24+j*.022,hh,.25),colors[j]);
    add(2,p(xx,1.56+hh,face-.25),v(.16,.12,.16),colors[j].clone().multiplyScalar(.83));
   }
   local(x,2.19,face+.114,.66,.32,.10,teal);
   for(let j=0;j<4;j++)local(x-.59+j*.39,.84,face-.15,.34,1.17,.11,salt.clone().lerp(wood,.13*j));
  }
  const k=W+.65,l=D+.77,h=s.h-.07,N=20;
  function roof(x,z){const u=x/k,w=z/l;return p(x,h+s.gable*(1-Math.abs(w))-.32*Math.abs(u)**5*(1-Math.abs(w))+.39*(w*w)*Math.abs(u)**6,z);}
  const pos=[],rgb=[];
  function tri(u,v,w,col){for(const p of [u,v,w]){pos.push(...p.toArray());rgb.push(...col.toArray());}}
  for(let i=0;i<N;i++)for(let j=0;j<18;j++){
   const x=-k+2*k*i/N,z=-l+2*l*j/18,dx=2*k/N,dz=2*l/18, shade=t.clone().multiplyScalar(.84+.25*hash(i,j+s.x));
   tri(roof(x,z),roof(x+dx,z+dz),roof(x+dx,z),shade);tri(roof(x,z),roof(x,z+dz),roof(x+dx,z+dz),shade);
  }
  const rg=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3));rg.computeVertexNormals();
  const rm=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:T.DoubleSide});
  const sm=new T.Mesh(rg,rm);sm.castShadow=true;sm.receiveShadow=true;g.add(sm);geo.push(rg);mat.push(rm);
  for(const side of [-1,1])for(let i=0;i<N;i++){const x=-k+2*k*i/N;spar(0,roof(x,side*l),roof(x+2*k/N,side*l),.13,.16,t.clone().lerp(wood,.35));}
  for(let i=0;i<7;i++){
   const x=-W+.25+i*(2*W-.5)/6,A=p(x,s.h*.60,face-.19),B=p(x,s.h*.60-.43,face-1.58);
   spar(0,A,B,.069,.067,wood);
  }
  const canopyP=[],canopyC=[],Ncloth=24,Mcloth=9,burgundy=c('#843c32'),linen=c('#c8a66c');
  const cloth=(i,j)=>{
   const u=i/Ncloth,f=j/Mcloth,x=-W+.12+(2*W-.24)*u,sc=.11*Math.sin(f*Math.PI)*(1+.17*Math.sin(u*49.));
   return p(x,s.h*.60-.44*f-sc,face-.20-1.38*f);
  };
  const clothTri=(a,b,d,q)=>{for(const z of [a,b,d]){canopyP.push(...z.toArray());canopyC.push(...q.toArray());}};
  for(let i=0;i<Ncloth;i++)for(let j=0;j<Mcloth;j++){
   const color=burgundy.clone().lerp(linen,Math.floor(i/4)%2===0?.17:.92).multiplyScalar(.91+.15*hash(i,j));
   const a=cloth(i,j),b=cloth(i+1,j),c0=cloth(i+1,j+1),d=cloth(i,j+1);
   clothTri(a,b,c0,color);clothTri(a,c0,d,color.clone().multiplyScalar(.96));
   if(j===Mcloth-1){const u=d.clone().add(v(0,-.15,0)),f=c0.clone().add(v(0,-.15,0));clothTri(d,c0,f,color);clothTri(d,f,u,color);}
  }
  const cg=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(canopyP,3)).setAttribute('color',new T.Float32BufferAttribute(canopyC,3));cg.computeVertexNormals();
  const cm=new T.MeshStandardMaterial({vertexColors:true,roughness:.985,side:T.DoubleSide});
  const ck=new T.Mesh(cg,cm);ck.castShadow=true;ck.receiveShadow=true;g.add(ck);geo.push(cg);mat.push(cm);
  for(let i=0;i<4;i++){
   const x=-W+.42+i*(2*W-.62)/4,z=face-1.73-.22*hash(i,s.z);
   if(i%2){
    local(x,.22,z,.78,.43,.62,wood);local(x,.47,z,.67,.15,.58,silver);
    for(let j=0;j<2;j++)local(x+(j-.5)*.48,.30,z-.323,.058,.53,.069,matte);
   }else{
    add(1,p(x,.38,z),v(.51,.72,.49),wood.clone().lerp(matte,.30+.52*hash(i,s.x)));
    for(const y of [.23,.53])add(2,p(x,y,z),v(.56,.055,.56),iron);
   }
  }
  for(const x of [-W+.45,W-.46]){
   const z=face-.52,y=s.h*.66;
   spar(2,p(x,y+.20,z),p(x,y+.65,z),.081,.062,iron);local(x,y-.04,z,.29,.42,.29,c('#bc783c'));
  }
 }
 const G=[new T.BoxGeometry(),new T.CylinderGeometry(.46,.57,1,8),new T.CylinderGeometry(.48,.5,1,8)];
 const M=[new T.MeshStandardMaterial({roughness:.88,emissive:'#273138',emissiveIntensity:.18}),new T.MeshStandardMaterial({roughness:.9}),new T.MeshStandardMaterial({roughness:.71,metalness:.26})];
 M[0].onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 tidalSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>', 'tidalSurface=position;', '#ifdef USE_INSTANCING',
   ' tidalSurface=(instanceMatrix*vec4(position,1.)).xyz;', '#endif'
  ].join('\n'));
  shader.fragmentShader='varying vec3 tidalSurface;\n'+shader.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>', '{vec3 p=tidalSurface;',
   'float m=max(length(dFdx(p)),length(dFdy(p)));',
   'float old=sin(p.x*4.6+p.z*3.7+.52*sin(p.y*7.2))*cos(p.z*11.1+p.y*5.73);',
   'float wear=.91+.11*sin(p.x*1.49-p.y*1.87+p.z*.91)+.10*old*(1.-smoothstep(.03,.24,m));',
   'float pore=.5+.5*sin(p.x*29.+p.z*31.2)*sin(p.y*21.7-p.z*24.);',
   'diffuseColor.rgb*=wear*(.88+.19*mix(pore,.53,smoothstep(.018,.074,m)));}'
  ].join('\n'));
 };
 M[0].customProgramCacheKey=()=> 'tidal-aged-timber-and-painted-plaster';
 for(let i=0;i<G.length;i++){
  const a=new T.InstancedMesh(G[i],M[i],items[i].length);
  items[i].forEach(({p,s,co,r},j)=>{q.position.copy(p);q.scale.copy(s);q.quaternion.copy(r);q.updateMatrix();a.setMatrixAt(j,q.matrix);a.setColorAt(j,co);});
  a.castShadow=true;a.receiveShadow=true;a.computeBoundingSphere();g.add(a);modes.push(a);
 }
 return {root:g,receipt:{stalls:stalls.length,walkways:decks.length,drawCalls:g.children.length},dispose(){modes.forEach(a=>a.dispose());[...G,...M,...geo,...mat].forEach(a=>a.dispose());}};
}
