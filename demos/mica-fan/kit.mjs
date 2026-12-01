import * as T from 'three';
import {mat,mesh,batch,rod,seed} from '../bracken-deck/kit.mjs';
const stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.93});
function grain(){
 const c=document.createElement('canvas');c.width=c.height=192;const ctx=c.getContext('2d'),a=ctx.createImageData(192,192);
 for(let y=0;y<192;y++)for(let x=0;x<192;x++){
  const i=(x+192*y)*4,n=seed(x+192*y);
  const layer=Math.sin(y*.24+Math.sin(x*.073)*1.8+Math.cos(y*.045)*2);
  const splitting=seed(Math.floor(x/3)+Math.floor((y+x*.16)/2)*173)<.17?25:0;
  const v=224+layer*15+(n-.5)*31-splitting;
  a.data.set([v+4,v+2,v-1,255],i);
 }
 ctx.putImageData(a,0,0);
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;stone.map=t;
}
const shades=['#434e4d','#6e7061','#8a8170','#a28f74','#515854','#384545'].map(c=>new T.Color(c));
const leafy=['#49613c','#6e7d46','#62774e','#879561','#9a9d62'].map(c=>{const m=mat(c,.91);m.side=T.DoubleSide;return m});
const twig=mat('#766848',.92);
function geom(g,m,p,ix,uv,c){
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(p,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(c)o.setAttribute('color',new T.Float32BufferAttribute(c,3));
 if(ix)o.setIndex(ix);o.computeVertexNormals();return mesh(g,o,m)
}
function shard(g,x,z,rx,rz,h,lean,key){
 const p=[],uv=[],c=[],ix=[],N=34,R=25;
 for(let j=0;j<=R;j++){
  const t=j/R,end=Math.max(.085,1-t**2.4),sh=.86+.15*Math.sin(t*2.8);
  for(let i=0;i<=N;i++){
   const a=(i%N)*Math.PI*2/N;
   const fracture=1-.18*Math.max(0,Math.sin(a*3.0+key+t*1.14))**10;
   const r=end*sh*fracture*(.84+.14*Math.sin(a*5+key)+.098*Math.cos(a*9-key)+.025*Math.sin(t*91+a*2.3));
   const X=Math.cos(a)*rx*r,Z=Math.sin(a)*rz*r;
   const Y=t*h+(.163*X+.16*Z)*Math.sin(t*3.11)+.043*Math.sin(3*a+t*23)*Math.sin(Math.PI*t);
   p.push(x+X+lean*t**1.25,Y,z+Z+.24*t);uv.push(i/N*2.3,t*2.6);
   const L=t*h-.55*X+.29*Z,w=Math.sin(L*19+key)+.38*Math.sin(L*53+a*4);
   const v=w>1.11?3:w>.48?2:w>-.5?1:w>-.8?0:5;
   const co=shades[v].clone().lerp(shades[4],seed((i%N)*39+j*17+key)*.31)
    .multiplyScalar(.93+seed((i%N)*3+j*78+key)*.17);
   c.push(co.r,co.g,co.b);
   if(i<N&&j<R){const a=j*(N+1)+i;ix.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}
  }
 }
 const cap=p.length/3;
 p.push(x+lean,h+.021,z+.24);uv.push(.5,3);c.push(...shades[1]);
 for(let i=0;i<N;i++)ix.push(R*(N+1)+i,cap,R*(N+1)+i+1);
 geom(g,stone,p,ix,uv,c)
}
export function fan(){
 grain();
 const g=new T.Group();g.name='WSC-MODULE-078 Mica schist fan';
 for(const [x,z,rx,rz,h,l,i] of [
  [-1.34,-.08,.91,.45,1.81,.95,31],[-.72,-.24,1.14,.49,3.08,1.43,64],
  [-.17,.10,.92,.47,2.66,1.25,22],[.42,-.30,.89,.52,1.97,1.06,75],
  [.55,.50,.88,.52,1.27,.82,12],[-1.28,.62,.80,.61,.87,.51,90],
  [.02,-.78,1.36,.62,1.54,1.13,53],[-.28,.78,.73,.55,.56,.85,47]
 ])shard(g,x,z,rx,rz,h,l,i);
 return batch(g);
}
export function fern(){
 const g=new T.Group();g.name='WSC-PROP-129 Rock spleenwort';
 const V=(...p)=>new T.Vector3(...p);
 for(let j=0;j<13;j++){
  const a=j*2.39996,reach=.27+seed(j*13+31)*.51,high=.36+seed(j*19+53)*.65;
  const u=V(Math.cos(a),0,Math.sin(a)),v=V(-Math.sin(a),.105,Math.cos(a)).normalize();
  const fr=t=>u.clone().multiplyScalar(reach*t**1.58).add(V(0,.035+high*Math.sin(t*1.86)*(.7+t*.2),0));
  for(let i=0;i<10;i++)rod(g,twig,fr(i/10).toArray(),fr((i+1)/10).toArray(),.010-i*.00068,.009-i*.00075,6);
  for(let i=1;i<13;i++)for(const side of [-1,1]){
   const q=i/14,origin=fr(q),w=(.18+.045*seed(j*34+i))*(Math.sin(q*Math.PI)**.83)*((13-i)/12)**.36+.007;
   const tip=origin.clone().addScaledVector(v,w*side).addScaledVector(u,w*.58).add(V(0,w*.38,0));
   const mid=origin.clone().lerp(tip,.51).add(V(0,.034,0));
   const edge1=mid.clone().addScaledVector(u,w*.26),edge2=mid.clone().addScaledVector(u,-w*.18);
   geom(g,leafy[(i+j)%5],[...origin,...edge1,...tip,...edge2,...mid],[0,1,4,1,2,4,2,3,4,3,0,4],[0,.5,.5,0,1,.5,.5,1,.5,.5]);
  }
 }
 return batch(g)
}
