// Dress the one original aqueduct stone batch. Iron, water, cap lights,
// foundations, voussoir geometry and the native East path stay as-is.
export function weatherBraidedWeirMasonry(scene) {
 const weir=scene.getObjectByName('East verge · Braided Weir aqueduct');
 if(!weir?.isGroup)throw Error('Native Braided Weir required');
 const candidates=weir.children.filter(n=>n.isMesh&&n.name==='Rebuilt block limestone');
 if(candidates.length!==1)throw Error('Expected the original batched stone');
 const stone=candidates[0], g=stone.geometry,m=stone.material;
 const n=g.getAttribute('position').count;
 if(n<5000||!m.vertexColors)throw Error('Expected native colored voussoirs and pier faces');
 const base=m.onBeforeCompile, key=m.customProgramCacheKey();
 const u={value:1};
 m.customProgramCacheKey=()=>key+'|weir-wash-and-runoff-v1';
 m.onBeforeCompile=function(s,r){
  base.call(this,s,r);
  s.uniforms.wildshardWeirWeather=u;
  s.fragmentShader='uniform float wildshardWeirWeather;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   // Existing vertex-course colors are the dry face. Mineral seams track the
   // elevation instead of assigning new joints across the existing courses.
   {
    vec3 pWeir=vRebuiltWorld;
    vec2 qWeir=vec2(pWeir.z+.26*pWeir.x,pWeir.y);
    float macroWeir=a48Noise(qWeir*vec2(.18,.42)+11.8);
    float breakWeir=a48Noise(qWeir*vec2(.48,1.63)+3.1);
    float tinyWeir=a48Noise(qWeir*vec2(12.3,18.9)+5.6);
    float stratWeir=a48Noise(vec2(qWeir.x*.23,
        qWeir.y*2.29+qWeir.x*.048+.29*(breakWeir-.5))+17.2);
    float seepWeir=a48Noise(vec2(qWeir.x*1.52+.09*sin(qWeir.y*.83),qWeir.y*.135)+2.7);
    vec3 normalWeir=normalize(cross(dFdx(pWeir),dFdy(pWeir)));
    float faceWeir=1.-smoothstep(.16,.74,abs(normalWeir.y));
    float capWeir=smoothstep(6.7,10.75,pWeir.y);
    float toeWeir=(1.-smoothstep(.24,2.1,pWeir.y))*smoothstep(.22,.62,macroWeir);
    float rillWeir=smoothstep(.43,.80,.66*seepWeir+.34*macroWeir)*(.32+.64*capWeir);
    float saltWeir=smoothstep(.6,.79,stratWeir)*smoothstep(.45,.69,breakWeir);
    vec3 cleanWeir=diffuseColor.rgb*mix(vec3(.83,.81,.76),vec3(1.06,1.07,1.035),macroWeir);
    cleanWeir*=.89+.18*stratWeir+.095*tinyWeir;
    vec3 wornWeir=mix(cleanWeir,cleanWeir*vec3(.52,.61,.60),faceWeir*rillWeir*.92);
    wornWeir=mix(wornWeir,wornWeir*vec3(.56,.65,.62),toeWeir*.69);
    wornWeir=mix(wornWeir,wornWeir*vec3(1.13,1.13,1.10),saltWeir*.58);
    diffuseColor.rgb=mix(diffuseColor.rgb,wornWeir,wildshardWeirWeather);
    roughnessFactor=mix(roughnessFactor,.82+.12*tinyWeir-.21*rillWeir,wildshardWeirWeather*.78);
   }
  `);
 };
 m.needsUpdate=true;
 return {toggle(on){if(stone.geometry!==g)throw Error('Native aqueduct geometry changed');u.value=on?1:0;},
  receipt:{originalStoneVertices:n,originalGeometryUnchanged:true,unrelatedBatches:weir.children.length-1,addedDrawCalls:0,addedColliders:0,
  finish:['preserved original masonry courses','mineral seepage under the flume','ground damp at the footing','broken pale salt seams']}};
}
