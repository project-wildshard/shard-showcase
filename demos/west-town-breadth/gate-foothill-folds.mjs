import * as T from 'three';

const V=(...p)=>new T.Vector3(...p),C=s=>new T.Color(s);
const {lerp:L,smoothstep:S}=T.MathUtils;
const R=k=>{const q=Math.sin(k*71.137+16.7)*43995.11;return q-Math.floor(q);};
const rayNames=/West_Gate_exterior_approach|two_West_Gate_branches|precise_footprint_and_Park_Gate_route|observation_path/i;
const routeMin={west:6.49,park:6.52};
const folds=[
 {id:'west slate rise',dir:'west',side:-1,a:[136.2,159.7],lip:[6.78,8.13],w:5.7,h:1.61,salt:419,rock:.70},
 {id:'west bracken shoulder',dir:'west',side:1,a:[137.1,151.4],lip:[6.88,7.82],w:5.35,h:1.06,salt:137,rock:.53},
 {id:'park west raised meadow',dir:'park',side:-1,a:[63.9,83.1],lip:[7.05,7.63],w:5.18,h:1.21,salt:271,rock:.26},
 {id:'park east orchard foot',dir:'park',side:1,a:[67.7,85.45],lip:[7.03,8.35],w:5.93,h:1.50,salt:362,rock:.37},
 // Far breaks in the frame are positioned for the narrow portrait crop,
 // not just the immediate verges already visible from the desktop eye.
 {id:'west far quarry fold',dir:'west',side:-1,a:[166.5,184.7],lip:[7.16,7.97],w:3.63,h:1.28,salt:628,rock:.59,far:true},
 {id:'park far meadow notch',dir:'park',side:1,a:[90.0,110.2],lip:[7.19,8.24],w:4.07,h:1.36,salt:915,rock:.31,far:true},
];
const world=(dir,a,b)=>dir==='west'?[-a,b]:[-95+b,a];
const off=(dir,x,z)=>dir==='west'?z:x+95;
function makeBatch(){return {P:[],Q:[],I:[]};}
function point(batch,p,color){
 const n=batch.P.length/3;batch.P.push(...p);batch.Q.push(...color.toArray());return n;
}
function mesh(batch,material,name){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(batch.P,3))
  .setAttribute('color',new T.Float32BufferAttribute(batch.Q,3)).setIndex(batch.I);
 g.computeVertexNormals();g.computeBoundingBox();
 const m=new T.Mesh(g,material);m.name=name;m.receiveShadow=true;
 return m;
}
function tapered(wood,line,width,salt){
 const path=new T.CatmullRomCurve3(line),rows=line.length+2,n=6,first=wood.P.length/3;
 const frames=path.computeFrenetFrames(rows,false);
 for(let j=0;j<=rows;j++)for(let k=0;k<n;k++){
  const p=path.getPoint(j/rows),a=k*2*Math.PI/n;
  const r=width*(.075+.925*(1-j/rows)**.82)*(.84+.24*R(salt+k*91));
  p.addScaledVector(frames.normals[j],r*Math.cos(a)).addScaledVector(frames.binormals[j],r*Math.sin(a));
  point(wood,p.toArray(),C('#716144').lerp(C('#464c3e'),.20+.49*R(salt+k*71)));
  if(j){
   const a=first+j*n+k,b=first+j*n+(k+1)%n;
   wood.I.push(a,b-n,a-n,a,b,b-n);
  }
 }
}

