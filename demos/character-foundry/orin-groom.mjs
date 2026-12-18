import * as T from 'three';

const tau=2*Math.PI, columns=112, rows=46;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const smooth=(x,a,b)=>{const p=clamp((x-a)/(b-a),0,1);return p*p*(3-2*p);};
const frac=x=>x-Math.floor(x);
const roll=x=>Math.atan2(Math.sin(x),Math.cos(x));
const bell=(x,c,w)=>Math.exp(-((roll(x-c)/w)**2));
const noise=k=>frac(Math.sin(k*27.947+4.391)*99114.78523);

// Roots are laid on indexed rays to the exact native skull. This hairline
// is the lower edge of a single directional root field, not a second head.
// Temporal recession is drafted first, followed by a narrower root beside
// each ear, then the clean arc of the nape. No hair reaches the neck bind.
export function orinRootLine(angle){
 const a=roll(angle),t=Math.abs(a),front=Math.max(0,Math.cos(a)),nape=smooth(t,1.82,2.92);
 // The outer temple recedes first. Behind it, the low root follows
 // the anterior ear instead of stopping level with the crown.
 const recess=.118*bell(a,-.75,.29)+.144*bell(a,.73,.27);
 const forelock=.103*bell(a,-.14,.315)+.032*bell(a,.31,.165);
 const templeCut=.232*bell(a,1.314,.291)+.218*bell(a,-1.327,.292);
 const aboveEar=.125*bell(t,1.63,.47);
 const lowerBack=.066*smooth(t,1.60,2.37);
 return .048+.284*front+recess-forelock-templeCut-aboveEar-.454*nape-lowerBack
  +.024*Math.sin(4*a+.43)*front+.007*Math.sin(18*a+.48)*front;
}

export function orinGrowth(angle,v){
 const a=roll(angle),t=Math.abs(a);
 const temple=smooth(t,.74,1.33);
 const top=smooth(v,.08,.61);
 const shape=bell(a,-.40,1.08)*Math.sin(Math.PI*clamp(v,0,1))**1.57;
 const sweep=bell(a,-.40-.29*v,.48)*Math.sin(Math.PI*v)**1.4*(1-smooth(v,.32,.75));
 const part=bell(a,.57+.50*v,.105)*Math.sin(Math.PI*v)**1.90;
 const end=smooth(v,0,.17),rootSend=smooth(v,.02,.56)*temple;
 const breakUp=.00059*Math.sin(a*11.4+v*12)*end*Math.sin(Math.PI*v);
 return .00072+.00168*end+.00266*top+.0168*shape+.0035*sweep+.00127*rootSend-.0018*part+breakUp;
}

function orthoScalp(sample){
 const verts=[],uv=[],tris=[],rootDist=[];
 const start=new T.Vector3(),sweep=new T.Vector3(),twist=new T.Vector3(),ray=new T.Raycaster(),base=new T.Vector3(0,.044,-.011);
 const cast=dir=>{ray.set(start.copy(base).addScaledVector(dir,.24),dir.clone().negate());return ray.intersectObject(sample,false)[0];};
 let fallback=0;
 for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
  const u=i/columns,v=j/rows,a=(i===columns?0:u)*tau;
  const pitch=T.MathUtils.lerp(orinRootLine(a),Math.PI*.4994,v);
  sweep.set(Math.sin(a)*Math.cos(pitch),Math.sin(pitch),Math.cos(a)*Math.cos(pitch));
  let hit=cast(sweep);
  // At an indexed scalp seam, the exact edge can be missed by the
  // ray/triangle test. Reproject the nearest triangle's depth along
  // the original ray rather than leaving a narrow dent in the groom.
  if(!hit){twist.set(Math.sin(a+.0002)*Math.cos(pitch),Math.sin(pitch),Math.cos(a+.0002)*Math.cos(pitch));hit=cast(twist);}
  if(!hit)fallback++;
  const lift=orinGrowth(a,v);
  const depth=hit?hit.point.clone().sub(base).dot(sweep):.079;
  const point=base.clone().addScaledVector(sweep,depth+lift);
  verts.push(...point.toArray());uv.push(u,v);rootDist.push(lift);
 }
 for(let j=0;j<rows;j++)for(let i=0;i<columns;i++){
  const a=j*(columns+1)+i,b=a+columns+1;tris.push(a,a+1,b,b,a+1,b+1);
 }
 const cap=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
  .setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('rootLift',new T.Float32BufferAttribute(rootDist,1)).setIndex(tris);
 cap.computeVertexNormals();cap.userData.missedRoots=fallback;
 // Wrap normals, and settle the negligible pointed crown on neighboring
 // smooth normals instead of leaving a visible longitudinal hard seam.
 const normals=cap.attributes.normal,temp=new T.Vector3(),at=new T.Vector3();
 for(let j=0;j<=rows;j++){
  const i=j*(columns+1),k=i+columns;
  temp.fromBufferAttribute(normals,i).add(at.fromBufferAttribute(normals,k)).normalize();
  normals.setXYZ(i,...temp.toArray());normals.setXYZ(k,...temp.toArray());
 }
 return cap;
}

