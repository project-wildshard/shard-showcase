import * as T from 'three';

const V=(...p)=>new T.Vector3(...p),C=s=>new T.Color(s),L=T.MathUtils.lerp,S=T.MathUtils.smoothstep;
const R=n=>{const q=Math.sin(n*123.819+7.32)*43758.315;return q-Math.floor(q);};
const tints=['#738257','#677550','#87905c','#536844','#97925b','#697346'].map(C);
const plots=[
 {x:29.25,z:-8.72,h:5.45,phase:.66,spread:1.98},
 {x:37.6,z:9.16,h:6.26,phase:2.1,spread:2.13},
 {x:47.8,z:-11.92,h:7.17,phase:5.2,spread:2.64},
 {x:54.3,z:10.71,h:5.74,phase:1.37,spread:2.42},
];
function mesh({P,Q,I,name,side=T.FrontSide}){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
  .setAttribute('color',new T.Float32BufferAttribute(Q,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingBox();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side}));
 m.receiveShadow=true;m.name=name;return m;
}
function push(store,p,c){
 const j=store.P.length/3;
 store.P.push(...p.toArray());store.Q.push(...c.toArray());
 return j;
}
const branchColor=C('#726c54'),deepBark=C('#464c3b');
function tube(store,points,width,seed){
 const path=new T.CatmullRomCurve3(points),rows=width>.12?12:width>.041?7:4,n=width>.10?8:6,start=store.P.length/3;
 const frame=path.computeFrenetFrames(rows,false);
 for(let j=0;j<=rows;j++){
  const p=path.getPointAt(j/rows);
  for(let k=0;k<n;k++){
   const a=Math.PI*2*k/n,r=width*(.027+.973*(1-j/rows)**.76)*(.91+.19*R(seed+k*11));
   const v=p.clone().addScaledVector(frame.normals[j],r*Math.cos(a)).addScaledVector(frame.binormals[j],r*Math.sin(a));
   push(store,v,branchColor.clone().lerp(deepBark,.19+.39*R(seed+k*83)).multiplyScalar(.82+.21*j/rows));
   if(j){const l=start+j*n+k,b=start+j*n+(k+1)%n;store.I.push(l,b-n,l-n,l,b,b-n);}
  }
 }
}
const inside=p=>Math.abs(p.z)<6.64;
function drawTree({stem,leaves,plot,i,sample}){
 const foot=sample(plot.x,plot.z);
 if(foot===null||foot<-.38||foot>2.9)throw Error('East tree must root in original terrain');
 const {x,z,h,phase,spread}=plot,root=V(x,foot-.021,z);
 const trunk=[root,V(x+.18*Math.sin(phase),foot+h*.28,z+.11*Math.cos(phase)),V(x+.41*Math.sin(phase),foot+h*.59,z+.24*Math.cos(phase)),V(x+.49*Math.sin(phase+1),foot+h*.97,z+.31*Math.cos(phase))];
 tube(stem,trunk,.146+h*.012,i*317);
 for(let j=0;j<5;j++){
  const a=phase+j*2.39996,len=.29+.31*R(j*37+i),p=V(x+len*Math.cos(a),foot-.039,z+len*Math.sin(a));
  tube(stem,[p,p.clone().lerp(root,.53).add(V(0,.024,0)),root.clone().add(V(0,.43,0))],.042+.026*R(j*71+i),j*99+i);
 }
 let leafCount=0;
 for(let b=0;b<9;b++){
  const az=phase+b*2.39996,key=i*919+b*71,a=.35+.076*b+R(key)*.06;
  const s=trunk[1].clone().lerp(trunk[3],a),r=spread*(.76+.27*R(key+1))*(1.01-.036*b);
  const end=V(s.x+Math.cos(az)*r,foot+h*(.57+b*.055)+.42*R(key+2),s.z+Math.sin(az)*r*.85);
  if(inside(end))end.z=Math.sign(z)*6.74;
  const middle=s.clone().lerp(end,.54).add(V(0,-.14+.18*R(key+5),0));
  tube(stem,[s,middle,end],.036+h*.006*(1-.041*b),key);
  for(let c=0;c<5;c++){
   const k=key+c*881,angle=az+(c%2?1:-1)*(.50+.63*R(k+19));
   const start=middle.clone().lerp(end,.15+.18*c);
   const radius=.29+.79*R(k+32);
   const tip=start.clone().add(V(Math.cos(angle)*radius,.21+.59*R(k+40),Math.sin(angle)*radius));
   if(inside(tip))tip.z=Math.sign(z)*6.69;
   tube(stem,[start,start.clone().lerp(tip,.60).add(V(0,.083,0)),tip],.016+.016*R(k+51),k);
   // Blades are distributed in irregular, airy branch-tip clusters; every
   // blade has a ridge and separate normal, not crossed bitmap cards.
   for(let j=0;j<38;j++){
    const j0=k+j*53,theta=Math.PI*2*R(j0+6),mu=Math.acos(1-2*R(j0+8)),r0=(.45+.46*R(k+19))*Math.cbrt(R(j0+12));
    const centre=tip.clone().add(V(r0*Math.sin(mu)*Math.cos(theta),r0*Math.cos(mu)*.69,r0*Math.sin(mu)*Math.sin(theta)*.83));
    const long=V(Math.cos(theta),-.63+.94*R(j0+23),Math.sin(theta)).normalize();
    const wide=V(-Math.sin(theta),.40+.45*R(j0+31),Math.cos(theta)).normalize();
    const length=.171+.234*R(j0+63),w=length*(.26+.25*R(j0+27));
    const a0=centre.clone().addScaledVector(long,-length*.57),a1=centre.clone().addScaledVector(long,length*.51),
      a2=centre.clone().addScaledVector(wide,w*.54),a3=centre.clone().addScaledVector(wide,-w*.57);
    if([a0,a1,a2,a3].some(inside))continue;
    const ridge=centre.clone().add(V(0,.021+.027*R(j0+51),.012));
    const color=tints[Math.floor(R(j0+11)*tints.length)].clone().multiplyScalar(.79+.39*R(j0+75));
    const ix=push(leaves,a0,color.clone().multiplyScalar(.71));push(leaves,a2,color);push(leaves,a1,color.clone().multiplyScalar(1.07));push(leaves,a3,color);push(leaves,ridge,color.clone().multiplyScalar(1.06));
    leaves.I.push(ix,ix+1,ix+4,ix+1,ix+2,ix+4,ix+2,ix+3,ix+4,ix+3,ix,ix+4);leafCount++;
   }
  }
 }
 return {x,z,root:foot,leafCount,height:h};
}

