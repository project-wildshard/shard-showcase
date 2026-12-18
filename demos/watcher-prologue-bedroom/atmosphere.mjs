import * as T from 'three';
import {hash,noise,texture} from './materials.mjs';
/** Local-scale art: blackout drapes, incidental daylight and soft contact. */
export function finishRoom(room){
 const textile=texture('cloth');
 const lining=new T.MeshPhysicalMaterial({name:'Blue-grey woven blackout curtain',color:0x43515f,map:textile,roughness:.97,sheen:.18,sheenColor:0xb0a68c,sheenRoughness:.86,side:T.DoubleSide});
 const trim=lining.clone();trim.color.set(0x343b42);
 for(const side of [-1,1]){
  const positions=[],uv=[],indices=[],sx=30,sy=50;
  for(let i=0;i<=sy;i++)for(let j=0;j<=sx;j++){
   const u=j/sx,v=i/sy;
   const x=(side<0?-1.54:1.31)+(.36+.045*v)*u+.018*Math.sin(v*2.9+side*.8);
   const y=2.399-(1.69+.017*Math.sin(u*10.0+side))*v;
   const fold=Math.sin(u*24+.28*Math.sin(v*3.3))*(.024+.028*v)+.0073*Math.sin(u*56-v*4.8);
   positions.push(x,y,-2.070+fold+.020*v*v);uv.push(u*.92,v*1.6);
   if(i<sy&&j<sx){const a=i*(sx+1)+j;indices.push(a,a+1,a+sx+1,a+1,a+sx+2,a+sx+1);}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
  const m=new T.Mesh(g,lining);m.name='Lined blackout drape';m.castShadow=true;m.receiveShadow=true;room.add(m);
  const l=new T.Mesh(new T.CylinderGeometry(.012,.012,.49,17),trim);l.rotation.z=Math.PI/2;l.position.set(side<0?-1.37:1.49,2.424,-2.048);room.add(l);
 }
 // AO decals are local art direction, not shadows painted into diffuse maps.
 const S=96,cn=document.createElement('canvas');cn.width=cn.height=S;const cx=cn.getContext('2d');
 const a=cx.createRadialGradient(S/2,S/2,2,S/2,S/2,S/2);
 a.addColorStop(0,'rgba(28,23,17,0.68)');a.addColorStop(.48,'rgba(32,25,18,0.47)');a.addColorStop(.82,'rgba(33,28,24,0.13)');a.addColorStop(1,'rgba(35,31,26,0)');cx.fillStyle=a;cx.fillRect(0,0,S,S);
 const map=new T.CanvasTexture(cn);map.colorSpace=T.SRGBColorSpace;
 for(const [x,z,w,d,alpha] of [[-1.24,-.62,1.46,2.82,.61],[1.68,-.72,.89,2.04,.65],[1.21,-.40,.86,.88,.38],[1.94,1.38,.69,1.47,.42],[1.57,1.04,.49,.56,.36]]){
  const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,opacity:alpha,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  m.position.set(x,.003,z);m.rotation.x=-Math.PI/2;m.name='Soft contact layer';m.renderOrder=4;room.add(m);
 }
 // A handmade trailing golden pothos sits on the upper shelf, not in the book silhouette.
 const gr=new T.Group();gr.name='Trailing pothos in a white ceramic pot';gr.position.set(1.878,1.490,-1.392);room.add(gr);
 const shelf=new T.Mesh(new T.BoxGeometry(.324,.027,.35),new T.MeshStandardMaterial({name:'Small maple plant ledge',color:0xc0a17a,roughness:.7,map:texture('oak')}));
 shelf.position.set(1.934,1.477,-1.39);shelf.castShadow=true;shelf.receiveShadow=true;room.add(shelf);
 const brackets=new T.InstancedMesh(new T.BoxGeometry(.023,.111,.023),new T.MeshStandardMaterial({color:0x595955,roughness:.67}),2);
 for(let i=0;i<2;i++)brackets.setMatrixAt(i,new T.Matrix4().makeTranslation(2.068,1.423,-1.51+.24*i));brackets.castShadow=true;room.add(brackets);
 const potCurve=[new T.Vector2(.076,0),new T.Vector2(.081,.014),new T.Vector2(.098,.161),new T.Vector2(.105,.171),new T.Vector2(.105,.179),new T.Vector2(.093,.181),new T.Vector2(.091,.167),new T.Vector2(.085,.150)];
 const pot=new T.Mesh(new T.LatheGeometry(potCurve,40),new T.MeshStandardMaterial({color:0xe4ded0,roughness:.49,side:T.DoubleSide}));
 gr.add(pot);pot.castShadow=true;pot.receiveShadow=true;
 const soil=new T.Mesh(new T.CircleGeometry(.09,32),new T.MeshStandardMaterial({color:0x282820,roughness:1}));soil.position.y=.162;soil.rotation.x=-Math.PI/2;gr.add(soil);
 const branch=new T.MeshStandardMaterial({color:0x586438,roughness:.81});
 const greens=[0x637943,0x496238,0x556e39,0x759153,0x3c572f].map(color=>new T.MeshPhysicalMaterial({color,roughness:.61,side:T.DoubleSide,clearcoat:.17,vertexColors:true}));
 function leafGeom(){
  const pts=[],cs=[],ix=[];const q=11,p=10;
  for(let i=0;i<=p;i++)for(let j=0;j<=q;j++){
   const u=j/q*2-1,v=i/p,w=Math.sin(Math.PI*v)**.64*(1-.37*v);
   pts.push(u*w*.056,.028*Math.sin(Math.PI*v)*(1-u*u)+.010*u+.018*v*v,v*.138);
   const pigment=.74+.22*(1-Math.abs(u))+.18*noise(u*1.6+2,v*2.6);
   cs.push(pigment,pigment*(.96+.05*Math.cos(v*18)),pigment*.91);
   if(i<p&&j<q){const k=i*(q+1)+j;ix.push(k,k+q+1,k+1,k+1,k+q+1,k+q+2);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.setIndex(ix);g.computeVertexNormals();return g;
 }
 const leaf=leafGeom();
 for(let i=0;i<7;i++){
  const a=i*2.399,spread=i%3===0?.18:.12,fall=i%2===0?.37:.18;
  const ct=new T.CatmullRomCurve3([new T.Vector3(0,.16,0),new T.Vector3(Math.cos(a)*.065,.29,Math.sin(a)*.064),new T.Vector3(Math.cos(a)*spread,.23,Math.sin(a)*spread),new T.Vector3(Math.cos(a)*(.18+spread),.26-fall,Math.sin(a)*(.16+spread))]);
  const stem=new T.Mesh(new T.TubeGeometry(ct,16,.0022,5),branch);stem.castShadow=true;gr.add(stem);
  for(let j=0;j<5;j++){
   const v=.18+.19*j,here=ct.getPoint(v);const o=new T.Mesh(leaf,greens[(i+j)%greens.length]);
   o.position.copy(here);o.rotation.set((hash(i,j)-.22)*1.33,(j%2?1:-1)*1.00-a,(j%2?.54:-.45));o.scale.setScalar(.71+.46*hash(j,i+3));o.castShadow=true;o.receiveShadow=true;gr.add(o);
  }
 }
}
