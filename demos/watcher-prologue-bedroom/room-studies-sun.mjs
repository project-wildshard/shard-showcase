import {addStudyClouds} from './room-study-clouds.mjs';
// Environment-only anime morning lighting. Leaf and window shadows originate
// from real world-space mesh occluders, not a screen-space overlay.
export function addMorningDepth(T,scene,room,style,haze,top){
 const sky=new T.Mesh(new T.SphereGeometry(106,36,20),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{pale:{value:new T.Color(haze)},top:{value:new T.Color(top)}},
  vertexShader:`varying vec3 w; void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 w; uniform vec3 pale;uniform vec3 top;
   void main(){vec3 d=normalize(w);float t=smoothstep(-.045,.44,d.y);
    gl_FragColor=vec4(mix(pale,top,.26+.74*t),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 }));
 sky.name='Morning angular sky gradient';sky.renderOrder=-100;scene.add(sky);
 addStudyClouds(T,scene,style);
 const spill=new T.Group();spill.name='Near balcony vine | modeled leaves and directional-shadow occluders';room.add(spill);
 const corner=style===1?-1:1;
 const rand=(a,b)=>{const s=Math.sin(a*36.2+b*17.63+1.943)*49417.98;return s-Math.floor(s);};
 const v=(x,y,z)=>new T.Vector3(x,y,z);
 const greens=[style===2?0x6e8766:0x447139,style===2?0x87a378:0x699346,style===2?0xb9bf91:0xb0b557];
 const leaves=[[],[],[]], stemMat=new T.MeshStandardMaterial({color:0x5c6335,roughness:.91});
 for(let j=0;j<7;j++){
  const baseX=corner*(1.43+.11*rand(j,1)),z=-2.92+.23*rand(j,6);
  const a=v(baseX,.81+.15*rand(j,2),z),b=v(baseX-corner*.21,1.20+.29*rand(j,4),z-.07),c=v(baseX-corner*(.22+.63*rand(j,3)),1.30+.63*rand(j,2),z-.09);
  const branch=new T.CatmullRomCurve3([a,b,c]);
  const stem=new T.Mesh(new T.TubeGeometry(branch,11,.0025+rand(j,7)*.002,5,false),stemMat);stem.castShadow=true;spill.add(stem);
  for(let k=0;k<10;k++){
   const u=.15+.084*k,d=branch.getPointAt(u),tilt=rand(j+6,k),halfx=.025+rand(j+13,k)*.036,halfy=.053+rand(j+22,k)*.055;
   const yaw=(rand(j+30,k)-.5)*2.20,edge=(k%2?1:-1)*(.38+.64*rand(j+40,k)),roll=(rand(j+1,k+2)-.5)*1.2;
   const M=new T.Matrix4().makeRotationFromEuler(new T.Euler(tilt-.50,yaw,edge+roll)); 
   const src=[[-.006,0,0],[-halfx*.82,halfy*.36,halfx*.17],[-halfx,halfy*.68,0],[0,halfy,0],[halfx*.8,halfy*.62,-halfx*.16],[halfx*.75,halfy*.26,0],[0,halfy*.48,halfx*.30]];
   const ix=[0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6];
   const target=leaves[Math.floor(rand(j+51,k)*3)];
   for(const h of ix)target.push(...v(...src[h]).applyMatrix4(M).add(d).toArray());
  }
 }
 leaves.forEach((a,i)=>{
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a,3));geo.computeVertexNormals();
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:greens[i],roughness:.86,side:T.DoubleSide}));
  mesh.castShadow=true;mesh.receiveShadow=true;mesh.name='Layered hand-sized balcony leaves';spill.add(mesh);
 });
}