export function buildGateFoothillFolds({base,scene,floorY}){
 const all=new T.Group();all.name='West and Park foothill folds with native shrub cover';
 const road=[],ray=new T.Raycaster(),d=V(0,-1,0),v=V(0,0,0);
 base.traverse(o=>{if(o.isMesh&&rayNames.test(o.name))road.push([o,new T.Box3().setFromObject(o,true)]);});
 if(road.length<6)throw Error('Native gate track guards missing');
 const clear=(dir,x,z,pad)=>{
  if(Math.abs(off(dir,x,z))<routeMin[dir]+pad)return false;
  for(const [dx,dz] of [[0,0],[-pad,0],[pad,0],[0,-pad],[0,pad]]){
   const a=x+dx,b=z+dz,key=road.filter(([,box])=>box.min.x<=a&&a<=box.max.x&&box.min.z<=b&&b<=box.max.z).map(([o])=>o);
   if(!key.length)continue;
   ray.set(v.set(a,.63,b),d);ray.far=.69;
   if(ray.intersectObjects(key,false).length)return false;
  }
  return true;
 };
 const vegetation=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
 const bark=new T.MeshStandardMaterial({vertexColors:true,roughness:.97});
 const turf=new T.MeshStandardMaterial({vertexColors:true,roughness:.94});
 turf.customProgramCacheKey=()=> 'gate-foothill-folds-slate-v1';
 turf.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 ffGround;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n ffGround=position;');
  s.fragmentShader='varying vec3 ffGround;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   vec3 fp=ffGround;
   float pix=max(length(dFdx(fp)),length(dFdy(fp)));
   float drift=sin(fp.x*1.39+fp.z*.76)+.67*cos(fp.z*1.10-fp.x*.48);
   float beds=sin(fp.y*9.6+fp.x*.41+fp.z*.50+1.3*drift);
   float grit=cos(fp.x*78.+sin(fp.z*13.))*sin(fp.z*83.);
   diffuseColor.rgb*=.94+.100*drift+.093*beds*smoothstep(.22,1.25,fp.y)+.081*grit*(1.-smoothstep(.016,.13,pix));
  `);
 };
 const result=[];
 for(const q of folds){
  const {id,dir,side,salt}=q;
  const group=new T.Group();group.name=id;
  const section=(t,u)=>{
   const a=L(...q.a,t),lip=L(...q.lip,t)+.18*Math.sin(t*10.45+salt)+.11*Math.cos(t*31.2);
   const b=side*(lip+u*q.w*(.92+.12*Math.sin(t*9.4+salt)));
   const [x,z]=world(dir,a,b);
   const swell=S(t,0,.22)*(1-S(t,.63,1))*S(u,0,.33)*(1-S(u,.40,1));
   const rise=Math.max(0,swell*q.h*(.74+.18*Math.sin(t*11.4+q.salt)+.17*Math.sin(t*27+u*7))+
    .15*Math.sin(t*30.2-u*16.)*swell);
   const y=floorY(x,z),ok=y!==null&&y>=-.09&&y<=.16&&clear(dir,x,z,.13);
   return {x,z,y,rise,ok,t,u,off:Math.abs(b)};
  };
  const bank=makeBatch(),wood=makeBatch(),leaves=makeBatch();
  const n=48,m=20,patch=[],border=new Set();
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)patch.push(section(i/n,j/m));
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const a=i*(m+1)+j,b=a+m+1;
   const f=[a,a+1,b,b+1];
   if(!f.every(k=>patch[k].ok)){f.forEach(k=>border.add(k));continue;}
   const [p,r,s]=f.map(k=>patch[k]);
   const nav=(r.z-p.z)*(s.x-p.x)-(r.x-p.x)*(s.z-p.z);
   bank.I.push(...(nav>0?[a,a+1,b,a+1,b+1,b]:[a,b,a+1,a+1,b,b+1]));
  }
  const visible=new Set(bank.I);
  const support=[];
  let minOffset=Infinity,maxRise=0;
  for(const [j,p] of patch.entries()){
   const height=.003+(border.has(j)?0:p.rise),mist=.54+.23*Math.sin(p.t*38+p.u*19+q.salt)+.21*Math.cos(p.t*67-p.u*17);
   const shale=S(p.rise,.19,1.03)*q.rock*(.48+.52*mist);
   const tone=C(dir==='west'?'#687451':'#698052').lerp(C('#998059'),.09+.17*mist).lerp(C('#a49a84'),shale);
   tone.multiplyScalar(.86+.26*mist);
   point(bank,[p.x,(p.y??0)+height,p.z],tone);
   if(visible.has(j)){
    minOffset=Math.min(minOffset,p.off);maxRise=Math.max(maxRise,height);
    if(j%61===0)support.push([p.x,p.y,p.z]);
   }
  }
  if(bank.I.length<1700||minOffset<routeMin[dir]||maxRise<q.h*.57)throw Error('Invalid gate bank: '+[id,bank.I.length,minOffset,maxRise]);
  const bankMesh=mesh(bank,turf,id+' bedrock and turf');
  const stemRoots=[];
  // Natural groupings, not an avenue: two irregular groups of roadside
  // coppice, then shorter tufts on the skirts for a broken horizon.
  const thickets=q.far?[[.43,.36,3.98],[.56,.45,3.05],[.68,.54,2.35]]:dir==='west'?[ [.44,.48,2.65],[.57,.55,1.89],[.69,.30,1.18],[.29,.55,1.31] ]:
    [[.48,.52,2.91],[.62,.57,2.0],[.72,.28,1.39],[.30,.52,1.29]];
  for(const [i,[t,u,h]] of thickets.entries()){
   const p=section(t,u);
   if(!p.ok||!clear(dir,p.x,p.z,.35))continue;
   ray.set(v.set(p.x,p.y+q.h+1.2,p.z),d);ray.far=q.h+1.4;
   const ground=ray.intersectObject(bankMesh,false)[0]?.point.y;
   if(ground===undefined||ground<p.y+.12)continue;
   const root=V(p.x,ground-.023,p.z),k=salt+i*273;
   let tipCount=0;
   for(let b=0;b<5;b++){
    const angle=.8+R(k)*2.0+b*2.40,B=k+b*381,r=.35+.44*R(B),rise=h*(.60+.37*R(B+9));
    const top=root.clone().add(V(r*Math.cos(angle),rise,r*Math.sin(angle)));
    if(Math.abs(off(dir,top.x,top.z))<routeMin[dir]+.30)continue;
    const bend=root.clone().lerp(top,.52).add(V(-.063,.11,.074));
    tapered(wood,[root,bend,top],.073+.039*R(B+11),B);
    for(let p=0;p<5;p++){
     const u0=top.clone().lerp(bend,p*.127),ang=angle+(p%2?-1:1)*(.48+R(B+p*139)*.99),rad=.15+.44*R(B+p*41);
     const tip=u0.clone().add(V(rad*Math.cos(ang),.19+.34*R(B+p*31),rad*Math.sin(ang)));
     if(Math.abs(off(dir,tip.x,tip.z))<routeMin[dir]+.23)continue;
     tapered(wood,[u0,u0.clone().lerp(tip,.62).add(V(0,.069,0)),tip],.025,B+p);
     for(let j=0;j<(q.far?15:23);j++){
      const seed=B+p*251+j*531,q=2*Math.PI*R(seed),len=.098+.14*R(seed+19),width=len*(.24+.19*R(seed+41));
      const vert=(R(seed+53)-.5)*.64,offset=(.22+.23*R(B))*.91*Math.sqrt(R(seed+61));
      const centre=tip.clone().add(V(Math.cos(q)*offset,vert,Math.sin(q)*offset));
      const a=V(Math.cos(q)*len,-(.19+.22*R(seed+67))*len,Math.sin(q)*len);
      const b=V(-Math.sin(q)*width,width*.39,Math.cos(q)*width),mid=centre.clone().add(V(0,.028,0));
      const s=[centre.clone().sub(a),centre.clone().add(b),centre.clone().add(a),centre.clone().sub(b),mid];
      if(s.some(v=>Math.abs(off(dir,v.x,v.z))<routeMin[dir]+.19))continue;
      const base=C(dir==='west'?'#69794c':'#70874e').lerp(C(dir==='west'?'#a58a51':'#a89e5e'),.09+.57*R(seed+71));
      const n=leaves.P.length/3;
      for(let i=0;i<5;i++)point(leaves,s[i].toArray(),base.clone().multiplyScalar(i===4?1.07:.83+.23*R(seed+i*19)));
      leaves.I.push(n,n+1,n+4,n+1,n+2,n+4,n+2,n+3,n+4,n+3,n,n+4);tipCount++;
     }
    }
   }
   stemRoots.push({x:p.x,z:p.z,originalY:p.y,rootY:ground,blades:tipCount});
  }
  if(stemRoots.length<2)throw Error('Not enough supported coppice on '+id);
  group.add(bankMesh);
  const stem=mesh(wood,bark,id+' forked stems'),crown=mesh(leaves,vegetation,id+' individual leaf blades');
  group.add(stem,crown);all.add(group);
  result.push({id,dir,side,minOffset,maxRise,triangles:bank.I.length/3,support,stemRoots,leafTriangles:leaves.I.length/3});
 }
 scene.add(all);
 return {folds:result,nativeRouteMeshes:road.length,collisionChanged:false,disturbedNativeTerrain:false};
}
