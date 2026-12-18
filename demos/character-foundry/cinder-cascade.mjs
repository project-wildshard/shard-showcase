import * as T from 'three';
const rnd=i=>{const n=Math.sin(i*136.973+1.57)*9173.348;return n-Math.floor(n)};
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function addCinderCascade(head,cap,hue,surfaceZ){
 const geom=[],uv=[],col=[],ix=[],motion=[],P=cap.getAttribute('position'),N=cap.getAttribute('normal');
 const pos=(a,h,off=0)=>{
  const u=((a/(2*Math.PI)%1+1)%1)*64,v=T.MathUtils.clamp(h,.001,.997)*40,i=Math.floor(u),j=Math.floor(v),k=j*65+i;
  const get=A=>{const at=o=>new T.Vector3().fromBufferAttribute(A,o);return at(k).lerp(at(k+1),u-i).lerp(at(k+65).lerp(at(k+66),u-i),v-j)};
  return get(P).addScaledVector(get(N).normalize(),off);
 };
 const base=new T.Color([0x292125,0x47302c,0x3f282d,0xad7e59,0xaca5a6][hue]??0x3f282d);
 const light=base.clone().lerp(new T.Color(hue===2?0x945f54:0xae8d7a),.42);
 function lock(path,width,seed,normal,free=false,small=false){
  const c=new T.CatmullRomCurve3(path),steps=small?15:30,S=8,start=geom.length/3;
  for(let j=0;j<=steps;j++){
   const t=j/steps,v=c.getPointAt(t),tan=c.getTangentAt(t),rad=normal(v,t),across=new T.Vector3().crossVectors(tan,rad).normalize(),n=new T.Vector3().crossVectors(across,tan).normalize();
   const wobble=.76+.25*Math.sin(Math.PI*(.12+.80*t)),end=1-Math.pow(t,2.9),w=width*wobble*(.08+.92*end);
   for(let k=0;k<=S;k++){
    const u=k/S*2-1,round=1-u*u,pt=v.clone().addScaledVector(across,w*u).addScaledVector(n,w*.13*round);
    geom.push(...pt.toArray());uv.push(k/S,t);motion.push(free?Math.max(0,(t-.43)/.57)**1.7:0);
    const density=.66+.34*rnd(seed)+.06*round;
    const tint=base.clone().lerp(light,.05+.36*(t**1.9)+.12*rnd(seed+336)).multiplyScalar(density);col.push(...tint.toArray());
   }
   if(j<steps)for(let k=0;k<S;k++){const a=start+j*(S+1)+k,b=a+S+1;ix.push(a,b,a+1,b,b+1,a+1);}
  }
 }
 // Hairline: two separately combed channels fan away from a side part.
 // The lower fringe lies on the measured cap, never on a free-floating plane.
 for(const sign of [-1,1])for(let i=0;i<17;i++){
  const u=i/16,seed=50*sign+i+70,ang=sign*(.12+u*1.48)-.12,delta=sign*(.30+.31*(1-u));
  const q=pos(ang,0,.0015),length=.0008+.004*u**3;
  const pts=[pos(ang-delta,.83-.18*u,.0018),pos(ang-delta*.94,.57,.0045),pos(ang-delta*.55,.28,.0042),pos(ang,.04,.0034),q.clone().add(V(.0010*sign,-length,-.0016))];
  lock(pts,.0052+.0031*rnd(seed),seed,(p)=>V(p.x,p.y-.037,p.z+.012).normalize());
 }
 // Sickle-shaped front panels connect the high part to the temple; the
 // wispy tips vary in length, and only one side covers the outer brow.
 for(let i=0;i<15;i++){
  const u=i/14,a=-.21-.31*u,k=.74+.36*u,side=-1,seed=440+i;
  const end=pos(-k,.005,.001);
  const path=[pos(a,.71+.12*u,.003),pos(a-.035,.44+.10*u,.005),pos(-.26-.24*u,.18+.055*u,.006),
   pos(-.48-.27*u,.026,.005),end.clone().add(V(.003,.004,.003)),end.clone().add(V(-.0013,-.012-.041*Math.sin(Math.PI*u*.64)**2,.0005))];
  lock(path,.0041+.0018*rnd(seed),seed,p=>V(p.x,.24*(p.y-.037),p.z+.012).normalize());
 }
 // Forelock follows the scanned forehead in a descending fan. The tips
 // sweep toward the temple; secondary filaments stay against the skin.
 function front(x,y,offset){return V(x,y,surfaceZ(x,y)+offset)}

 for(let i=0;i<34;i++){
  const j=i/33,k=.5-.5*Math.cos(j*Math.PI),tipX=-.069+.028*k,tipY=.041-.028*k+.0007*Math.cos(i);
  const path=[front(.015+.020*k,.094-.010*k,.0015),front(.006+.022*k,.088-.021*k,.0032),
   front(-.013+.021*k,.078-.024*k,.0048),front(-.034+.017*k,.068-.025*k,.0047),
   front(tipX+.009,tipY+.025,.0030),front(tipX,tipY,.0019)];
  lock(path,.0038+.0018*rnd(i+700),i+600,p=>V(p.x*.64,.25*(p.y-.037),p.z+.012).normalize());
 }
 // A deep swept part is formed by layered, tapered ribbons. It stops above
 // the upper lashes, leaving one brow free. Each ribbon rides the new forehead.
 for(let i=0;i<28;i++){const u=i/27,seed=980+i;
  const pts=[front(-.022+.010*u,.099,.003),front(-.016+.018*u,.084,.005),front(.004+.021*u,.062+.008*u,.005),front(.018+.028*u,.045+.009*u,.004),front(.038+.022*u,.034+.011*u,.003),front(.043+.019*u,.026+.013*u,.002)];
  lock(pts,.0032+.0015*rnd(seed),seed,p=>V(p.x*.6,.25*(p.y-.037),p.z+.012).normalize());
 }
 // Long side sweeps: crown falls into shallow S bends rather than straight tubes.
 for(let i=0;i<48;i++){
  const u=i/47,a=1.04+u*(Math.PI*2-2.08),sn=Math.sin(a),cs=Math.cos(a),back=(1-cs)/2,seed=200+i;
  const lateral=.083+.012*rnd(i+26),len=.117+.251*back+.038*rnd(i+33),middle=sn*(lateral+.016)+.018*back;
  const pts=[pos(a-.27,.84-.20*rnd(i),.0015),pos(a-.15,.47,.004),pos(a,.12,.005),V(sn*lateral+.011*back,-.044,cs*.093-.016),V(middle,-.110,cs*.119-.039),V(sn*(lateral+.022)+.014*back,-len*.75,cs*.129-.041),V(sn*(lateral+.008)+.052*back+.010*Math.sin(i),-len,cs*.138-.050)];
  lock(pts,.0092+.0037*rnd(seed),seed,p=>V(p.x-.016,0,p.z+.043).normalize(),true);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(geom,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();
 g.setAttribute('tipWeight',new T.Float32BufferAttribute(motion,1));g.computeBoundingSphere();g.boundingSphere.radius+=.016;
 const time={value:0},amplitude={value:.29};
 const m=new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,roughness:.53,metalness:0,sheen:.31,sheenColor:light,sheenRoughness:.68,specularIntensity:.36});
 m.customProgramCacheKey=()=>'cinder-cascade-fibre-v1';
 m.onBeforeCompile=sh=>{sh.uniforms.cinderTime=time;sh.uniforms.cinderSwing=amplitude;
  sh.vertexShader='varying vec2 fibres; attribute float tipWeight; uniform float cinderTime; uniform float cinderSwing;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  fibres=uv;float phase=cinderTime*1.08+position.z*6.5;transformed+=tipWeight*cinderSwing*vec3(.012*sin(phase),.0023*sin(2.*phase),.0052*cos(phase+.35));`);sh.fragmentShader='varying vec2 fibres;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float edge=abs(2.*fibres.x-1.); float wisps=sin(6.28318*(14.*fibres.x+.29*sin(6.*fibres.y)));if(edge>.91+.07*wisps&&fibres.y>.44)discard;float tendril=.57+.21*sin(31.*fibres.x+sin(fibres.y*8.))+.17*sin(69.*fibres.x+.7);if(fibres.y>.79+.21*tendril&&edge>.12+.80*(1.-smoothstep(.79,1.,fibres.y)))discard;
 float f=29.*fibres.x+.41*sin(fibres.y*12.)+.11*sin(6.*fibres.x+fibres.y*33.);
 float bands=.5+.5*cos(6.28318*f);diffuseColor.rgb*=.78+.40*mix(.5,bands,1.-smoothstep(.24,1.05,fwidth(f)));`);};
 const mesh=new T.Mesh(g,m);mesh.name='Ivara · Cinder cascade';head.add(mesh);
 // A fitted enamel comb runs diagonally from the right temple toward the
 // ear. Each ginkgo petal fans out from a common stem; no floating crown.
 const bronze=new T.MeshStandardMaterial({color:0xb28c53,metalness:.83,roughness:.3});
 const enamel=new T.MeshPhysicalMaterial({color:0x376b64,clearcoat:.75,roughness:.34,metalness:.18});
 const petal=new T.Shape();petal.moveTo(0,0);petal.bezierCurveTo(-.002,.007,-.009,.010,-.007,.016);petal.bezierCurveTo(-.003,.016,-.001,.014,.0001,.0146);petal.bezierCurveTo(.002,.0162,.004,.0164,.007,.016);petal.bezierCurveTo(.008,.010,.002,.006,0,0);
 const leaf=new T.ExtrudeGeometry(petal,{depth:.0007,bevelEnabled:true,bevelSize:.00032,bevelThickness:.00036,bevelSegments:2,curveSegments:8});
 const origin=pos(1.09,.17,.0074),card=new T.Group();card.name='Ivara · ginkgo comb';card.position.copy(origin);card.rotation.set(-.15,.99,-.41);head.add(card);
 for(let i=0;i<3;i++){
  const m=new T.Mesh(leaf,bronze);m.position.set(.0015*i,.0018*i,.0006*i);m.rotation.z=-.84+.66*i;m.scale.setScalar(.70+.14*(i===1));card.add(m);
  const inlay=new T.Mesh(leaf,enamel);inlay.position.copy(m.position).add(V(0,.001,.00084));inlay.rotation.copy(m.rotation);inlay.scale.copy(m.scale).multiplyScalar(.75);card.add(inlay);
 }
 const pin=new T.CatmullRomCurve3([V(-.012,-.010,0),V(-.006,-.006,.0008),V(.002,.003,.001),V(.012,.012,0)]);
 card.add(new T.Mesh(new T.TubeGeometry(pin,18,.0007,6,false),bronze));
 head.userData.fitGroom=(phase,walk)=>{time.value=phase;amplitude.value=walk?1:.29;};
}
