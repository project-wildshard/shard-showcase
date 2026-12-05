import * as T from 'three';

// Rotate the only shadow-casting key along the street. Sky fill and practicals
// share the same exposure; no screen vignette or additional lights.
const profiles={
  cross:{key:[-18,10,1.3],sun:'#ffebc9',power:3.42,sky:'#c4d1df',bounce:'#a09a88',fill:.72,env:.33,exposure:1.01,fog:'#a9b6b1',horizon:'#c6cbc0',zenith:'#819aaf',trim:.45},
  lane:{key:[-15,11,-1.5],sun:'#ffebcc',power:3.50,sky:'#c7d7e6',bounce:'#9f9785',fill:.68,env:.63,exposure:1.025,fog:'#a5b4b0',horizon:'#c3cdc7',zenith:'#7c96ac',trim:.42,probe:true,shadeBias:.026},
  shade:{key:[17,11,-13],sun:'#fff0d8',power:3.55,sky:'#c2d7e8',bounce:'#9c9178',fill:1.04,env:.43,exposure:1.045,fog:'#aab8b7',horizon:'#c5cdc6',zenith:'#7d99ac',trim:.62}
};
// Equirectangular sky + stone-ground radiance in linear light. No indoor
// RoomEnvironment reflection cards and no reflected solar disk (the key is direct).
function streetProbe(r,p){
  const w=256,h=128,rgba=new Uint16Array(w*h*4);
  const zenith=new T.Color(p.zenith).multiplyScalar(.72);
  const horizon=new T.Color(p.horizon).multiplyScalar(1.3);
  const earth=new T.Color('#897b60').multiplyScalar(.65);
  const across=new T.Vector3(...p.key).normalize();
  const rgb=new T.Color();
  for(let y=0;y<h;y++){
    const lat=((y+.5)/h-.5)*Math.PI, up=Math.sin(lat), ring=Math.cos(lat);
    for(let x=0;x<w;x++){
      const lon=((x+.5)/w-.5)*2*Math.PI;
      const side=Math.max(0,ring*(Math.cos(lon)*across.x+Math.sin(lon)*across.z));
      if(up>=0)rgb.copy(horizon).lerp(zenith,Math.pow(up,.54)).multiplyScalar(.91+.26*side);
      else rgb.copy(horizon).lerp(earth,T.MathUtils.smoothstep(-up,.006,.30)).multiplyScalar(.85+.14*side);
      const i=(y*w+x)*4;
      rgba[i]=T.DataUtils.toHalfFloat(rgb.r);rgba[i+1]=T.DataUtils.toHalfFloat(rgb.g);
      rgba[i+2]=T.DataUtils.toHalfFloat(rgb.b);rgba[i+3]=T.DataUtils.toHalfFloat(1);
    }
  }
  const tex=new T.DataTexture(rgba,w,h,T.RGBAFormat,T.HalfFloatType);
  tex.colorSpace=T.LinearSRGBColorSpace;tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true;
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;
  const pm=new T.PMREMGenerator(r), target=pm.fromEquirectangular(tex);
  tex.dispose();pm.dispose();
  return target.texture;
}
export function crosslight({scene,sky,sun,r,lantern,name}){
  if(!Object.hasOwn(profiles,name))return null;
  const p=profiles[name];
  sun.position.set(...p.key);
  sun.target.position.set(-.38,1,-4.31);
  sun.color.set(p.sun);sun.intensity=p.power;
  if(p.probe){
    const old=scene.environment;scene.environment=streetProbe(r,p);old.dispose();
    sun.shadow.normalBias=p.shadeBias;sun.shadow.bias=-.00014;
  }
  scene.environmentIntensity=p.env;r.toneMappingExposure=p.exposure;
  scene.fog.color.set(p.fog);scene.background.set(p.horizon);
  for(const o of scene.children)if(o.isHemisphereLight){
    o.color.set(p.sky);o.groundColor.set(p.bounce);o.intensity=p.fill;
  }
  if(sky.material.uniforms){
    sky.material.uniforms.zenith.value.set(p.zenith);
    sky.material.uniforms.horizon.value.set(p.horizon);
  }
  scene.updateMatrixWorld(true);
  const at=new T.Vector3(), glass=new T.Color('#e69947');
  let roomFixtures=0;const glassMaterials=new Set();
  scene.traverse(o=>{
    if(p.probe&&o.isMesh){
      for(const m of Array.isArray(o.material)?o.material:[o.material])
        if(m.emissive?.equals(glass)&&m.emissiveIntensity===1.55)glassMaterials.add(m);
    }
    if(!o.isPointLight)return;
    o.getWorldPosition(at);
    if(at.x>=-9&&at.x<=8&&at.z>=-9&&at.z< -4.3&&at.y<3.5&&o!==lantern?.light){
      // Preserve the contrast inside the recessed forge; tone down decorative exterior glow.
      if(at.z>=-6.50){o.intensity*=p.trim;roomFixtures++;}
      o.color.lerp(new T.Color('#ffdfb6'),.42);
    }
  });
  for(const m of glassMaterials)m.emissiveIntensity=.38;
  if(lantern){lantern.light.intensity*=p.trim;lantern.fill.intensity*=p.trim;}
  return {profile:name,sun:p.key,power:p.power,fill:p.fill,roomFixtures,daytimeGlass:glassMaterials.size,probe:p.probe===true};
}
