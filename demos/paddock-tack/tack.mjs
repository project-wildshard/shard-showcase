import * as T from 'three';
export const seed=i=>{const n=Math.sin(i*127.13+24.17)*43758.5453;return n-Math.floor(n)};
const palette={oak:['#563a25','#98623a','#2d251c'],pale:['#cfad7d','#e5c28f','#795a37'],teal:['#426a5d','#789282','#263d39'],stone:['#81715d','#bca88a','#494842'],clay:['#854c39','#c48358','#432c2a'],leather:['#532c22','#9d6046','#251a15'],pad:['#755748','#976f59','#302a29']};
function grain(name){
  const c=document.createElement('canvas');c.width=128;c.height=256;
  const ctx=c.getContext('2d'),[body,hi,low]=palette[name];
  ctx.fillStyle=body;ctx.fillRect(0,0,128,256);
  const stone=name==='stone'||name==='clay'||name==='leather', cloth=name==='pad';
  for(let i=0;i<3100;i++){
    const x=seed(i+4)*128,y=seed(i+567)*256,s=seed(i+71);
    ctx.globalAlpha=.02+s*(stone?.33:.19);ctx.fillStyle=i%2?hi:low;
    ctx.fillRect(x,y,stone?1+3*s:cloth?2+s:1.1,stone?1+2*s:cloth?1:2+s*31);
  }
  for(let i=0;i<(stone?36:48);i++){
    const x=seed(i*17)*128,y=seed(i*41+5)*256,s=seed(i*13+7);
    ctx.strokeStyle=i%3?low:hi;ctx.globalAlpha=.065+s*.16;ctx.lineWidth=.5+s*1.45;
    ctx.beginPath();ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+(stone?26:7)*s,y+10,x-(stone?20:3)*s,y+(stone?11:145)*s);ctx.stroke();
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
const mats=new Map(),textures=new Map();
export function mat(name,tint=1){
  const key=name+'-'+tint;if(mats.has(key))return mats.get(key);
  const mapped=palette[name];
  const colors={iron:'#555454',bronze:'#bb925c',glass:'#eac58b',rope:'#bca884',dark:'#322820'};
  if(mapped&&!textures.has(name))textures.set(name,grain(name));
  const o=new T.MeshStandardMaterial({color:mapped?'#ffffff':colors[name],map:mapped?textures.get(name):null,
    roughness:name==='glass'?.28:name==='bronze'?.42:.83,metalness:name==='iron'?.55:name==='bronze'?.62:0});
  o.color.multiplyScalar(tint);o.name=key;mats.set(key,o);return o;
}
const boxes=new Map();
export function box(p,name,x,y,z,w,h,d,m,rz=0,ry=0){
  const k=[w,h,d].join(',');if(!boxes.has(k))boxes.set(k,new T.BoxGeometry(w,h,d));
  const o=new T.Mesh(boxes.get(k),typeof m==='string'?mat(m):m);o.name=name;
  o.position.set(x,y,z);o.rotation.set(0,ry,rz);p.add(o);return o;
}
export function beam(p,name,a,b,w,d,m){
  const u=new T.Vector3(...a),v=new T.Vector3(...b).sub(u);
  const o=box(p,name,...u.addScaledVector(v,.5),w,v.length(),d,m);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;
}
export function tube(p,name,points,r,m){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
  const o=new T.Mesh(new T.TubeGeometry(path,Math.max(12,points.length*3),r,7,false),mat(m));o.name=name;p.add(o);return o;
}
function cylinder(p,name,x,y,z,rt,rb,h,m,sides=12){
  const o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,sides),mat(m));o.name=name;o.position.set(x,y,z);p.add(o);return o;
}
function tiltedTile(p,x,z){
  const y=2.92-.27*z;
  const o=new T.Mesh(new T.CylinderGeometry(.086,.070,.66,9,1,false,Math.PI/2,Math.PI),mat('clay'));
  o.rotation.set(Math.PI/2+.264,0,0);o.position.set(x,y+.052,z);p.add(o);
}
export function porch(){
  const g=new T.Group();g.name='WSC-MODULE-038 Tack porch';
  for(let i=0;i<3;i++)for(let j=0;j<10;j++){
    const x=(j-4.5)*.513+(i%2?.10:-.04),z=(i-1)*1.04;
    box(g,'split threshold paver',x,.06+seed(i*10+j)*.016,z,.49,.12,1.009,mat('stone',.73+.34*seed(i*10+j+3)),0,(seed(i*10+j+45)-.5)*.025);
  }
  for(const x of [-2.18,2.18])for(const z of [-1.24,1.26]){
    box(g,'stone post shoe',x,.245,z,.40,.34,.39,'stone',0,.027*x);
    box(g,'post seat',x,.445,z,.29,.11,.29,'iron');
    beam(g,'rough sawn structural oak',[x,.50,z],[x,2.76-.27*z,z],.235,.25,'oak');
    for(const y of [.58,2.40-.27*z]){
      const peg=cylinder(g,'pegged joint',x,y,z+.139,.023,.023,.03,'iron',8);peg.rotation.x=Math.PI/2;
    }
  }
  for(const z of [-1.24,1.26]){
    const y=2.70-.27*z;
    beam(g,'eave tie',[-2.57,y,z],[2.57,y,z],.19,.19,'oak');
    for(const dir of [-1,1])
      tube(g,'curved knee brace',[[dir*2.18,y-.59,z],[dir*2.07,y-.34,z],[dir*1.88,y-.13,z],[dir*1.62,y-.05,z]],.058,'oak');
  }
  for(let i=0;i<12;i++){
    const x=(i-5.5)*.443;
    beam(g,'overhanging rafter',[x,3.35,-1.67],[x,2.45,1.70],.090,.14,'pale');
  }
  for(let i=0;i<7;i++){
    const z=-1.52+i*.49;
    const deck=box(g,'overlapped roof course',0,2.92-.27*z,z,5.26,.047,.56,mat('clay',.79+.13*seed(i)));
    deck.rotation.x=.264;
    for(let j=0;j<26;j++)tiltedTile(g,(j-12.5)*.201,z);
  }
  beam(g,'front fascia',[-2.66,2.43,1.73],[2.66,2.43,1.73],.075,.20,'teal');
  for(let i=0;i<25;i++){
    const x=(i-12)*.174;
    box(g,'vented back plank',x,1.22,-1.23,.155,1.47,.044,mat('teal',.66+.39*seed(i+93)),0,(seed(i+5)-.5)*.015);
  }
  for(const y of [.61,1.59]) beam(g,'back plank ledger',[-2.22,y,-1.19],[2.22,y,-1.19],.075,.115,'oak');
  beam(g,'iron rain gutter',[-2.66,2.46,1.79],[2.68,2.41,1.79],.109,.072,'iron');
  tube(g,'turned downpipe',[[2.61,2.43,1.79],[2.7,2.19,1.79],[2.62,2.02,1.52],[2.45,1.85,1.40],[2.44,.28,1.40],[2.62,.19,1.55]],.045,'iron');
  return g;
}
function leatherCap(p,name,w,l,h,offset=0){
  const pos=[],uv=[],indices=[],n=24,m=24;
  for(let side=0;side<2;side++)for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const u=i/n*2-1,v=j/m*2-1;
    const waist=.90-.18*Math.exp(-((v+.06)**2)*14)+.08*v;
    const z=v*l/2-.04*u*u*Math.sin(3*v);
    const x=u*w/2*waist;
    const flared=.063*Math.pow(Math.abs(u),5)*Math.exp(-((v-.10)**2)*3);
    const rise=.116*Math.exp(-((v+.88)**2)*13)+.074*Math.exp(-((v-.78)**2)*12);
    const y=h+offset+rise-flared-.245*(1-Math.sqrt(Math.max(0,1-.98*u*u)))-side*.014;
    pos.push(x,y,z);uv.push(i/n,j/m);
  }
  const layer=(m+1)*(n+1);
  for(let side=0;side<2;side++)for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const a=side*layer+j*(n+1)+i,b=a+n+1;
    indices.push(...(side?[a,a+1,b,b,a+1,b+1]:[a,b,a+1,b,b+1,a+1]));
  }
  const rim=[];
  for(let i=0;i<=n;i++)rim.push(i);
  for(let j=1;j<=m;j++)rim.push(j*(n+1)+n);
  for(let i=n-1;i>=0;i--)rim.push(m*(n+1)+i);
  for(let j=m-1;j>=1;j--)rim.push(j*(n+1));
  for(let i=0;i<rim.length;i++){
    const a=rim[i],b=rim[(i+1)%rim.length];indices.push(a,b,a+layer,b,b+layer,a+layer);
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
    .setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  const o=new T.Mesh(geo,mat(name));p.add(o);
  const edge=rim.filter((_,i)=>i%3===0).map(i=>pos.slice(i*3,i*3+3));
  edge.push(edge[0]);tube(p,name+' bound hem',edge,name==='pad'?.010:.007,name==='pad'?'rope':'leather');
}
export function stand(){
  const g=new T.Group();g.name='WSC-PROP-084 Saddled tack stand';
  for(const z of [-.35,.35]){
    for(const s of [-1,1])
      beam(g,'splayed saddle horse leg',[s*.34,.025,z],[s*.10,.94,z],.091,.096,'oak');
    beam(g,'tack cross stretcher',[-.23,.44,z],[.23,.44,z],.07,.105,'pale');
  }
  beam(g,'saddle stand spine',[0,.92,-.54],[0,.92,.54],.22,.11,'oak');
  leatherCap(g,'pad',1.04,1.19,1.16,-.04);
  leatherCap(g,'leather',.83,.91,1.18);
  for(const s of [-1,1]){
    const fender=new T.Shape();
    fender.moveTo(-.105,.195);fender.bezierCurveTo(.040,.220,.117,.144,.111,.074);
    fender.bezierCurveTo(.096,-.026,.018,-.154,-.047,-.196);
    fender.bezierCurveTo(-.109,-.183,-.119,-.101,-.112,-.015);fender.closePath();
    const panel=new T.Mesh(new T.ExtrudeGeometry(fender,{depth:.008,bevelEnabled:true,
      bevelSize:.009,bevelThickness:.006,bevelSegments:2,curveSegments:8}),mat('leather',.85));
    // Extruded accessory UVs are in shape units; remap into its one leather patch.
    const raw=panel.geometry.attributes.uv;
    for(let i=0;i<raw.count;i++)raw.setXY(i,raw.getX(i)+.5,raw.getY(i)+.5);
    if(!panel.geometry.index)panel.geometry.setIndex(Array.from({length:panel.geometry.attributes.position.count},(_,i)=>i));
    panel.rotation.set(.12,s*Math.PI*.5,.10*s);
    panel.position.set(s*.355,.865,.205);
    g.add(panel);
    tube(g,'hanging leather strap',[[s*.32,1.09,.18],[s*.39,.94,.21],[s*.38,.76,.25],[s*.42,.60,.29]],.023,'leather');
    tube(g,'stirrup iron',[[s*.42,.63,.29],[s*.48,.56,.14],[s*.48,.45,.15],[s*.48,.42,.30],[s*.48,.46,.44],[s*.45,.57,.45],[s*.42,.63,.29]],.019,'bronze');
  }
  return g;
}
