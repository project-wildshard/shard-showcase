import * as T from 'three';

const W=2048,H=1024,L=45.6,D=5,WEST=-22.2;
const rand=n=>{const v=Math.sin(n*111.572+.381)*43758.5453;return v-Math.floor(v)};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const xpx=x=>x*W/L,ypx=z=>z*H/D;
const tint=(c,k)=>'rgb('+c.map(v=>Math.floor(clamp(v*k,0,255))).join(',')+')';
const noise=(x,z)=>.57*Math.sin(x*1.75+z*19)+.27*Math.sin(x*5.1+z*47.1)+.16*Math.cos(x*13.2-z*36);
function curve(ctx,poly,center,k){
 const p=poly.map(([x,z])=>[xpx(lerp(center[0],x,k)),ypx(lerp(center[1],z,k))]);
 const corners=p.length;
 function move(from,to,t,move=false){const x=lerp(from[0],to[0],t),y=lerp(from[1],to[1],t);ctx[move?'moveTo':'lineTo'](x,y);}
 ctx.beginPath();move(p[corners-1],p[0],.83,true);
 for(let i=0;i<corners;i++){
  const a=p[i],b=p[(i+1)%corners];
  ctx.quadraticCurveTo(a[0],a[1],lerp(a[0],b[0],.19),lerp(a[1],b[1],.19));move(a,b,.83);
 }
 ctx.closePath();
}
function surface(){
 const canvas=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d',{alpha:false});};
 const albedo=canvas(),relief=canvas();
 albedo.fillStyle='#4f4a3b';albedo.fillRect(0,0,W,H);
 relief.fillStyle='#555';relief.fillRect(0,0,W,H);
 const rows=[];
 let z=0;
 // Nonuniform lane headings boundary positions are shared by adjacent courses.
 for(let j=0;z<D-.02;j++){rows.push(z);z=Math.min(D,z+.21+rand(j*18+1)*.106);}
 rows.push(D);
 const bytes=['#3f3a2e','#4a4638','#535044'];
 const chalk=[[114,111,98],[124,121,108],[131,125,110],[104,108,101],[110,109,100],
              [123,117,101],[108,111,106],[118,115,104],[127,123,115]];
 function edge(x,j){
   const iz=rows[j],t=iz/D;
   return iz+.054*Math.sin(Math.PI*t)*Math.sin(x*.53+j*.26)+.012*noise(x,iz);
 }
 let stoneCount=0,specks=0;
 for(let j=0;j<rows.length-1;j++){
  let l=-.45+.17*rand(j*37);
  for(let i=0;l<L+.35;i++){
   const k=i*73+j*169,r=l+.24+rand(k*71)*.19+(.10*(rand(k+41)>.88));
   const drift=.069*(rand(k*17+4)-.5);
   const bump=.019*(rand(k*13)-.5);
   const poly=[[l,edge(l,j)],[r,edge(r,j)],[r+drift,edge(r,j+1)+bump],[l+drift,edge(l,j+1)-bump]];
   const center=[(l+r+drift)/2,(rows[j]+rows[j+1])/2],xx=WEST+center[0],zz=center[1]-D/2;
   // The old wheel lines have smoother crowns. Brown seam earth, masonry
   // crumbs and muted lichen hug the shoulder rather than repeating the lane.
   const wheel=Math.exp(-(((zz-.92-.12*Math.sin(xx*.13))/.22)**2))+.76*Math.exp(-(((zz+.84-.07*Math.cos(xx*.21))/.23)**2));
   const side=clamp((Math.abs(zz)-1.56)/.62+.12*noise(center[0],center[1]));
   const corner=Math.exp(-(((xx-10.2)/3.8)**2))*Math.exp(-(((zz+1.56)/.73)**2));
   const wet=clamp(.32*side+.31*corner+noise(center[0]*.3,center[1]*.3)*.13);
   const material=chalk[Math.floor(rand(k+63)*chalk.length)];
   const color=material.map((v,m)=>Math.floor(v*(1+wheel*.048)+[14,-2,-16][m]*(side*.24+corner*.56)));
   const held=.945-(side*.065)+.04*rand(19+k),drop=1.-wet*.18;
   curve(albedo,poly,center,held+.026);
   albedo.fillStyle=tint(color,.79*drop);albedo.fill();
   curve(albedo,poly,center,held);
   const lo=xpx(l),hi=xpx(r),py=ypx(center[1]),height=ypx((rows[j+1]-rows[j])*.43);
   const fade=albedo.createLinearGradient(lo,py-height,hi,py+height);
   fade.addColorStop(0,tint(color,drop*(1.04+rand(k+217)*.08)));
   fade.addColorStop(.44,tint(color,drop));fade.addColorStop(1,tint(color,drop*.925));
   albedo.fillStyle=fade;albedo.fill();
   albedo.save();albedo.clip();
   for(let s=0;s<17;s++){
    const q=k+s*43;albedo.globalAlpha=(.12+.18*rand(q+9))*(1-.48*wheel);
    albedo.fillStyle=s%3?'#3e423b':'#d3c2a5';
    const x=lo+(hi-lo)*rand(q+11),y=py+height*(2*rand(q+5)-1);
    albedo.fillRect(x,y,.47+rand(q+1)*2.8,.48+rand(q+6)*2.2);specks++;
   }
   const crack=rand(k*11+12);
   if(crack>.92&&wheel<.65){
    albedo.globalAlpha=.25;albedo.strokeStyle='#433d31';albedo.lineWidth=.74;
    albedo.beginPath();albedo.moveTo(lo,py+(crack-.95)*height);
    albedo.lineTo(lo+(hi-lo)*.34,py-height*.37);albedo.lineTo(lo+(hi-lo)*.53,py+height*.18);
    albedo.lineTo(hi,py-height*.16);albedo.stroke();
   }
   albedo.restore();
   for(let ring=0;ring<3;ring++){
    curve(relief,poly,center,held-(ring*.033));
    const Y=Math.round(125+ring*(28-wheel*4)+rand(k+7)*19);
    relief.fillStyle='rgb('+Y+','+Y+','+Y+')';relief.fill();
   }
   stoneCount++;l=r;
  }
 }
 // Surface residues are located in worldspace, principally beside the
 // planted terrace and drains. Never paint over a grille.
 for(let i=0;i<5300;i++){
  const x=rand(i*39+14)*L,z=rand(i*93+29)*D,zz=z-D/2;
  if(Math.abs(zz)<1.6||Math.abs(zz)>2.46)continue;
  const apron=Math.exp(-((((x+WEST)-10.15)/4.05)**2));
  if(rand(i*31+1)>.17+apron*.46)continue;
  const q=rand(i*13+6),d=.55+rand(i*33+9)*2.95;
  albedo.globalAlpha=.09+.31*q;albedo.fillStyle=bytes[i%bytes.length];
  albedo.fillRect(xpx(x),ypx(z),d,d*.76);specks++;
 }
 albedo.globalAlpha=1;
 const tex=(src,color)=>{
  const t=new T.CanvasTexture(src.canvas);
  t.colorSpace=color?T.SRGBColorSpace:T.NoColorSpace;
  t.anisotropy=4;return t;
 };
 return {skin:tex(albedo,true),grain:tex(relief,false),stoneCount,specks};
}
export function fitSluiceRoad(mesh){
 const {skin,grain,stoneCount,specks}=surface();
 const uv=mesh.geometry.attributes.uv;
 const p=mesh.geometry.attributes.position;
 for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/L+.5,p.getY(i)/D+.5);
 mesh.material.map.dispose();mesh.material.bumpMap.dispose();
 mesh.material.map=skin;mesh.material.bumpMap=grain;
 mesh.material.bumpScale=.0095;mesh.material.roughness=.98;
 mesh.material.customProgramCacheKey=()=> 'sluice-road-powder-fitted-2';
 mesh.material.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 vRoad;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vRoad=position.xy;');
  s.fragmentShader=`varying vec2 vRoad;
float roadHash(vec2 p){return fract(sin(dot(p,vec2(73.531,41.27)))*43758.543);}
float roadGrit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(roadHash(i),roadHash(i+vec2(1.,0.)),f.x),mix(roadHash(i+vec2(0.,1.)),roadHash(i+vec2(1.,1.)),f.x),f.y);}
`+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 p=vRoad;
    float shoulder=smoothstep(1.12,2.08,abs(p.y+.10*sin(p.x*1.12)));
    float u=(p.x-9.61)/2.9;
    float runoff=exp(-u*u)*smoothstep(.91,2.09,p.y);
    float dust=roadGrit(p*vec2(3.8,6.6));
    float mineral=roadGrit(p*vec2(87.,108.));
    float fine=1.-smoothstep(.004,.02,max(length(dFdx(p)),length(dFdy(p))));
    float m=.22*shoulder+.21*runoff;
    diffuseColor.rgb*=mix(vec3(.84,.87,.89),vec3(1.08,1.056,.994),dust);
    diffuseColor.rgb*=1.+(mineral-.5)*.19*fine;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.91,.91,.76),m);
 `);
 };
 mesh.material.needsUpdate=true;
 mesh.name='Sluice fitted road surface';
 return {width:D,length:L,stones:stoneCount,specks,noCameraOrFloorChange:true,texture:[W,H]};
}
