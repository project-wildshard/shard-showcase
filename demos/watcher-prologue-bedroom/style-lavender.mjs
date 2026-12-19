/** Room 03 | Wisteria light. All scenery is volume; a procedural dye field is used only on cloth. */
export function buildStyle(T,ctx){
 const {room,exterior,palette}=ctx;
 Object.assign(palette,{wood:0xd8ab83,wall:0xc9c2d9,duvet:0x575097,curtain:0x4e5197,sheer:0xffe8d2,rug:0x7c71ae,chair:0x73639e,metal:0x5c617c});
 palette.rugWidth=1.12;
 const group=new T.Group();group.name='Wisteria hill / layered neighborhood',exterior.add(group);
 const gByM=new Map();const boxG=new T.BoxGeometry(1,1,1), puffG=new T.IcosahedronGeometry(1,2), leafPuffG=new T.IcosahedronGeometry(1,2), crownG=new T.IcosahedronGeometry(1,1), roofTileG=new T.CylinderGeometry(1,1,1,8);
 // A lobe is an irregular many-plane live crown, not a perfect sphere.
 const crownPos=leafPuffG.attributes.position;
 for(let i=0;i<crownPos.count;i++){
  const {x,y,z}=new T.Vector3().fromBufferAttribute(crownPos,i);
  const m=1+.075*Math.sin(11*x+3.8*y)*Math.sin(8*z-2.1*y)*Math.cos(7*x-4*y);
  crownPos.setXYZ(i,x*m,y*m,z*m);
 }
 leafPuffG.computeVertexNormals();
 const M=(name,color,props={})=>new T.MeshStandardMaterial({name,color,roughness:.87,...props});
 const B=(name,x,y,z,w,h,d,m,rx=0,ry=0,rz=0)=>batch(name,boxG,x,y,z,w,h,d,m,rx,ry,rz);
 const petalG=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([0,-1,0,-.63,-.46,0,-.82,.2,0,-.51,.63,0,0,1,0,.51,.63,0,.82,.2,0,.63,-.46,0,0,.03,.32],3)).setIndex([8,1,0,8,2,1,8,3,2,8,4,3,8,5,4,8,6,5,8,7,6,8,0,7]);petalG.computeVertexNormals();
 const mat={
  land:M('Tea green hillside earth',0x648952,{emissive:0x263e37,emissiveIntensity:.14}), sil:M('Muted blue cedar in distance',0x748ba4),
  edge:M('Pale concrete coping',0xc4c5c6,{emissive:0x535c69,emissiveIntensity:.34}), wall:M('Lavender-grey retaining masonry',0x8e9ca2,{emissive:0x546477,emissiveIntensity:.13}),
  plaster:[M('Peach chalk plaster',0xe6ccc0),M('Parchment limewash',0xe8dfca),M('Lilac limewash',0xc8bfd0)],
  roof:[M('Blue glazed roof ceramic',0x394c76,{roughness:.74}),M('Wisteria glazed roof ceramic',0x57658d,{roughness:.75}),M('Deep indigo roof underlay',0x414b71)],
  frame:M('Mauve-painted window casing',0x88849e), glass:M('Dust blue window reflections',0x829bb9,{roughness:.39}),
  shadow:M('Veranda timber slats',0x737180), cedar:M('Grey cedar branches',0x514454), line:M('Desaturated sky wire',0x687587),
  ivy:M('Individual modeled ivy and crown leaves',0xffffff,{side:T.DoubleSide,emissive:0x486542,emissiveIntensity:.09}),
  blooms:M('Wisteria blossoms | per-cluster dye',0xffffff,{emissive:0x857199,emissiveIntensity:.16}), leaves:M('Sap green lobe | per-cluster dye',0xffffff,{emissive:0x427646,emissiveIntensity:.11}),
  cloud:M('Blush cloud body',0xf6ebe9,{roughness:1,emissive:0xd4dbee,emissiveIntensity:.52}),
  cloudShade:M('Lilac underside of cloud',0xd6dbea,{emissive:0x96a5d1,emissiveIntensity:.44})
 };
 function batch(name,g,x,y,z,w,h,d,m,rx=0,ry=0,rz=0,color=null){
  const key=g.id+'|'+m.id;
  if(!gByM.has(key))gByM.set(key,{name,g,m,list:[]});
  gByM.get(key).list.push({x,y,z,w,h,d,rx,ry,rz,color});
 }
 const C=new T.Color(), O=new T.Object3D();
 function flush(){
  for(const {name,g,m,list} of gByM.values()){
   const o=new T.InstancedMesh(g,m,list.length);o.name=name;o.receiveShadow=true;
   for(let i=0;i<list.length;i++){
    const {x,y,z,w,h,d,rx,ry,rz,color}=list[i];
    O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.scale.set(w,h,d);O.updateMatrix();o.setMatrixAt(i,O.matrix);
    if(color!=null)o.setColorAt(i,C.set(color));
   }
   group.add(o);
  }
 }
 const vec=(x,y,z)=>new T.Vector3(x,y,z);
 function tube(parent,name,points,r,m,seg=12){
  const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>vec(...p))),seg,r,6),m);
  o.name=name;o.receiveShadow=true;parent.add(o);return o;
 }
 const seed=(a,b=0)=>{const f=Math.sin(a*75.477+b*36.159+13.27)*41358.125;return f-Math.floor(f);};
 const pCount=[0x4f7641,0x739743,0x8bb456,0x9eb859,0x517e59,0x3c6958,0x69a56c,0x5b8766];
 const wCount=[0x7452a1,0xab7ec4,0xc39dd8,0x9f8ad0,0xe7bbdd,0xd0b7ee];
 function tree(x,z,y,sz,q,n,flower=false){
  tube(group,'Leaning deciduous trunk',[[x,y,z],[x+.11*sz,y+.6*sz,z-.14*sz],[x-.05*sz,y+1.41*sz,z],[x+.24*sz,y+1.78*sz,z-.18*sz]],.052*sz,mat.cedar);
  const forks=[];
  for(let j=0;j<6;j++){
   const a=j*2.399963+q,l=(.53+seed(j,q)*.38)*sz, hx=x+Math.cos(a)*l, hz=z+Math.sin(a)*l*.76, hy=y+(1.22+.55*seed(q,j))*sz;
   const mid=[x+Math.cos(a)*l*.52,hy-.19*sz,z+Math.sin(a)*l*.36];
   tube(group,'Tapered angled canopy fork',[[x+.04*sz,y+(.48+j*.042)*sz,z],mid,[hx,hy,hz]],.026*sz,mat.cedar,7);
   forks.push([hx,hy,hz,a]);
   const side=(j%2===0?1:-1)*.44;
   tube(group,'Exposed fine twig',[mid,[hx,hy,hz],[hx+Math.cos(a+side)*.25*sz,hy+.17*sz,hz+Math.sin(a+side)*.25*sz]],.010*sz,mat.cedar,7);
  }
  for(let i=0;i<n;i++){
   const [fx,fy,fz,fa]=forks[i%forks.length];
   const a=i*2.399963+q,v=seed(q,i),r=sz*(.10+.33*v),u=sz*(.143+seed(i,q)*.155),
      lx=fx+Math.cos(a)*r,ly=fy+(-.21+seed(i,q+1)*.65)*sz,lz=fz+Math.sin(a)*r*.87;
   batch('Layered flattened inner leaf sprays',leafPuffG,lx,ly,lz,u,u*(.38+.29*v),u*.72,mat.leaves,.12*Math.sin(i),fa,.23*Math.cos(i),pCount[Math.floor(seed(i,q+3)*pCount.length)]);
   const blades=q<40?33:13;
   for(let b=0;b<blades;b++){
    const az=b*2.399963+a,h=(seed(i+q,b+38)-.49)*1.65,rr=Math.sqrt(1-h*h)*(.69+.65*seed(i*43+b,q));
    const leafScale=.040+.039*seed(b,i);
    batch('Individual canopy leaf with ridged fold',petalG,lx+Math.sin(az)*u*rr,ly+h*u*.72,lz+Math.cos(az)*u*rr*.80,leafScale*sz,leafScale*sz*.84,.38*leafScale*sz,mat.ivy,-.65+1.4*h,az,rr*1.6,pCount[(i+3*b)%pCount.length]);
   }
   if(flower&&seed(i,q+5)>.34){
    for(let stalk=0;stalk<3;stalk++){
     const l=.15+.15*seed(q+stalk,i+1),ox=.14*Math.cos(a+stalk*2.399),oz=.11*Math.sin(a+stalk*2.399);
     for(let k=0;k<8;k++){
      const spin=k*2.39996, taper=1-k*.075, rx=.029*Math.cos(spin)*taper,rz=.029*Math.sin(spin)*taper;
      batch('Tapered pendant wisteria florets',crownG,lx+(ox+rx)*sz,ly+( .05-l*k/7)*sz,lz+(.14+oz+rz)*sz,.039*sz*taper,.033*sz,.036*sz*taper,mat.blooms,.2*Math.cos(spin),spin,.32*Math.sin(spin),wCount[(k+stalk+i)%wCount.length]);
     }
    }
   }
  }
 }
 function house(x,y,z,w,d,h,style){
  const id=style%3, m=mat.plaster[id],pl=mat.roof[id], faced=z+d*.50, e=.25;
  B('Limewashed hillside houses',x,y+h*.5,z,w,h,d,m);
  B('Ledger course across the facade',x,y+h*.49,faced+.021,w+.035,.075,.051,mat.edge);
  B('Veranda sill',x,y+h*.48,faced+.19,w*0.88,.075,.40,mat.shadow);
  B('Painted balcony coping',x,y+h*.70,faced+.36,w*.85,.050,.049,mat.frame);
  for(let i=0;i<12;i++) B('Small balcony iron balusters',x+w*(i/11-.5)*.83,y+h*.589,faced+.36,.021,h*.213,.025,mat.frame);
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){
   const xx=x+(i-1)*w*.259, yy=y+h*(.28+.284*j), ww=w*.196, hh=h*.179;
   B('Deep lavender frames',xx,yy,faced+.026,ww+.041,hh+.041,.062,mat.frame);
   B('Blue panes at different angles',xx,yy,faced+.060,ww,hh,.013,mat.glass);
   B('Cross light post',xx+.011,yy,faced+.072,.028,hh,.015,mat.frame);
   for(const side of [-1,1]){
    B('Window shutter wings',xx+side*(ww*.56+.033),yy,faced+.055,.052,hh,.024,mat.shadow);
    for(let s=0;s<5;s++)B('Warm lines on shutter slats',xx+side*(ww*.56+.033),yy+hh*(s/4-.5)*.82,faced+.071,.047,.008,.008,mat.frame);
   }
  }
  const yaw=.004*(style-1), pitch=.39, l=(d/2+e)/Math.cos(pitch);
  for(const v of [-1,1]){
   const zz=z+v*(d/2+e)*.5, yy=y+h+(d/2+e)*.5*Math.tan(pitch);
   B('Beveled roof body',x,yy,zz,w+e*2,.062,l,pl,v*pitch,yaw);
   B('Roof eave fascia',x,y+h+.008,z+v*(d/2+e),w+e*2,.097,.069,mat.roof[2],0,yaw);
   const nx=Math.ceil(w/.24),nr=Math.ceil(l/.25);
   for(let j=0;j<nr;j++)for(let k=0;k<nx;k++){
    const f=(j+.55)/nr,xx=x+(k/(nx-1)-.5)*(w+e*1.50)+(j%2?.037:0),
       zz=z+v*(d/2+e)*f, yy=y+h+(d/2+e)*(1-f)*Math.tan(pitch)+.052;
    batch('Blue-violet overlapping curved roof shingle',roofTileG,xx,yy,zz,.061,l/nr*1.20,.046,mat.roof[(style+(j%5===1?1:0))%2],Math.PI/2+v*pitch,yaw,0);
   }
  }
  for(let k=0;k<10;k++)batch('Rounded clay ridge caps',roofTileG,x+(k/9-.5)*(w+e*1.6),y+h+(d/2+e)*Math.tan(pitch)+.038,z,.079,w/9,.079,mat.roof[2],0,yaw,Math.PI/2);
 }
 // Parallax stacks: ledge and wisteria before the lane; real houses before a rising forest.
 B('Hidden continuous ground below the terraces',0,-3.02,-22,72,.58,44,mat.land);
 B('Clay walkway under balcony',0,-2.66,-6.5,19,.16,8,mat.land);
 B('First elevated terrace',2.8,-1.55,-12.5,17,2.16,5.8,mat.land);
 B('Second stone terrace',5.8,.62,-17.5,21,2.12,5.9,mat.land);
 B('Third garden bank',2,2.15,-23,32,2.45,7,mat.land);
 for(const [y,z,start,width] of [[-1.65,-9.47,-6,17],[.54,-14.42,-6,21],[2.27,-19.37,-14,32]]){
  B('Coping terrace cap',start+width*.5,y+.92,z,width,.105,.33,mat.edge);
  for(let j=0;j<4;j++)for(let i=0;i<Math.floor(width/.71);i++){
   const x=start+.35+i*.71+((j%2)*.30);
   B('Staggered stone retaining blocks',x,y+j*.22+.09,z,.695,.206,.21,((i+2*j)%7===0)?mat.edge:mat.wall);
  }
 }
 // Dress the exposed lower courses and ground behind the terrace coping.
 // Paving, planter stones and stair treads are solid, with small depth gaps
 // between pieces so the lane reads from the edge of either open casement.
 const stepStone=M('Warm pale concrete stair and flagstones',0xb2adb5,{roughness:.92,emissive:0x716f95,emissiveIntensity:.28});
 const damp=M('Moss-stained face block',0x7d8e91,{emissive:0x576a6e,emissiveIntensity:.23});
 const loam=M('Earth below hedge',0x687e6a);
 for(const [start,w,y,z] of [[-5.7,16.95,-2.55,-9.46],[-4.64,20.95,-.45,-14.51],[-13.95,31.95,1.58,-19.49]]){
  for(let row=0;row<4;row++)for(let k=0;k<Math.floor(w/.61);k++){
   const x=start+.32+k*.61+(row%2)*.17;
   B('Stone lower retaining face | staggered coursing',x,y+.10+row*.226,z,.601,.218,.47,seed(k,row)>.74?damp:mat.wall);
  }
 }
 // Three actual flights, including posts, treads and curved wall rails.
 for(const [x,low,high,z0,n] of [[-.78,-2.58,-.46,-6.42,13],[2.96,-.458,1.689,-11.54,13],[5.52,1.686,3.375,-16.95,11]]){
  const rise=(high-low)/n, run=.227;
  for(let j=0;j<n;j++){
   const top=low+rise*(j+1),z=z0-j*run;
   B('Hillside stair riser',x,(low+top)*.50-.018,z,1.06,top-low+.024,run+.012,mat.edge);
   B('Slightly overhung stair nosing',x,top-.007,z+.008,1.095,.032,run+.028,stepStone);
  }
  B('Stair cap reaches the garden landing',x,high-.012,z0-(n-1)*run-.215,1.095,.032,.52,stepStone);
  for(const dx of [-.48,.48]){
   const postX=x+dx;
   for(const j of [0,4,8,n-1]){
    const y=low+rise*(j+1),z=z0-j*run;
    batch('Embedded thin stair baluster',roofTileG,postX,y+.324,z,.019,.649,.019,mat.frame);
   }
   tube(group,'Continuous sloped stair handrail',[[postX,low+rise+.648,z0+.10],[postX,low+rise*5+.648,z0-4*run],[postX,high+.648,z0-(n-1)*run]],.026,mat.frame,7);
  }
 }
 for(const [x,z,y,n] of [[-.78,-10.99,-.456,13],[2.96,-15.77,1.684,13],[5.52,-20.72,3.364,11]]){
  for(let j=0;j<n;j++){
   const f=j/n, xx=x+j*.38,zz=z+.31*Math.sin(j*.39);
   B('Individually laid slim garden paver',xx,y+.010,zz,.366,.024,.534,seed(j,n)>.76?mat.edge:stepStone,0,.11*Math.cos(j*.39),0);
  }
  for(let j=0;j<42;j++){
   const x2=x-.72+j*.19,z2=z-.57+.72*seed(j,n),r=.075+.098*seed(j,98);
   if(seed(j+4,n)>.79)continue;
   B('Garden edge stone bed',x2,y+.028,z2,.216,.058,.212,loam);
   for(let k=0;k<7;k++){
    const a=k*2.39996,x3=x2+.115*Math.cos(a),z3=z2+.16*Math.sin(a);
    batch('Groundcover leaves over path edge',petalG,x3,y+r*.69,z3,r*.48,r*.69,r*.44,mat.ivy,.57+.59*Math.sin(a),a,.6*Math.cos(a),pCount[(j+k)%pCount.length]);
   }
  }
 }
 // Moss follows the individual terrace faces as real leaves; behind the
 // balcony their former flat blocks break into draped silhouettes.
 for(const [level,y,z,x0,w] of [[0,-.72,-9.285,-5.6,16],[1,1.47,-14.22,-5.7,20.2],[2,3.20,-19.17,-12,27]]){
  for(let u=0;u<18;u++){
   const x=x0+w*(u+.3)/18,k=seed(u+11,level),drop=.21+.70*k;
   if(k>.64)continue;
   for(let j=0;j<15;j++){
    const t=j/14,a=2.4*j+u,x1=x+.22*Math.sin(a)*Math.sqrt(1-t),y1=y-t*drop,z1=z+.035+.095*Math.sin(2*a+t);
    batch('Trailing modeled ivy on retaining course',petalG,x1,y1,z1,.080*(1-t*.43),.107*(1-t*.37),.05,mat.ivy,.23*Math.cos(a),.32*Math.sin(a),a,pCount[(u+j+level)%pCount.length]);
   }
  }
 }
 house(-3.24,-2.59,-6.8,3.62,2.87,2.63,0);
 house(5.28,-.42,-13.94,3.22,2.65,2.48,1);
 house(1.27,1.69,-18.07,3.02,2.77,2.48,0);
 house(7.24,3.23,-23.10,3.21,2.45,2.54,2);
 house(-5.22,.11,-16.20,3.52,2.42,2.29,2);
 house(12.20,2.33,-20.6,3.74,2.83,2.27,0);
 tree(2.37,-4.65,-2.27,1.13,27,35,true);
 tree(-4.98,-6.37,-2.34,1.58,20,31,false);
 tree(4.96,-7.74,-2.4,1.61,29,31,false);
 tree(-1.3,-10.66,-.41,1.53,35,23,true);
 tree(8.8,-12.40,-.36,1.74,32,27,false);
 tree(5,-16.2,1.06,1.92,39,25,false);
 tree(-5.89,-18.56,1.72,1.89,48,22,false);
 // Uneven cedar and deciduous crowns form a wooded rise behind the
 // masonry. Three separately modeled slopes create genuine near/far parallax.
 const ridgeColor=[0x7f9a9e,0x65918b,0x4d7866];
 for(let k=0;k<3;k++){
  const z0=-64+14*k, baseY=2.15-.48*k;
  const verts=[], colors=[], ids=[], cols=46, bands=9;
  const ink=new T.Color();
  for(let j=0;j<=bands;j++)for(let i=0;i<=cols;i++){
   const x=(i/cols-.5)*(99-12*k),t=j/bands;
   const height=3.78+.53*k+2.2*Math.sin(x*.12+k)+.95*Math.sin(x*.29+k*.9)+Math.exp(-((x-8+16*k)**2)/160)*2.7;
   const y=baseY+height*Math.sin(Math.PI*t)**.79+.16*seed(i,j);
   verts.push(x,y,z0+(t-.5)*19);
   ink.set(ridgeColor[k]).multiplyScalar(.88+seed(i,j+61)*.21);
   colors.push(ink.r,ink.g,ink.b);
   if(j>0&&i>0){
    const c=j*(cols+1)+i;
    ids.push(c-cols-2,c-1,c,c-cols-2,c,c-cols-1);
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setIndex(ids);g.computeVertexNormals();
  const earth=new T.Mesh(g,M('Atmospheric ridge diffuse',0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:1}));
  earth.name='Sculpted ridge behind terraced lanes';group.add(earth);
  if(k===0)continue;
  for(let i=0;i<107;i++){
   const x=(seed(i,k+42)-.5)*(87-12*k),t=.37+.54*seed(i,k+86);
   const height=3.78+.53*k+2.2*Math.sin(x*.12+k)+.95*Math.sin(x*.29+k*.9)+Math.exp(-((x-8+16*k)**2)/160)*2.7;
   const y=baseY+height*Math.sin(Math.PI*t)**.79,z=z0+(t-.5)*19;
   const width=.61+.91*seed(i,k+11), tall=.90+1.31*seed(i,k+25);
   for(let j=0;j<6;j++){
    const a=j*2.399963, b=1-j*.13;
    batch('Layered cedar silhouette on ridge',leafPuffG,x+Math.cos(a)*width*.38*b,y+tall*(.19+j*.14),z+Math.sin(a)*width*.28*b,width*b,tall*.29,width*.78*b,mat.leaves,0,a,.1*Math.cos(a),pCount[(i+2*j+k)%pCount.length]);
   }
  }
 }
 // Lower flowering trees frame the view rather than fill the open panes.
 tree(-3.3,-5.6,-2.49,1.32,34,22,true);
 tree(5.9,-11.15,-.47,1.65,35,25,false);
 tree(-3.9,-13.74,-.12,1.64,31,25,false);
 // Smooth-union field of elliptical volume lobes, surfaced with marching
 // tetrahedra. Unlike overlapping spheres it has a single continuous skin.
 const cloudPuffy=M('Pearlescent cloud volume surface',0xffffff,{vertexColors:true,emissive:0xbccce7,emissiveIntensity:.32});
 function cloud(seed0,x0,y0,z0){
  const lobes=Array.from({length:8},(_,j)=>{
   const f=seed(j,seed0),u=j/7;
   const heap=Math.max(0,1-Math.abs(u-.42)*2.2);
   return [(u-.5)*5.55,.14+f*.38+heap*.91,(seed(j,44+seed0)-.50)*.67,1.08+f*.43,.42+f*.48,1.06+f*.38];
  });
  lobes.push([-.7,.11,.0,3.52,.42,1.12]);
  const sdf=(x,y,z)=>{
   let d=100;
   for(const [a,b,c,w,h,l] of lobes){
    const nd=Math.hypot((x-a)/w,(y-b)/h,(z-c)/l)-1,k=Math.max(0,.31-Math.abs(d-nd))/.31;
    d=Math.min(d,nd)-k*k*.0775;
   }
   return d;
  };
  const nx=47,ny=20,nz=18,g=[],f=[];
  for(let z=0;z<=nz;z++)for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
   const p=[9.6*(x/nx-.5),3.2*(y/ny-.26),4.3*(z/nz-.5)];
   g.push(p);f.push(sdf(...p));
  }
  const id=(x,y,z)=>x+y*(nx+1)+z*(nx+1)*(ny+1), pos=[], normal=[], clr=[];
  const tets=[[0,1,3,7],[0,1,5,7],[0,2,3,7],[0,2,6,7],[0,4,5,7],[0,4,6,7]];
  const edge=(a,b)=>{
   const u=f[a]/(f[a]-f[b]);
   return g[a].map((e,k)=>e+(g[b][k]-e)*u);
  };
  const grad=([x,y,z])=>vec(sdf(x+.018,y,z)-sdf(x-.018,y,z),sdf(x,y+.018,z)-sdf(x,y-.018,z),sdf(x,y,z+.018)-sdf(x,y,z-.018)).normalize();
  const bottom=new T.Color(0xc7c5e0), top=new T.Color(0xfff3ed);
  function tri(a,b,c){
   if(vec(...b).sub(vec(...a)).cross(vec(...c).sub(vec(...a))).dot(grad(a))<0)[b,c]=[c,b];
   for(const p of [a,b,c]){
    const n=grad(p);pos.push(...p);normal.push(n.x,n.y,n.z);
    clr.push(...bottom.clone().lerp(top,Math.min(1,Math.max(0,(p[1]+.43)/2.10))).toArray());
   }
  }
  for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
   const nodes=[id(x,y,z),id(x+1,y,z),id(x,y+1,z),id(x+1,y+1,z),id(x,y,z+1),id(x+1,y,z+1),id(x,y+1,z+1),id(x+1,y+1,z+1)];
   if(nodes.every(k=>f[k]>0)||nodes.every(k=>f[k]<=0))continue;
   for(const ids of tets){
    const p=ids.map(i=>nodes[i]),inSet=p.filter(k=>f[k]<0),out=p.filter(k=>f[k]>=0);
    if(inSet.length===1)tri(...out.map(n=>edge(inSet[0],n)));
    else if(out.length===1)tri(...inSet.map(n=>edge(out[0],n)));
    else if(inSet.length===2) {
     const a=edge(inSet[0],out[0]),b=edge(inSet[0],out[1]),c=edge(inSet[1],out[0]),d=edge(inSet[1],out[1]);
     tri(a,b,c);tri(b,d,c);
    }
   }
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('normal',new T.Float32BufferAttribute(normal,3)).setAttribute('color',new T.Float32BufferAttribute(clr,3));
  const o=new T.Mesh(geo,cloudPuffy);o.name='Continuous sculpted cloud bank';o.position.set(x0,y0,z0);group.add(o);
 }
 for(let i=0;i<4;i++)cloud(61+i,-14+i*8.7,9+(i%2)*1.68,-29-i*2.1);
 for(const [x,z,b] of [[-.40,-8,-2.35],[4.4,-16,-.25],[-7.8,-18,.3]]){
  batch('Slim neighborhood telegraph pole',roofTileG,x,b+2.23,z,.074,4.46,.073,mat.frame,0,0,.027);
  B('Offset pole crossbar',x,b+4.12,z,.91,.058,.093,mat.shadow,0,.16);
  for(const side of [-.37,.37])batch('Ceramic pole caps',roofTileG,x+side,b+4.23,z,.036,.163,.036,mat.edge);
 }
 for(let i=0;i<3;i++)tube(group,'Slack overhead electric cable',[
  [-9,-.15+i*.275,-5.18],[-3.7,1.04+i*.218,-6.7],[-.4,1.78+i*.23,-8],
  [1.6,2.00+i*.23,-11.8],[4.4,3.62+i*.15,-16],[9.8,4.29+i*.20,-19]],.009,mat.line,26);
 flush();
 // Delicate accessories differentiating the design beyond the shared shell.
 const rose=M('Soft lilac painted pottery',0xb5a0b9,{roughness:.5}), paper=M('Peach porcelain beading',0xedcbb6,{roughness:.65}),
       metal=M('Darkened bronze curtain fittings',0xa58162,{metalness:.28,roughness:.52}),
       thread=M('Pale violet silk embroidered tassels',0xab94bc);
 const shape=(parent,name,g,m,x,y,z)=>{
  const o=new T.Mesh(g,m);o.position.set(x,y,z);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
 };
 for(const [i,x] of [[0,-1.58],[1,1.60]]){
  const side=i?1:-1,y=1.385,z=-2.005;
  const ring=shape(room,'Bronze curtain loop',new T.TorusGeometry(.055,.0065,8,26,Math.PI*1.62),metal,x,y,z);
  ring.rotation.y=side*.32;ring.rotation.z=side*.37;
  tube(room,'Twisted curtain tie silk',[[x-side*.13,y+.15,z+.003],[x-side*.045,y+.075,z+.065],[x+side*.033,y-.019,z+.06],[x+side*.043,y-.09,z+.041]],.0065,thread,12);
  shape(room,'Teardrop tie tassel',new T.CylinderGeometry(.012,.024,.071,12),thread,x+side*.043,y-.116,z+.04);
 }
 const accent=new T.Group();accent.name='Glazed lavender bud vase with dried branch';accent.position.set(-.40,.901,-2.172);room.add(accent);
 const vasePts=[[.001,0],[.040,0],[.052,.012],[.057,.045],[.051,.082],[.030,.108],[.025,.127],[.029,.140],[.022,.142],[.019,.130],[.019,.113]].map(([x,y])=>new T.Vector2(x,y));
 shape(accent,'Hand-thrown lilac glazed bud vase',new T.LatheGeometry(vasePts,30),rose,0,0,0);
 shape(accent,'Porcelain rim trim',new T.TorusGeometry(.0269,.0027,8,30),paper,0,.14,0).rotation.x=Math.PI/2;
 const dry=M('Dried sprig stems',0x84816d),petal=M('Ivory dried blooms',0xefc6bf), violet=M('Dried violet petals',0xc6aad3);
 for(let i=0;i<4;i++){
  const a=-.80+i*.81,x=.087*Math.sin(a),z=.03*Math.cos(a),y=.239+.033*seed(i,7);
  tube(accent,'Thin dried sprig',[[0,.104,0],[x*.35,.185,z*.55],[x,y,z]],.0024,dry,9);
  for(let j=0;j<3;j++)shape(accent,'Small preserved flower head',new T.IcosahedronGeometry(.0075+(j%3)*.0012,1),j%2?violet:petal,x+.013*Math.cos(j*2.399),y-j*.012,z+.011*Math.sin(j*2.399));
 }
 return {sun:[-5.2,4.1,-9.5],sunColor:0xffca9d,sunPower:3.20,sky:0x7fa9ed,haze:0xa6bada,fill:0xb4a2ee,contrast:.36};
}
