import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const r=i=>{const q=Math.sin(i*389.215+17.21)*41714.86612;return q-Math.floor(q)};
const hex=['#455b39','#354b32','#596a46','#69774a','#4e6440','#374c33'].map(x=>new T.Color(x));
export function planterFoliage(seed=0){
 const p=[],c=[],tri=[];
 const put=(a,b)=>{
  p.push(a.x,a.y,a.z);c.push(b.r,b.g,b.b);return p.length/3-1;
 };
 const stems=new T.Color('#59613c');
 function stem(n,tip){
  const base=V(tip.x*.45,-.019,tip.z*.45);
  let old;
  for(let i=0;i<=4;i++){
   const t=i/4,point=base.clone().lerp(tip,t);
   point.x+=Math.sin(t*Math.PI)*.013*Math.sin(n);point.z+=Math.sin(t*Math.PI)*.013*Math.cos(n);
   const ring=Array.from({length:5},(_,j)=>{
    const a=j*Math.PI*.4,d=.0028*(1.08-.65*t);
    return put(V(point.x+d*Math.cos(a),point.y,point.z+d*Math.sin(a)),stems);
   });
   if(old)for(let j=0;j<5;j++){const k=(j+1)%5;tri.push(old[j],ring[j],old[k],old[k],ring[j],ring[k]);}
   old=ring;
  }
 }
 for(let n=seed;n<seed+97;n++){
  const a=n*2.39996323,rad=Math.sqrt(r(n*39+2))*.245,core=V(Math.cos(a)*rad,.017+.148*r(n*76+8)+.020*Math.sin(a),Math.sin(a)*rad);
  if(n%4===0)stem(n,core);
  const l=.077+.100*r(n*4+29),w=.023+.020*r(n*54+12);
  const aa=a+.78*(r(n*13+8)-.5),u=V(Math.cos(aa),.39+.49*r(n*73+1),Math.sin(aa)).normalize(),side=V(-u.z,0,u.x).normalize();
  const tint=hex[Math.floor(r(n*212+9)*hex.length)];
  let nodes=[];
  for(let row=0;row<9;row++){
   const s=row/8,q=Math.sin(Math.PI*s)**.81;
   const fall=.036*s*s;
   const center=core.clone().addScaledVector(u,l*s);center.y-=fall;
   const sides=[center.clone().addScaledVector(side,-w*q),center.clone(),center.clone().addScaledVector(side,w*q)];
   sides[0].y-=q*(.014+.004*Math.sin(n+s*9.));sides[2].y-=q*.011;sides[1].y+=q*.005;
   const now=sides.map((x,i)=>put(x,tint.clone().multiplyScalar((i===1?1.06:.89)+r(row*222+n*13+i*9)*.19)));
   if(row>0)for(let i=0;i<2;i++)tri.push(nodes[i],now[i],nodes[i+1],nodes[i+1],now[i],now[i+1]);
   nodes=now;
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));
 geo.setIndex(tri);geo.computeVertexNormals();
 const leaves=new T.Mesh(geo,new T.MeshStandardMaterial({name:'Leaf wings with keel and curled edges',side:T.DoubleSide,vertexColors:true,roughness:.85}));
 leaves.name='Rook herb leaves';leaves.castShadow=leaves.receiveShadow=true;return leaves;
}


export function dressHerbTub(tub,seed=0){
 const former=new T.Box3().setFromObject(tub,true);
 const herbs=planterFoliage(seed);herbs.position.y=.39;
 tub.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material))return;
  const m=o.material.name;
  if(/^(Calendula|Leaf olive|Stems|Amber flower|Orange disk|Gold pollen)/.test(m)){o.visible=false;return;}
  if(/larch|stave|cooperage/i.test(m)){
   o.material=o.material.clone();o.material.color.multiply(new T.Color(.68,.78,.83));o.material.roughness=.91;
  }
 });
 tub.add(herbs);tub.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(herbs,true);
 if(former.min.x-.02>b.min.x||former.max.x+.02<b.max.x||former.min.z-.02>b.min.z||former.max.z+.02<b.max.z||b.max.y>former.max.y+.023)
  throw Error('Herb envelope exceeded: '+JSON.stringify({b,former}));
 return {height:b.max.y-b.min.y,leafBounds:[b.min.toArray(),b.max.toArray()]};
}
