import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Layering across three gate views. None of these pockets enters the
// established centre strips, building lots, yard fixtures or gate mouths.
const pockets=[
 {gate:'Movers',limits:[-111,-100.0,-72.8,-64.5],lane:'z',center:-95,skip:4.6,palette:0,seed:17,trees:4},
 {gate:'Movers',limits:[-89.7,-81.8,-70.8,-64.6],lane:'z',center:-95,skip:4.6,palette:0,seed:29,trees:3},
 {gate:'West',limits:[-153,-133.8,-16.5,-6.4],lane:'x',center:0,skip:5.8,palette:1,seed:49,trees:4},
 {gate:'West',limits:[-156,-134.9,6.8,18.1],lane:'x',center:0,skip:5.8,palette:1,seed:63,trees:4},
 {gate:'Range',limits:[-53.8,-42.1,68.7,79.0],lane:'z',center:-36,skip:5.5,palette:2,seed:109,trees:4},
 {gate:'Range',limits:[-29.5,-19.2,70.2,83.1],lane:'z',center:-36,skip:5.5,palette:2,seed:187,trees:4}
];
const strokes=[
 {kind:'north wooded rim',rect:[-161,-50,-226,-142],centers:[[-124,-186,25,22,8.65],[-96,-173,27,16,5.36],[-151,-201,15,17,6.72]],color:'#737b63'},
 {kind:'western ridge margin',rect:[-246,-230,-26,59],centers:[[-240,26,7,16,5.64],[-237,9,6,19,4.9],[-240,-10,7,11,5.09]],color:'#7a7d64'},
];
const leafGroups=[
 ['#616d45','#74814b','#667650','#818657','#696e43','#7a8550'],
 ['#6b7040','#677951','#7b8652','#87905e','#78805b','#708455'],
 ['#697649','#6d7853','#87975d','#7e8b57','#777947','#959674']
].map(arr=>arr.map(x=>new T.Color(x)));
const bark=new T.Color('#665241');
const seed=k=>{const v=Math.sin(k*98.344+.41)*35217.891;return v-Math.floor(v)};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const lerp=T.MathUtils.lerp, smooth=T.MathUtils.smoothstep;
function curtainSlopes(scene){
 const g=new T.Group();g.name='Backdrop relief outside authored West surfaces';
 const receipt=[];
 for(const {kind,rect,centers,color} of strokes){
  const [x0,x1,z0,z1]=rect,nx=48,nz=50,data=[],clr=[],idx=[];
  const tone=new T.Color(color),silt=new T.Color('#8b8871');
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const x=lerp(x0,x1,i/nx),z=lerp(z0,z1,j/nz);
   let h=0;for(const [a,b,w,d,r] of centers)h+=r*Math.exp(-(((x-a)/w)**2+((z-b)/d)**2)*1.18);
   const n=Math.sin(x*.258+z*.367)+.55*Math.sin(z*.912-x*.84);
   const taper=smooth(Math.min(i,nx-i),0,9)*smooth(Math.min(j,nz-j),0,10);
   h=(h+.58*n)*taper-.035;
   data.push(x,h,z);
   const c=tone.clone().lerp(silt,(.49+.48*Math.sin(x*.11+z*.13))*.53).multiplyScalar(.86+.16*Math.sin(x*.21-z*.16)*Math.sin(z*.11));
   clr.push(c.r,c.g,c.b);
   if(i&&j){const k=j*(nx+1)+i;idx.push(k,k-nx-1,k-1,k-nx-1,k-nx-2,k-1);}
  }
  const p=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(data,3))
   .setAttribute('color',new T.Float32BufferAttribute(clr,3)).setIndex(idx);
  p.computeVertexNormals();p.computeBoundingBox();
  const mesh=new T.Mesh(p,new T.MeshStandardMaterial({vertexColors:true,roughness:.99}));mesh.name=kind;g.add(mesh);
  receipt.push({kind,rect,bounds:[p.boundingBox.min.toArray(),p.boundingBox.max.toArray()],triangles:idx.length/3});
 }
 scene.add(g);return receipt;
}
function groundColors(base,pockets){
 const cache=new Map();
 let applied=0;
 const fn=`float vergeHash(vec2 p){p=fract(p*vec2(.1031,.11211));p+=dot(p,p.yx+37.33);return fract((p.x+p.y)*p.x);}
 float vergeN(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(vergeHash(i),vergeHash(i+vec2(1,0)),u.x),mix(vergeHash(i+vec2(0,1)),vergeHash(i+1.),u.x),u.y);}`;
 // Encode limits in vector form to avoid forming GLSL double negative tokens.
 const masks=pockets.map(({limits:q})=>`(smoothstep(${(q[0]-2).toFixed(2)},${(q[0]+1).toFixed(2)},vergeXZ.x)*(1.-smoothstep(${(q[1]-1).toFixed(2)},${(q[1]+2).toFixed(2)},vergeXZ.x))*smoothstep(${(q[2]-2).toFixed(2)},${(q[2]+1).toFixed(2)},vergeXZ.y)*(1.-smoothstep(${(q[3]-1).toFixed(2)},${(q[3]+2).toFixed(2)},vergeXZ.y)))`);
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||!/^(meadow|grass|field|range meadow|w0a meadow)/i.test(o.material.name))return;
  const original=o.material;
  if(!cache.has(original)){
   const m=original.clone();
   const previous=original.onBeforeCompile.bind(original);
   m.name=original.name+' · outer verge grass';
   m.customProgramCacheKey=()=> 'three-verges-v1-'+original.customProgramCacheKey();
   m.onBeforeCompile=(s,r)=>{
    previous(s,r);
    s.vertexShader='varying vec3 westVergeLocation;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n westVergeLocation=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='varying vec3 westVergeLocation;\n'+fn+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 vergeXZ=westVergeLocation.xz;
   float pocket=min(1.,${masks.join('+')});
   float blot=vergeN(vergeXZ*1.35);
   float speck=vergeN(vergeXZ*92.1)*(1.-smoothstep(.014,.076,max(length(dFdx(vergeXZ)),length(dFdy(vergeXZ)))));
   vec3 moss=diffuseColor.rgb*mix(vec3(.61,.65,.46),vec3(.92,.89,.72),.67*blot+.33*vergeN(vergeXZ*.29));
   moss*=.88+.21*speck;
   diffuseColor.rgb=mix(diffuseColor.rgb,moss,pocket*.92);
   `);
   };
   cache.set(original,m);
  }
  o.material=cache.get(original);applied++;
 });
 return {applied,variants:cache.size};
}

export function dressOuterVerges({scene,base,floorY,excludeGates=new Set(),moversCrowns=false}){
 const g=new T.Group();g.name='Batched West verge groves and hedge beds';
 const wood=[],pos=[],rgb=[],batches=[];
 function polygon(tone,...pts){
  for(const p of pts){pos.push(p.x,p.y,p.z);rgb.push(tone.r,tone.g,tone.b);}
 }
 const stem=(a,b,base,tip,k)=>{
  const d=b.clone().sub(a),m=a.clone().lerp(b,.5),r=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize());
  const c=new T.CylinderGeometry(tip,base,d.length()+.023,6);
  c.applyQuaternion(r).translate(m.x,m.y,m.z);
  const g=c.toNonIndexed();c.dispose();const a0=new Float32Array(g.attributes.position.count*3);
  const tint=bark.clone().multiplyScalar(.79+.32*seed(k));
  for(let i=0;i<a0.length;i+=3)a0.set([tint.r,tint.g,tint.b],i);g.setAttribute('color',new T.BufferAttribute(a0,3));
  wood.push(g);
 };
 const kept=[],newCrowns=[];
 const active=pockets.filter(p=>!excludeGates.has(p.gate));
 for(const p of active){
  const [l,r,b,t]=p.limits,local=[];let fine=0;
  const ground=(x,z)=>{
   const a=floorY(x,z);
   const sep=p.lane==='z'?Math.abs(x-p.center):Math.abs(z-p.center);
   return a===null||a<-.12||a>.18||sep<p.skip?null:a;
  };
  for(let j=0;j<28&&local.length<p.trees;j++){
   const k=p.seed*299+j*139,x=lerp(l+.67,r-.67,seed(k)),z=lerp(b+.67,t-.67,seed(k+1));
   if(local.some(o=>Math.hypot(o[0]-x,o[2]-z)<3.0))continue;
   const y=ground(x,z);
   if(y===null)continue;
   const separ=p.lane==='z'?Math.abs(x-p.center):Math.abs(z-p.center);
   const h=2.95+2.4*seed(k+3);
   // Root/branches cannot span the clear apron; placement test uses
   // conservative maximum crown radius and would reject a bad seed.
   if(separ-h*.4<3.9)continue;
   const a=V(x,y-.04,z),b0=V(x+.17*h*(seed(k+4)-.5),y+.51*h,z-.081*h),end=V(x-.11*h*(seed(k+9)-.5),y+.83*h,z-.034*h);
   stem(a,b0,h*.036,h*.020,k);stem(b0,end,h*.020,.010,k+7);
   const layered=moversCrowns&&p.gate==='Movers'; let leafCount=0;
   for(let jj=0;jj<10;jj++){
    const id=k*69+jj*37,ang=jj*2.399963+.34*seed(k),arm=h*(.142+.17*seed(id));
    const tip=V(end.x+arm*Math.cos(ang),y+h*(.61+.34*seed(id+1)),end.z+arm*Math.sin(ang));
    const mid=b0.clone().lerp(end,.07+jj*.075);
    stem(mid,tip,h*.008,.006,id);
    if(layered){
     for(let kk=0;kk<120;kk++){
      const lk=id*67+kk*163,turn=kk*2.399963+.27*seed(lk),u=seed(lk+21)*2-1;
      const spray=Math.cbrt(seed(lk+40))*h*(.134+.042*seed(id));
      const radial=Math.sqrt(1-u*u)*spray;
      const c=V(tip.x+Math.cos(turn)*radial,tip.y+u*spray*.92,tip.z+Math.sin(turn)*radial);
      const tilt=seed(lk+5)*Math.PI*2;
      const dir=V(Math.cos(tilt),(seed(lk+6)-.5)*2.18,Math.sin(tilt)).normalize().multiplyScalar(h*(.022+.025*seed(lk+8)));
      const ort=V(-Math.sin(tilt),.64*(seed(lk+10)-.53),Math.cos(tilt)).normalize().multiplyScalar(dir.length()*.63);
      const a=c.clone().sub(dir),b=c.clone().add(dir),l=c.clone().add(ort),r=c.clone().sub(ort),fold=c.clone().add(V(0,h*.007,0));
      if([a,b,l,r,fold].some(v=>Math.hypot(v.x-x,v.z-z)>h*.39||v.y<y+h*.51||v.y>y+h*1.10))continue;
      const light=(c.y-y)/h;
      const tone=leafGroups[p.palette][Math.floor(seed(lk+51)*6)].clone().multiplyScalar(.61+.40*light+.17*seed(lk+17));
      polygon(tone,a,l,fold,l,b,fold);
      polygon(tone.clone().multiplyScalar(.85),b,r,fold,r,a,fold);
      leafCount++;
     }
     continue;
    }
    for(let kk=0;kk<37;kk++){
     const lk=id*31+kk*73,a=kk*2.39996,r0=Math.sqrt(seed(lk))*h*(.124+.036*seed(id));
     const c=V(tip.x+Math.cos(a)*r0,tip.y+(seed(lk+2)-.49)*h*.29,tip.z+Math.sin(a)*r0),tilt=seed(lk+3)*Math.PI*2;
     const dir=V(Math.cos(tilt),.21*(seed(lk+4)-.48),Math.sin(tilt)).multiplyScalar(h*(.045+.025*seed(lk+6)));
     const ort=V(-Math.sin(tilt),.06,Math.cos(tilt)).multiplyScalar(dir.length()*.61);
     const [a1,a2,l1,l2,f]=[c.clone().sub(dir),c.clone().add(dir),c.clone().add(ort),c.clone().sub(ort),c.clone().add(V(0,.035,0))];
     const col=leafGroups[p.palette][Math.floor(seed(lk+13)*6)];
     polygon(col,a1,l1,f,l1,a2,f);polygon(col.clone().multiplyScalar(.88),a2,l2,f,l2,a1,f);
    }
   }
   if(layered){
    if(leafCount<620)throw Error('Short Movers canopy at '+[x,z,leafCount]);
    newCrowns.push({center:[x,y,z],leaves:leafCount,maxRadius:h*.39,clearanceFromRoad:separ-h*.39});
   }
   local.push([x,y,z]);kept.push({gate:p.gate,center:[x,y,z],laneOffset:separ,height:h});
  }
  for(let j=0;j<112;j++){
   const k=851+j*53+p.seed*977,x=lerp(l,r,seed(k)),z=lerp(b,t,seed(k+1)),y=ground(x,z);
   if(y===null)continue;
   const a=seed(k+2)*Math.PI*2,h=.06+.22*seed(k+3),w=.035+.031*seed(k+6);
   const v=V(Math.cos(a)*w,0,Math.sin(a)*w);
   const mid=V(x,y-.012,z),e=V(x+1.6*v.x,y+h,z+1.2*v.z);
   const c=leafGroups[p.palette][Math.floor(seed(k+5)*6)];
   polygon(c,mid.clone().sub(v),mid.clone().add(v),e);
   fine++;
  }
  batches.push({gate:p.gate,limits:p.limits,trees:local.length,herbs:fine,minimumCentreOffset:p.skip});
 }
 function product(geometry,name,side=T.FrontSide){
  const material=new T.MeshStandardMaterial({vertexColors:true,side,roughness:.96});
  const mesh=new T.Mesh(geometry,material);mesh.name=name;mesh.castShadow=false;mesh.receiveShadow=true;g.add(mesh);
 }
 const lgeo=new T.BufferGeometry()
  .setAttribute('position',new T.Float32BufferAttribute(pos,3))
  .setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 lgeo.computeVertexNormals();product(lgeo,'Layered broadleaf canopy and low verge herbs',T.DoubleSide);
 const wgeo=mergeGeometries(wood);if(!wgeo)throw Error('No original ground for verge trees');
 wood.forEach(a=>a.dispose());product(wgeo,'Tapered limbs');
 scene.add(g);
 return {visualOnly:true,pockets:batches,trees:kept,relief:curtainSlopes(scene),soilTreatment:groundColors(base,active),...(moversCrowns?{moversCrowns:newCrowns}:{}),treeTriangles:lgeo.attributes.position.count/3+wgeo.attributes.position.count/3,draws:4};
}
