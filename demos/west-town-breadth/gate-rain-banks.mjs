import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const C=x=>new T.Color(x),S=T.MathUtils.smoothstep,L=T.MathUtils.lerp;
const R=n=>{const v=Math.sin(n*37.819+23.18)*31931.713;return v-Math.floor(v);};

// Asymmetric roadside swales meet the gate paving without occupying it.
// Coordinates are expressed along each existing approach, not a new road.
const profiles=[
 {name:'West north rainbank',x:true,ab:[-154,-130.5],side:-1,lip:[6.64,6.45],width:[4.0,2.0],phase:37},
 {name:'West south rainbank',x:true,ab:[-150,-131],side:1,lip:[6.45,6.33],width:[4.65,2.65],phase:92},
 {name:'Movers flint shoulder',x:false,ab:[-83.8,-66.3],side:-1,lip:[4.0,5.52],width:[4.83,3.27],phase:109},
 {name:'Movers alder shoulder',x:false,ab:[-83,-66.7],side:1,lip:[3.96,5.44],width:[4.7,3.15],phase:161},
];
function shape(p,t,u){
 const a=L(...p.ab,t),b=L(...p.lip,t)+.20*Math.sin(11*t+p.phase)+u*L(...p.width,t)*(1+.13*Math.sin(13*t+p.phase));
 const f=S(t,0,.19)*(1-S(t,.80,1))*S(u,0,.32)*(1-S(u,.73,1));
 const h=f*(.22+.40*(.5+.5*Math.sin(t*15.1+p.phase))+.12*Math.cos(15*u+t*8.5));
 return {x:p.x?a:-95+p.side*b,z:p.x?p.side*b:a,h,f};
}
export function buildGateRainBanks({scene,base,floorY}){
 const draft=drafter(),g=new T.Group();g.name='West and Movers fitted rainbanks';
 const position=[],color=[],blend=[],indices=[],grass=[],tones=[],receipts=[];
 const sources=[];
 base.traverse(o=>{
  if(o.isMesh&&/approach|threshold|gravel|route|yard_footprint/i.test(o.name))
   sources.push([o,new T.Box3().setFromObject(o)]);
 });
 const ray=new T.Raycaster(),v=new T.Vector3(),down=new T.Vector3(0,-1,0);
 const onRoad=(x,z)=>{
  const hits=sources.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o);
  ray.set(v.set(x,.63,z),down);ray.far=.68;
  return hits.length>0&&ray.intersectObjects(hits,false).length>0;
 };
 const support=(x,z)=>{
  if(onRoad(x,z))return null;
  const q=floorY(x,z);return q!==null&&q>=-.07&&q<=.026?q:null;
 };
 const dry=C('#887b55'), moist=C('#58624a'), root=C('#41432e');
 for(const p of profiles){
  let patches=0,stones=0,tufts=0,maxRise=0;
  const N=53,M=12;
  const grid=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>{
   const q=shape(p,i/N,j/M);return {...q,y:support(q.x,q.z)};
  }));
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
   const q=[grid[i][j],grid[i+1][j],grid[i][j+1],grid[i+1][j+1]];
   if(q.some(v=>v.y===null))continue;
   const n=position.length/3;
   for(const v of q){
    const l=.45+.26*Math.cos(v.x*.84+v.z*.57)+.13*Math.sin(v.z*2.7+v.x*.33);
    const c=moist.clone().lerp(dry,l).lerp(root,(1-S(v.h,.07,.36))*.28);
    position.push(v.x,v.y+.008+v.h,v.z);color.push(...c.toArray());blend.push(S(v.f,0,.62));
    maxRise=Math.max(maxRise,v.h+.008);
   }
   const winding=(q[1].z-q[0].z)*(q[2].x-q[0].x)-(q[1].x-q[0].x)*(q[2].z-q[0].z);
   indices.push(...(winding>0?[n,n+1,n+2,n+2,n+1,n+3]:[n,n+2,n+1,n+2,n+3,n+1]));patches++;
  }
  for(let i=0;i<210;i++){
   const key=i*131+p.phase*79,t=.09+.82*R(key),u=.11+.78*R(key+11),a=shape(p,t,u),y=support(a.x,a.z);
   if(y===null||a.f<.14||R(key+41)>.49+.34*Math.sin(t*21+p.phase)*Math.cos(u*3.9))continue;
   const z=a.z,x=a.x,top=y+a.h,spread=.15+.26*R(key+13),h=.21+.46*R(key+23);
   if(i%5===0&&a.f>.24){
    const w=.19+.48*R(key+64),r=.11+.19*R(key+19);
    if([[w,0],[-w,0],[0,w],[0,-w]].some(([dx,dz])=>support(x+dx,z+dz)===null))continue;
    const rock=new T.IcosahedronGeometry(1,1);
    const at=rock.attributes.position;
    for(let j=0;j<at.count;j++){
     const k=R(at.getX(j)*18+at.getY(j)*29+at.getZ(j)*76+key);
     at.setXYZ(j,at.getX(j)*(1+.19*k),at.getY(j)*(1+.20*k),at.getZ(j)*(1+.20*k));
    }
    rock.computeVertexNormals();
    rock.scale(w,r,w*.63).rotateY(R(key+42)*6.28).translate(x,top-.035,z);
    draft.add('limestone',rock,C('#827e6d').lerp(C('#565f4f'),R(key+17)*.65),null,.042);
    stones++;continue;
   }
   if([[spread,0],[-spread,0],[0,spread],[0,-spread]].some(([dx,dz])=>support(x+dx,z+dz)===null))continue;
   for(let j=0;j<15;j++){
    const k=key+j*593,A=j*2.4+R(k+3),dx=Math.cos(A),dz=Math.sin(A);
    const H=h*(.39+.61*R(k+4)),w=.016+.027*R(k+6),bow=spread*(.46+.60*R(k+8)),bark=C('#51573a').lerp(C('#a29c69'),R(k+14)*.8);
    const v=[];
    for(let n=0;n<5;n++){
     const f=n/4,b=bow*f**1.61,wy=H*(1.2*f-.19*f**3),W=w*(1-.95*f**1.43);
     v.push([x+dx*b-dz*W,top+wy,z+dz*b+dx*W],[x+dx*b+dz*W,top+wy,z+dz*b-dx*W]);
    }
    for(let n=0;n<8;n+=2)for(const m of [n,n+1,n+2,n+1,n+3,n+2]){
     grass.push(...v[m]);tones.push(...bark.clone().lerp(root,Math.max(0,1-Math.floor(m/2)/3)*.49).toArray());
    }
   }
   tufts++;
  }
  if(patches<250||stones<5||tufts<30)throw Error('Insufficient supported rainbank: '+[p.name,patches,stones,tufts]);
  receipts.push({name:p.name,patches,stones,tufts,maxRise});
 }
 const surface=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(position,3))
   .setAttribute('color',new T.Float32BufferAttribute(color,3)).setAttribute('bankBlend',new T.Float32BufferAttribute(blend,1)).setIndex(indices);
 surface.computeVertexNormals();
 const bank=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,transparent:true,depthWrite:false});
 bank.onBeforeCompile=s=>{
  s.vertexShader='attribute float bankBlend; varying float vBank;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vBank=bankBlend;');
  s.fragmentShader='varying float vBank;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','diffuseColor.a *= smoothstep(.04,.80,vBank);\n #include <alphatest_fragment>');
 };
 bank.customProgramCacheKey=()=>'fitted-rainbank-v1';
 const mesh=new T.Mesh(surface,bank);mesh.name='Feathered meadow bank';mesh.receiveShadow=true;g.add(mesh);
 const arrows=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(grass,3)).setAttribute('color',new T.Float32BufferAttribute(tones,3));
 arrows.computeVertexNormals();
 const plants=new T.Mesh(arrows,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}));plants.name='Curved rainbank sedges';plants.receiveShadow=true;g.add(plants);
 const drafted=draft.attach(g);scene.add(g);
 return {banks:receipts,triangles:indices.length/3+grass.length/9+(drafted.limestone??0),testRoadMeshes:sources.length,terrainChanged:false,collisionChanged:false};
}

