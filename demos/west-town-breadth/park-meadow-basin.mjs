import * as T from 'three';
const R=(x,z,k=0)=>{const v=Math.sin(129.81*x+67.33*z+23.6*k+1.6)*44129.12;return v-Math.floor(v);};
const C=x=>new T.Color(x);
const {lerp,smoothstep:S,clamp}=T.MathUtils;
const amp=(x,z,k)=>{
 const a=Math.floor(x),b=Math.floor(z),u=S(x-a,0,1),v=S(z-b,0,1);
 return lerp(lerp(R(a,b,k),R(a+1,b,k),u),lerp(R(a,b+1,k),R(a+1,b+1,k),u),v);
};
const q=x=>+x.toFixed(3);

// A connected harvest meadow rather than a strip of uniformly green fill
// ending in a beige rectangle. Only the current visible ground is sampled.
export function buildParkMeadowBasin({scene,visibleGround,sampleNative,standaloneObstacle}){
 const root=new T.Group();root.name='Park meadow basin · harvest swales and soft terrain transition';
 const b={x:[-160.2,-100.9],z:[83.8,144.1]},res=[100,94];
 const [nx,nz]=res,verts=[],tones=[],ids=[],samples=[],spots=[];
 const palette={meadow:C('#6d7954'),dry:C('#b39a70'),damp:C('#576351'),loam:C('#8a7b5d')};
 let n=0,masked=0;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/nz,x=lerp(...b.x,u),z=lerp(...b.z,v);
  const a=visibleGround(x,z),native=sampleNative(x,z);
  const f1=amp(x*.108,z*.097,9),f2=amp(x*.31,z*.24,11),fine=amp(x*1.1,z*1.21,14);
  const boundary=111.58+1.33*Math.sin(x*.21)+3.4*(f1-.50);
  const wetRoad=1-S(Math.abs(x+110.8+2*Math.sin(z*.18)),0.4,14.12);
  const seam=S(z+1.9*(f2-.5),boundary-3.2,boundary+4.1);
  const green=palette.meadow.clone().lerp(palette.damp,.23+.37*f1).lerp(palette.loam,.15+.42*f2);
  const uphill=palette.dry.clone().lerp(palette.loam,.16+.42*f1).lerp(palette.meadow,.14*f2);
  const c=green.lerp(uphill,seam).multiplyScalar(.85+.28*fine+.14*f1);
  const nearBorder=S(Math.min(u,1-u,v,1-v),0,.19);
  const protectedShape=standaloneObstacle?.(x,z)??false;
  const valid=Number.isFinite(a)&&Number.isFinite(native)&&a>=-.235&&a<=1.26&&Math.abs(a-native)<.76&&!protectedShape;
  const a0=valid?nearBorder*.97:0;
  const y=Number.isFinite(a)&&a<1.31?a:Number.isFinite(native)?native:0;
  verts.push(x,y+.014,z);tones.push(c.r,c.g,c.b,a0);samples.push(valid);
  if(valid){
   n++;
   if(i%2===0&&j%2===0&&a0>.62&&wetRoad<.71&&seam<.71&&R(i,j)>.43){
    const xx=x+(R(i,j,32)-.5)*1.02,zz=z+(R(i,j,44)-.5)*1.08;
    const g=visibleGround(xx,zz),native=sampleNative(xx,zz);
    if(Number.isFinite(g)&&Number.isFinite(native)&&g>=-.235&&g<=1.26&&Math.abs(g-native)<.76&&!standaloneObstacle?.(xx,zz))spots.push([xx,g,zz,i,j]);
   }
  }
  else masked++;
  if(i&&j){const k=j*(nx+1)+i,a=k-(nx+1);if(samples[k]&&samples[k-1]&&samples[a]&&samples[a-1])ids.push(a-1,k-1,a,a,k-1,k);}
 }
 if(n<1300||spots.length<70)throw Error('Park meadow lacks sufficient visible source support');
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3)).setAttribute('color',new T.Float32BufferAttribute(tones,4)).setIndex(ids);
 geo.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false,roughness:.97});
 mat.customProgramCacheKey=()=> 'park-meadow-streaks-v1';
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 meadowWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmeadowWorld=position;');
  s.fragmentShader=`varying vec3 meadowWorld;
float parkHash(vec2 p){vec3 x=fract(p.xyx*vec3(.1031,.1119,.13787));x+=dot(x,x.yxz+18.34);return fract((x.x+x.y)*x.z);}
float parkNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(parkHash(i),parkHash(i+vec2(1.,0.)),f.x),mix(parkHash(i+vec2(0.,1.)),parkHash(i+1.),f.x),f.y);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {
 vec2 p=meadowWorld.xz;float f=max(length(dFdx(p)),length(dFdy(p)));
 float scale=1.-smoothstep(.012,.057,f);
 float coarse=parkNoise(p*1.52),mow=parkNoise(vec2(p.x*.29,p.y*2.57));
 float noise=parkNoise(p*34.1);
 diffuseColor.rgb*=.78+.31*coarse+.13*mow+.12*(noise-.5)*scale;
 }
 `);
 };
 const surface=new T.Mesh(geo,mat);surface.renderOrder=1;surface.name='Visible meadow substrate and sand fade';surface.receiveShadow=true;root.add(surface);
 const blade=[],color=[],faces=[];
 for(let j=0;j<12;j++){
  const a=j*2.39996+R(j,2)*.35,rx=Math.cos(a),rz=Math.sin(a),w=R(j,3)*.04+.017;
  const h=.13+.27*R(j,4),bend=.03+.21*R(j,5),c=palette.meadow.clone().lerp(palette.dry,.25+.40*R(j,6));
  const s=blade.length/3;
  for(let k=0;k<=5;k++){
   const u=k/5,d=bend*(u+u*u)*.51;
   for(const sign of [-1,1]){blade.push(d*rx+sign*rz*w*(1-u),h*u,d*rz-sign*rx*w*(1-u));color.push(...c.clone().multiplyScalar(.76+.44*u).toArray());}
   if(k){const j=s+k*2;faces.push(j-2,j-1,j,j-1,j+1,j);}
  }
 }
 const bGeo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(blade,3)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(faces);bGeo.computeVertexNormals();
 const field=new T.InstancedMesh(bGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}),spots.length);
 field.name='Rooted clumps in the Park harvest meadow';field.receiveShadow=true;
 const tr=new T.Matrix4(),p=new T.Vector3(),s=new T.Vector3(),rot=new T.Quaternion(),up=new T.Vector3(0,1,0);
 for(const [j,[x,y,z,a,b]] of spots.entries()){
  const scale=.79+.59*R(a,b,8);p.set(x,y+.015,z);s.set(scale,scale,scale);rot.setFromAxisAngle(up,R(a,b,2)*Math.PI*2);
  tr.compose(p,rot,s);field.setMatrixAt(j,tr);
 }
 field.computeBoundingSphere();root.add(field);scene.add(root);
 return {bounds:b,sites:n,masked,triangles:ids.length/3,instancedClumps:spots.length,visibleOverlayOnly:true};
}