function loom(cap){
 const P=cap.attributes.position,N=cap.attributes.normal,p=new T.Vector3(),n=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 return (u,v)=>{
  const uu=frac(u)*columns,vv=clamp(v,0,.99999)*rows,i=Math.floor(uu),j=Math.floor(vv),q=j*(columns+1)+i;
  const interp=(attribute,target)=>{
   target.fromBufferAttribute(attribute,q).lerp(a.fromBufferAttribute(attribute,q+1),uu-i);
   b.fromBufferAttribute(attribute,q+columns+1).lerp(c.fromBufferAttribute(attribute,q+columns+2),uu-i);
   return target.lerp(b,vv-j);
  };
  interp(P,p);interp(N,n).normalize();return {p,n};
 };
}

function groomStrands(cap){
 const pts=[],uvs=[],faces=[],colors=[],at=loom(cap),fibers=1020,steps=10;
 for(let k=0;k<fibers;k++){
  const u0=frac((k+.37)*.61803398875+noise(k+1)*.015),a=roll(u0*tau);
  const front=Math.max(0,Math.cos(a)),sides=smooth(Math.abs(a),.68,1.48);
  const nearLine=k<356, w0=.00026+.00035*noise(k*1.738),gate=.105+.175*sides+.045*smooth(-Math.cos(a),.08,.75);
  const v0=gate+(nearLine?.138:.59)*noise(k*(nearLine?2.299:3.442));
  const curl=-(.017+.049*front+.018*noise(k*.719))*(1-.64*sides)+(a<-.24?-.012:.0);
  const length=(.11+.16*noise(k*1.427))*(.45+.55*front)*(.80+.20*smooth(v0,.04,.70));
  const trim=1-smooth(v0,.53,.86);
  const loft=(.00022+.00073*front)*(.55+.65*noise(k*.621))*trim;
  const tint=.82+.20*noise(k*.611),id=pts.length/3;
  for(let j=0;j<=steps;j++){
   const t=j/steps,u=u0+curl*t*(.38+.62*t);
   const v=v0+length*t*(1-.14*t)+(front*.026*Math.sin(Math.PI*t));
   const occiput=smooth(-Math.cos(a),.08,.75);
   const taper=(.09+.95*Math.sin(Math.PI*Math.pow(t,.64))**.68)*(1-occiput*(1-smooth(v,.38,.73))*.75);
   // Ribbons leave the root surface and taper back into the hair mass,
   // not floating ribbons pinned to a shell.
   for(const edge of [-1,1]){
    const {p,n}=at(u+w0*taper*edge/(.27+.73*(1-v)),v);
    p.addScaledVector(n,.00008+(loft-.00008)*Math.sin(Math.PI*t)**1.27);
    pts.push(...p.toArray());uvs.push((edge+1)*.5,t);
    const dye=tint*(.77+.26*Math.sin(Math.PI*t)**.46);colors.push(dye,dye,dye*.99);
   }
   if(j){const a=id+(j-1)*2,b=a+2;faces.push(a,a+1,b,a+1,b+1,b);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3))
  .setAttribute('uv',new T.Float32BufferAttribute(uvs,2)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(faces);
 g.computeVertexNormals();return g;
}

const cache=new Map();

export function addOrinGroom(parent,sample,hairMaterial,key){
 if(!cache.has(key)){
  const base=orthoScalp(sample);
  cache.set(key,{base,strokes:groomStrands(base)});
 }
 const {base,strokes}=cache.get(key);
 const core=new T.MeshPhysicalMaterial({
  color:hairMaterial.color.clone(),roughness:.69,ior:1.46,anisotropy:.31,
  anisotropyRotation:.70,specularIntensity:.38,envMapIntensity:.50,sheen:.21,
  sheenColor:hairMaterial.color.clone().multiplyScalar(1.40),sheenRoughness:.71,
  alphaTest:.002,transparent:true,depthWrite:false,
 });
 core.customProgramCacheKey=()=>'orin-directed-hairline-v2';
 core.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 combRoot;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncombRoot=uv;');
  shader.fragmentShader='varying vec2 combRoot;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float a=6.2831853*combRoot.x,v=combRoot.y;
   float side=smoothstep(.32,1.05,1.-cos(a)),fore=1.-side;
   // The same part combs a wider forelock backward to the left;
   // the fade drops nearly vertically behind the temples. Keep this
   // angular field periodic, including the 0/1 sheet seam on the brow.
   float comb=combRoot.x+v*(.039+.084*fore)+.012*fore*(sin(5.7*v+.65)-sin(.65))+
              .006*sin(3.*a+3.*v)*sin(3.141592*v);
   float groups=comb*33.+.20*sin(comb*6.283185*7.+2.*v);
   float gs=.5+.5*cos(6.283185*groups);
   float grains=comb*386.+.24*sin(groups*6.283185)+.22*sin(a*12.+19.*v);
   float raw=.5+.5*cos(6.283185*grains);
   float strands=mix(raw,.5,smoothstep(.28,.90,fwidth(grains)));
   float grain=pow(gs,3.);
   // Each little projecting wisp has its own width and length; their
   // roots break up the solid fitted hair mass without changing skull size.
   float hairs=comb*493.,lockCell=floor(hairs),h=fract(sin(mod(lockCell,493.)*14.356+3.14)*24617.43);
   float edge=1.-smoothstep(.11,.40,abs(fract(hairs)-.5));
   edge=mix(edge,.50,smoothstep(.27,1.20,fwidth(hairs)));
   float edgeOffset=.0055*sin(13.*a+.54)+.003*cos(31.*a-.28);
   float rise=.014+.015*(1.-edge)*(.35+.65*h)+edgeOffset;
   float cover=smoothstep(rise-.017,rise+.064+.023*side,v);
   vec2 grid=vec2(comb*607.,v*154.);
   vec2 cell=floor(grid),d=fract(grid)-.5;
   float id=dot(vec2(mod(cell.x,607.),cell.y),vec2(113.31,22.799));
   d-=.57*vec2(fract(sin(id*1.427)*61817.73)-.5,fract(sin(id*.763)*39911.42)-.5);
   d.x+=d.y*(.27+.19*sin(a*2.));
   float dx=max(fwidth(grid.x),fwidth(grid.y));
   float stubble=mix(1.-smoothstep(.18,.40,length(vec2(d.x,d.y*.57))),.30,smoothstep(.53,1.22,dx));
   float fade=smoothstep(.006,.195+.048*(1.-fore),v);
   float coreFade=mix(.035+.18*stubble,1.,fade);
   float temples=mix(1.,coreFade,smoothstep(.24,.96,1.-cos(a)));
   // A scissor-over-comb rear fade: density keeps increasing well
   // beyond the stubble zone instead of forming a dark shelf at mid-skull.
   float occiput=smoothstep(.08,.74,-cos(a));
   float backRise=.56*smoothstep(.005,.225,v)+.44*smoothstep(.011,.77,v);
   float napeGrain=(stubble-.30)*.067*(1.-smoothstep(.06,.48,v));
   float backDensity=clamp(.012+.986*backRise+napeGrain,0.,1.);
   temples=mix(temples,backDensity,occiput);
   float part=exp(-pow(atan(sin(a-.57-.50*v),cos(a-.57-.50*v))/.065,2.))*sin(3.14159265*v);
   diffuseColor.a*=cover*temples;
   diffuseColor.rgb*=.78+.27*strands+.39*grain+.20*part;
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.28,(1.-fade)*side);
  `);
 };
 const silk=new T.MeshPhysicalMaterial({
  color:hairMaterial.color.clone().multiplyScalar(.94),roughness:.72,side:T.DoubleSide,
  vertexColors:true,ior:1.44,specularIntensity:.36,envMapIntensity:.43,
  sheen:.16,sheenColor:hairMaterial.color.clone().multiplyScalar(1.25),sheenRoughness:.82,
 });
 const skin=new T.Mesh(base.clone(),core);skin.name='Orin / rooted temporal scalp';skin.castShadow=false;skin.receiveShadow=false;skin.renderOrder=4;
 const crown=new T.Mesh(strokes.clone(),silk);crown.name='Orin / combed crown fibers';crown.castShadow=false;crown.receiveShadow=false;
 parent.add(skin,crown);
 return {skin,crown,missing:base.userData.missedRoots};
}
