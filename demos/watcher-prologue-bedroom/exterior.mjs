// Original traversable-scale neighborhood composition for the bedroom window.
// +Y up, bedroom floor is Y=0; first floor of the neighboring houses is below it.
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { hash } from './materials.mjs';

export function buildExterior(T) {
  const root = new T.Group();
  root.name = 'Morning suburb • original procedural window view';
  const m = (color, roughness = .82, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });
  const surface = {
    joints: m(0xbbb5a7), soil: m(0x777b55), road: m(0x6e7776, .98), grout: m(0x8a8b7c), slab: m(0xbaaf9c),
    chalk: m(0xdbd4ae), frame: m(0xd2cdc0, .52), shade: m(0x4c5652),
    glass: m(0x425b5c, .24, { metalness: .19, emissive: 0x132a30, emissiveIntensity: .25 }),
    dark: m(0x3e4541), trim: m(0x333e42, .71), copper: m(0x729083, .58),
    pole: m(0x847c6b), edge: m(0xb2ad92), wood: m(0x6c5c46), foliage: m(0xffffff, .97, { side: T.DoubleSide, vertexColors: true }),
    hill: m(0x596b64, 1), farHill: m(0x84928a, 1),
  };
  const box = new T.BoxGeometry(1,1,1), o = new T.Object3D();
  const tmp = (x,y,z, sx,sy,sz, ry=0) => { o.position.set(x,y,z); o.rotation.set(0,ry,0); o.scale.set(sx,sy,sz); o.updateMatrix(); return o.matrix; };
  function block(parent, label, x,y,z, w,h,d, mat, cast=false) {
    const a = new T.Mesh(box,mat);
    a.name=label; a.position.set(x,y,z); a.scale.set(w,h,d); a.castShadow=cast; a.receiveShadow=true;
    parent.add(a); return a;
  }
  function form(parent,label,mat,pos,index,normals=true) {
    const g = new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(index); if(normals) g.computeVertexNormals();
    const a=new T.Mesh(g,mat); a.name=label; a.receiveShadow=true; parent.add(a); return a;
  }
  function line(parent, label, points, mat, thickness=.015, pieces=16) {
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const wire=new T.Mesh(new T.TubeGeometry(curve,pieces,thickness,5,false),mat);
    wire.name=label; parent.add(wire); return wire;
  }
  // Slight level rise toward the back makes the roof layers visible over one another.
  block(root,'Garden terrain',0,-3.04,-25,90,.26,55,surface.soil);
  block(root,'Quiet asphalt lane',-1.5,-2.889,-8.95,29,.043,3.74,surface.road);
  for (const z of [-10.84,-7.06]) {
    block(root,'Concrete drainage lip',-1.5,-2.836,z,29,.108,.17,surface.slab);
    block(root,'Gutter shadow line',-1.5,-2.86,z+(z<-9?.14:-.14),29,.022,.06,surface.grout);
  }
  block(root,'Side alley',6.1,-2.89,-18,2.1,.05,17,surface.road);
  for(let i=0;i<16;i++) {
    block(root,'Faded lane-edge dash',-15+1.63*i,-2.863,-7.72,.51,.004,.044,surface.chalk);
  }
  // Ribbed clay roof-profile shape. Each shallow channel is a closed tile, not a flat line.
  function tileGeometry() {
    const p=[],ix=[];
    const N=10;
    for(let j=0;j<2;j++)for(let i=0;i<=N;i++){
      const u=i/N-.5;
      const ripple=.020*Math.exp(-(((u+.44)/.16)**2))+.035*Math.exp(-(((u-.38)/.18)**2))-
        .009*Math.exp(-(((u+.05)/.14)**2));
      p.push(u*.225,ripple+(j===0?.007:0),j*.195-.096);
    }
    for(let i=0;i<N;i++) ix.push(i,i+N+1,i+1,i+1,i+N+1,i+N+2);
    const g=new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(p,3)).setIndex(ix);
    g.computeVertexNormals();return g;
  }
  const tileG=tileGeometry();
  const tileMat=m(0xffffff,.74,{side:T.DoubleSide,metalness:.035});
  const color=new T.Color();
  const fascia=(home,x,y,z,w,h,d,mat=surface.trim)=>block(home,'Beveled roof edge',x,y,z,w,h,d,mat);
  function roof(home,w,d,eave,rise,col,hyp=false){
    const a=w/2+.29, b=d/2+.31, ridge=hyp?Math.max(.68,a*.69):a, y=eave, ry=y+rise;
    form(home,'Tiled gable and hipped sheathing',m(col,.88),
      [-a,y,b,a,y,b,-ridge,ry,0,ridge,ry,0,-a,y,-b,a,y,-b],
      [0,1,2,2,1,3,2,3,4,4,3,5,0,2,4,1,5,3]);
    for(const s of [1,-1]){
      fascia(home,0,y-.054,s*b,2*a,.16,.13);
      const slope=rise/b;
      const cols=Math.ceil(a*2/.215),rows=Math.ceil(Math.hypot(b,rise)/.181);
      const pack=[];
      for(let row=0;row<rows;row++){
        const t=(row+.37)/rows;
        const z=s*b*(1-t), cy=y+t*rise+.015, wx=a+(ridge-a)*t;
        const ww=2*a/cols;
        for(let i=0;i<cols;i++){
          const x=-a+(i+.53)*ww+((row%2)-.5)*ww*.24;
          if(Math.abs(x)>.999*wx) continue;
          pack.push([x,cy,z,s*Math.atan(slope),ww/.218,Math.hypot(b,rise)/(rows*.166),.84+hash(i,row*8+s+col)*.23]);
        }
      }
      const batch=new T.InstancedMesh(tileG,tileMat,pack.length); batch.name='Overlapping ceramic tiles'; batch.receiveShadow=true;
      pack.forEach(([x,y,z,rx,sx,sz,t],i)=>{
        o.position.set(x,y,z);o.rotation.set(rx,0,0);o.scale.set(sx,1,sz);o.updateMatrix();
        batch.setMatrixAt(i,o.matrix); color.setHex(col).multiplyScalar(t);batch.setColorAt(i,color);
      });home.add(batch);
      // Gutter rounds visually soft and precisely runs the main broad eave.
      line(home,'Half-round gutter',[[-a,y-.12,s*(b+.027)],[0,y-.13,s*(b+.027)],[a,y-.125,s*(b+.027)]],surface.trim,.033,8);
    }
    const g=new T.CylinderGeometry(.094,.092,2*ridge+.18,10);g.rotateZ(Math.PI/2);
    const cap=new T.Mesh(g,m(col,.66));cap.name='Rounded kawara ridge';cap.position.y=ry+.028;home.add(cap);
    for(const s of [-1,1]) {
      line(home,'Rake and verge cover',[[s*a,y-.025,b],[s*(ridge+.018),ry+.034,0],[s*a,y-.025,-b]],surface.trim,.043,10);
    }
  }
  function glazing(parent, x,y,z,w,h,style=0) {
    block(parent,'Window recess',x,y,z,w+.12,h+.12,.045,surface.shade);
    block(parent,'Recessed sliding glazing',x,y,z+.03,w,h,.07,surface.glass);
    for(const dx of [-w*.5,0,w*.5]) block(parent,'Thin aluminum mullion',x+dx,y,z+.084,.033,h+.035,.037,surface.frame);
    for(const dy of [-h*.5,h*.5]) block(parent,'Aluminum window rail',x,y+dy,z+.084,w+.033,.034,.042,surface.frame);
    block(parent,'Projecting drip sill',x,y-h*.52,z+.092,w+.16,.039,.15,surface.slab);
    if(style) {
      for(let k=0;k<7;k++) block(parent,'Interior shoji blind edge',x+w*.26,y-h*.35+k*h*.102,z+.073,w*.44,.015,.005,surface.edge);
    }
  }
  function house(label,x,z,w,d,base,wallColor,roofColor,variant=0) {
    const g=new T.Group();g.name=label;g.position.set(x,base,z);root.add(g);
    const e=3.84+variant*.14, front=d/2, wall=m(wallColor);
    block(g,'Poured foundation',0,.12,0,w+.10,.27,d+.10,surface.slab);
    block(g,'Fiber-cement stucco cladding',0,(e+.23)*.5,0,w,e-.18,d,wall,true);
    block(g,'Horizontal flashing',0,2.055,front+.017,w,.042,.036,surface.slab);
    block(g,'Weathered lower facade sill',0,.40,front+.020,w,.071,.05,surface.slab);
    for(let i=0;i<7;i++) {
      // Butt joints are more subtle than drawn stripes.
      const x=-w*.49+i*w*.155;
      block(g,'Siding control joint',x,.49+1.5,front+.012,.006,3.12,.013,surface.joints);
    }
    glazing(g,-w*.242,2.99,front+.04,w*.35,.99,variant%2);
    glazing(g,w*.25,3.01,front+.04,w*.27,.77,1-variant%2);
    glazing(g,-w*.27,1.41,front+.04,w*.29,1.03,1);
    block(g,'Sheltered front door',w*.26,1.14,front+.06,.86,1.78,.064,surface.wood);
    block(g,'Brushed door handle',w*.26+.29,1.15,front+.108,.041,.135,.048,surface.frame);
    block(g,'Entry awning',w*.26,2.18,front+.23,1.31,.063,.63,surface.trim);
    block(g,'Steps into entry',w*.26,.16,front+.23,1.2,.30,.52,surface.slab);
    if(variant%2===0) {
      const bx=-w*.095;
      block(g,'Walkout balcony concrete',bx,2.20,front+.33,w*.72,.13,.74,surface.slab);
      const rows=17,bas=front+.685;
      const batch=new T.InstancedMesh(box,surface.frame,rows);
      for(let j=0;j<rows;j++) batch.setMatrixAt(j,tmp(bx-w*.35+j*w*.70/(rows-1),2.62,bas,.025,.73,.034));
      batch.name='Painted balcony balusters';g.add(batch);
      for(const y of [2.27,2.98]) block(g,'Balcony horizontal rail',bx,y,bas,w*.74,.041,.057,surface.frame);
      for(const side of [-1,1]) block(g,'Balcony end frame',bx+side*w*.363,2.62,front+.38,.035,.75,.60,surface.frame);
      // Two slim cloths on a rail, each surface scalloped with gravity.
      for(const [k,px] of [[0,bx-.53],[1,bx-.205]]) {
        const pos=[],ix=[], rows=12,cols=12;
        for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
          const u=i/cols,v=j/rows;
          pos.push(px+(u-.5)*(.25+k*.065)+.022*v*v,2.995-v*(.30+k*.032)+.012*Math.sin(u*12.3)*v*v,bas+.020+.035*Math.sin(u*13.9+v)*v);
          if(i<cols&&j<rows){const h=j*(cols+1)+i;ix.push(h,h+cols+1,h+1,h+1,h+cols+1,h+cols+2);}
        }
        form(g,'Laundry on the balcony in soft morning light',m(k?0xdbc2a6:0xf0e7d3,.95,{side:T.DoubleSide}),pos,ix);
      }
    }
    block(g,'Outdoor condenser cabinet',w*.395,2.40,front+.14,.68,.42,.28,surface.frame);
    for(let k=0;k<8;k++) block(g,'Condenser grille',w*.395,2.24+k*.041,front+.287,.51,.012,.014,surface.shade);
    line(g,'Drainpipe with offset',[[w*.47,e,front+.11],[w*.46,2.91,front+.11],[w*.44,.35,front+.17]],surface.shade,.028,10);
    roof(g,w,d,e,variant%2?.86:.68,roofColor,variant%3!==1);
    if(variant!==3){
      const az=-d*.16,ax=w*.21;
      line(g,'Rooftop aerial mast',[[ax,e+.32,az],[ax,e+1.30,az]],surface.trim,.016,3);
      line(g,'Rooftop aerial boom',[[ax-.38,e+1.22,az],[ax+.40,e+1.25,az]],surface.trim,.011,2);
      for(let i=0;i<5;i++) line(g,'Rooftop aerial element',[[ax-.30+i*.149,e+1.22+i*.005,az-.13-i*.014],[ax-.30+i*.149,e+1.22+i*.005,az+.13+i*.014]],surface.trim,.006,2);
    }
    return g;
  }
  house('Ivory stucco house / dark ceramic kawara',-3.10,-13.64,4.68,4.78,-2.80,0xe2d6b9,0x565b57,0);
  house('Pale cedar house / blue-grey roof',3.30,-14.10,4.42,4.55,-2.73,0xd8ccb0,0x4b636c,1);
  house('White garden house',.30,-21.17,5.0,5.8,-2.22,0xd1c9b4,0x6a5b51,2);
  house('Warm gray corner home',-8.98,-19.35,4.3,4.96,-2.66,0xc3b9a9,0x586267,3);
  house('Beige row home',8.98,-24.77,4.42,4.20,-1.98,0xc8bfaa,0x6f7564,1);
  house('Distant house left',-12.05,-30.75,5.38,5.0,-1.84,0xbbc3b4,0x7e8371,3);
  house('Distant house right',3.34,-32.4,4.9,5.24,-1.73,0xc8c6b0,0x8c8c7e,3);
  function gardenWall(x,z,len,h=.52) {
    block(root,'Garden boundary coping',x,-2.89+h,z,len+.09,.078,.25,surface.slab);
    const n=Math.floor(len/.36), rows=3;
    const batch=new T.InstancedMesh(box,surface.slab,n*rows);batch.name='Stacked concrete property wall';batch.receiveShadow=true;
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
      const w=len/n;
      batch.setMatrixAt(i+j*n,tmp(x-len/2+w*(i+.5),-2.88+(j+.5)*h/rows,z,w-.014,h/rows-.010,.192));
      batch.setColorAt(i+j*n,color.setHex(0xffffff).multiplyScalar(.79+.2*hash(i,j)));
    }root.add(batch);
  }
  gardenWall(-5.27,-11.30,4.62); gardenWall(4.77,-11.31,3.83,.61); gardenWall(-3.21,-6.65,2.6,.46);
  // Shaped leaflets: tiny individual planes across the lit crown as well as
  // solid shaded clusters behind them. Empty pockets still show roofs.
  const leafGeo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([
    0,0,0,-.14,.22,.017,-.143,.36,.026,0,.58,-.027,.15,.355,.009,.128,.16,.012,0,.27,.07],3))
    .setAttribute('color',new T.Float32BufferAttribute([
      .58,.65,.44,.83,.87,.6,.84,.90,.69,1.,1.,.83,.89,.95,.77,.79,.83,.63,.91,.94,.71],3))
    .setIndex([0,6,1,1,6,2,2,6,3,3,6,4,4,6,5,5,6,0]);
  leafGeo.computeVertexNormals();
  const canopy=new T.IcosahedronGeometry(1,1), cp=canopy.getAttribute('position'), pigments=[];
  for(let v=0;v<cp.count;v++){
    const x=cp.getX(v),y=cp.getY(v),z=cp.getZ(v);
    const f=.88+.18*hash(Math.round(x*100),Math.round(z*100+y*101));
    cp.setXYZ(v,x*f,y*f,z*f);
    const l=.61+.39*Math.max(0,y*.68-.29*x+.34*z);
    pigments.push(l*.91,l,l*.85);
  }
  canopy.setAttribute('color',new T.Float32BufferAttribute(pigments,3));canopy.computeVertexNormals();
  const canopyMat=m(0xffffff,.96,{vertexColors:true});
  const treeData=[
    [-4.65,-2.85,-7.01,3.82,1.24,11],[4.8,-2.85,-9.1,4.95,1.36,22],[-6.65,-2.85,-11.1,3.15,1.08,23],
    [.36,-2.71,-15.65,4.65,1.38,18],[6.77,-2.83,-13.4,4.75,1.48,13],[-6.8,-2.48,-21,5.15,1.74,31],
    [-1.55,-2.24,-27.0,5.02,2.27,21],[5.8,-2.14,-29.6,5.08,1.96,41],[12.9,-2.30,-22.4,7.0,2.35,11],
  ];
  const low=new T.Color(0x375744), middle=new T.Color(0x66964b), sunlit=new T.Color(0xb4bd62);
  for(const [cx,cy,cz,h,r,seed] of treeData) {
    const trunk=new T.Mesh(new T.CylinderGeometry(r*.018,r*.056,h*.68,8),surface.wood);
    trunk.name='Tapered garden-tree trunk';trunk.position.set(cx,cy+h*.31,cz);trunk.rotation.z=.08*(hash(seed)-.5);root.add(trunk);
    const lobes=14, per=cz>-20?76:42;
    const cores=new T.InstancedMesh(canopy,canopyMat,2*lobes);cores.name='Shaded interior canopy lobes';
    const batch=new T.InstancedMesh(leafGeo,surface.foliage,lobes*per);batch.name='Layered fine morning leaves';
    for(let j=0;j<lobes;j++) {
      const a=j*2.399, rd=(.18+.62*hash(j,seed))*r;
      const lx=cx+Math.cos(a)*rd,lz=cz+Math.sin(a)*rd*.86,ly=cy+h*(.65+.34*hash(j,seed+7));
      if(j<6)line(root,'Lateral garden-tree branch',[[cx,cy+h*.36,cz],[cx+(lx-cx)*.47,ly-h*.18,cz+(lz-cz)*.44],[lx,ly,lz]],surface.wood,.023,5);
      const cluster=r*(.24+.15*hash(j,seed+3));
      for(let b=0;b<2;b++){
        const size=cluster*(b===0?.95:.62);
        cores.setMatrixAt(j*2+b,tmp(lx+Math.cos(a)*b*.26*r,ly+b*.12*r,lz+Math.sin(a)*b*.24*r,size,size*.63,size*.87,a));
        cores.setColorAt(j*2+b,color.copy(low).lerp(middle,hash(j+b,seed+19)*.71));
      }
      for(let k=0;k<per;k++){
        const ang=hash(k+j*47,seed)*Math.PI*2,v=hash(k+j*73,seed+1)*2-1, rr=cluster*(.79+.70*hash(k,seed+j));
        const lat=Math.sqrt(1-v*v),skew=.92+.24*hash(j,k);
        o.position.set(lx+Math.cos(ang)*rr*lat*skew,ly+v*rr*.75,lz+Math.sin(ang)*rr*lat);
        o.rotation.set(.75+hash(k,j+1)*1.18,ang+hash(k+1,j)*.87,(hash(k+2,j)-.5)*2.44);
        const scale=.10+r*.035+hash(k,j)*.18;o.scale.set(scale*.90,scale,scale);o.updateMatrix();
        const i=j*per+k;batch.setMatrixAt(i,o.matrix);
        const light=Math.max(0,.52+.35*v+.19*Math.cos(ang+1));
        color.copy(low).lerp(middle,.45+.50*light).lerp(sunlit,light*.39+hash(k,seed+j+3)*.15);
        batch.setColorAt(i,color);
      }
    }
    root.add(cores,batch);
  }
  const stems=new T.InstancedMesh(leafGeo,surface.foliage,680);stems.name='Verge planting and fine garden leaves';
  for(let i=0;i<680;i++){
    const k=Math.floor(i/68), u=hash(i,k),a=hash(i,k+8)*Math.PI*2;
    const x=-13+k*2.62+.62*Math.cos(a)*u,z=(k%2?-11.11:-6.79)+.48*Math.sin(a)*u;
    o.position.set(x,-2.84+hash(i,k+10)*.29,z);o.rotation.set(1.1*hash(i,k+11),a,1.23*(hash(i,k+4)-.5));o.scale.setScalar(.14+.27*hash(i,k+9));o.updateMatrix();
    stems.setMatrixAt(i,o.matrix);stems.setColorAt(i,color.copy(middle).lerp(sunlit,hash(i,k+2)*.23));
  }root.add(stems);
  const poles=[[-13.45,-10.36],[-5.47,-11.12],[6.28,-11.79],[15.75,-13.2]];
  for(const [i,[x,z]] of poles.entries()) {
    const h=6.45+(i%2)*.42;
    const p=new T.Mesh(new T.CylinderGeometry(.061,.105,h,10),surface.pole);
    p.name='Tapered concrete utility pole';p.position.set(x,-2.89+h*.5,z);root.add(p);
    block(root,'Utility cross-arm',x,3.13+(i%2)*.40,z,.75,.067,.066,surface.trim);
    for(const dx of [-.30,0,.30]) block(root,'Ceramic line insulator',x+dx,3.24+(i%2)*.40,z,.073,.14,.070,surface.frame);
    if(i===2){
      const t=new T.Mesh(new T.CylinderGeometry(.20,.20,.50,14),surface.copper);t.name='Pole-mounted neighborhood transformer';t.position.set(x-.285,2.72,z);root.add(t);
      for(let j=0;j<3;j++)line(root,'Transformer jumper',[[x-.24+j*.09,2.97,z],[x-.29+j*.09,3.38,z+.15],[x-.30+j*.30,3.26,z]],surface.trim,.012,8);
    }
  }
  for(let i=0;i<poles.length-1;i++) for(const dx of [-.30,0,.30]) {
    const [x,z]=poles[i],[a,b]=poles[i+1], y=3.24+i%2*.40,yy=3.24+(i+1)%2*.40;
    line(root,'Sagging residential overhead line',[[x+dx,y,z],[(x+a)/2+dx,(y+yy)/2-.63,(z+b)/2],[a+dx,yy,b]],surface.trim,.012,24);
  }
  // Smaller communications wire sits inside the default window framing.
  line(root,'Lower telecommunications line',[[-14.5,2.79,-10.38],[-5.47,2.75,-11.12],[.43,2.33,-11.45],[6.28,2.75,-11.79],[15.76,2.58,-13.20]],surface.dark,.011,36);
  // Forested skyline is modeled as two cool ridges with individually shaded
  // crowns along the actual terrain contour. Visible above the street roofs.
  const ridgeY=(x,j)=>{
    const swell=(j?8.15:6.8)*Math.exp(-(((x-8+j*23)/24)**2));
    return -.45+swell+1.55*Math.sin(x*.092+j*.58)+.62*Math.sin(x*.212+j)+.24*Math.sin(x*1.34+j*.9);
  };
  for(const [j,d,mat] of [[0,-47,surface.hill],[1,-70,surface.farHill]]){
    const pos=[],ix=[],N=124;
    for(let i=0;i<=N;i++){
      const x=-62+i,y=ridgeY(x,j);
      pos.push(x,-4,d,x,y,d);
      if(i<N){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3);}
    }
    form(root,'Wooded layered ridge above the brick and tile',mat,pos,ix);
    const woods=new T.InstancedMesh(canopy,canopyMat,126);
    woods.name='Distant shaded tree crowns';
    const ridgeTint=new T.Color(j?0x8e9b8f:0x658360);
    for(let i=0;i<126;i++){
      const x=i-63,h=hash(i,j+4),z=d+.44+hash(i,j)*1.7;
      woods.setMatrixAt(i,tmp(x,ridgeY(x,j)-.25+h*.73,z,.58+h*.49,.53+h*.60,.44+h*.60,hash(i,j+8)*6));
      woods.setColorAt(i,color.copy(ridgeTint).multiplyScalar(.82+.26*h));
    }
    root.add(woods);
  }
  // Batch non-moving geometry of identical material and layout. Keep the
  // sculpted roof/vegetation instances intact. This makes the view economical
  // enough for SwiftShader screenshots and mobile integrated GPUs.
  root.updateMatrixWorld(true);
  const batches = new Map();
  root.traverse(node=>{
    if(!node.isMesh || node.isInstancedMesh) return;
    const key=[node.material.uuid,node.castShadow,node.receiveShadow,Boolean(node.geometry.index),Object.keys(node.geometry.attributes).sort().join(',')].join('|');
    if(!batches.has(key))batches.set(key,[]);
    batches.get(key).push(node);
  });
  for(const nodes of batches.values()){
    if(nodes.length<2)continue;
    const geos=nodes.map(n=>n.geometry.clone().applyMatrix4(n.matrixWorld));
    const batch=mergeGeometries(geos);
    geos.forEach(g=>g.dispose());
    if(!batch)continue;
    const mesh=new T.Mesh(batch,nodes[0].material);
    mesh.name='Street mesh batch: '+nodes[0].name;
    mesh.castShadow=nodes[0].castShadow;mesh.receiveShadow=nodes[0].receiveShadow;
    root.add(mesh);nodes.forEach(n=>n.removeFromParent());
  }
  root.userData = { bounds: { x: [-45,45], z: [-76,-4] }, day: 'late-summer morning', art: 'No imported or generated photographs; procedural geometry and materials' };
  return root;
}
