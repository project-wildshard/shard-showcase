import * as T from 'three';

const plaster=/^W0b (lime|clay|sand|sage|trim)/i;
const shopGlass=/^W0b glass$/i;
const shader=`
float wStreetHash(vec2 p){p=fract(p*vec2(.1031,.1127));p+=dot(p,p.yx+19.33);return fract((p.x+p.y)*p.x);}
float wStreetNoise(vec2 p){
 vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
 return mix(mix(wStreetHash(i),wStreetHash(i+vec2(1,0)),u.x),mix(wStreetHash(i+vec2(0,1)),wStreetHash(i+vec2(1,1)),u.x),u.y);
}
`;
function reface(source,kind,id){
 const mat=source.clone(),prev=source.onBeforeCompile.bind(source);
 mat.customProgramCacheKey=()=> 'w0b-street-wall-v1-'+kind+'-'+source.customProgramCacheKey();
 mat.roughness=kind==='plinth'?.93:kind==='plate'?.42:.60;
 mat.onBeforeCompile=(s,r)=>{
  prev(s,r);
  s.uniforms.streetLotSeed={value:id%17};
  s.vertexShader='varying vec3 vStreetWall;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\n vStreetWall=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='uniform float streetLotSeed; varying vec3 vStreetWall;\n'+shader+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 sw=vStreetWall; vec3 swdx=dFdx(sw),swdy=dFdy(sw);
   vec3 wn=normalize(cross(swdx,swdy));
   vec2 wf=vec2(abs(wn.x)>abs(wn.z)?sw.z:sw.x,sw.y);
   float px=max(length(swdx),length(swdy));
   ${kind==='plinth'?`
   vec3 dust=diffuseColor.rgb;
   float wet=wStreetNoise(vec2(wf.x*.64,wf.y*2.12)+streetLotSeed);
   float he=1.13+.14*wStreetNoise(vec2(wf.x*.9,streetLotSeed*.27));
   vec2 warped=wf+.026*vec2(wStreetNoise(wf*4.1),wStreetNoise(wf*5.3+13.));
   vec2 grid=warped/vec2(.70,.28);
   grid.x+=.46*mod(floor(grid.y),2.);
   vec2 ds=min(fract(grid),1.-fract(grid))*vec2(.70,.28);
   float seam=min(ds.x,ds.y);
   float joint=smoothstep(.012,.045+min(.022,px*.24),seam);
   float al=.80+.38*wStreetHash(floor(grid)+streetLotSeed*.51);
   float pat=(wStreetNoise(wf*84.)-.5)*(1.-smoothstep(.012,.055,px));
   vec3 stone=mix(dust*.56,vec3(.215,.194,.159),.58)*(al+.11*pat+.23*wet);
   vec3 cut=mix(stone*.65,stone,joint)*(1.+.12*(1.-smoothstep(.03,.10,seam)));
   float edge=1.-smoothstep(-.075,.04,sw.y-he);
   cut*=.93+.13*smoothstep(.45,.79,wet);
   diffuseColor.rgb=mix(dust,cut,edge*(1.-smoothstep(.12,.55,abs(wn.y))));
   `:`
   // This finish stays opaque and ships no false walk-in shop interior.
   vec3 vd=normalize(cameraPosition-sw);
   float rayAngle=1.-abs(dot(wn,vd));
   vec3 rvec=reflect(-vd,wn);
   float fl=smoothstep(-.40,.54,rvec.y);
   float softCloud=smoothstep(.51,.83,wStreetNoise(rvec.xz*2.3+vec2(rvec.y*4.0,.72)));
   float bank=smoothstep(-.26,.19,rvec.y+.16*wStreetNoise(rvec.xz*3.0));
   vec3 deep=vec3(.035,.047,.044);
   vec3 reflectTint=mix(vec3(.132,.151,.137),vec3(.202,.272,.303),fl)+softCloud*.076;
   reflectTint=mix(reflectTint*.65,reflectTint,bank);
   float warmer=wStreetHash(floor(wf.y*.54)+vec2(streetLotSeed*.47,floor(wf.x*.36)));
   float partial=smoothstep(.50,.83,warmer)*smoothstep(.10,.81,wStreetNoise(vec2(wf.x*.8,wf.y*.19)));
   deep=mix(deep,vec3(.132,.091,.057),.58*partial);
   float reflectAmount=.33+min(.42,pow(rayAngle,2.)*.56);
   ${kind==='plate'?`
   float rack=1.-smoothstep(.011,.032+px*.37,abs(fract((wf.y-.03)/.54)-.5));
   float goods=smoothstep(.42,.73,wStreetNoise(vec2(wf.x*4.7,floor(wf.y/.54))+.26*streetLotSeed));
   deep*=1.-rack*.34;deep+=vec3(.04,.022,.009)*goods*.55;
   `:''}
   diffuseColor.rgb=mix(deep,reflectTint,reflectAmount);
   `}
  `);
 };
 return mat;
}
export function finishStreetWalls({base}){
 const used=new Map(), lots={glass:new Set(),plinth:new Set()};
 const counts={glass:0,plinth:0};
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material))return;
  let lot=0;
  for(let p=o;p&&p!==base;p=p.parent){
   const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m){lot=Number(m[1]);break;}
  }
  if(!lot)return;
  const m=o.material;
  const kind=shopGlass.test(m.name)?'glass':plaster.test(m.name)?'plinth':null;
  if(!kind)return;
  const k=kind==='plinth'?kind:lot<=5?'plate':'window';
  const key=m.id+':'+k+':'+(lot%17);
  if(!used.has(key))used.set(key,reface(m,k,lot));
  o.material=used.get(key);lots[kind].add(lot);counts[kind]++;
 });
 if(lots.glass.size<40||lots.plinth.size<40)throw Error('Tracked town wall primitives missing');
 return {visualOnly:true,counts,lotIds:Object.fromEntries(Object.entries(lots).map(([k,v])=>[k,[...v].sort((a,b)=>a-b)])),newMeshes:0};
}
