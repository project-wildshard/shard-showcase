import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const cx=-34;

function face(points,uv=[0,0,0,1,1,1,1,0]){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points.flat(),3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex([0,1,2,0,2,3]);g.computeVertexNormals();return g;
}
const wave=/* glsl */`
 float h(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.1137,.1379));a+=dot(a,a.yxz+17.87);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.) ),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.)),f.x),f.y);}
`;
function water(curtain){
 const m=new T.ShaderMaterial({
  uniforms:{clock:{value:0},fall:{value:curtain?1:0}},
  vertexShader:`varying vec2 uv0;varying vec3 worldP;void main(){uv0=uv;worldP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float clock;uniform int fall;varying vec2 uv0;varying vec3 worldP;
  ${wave}
  void main(){
   vec3 a;
   float alpha;
   if(fall==1){
    float column=n(vec2(uv0.x*17.,worldP.y*6.+clock*2.1));
    float detail=n(vec2(uv0.x*42.7,worldP.y*15.2+clock*3.8));
    float film=smoothstep(.14,.88,column*.72+detail*.38);
    float edge=smoothstep(.0,.155,uv0.x)*(1.-smoothstep(.845,1.,uv0.x));
    float foot=1.-smoothstep(.025,.26,uv0.y),crest=smoothstep(.81,.99,uv0.y);
    a=mix(vec3(.13,.27,.27),vec3(.59,.72,.71),film*.63+foot*.12+crest*.10);
    alpha=edge*(.24+.47*film+.11*foot);
   }else{
    vec2 p=worldP.xz;float t=clock;float period=n(p*1.6);
    vec3 view=normalize(cameraPosition-worldP);
    float side=pow(1.-clamp(view.y,.05,1.),3.);
    float r1=sin(p.x*13.3+p.y*7.5+1.4*period+t*2.7),r2=sin(p.x*3.4-p.y*14.2+1.8*period-t*3.2);
    float shimmer=pow(max(.0,.54+.26*(r1+r2)),5.);
    float small=n(p*17.2+vec2(t*.17,-t*.32));
    float rim=1.-smoothstep(.001,.16,min(min(uv0.x,1.-uv0.x),min(uv0.y,1.-uv0.y)));
    a=mix(vec3(.071,.187,.175),vec3(.243,.427,.421),side+.18*period);
    a+=shimmer*vec3(.24,.34,.33)+rim*.025+small*.018;
    alpha=.87;
   }
   gl_FragColor=vec4(a,alpha);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`,
  transparent:true,side:T.DoubleSide,depthWrite:!curtain
 });
 return m;
}

export function buildCivicBeaconCistern(scene,base){
 const source=base.getObjectByName('22m_obelisk_source_landmark');
 if(!source?.isMesh)throw Error('Missing native 5 m Civic obelisk plinth');
 const b=new T.Box3().setFromObject(source,true);
 if(Math.abs(b.min.x+36.5)>.014||Math.abs(b.max.x+31.5)>.014||Math.abs(b.max.y-1.30)>.014||Math.abs(b.max.z-2.5)>.014)
  throw Error('Civic plinth envelope moved');
 const native=source.geometry,old=source.visible;
 const root=new T.Group();root.name='Beacon Cistern · water inside the original carved plinth';
 const basin=new T.Group(),sheets=new T.Group();root.add(basin,sheets);
 const wet=water(false),fall=water(true);
 const bronze=new T.MeshStandardMaterial({color:'#8a7355',roughness:.62,metalness:.25});
 const shadow=new T.MeshStandardMaterial({color:'#49675c',roughness:.84,metalness:.18});
 const waterY=1.327,edge=2.47,inset=1.57;
 let span=0;
 for(let j=0;j<4;j++){
  const angle=j*Math.PI/2;
  const local=(x,y,z)=>[cx+x*Math.cos(angle)+z*Math.sin(angle),y,z*Math.cos(angle)-x*Math.sin(angle)];
  const g=face([local(-edge,waterY,edge),local(edge,waterY,edge),local(inset,waterY,inset),local(-inset,waterY,inset)]);
  const m=new T.Mesh(g,wet);m.name='Shallow water constrained to the existing plinth cap';m.renderOrder=3;basin.add(m);
  for(const x of [-1.18,1.18]){
   const a=local(x,1.33,2.433);
   const b0=new T.Mesh(new T.BoxGeometry(.69,.113,.118),bronze);b0.position.set(...a);b0.rotation.y=angle;basin.add(b0);
   const c=local(x,1.288,2.478),trim=new T.Mesh(new T.BoxGeometry(.64,.078,.051),shadow);
   trim.position.set(...c);trim.rotation.y=angle;basin.add(trim);
   const f=face([local(x-.258,1.322,2.494),local(x-.322,.169,2.487),local(x+.322,.169,2.487),local(x+.258,1.322,2.494)],[0,1,0,0,1,0,1,1]);
   const fm=new T.Mesh(f,fall);fm.name='Thin sheet routed into a bronze return grate';fm.renderOrder=4;sheets.add(fm);span+=.516;
   const darkGrate=new T.Mesh(new T.BoxGeometry(.745,.128,.045),shadow);
   darkGrate.position.set(...local(x,.119,2.473));darkGrate.rotation.y=angle;basin.add(darkGrate);
   for(let slat=0;slat<8;slat++){
    const grate=new T.Mesh(new T.BoxGeometry(.041,.103,.019),bronze);
    grate.rotation.y=angle;grate.position.set(...local(x-.303+.086*slat,.128,2.483));basin.add(grate);
   }
   for(const sy of [.061,.18]){
    const rim=new T.Mesh(new T.BoxGeometry(.782,.031,.030),bronze);
    rim.rotation.y=angle;rim.position.set(...local(x,sy,2.477));basin.add(rim);
   }
   for(const s of [-1,1]){
    const leg=new T.Mesh(new T.CylinderGeometry(.048,.053,.097,9),bronze);leg.position.set(...local(x+s*.301,1.357,2.433));basin.add(leg);
   }
  }
 }
 const g0=new T.Box3().setFromObject(root,true);
 if(g0.min.x<b.min.x-.013||g0.max.x>b.max.x+.013||g0.min.z<b.min.z-.013||g0.max.z>b.max.z+.013)
  throw Error('Decorative water leaked out of original square plinth envelope');
 scene.add(root);
 let t0;
 // The first water mesh updates the shared uniform once per frame.
 function clock(){
  const time=typeof performance!=='undefined'?performance.now()/1000:0;
  t0??=time;wet.uniforms.clock.value=fall.uniforms.clock.value=(time-t0)%1200;
 }
 basin.children[0].onBeforeRender=clock;
 root.visible=true;
 const toggle=on=>{if(source.geometry!==native||source.visible!==old)throw Error('Native plinth changed');root.visible=!!on;if(!on)t0=undefined;};
 return {root,toggle,receipt:{sceneryOnly:true,nativePlinthUnchanged:true,nativeRouteUnchanged:true,originalFootprintMeters:[5,5],waterCrest:waterY,waterSheets:8,visibleSheetWidthMeters:+span.toFixed(3),shallowWaterQuarters:4,bronzeReturnGrates:8,addedColliders:0}};
}
