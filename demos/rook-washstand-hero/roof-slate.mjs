import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const palette={slate:0x555c5b,cap:0x565d58,oak:0x423129,mortar:0x878177,glass:0x354448,lead:0x4c4a44};
const V=(...a)=>new T.Vector3(...a);
const rand=n=>{const x=Math.sin(n*171.227+19.231)*41371.283;return x-Math.floor(x)};
const drift=(n,a)=> (rand(n)-.5)*2*a;
const grain=`
varying vec3 roofPos;
float cutHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zxy+27.3);return fract((p.x+p.y)*p.z);}
float cutNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec4 a=vec4(cutHash(i),cutHash(i+vec3(1,0,0)),cutHash(i+vec3(0,1,0)),cutHash(i+vec3(1,1,0)));
 vec4 b=vec4(cutHash(i+vec3(0,0,1)),cutHash(i+vec3(1,0,1)),cutHash(i+vec3(0,1,1)),cutHash(i+vec3(1,1,1)));
 vec4 v=mix(a,b,f.z);return mix(mix(v.x,v.y,f.x),mix(v.z,v.w,f.x),f.y);
}
vec3 roofRelief(vec3 p,vec3 n,float h){
 vec3 x=dFdx(p),y=dFdy(p),a=cross(y,n),b=cross(n,x);
 float det=dot(x,a);return normalize(abs(det)*n-sign(det)*(dFdx(h)*a+dFdy(h)*b));
}
`;
function material(id){
 const roughness=id==='lead'?.73:id==='glass'?.41:.91;
 const m=new T.MeshStandardMaterial({color:'#fff',vertexColors:true,roughness,
  metalness:id==='lead'?.58:id==='glass'?.12:.04,name:'Rook roof: '+id});
 if(id==='glass')return m;
 m.customProgramCacheKey=()=>`rook-split-slate-${id}:1`;
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 roofPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n roofPos=position;');
  s.fragmentShader=grain+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=roofPos;
   vec3 freq=${id==='oak'?'vec3(65.,122.,8.)':'vec3(52.,110.,33.)'};
   float bed=cutNoise(p*freq),small=cutNoise(p*153.),mineral=cutNoise(p*vec3(7.,34.,15.));
   float lichen=smoothstep(.68,.81,cutNoise(p*8.2)+.09*bed)*smoothstep(.25,.74,mineral);
   diffuseColor.rgb*=mix(vec3(.76,.83,.88),vec3(1.13,1.10,.90),bed)*(.79+.22*small+.17*mineral);
   ${id==='slate'?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.130,.138,.088),.34*lichen);':''}
   float h=((bed-.5)*.0018+(small-.5)*.00072)* (1.-smoothstep(.002,.020,max(length(dFdx(p)),length(dFdy(p)))));
  `).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=roofRelief(-vViewPosition,normal,h);');
 };
 return m;
}
function batches(){
 const bins=new Map(),tints={};
 for(const [k,c] of Object.entries(palette))tints[k]=new T.Color(c);
 return {
  add(g,key,i){
   if(g.index){const d=g.toNonIndexed();g.dispose();g=d;}
   const p=g.attributes.position,cs=[];
   const color=tints[key];
   const v=.88+.26*rand(i*17+2),bias=drift(i*79+1,.08);
   for(let j=0;j<p.count;j++){
    const h=v+.033*Math.sin(16*p.getY(j)+3*p.getZ(j));
    cs.push(color.r*h*(1.+bias),color.g*h,color.b*h*(1.-bias));
   }
   g.setAttribute('color',new T.Float32BufferAttribute(cs,3));
   if(!g.hasAttribute('uv'))g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.count*2),2));
   if(!bins.has(key))bins.set(key,[]);
   bins.get(key).push(g);
  },
  box(k,i,x,y,z,w,h,d){this.add(new T.BoxGeometry(w,h,d).translate(x,y,z),k,i);},
  beam(k,i,a,b,w,d=w){
   a=V(...a);b=V(...b);const dir=b.clone().sub(a),pos=a.clone().lerp(b,.5);
   const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.clone().normalize());
   this.add(new T.BoxGeometry(w,dir.length(),d).applyQuaternion(q).translate(...pos),k,i);
  },
  face(k,i,verts){
   const p=verts.flat();const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();
   this.add(g,k,i);
  },
  mesh(root){
   for(const [key,gs] of bins){
    const merged=mergeGeometries(gs);if(!merged)throw Error('Roof geometry format mismatch: '+key);
    // The solid roof and oak transmit the silhouette to the shadow map.
    // Do not submit every thin slate again to that pass.
    const o=new T.Mesh(merged,material(key));o.castShadow=key!=='glass'&&key!=='slate';o.receiveShadow=true;root.add(o);
    gs.forEach(g=>g.dispose());
   }
  }
 };
}
function shingle(q,i,x,y,z,w,len,tiltSide){
 const s=new T.Shape(),d=.034+rand(i*41)*.013;
 const c=(rand(i*31+7)-.5)*.11,tip=.021+rand(i*11)*.039;
 [[0,tip+drift(i*7,.008)],[w*.25,.004],[w*.69,.009],[w-tip,0],[w,.039],[w+c*.14,len],[0,len]]
 .forEach(([a,b],j)=>s[j?'lineTo':'moveTo'](a-w*.5,b-len*.5));s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:d,steps:1,bevelEnabled:false});
 // A slate's plan is laid from the eave uphill; each row headlaps the previous one.
 g.rotateX(-Math.PI/2+tiltSide*.39).translate(x,y,z);
 q.add(g,'slate',i);
}
export function rookSlateRoof(){
 const root=new T.Group();root.name='Rook hand-cut slate eaves';
 const q=batches(),edge=.78,base=5.325,ridge=-3.08,run=edge-ridge,slope=Math.tan(.39);
 const top=base+slope*run,opposite=ridge-run;
 // Main roof envelope extends beyond the old fascia and covers the near bay.
 function y(z){return base+slope*(z>ridge?edge-z:z-opposite);}
 for(const side of [-1,1]){
  const z0=side===1?edge:opposite;
  const p=[-7.76,y(z0),z0],p1=[7.76,y(z0),z0],r=[-7.76,top,ridge],r1=[7.76,top,ridge];
  if(side===1)q.face('oak',77,[p,p1,r,r,p1,r1]);else q.face('oak',78,[p,r,p1,r,r1,p1]);
 }
 let slates=0;
 for(const side of [1,-1])for(let row=0;row<11;row++){
  const z0=side===1?edge:opposite;
  for(let i=-1;i<40;i++){
   const k=(side>0?1000:3000)+row*67+i;
   const maxX=7.755;
   const a=-maxX+i*.393+(row%2)*.197+drift(k*13,.026);
   const b=-maxX+(i+1)*.393+(row%2)*.197+drift((k+1)*13,.026);
   const left=Math.max(-maxX,a),right=Math.min(maxX,b);
   if(right-left<.05)continue;
   const zz=z0-side*(.19+.328*row+drift(k*23,.019));
   shingle(q,k,(left+right)*.5,y(zz)+.020+rand(k)*.014,zz,right-left-.009,.415+rand(k*43)*.041,side);
   slates++;
  }
 }
 for(let i=0;i<29;i++){
  const x=-7.47+i*.535;
  q.beam('cap',52+i,[x-.267,top+.079,ridge],[x+.261,top+.073,ridge],.218,.149);
 }
 for(const x of [-7.76,7.76]){
  q.face('mortar',87,[[x,base,edge],[x,top,ridge],[x,base,opposite],[x,base,opposite],[x,top,ridge],[x,base,edge]]);
  q.beam('oak',88,[x,base-.04,edge+.024],[x,top+.006,ridge],.142,.128);
  q.beam('oak',88,[x,base-.04,opposite-.024],[x,top+.006,ridge],.142,.128);
 }
 // The deeper eave is held by real tapered-looking timber brackets. The
 // old sign, lamps, fascia and all ground-level anchors are not moved.
 q.box('oak',15,0,base-.078,edge-.056,15.59,.125,.156);
 for(let i=0;i<22;i++){
  const x=-7.43+i*.708;
  q.beam('oak',76+i,[x,base-.426,.103],[x,base-.12,edge-.032],.094,.105);
  q.beam('oak',31+i,[x,base-.106,-.097],[x,base-.077,edge-.044],.105,.115);
 }
 // Paired dormers break the 15 m slab, with asymmetry authored around the sign.
 for(const [i,x,s] of [[0,-4.47,1],[1,3.61,.87]]){
  const bottom=5.24+(1-s)*.25,half=.545*s,z=.69,topY=bottom+1.34*s;
  const e=topY-.297*s;
  q.box('mortar',22+i,x,bottom+.409*s,z-.091,1.09*s,.82*s,.154);
  q.face('mortar',28+i,[[x-half,bottom+.79*s,z],[x+half,bottom+.79*s,z],[x+half,e,z],[x-half,bottom+.79*s,z],[x+half,e,z],[x,topY,z],[x-half,bottom+.79*s,z],[x,topY,z],[x-half,e,z]]);
  q.box('glass',26+i,x,bottom+.53*s,z+.014,.64*s,.59*s,.063);
  q.box('oak',29+i,x,bottom+.23*s,z+.049,.75*s,.067,.138);
  q.box('oak',33+i,x,bottom+.53*s,z+.05,.067,.59*s,.061);
  for(const dx of [-.349,.349]){
   q.box('oak',36+i+dx,x+dx*s,bottom+.53*s,z+.055,.067,.64*s,.10);
   q.beam('oak',38+i+dx,[x+half*Math.sign(dx),e,z+.028],[x,topY,z+.031],.097,.085);
  }
  for(const d of [-1,1]){
   const p=[x+d*(half+.093),e+.026,z+.128],r=[x,topY+.046,z+.125];
   const p1=[p[0],p[1]+.31,z-1.86],r1=[x,topY-.031,z-1.96];
   q.face('cap',45+i,[p,r,p1,r,r1,p1,p,p1,r,r,p1,r1]);
   const s0=[p[0]-.04*d,bottom+.043,z-.024],s1=[s0[0],e+.009,z-.025],s2=[s0[0],e+.301,z-1.56],s3=[s0[0],y(z-1.56)+.015,z-1.56];
   q.face('mortar',60+i,[s0,s1,s2,s0,s2,s3,s0,s2,s1,s0,s3,s2]);
   q.beam('oak',90+i,[s0[0],bottom+.01,z-.016],[s0[0],e+.013,z-.016],.095,.07);
   q.beam('lead',51+i,[x+d*(half+.09),e+.010,z+.144],[x,topY+.038,z+.151],.053,.091);
  }
 }
 // Offset brick chimney with a stone cap and flue mouth knows the forge is here.
 const fx=1.84,fz=-2.48;
 for(let row=0;row<7;row++)for(const side of [-1,1]){
  const w=row%2?.251:.259;
  q.box(row%3?'mortar':'cap',80+row*7+side,fx+side*(w*.5+.008),6.56+row*.108,fz,w,.096,.441);
 }
 q.box('cap',143,fx,7.291,fz,.6,.079,.522);
 q.box('lead',147,fx,7.371,fz,.382,.087,.321);
 q.mesh(root);
 const box=new T.Box3().setFromObject(root,true);
 root.userData.slateRoof={slates,dormers:2,chimneys:1,bounds:[box.min.toArray(),box.max.toArray()],peakY:box.max.y};
 return root;
}
