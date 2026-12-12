import {drawMoversWeighShed} from './movers-dispatch-approach.mjs';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Existing stone throat leads to the surveyed gravel yard, which bends east.
import {drafter,surf} from './rebuilt-block.mjs';
import {buildMoversYardEarthworks} from './movers-yard-earthworks.mjs';

const road=[[-95,-66],[-95,-76],[-92,-81],[-85,-84],[-75,-88]];
const wallRuns=[
 {name:'west dry-stone fold',pts:[[-101,-72],[-101.6,-77.8],[-104,-80.4],[-108,-81.1]],h:.62},
 {name:'east drainage wall',pts:[[-89.2,-70.8],[-88.8,-75.7],[-86.7,-78],[-82.4,-78.15]],h:.49},
 {name:'west loading court',pts:[[-110.6,-86.3],[-107.2,-86.8],[-103.2,-88.26]],h:.53}
];
const rand=s=>{const q=Math.sin(s*78.233+4.71)*43758.5453;return q-Math.floor(q);};
const mix=T.MathUtils.lerp, C=s=>new T.Color(s);
const name=m=>String(m?.name??'').split(' · ')[0];
const V=(...p)=>new T.Vector3(...p);

function surfaceFinish(base){
 const snapshots=[],variants=new Map();
 base.traverse(o=>{
  if(!o.isMesh||!/^meadow$|^MOVERS approach gravel$|^W0b (sand|trim)$/i.test(name(o.material)))return;
  const old=o.material;
  if(!variants.has(old)){
   const m=old.clone(),prev=old.onBeforeCompile.bind(old);
   m.name=old.name+' · Movers trade finish';
   m.customProgramCacheKey=()=> 'movers-trade-yard-69/'+old.customProgramCacheKey();
   m.onBeforeCompile=(s,r)=>{
    prev(s,r);
    s.vertexShader='varying vec3 mtWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nmtWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=`
     varying vec3 mtWorld;
     float mtHash(vec2 p){p=fract(p*vec2(.1031,.1257));p+=dot(p,p.yx+31.3);return fract((p.x+p.y)*p.x);}
     float mtNoise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
      return mix(mix(mtHash(i),mtHash(i+vec2(1.,0.)),u.x),mix(mtHash(i+vec2(0.,1.)),mtHash(i+1.),u.x),u.y);}
     float mtSeg(vec2 p,vec2 a,vec2 b){vec2 v=b-a,d=p-a;return length(d-v*clamp(dot(d,v)/dot(v,v),0.,1.));}
     `+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      {
       vec2 p=mtWorld.xz;
       float area=smoothstep(-116.,-106.,p.x)*(1.-smoothstep(-76.,-67.,p.x))*
        smoothstep(-101.,-93.,p.y)*(1.-smoothstep(-65.,-61.,p.y));
       float d=min(min(mtSeg(p,vec2(-95.,-66.),vec2(-95.,-76.)),mtSeg(p,vec2(-95.,-76.),vec2(-92.,-81.))),
        min(mtSeg(p,vec2(-92.,-81.),vec2(-85.,-84.)),mtSeg(p,vec2(-85.,-84.),vec2(-75.,-88.))));
       float broad=mtNoise(p*.35), chip=mtNoise(p*4.9);
       float edge=d+.63*(broad-.5)+.26*(chip-.5);
       float gravel=1.-smoothstep(3.12,4.23,edge);
       float yard=1.-smoothstep(4.8,9.1,edge);
       float rut=(exp(-7.2*pow(d-1.21-.16*sin(p.y*.49),2.))*.65+
        exp(-11.*pow(d-1.36+.08*sin(p.y*.79),2.))*.35)*
        smoothstep(-91.,-87.,p.y)*(1.-smoothstep(-74.,-68.,p.y));
       float g=max(length(dFdx(p)),length(dFdy(p)));
       float grit=mtNoise(p*49.)*(1.-smoothstep(.016,.068,g));
       vec3 turf=mix(vec3(.147,.169,.083),vec3(.273,.271,.149),broad*.68+chip*.32);
       vec3 dust=mix(vec3(.218,.184,.137),vec3(.412,.349,.255),broad*.50+chip*.50);
       vec3 stone=mix(vec3(.210,.188,.158),vec3(.445,.388,.298),chip*.52+broad*.48);
       vec3 trade=mix(mix(turf,dust,yard*.82),stone,gravel)*(.83+.23*grit+.13*mtNoise(p*15.)-.36*rut*gravel);
       diffuseColor.rgb=mix(diffuseColor.rgb,trade,area);
      }
     `);
   };
   variants.set(old,m);
  }
  snapshots.push(o.name);o.material=variants.get(old);
 });
 return {meshes:snapshots.length,variants:variants.size};
}

