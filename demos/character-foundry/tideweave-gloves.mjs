// Thin digit-mapped riding gloves: four staggered fingertip charts, then a
// separate root for the thumb. Contrast panels follow the palm and gussets.
export const TIDEWEAVE='tide-physician-tideweave-gloves';
export const TIDEWEAVE_COLOR=0x37353c;
const sm=(x,a,b)=>{let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const centers=[.026,.001,-.027,-.046];
export function tideweaveLane(y,z){
 if(z>.039&&y>-.067)return 4;
 return z>.014?0:z>-.014?1:z>-.037?2:3;
}
export function tideweaveMask(x,y,z,side,L,width,palm,neutralAxis=NaN){
 const p=y/L;
 // The sharp cut is only at the low wrist. Fingers, thumb webbing and the
 // whole palm are owned by the same skinned surface, with no fake sleeves.
 const wrist=Number.isFinite(neutralAxis)?(-.190*L-neutralAxis):(.023-p)*L;
 return Math.min(wrist,(palm-.22)*.115);
}
export function tideweaveRelief(x,y,z,side,L,width){
 const ty=y/L,tz=z/width,tx=x*side/width,lane=tideweaveLane(ty,tz);
 const c=lane===4?.051:centers[lane],fraction=sm(-ty,.039,.081);
 const fold=Math.exp(-(((ty+[.077,.086,.081,.062,.053][lane])/.006)**2))*
  (1-sm(Math.abs(tz-c),.012,.022))*sm(tx,-.015,.026)*fraction;
 const palm=Math.exp(-(((ty+.034)/.022)**2)-(((tz+.010)/.034)**2))*(1-sm(tx,-.026,.006));
 return .00087+.00062*fold+.00066*palm;
}
export function tideweaveMaterial(m,L,width){
 const original=m.onBeforeCompile,key=m.customProgramCacheKey.bind(m);
 m.customProgramCacheKey=()=>key()+'/tideweave:'+L+':'+width;
 m.onBeforeCompile=function(s){
  original.call(this,s);
  s.vertexShader='attribute vec3 saddleRest;attribute float tideBoundary;varying vec3 weaveCut;varying float cuffRest;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nweaveCut=saddleRest;cuffRest=tideBoundary;');
  s.fragmentShader='varying vec3 weaveCut;varying float cuffRest;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   {
    vec3 k=vec3(abs(weaveCut.x)/${width.toFixed(6)},weaveCut.y/${L.toFixed(6)},weaveCut.z/${width.toFixed(6)});
    float ell=length(vec2((k.y+.035)*31.,(k.z+.005+.29*(k.y+.035))*34.));
    float dorsal=smoothstep(.014,.029,k.x);
    float panel=1.-smoothstep(.96,1.04,ell);
    float palm=(1.-dorsal)*panel;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.047,.079,.104),.58*palm);
    bool thumb=k.z>.039&&k.y>-.067;
    float rail=thumb?.051:k.z>.014?.026:k.z>-.014?.001:k.z>-.037?-.027:-.046;
    float knuckle=thumb?.053:k.z>.014?.077:k.z>-.014?.086:k.z>-.037?.081:.062;
    float distal=smoothstep(.041,.063,-k.y)*dorsal;
    float seam=1.-smoothstep(.0007,.0021,abs(abs(k.z-rail)-.0078+.0016*sin(k.y*81.)));
    float dash=.26+.74*smoothstep(.33,.62,fract(-k.y*351.+rail*37.));
    float join=(1.-smoothstep(.0012,.0036,abs(k.y+knuckle)))*distal;
    float lowSeam=1.-smoothstep(.00041,.00138,abs(cuffRest-.0020));
    float welt=1.-smoothstep(.0007,.0012,abs(cuffRest));
    diffuseColor.rgb*=1.-.34*welt;
    float padEdge=(1.-smoothstep(.042,.099,abs(ell-1.)))*(1.-dorsal);
    float weld=clamp(.58*distal*seam*dash+.57*lowSeam*dash+.34*padEdge+.32*join,0.,.76);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.188,.153,.107),weld);
    vec2 twill=vec2(2910.*(k.y+.37*k.z),2340.*(k.z-.23*k.y));
    vec2 aa=1.-smoothstep(vec2(.44),vec2(2.2),fwidth(twill));
    diffuseColor.rgb*=1.+.055*cos(twill.x)*aa.x+.031*cos(twill.y)*aa.y;
   }`);
 };
}

export const RIVER_TIDEWEAVE_HEM=-.173;
export const TIDEWEAVE_CUFF=-.190;
// Both cuts are resolved together on original sleeve triangles. A large
// triangle can cross both lines: reconstruct the middle polygon rather than
// letting whichever item's turn came first classify the other edge as skin.
export function splitRiverTideweave(axis,L){
 const count=axis.length,points=[],edges=new Map(),splits=[TIDEWEAVE_CUFF*L,RIVER_TIDEWEAVE_HEM*L];
 const part=v=>v<splits[0]?0:v<splits[1]?1:2;
 function edge(a,b,t,band){
  if(t<1e-7)return a;if(t>1-1e-7)return b;
  const key=Math.min(a,b)+':'+Math.max(a,b)+':'+band;
  if(edges.has(key))return edges.get(key);
  const id=count+points.length;points.push([a,b,t]);edges.set(key,id);return id;
 }
 function triangle(tri,out){
  const polygons=[[],[],[]];
  for(let i=0;i<3;i++){
   const a=tri[i],b=tri[(i+1)%3],pa=part(axis[a]),pb=part(axis[b]);
   polygons[pa].push(a);
   const step=Math.sign(pb-pa);
   for(let p=pa;p!==pb;p+=step){
    const bound=Math.min(p,p+step),t=(splits[bound]-axis[a])/(axis[b]-axis[a]),idx=edge(a,b,t,bound);
    polygons[p].push(idx);polygons[p+step].push(idx);
   }
  }
  for(let m=0;m<3;m++){
   const p=polygons[m];for(let i=1;i+1<p.length;i++)if(p[0]!==p[i]&&p[0]!==p[i+1]&&p[i]!==p[i+1])out[m].push(p[0],p[i],p[i+1]);
  }
 }
 return {points,triangle};
}
