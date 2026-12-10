import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const runs=[
 {name:'north cooper verge',z:-60,normal:-1,x0:-84,x1:-69,seed:37},
 {name:'north upper curtain',z:-60,normal:-1,x0:-67.7,x1:-47.2,seed:157},
 {name:'south linen verge',z:60,normal:1,x0:-124.7,x1:-116.3,seed:223},
 {name:'south gate west return',z:60,normal:1,x0:-114.6,x1:-104.2,seed:359},
 {name:'south gallery return',z:60,normal:1,x0:-85.0,x1:-74.1,seed:443}
];
const V=(x,y,z)=>new T.Vector3(x,y,z),C=s=>new T.Color(s);
const R=k=>{const v=Math.sin(k*81.773+.576)*43758.5453;return v-Math.floor(v);};
const line=(r,x)=>r.z+r.normal*(2.24+.26*Math.sin((x-r.x0)*.39+r.seed)+.138*Math.cos((x-r.x0)*.95));
const baseMaterial=m=>String(m?.name??'').split(' · ')[0];
const terrain=/^(meadow|grass|field|range land (grass|palegrass)|climb earth)$/i;
const seasonal=[
 ['#776f50','#575a3e','#96956c','#696e46'],
 ['#82754f','#65684b','#9b9369','#747b49']
].map(p=>p.map(C));

function soil(base){
 const cached=new Map();let count=0;
 base.traverse(o=>{
  const m=o.material;if(!o.isMesh||!terrain.test(baseMaterial(m)))return;
  if(!cached.has(m)){
   const c=m.clone(),prev=m.onBeforeCompile.bind(m);
   c.name=m.name+' · curtain drain verge';
   c.customProgramCacheKey=()=> 'w73-planted-curtain-bed-v1-'+m.customProgramCacheKey();
   c.onBeforeCompile=(s,r)=>{
    prev(s,r);
    s.vertexShader='varying vec3 wc73;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nwc73=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=`
    varying vec3 wc73;
    float w73Hash(vec2 p){p=fract(p*vec2(.1031,.1138));p+=dot(p,p.yx+37.3);return fract((p.x+p.y)*p.x);}
    float w73Noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(w73Hash(i),w73Hash(i+vec2(1.,0.)),u.x),mix(w73Hash(i+vec2(0.,1.)),w73Hash(i+1.),u.x),u.y);}
    `+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     {
      vec2 p=wc73.xz;
      float breaks=0., channel=0.;
      ${runs.map(({x0,x1,z,normal,seed})=>`
      {
       float d=(p.y-(${z.toFixed(2)}))*${normal.toFixed(2)},x=p.x-(${x0.toFixed(2)});
       float ends=smoothstep(-1.2,1.4,x)*(1.-smoothstep(${(x1-x0-.45).toFixed(2)},${(x1-x0+1.4).toFixed(2)},x));
       float lim=smoothstep(.50,1.23,d)*(1.-smoothstep(5.7,10.3,d));
       float u=2.24+.26*sin(x*.39+${seed.toFixed(2)})+.138*cos(x*.95);
       channel=max(channel,ends*(1.-smoothstep(.15,.62,abs(d-u))));
       breaks=max(breaks,ends*lim);
      }`).join('')}
      float low=w73Noise(p*.37),mid=w73Noise(p*2.8),tex=w73Noise(p*29.);
      float pix=max(length(dFdx(p)),length(dFdy(p)));
      tex*=1.-smoothstep(.015,.087,pix);
      vec3 bank=mix(vec3(.174,.171,.090),vec3(.341,.322,.200),low*.72+mid*.28);
      vec3 silt=mix(vec3(.131,.113,.073),vec3(.235,.204,.139),mid*.51+low*.49);
      vec3 tan=mix(bank,silt,channel*.82)*(.89+.37*tex+.11*mid);
      diffuseColor.rgb=mix(diffuseColor.rgb,tan,breaks*.98);
     }
    `);
   };
   cached.set(m,c);
  }
  o.material=cached.get(m);count++;
 });
 return {materialVariants:cached.size,groundMeshes:count};
}

function slab(x,y,z,w,d,h,k){
 const outline=[[-.49,-.31],[-.21,-.484],[.37,-.47],[.49,-.21],[.46,.37],[.12,.49],[-.38,.44],[-.49,.19]];
 const pts=[],idx=[];
 for(const [j,[v,s]] of [[0,1],[.61,1],[1,.76]].entries())for(const [i,[a,b]] of outline.entries()){
  pts.push(x+(a+.09*(R(k+i*9)-.5))*w*s,y+(v+.12*(R(k+i*27)-.5))*h,z+(b+.10*(R(k+i*23)-.5))*d*s);
  if(j){const e=(j-1)*8+i,f=(j-1)*8+(i+1)%8;idx.push(e,e+8,f,f,e+8,f+8);}
 }
 for(let i=1;i<7;i++)idx.push(16,17+i,16+i);
 return surf(pts,idx);
}