export function buildEastWoodlandVerge({scene,sample}){
 const root=new T.Group(),stem={P:[],Q:[],I:[]},leaves={P:[],Q:[],I:[]};
 root.name='East Gate: rooted ironwood with ridged leaves and weathered banks';
 const trunks=plots.map((plot,i)=>drawTree({stem,leaves,plot,i,sample}));
 for(const [s,store,name,side] of [[0,stem,'Ironwood stems and visible root flares',T.FrontSide],[1,leaves,'Individually modelled ironwood leaves',T.DoubleSide]]){
  if((s?leaves:stem).P.length<3000)throw Error('Incomplete original woodland composition');
  root.add(mesh({...store,name,side}));
 }
 const bands=[];
 for(const [i,[start,end,edge,depth,peak]] of [[14.1,44.9,6.60,6.1,.91],[20.6,51.4,6.79,6.6,1.19]].entries()){
  const sign=i===0?-1:1,P=[],Q=[],I=[],alpha=[],n=47,m=18;
  const moss=C('#6c7750'),soil=C('#87745a'),pale=C('#a3987d');
  let maxRise=0,minOffset=Infinity;
  for(let j=0;j<=n;j++)for(let k=0;k<=m;k++){
   const u=k/m,t=j/n,x=L(start,end,t),lean=.17*Math.sin(t*8.+i)+.11*Math.cos(t*19+i);
   const z=sign*(edge+lean+u*depth*(.91+.09*Math.sin(t*13+i)));
   const base=sample(x,z);
   if(base===null||Math.abs(z)<6.30)throw Error('East verge intersects the combat road');
   const rise=peak*(.59+.35*Math.sin(7.2*t+i)+.16*Math.cos(11*t+i))*
    S(u,0,.33)*(1-S(u,.47,1))*S(t,0,.21)*(1-S(t,.74,1));
   maxRise=Math.max(maxRise,rise);minOffset=Math.min(minOffset,Math.abs(z));
   const veins=.54+.26*Math.sin(t*38.+u*15.9)+.20*Math.sin(t*89.3-u*4.4);
   const exposed=S(rise,.19,.77)*(1-S(u,.24,.64));
   const tint=moss.clone().lerp(soil,.14+.38*exposed).lerp(pale,exposed*(.24+.3*veins)).multiplyScalar(.81+.29*veins);
   P.push(x,base+.005+rise,z);Q.push(...tint.toArray());alpha.push(S(rise,.015,.24));
   if(k&&j){const a=j*(m+1)+k,b=a-m-1;
    I.push(...(sign>0?[b-1,b,a-1,b,a,a-1]:[b-1,a-1,b,b,a-1,a]));}
  }
  if(maxRise<.5)throw Error('Empty East woodland banks');
  const o=mesh({P,Q,I,name:i?'South rooted verge':'North rooted verge'});
  o.material.customProgramCacheKey=()=> 'east-woodland-foot-grain-v2';
  o.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 ewtP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n ewtP=position;');
   shader.fragmentShader='varying vec3 ewtP;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    {
     vec3 p=ewtP;
     float texel=max(length(dFdx(p)),length(dFdy(p)));
     float bands=.54+.19*sin(p.x*1.9+p.z*.79)+.23*cos(p.x*.83-p.z*1.6);
     float micro=sin(p.x*81.7+.73*sin(p.z*78.3))*cos(p.z*90.4);
     float shale=sin(p.y*8.9+p.x*.31-p.z*.39+2.*bands);
     float shape=smoothstep(.23,1.2,p.y)*(.55+.45*sin(4.6*p.x+4.9*p.z));
     diffuseColor.rgb*=.87+.18*bands+.082*micro*(1.-smoothstep(.018,.094,texel))+.077*shale*shape;
    }`);
  };
  o.geometry.setAttribute('color',new T.Float32BufferAttribute(alpha.flatMap((v,i)=>[...Q.slice(i*3,i*3+3),v]),4));
  o.material.transparent=true;
  o.material.depthWrite=false;
  root.add(o);
  bands.push({side:sign,start,end,maximumRise:maxRise,minOffset,triangles:I.length/3});
 }
 scene.add(root);return {trunks,bands,branchTriangles:stem.I.length/3,leafTriangles:leaves.I.length/3,originalGroundAndBattleRouteUnchanged:true};
}

const donors=/Clipped existing East road terrain|paving|setts|carriage|East road|footways|threshold|circulation/i;
export function easeEastWoodlandRoad(scene){
 scene.updateMatrixWorld(true);const found=[],styles=new Map();
 scene.traverse(o=>{
  if(!o.isMesh||!o.visible||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial)return;
  const b=new T.Box3().setFromObject(o);
  if(!donors.test([o.name,o.parent?.name].join(' '))||b.min.x>50||b.max.x< -25||b.min.z>6.8||b.max.z< -6.8||
   o.name!=='Clipped existing East road terrain'&&(b.min.y<-.21||b.max.y>.31))return;
  const old=o.material;
  if(!styles.has(old)){
   const m=old.clone();
   m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|east-woodland-road-v2';
   m.onBeforeCompile=(s,r)=>{
    old.onBeforeCompile.call(old,s,r);
    s.vertexShader='varying vec3 eastPathPoint;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n eastPathPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=`varying vec3 eastPathPoint;
     float ewpH(vec2 k){k=fract(k*vec2(.1031,.11369));k+=dot(k,k.yx+29.4);return fract(k.x*k.y);}
     float ewpN(vec2 k){vec2 p=floor(k),u=fract(k);u=u*u*(3.-2.*u);return mix(mix(ewpH(p),ewpH(p+vec2(1,0)),u.x),mix(ewpH(p+vec2(0,1)),ewpH(p+vec2(1)),u.x),u.y);}
    `+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     {
      vec3 p=eastPathPoint;
      vec3 n=abs(normalize(cross(dFdx(p),dFdy(p))));
      float sw=ewpN(p.xz*vec2(.29,.42));
      float grit=ewpN(p.xz*vec2(11.4,13.3));
      float z=abs(p.z+.25*sin(.281*p.x)+.26*(sw-.5));
      float wheel=1.-smoothstep(.19,.89,abs(z-1.55-.42*(sw-.5)));
      float pass=smoothstep(11.2,18.5,p.x)*(1.-smoothstep(46.,63.,p.x));
      float stoneBand=(1.-smoothstep(.15,.68,abs(z-3.41-.088*sin(p.x*.63))))*(1.-smoothstep(13.,28.,p.x));
      float edge=smoothstep(3.62,6.55,z);
      float damp=ewpN(p.xz*vec2(.39,1.27));
      float scope=smoothstep(-25.,-15.5,p.x)*(1.-smoothstep(56.,69.,p.x))*(1.-smoothstep(5.7,7.13,z))
       *smoothstep(.69,.94,n.y)*(1.-smoothstep(.149,.306,p.y));
      float soil=smoothstep(6.8,37.2,p.x+2.25*(sw-.5));
      vec3 a=diffuseColor.rgb;
      vec3 aged=a*mix(vec3(.70,.76,.71),vec3(1.10,1.05,.93),.52*sw+.48*grit);
      vec3 clay=mix(vec3(.192,.147,.104),vec3(.322,.264,.188),.46*sw+.54*grit);
      aged=mix(aged,clay,soil*.59*(.59+.41*edge));
      aged*=1.-(.23+.20*pass)*wheel*(.49+.51*sw);
      aged=mix(aged,aged*vec3(.59,.63,.61),edge*(.53+.27*pass)*damp);
      aged=mix(aged,aged*vec3(.67,.78,.68),pass*.44*edge);
      aged=mix(aged,a*vec3(1.15,1.09,.98),.50*stoneBand);
      diffuseColor.rgb=mix(a,aged,scope);
      roughnessFactor=max(.45,roughnessFactor-scope*(.106*wheel+.10*edge*damp));
     }`);
   };
   styles.set(old,m);
  }
  o.material=styles.get(old);found.push(o.name);
 });
 if(!found.includes('Clipped existing East road terrain')||found.length<4)throw Error('Missing original East paving and woodland strata');
 return {found,materials:styles.size,finishOnly:true};
}
