import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const R=k=>{const p=Math.sin(k*97.341+.692)*32571.935;return p-Math.floor(p);};
const C=s=>new T.Color(s);
const walks=[
 {id:'west lime promenade',x:-131.36,z0:-47.55,z1:-17.25,side:-1,seed:37,pace:1.96,tone:['#9e937b','#8c866e','#a69b80','#86816c']},
 {id:'east quarry footway',x:-5.16,z0:13.55,z1:36.85,side:1,seed:89,pace:1.55,tone:['#aa9f89','#a29880','#8e8d79','#b4a993']}
];
const centre=(r,z)=>r.x+.32*Math.sin((z-r.z0)*.19)+.13*Math.sin((z-r.z0)*.59);
function stone(local,d,kind,p,value,ridge){
 const heights=p.map(([x,z])=>local(x,z));
 if(heights.some(y=>y===null)||Math.max(...heights)-Math.min(...heights)>.070)return null;
 const centre=p.reduce((a,[x,z])=>[a[0]+x/p.length,a[1]+z/p.length],[0,0]);
 const n=p.length,verts=[],indices=[];
 for(let j=0;j<2;j++)for(const [i,[x,z]] of p.entries()){
  verts.push(j?x*.95+centre[0]*.05:x,heights[i]+(j?ridge:.004),j?z*.955+centre[1]*.045:z);
 }
 for(let i=1;i<n-1;i++)indices.push(n,n+i+1,n+i);
 for(let i=0;i<n;i++){const e=(i+1)%n;indices.push(i,i+n,e,e,i+n,e+n);}
 d.add(kind,surf(verts,indices),value,null,.021);return heights;
}
function poly(x0,x1,z0,z1,s){
 const n=.043+.054*R(s),w=Math.min(n,(x1-x0)*.18),k=.018+.023*R(s+15);
 return [[x0+w,z0],[x1-k,z0+.019],[x1,z0+.088],[x1-k,z1-.045],[x1-w,z1],[x0+k,z1-.014],[x0,z1-.098],[x0+k,z0+.064]];
}
function tufts(d,x,y,z,h,k,c){
 const p=[],idx=[];
 for(let j=0;j<7;j++){
  const a=j*2.39996+R(k+j*37),vx=Math.cos(a),vz=Math.sin(a),sz=h*(.51+.61*R(k+j*57)),w=.018+.025*R(k+j*3),lean=sz*(.23+.44*R(k+j*87));
  const i=p.length/3;
  p.push(x-vz*w,y,z+vx*w,x+vz*w,y,z-vx*w,x+vx*lean*.47,y+sz*.57,z+vz*lean*.47,x+vx*lean,y+sz,z+vz*lean);
  idx.push(i,i+1,i+2,i+1,i+3,i+2,i,i+2,i+3,i+2,i+1,i,i+2,i+3,i+1,i+3,i+2,i);
 }
 d.add('bed',surf(p,idx),c);
}
function bankFinish(base){
 const cache=new Map();let mesh=0;
 base.traverse(o=>{
  const m=o.material;
  if(!o.isMesh||!m||!/^meadow|^w0b sand|^w0b trim|^zip ground|^zip grass/i.test(m.name))return;
  if(!cache.has(m)){
   const c=m.clone(),prior=m.onBeforeCompile.bind(m);
   c.name=m.name+' · curtain footway edge';c.customProgramCacheKey=()=> 'curtain-walk-w74/'+m.customProgramCacheKey();
   c.onBeforeCompile=(s,r)=>{
    prior(s,r);
    s.vertexShader='varying vec3 ww74;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nww74=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=`
    varying vec3 ww74;
    float w74Hash(vec2 p){p=fract(p*vec2(.1073,.12361));p+=dot(p,p.yx+28.2);return fract((p.x+p.y)*p.x);}
    float w74Noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(w74Hash(i),w74Hash(i+vec2(1.,0.)),u.x),mix(w74Hash(i+vec2(0.,1.)),w74Hash(i+1.),u.x),u.y);}
    `+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     {
      vec2 p=ww74.xz;
      float mask=0., shoulder=0.;
      ${walks.map(o=>`{
       float z=p.y-(${o.z0.toFixed(2)}),x=${o.x.toFixed(3)}+.32*sin(z*.19)+.13*sin(z*.59),d=abs(p.x-x);
       float l=smoothstep(-1.8,.2,z)*(1.-smoothstep(${(o.z1-o.z0-.63).toFixed(2)},${(o.z1-o.z0+2.25).toFixed(2)},z));
       float warble=d+.37*(w74Noise(p*.57)-.5);
       float local=l*(1.-smoothstep(2.2,4.33,warble));
       mask=max(mask,local);
       shoulder=max(shoulder,l*(1.-smoothstep(1.05,2.47,warble)));
      }`).join('')}
      float lo=w74Noise(p*.43),mid=w74Noise(p*4.4),fine=w74Noise(p*32.)*(1.-smoothstep(.017,.084,max(length(dFdx(p)),length(dFdy(p)))));
      vec3 dirt=mix(vec3(.25,.227,.157),vec3(.423,.362,.271),.56*lo+.44*mid);
      vec3 verge=mix(vec3(.181,.192,.096),vec3(.271,.266,.155),lo*.62+mid*.38);
      vec3 substrate=mix(verge,dirt,shoulder)*(.86+.21*fine+.14*mid);
      diffuseColor.rgb=mix(diffuseColor.rgb,substrate,mask*(1.-smoothstep(.111,.27,ww74.y)));
     }
    `);
   };
   cache.set(m,c);
  }
  o.material=cache.get(m);mesh++;
 });
 return {groundSurfaces:mesh,variants:cache.size};
}
export function joinExteriorWallWalks({scene,base,floorY}){
 const d=drafter(),records=[],guard=[];
 const green=['#68724a','#7d8055','#828455','#9d9160'].map(C);
 for(const r of walks){
  const palette=r.tone.map(C),west=r.side===-1;
  const local=(x,z)=>{
   if(z<r.z0-.16||z>r.z1+.15||Math.abs(z)<12.95||x>(west?-129.38:-.92)||x<(west?-136:-7.30))return null;
   const y=floorY(x,z);return y!==null&&y>=-.141&&y<=.139?y:null;
  };
  let made=0,shoulder=0,reeds=0,rejected=0,maxRaise=0,walkRows=0;
  for(let j=0,z=r.z0;z<r.z1-.18;j++){
   const seed=r.seed*1867+j*103,q=Math.min(r.z1,z+.31+.25*R(seed)),zc=(z+q)*.5,x=centre(r,zc);
   const edge=.44+.56*Math.min(1,(zc-r.z0)/2.0,(r.z1-zc)/2.75);
   const half=r.pace*edge*.5;
   const cuts=[-half,-half*.398+(j%2?.105:-.039),half*.391+(j%2?.145:-.090),half];
   let fit=0;
   for(let k=0;k<3;k++){
    const a=x+cuts[k]+.012,b=x+cuts[k+1]-.012,c=[z+.015,q-.018],raise=.017+.015*R(seed+k*57);
    const corners=poly(a,b,c[0],c[1],seed+k*7);
    if(stone(local,d,'road',corners,palette[Math.floor(R(seed+k*327)*4)].clone().multiplyScalar(.83+.25*R(seed+53+k)),raise)){
     made++;fit++;maxRaise=Math.max(maxRaise,raise);
    }else rejected++;
   }
   if(fit===3)walkRows++;
   if(j%2===0)for(const side of [-1,1]){
    const p=x+side*(half+.10+.16*R(seed+side)),w=.095+.167*R(seed+84*side);
    if(stone(local,d,'limestone',poly(p-w*.5,p+w*.5,z+.02,q-.029,seed+9),palette[2].clone().multiplyScalar(.70+.28*R(seed+66*side)),.038)){
     shoulder++;
    }
   }
   if(j%3===0)for(const factor of [-.75,0,.75]){
    const y=local(x+half*factor,zc);
    if(y!==null)guard.push([x+half*factor,y,zc]);
   }
   z=q;
  }
  for(let j=0;j<80;j++){
   const s=r.seed*81+j*113,z=r.z0+.30+(r.z1-r.z0-.6)*R(s),x=centre(r,z)+r.side*(1.25+1.25*R(s+51)),y=local(x,z);
   if(y!==null){tufts(d,x,y-.020,z,.11+.26*R(s+61),s,green[Math.floor(R(s+87)*4)]);reeds++;}
  }
  if(made<75||walkRows<31)throw Error('Not a supported continuous wall walk: '+JSON.stringify({id:r.id,made,walkRows,rejected}));
  records.push({id:r.id,length:r.z1-r.z0,walkRows,fitted:made,shoulder,reeds,rejected,maxRaise,protectedGateOffset:Math.min(Math.abs(r.z0),Math.abs(r.z1))});
 }
 const root=new T.Group();root.name='Outer west promenade and East Gate footway';
 const batches=d.attach(root);scene.add(root);
 return {walks:records,localFloorChecks:guard.length,transitionIntoOriginalOpenGround:true,visualOnly:true,collidersChanged:false,batches,bankFinish:bankFinish(base)};
}
