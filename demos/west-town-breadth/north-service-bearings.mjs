import * as T from 'three';

const color=s=>new T.Color(s);
const r=n=>{const k=Math.sin(n*61.873+7.07)*19783.53;return k-Math.floor(k);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
// Apertures are limited to the measured blind side of the existing west wall.
// The original west sash starts at z = -44.69; new trim ends before it.
export const stockLoftOpenings=[
 {u:-4.143,base:1.16,span:1.421,head:3.1,camber:.26,t:'stock'},
 {u:-4.143,base:5.28,span:1.528,head:6.87,camber:.34,t:'louvre'}
];
export function stockLoftOutline({u,base,span,head,camber}){
 const a=span/2;
 return [[u-a,base],[u+a,base],[u+a,head],
  ...Array.from({length:20},(_,i)=>{const a0=Math.PI*(i+1)/20;return [u+a*Math.cos(a0),head+camber*Math.sin(a0)];})];
}
export function seatWestStockLoft({d,t,prism,limit,depth=.32}){
 const stone=color('#958977'),cap=color('#b7a385'),wood=color('#544437'),iron=color('#484642'),black=color('#332e26');
 const box=(m,u,y,z,w,h,q,c)=>d.box(m,w,h,q,u,y,z,c,t);
 const p=(m,poly,z0,z1,c,seed)=>d.add(m,prism(poly,z0,z1),c,t,.024,seed);
 const a0=-limit+.035,a1=-2.974;
 let blocks=0;
 const fullBase=1.105;
 for(let row=0;row<12;row++){
  const bottom=.027+row*.341,top=bottom+.32;
  for(let u=a0+(row%2)*.025,j=0;u<a1-.079;j++){
   const end=Math.min(a1,u+.384+.31*r(row*971+j*59));
   if(end-u<.08)break;
   const cut=stockLoftOpenings.some(o=>top>o.base-.048&&bottom<o.head+o.camber+.12&&end>o.u-o.span/2-.14&&u<o.u+o.span/2+.14);
   if(!cut){
    const c=.021+.018*r(97+row*62+j*139),low=.007+.019*r(row*72+j);
    p('limestone',[[u+c,bottom+low],[end-c,bottom],[end,bottom+.092],[end-.021,top-.012],[u+c,top],[u,bottom+.079]],
      -.025,top<fullBase?.11+.024*r(j+row*61):.041+.028*r(row*541+j*45),
      stone.clone().lerp(cap,.11+.37*r(771+row*47+j*97)).multiplyScalar(.87+.14*r(row*62+j*13)),row*31+j);
    blocks++;
   }
   u=end+.013;
  }
 }
 for(const [i,o] of stockLoftOpenings.entries()){
  const {u,base,span,head,camber}=o,a=span/2;
  p('oak',stockLoftOutline(o),-depth-.051,-depth+.016,black);
  for(const side of [-1,1])for(let j=0;j<6;j++){
   const height=(head-base)/6,xx=u+side*(a+.096),yy=base+(j+.5)*height;
   box('limestone',xx,yy,.036,.205,height-.014,.211,cap.clone().lerp(stone,.35+.39*r(j*91+i*13+side)));
  }
  for(let j=0;j<17;j++){
   const x0=Math.PI*(j+.031)/17,x1=Math.PI*(j+.958)/17;
   const width=.174+(j===8?.029:.02*r(j*75+i*75));
   const g=(u0,offset)=>[u+(a+offset)*Math.cos(u0),head+(camber+.79*offset)*Math.sin(u0)];
   p('limestone',[g(x0,0),g(x0,width),g(x1,width),g(x1,0)],-.062,.119,cap.clone().lerp(stone,.21+.39*r(96+i*68+j*75)),j);
  }
  box('limestone',u,base-.077,.040,span+.35,.154,.258,stone.clone().lerp(cap,.22));
  if(!i){
   for(let j=0;j<12;j++){
    const xx=u+(j-5.5)*span/12;
    box('oak',xx,(head+base)/2,-.232,span/12-.008,head-base-.041,.077,wood.clone().multiplyScalar(.71+.30*r(j*62)));
   }
   for(const y of [base+.39,head-.36])box('iron',u,y,-.165,span-.086,.052,.048,iron);
   box('oak',u,(head+base)*.5,-.157,.069,head-base,.093,wood);
  }else{
   for(let j=0;j<12;j++){
    const y=base+.089+(head-base-.12)*j/12;
    d.add('oak',new T.BoxGeometry(span-.046,.09,.163).rotateX(-.48).translate(u,y,-.235),wood.clone().multiplyScalar(.74+.24*r(j*61)),t,.017);
   }
   box('oak',u,(head+base)*.5,-.127,.086,head-base,.080,wood);
  }
 }
 // The continuous carved sill ties lower ashlar, arch and roof together;
 // this is a wall cap, not a beam across the alley.
 p('limestone',[[a0,4.161],[a1,4.161],[a1,4.329],[a0,4.329]],-.031,.149,cap.clone().lerp(stone,.25),3);
 for(let k=0;k<12;k++){
  const u=a0+(k+.5)*(a1-a0)/12,span=(a1-a0)/12-.012;
  box('limestone',u,4.337,.025,span,.084,.229,cap.clone().multiplyScalar(.81+.20*r(k*81)));
 }
 return {ashlar:blocks,stockRecesses:stockLoftOpenings.length,span:[a0,a1],maxStreetProjection:.170,blindWallOnly:true};
}

// The rope loft gets a real boarded lean-to carried by wall brackets;
// both existing bays and the old clearance line stay open.
export function seatRopeWorkshopRoof({d,t,y,u,w,prism,surf}){
 const wood=color('#5c5746'),slate=color('#59635e'),edge=color('#766648'),canvas=color('#8e7851');
 const low=y-.43,run=.77,x0=u-w/2,x1=u+w/2;
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 const roofPt=(x,z)=>[x,y-(y-low)*(z-.075)/(run-.075),z];
 // A full sacrificial deck covers every course and is visible between
 // the rafters from player height. Offset its plane from all tile planes.
 const deckZ=[.058,run+.006];
 const dk=[roofPt(x0-.022,deckZ[0]),roofPt(x1+.022,deckZ[0]),
   roofPt(x0-.022,deckZ[1]),roofPt(x1+.022,deckZ[1])].map(([x,y,z])=>[x,y-.046,z]);
 const dkVerts=[...dk,...dk.map(([x,y,z])=>[x,y-.032,z])].flat();
 d.add('oak',surf(dkVerts,[0,2,1,1,2,3,4,5,6,5,7,6,0,4,2,2,4,6,1,3,5,3,7,5,2,6,3,3,6,7,0,1,4,1,5,4]),
  wood.clone().multiplyScalar(.72),t,.019);
 // The first course meets a continuous flashing strip under the upper wall.
 box('oak',u,y-.035,.059,w+.126,.190,.18,wood);
 for(let k=0;k<5;k++){
  const xx=x0+.083+(w-.166)*k/4;
  d.bar('oak',[xx,y-.070,.055],[xx,low-.088,run-.044],.113,.107,wood,t);
  if(k%2===0)d.bar('oak',[xx,low-.41,.064],[xx,low-.112,run-.054],.094,.11,wood,t);
 }
 for(let row=0;row<3;row++){
  const a=.067+.237*row,b=Math.min(run+.025,a+.279);
  const step=w/11;
  for(let k=-1;k<12;k++){
   const l=Math.max(x0,x0+(k+.49*(row%2))*step+.006),h=Math.min(x1,x0+(k+1+.49*(row%2))*step-.006);
   if(h-l<.055)continue;
   const top=[roofPt(l,a),roofPt(h,a),roofPt(l,b),roofPt(h-.01*r(row*119+k*67),b)].map(([x,y,z])=>[x,y+.013*(2-row),z]);
   const verts=[...top,...top.map(([x,y,z])=>[x,y-.021,z])].flat();
   const tris=[0,2,1,1,2,3,4,5,6,5,7,6,0,4,2,2,4,6,1,3,5,3,7,5,2,6,3,3,6,7];
   d.add('tile',surf(verts,tris),slate.clone().lerp(edge,.17+.12*r(k*67+row*94)).multiplyScalar(.83+.26*r(k*713+row*15)),t,.024);
  }
 }
 box('oak',u,low-.10,run-.019,w+.11,.158,.127,wood.clone().lerp(edge,.2));
 for(const x of [x0,x1])d.bar('oak',[x,y-.011,.047],[x,low-.073,run+.029],.115,.095,wood,t);
 // A short length of wrapped rope is the pull on the original high hatch,
 // not a dropped sign or prop in the traversal lane.
 const pul=new T.CatmullRomCurve3(Array.from({length:19},(_,k)=>{
  const a=k/18*Math.PI*2;
  return new T.Vector3(u+w*.346+.092*Math.cos(a),y-.37+.118*Math.sin(a),.127+.008*Math.cos(a));
 }),true);
 d.add('linen',new T.TubeGeometry(pul,20,.014,5,true),canvas,t);
 return {roofCourses:3,fullUnderdeck:true,wallRafters:5,brackets:3,maxProjection:.858,minimumNewHeight:low-.476,retainsBothBays:true};
}

// Narrow exposed sand at the foot of the delivery walls is the original
// continuous floor mesh. Finish that one material below the old setts,
// whose geometry, trim, thresholds and roughness are not replaced.
export function bedNorthDeliveryLane(base){
 const candidates=[];
 base.traverse(o=>{
  if(o.isMesh&&o.name==='source_ground_plane_and_added_circulation'
      &&o.material?.name.split(' · ')[0]==='W0b sand')candidates.push(o);
 });
 if(candidates.length!==1)throw Error('North delivery bed requires the original sand mesh');
 const [mesh]=candidates,source=mesh.material,next=source.clone();
 next.name=source.name+' · north delivery bedding';
 next.customProgramCacheKey=()=>source.customProgramCacheKey()+'|w196-delivery-bed';
 next.onBeforeCompile=(s,r)=>{
  source.onBeforeCompile.call(source,s,r);
  s.vertexShader='varying vec2 w196Road;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n w196Road=(modelMatrix*vec4(transformed,1.)).xz;');
  s.fragmentShader=`
  varying vec2 w196Road;
  float w196rand(vec2 p){vec3 q=fract(vec3(p.xyx)*.103);q+=dot(q,q.yzx+33.19);return fract((q.x+q.y)*q.z);}
  float w196noise(vec2 p){vec2 f=fract(p),i=floor(p);vec2 u=f*f*(3.-2.*f);
    return mix(mix(w196rand(i),w196rand(i+vec2(1,0)),u.x),mix(w196rand(i+vec2(0,1)),w196rand(i+1.),u.x),u.y);}
  `+s.fragmentShader.replace('#include <alphamap_fragment>',`
  {
   vec2 v=w196Road;
   vec2 mask=min(v-vec2(-91.78,-47.91),vec2(-79.77,-45.13)-v);
   float fade=smoothstep(0.,.91,mask.x)*smoothstep(0.,.185,mask.y);
   if(fade>0.){
    float broken=.54*w196noise(v*vec2(2.28,1.76))+.46*w196noise(v*vec2(.62,4.73));
    float grains=w196noise(v*25.);
    float wet=smoothstep(.31,.75,w196noise(v*vec2(.88,5.37)));
    vec3 bed=mix(vec3(.187,.167,.129),vec3(.139,.137,.105),wet);
    bed*=.79+.29*broken+.15*grains;
    diffuseColor.rgb=mix(diffuseColor.rgb,bed,fade);
   }
  }
  #include <alphamap_fragment>`);
 };
 mesh.material=next;
 return {mesh:mesh.name,bounds:[-91.78,-47.91,-79.77,-45.13],phase:'original sand under retained paving',nativeGeometryChanged:false};
}
