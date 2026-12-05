import * as T from 'three';
export const oakSeat=Object.freeze([26.95,-5.37]);
const random=i=>{const u=Math.sin(i*73.399+.26)*35796.462;return u-Math.floor(u);};
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function rootCourses(floor){
 const roots=[];
 const angles=[.37,1.40,2.53,3.64,4.48,5.56],lengths=[1.15,.87,1.28,1.30,1.45,1.02];
 for(let i=0;i<angles.length;i++){
  const a=angles[i],l=lengths[i],pts=[],radii=[],ground=[];
  for(let j=0;j<=8;j++){
   const t=j/8,r=.13+t*l,arc=a+(random(i*23+2)-.5)*.72*t+Math.sin(t*Math.PI)*.08;
   const x=oakSeat[0]+r*Math.cos(arc),z=oakSeat[1]+r*Math.sin(arc);
   const base=floor(x,z);
   if(base===undefined){if(j<5)throw Error('Root missing bed '+x+' '+z);break;}
   const y=base+.177*Math.pow(1-t,2)-.027*t+.008*Math.sin(t*9+i)*Math.sin(t*Math.PI);
   pts.push(V(x,y,z));ground.push(base);
   radii.push(Math.max(.011,.02+(.13+.052*random(i+9))*Math.pow(1-t,1.45)));
  }
  if(pts.length<6)throw Error('Surface root leaves planter');
  const n=pts.length-1;
  pts[n].y=ground[n]-.029;
  radii[n]=.013;
  roots.push({pts,radii,ground});
 }
 return roots;
}
function sweep(pts,radii){
 const pos=[],tri=[],sides=9;
 for(let i=0;i<pts.length;i++){
  const axis=pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(i-1,0)]).normalize();
  const side=new T.Vector3().crossVectors(axis,V(0,1,0)).normalize();
  const vertical=new T.Vector3().crossVectors(side,axis).normalize();
  for(let j=0;j<sides;j++){
   const a=j/sides*Math.PI*2;
   const r=radii[i]*(.93+.13*random(i+36*j));
   const p=pts[i].clone().addScaledVector(side,r*Math.cos(a)).addScaledVector(vertical,.67*r*Math.sin(a));
   pos.push(...p.toArray());
   if(i){
    const x=(i-1)*sides+j,y=(i-1)*sides+(j+1)%sides;
    tri.push(x,x+sides,y,y,x+sides,y+sides);
   }
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setIndex(tri);geo.computeVertexNormals();return geo;
}
export function seatOakRootGeometry(floor){
 return rootCourses(floor).map(({pts,radii,ground})=>({
   g:sweep(pts,radii),stations:pts.map((p,i)=>[...p.toArray(),ground[i]])
 }));
}
export function plantingDirt(source){
 const m=source.clone();
 m.name='Damp loam and moss under the Rook terrace oak';
 m.customProgramCacheKey=()=> 'sluice-bed-loam/1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 bedP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n bedP=position;');
  s.fragmentShader=`
   varying vec3 bedP;
   float bedHash(vec2 p){p=fract(p*vec2(.1031,.1115));p+=dot(p,p.yx+32.73);return fract(p.x*p.y);}
   float bedN(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(bedHash(i),bedHash(i+vec2(1,0)),f.x),mix(bedHash(i+vec2(0,1)),bedHash(i+vec2(1,1)),f.x),f.y);
   }
   vec3 bedBump(vec3 at,vec3 n,float h){
    vec3 x=dFdx(at),y=dFdy(at),a=cross(y,n),b=cross(n,x);
    float det=dot(x,a);
    return normalize(abs(det)*n-sign(det)*(dFdx(h)*a+dFdy(h)*b));
   }
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=bedP.xz;
   float large=bedN(p*1.12),mid=bedN(p*7.3),crumb=bedN(p*56.4+mid*.17);
   float fine=bedN(p*179.7);
   float distanceToSeat=length((p-vec2(26.95,-5.37))*vec2(.93,1.10));
   float wet=1.-smoothstep(.18,1.55,distanceToSeat+.40*(large-.5));
   float moss=smoothstep(.42,.71,.66*large+.31*mid+.12*wet);
   float chip=smoothstep(.74,.92,crumb)*smoothstep(.22,.58,mid);
   float lod=1.-smoothstep(.006,.043,max(length(dFdx(p)),length(dFdy(p))));
   vec3 loam=mix(vec3(.116,.096,.070),vec3(.205,.165,.109),large);
   vec3 turf=mix(vec3(.067,.091,.044),vec3(.137,.157,.074),mid);
   diffuseColor.rgb=mix(loam,turf,moss*(.69+.23*crumb))*(.81+.31*mid+.10*lod*fine)*(1.-.28*wet)+vec3(.046,.037,.021)*chip;
   float bedH=(mid-.50)*.007+(crumb-.50)*.0025*lod+chip*.002;
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   normal=bedBump(-vViewPosition,normal,bedH);
  `);
 };
 return m;
}
