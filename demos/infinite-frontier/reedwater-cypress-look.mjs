import {makeCypressLeafAtlas} from './reedwater-cypress-leaf-atlas.mjs';
import * as T from 'three';
import {WATER,hash} from './world.mjs';
import {cypressField} from './reedwater-cypress-field.mjs';
const C=v=>new T.Color(v),V=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2;
const bark=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
const leafAtlas=makeCypressLeafAtlas();
const legacyLeaves=typeof location!=='undefined'&&new URLSearchParams(location.search).get('leafStyle')==='legacy';
const leaves=new T.MeshStandardMaterial({vertexColors:true,map:legacyLeaves?null:leafAtlas.map,alphaTest:legacyLeaves?0:.31,roughness:.88,side:T.DoubleSide});
const moss=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide});
const barkTone=['#3d3831','#675742','#483e31','#765f43','#3c4a39'].map(C);
const leafTone=['#394540','#3e5f4d','#617751','#78885a','#2e4b44','#597050'].map(C);
const mossTone=['#63774e','#4c654b','#778454','#384f40'].map(C);
function palette(colors,a,b){return colors[Math.floor(hash(a,b,822133)*colors.length)].clone().multiplyScalar(.82+.36*hash(b,a,822147));}
bark.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 cypBark;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n cypBark=position;');
 s.fragmentShader=`
 varying vec3 cypBark;
 float cypHash(vec2 q){vec3 v=fract(q.xyx*vec3(.1037,.1232,.1277));v+=dot(v,v.zxy+19.31);return fract((v.x+v.y)*v.z);}
 float cypNoise(vec2 q){vec2 i=floor(q),u=fract(q);u=u*u*(3.-2.*u);return mix(mix(cypHash(i),cypHash(i+vec2(1.,0.)),u.x),mix(cypHash(i+vec2(0.,1.)),cypHash(i+1.),u.x),u.y);}
 `+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 {
  float ring=atan(cypBark.z,cypBark.x)*12.3,croot=exp(-cypBark.y*.82);
  vec2 uv=vec2(ring+cypNoise(vec2(ring*.46,cypBark.y*2.3))*.7,cypBark.y*.76);
  float crack=smoothstep(.60,.92,sin(uv.x*5.14+cypNoise(uv*.69)*3.18));
  float parch=cypNoise(uv*vec2(2.55,7.6));
  float screenFade=1.-smoothstep(.036,.19,fwidth(uv.x*.095));
  diffuseColor.rgb*=.88+(parch-.5)*screenFade*.39-.28*crack;
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.83,.76),clamp(croot,.0,1.)*.64);
 }
 `);
};
bark.customProgramCacheKey=()=>'reedwater-cypress-brushed-bark';
function meshBuffer(){
 const pre=[],col=[],ix=[],uv=[];
 const at=(p,c,x=0,y=0)=>{const i=pre.length/3;pre.push(...p.toArray());col.push(...c.toArray());uv.push(x,y);return i;};
 const q=(a,b,c,d)=>ix.push(a,b,c,a,c,d);
 const tr=(a,b,c)=>ix.push(a,b,c);
 const bake=()=>{const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pre,3)).setAttribute('color',new T.Float32BufferAttribute(col,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();return g;};
 return {at,q,tr,bake};
}
function woodySpline(buf,knots,radii,seed,sides=7){
 let last=[];
 for(let j=0;j<knots.length;j++){
  const cy=knots[j],up=knots[Math.min(j+1,knots.length-1)].clone().sub(knots[Math.max(0,j-1)]).normalize();
  const forward=V(.13,.12,1).cross(up).normalize(),other=up.clone().cross(forward),row=[];
  for(let i=0;i<sides;i++){
   const a=i/sides*tau,rr=radii[j]*(.85+.24*hash(seed+i*13,j,822161));
   const x=cy.clone().addScaledVector(forward,Math.cos(a)*rr).addScaledVector(other,Math.sin(a)*rr);
   row.push(buf.at(x,palette(barkTone,i+seed,j)));
   if(i&&j)buf.q(last[i-1],last[i],row[i],row[i-1]);
  }
  if(j)buf.q(last[sides-1],last[0],row[0],row[sides-1]);
  last=row;
 }
}
function crownLeaf(buf,root,yaw,length,width,rise,seed){
 const along=V(Math.cos(yaw),.0,Math.sin(yaw)),side=V(-along.z,.07,along.x).normalize();
 const c0=palette(leafTone,seed,31);
 let last=null;
 for(let j=0;j<=3;j++){
  const m=j/3,q=root.clone().addScaledVector(along,length*m),k=Math.sin(Math.PI*m*.97)*width;
  q.y+=rise*Math.sin(m*Math.PI)-length*.13*m*m;
  const c=palette(leafTone,j+seed,12);
  const row=[
   buf.at(q.clone().addScaledVector(side,-k).add(V(0,-.23*k,0)),c.clone().lerp(c0,.55),m,0),
   buf.at(q.clone().add(V(0,.19+.41*k,0)),c0.clone().lerp(c,.51),m,.5),
   buf.at(q.clone().addScaledVector(side,k).add(V(0,-.18*k,0)),c.clone().multiplyScalar(.88),m,1)
  ];
  if(last)for(let i=0;i<2;i++)buf.q(last[i],last[i+1],row[i+1],row[i]);last=row;
 }
}
function hangingMoss(buf,base,bend,h,seed){
 let prev=null;
 for(let i=0;i<=5;i++){
  const v=i/5,p=base.clone().add(V(Math.sin(v*5.1+seed)*.28*v,-v*h,v*v*bend));
  const r=.19*(1.-v*.86),a=buf.at(p.clone().add(V(r,0,0)),palette(mossTone,seed,i));
  const b=buf.at(p.clone().add(V(-r,0,0)),palette(mossTone,seed+3,i));if(prev)buf.q(prev[0],prev[1],b,a);prev=[a,b];
 }
}
function makeTree(kind){
 const wood=meshBuffer(),needle=meshBuffer(),drift=meshBuffer(),L=21.,seed=42+kind*41;
 const centre=h=>V((.31+kind*.87)*h*h,L*h,(.52-kind*.3)*h*h);
 const levels=[-.04,.014,.064,.153,.264,.417,.58,.739,.866,.945,1.004];
 woodySpline(wood,levels.map(centre),[1.27,1.39,1.22,.91,.62,.45,.33,.25,.16,.082,.021],seed,13);
 for(let i=0;i<11;i++){
  const a=i*tau/11+hash(i,seed,822181)*.21,d=2.1+2.7*hash(seed,i,822197);
  const p=v=>V(Math.cos(a)*v*d,1.6*(1.-v)**1.7-.51*v,Math.sin(a)*v*d);
  woodySpline(wood,[0,.19,.43,.72,1].map(p),[.49,.36,.24,.13,.021],seed+i,6);
 }
 for(let i=0;i<14;i++){
  const n=.46+.495*i/14,h=centre(n),a=i*2.39996+(hash(i,seed,822209)-.5)*.73,direction=V(Math.cos(a),.0,Math.sin(a));
  const l=(3.8+4.8*Math.sin(n*Math.PI))*(.8+.3*hash(i,seed,822223))*(kind?.91:1.14);
  const p=v=>h.clone().addScaledVector(direction,l*v).add(V(0,1.62*v*v-.79*v,0));
  woodySpline(wood,[0,.38,.72,1].map(p),[.225,.139,.063,.011],seed+13*i,5);
  for(let j=0;j<5;j++){
   const v=.31+.69*j/5,r=hash(i,j,822229),o=p(v),d=.56+.8*r,orient=a+(j%2===0?1:-1)*d;
   crownLeaf(needle,o,orient,(2.3+2.1*r)*(1.-v*.5),.67+r*.59,.8+r*.51,seed+51*i+j);
   if(j%3===0)crownLeaf(needle,o.clone().add(V(.18,.28,-.10)),orient+.36,1.96+1.2*r,.39+r*.43,.71+r*.14,seed+i*62+j+577);
   if(j%3===0&&n<.86&&r>.21)hangingMoss(drift,o,1.4*r-.6,.6+r*2.47,i*93+j);
  }
 }
 return [wood.bake(),needle.bake(),drift.bake()];
}
export function buildCypressBasin(){
 const root=new T.Group(),rows=cypressField(),prototypes=[makeTree(0),makeTree(1)],A=new T.Matrix4(),Q=new T.Quaternion(),up=V(0,1,0);
 root.name='Reedwater Cypress Backwater';
 for(const [k,p] of prototypes.entries()){
  const ordered=rows.filter(s=>s.kind===k);
  for(const [j,m] of [bark,leaves,moss].entries()){
   const g=new T.InstancedMesh(p[j],m,ordered.length);g.receiveShadow=true;g.castShadow=j===0;root.add(g);
   ordered.forEach((s,i)=>{
    Q.setFromAxisAngle(up,s.turn);A.compose(V(s.x,s.y,s.z),Q,V(s.s,s.h/21,s.s));g.setMatrixAt(i,A);
   });g.computeBoundingSphere();
  }
 }
 return {root,receipt:{rootedCypress:rows.length,floodedRoots:rows.filter(p=>p.y<WATER).length,nativeSites:rows.length,instancedDraws:root.children.length,leafMaskCoverage:leafAtlas.coverage},clear(x,z){return rows.every(q=>(x-q.x)**2+(z-q.z)**2>(q.s*.53)**2);}};
}