function shoots(d,x,y,z,root,seed,palette){
 const pts=[],indices=[];
 for(let i=0;i<8;i++){
  const a=i*2.39996+R(seed+i*17),ux=Math.cos(a),uz=Math.sin(a);
  const h=root*(.65+.51*R(seed+i*31)),w=root*(.04+.08*R(seed+i*19)),b=h*(.22+.27*R(seed+i*49));
  const cx=x+(R(seed+i*113)-.5)*root*.38,cz=z+(R(seed+i*31+1)-.5)*root*.38;
  const j=pts.length/3;
  pts.push(cx-uz*w,y,cz+ux*w,cx+uz*w,y,cz-ux*w,
   cx+ux*b*.55-uz*w*.78,y+h*.59,cz+uz*b*.55+ux*w*.78,
   cx+ux*b*.55+uz*w*.78,y+h*.59,cz+uz*b*.55-ux*w*.78,cx+ux*b,y+h,cz+uz*b);
  indices.push(j,j+1,j+2,j+1,j+3,j+2,j+2,j+3,j+4,j+2,j+1,j,j+2,j+3,j+1,j+4,j+3,j+2);
 }
 d.add('bed',surf(pts,indices),palette[Math.floor(R(seed+52)*4)]);
}
function shrubs(d,x,y,z,scale,seed,palette){
 const verts=[],indices=[];
 const p=V(x,y,z);
 for(let i=0;i<7;i++){
  const a=i*2.399963,b=.18+.43*R(seed+i*23),h=(.36+.46*R(seed+i*53))*scale;
  const c=p.clone().add(V(Math.cos(a)*scale*b,h,Math.sin(a)*scale*b));
  d.bar('oak',p.toArray(),c.toArray(),.018*scale,.022*scale,C('#514837'));
  for(let j=0;j<29;j++){
   const k=seed+i*173+j*67,g=j*2.39996,r=.37*scale*Math.sqrt(R(k));
   const ct=c.clone().add(V(Math.cos(g)*r,(R(k+25)-.50)*scale*.46,Math.sin(g)*r));
   const u=V(Math.cos(g),.21*(R(k+97)-.5),Math.sin(g)).multiplyScalar(scale*(.058+.09*R(k+133)));
   const v=V(-u.z,scale*.031,u.x).multiplyScalar(.62);
   const ribs=[ct.clone().sub(u),ct.clone().add(v),ct.clone().add(u),ct.clone().sub(v),ct.clone().add(V(0,.011*scale,0))];
   const n=verts.length/3;for(const p of ribs)verts.push(...p.toArray());
   for(let f=0;f<4;f++){const e=n+f,g=n+(f+1)%4,k=n+4;indices.push(e,g,k,k,g,e);}
  }
 }
 d.add('bed',surf(verts,indices),palette[Math.floor(R(seed+70)*4)].clone().multiplyScalar(.91+.15*R(seed)));
}

export function fitWallDrains({scene,base,floorY}){
 const d=drafter(),result=[],samples=[],guard=[];
 const safe=(x,z)=>Math.min(Math.abs(x+95),Math.abs(x+36))>8.4&&Math.abs(z)>60.7;
 const local=(x,z)=>{if(!safe(x,z))return null;const y=floorY(x,z);return y!==null&&y>-.13&&y<.124?y:null;};
 const ash=['#93846a','#a8987d','#8c836f','#7b7965','#b2a28a','#9f8d76'].map(C);
 for(const r of runs){
  let bank=0,rim=0,reed=0,bush=0,skipped=0;
  const green=seasonal[r.normal>0?1:0];
  for(let j=0,x=r.x0+.14;x<r.x1-.22;j++){
   const k=r.seed*5789+j*97,len=.27+.29*R(k),center=x+len*.5,main=line(r,center);
   for(const side of [-1,1]){
    const z=main+side*(.33+.08*R(k+17*side)),y=local(center,z);
    if(y===null){skipped++;continue;}
    d.add('limestone',slab(center,y-.036,z,len*.96,.19+.13*R(k+7*side),.105+.13*R(k+33*side),k+4*side),ash[Math.floor(R(k+123*side)*6)]);
    rim++;
    if(j%5===0)samples.push([center,y,z]);
   }
   if(j%3===0){
    const z=main+r.normal*(2.01+.9*(R(k+91)-.52)),y=local(center,z);
    if(y!==null){shoots(d,center,y-.011,z,.24+.31*R(k+141),k+196,green);reed++;}
   }
   x+=len;
  }
  for(let j=0;j<Math.floor((r.x1-r.x0)*4.6);j++){
   const k=r.seed*729+j*137,x=r.x0+.33+(r.x1-r.x0-.67)*R(k),distance=.79+3.9*R(k+3),z=line(r,x)+r.normal*distance,y=local(x,z);
   if(y===null)continue;
   if(j%13===0){shrubs(d,x,y-.025,z,.51+.31*R(k+65),k+63,green);bush++;}
   else if(j%3===0){shoots(d,x,y-.015,z,.19+.23*R(k+65),k,green);reed++;}
   else if(R(k+27)<.55){
    const q=.095+.34*R(k+31);
    d.add('limestone',slab(x,y-.044,z,q*1.43,q,.076+.14*R(k+8),k),ash[Math.floor(R(k+109)*6)].clone().multiplyScalar(.88));
    bank++;
   }
  }
  for(let j=0;j<=10;j++){
   const x=r.x0+(r.x1-r.x0)*j/10,z=r.z+r.normal*6.4,y=local(x,z);if(y!==null)guard.push([x,y,z]);
  }
  result.push({run:r.name,length:r.x1-r.x0,limitingGateOffset:Math.min(Math.abs(r.x0+95),Math.abs(r.x1+95),Math.abs(r.x0+36),Math.abs(r.x1+36)),rim,bank,reed,bush,skipped});
 }
 if(result.some(r=>r.rim<30)||guard.length<48)throw Error('Original wall drain floor support changed');
 const group=new T.Group();group.name='Stone drains and meadow banks outside the north and south curtain walls';
 const triangles=d.attach(group);scene.add(group);
 return {runs:result,originalExteriorSupport:guard.length,measuredRimSamples:samples,triangles,visualOnly:true,collidersChanged:false,soil:soil(base)};
}