export function wearWestEntrance(scene){
 const replacements=new Map();let slots=0;
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||o.material.transparent)return;
  if(!/^ZIP_.*(Main_Street_measured_section|West_Gate_exterior_approach)|^source_ground_plane_and_added_circulation_4$/.test(o.name)&&
     !/^West Gate wheel-worn limestone carriageway/.test(o.parent?.name??''))return;
  const old=o.material;
  if(!replacements.has(old)){
   const m=old.clone(),key=old.customProgramCacheKey();
   m.customProgramCacheKey=()=> 'west-entrance-wheel-traffic-v1/'+key;
   m.onBeforeCompile=(s,renderer)=>{
    old.onBeforeCompile(s,renderer);
    s.vertexShader='varying vec3 arrivalLocation;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
      '#include <worldpos_vertex>\n arrivalLocation=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='varying vec3 arrivalLocation;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>', `
     #include <roughnessmap_fragment>
     {
      vec2 p=arrivalLocation.xz;
      float span=max(length(dFdx(p)),length(dFdy(p)));
      float domain=smoothstep(-151.,-145.,p.x)*(1.-smoothstep(-114.,-107.,p.x))*(1.-smoothstep(5.7,6.25,abs(p.y)))*(1.-smoothstep(.184,.28,arrivalLocation.y));
      float a=abs(p.y-.24*sin(p.x*.169)-.086*cos(p.x*.95));
      float use=(1.-smoothstep(.24,.89,abs(a-1.46)))*(.64+.25*sin(p.x*.79+p.y*.52)+.11*cos(p.x*2.67-p.y));
      float margin=smoothstep(3.31,4.73,a), runoff=(1.-smoothstep(.15,.47,abs(a-4.48)))*(.51+.43*sin(p.x*.63+p.y));
      float fade=1.-smoothstep(.019,.087,span);
      float grit=sin(p.x*138.1+sin(p.y*166.2))*cos(p.y*143.5+sin(p.x*112.2))*fade;
      float damp=smoothstep(.07,.84,.47+.28*sin(p.x*.48+p.y*.38)+.25*cos(p.x*.78-p.y*1.37));
      vec3 base=diffuseColor.rgb;
      vec3 worn=base*mix(vec3(.96,.938,.899),vec3(.715,.739,.697),.43*margin+.33*use+.22*damp+.27*runoff);
      diffuseColor.rgb=mix(base,worn*(1.+.058*grit),domain);
      roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor-.128*use-.12*runoff+.045*grit,.55,1.),domain);
     }`);
   };
   replacements.set(old,m);
  }
  o.material=replacements.get(old);slots++;
 });
 if(!slots)throw Error('West entrance ground surfaces missing');
 return {slots,worldX:[-151,-107],geometryChanged:false};
}
