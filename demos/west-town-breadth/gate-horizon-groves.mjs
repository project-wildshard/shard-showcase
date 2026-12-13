import * as T from 'three';

const V=(...p)=>new T.Vector3(...p),C=s=>new T.Color(s);
const {lerp:L,clamp}=T.MathUtils;
const R=k=>{const v=Math.sin(k*83.671+1.492)*42319.419;return v-Math.floor(v);};
const fixed=x=>Number(x.toFixed(4));
const plots=[
 // Front trees stay far enough away to read through the portrait crop;
 // the canopy scale changes further down the track instead of tiling.
 {zone:'Park',trees:[
  [-104.95,82.25,6.6,1.89,251],[-85.62,88.43,5.1,1.52,741],
  [-106.17,98.42,7.55,2.28,391],[-103.72,108.75,5.45,1.65,1051],
  [-86.03,102.7,5.98,1.72,531],[-84.06,113.94,7.25,2.10,953],
  [-109.51,113.24,6.19,1.81,753],
 ]},
 {zone:'West',trees:[
  [-167.6,9.79,6.85,1.55,177],[-176.73,8.97,5.24,1.24,871],
  [-183.75,10.11,8.27,1.92,327],[-194.63,12.59,6.39,1.40,1161],
  [-176.9,-11.52,5.65,1.34,713],[-186.58,-12.22,7.16,1.67,641],
  [-202.7,-13.19,6.10,1.27,947],
 ]},
];
const routeName=/West_Gate_exterior_approach|two_West_Gate_branches|precise_footprint_and_Park_Gate_route|observation_path/i;
const terrainName=/foothill folds|quarry lip and meadow outcrops|dry-stone rain gardens/;
const offset=(zone,x,z)=>zone==='West'?Math.abs(z):Math.abs(x+95);
const bin=()=>({p:[],c:[],i:[]});
function point(b,v,c){
 const i=b.p.length/3;b.p.push(v.x,v.y,v.z);b.c.push(c.r,c.g,c.b);return i;
}
function tapered(b,line,start,end,palette,seed){
 const path=new T.CatmullRomCurve3(line),m=8,n=8,frames=path.computeFrenetFrames(m,false),at=b.p.length/3;
 for(let j=0;j<=m;j++){
  const t=j/m,center=path.getPointAt(t);
  for(let k=0;k<n;k++){
   const a=k*2*Math.PI/n,r=L(start,end,t**.73)*( .87+.25*R(seed+k*71));
   const p=center.clone().addScaledVector(frames.normals[j],r*Math.cos(a)).addScaledVector(frames.binormals[j],r*Math.sin(a));
   const q=palette[0].clone().lerp(palette[1],.15+.61*R(seed+13*k+155*j));
   point(b,p,q);
   if(j){const a=at+j*n+k,d=at+j*n+(k+1)%n;b.i.push(a,d-n,a-n,a,d,d-n);}
  }
 }
}
function leaf(b,center,angle,len,width,tone){
 const a=V(Math.cos(angle)*len,-.23*len,Math.sin(angle)*len);
 const w=V(-Math.sin(angle)*width,width*.35,Math.cos(angle)*width);
 const nodes=[center.clone().sub(a),center.clone().sub(w),center.clone().add(a),
  center.clone().add(w),center.clone().add(V(0,width*.35,0))];
 const i=b.p.length/3;
 nodes.forEach((p,k)=>point(b,p,tone.clone().multiplyScalar(k===4?1.07:k===0?.91:1)));
 for(let j=0;j<4;j++)b.i.push(i+j,i+(j+1)%4,i+4);
}
// A second editable canopy uses individual folded, curved leaves. The
// original source branches, root seats and far West crowns are unchanged.
function fineLeaf(b,center,theta,len,width,tone,k){
 const along=V(Math.cos(theta),.56*(R(k+17)-.53),Math.sin(theta)).normalize();
 const side=V(-Math.sin(theta),.52*(R(k+31)-.53),Math.cos(theta)).normalize();
 const norm=V().crossVectors(side,along).normalize(),base=b.p.length/3;
 const offsets=[[-1,0,.01],[-.64,-.61,.03],[-.21,-1,.02],[.36,-.78,.06],[1,0,-.20],[.36,.78,.06],[-.21,1,.01],[-.64,.61,.035],[.04,0,.28]];
 offsets.forEach(([a,s,n],i)=>{
  const v=center.clone().addScaledVector(along,a*len).addScaledVector(side,s*width).addScaledVector(norm,n*width);
  point(b,v,tone.clone().multiplyScalar(i===8?1.08:i===4?.88:(.89+.17*R(k+i*157))));
 });
 for(let j=0;j<8;j++)b.i.push(base+j,base+(j+1)%8,base+8);
}
function form(bark,crown,zone,origin,h,w,seed,fine=null){
 const park=zone==='Park',palette=(park?['#ac8d66','#655e48']:['#675749','#4f4838']).map(C);
 const leaves=(park?['#657548','#8a8745','#a09653','#ac8548','#596c45']:['#435844','#63714c','#747c4c','#5d6d52','#536349']).map(C);
 const drift=V((R(seed+1)-.5)*.80,0,(R(seed+2)-.5)*1.02);
 const trunk=[origin.clone(),origin.clone().addScaledVector(drift,.16).add(V(0,h*.26,0)),
  origin.clone().addScaledVector(drift,.68).add(V(0,h*.64,0)),origin.clone().add(drift).add(V(0,h,0))];
 tapered(bark,trunk,park?.23:.19,.035,palette,seed);
 let clusters=0,total=0;
 const branches=park?13:15;
 for(let i=0;i<branches;i++){
  const a=i*2.399963+R(seed)*2.2,k=seed+i*331,f=i/(branches-1);
  const start=origin.clone().addScaledVector(drift,.29+.57*f).add(V(0,h*(.36+f*.50),0));
  const wing=w*(park?.62+.38*Math.sin(f*Math.PI):1.03-.68*f)*(.75+.36*R(k+18));
  const up=h*(.108+.124*R(k+39))*(1-.50*f);
  const pivot=start.clone().add(V(Math.cos(a)*wing*.52,up*.59,Math.sin(a)*wing*.55));
  const tip=pivot.clone().add(V(Math.cos(a+.2)*wing*.48,up*.44,Math.sin(a+.2)*wing*.45));
  tapered(bark,[start,pivot,tip],.095-.052*f,.016,palette,k);
  for(let j=0;j<(park?4:5);j++){
   const m=k+j*157,b=a+(j%2===0?1:-1)*(.52+.62*R(m));
   const base=pivot.clone().lerp(tip,j*.19),thickness=(.35+.60*R(m+61))*w;
   const end=base.clone().add(V(Math.cos(b)*thickness*.49,.20+.45*R(m+11),Math.sin(b)*thickness*.49));
   tapered(bark,[base,base.clone().lerp(end,.55).add(V(0,.08,0)),end],.030,.006,palette,m);
   for(let p=0;p<(park?30:22);p++){
    const v=m+p*109,n=p*2.399963+R(m+5),g=R(v+3)**.66;
    const f=R(v+18)*.60+.40, rx=thickness*(park?.66:.56)*g;
    const center=end.clone().lerp(base,1-f).add(V(Math.cos(n)*rx,(R(v+14)-.47)*thickness*.92,Math.sin(n)*rx));
    const len=park?.133+.179*R(v+29):.118+.183*R(v+29),width=len*(park?.49:.31);
    if(offset(zone,center.x,center.z)<6.95+len)continue;
    const tone=leaves[Math.floor(R(m+7)*leaves.length)].clone()
      .lerp(leaves[(i+1)%leaves.length],.21+.37*R(v+50)).multiplyScalar(.87+.25*R(v+37));
    leaf(crown,center,n,len,width,tone);total++;
   }
   if(fine){
    for(let p=0;p<62;p++){
     const v=m+p*113,kf=743+v*13,n=p*2.399963+R(m+65)*3;
     const along=.38+.62*R(kf),radius=(.13+.72*Math.sqrt(R(kf+13)))*thickness;
     const lift=(R(kf+58)-.52)*thickness*.78;
     const shade=R(kf+14),direction=n+.83*Math.sin(m*.628+p*.317);
     const c=end.clone().lerp(base,1-along).add(V(Math.cos(n)*radius,lift,Math.sin(n)*radius));
     const a=.064+.093*R(kf+29),breadth=a*(.49+.15*R(kf+63));
     if(offset(zone,c.x,c.z)<6.95+a)continue;
     const tone=leaves[(i+j)%leaves.length].clone().lerp(leaves[(j+1+i*7)%leaves.length],.25+.55*shade)
      .lerp(C('#485944'),.19+.21*(1-along)).multiplyScalar(.77+.31*R(kf+38));
     fineLeaf(fine,c,direction,a,breadth,tone,kf);
    }
   }
   clusters++;
  }
 }
 return {clusters,leaves:total};
}
function mesh(buffer,name,shadow,leaf){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(buffer.p,3))
  .setAttribute('color',new T.Float32BufferAttribute(buffer.c,3)).setIndex(buffer.i);
 g.computeVertexNormals();g.computeBoundingBox();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:leaf?T.DoubleSide:T.FrontSide});
 const m=new T.Mesh(g,mat);m.name=name;m.castShadow=shadow;m.receiveShadow=true;return m;
}
export function buildGateHorizonGroves({scene,base,floorY,roundedPark=false}){
 const root=new T.Group(),r=new T.Raycaster(),down=V(0,-1,0),guards=[],raised=[];
 root.name='Park orchard and West windbreak horizon groves';
 scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh&&routeName.test(o.name))guards.push([o,new T.Box3().setFromObject(o,true)]);});
 if(guards.length<6)throw Error('Expected signed native paths at the gate approaches');
 for(const group of scene.children)if(terrainName.test(group.name))group.traverse(o=>{
  if(o.isMesh&&/bedrock and turf|quarry broken reach|meadow scarp|sloping earth/.test(o.name))
   raised.push([o,new T.Box3().setFromObject(o,true)]);
 });
 const local=(list,x,z)=>list.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o);
 function clear(zone,x,z){
  if(offset(zone,x,z)<7.58)return false;
  for(const [dx,dz] of [[0,0],[-.41,0],[.41,0],[0,-.41],[0,.41]]){
   r.set(V(x+dx,.63,z+dz),down);r.far=.79;
   if(r.intersectObjects(local(guards,x+dx,z+dz),false).length)return false;
  }
  return true;
 }
 const result=[];let variants=null;
 for(const {zone,trees} of plots){
  const bark=bin(),crown=bin(),fine=zone==='Park'&&roundedPark?bin():null,planted=[];
  for(const [x0,z0,h,w,k] of trees){
   let spot=null;
   for(const [dx,dz] of [[0,0],[.38,0],[-.38,0],[0,.43],[0,-.43],[.59,.60],[-.58,-.61]]){
    const x=x0+dx,z=z0+dz,y=floorY(x,z);
    if(y===null||y<-.08||y>.20||!clear(zone,x,z))continue;
    r.set(V(x,6,z),down);r.far=6.16;
    const s=r.intersectObjects(local(raised,x,z),false)[0];
    spot={x,z,y,s};break;
   }
   if(!spot)continue;
   const {x,z,y,s}=spot,plinth=Math.max(y,s?.point.y??y);
   const info=form(bark,crown,zone,V(x,plinth-.077,z),h,w,k,fine);
   planted.push({x:fixed(x),z:fixed(z),nativeY:fixed(y),surfaceY:fixed(plinth),surface:s?.object.name??'native land',height:h,...info});
  }
  if(planted.length<5)throw Error(zone+' gate horizon has insufficient surveyed seats: '+planted.length);
  let clearMin=Infinity;
  for(const layer of [bark,crown,...(fine?[fine]:[])])for(let i=0;i<layer.p.length;i+=3){
   const q=offset(zone,layer.p[i],layer.p[i+2]);
   if(q<6.88)throw Error(zone+' plant enters the preserved approach '+q);
   clearMin=Math.min(clearMin,q);
  }
  root.add(mesh(bark,zone+' shaped trunks and branches',true,false),mesh(crown,zone+' separate leaf clusters',false,true));
  if(fine){
   const legacy=root.getObjectByName('Park separate leaf clusters');
   const rounded=mesh(fine,'Park curved individual orchard leaves',false,true);
   root.add(rounded);legacy.visible=false;
   variants={old:legacy,rounded,leafCount:fine.p.length/27,maxBladeLength:.314};
  }
  result.push({zone,planted,clearMin:fixed(clearMin),triangles:(bark.i.length+crown.i.length)/3});
 }
 scene.add(root);
 return {result,guardMeshes:guards.length,renderOnly:true,collidersChanged:false,...(variants?{
  roundedPark:{leafCount:variants.leafCount,maxBladeLength:variants.maxBladeLength},
  toggleParkCrown:on=>{variants.old.visible=!on;variants.rounded.visible=!!on;},
 }: {})};
}
