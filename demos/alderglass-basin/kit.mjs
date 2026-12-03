import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep;
export const origin=[180,0,-187];
export const halfX=7.4,halfZ=8.2;
export const waterline=-.26;
export const rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
export function profile(x,z){
 const bend=.8*Math.sin(z*.39)+.31*Math.cos(z*.77);
 const a=Math.hypot((x-bend)/(5.55+.19*Math.sin(z*1.13)),z/(6.74+.22*Math.cos(x*.64)));
 return a+.031*Math.sin(x*1.9-z*.82)+.038*Math.sin(z*.71+x*1.1);
}
export function yardColor(x,z){
 const shade=.91+.046*Math.sin(x*.65+z*.56)+.026*Math.sin(z*.28-x*.28);
 const mix=1-smooth(Math.abs(x+9+1.2*Math.sin(z*.08)),1.7,3.6);
 return new T.Color(0x6b624e).lerp(new T.Color(0x746855),mix).multiplyScalar(shade);
}
export function height(x,z){
 const p=profile(x,z),edge=clamp(Math.min((halfX-Math.abs(x))/.71,(halfZ-Math.abs(z))/.79),0,1);
 const lip=(.06+.34*Math.exp(-((p-1.007)**2)/.017))*(.77+.19*Math.sin(x*.57+z*.69)+.10*Math.cos(x*1.17));
 const r=.053*Math.sin(x*1.37+z*.78)+.026*Math.sin(x*3.95-z*1.2)+.046*Math.cos(x*.42-z*2.4);
 return smooth(edge,0,1)*(1-smooth(p,1.05,1.35))*(lip-(1-smooth(p,.39,1.02))*.94+r);
}
export function surfaceColor(x,z,y){
 const c=new T.Color(0x72614a);
 const clay=new T.Color(0x915d41),coal=new T.Color(0x3f4133),litter=new T.Color(0x666046),rim=new T.Color(0x6b624e);
 const p=profile(x,z),streak=.5+.35*Math.sin(20*y+2*x-z*.4)*Math.sin(z*.39+x*.45);
 c.lerp(clay,smooth(y,-.47,-.04)*streak);c.lerp(coal,1-smooth(y,-.39,-.16));c.lerp(litter,smooth(y,-.18,.3)*(.38+.3*Math.sin(z*.66)));
 c.lerp(rim,smooth(p,.99,1.31));
 const open=smooth(Math.min(halfX-Math.abs(x),halfZ-Math.abs(z)),0,2.1)*(1-smooth(p,1.02,1.31));
 return c.multiplyScalar(.9+.08*Math.cos(4.26*x+3.92*z)+.08*Math.sin(z*9.5+x*3.26)).lerp(yardColor(x,z),1-open);
}
function mesh(g,m,name){
 const n=new T.Mesh(g,m);n.name=name;n.castShadow=true;n.receiveShadow=true;return n;
}
function stoneSeeds(){
 const roll=rng(5030),out=[];
 for(let k=0;k<158;k++){
  const a=roll()*Math.PI*2,h=.76+roll()*.28,x=Math.cos(a)*h*5.6+.79*Math.sin(Math.sin(a)*h*2.85),z=Math.sin(a)*h*6.8;
  const y=height(x,z),w=.054+Math.pow(roll(),2.9)*.43;
  if(y<-.291||y>.35)continue;
  const g=new T.IcosahedronGeometry(1,w>.31?1:0);
  g.scale(w*(1.4+roll()*.75),w*(.33+roll()*.45),w*(1.3+roll()*.59));
  g.rotateY(roll()*6.28);g.translate(x,y-.022,z);g.deleteAttribute('uv');
  let colors=[];const c=new T.Color(k%12===0?0x8c5539:k%4?0x454e47:0x6c6253);
  for(let j=0;j<g.attributes.position.count;j++){const v=.74+roll()*.34;colors.push(c.r*v,c.g*v,c.b*v);}
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));out.push(g);
 }
 return mesh(mergeVertices(mergeGeometries(out)),new T.MeshStandardMaterial({roughness:.93,vertexColors:true}),'Visible shale and iron spoil below high water');
}
export function basin(){
 const scene=new T.Group();scene.name='Alderglass shaped wetland basin';
 const g=new T.PlaneGeometry(halfX*2,halfZ*2,100,112);g.rotateX(-Math.PI/2);
 const a=g.attributes.position,c=[];
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),z=a.getZ(i),y=height(x,z),v=surfaceColor(x,z,y);
  a.setY(i,y);c.push(v.r,v.g,v.b);
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(c,3));
 const t=mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.94}),'Cut bank, wet clay bottom and two beach shelves');
 scene.add(t,stoneSeeds());
 const w=new T.PlaneGeometry(12.4,14.4,81,94);w.rotateX(-Math.PI/2);
 const p=w.attributes.position,colors=[];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),q=profile(x,z);
  const ripple=.003*Math.sin(z*15+x*3.4+Math.sin(x*3.1)*1.45)+.0035*Math.sin(x*7.5+z*2.2+Math.cos(z)*.58)+.002*Math.sin(z*12-x*5);
  // Tuck edges below the shaped shoreline. The broad center remains flat.
  p.setY(i,waterline+ripple-Math.max(0,q-.9)*.26);
  const a=new T.Color(0x314f4c).lerp(new T.Color(0x64826c),smooth(q,.50,.99));
  a.multiplyScalar(.96+.065*Math.sin(z*17+x*1.32));colors.push(a.r,a.g,a.b);
 }
 w.computeVertexNormals();w.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const sea=mesh(w,new T.MeshStandardMaterial({vertexColors:true,roughness:.34,metalness:.26,envMapIntensity:.62}),'Shallow wetland water · static modeled ripples');
 sea.castShadow=false;scene.add(sea);
 return scene;
}
export function plant(variant,seed){
 const r=rng(seed),branches=[],leaves=[];
 const wood=new T.MeshStandardMaterial({vertexColors:true,roughness:.89});
 const leafMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.84,side:T.DoubleSide});
 const leaf=(start,vec,w,bend,color)=>{
  const n=V(vec.z,0,-vec.x).normalize(),end=start.clone().add(vec),center=start.clone().lerp(end,.52).add(V(0,bend,0));
  const edge=(s,h)=>start.clone().lerp(end,s).addScaledVector(n,h*w).add(V(0,bend*.3,0));
  const a=edge(.27,.69),b=edge(.57,1),c=edge(.81,.57),d=edge(.27,-.77),e=edge(.57,-.98),f=edge(.81,-.57);
  const ring=[start,a,b,c,end,f,e,d], ps=[],cols=[];
  const base=new T.Color(color);
  for(let j=0;j<8;j++)for(const [k,p] of [center,ring[j],ring[(j+1)%8]].entries()){
   ps.push(...p.toArray());const v=k===0?1.15:.8+r()*.28;cols.push(base.r*v,base.g*v,base.b*v);
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ps,3)).setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();leaves.push(g);
 };
 const stem=(ps,ra,color)=>{
  const curve=new T.CatmullRomCurve3(ps),g=new T.TubeGeometry(curve,9,ra,5,false).toNonIndexed();
  const c=new T.Color(color),colors=[];
  for(let i=0;i<g.attributes.position.count;i++){const q=.83+r()*.26;colors.push(c.r*q,c.g*q,c.b*q);}
  g.deleteAttribute('uv');g.setAttribute('color',new T.Float32BufferAttribute(colors,3));branches.push(g);return curve;
 };
 if(variant===0){
  const count=8;
  for(let j=0;j<count;j++){
   const a=j*2.39996,ox=.069*Math.cos(a),oz=.069*Math.sin(a),h=.83+r()*.76,lean=.13+r()*.23;
   const c=stem([V(ox,0,oz),V(ox+.07*Math.cos(a),h*.48,oz+.07*Math.sin(a)),V(ox+lean*Math.cos(a),h,oz+lean*Math.sin(a))],.009,0x746745);
   for(let i=0;i<4;i++){
    const p=c.getPoint(.16+i*.17),t=a+i*2.4;
    leaf(p,V(Math.cos(t)*(.19+i*.036),.23-i*.044,Math.sin(t)*(.19+i*.036)),.019,.119,i%3===0?0x696743:0x7d864e);
   }
   if(j%2===0)stem([c.getPoint(.83),c.getPoint(.95),c.getPoint(1).add(V(.017,.079,.02))],.023,0x6e4b32);
  }
 }else{
  for(let j=0;j<4;j++){
   const a=j*2.39996+variant,ox=.10*Math.cos(a),oz=.10*Math.sin(a),h=1.55+r()*1.68+variant*.29,k=.36+r()*.44;
   const main=stem([V(ox,-.04,oz),V(ox+k*.13*Math.cos(a),h*.53,oz+k*.13*Math.sin(a)),V(ox+k*Math.cos(a),h,oz+k*Math.sin(a))],.019+.012*(j===0),0x5e4634);
   for(let i=0;i<6;i++){
    const p=main.getPoint(.36+i*.105),b=a+i*2.65,length=.24+(1-i/7)*.76;
    const tip=p.clone().add(V(Math.cos(b)*length,length*.38,Math.sin(b)*length)),mid=p.clone().lerp(tip,.56).add(V(0,length*.15,0));
    const twig=stem([p,mid,tip],.009,0x7b563b);
    for(let m=0;m<8;m++)for(const side of [-1,1]){
     const u=.17+m*.106,anchor=twig.getPoint(u),d=b+side*(.8+r()*.3),hue=variant===1?[0x8e8b46,0x6b7646,0x9c984b]:[0x9e7342,0xa09448,0x697648];
     leaf(anchor,V(Math.cos(d)*.20,r()*.056+.023,Math.sin(d)*.20),.046,.036,hue[(m+j)%3]);
    }
   }
  }
 }
 const g=new T.Group();g.name=['Reed crown','Green alder','Autumn alder'][variant];
 g.add(mesh(mergeVertices(mergeGeometries(branches)),wood,g.name+' stems'),mesh(mergeVertices(mergeGeometries(leaves)),leafMat,g.name+' leaves'));
 return g;
}
