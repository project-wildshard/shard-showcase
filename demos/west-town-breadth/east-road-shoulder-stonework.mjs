import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const ends=[[16,27],[29,43],[46,58],[61,75],[77,90]];
const H=(i,j)=>{const x=Math.sin(i*57.811+j*27.719+4.6)*43758.5453;return x-Math.floor(x);};
const palette=['#645546','#5c5348','#585446','#72614e','#574c42'].map(c=>new T.Color(c));
export function buildEastRoadShoulderStonework(scene,floorEast) {
 if(typeof floorEast!=='function')throw Error('Signed native road sampler required');
 const ground=scene.getObjectByName('Clipped existing East road terrain');
 if(!ground?.isMesh)throw Error('The original clipped East ground is required');
 const m=ground.material,blend={value:1},prior=m.onBeforeCompile,key=m.customProgramCacheKey.bind(m);
 const revision=key();
 m.customProgramCacheKey=()=>revision+'|ironroad-wash-v2';
 m.onBeforeCompile=(s,renderer)=>{
  prior.call(m,s,renderer);
  s.uniforms.eastIronroadWash=blend;
  s.fragmentShader='uniform float eastIronroadWash;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   // A broad irregular iron-stained road bed, exposed where runoff has
   // washed off fines. Follow the existing horizontal donor, not world Y.
   {
    vec2 q=vGrain.xz;
    float bend=q.y+.44*sin(q.x*.12)+.29*sin(q.x*.29+1.3);
    float broad=noiseG(vec3(q*vec2(.23,.64),5.2));
    float run=noiseG(vec3(q*vec2(.46,1.21),3.8));
    float load=1.-smoothstep(1.2,4.65,abs(bend+(broad-.5)*1.52));
    float banks=1.-smoothstep(4.72,6.08,abs(bend+(run-.5)*.93));
    float scope=eastIronroadWash*smoothstep(13.,23.,q.x)*(1.-smoothstep(89.,95.,q.x))*banks;
    float micro=noiseG(vec3(q*vec2(14.7,22.2),7.1));
    float foot=noiseG(vec3(q*vec2(2.82,3.57),2.8));
    float toes=noiseG(vec3(q*vec2(8.58,13.7),4.6));
    float gravel=smoothstep(.43,.78,.58*foot+.42*toes);
    vec3 oxide=mix(vec3(.211,.166,.117),vec3(.335,.261,.177),run);
    vec3 shale=mix(vec3(.145,.133,.112),vec3(.337,.307,.248),broad);
    vec3 floorMix=mix(oxide,shale,.38+.52*load);
    floorMix*=.77+.24*run+.18*foot+.19*micro;
    floorMix=mix(floorMix,floorMix*1.24,gravel*.76);
    diffuseColor.rgb=mix(diffuseColor.rgb,floorMix,scope*.88);
    roughnessFactor=mix(roughnessFactor,.86+.12*micro,scope);
   }
  `);
 };
 m.needsUpdate=true;
 const group=new T.Group();
 group.name='East Road worn quarry-sett shoulders';
 const draw=drafter(),rows=[];
 for(const [i,[a,b]] of ends.entries())for(const sign of [-1,1]){
  let mounted=0,probes=0;
  for(let x=a+.95*H(i,sign);x<b;x+=.42+H(x,i+sign)*.85){
   const z=sign*(5.26+.24*Math.sin(x*.37+sign)+.25*(H(x,i+sign+7)-.5));
   const y=floorEast(x,z);probes++;
   if(!Number.isFinite(y)||H(x+sign,11)<.17 || H(Math.floor(x/2.1),i+sign+92)<.18)continue;
   const n=8,pt=[],faces=[];let supported=true;
   const r=.11+.32*H(x,8)**1.8,wide=.08+.16*H(x,9),h=.024+.053*H(x,10);
   for(const [lev,s] of [[-.029,1],[h*.67,1],[h,.72]])for(let k=0;k<n;k++){
    const a=k*Math.PI*2/n, f=.9+.14*H(x,k);
    const px=x+Math.cos(a)*r*s*f,pz=z+Math.sin(a)*wide*s*f;
    const py=floorEast(px,pz);probes++;
    if(!Number.isFinite(py)||Math.abs(py-y)>.13)supported=false;
    pt.push(px,py+lev,pz);
   }
   if(!supported)continue;
   for(let j=0;j<2;j++)for(let k=0;k<n;k++){
    const a=j*n+k,b=j*n+(k+1)%n;faces.push(a,a+n,b,b,a+n,b+n);
   }
   for(let k=1;k<n-1;k++)faces.push(2*n,2*n+k+1,2*n+k);
   draw.add('limestone',surf(pt,faces),palette[Math.floor(H(x,13)*palette.length)],null,.028,x);
   mounted++;
  }
  if(mounted<4)throw Error('Missing original shoulder seats at '+a+' '+sign);
  rows.push({range:[a,b],side:sign,mounted,signedFloorProbes:probes});
 }
 const n=draw.attach(group);
 scene.add(group);
 return {rows,group,nativeRoadUnchanged:true,addedColliders:0,batches:n,looks:['washed clay','compacted shale','exposed gravel'],toggle(on){blend.value=on?1:0;group.visible=on;}};
}
