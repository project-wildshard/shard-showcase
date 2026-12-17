import * as T from 'three';
const rng=n=>{const x=Math.sin(n*12.941+41.053)*43758.5453;return x-Math.floor(x);};

// Groom small bent wool tufts onto a fitted shell, not a rigid ball.
// A mixed opaque blade surface avoids texture blending artifacts on WebGL.
export function fit(parent,shape,seed,strength){
 const v=[],ix=[],c=[],TAN=new T.Vector3(),LEAN=new T.Vector3(),N=new T.Vector3();
 const root=new T.Vector3(),tip=new T.Vector3();
 const palette=[new T.Color(0xa69b89),new T.Color(0x9c8e7f),new T.Color(0xb4a592)];
 for(let i=0;i<440;i++){
  const k=i*7+seed,u=.011+.978*rng(k),q=.02+.954*rng(k+1),s=shape(u,q),a=shape(u+.007,q),b=shape(u,q+.007);
  root.fromArray(s);TAN.fromArray(a).sub(root).normalize();LEAN.fromArray(b).sub(root).normalize();
  N.crossVectors(LEAN,TAN).normalize();
  if(N.z*root.z+N.x*root.x<0)N.negate();
  // Lift the tuft root clear of the folded lining. A wider blade
  // seated exactly on the cloth was drawing black z-fighting triangles.
  root.addScaledVector(N,.00065);
  const len=(.005+.016*rng(k+2))*strength,width=(.00061+.00077*rng(k+3))*(.66+.63*strength);
  tip.copy(root).addScaledVector(N,len*.57).addScaledVector(LEAN,(.43+.25*rng(k+5))*len).addScaledVector(TAN,.52*(rng(k+6)-.5)*len);
  const off=v.length/3,tint=palette[Math.floor(rng(k+4)*3)];
  for(let j=0;j<4;j++){
   const t=j/3,r=width*(1-.98*t),p=root.clone().lerp(tip,t).addScaledVector(N,.0024*Math.sin(t*Math.PI)*strength);
   v.push(p.x-TAN.x*r,p.y-TAN.y*r,p.z-TAN.z*r,p.x+TAN.x*r,p.y+TAN.y*r,p.z+TAN.z*r);
   const shade=.88+.13*t;c.push(tint.r*shade,tint.g*shade,tint.b*shade,tint.r*shade,tint.g*shade,tint.b*shade);
   if(j<3){const h=off+2*j;ix.push(h,h+1,h+2,h+2,h+1,h+3);}
  }
 }
 const g=new T.BufferGeometry().setIndex(ix).setAttribute('position',new T.Float32BufferAttribute(v,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));
 g.computeVertexNormals();
 parent.add(new T.Mesh(g,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.93,sheen:.42,sheenRoughness:.79,sheenColor:0x85766b,side:T.DoubleSide})));
}
