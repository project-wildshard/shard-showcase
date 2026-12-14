import * as T from 'three';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),pi=Math.PI,lerp=T.MathUtils.lerp;
const rnd=(i,j)=>{const t=Math.sin((i+.11)*72.515+(j+.13)*139.71)*43122.71;return t-Math.floor(t);};
const plum=['#6f6758','#857758','#a39372','#8d7e66','#a89676'].map(C);
const oak=['#594534','#6c5542','#77614d','#8e7252','#807058'].map(C);
const roofing=[
 ['#4b6158','#607262','#596d60','#7a8971'],
 ['#765844','#8c6e52','#8f735c','#8c6954'],
 ['#465954','#596a63','#6d7d66','#586c61'],
].map(a=>a.map(C));
const glazes=['#435654','#364752','#2f4342','#4b5d58'].map(C);
const designs=[
 {id:16,style:0,x:[-79.56,-68.44],z:-58.68,eave:10.32,winY:7.24,h:1.96,shallow:.81,cap:1.19,bays:3},
 {id:17,style:1,x:[-67.52,-56.47],z:-58.68,eave:10.32,winY:7.17,h:2.07,shallow:1.33,cap:1.08,bays:3},
 {id:18,style:2,x:[-51.55,-42.45],z:-58.65,eave:11.98,winY:8.04,h:2.64,shallow:1.58,cap:1.25,bays:2},
];
function batch(name){
 const p=[],c=[],f=[];
 return {
  v(q,t){const k=p.length/3;p.push(q.x,q.y,q.z);c.push(...t.toArray());return k;},
  stamp(g,t,opt=.15){
   const a=g.attributes.position,k=p.length/3;
   for(let i=0;i<a.count;i++)this.v(V(a.getX(i),a.getY(i),a.getZ(i)),t.clone().multiplyScalar(.88+opt*rnd(i,135)));
   for(const s of g.index?.array??Array.from({length:a.count},(_,i)=>i))f.push(k+s);
   g.dispose();
  },
  polygon(arr,t){const a=arr.map(p=>this.v(p,t));for(let i=1;i<a.length-1;i++)f.push(a[0],a[i],a[i+1]);},
  mesh(roughness,metalness=0){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(f);
   g.computeVertexNormals();g.computeBoundingSphere();
   const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness,metalness});
   const m=new T.Mesh(g,mat);m.name=name;m.receiveShadow=true;m.castShadow=true;return m;
  },
 };
}
const up=V(0,1,0);
function bar(o,a,b,width,depth,t){
 const d=b.clone().sub(a);if(d.lengthSq()<.001)return;
 const m=new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(up,d.clone().normalize()),V(width,d.length(),depth));
 o.stamp(new T.BoxGeometry(1,1,1).applyMatrix4(m),t);
}
function box(o,x,y,z,wx,wy,wz,t){o.stamp(new T.BoxGeometry(wx,wy,wz).translate(x,y,z),t);}
function setback(o,x,y,z,w,h,d,t,k){
 const c=.045+.072*rnd(k,34),g=new T.BoxGeometry(w,h,d);
 const p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const dx=p.getX(i),dy=p.getY(i),dz=p.getZ(i);
  p.setXYZ(i,dx*(dz>0?.95:.82+c),dy*(dz>0?.978:.86+c),dz);
 }
 o.stamp(g.translate(x,y,z),t);
}
export function buildNorthStableCurtainFrontages(scene,base){
 base.updateMatrixWorld(true);
 const original=designs.map(site=>{
  const n='LOT_'+site.id+'_house';
  const q=base.getObjectByName(n),g=q?.geometry,box=q?new T.Box3().setFromObject(q,true):null;
  if(!q?.isMesh||Math.abs(box.min.z+58.60)>.082||Math.abs(box.min.x-site.x[0])>.126||Math.abs(box.max.x-site.x[1])>.126)
   throw Error('Staged Stable wall does not match its original frontage '+n);
  return [q,g];
 });
 const root=new T.Group();root.name='North Stable curtain · three different weathered upper workfronts';
 const stone=batch('Cut window arches, gate-side bands and bracket springers'),
  wood=batch('Tapered oak bays, doors and braces'),roof=batch('Three rainscreen silhouettes and their irregular slate courses'),
  glaze=batch('Muted inset panes visible through the copied street window line'),
  copper=batch('Gutters, rear junctions and curled tapered terminals');
 let seams=0,arches=0,shutters=0,dentils=0,signatures=[];
 for(const s of designs){
  const center=(s.x[0]+s.x[1])*.5,width=s.x[1]-s.x[0],a=s.x[0]+.32,b=s.x[1]-.32,
   top=s.eave,z=s.z,cor=s.shallow,tone=roofing[s.style];
  const face=(u,h,v0)=>V(u,h,z-v0);
  const dest=(x,t)=>top-.23-cor*(.37*t+.11*t*t)+.10*Math.pow(Math.abs((x-center)/(width*.52)),4.3)*t;
  const eaves=(x,t,shift=0)=>face(x,dest(x,t)+shift,t*cor);
  const bottom=top-.91;
  box(wood,center,bottom+.134,z-.071,width-.12,.27,.19,oak[(s.id+2)%5]);
  for(let i=0;i<24;i++){
   const x=lerp(a,b,i/23),w=.074+.118*rnd(i,s.id);
   bar(wood,eaves(x,.08,-.17),eaves(x,.985,-.261),w,.105,oak[(i+s.id)%5]);dentils++;
   if(i%2===0)bar(wood,face(x,bottom-.214,.12),eaves(x,.69,-.21),.091,.12,oak[(i+s.style+7)%5]);
  }
  for(let col=0;col<34;col++)for(let row=0;row<4;row++){
   const x0=lerp(a-.30,b+.30,col/34),x1=lerp(a-.30,b+.30,(col+1.02)/34),
    p0=row/4,p1=Math.min(1.01,(row+1.14)/4),
    t=tone[(col+row+s.id)%4].clone().multiplyScalar(.82+.29*rnd(col,row+s.id));
   roof.polygon([eaves(x0,p0,.037),eaves(x1,p0,.037),eaves(x1,p1,.071),eaves(x0,p1,.071)],t);seams++;
  }
  for(let i=0;i<9;i++){
   const x0=lerp(a-.33,b+.33,i/9),x1=lerp(a-.33,b+.33,(i+1)/9);
   bar(copper,eaves(x0,1.009,-.098),eaves(x1,1.009,-.098),.094,.098,C('#7d7962').lerp(tone[1],.31));
  }
  // These evenly spaced openings keep the original construction grammar,
  // with raised semicircular stone units instead of sketch-flat rectangles.
  const spacing=(width-.88)/s.bays,open=.51+.066*s.style;
  for(let i=0;i<s.bays;i++){
   const x=center+spacing*(i-(s.bays-1)/2),low=s.winY,high=s.winY+s.h,rise=.49+.13*s.style,z0=s.z-.141;
   const inner=[V(x-open,low,z0),V(x+open,low,z0)];
   for(let j=0;j<=16;j++){const t=pi*j/16;inner.push(V(x+open*Math.cos(t),high-rise+rise*Math.sin(t),z0));}
   glaze.polygon(inner,glazes[(i+s.style)%4]);
   for(const side of [-1,1]){
    for(let j=0;j<6;j++){
     const u=x+side*(open+.152),y=lerp(low,high-rise,(j+.5)/6),h=(high-rise-low)/6;
     setback(stone,u,y,z0-.015,.238,h-.012,.224,plum[(s.id+i+j)%5],j+i*17);
    }
    // Individual board leaves are tucked against the wall; the clear
    // viewport stays inside the original signed façade and neither leaf
    // nor decorative balcony projects into the native traversal height.
    for(let j=0;j<7;j++){
     const p0=x+side*(open+.23+.062*j),y=low+(high-rise-low)*.52;
     const d=.149+.010*rnd(i,j+s.id);
     setback(wood,p0,y,z0-d,.053,high-rise-low+.045,.086,oak[(j+i+s.id)%5],i*13+j);
     shutters++;
    }
   }
   for(let j=0;j<16;j++){
    const p0=(j+.04)*pi/16,p1=(j+.96)*pi/16;
    const f=(a,e,d)=>V(x+(open+e)*Math.cos(a),high-rise+(rise+e)*Math.sin(a),z0-d);
    const pts=[f(p0,.022,.141),f(p1,.022,.141),f(p1,.264,.173),f(p0,.264,.173)];
    const t=plum[(j+i+s.id)%5];
    stone.polygon(pts,t);stone.polygon([pts[0],pts[3],pts[3].clone().add(V(0,0,.15)),pts[0].clone().add(V(0,0,.15))],t.clone().multiplyScalar(.78));
    arches++;
   }
   for(const dx of [-.24,.24])bar(wood,V(x+dx,low,z0-.065),V(x+dx,high-.17,z0-.063),.054,.061,oak[(i+s.id)%5]);
   bar(wood,V(x-open,high-rise-.15,z0-.067),V(x+open,high-rise-.15,z0-.067),.067,.069,oak[(s.style+3)%5]);
   const foot=low-.113;
   setback(stone,x,foot,z0-.27,open*2+.58,.224,.532,plum[(s.style+i)%5],s.id+i);
   if(s.style===2){
    const far=-.904;
    for(const d of [-open-.18,open+.18]){
     bar(wood,V(x+d,foot+.018,z0+far),V(x+d,foot+.83,z0+far),.092,.096,oak[2]);
     bar(wood,V(x+d,foot-.641,z0+.061),V(x+d,foot-.061,z0+far+.07),.074,.087,oak[1]);
    }
    wood.polygon([V(x-open-.26,foot+.084,z0+.079),V(x+open+.26,foot+.084,z0+.079),V(x+open+.26,foot+.084,z0+far),V(x-open-.26,foot+.084,z0+far)],oak[3]);
    bar(wood,V(x-open-.19,foot+.83,z0+far),V(x+open+.19,foot+.83,z0+far),.097,.123,oak[4]);
    for(let k=0;k<8;k++){
     const xx=lerp(x-open-.18,x+open+.18,k/7);
     bar(wood,V(xx,foot+.088,z0+far),V(xx,foot+.831,z0+far),.052,.058,oak[(k+i)%5]);
    }
   }
  }
  for(const sgn of [-1,1]){
   const x=center+sgn*(width*.49-.07),find=sgn===-1?6.61:6.47;
   bar(copper,face(x,dest(x,1)-.095,cor),face(x,dest(x,1)-.345,.677*cor),.118,.123,roofing[s.style][1]);
   bar(copper,face(x,dest(x,1)-.345,.677*cor),face(x,find,.677*cor),.104,.109,roofing[s.style][0]);
  }
  signatures.push({nativeLot:s.id,weatherEaveDepth:cor,upperWindows:s.bays,form:s.style===2?'braced upper balconies':'recessed and shuttered upper bays'});
 }
 root.add(stone.mesh(.92),wood.mesh(.86),roof.mesh(.84,.23),glaze.mesh(.58,.16),copper.mesh(.76,.27));
 scene.add(root);
 const toggle=on=>{if(original.some(([o,g])=>o.geometry!==g))throw Error('Original Stable curtain façade moved');root.visible=!!on;};toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,nativeFacadesKept:true,originalTraversalUnchanged:true,facadeSpans:signatures,shingledPanels:seams,
  shapedWindowArchPieces:arches,shutterLeaves:shutters,visibleEaveRafters:dentils,clearanceAboveOriginalStreet:6.47,
  visualBatches:root.children.length,addedColliders:0}};
}
