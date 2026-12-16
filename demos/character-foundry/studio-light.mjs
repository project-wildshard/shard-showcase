import * as T from 'three';

// Baked once at load from a light rig rather than downloading an HDRI.
// Radiance and apparent softbox size are independent from the shadow key.
export function installStudioLight(scene,renderer){
 const W=256,H=128,rgba=new Float32Array(W*H*4),dir=new T.Vector3();
 const panels=[
  {at:new T.Vector3(2.6,3.2,4).normalize(),rgb:[3.9,3.39,2.83],sharp:15},
  {at:new T.Vector3(-5,1.1,2.2).normalize(),rgb:[.70,.97,1.25],sharp:21},
  {at:new T.Vector3(-2.3,2.1,-4.2).normalize(),rgb:[2.6,3.13,3.75],sharp:37},
  {at:new T.Vector3(1,-1.5,3).normalize(),rgb:[.38,.27,.21],sharp:12}
 ];
 for(let y=0;y<H;y++){
  const phi=(y+.5)/H*Math.PI;
  for(let x=0;x<W;x++){
   const theta=((x+.5)/W-.5)*2*Math.PI;
   dir.set(Math.sin(phi)*Math.cos(theta),-Math.cos(phi),Math.sin(phi)*Math.sin(theta));
   const up=Math.max(0,dir.y),f=(y*W+x)*4;let r=.034+.16*up,g=.043+.17*up,b=.055+.20*up;
   for(const {at,rgb,sharp} of panels){
    const e=Math.exp(sharp*(dir.dot(at)-1));
    r+=e*rgb[0];g+=e*rgb[1];b+=e*rgb[2];
   }
   rgba.set([r,g,b,1],f);
  }
 }
 const source=new T.DataTexture(rgba,W,H,T.RGBAFormat,T.FloatType);
 source.mapping=T.EquirectangularReflectionMapping;source.needsUpdate=true;
 const pmrem=new T.PMREMGenerator(renderer),cube=pmrem.fromEquirectangular(source);
 scene.environment=cube.texture;scene.environmentIntensity=.68;
 source.dispose();pmrem.dispose();
 return cube;
}
