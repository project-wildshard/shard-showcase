import {groundAtWalk,mix,clip} from './world.mjs';
export const iceGallery={x:-17047,z:15822,yaw:Math.PI*5/8,length:132};
const {x,z,yaw,length}=iceGallery,fw=Math.sin(yaw),fz=Math.cos(yaw);
export function iceWorld(u,s){return {x:x+u*fz+s*fw,z:z-u*fw+s*fz};}
export function iceLocal(X,Z){const dx=X-x,dz=Z-z;return {u:dx*fz-dz*fw,s:dx*fw+dz*fz};}
const head=iceWorld(0,length);
export const grade=[groundAtWalk(x,z)-.13,groundAtWalk(head.x,head.z)-.13];
export function iceBed(s){return mix(grade[0],grade[1],clip(s/length))+.048*Math.sin(Math.PI*clip(s/length)*5);}
export const galleryCurve=s=>.54*Math.sin(s*.081)+.29*Math.sin(s*.199);
export const galleryWidth=s=>4.17+.63*Math.sin(s*.129)+.34*Math.cos(s*.233);
export const galleryRoof=s=>5.86+.74*Math.sin(s*.111+.5)+.31*Math.cos(s*.217);
export const iceApproach={...iceWorld(0,-15.4),yaw,pitch:.018};
export const iceVista={...iceWorld(-.64,61.1),yaw:yaw+.14,pitch:.061};
export const iceExit={...iceWorld(0,151.4),yaw:yaw-Math.PI,pitch:-.055};
export const canEmerge=(s)=>s>length+8;
export function eligibleBelowIce(pos,spatial){
 const {u,s}=spatial??iceLocal(pos.x,pos.z);
 return s>=-8.0&&s<=length+8.0&&Math.abs(u-galleryCurve(s))<galleryWidth(s)*.91&&pos.y<iceBed(s)+2.72;
}
export function iceFloorFor(x,z,ground,yBefore){
 const q=iceLocal(x,z);
 if(eligibleBelowIce({x,z,y:yBefore},q)){
  const r=clip(Math.min((q.s+8)/8,(length+8-q.s)/8)),bias=r*r*(3.-2.*r);
  return mix(ground,iceBed(q.s),bias);
 }
 return ground;
}
export function icePlayerAllowed(pos,x,z){
 const a=iceLocal(pos.x,pos.z),b=iceLocal(x,z);
 if(!eligibleBelowIce(pos,a)||b.s<-2.9||b.s>length+2.9)return true;
 return Math.abs(b.u-galleryCurve(b.s))<galleryWidth(b.s)*.89;
}
export const inIceGallery=pos=>{
 const p=iceLocal(pos.x,pos.z);return p.s>10&&p.s<length-10&&eligibleBelowIce(pos,p);
};

export function iceSurfaceCut(x,z,y){
 if(Math.abs(x-iceGallery.x)>150||Math.abs(z-iceGallery.z)>90)return false;
 const {u,s}=iceLocal(x,z);
 if(s<-4.35||s>iceGallery.length+4.35)return false;
 const h=(y-iceBed(s))/galleryRoof(s);
 return h>-.18&&((u-galleryCurve(s))/galleryWidth(s))**2+h*h<1.009;
}

export function terrainIcePortals(material){
 const prior=material.onBeforeCompile.bind(material),key=material.customProgramCacheKey.bind(material);
 const a=fw.toFixed(9),b=fz.toFixed(9),f0=grade[0].toFixed(6),f1=grade[1].toFixed(6);
 material.onBeforeCompile=shader=>{
  prior(shader);
  shader.fragmentShader=shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
   #include <clipping_planes_fragment>
   {
    vec2 p=pFrontier.xz-vec2(${x.toFixed(1)},${z.toFixed(1)});
    float d=p.x*${a}+p.y*(${b});
    if(d>-4.35&&d<${(length+4.35).toFixed(2)}){
     float u=p.x*(${b})-p.y*${a};
     float bend=.54*sin(d*.081)+.29*sin(d*.199);
     float w=4.17+.63*sin(d*.129)+.34*cos(d*.233);
     float t=clamp(d/${length.toFixed(1)},0.,1.);
     float bed=mix(${f0},${f1},t)+.048*sin(t*15.70796327);
     float ceiling=5.86+.74*sin(d*.111+.5)+.31*cos(d*.217);
     float y=(pFrontier.y-bed)/ceiling;
     float shape=pow(abs((u-bend)/w),2.)+y*y;
     if(y>-.18&&shape<1.009)discard;
    }
   }
  `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   {
    vec2 p=pFrontier.xz-vec2(${x.toFixed(1)},${z.toFixed(1)});
    if(abs(p.x)<177.&&abs(p.y)<132.){
     float s=p.x*${a}+p.y*(${b}),u=p.x*(${b})-p.y*${a};
     float nearPortal=min(abs(s+10.),abs(s-${(length+15).toFixed(1)}));
     float flank=abs(u+sin(s*.11)*2.8);
     float glacial=(1.-smoothstep(13.,61.,nearPortal))*(1.-smoothstep(7.,35.,flank));
     float f=lsN(vec2(s*.14,u*.52)),ridge=lsN(vec2(s*.239,u*.247));
     float coat=glacial*smoothstep(.25,.67,ridge+f*.29);
     vec3 frost=mix(vec3(.27,.39,.46),vec3(.54,.67,.71),f*.81);
     diffuseColor.rgb=mix(diffuseColor.rgb,frost,coat*.65);
     roughnessFactor=mix(roughnessFactor,.54+.19*f,coat);
    }
   }
  `);
 };
 material.customProgramCacheKey=()=>key()+':highfold-ice-portal2';
 return material;
}
