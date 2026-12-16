import * as T from 'three';

const rand=n=>{const x=Math.sin(n*78.233+18.27)*43123.771;return x-Math.floor(x);};
// Swept root locks are fitted along the head's sampled scalp, while the
// tied hair turns into asymmetric overlapping coils. Only the binding is
// hardware; each coil has its own changing direction and tapered profile.
export function addTopknot(parent,base,scalp){
 const hair=base.clone();
 hair.roughness=.58;hair.vertexColors=true;
 hair.customProgramCacheKey=()=>'foundry-tied-coils-v1';
 hair.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 knotUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nknotUV=uv;');
  shader.fragmentShader='varying vec2 knotUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float fine=knotUV.x*24.+.26*sin(24.*knotUV.y);
   float fibers=.5+.5*cos(fine*6.283185);
   diffuseColor.rgb*=.86+.21*mix(.5,fibers,1.-smoothstep(.34,1.24,fwidth(fine)));
  `);
 };
 const pos=scalp.getAttribute('position'),normal=scalp.getAttribute('normal');
 function follow(u,v,lift){
  const x=((u%1+1)%1)*64,y=T.MathUtils.clamp(v,.001,.998)*40;
  const i=Math.floor(x),j=Math.floor(y),a=j*65+i,s=x-i,t=y-j;
  const q=new T.Vector3(),p=new T.Vector3();
  const f=attr=>new T.Vector3().fromBufferAttribute(attr,a).lerp(q.fromBufferAttribute(attr,a+1),s)
   .lerp(p.fromBufferAttribute(attr,a+65).lerp(q.fromBufferAttribute(attr,a+66),s),t);
  return f(pos).addScaledVector(f(normal).normalize(),lift);
 }
 const basePoint=follow(.49,.83,.010),center=basePoint.clone().add(new T.Vector3(.003,.014,-.022));
 const points=[],uvs=[],dyes=[],faces=[];
 function bundle(curve,size,step,sides,thin,key){
  const first=points.length/3,frame=curve.computeFrenetFrames(step,false),tint=.66+.34*rand(key+21);
  for(let i=0;i<=step;i++){
   const t=i/step,c=curve.getPointAt(t),r=size*(.23+.77*Math.sin(Math.PI*t)**.53)*(1-.61*t**4);
   for(let j=0;j<=sides;j++){
    const u=j/sides,a=u*Math.PI*2;
    const local=r*(1+.071*Math.cos(6*a+9*t+key));
    const v=c.clone().addScaledVector(frame.normals[i],local*Math.cos(a)).addScaledVector(frame.binormals[i],local*thin*Math.sin(a));
    points.push(...v.toArray());uvs.push(u,t);
    const dye=tint*(.81+.19*Math.abs(Math.cos(a)));dyes.push(dye,dye,dye);
    if(i<step&&j<sides){const x=first+i*(sides+1)+j,y=x+sides+1;faces.push(x,x+1,y,y,x+1,y+1);}
   }
  }
 }
 for(let k=0;k<28;k++){
  const u=(k+.20)/28,side=u<.5?1:-1,root=.11+.23*rand(k+409);
  const lock=new T.CatmullRomCurve3([
   follow(u,root,.0030),
   follow(u+side*.025,root+.19,.0041),
   follow(u*.68+.50*.32,.78,.0055),
   basePoint.clone().add(new T.Vector3(.009*Math.sin(u*6.283),.004,-.004-.006*Math.cos(u*6.283)))
  ]);
  bundle(lock,.0021+.0010*rand(k),16,7,.37,k);
 }
 for(let k=0;k<19;k++){
  const key=k*5,phase=k*.3307,r0=.025+.011*rand(key),start=k%2?.30:.04;
  const turn=Array.from({length:13},(_,i)=>{
   const t=i/12,a=phase+Math.PI*2*(start+1.03*t),r=(r0+.003*Math.sin(2*a+key))*(.39+.61*Math.sin(Math.PI*t)**.64);
   return center.clone().add(new T.Vector3(r*Math.cos(a),r*.62*Math.sin(a)+.009*Math.sin(Math.PI*t),-.011*t+.013*Math.sin(a+.67)));
  });
  turn.unshift(basePoint.clone().add(new T.Vector3(.010*Math.cos(phase),.002,.005*Math.sin(phase))));
  bundle(new T.CatmullRomCurve3(turn),.0038+.0029*rand(key+13),36,9,.70,key+610);
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)).setAttribute('uv',new T.Float32BufferAttribute(uvs,2)).setAttribute('color',new T.Float32BufferAttribute(dyes,3)).setIndex(faces);geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,hair);mesh.name='scalp-fitted-topknot';mesh.castShadow=true;parent.add(mesh);
 const leather=new T.MeshStandardMaterial({color:0x533a2a,roughness:.84});
 const ring=new T.Mesh(new T.TorusGeometry(.0122,.0019,8,35),leather);
 ring.position.copy(basePoint);ring.rotation.x=.63;ring.castShadow=true;parent.add(ring);
}