export function rebuildMoversTrade({scene,base,floorY,earthworks=false,refitDispatch=false}){
 const baked={masonry:[],grit:[],sedge:[]};
 const paints={stone:['#786c59','#92806a','#9a8b76','#6d685b','#a3967c','#857b67'].map(C),
  gravel:['#8d7a5f','#a79578','#827a6a','#6f6756','#a1937e'].map(C),
  reeds:['#74794c','#99915c','#70754c','#8a8b57','#827b4b'].map(C)};
 const root=new T.Group();root.name='Movers Gate trade road, dry-stone folds and drainage';
 const support=(x,z)=>{
  const y=floorY(x,z);return y!==null&&y>-.11&&y<.22?y:null;
 };
 const distance=(x,z)=>
  Math.min(...road.slice(1).map(([bx,bz],i)=>{
   const [ax,az]=road[i],vx=bx-ax,vz=bz-az,f=T.MathUtils.clamp(((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz),0,1);
   return Math.hypot(x-ax-vx*f,z-az-vz*f);
  }));
 const add=(bin,g,tone,fac=.15)=>{
  if(g.index){const a=g;g=g.toNonIndexed();a.dispose();}
  const p=g.getAttribute('position'),rgb=new Float32Array(p.count*3),normal=g.getAttribute('normal');
  for(let i=0;i<p.count;i++){
   const value=1-fac+fac*rand(p.getX(i)*7+p.getZ(i)*20)+fac*Math.max(0,normal?.getY(i)??0);
   rgb.set([tone.r*value,tone.g*value,tone.b*value],i*3);
  }
  g.setAttribute('color',new T.BufferAttribute(rgb,3));baked[bin].push(g);
 };
 // True beveled/sloped faces rather than scaled cubes. Deterministic rock beds use
 // alternating lengths and clipped corners; top courses never span a crossing.
 const rock=(x,y,z,w,h,d,angle,k)=>{
  const positions=[],idx=[],rim=[[-.38,-.50],[.33,-.5],[.50,-.25],[.49,.31],[.26,.49],[-.35,.48],[-.50,.22],[-.50,-.31]];
  for(const [row,[fy,shrink]] of [[0,.84],[.20,1],[.76,1],[1,.73]].entries()){
   for(const [i,[u,v]] of rim.entries()){
    positions.push((u+.10*(rand(k+13*i)-.5))*w*shrink,(fy+.115*(rand(k+9*i+77)-.5))*h,(v+.10*(rand(k+19*i)-.5))*d*shrink);
    if(row>0){const a=(row-1)*8+i,b=(row-1)*8+(i+1)%8;idx.push(a,a+8,b,b,a+8,b+8);}
   }
  }
  for(let i=1;i<7;i++){idx.push(0,i,i+1,24,24+i+1,24+i);}
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setIndex(idx);
  g.computeVertexNormals();return g.rotateY(angle).translate(x,y,z);
 };
 let stones=0,missing=0,minWall=99;
 for(const [r,{pts,h}] of wallRuns.entries()){
  if(earthworks&&r<2)continue;
  for(let s=1;s<pts.length;s++){
   const [ax,az]=pts[s-1],[bx,bz]=pts[s],length=Math.hypot(bx-ax,bz-az),theta=-Math.atan2(bz-az,bx-ax);
   for(let c=0;c<3;c++){
    const parts=Math.max(2,Math.round(length/(.47+.075*c))); const step=length/parts;
    for(let j=0;j<parts;j++){
     const k=8731*r+827*s+127*c+j*31,t=(j+.47+.25*(rand(k+1)-.5)+(c%2?.16:0))/parts;
     const x=mix(ax,bx,t),z=mix(az,bz,t),y=support(x,z);
     if(y===null){missing++;continue;}
     const sep=distance(x,z);if(sep<4.88)throw Error('Movers wall would intrude into access lane');
     minWall=Math.min(minWall,sep);
     const taper=.74+.26*Math.sin(Math.PI*(s-1+t)/(pts.length-1));
     const thick=mix(.51,.26,c/2);
     const hh=h/3*(.91+.26*rand(k+3))*taper;
     add('masonry',rock(x,y+h/3*c*taper-.038,z,step*(.90+.12*rand(k+4)),hh,thick,theta+.16*(rand(k+31)-.5),k),paints.stone[Math.floor(rand(k+23)*paints.stone.length)]);
     stones++;
    }
   }
  }
 }
 let planted=0,aggregate=0;
 for(let i=0;i<630;i++){
  const k=1931+i*67,x=-109+27*rand(k),z=-74-18*rand(k+13),sep=distance(x,z);
  if(sep<3.45||sep>10.9||z< -91.6)continue;
  const y=support(x,z);
  if(y===null||y>.115)continue;
  if(sep<4.9||rand(k+17)<.29){
   const size=.03+.17*Math.pow(rand(k+21),3);
   add('grit',rock(x,y-.027,z,size*1.52,size*.42,size,rand(k+29)*Math.PI,k),paints.gravel[Math.floor(rand(k+51)*5)],.08);
   aggregate++;
  }else if(rand(k+20)<(.42+.26*Math.cos(x+z*.42))){
   const p=[],indices=[];
   for(let j=0;j<5;j++){
    const u=k+j*103,r=rand(u+4)*6.283,dx=Math.cos(r),dz=Math.sin(r);
    const h=.10+.22*rand(u+15),w=.014+.022*rand(u+94),s=.04+.11*rand(u+87),o=p.length/3;
    p.push(x-w*dz,y-.021,z+w*dx,x+w*dz,y-.021,z-w*dx,x+s*.47*dx,y+h*.56,z+s*.47*dz,x+s*dx,y+h,z+s*dz);
    indices.push(o,o+1,o+2,o+1,o+3,o+2,o,o+2,o+3);
   }
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(indices);
   g.computeVertexNormals();add('sedge',g,paints.reeds[Math.floor(rand(k+50)*5)]);planted++;
  }
 }
 // A small, open weigh canopy behind the west loading wall. Its envelope
 // is entirely outside the cartway, existing course pads and observation path.
 const shed=[-111.1,-104.4,-85.7,-81.7],d=drafter();
 const wood=C('#525043'),ash=C('#81705a'),iron=C('#4f5146');
 const xmid=(shed[0]+shed[1])*.5,zmid=(shed[2]+shed[3])*.5;
 const clear=[];
 for(const x of [shed[0]+.30,shed[1]-.29])for(const z of [shed[2]+.36,shed[3]-.33]){
  const y=support(x,z),sep=distance(x,z);
  if(y===null||sep<7.5)throw Error('Weigh canopy lacks a safe support');
  if(!refitDispatch){
  const high=z>zmid?2.56:2.99,dir=x>xmid?-1:1;
  d.box('limestone',.42,.25,.40,x,y+.093,z,ash);
  d.bar('oak',[x,y+.16,z],[x+dir*.040,y+high,z],.205,.19,wood);
  d.bar('oak',[x,y+high-.69,z],[x+dir*.63,y+high-.035,z],.115,.123,wood);
  d.box('iron',.219,.12,.219,x,y+.28,z,iron);
  }
  clear.push({at:[x,y,z],roadOffset:sep});
 }
 const dispatch=refitDispatch?drawMoversWeighShed({d,shed,clear,support}):null;
 if(!refitDispatch){
 for(const [i,z] of [shed[2]+.36,shed[3]-.33].entries()){
  const y=i===0?2.96:2.54;
  d.bar('oak',[shed[0]+.21,y,z],[shed[1]-.22,y,z],.188,.20,wood);
 }
 const cloth=['#796447','#887052','#a58b64','#7c664b'].map(C);
 for(let i=0;i<10;i++){
  const p=[],ix=[];
  for(let v=0;v<=13;v++)for(let u=0;u<=5;u++){
   const zz=v/13,xx=(i+u/5)/10;
   const fold=Math.sin(Math.PI*u/5),dip=Math.sin(Math.PI*zz);
   const x=mix(shed[0]+.06,shed[1]-.06,xx),z=mix(shed[2]+.015,shed[3]-.015,zz);
   p.push(x,3.08-zz*.48-.148*dip-.037*fold+.023*zz*fold*Math.sin(i*1.11),z);
   if(v&&u){const j=v*6+u;ix.push(j,j-6,j-1,j-1,j-6,j-7);}
  }
  d.add('linen',surf(p,ix),cloth[i%4],null,.027);
 }
 for(let i=0;i<5;i++){
  const x=xmid-2.18+i*.316,z=zmid-.72,y=support(x,z);
  if(y===null)throw Error('Missing loading counter support');
  d.box('oak',.296,.094,.70,x,y+.95,z,wood.clone().lerp(ash,.18+(i%3)*.16));
  if(i===0||i===4){
   for(const o of [-.23,.23])d.bar('oak',[x,y,z+o],[x,y+.94,z+o],.14,.127,wood);
  }
 }
 }
 const canopy=d.attach(root);
 const canvas=root.children.find(o=>o.name.endsWith(' linen'));if(canvas)canvas.material.side=T.DoubleSide;
 const checks=[];
 for(let j=0;j<=52;j++){
  const q=j/13,k=Math.min(3,Math.floor(q)),s=q-k;
  const [a,b]=[road[k],road[k+1]],x=mix(a[0],b[0],s),z=mix(a[1],b[1],s);
  for(const off of [-2.8,-1.4,0,1.4,2.8]){
   const y=support(x+off,z);if(y===null)throw Error('Original Movers approach missing at '+[x+off,z]);
   checks.push(y);
  }
 }
 const draws=[];
 for(const [bin,items] of Object.entries(baked)){
  if(!items.length)continue;
  const g=mergeGeometries(items);if(!g)throw Error('Could not batch '+bin);items.forEach(x=>x.dispose());
  const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:bin==='sedge'?T.DoubleSide:T.FrontSide}));
  mesh.name='Movers '+bin;mesh.castShadow=bin==='masonry';mesh.receiveShadow=true;root.add(mesh);
  draws.push({bin,triangles:g.attributes.position.count/3});
 }
 const fitted=earthworks?buildMoversYardEarthworks({root,floorY,roadDistance:distance,eastPts:wallRuns[1].pts,westPts:wallRuns[0].pts}):null;
 scene.add(root);
 return {visualOnly:true,existingFixturesMoved:0,road,routeSamples:checks.length,routeFloor:[Math.min(...checks),Math.max(...checks)],walls:wallRuns.map(r=>r.name),weighCanopy:{envelope:shed,supports:clear,triangles:canopy,...(dispatch?{dispatch}:{})},stoneCount:stones,unsupportedWallStones:missing,minStoneCentreOffset:minWall,aggregate,planted,draws,...(fitted?{earthworks:fitted}:{}),finish:surfaceFinish(base)};
}
