import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Three weakest observed rear/side lots. No existing doors are reopened
// or fictional gameplay interactions introduced by these closed fronts.
const yards=[
 {lot:2,kind:'loading-gallery',side:'south',u:-.45,w:9.45,d:1.22,style:['#7b6650','#975c49','#a19578','#595b53']},
 {lot:17,kind:'dry-store',side:'east',u:.15,w:7.64,d:.31,style:['#726149','#555d51','#aa9c80','#494d44']},
 {lot:19,kind:'workshop-return',side:'south',u:-.63,w:7.42,d:.32,style:['#645a45','#966c4f','#a7987d','#606760']},
];
const C=x=>new T.Color(x);
const rnd=k=>{const a=Math.sin(k*113.721+.31)*31993.7;return a-Math.floor(a);};
const pick=(p,b)=>{for(;p&&p!==b;p=p.parent){const x=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(x)return Number(x[1]);}return null;};
function capMesh(w,d,face,eave,c,prod){
 const ww=w/2,h=0.144,z0=0,z1=d,verts=[-ww,face,z0,ww,face,z0,-ww,eave,z1,ww,eave,z1,-ww,face-h,z0,ww,face-h,z0,-ww,eave-h,z1,ww,eave-h,z1];
 const indices=[0,2,1,2,3,1,4,5,6,5,7,6,0,4,2,2,4,6,1,3,5,3,7,5,0,1,4,1,5,4,2,6,3,3,6,7];
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();
 g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(16),2));return g;
}
export function refurbishYardFronts({scene,base,lots,floorY}){
 const bins={masonry:[],wood:[],metal:[]}, evidence=[];
 const solids=[];base.traverse(o=>{if(o.isMesh)solids.push(o);});
 const ray=new T.Raycaster(),out=new T.Group();out.name='Three rear and side yard fronts';
 for(const [n,op] of yards.entries()){
  const lot=lots[op.lot-1],side=op.side==='south';
  const x=side?(lot.x0+lot.x1)*.5+op.u:lot.x1-.40;
  const z=side?lot.z1-.4:(lot.z0+lot.z1)*.5+op.u;
  const M=new T.Matrix4().makeRotationY(side?0:Math.PI/2).setPosition(x,0,z);
  const from=(a,b,c)=>new T.Vector3(a,b,c).applyMatrix4(M);
  const [timber,paint,masonry,shadow]=op.style.map(C);
  const bound=new T.Box3();let seq=0;
  const add=(kind,g,u,y,v,color)=>{
   g.translate(u,y,v);g.computeBoundingBox();const r=g.boundingBox;
   if(r.max.z>op.d+.06)throw Error('Yard frontage projects past checked depth');
   g.applyMatrix4(M);g.computeBoundingBox();bound.union(g.boundingBox);
   const h=g.index?g.toNonIndexed():g;if(h!==g)g.dispose();
   const f=h.attributes.position.count; if(!h.attributes.uv)h.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(f*2),2));
   const b=new Float32Array(f*3);
   for(let j=0;j<f;j++){
    const k=.89+.17*rnd(n*139+seq*17+Math.floor(j/9));b[j*3]=color.r*k;b[j*3+1]=color.g*k;b[j*3+2]=color.b*k;
   }
   h.setAttribute('color',new T.BufferAttribute(b,3));bins[kind].push(h);seq++;
  };
  const box=(k,w,h,d,u,y,v,c)=>add(k,new T.BoxGeometry(w,h,d),u,y,v,c);
  const checked=[];
  for(let u=-op.w*.46;u<=op.w*.46+.01;u+=op.w*.23){
   const p=from(u,0,op.d+.14),height=floorY(p.x,p.z);
   if(height===null||height<-.05||height>.22)throw Error('No supported original rear ground for lot '+op.lot);
   const a=from(u,2.35,op.d+.115),dest=from(u,2.35,0),v=dest.clone().sub(a).normalize();
   ray.set(a,v);ray.far=op.d+.4;
   const hit=ray.intersectObjects(solids,false).find(h=>pick(h.object,base)===op.lot);
   if(!hit)throw Error('Rear wall not measured at lot '+op.lot);
   checked.push({support:[p.x,height,p.z],wall:hit.object.name});
  }
  // A shallow protected frontage to break up the blank mass. Visible
  // openings are closed and built at the existing wall, not placed in a lane.
  const w=op.w,d=op.d,columns=op.lot===2?3:4;
  for(let i=0;i<columns;i++){
   const gap=w/columns-.22,u=-w/2+(i+.5)*w/columns;
   box('wood',gap,2.18,.115,u,1.435,.043,shadow);
   for(let j=0;j<13;j++){
    const vv=.449+.13*j;
    box('wood',gap-.238,.117,.055,u,vv,.111,paint.clone().lerp(timber,.1+.035*(j%4)));
   }
   for(const side of [-1,1])box('wood',.087,1.99,.112,u+side*(gap*.5-.11),1.425,.162,timber);
   box('masonry',gap+.04,.18,.251,u,.369,.096,masonry);
  }
  for(let j=0;j<=columns;j++){
   const u=(j/columns-.5)*w;
   box('masonry',.26,.32,.26,u,.265,d-.128,masonry);
   box('wood',.14,2.31,.135,u,1.54,d-.113,timber);
   box('wood',.203,.175,.172,u,2.746,d-.103,shadow);
  }
  add('wood',capMesh(w+.41,d,3.30,2.908),0,0,0,paint.clone().lerp(shadow,.29));
  box('wood',w+.41,.151,.102,0,2.86,d-.016,timber);
  for(let i=0;i<Math.floor(w/.38);i++){
   const u=-w*.5+.19+i*.38,g=new T.BoxGeometry(.349,.058,d*.968);
   g.rotateX(Math.atan2(.38,d));add('metal',g,u,3.126,d*.5,paint.clone().lerp(shadow,.10+.13*rnd(i*.381)));
  }
  if(op.lot===2)for(const u of [-3.83,3.61]){
   const foot=from(u,0,.61);
   if(foot.x< -72||foot.x>-57||foot.z>21.9)throw Error('Loading gallery fixture leaves signed rear apron');
   const lava=shadow.clone().lerp(timber,.6);
   box('wood',.79,.51,.55,u,.329,.66,lava);
   for(const q of [-.24,.24])box('metal',.062,.52,.571,u+q,.337,.661,shadow);
   box('wood',.82,.098,.57,u,.613,.66,timber);
  }
  if(op.lot!==2&&(bound.min.x<lot.x0-.0001||bound.max.x>lot.x1+.0001||bound.min.z<lot.z0-.0001||bound.max.z>lot.z1+.0001))throw Error('Shallow frontage escaped original lot '+op.lot);
  if(op.lot===2&&bound.max.z>20.98)throw Error('Loading gallery is outside the approved art yard');
  evidence.push({lot:op.lot,kind:op.kind,checkedOriginalFloor:checked,bounds:[bound.min.toArray(),bound.max.toArray()]});
 }
 for(const [k,g] of Object.entries(bins)){
  const geom=mergeGeometries(g);g.forEach(x=>x.dispose());const m=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:.88,metalness:k==='metal'?.12:0}));
  m.name=k+' yard fronts';m.castShadow=true;m.receiveShadow=true;out.add(m);
 }
 scene.add(out);return {frontages:evidence,visualOnly:true,collidersChanged:false,draws:out.children.length,triangles:out.children.reduce((n,m)=>n+m.geometry.attributes.position.count/3,0)};
}
