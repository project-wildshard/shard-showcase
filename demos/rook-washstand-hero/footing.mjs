import * as T from 'three';

// Chipped individual sandstone courses, in the bounds of the archived facing.
const hash=n=>{const d=Math.sin(n*38.726+1.97)*41413.967;return d-Math.floor(d);};
const slate=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.90});
slate.customProgramCacheKey=()=> 'rook-footing-stone-rough';
slate.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 vStonePos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvStonePos=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader=`
 varying vec3 vStonePos;
 float roughHash(vec2 p){p=fract(p*vec2(.103,.109));p+=dot(p,p.yx+17.11);return fract((p.x+p.y)*p.x);}
 float roughNoise(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(roughHash(i),roughHash(i+vec2(1,0)),a.x),mix(roughHash(i+vec2(0,1)),roughHash(i+1.),a.x),a.y);}
 `+s.fragmentShader;
 s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 p=vStonePos.xy;
 float large=roughNoise(p*vec2(17.,6.));
 float mottle=roughNoise(p*48.);
 float per=1.-smoothstep(.002,.012,max(length(dFdx(p)), length(dFdy(p))));
 float pit=smoothstep(.69,.88,roughNoise(p*167.))*per;
 float vein=(1.-smoothstep(.03,.1,abs(fract(p.y*24.+p.x*.54+roughNoise(p*vec2(4.,17.))*.76)-.43)))*smoothstep(.46,.65,large);
 float damp=(1.-smoothstep(.12,.44,vStonePos.y))*smoothstep(.29,.82,roughNoise(p*vec2(8.,3.)));
 diffuseColor.rgb*= (.87+.23*large+.11*mottle-.24*pit-.14*vein)*(1.-damp*.24);
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.74,.83,.66),damp*.62);
 `);
 s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 float relief=mottle*.00124+pit*-.00105+vein*-.00048;
 vec3 x=dFdx(-vViewPosition),y=dFdy(-vViewPosition),r=cross(y,normal),q=cross(normal,x);
 float det=dot(x,r);normal=normalize(abs(det)*normal-sign(det)*(dFdx(relief)*r+dFdy(relief)*q));
 `);
};
const stones=['#787466','#8e8069','#9b927b','#7d806d','#8f8a74'].map(c=>new T.Color(c));
const joint=new T.MeshStandardMaterial({color:'#4a493b',roughness:.94});
export function bedding(group,gap=0,eastGap=null){
 // The joint backing has the same lower bounds as the old stone curtain.
 if(gap>0){
  const width=(14.99-2*gap)/2;
  for(const side of [-1,1]){
   const lo=side>0?(eastGap??gap):gap, w=(14.99/2)-lo;
   const a=new T.Mesh(new T.BoxGeometry(eastGap===null?width:w,.515,.190),joint);
   a.position.set(side*(eastGap===null?(gap+width/2):(lo+w/2)),.292,.018);a.receiveShadow=true;group.add(a);
  }
  return;
 }
 const a=new T.Mesh(new T.BoxGeometry(14.99,.515,.190),joint);
 a.position.set(0,.292,.018);a.receiveShadow=true;group.add(a);
}
export function faceStone(g,w,h,d,x,y,z,index){
 const p=[],r=[],t=[],i=[];
 const base=stones[Math.floor(hash(index*29+15)*stones.length)];
 const rgb=k=>r.push(...base.toArray().map(c=>c*k));
 const n=24;
 const corner=.10+hash(index*14+221)*.12;
 // Rim width/height eroded locally; preserve original depth envelope.
 const spans=[[.94,.96,-.5],[.997,.98,.415],[.965,.94,.477],[.93,.91,.497],[.65,.66,.497]];
 for(let j=0;j<spans.length;j++){
  const [w0,h0,de]=spans[j];
  for(let k=0;k<=n;k++){
   const a=(k%n)*Math.PI*2/n,cs=Math.cos(a),ss=Math.sin(a);
   const wiggle=.984+.016*hash(index*57+k%n*1.97);
   const u=Math.sign(cs)*Math.abs(cs)**corner*wiggle,v=Math.sign(ss)*Math.abs(ss)**corner*wiggle;
   const cut=(k+index)%6===0?.032:0;
   const ax=x+w*.5*w0*u*(1-cut),ay=y+h*.5*h0*v*(1-cut),az=z+d*de-(j>=2?hash(index*51+k%n*2)*.0036:0);
   p.push(ax,ay,az);t.push(ax*.57,ay*.57);rgb((.92+.023*j)*(.93+.12*hash(index*17+k%n+j*36.13)));
   if(j&&k){const b=p.length/3-1,d=n+1;i.push(b-d-1,b-d,b-1,b-d,b,b-1);}
  }
 }
 const center=p.length/3;
 p.push(x,y,z+d*.48);t.push(x*.57,y*.57);rgb(.98+hash(index+43)*.15);
 for(let k=0;k<n;k++)i.push((spans.length-1)*(n+1)+k,(spans.length-1)*(n+1)+k+1,center);
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(t,2));
 geo.setAttribute('color',new T.Float32BufferAttribute(r,3));geo.setIndex(i);geo.computeVertexNormals();
 const o=new T.Mesh(geo,slate);
 o.castShadow=o.receiveShadow=true;g.add(o);
}
