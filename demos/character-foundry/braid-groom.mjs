import * as T from 'three';

// Three tapered plaits, braided in the moving local frame of each bundle
// instead of stacking disconnected beads. The behind-ear route keeps bulky
// shoulder armor clear even when the head turns.
export function addBraids(parent,base,headWidth){
 const fiber=base.clone();
 fiber.roughness=.57;
 fiber.vertexColors=true;
 fiber.customProgramCacheKey=()=>'foundry-braided-fiber-v1';
 fiber.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 braidUv;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbraidUv=uv;');
  s.fragmentShader='varying vec2 braidUv;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float t=braidUv.x*32.+.33*sin(braidUv.y*35.)+.20*sin(braidUv.y*112.);
   float aaBraid=1.-smoothstep(.39,1.,fwidth(t));
   diffuseColor.rgb*=.95+.11*cos(6.283185*t)*aaBraid;
  `);
 };
 const wrap=new T.MeshStandardMaterial({color:0x533b32,roughness:.79,side:T.DoubleSide});
 for(const side of [-1,1]){
  const P=(x,y,z)=>new T.Vector3(side*x,y,z);
  const x=headWidth*.87;
  const guide=new T.CatmullRomCurve3([
   P(x*.63,.073,-.065),P(x*.96,.017,-.079),P(x*1.28,-.037,-.092),
   P(x*1.52,-.088,-.113),P(x*1.66,-.149,-.127),P(x*1.76,-.207,-.124)
  ]);
  const spans=104,N=9,frames=guide.computeFrenetFrames(spans,false),p=[],ix=[],uv=[],color=[];
  for(let part=0;part<3;part++){
   const baseIndex=p.length/3;
   for(let i=0;i<=spans;i++){
    const t=i/spans,center=guide.getPointAt(t),normal=frames.normals[i],binormal=frames.binormals[i];
    const taper=(.98-.42*t)*T.MathUtils.smoothstep(t,-.05,.10)*(1.-.83*T.MathUtils.smoothstep(t,.88,1.));
    const theta=side*(t*7.20+.19*Math.sin(t*13.8)+part/3)*Math.PI*2;
    const knot=.0069*taper,radius=.00845*taper*(.89+.13*Math.sin(theta+1.08));
    center.addScaledVector(normal,Math.cos(theta)*knot).addScaledVector(binormal,Math.sin(theta)*knot);
    for(let j=0;j<=N;j++){
     const u=j/N,a=u*Math.PI*2;
     const point=center.clone().addScaledVector(normal,Math.cos(a)*radius).addScaledVector(binormal,Math.sin(a)*radius*(.81+.088*Math.cos(theta)));
     p.push(point.x,point.y,point.z);uv.push(u,t);
     const shade=.79+.12*Math.cos(a-theta)+.026*part; color.push(shade,shade,shade);
     if(i<spans&&j<N){const k=baseIndex+i*(N+1)+j,b=k+N+1;ix.push(k,k+1,b,b,k+1,b+1);}
    }
   }
  }
  const plait=new T.BufferGeometry().setIndex(ix);
  plait.setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(color,3)).computeVertexNormals();
  const hair=new T.Mesh(plait,fiber); hair.name='braid-'+side;hair.castShadow=true;parent.add(hair);
  const t=.904,band=new T.Mesh(new T.TorusGeometry(.0059,.0018,7,20),wrap);
  band.position.copy(guide.getPointAt(t));
  band.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),guide.getTangentAt(t));parent.add(band);
 }
}
