import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const tones={
 wall:['#55594f',.94], aged:['#4a3b2e',.85], shelf:['#7d5c43',.77],
 loom:['#324c50',.88], clay:['#9b624b',.69], belly:['#787f67',.41],
 slip:['#b0a18b',.58], iron:['#4d514b',.65], sisal:['#816747',.91], ashlar:['#79745a',.91], chalk:['#898169',.95], shutter:['#3e5247',.88],
};
export function buildTradeWindow(){
 const g=new T.Group(),bits=new Map();
 g.name='Non-walkable Rook west trade recess';
 const add=(key,geo,x,y,z,tilt=0)=>{
  if(tilt)geo.rotateZ(tilt);
  geo.translate(x,y,z);
  if(!bits.has(key))bits.set(key,[]);
  bits.get(key).push(geo);
 };
 const box=(key,w,h,d,x,y,z,tilt)=>add(key,new T.BoxGeometry(w,h,d),x,y,z,tilt);
 // A deep plaster back and dark jambs. Display stays behind the existing sill.
 box('wall',1.762,1.568,.049,0,1.666,-1.328);
 for(const x of [-.855,.855])box('aged',.076,1.568,1.34,x,1.666,-.615);
 for(const y of [.895,2.422])box('aged',1.762,.075,1.34,0,y,-.615);
 box('shelf',1.53,.065,.52,-.036,1.285,-.71);
 box('aged',.895,.055,.35,.307,1.891,-1.015);
 for(const x of [-.673,.611])box('aged',.085,.337,.24,x,1.10,-.85);
 const jar=(key,x,y,z,r,h,style)=>{
  const profile=(style?[[.62,0],[.85,.06],[1,.28],[.96,.51],[.80,.68],[.52,.82],[.52,.95],[.61,1],[.46,1],[.40,.91],[.45,.82],[.45,.4]]:
  [[.61,0],[.85,.06],[.97,.21],[1,.39],[.92,.55],[.61,.74],[.48,.93],[.56,1],[.43,1],[.45,.87],[.43,.78],[.42,.4]]);
  const path=new T.SplineCurve(profile.map(([u,v])=>new T.Vector2(r*u,h*v)));
  const points=path.getPoints(26).map(p=>new T.Vector2(Math.max(.01,p.x),Math.max(0,Math.min(1.007*h,p.y))));
  add(key,new T.LatheGeometry(points,30),x,y,z);
 };
 jar('slip',.43,1.317,-.62,.195,.37,1);
 jar('belly',.06,1.317,-.68,.145,.285,0);
 jar('clay',.56,1.922,-1.08,.088,.215,1);
 jar('slip',.29,1.922,-1.10,.069,.144,0);
 // Dark usable storage and one coil beside the taller pots.
 for(let j=0;j<6;j++)box('aged',.083,.296,.032,.175+j*.089,1.045,-.573);
 box('shelf',.583,.047,.047,.396,1.130,-.547);
 box('iron',.049,.026,.025,.41,1.075,-.52,.05);
 for(let j=0;j<3;j++){
  const q=new T.TorusGeometry(.091+j*.004,.013,7,28).rotateX(Math.PI/2).rotateZ(.19*j);
  add('sisal',q,-.285+j*.005,1.334+j*.019,-.589+j*.007);
 }
 const cloth=new T.PlaneGeometry(.69,.735,21,20);
 for(let j=0;j<cloth.attributes.position.count;j++){
  const x=cloth.attributes.position.getX(j),y=cloth.attributes.position.getY(j);
  const f=Math.max(0,.5-y/.735),z=.029*Math.sin(x*43.+2*y)+.016*f*Math.sin(x*67.+7*y);
  cloth.attributes.position.setXYZ(j,x*(1.+.07*f)+.055*f,y+f*.018*Math.sin(x*31),z);
 }
 cloth.computeVertexNormals();add('loom',cloth,-.44,1.870,-.445,-.066);
 add('aged',new T.CylinderGeometry(.020,.020,.75,10).rotateZ(Math.PI/2),-.46,2.248,-.452,-.066);
 // A segmented shallow plaster arch and cut stone returns set behind the old casing.
 // Keep openings original width and keep masonry strictly behind the sill's front edge.
 const chip=(n)=>{const f=Math.sin(n*21.783+.73)*18724.26;return f-Math.floor(f);};
 const masonry=(key,outline,depth,z,bevel)=>{
  const sh=new T.Shape();
  outline.forEach(([x,y],i)=>sh[i?'lineTo':'moveTo'](x,y));sh.closePath();
  add(key,new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2}),0,0,z);
 };
 const arc=(x)=>2.344-.309*Math.pow(Math.abs(x)/.853,1.83);
 for(let i=0;i<9;i++){
  const l=-.836+i*.186,r=l+.168,j=(chip(i)-.5)*.028;
  const lin=arc(l)+j,rin=arc(r)+j;
  masonry(i%3?'ashlar':'chalk',[[l,lin+.009],[(l+r)/2,arc((l+r)/2)+j],[r,rin+.006],[r+.009,2.454],[l-.009,2.454]],.174,-.204,.006);
 }
 for(let side of [-1,1])for(let i=0;i<5;i++){
  const y=.941+i*.218,x=.804+(chip(i+9*side)-.5)*.025,b=.866;
  const points=[[side*x,y+.008],[side*b,y],[side*b,y+.194],[side*x,y+.202],[side*(x-.010),y+.151]];
  masonry(i%4?'ashlar':'chalk',side===1?points:points.slice().reverse(),.171,-.198+chip(i+4)*.029,.006);
 }
 // One shutter parked diagonally inside the eastern jamb, held by short iron hinges.
 const leaf=(key,w,h,d,u,y,front)=>{
  const g=new T.BoxGeometry(w,h,d).translate(u,0,front).rotateY(-.93);
  add(key,g,.758,y,-.046);
 };
 for(let i=0;i<4;i++)leaf('shutter',.054,1.015,.034,-.026-.054*i,1.451,.003);
 for(const y of [1.032,1.863])leaf('aged',.224,.064,.035,-.103,y,.031);
 for(const y of [1.127,1.801])leaf('iron',.089,.036,.029,-.025,y,.047);
 leaf('iron',.041,.107,.023,-.187,1.452,.053);
 for(const [key,parts] of bits){
  const [color,roughness]=tones[key];
  const geom=mergeGeometries(parts.map(p=>p.index?p.toNonIndexed():p));
  if(!geom)throw Error('Invalid original trade window mesh batch');
  const mat=new T.MeshStandardMaterial({color,roughness,metalness:key==='iron'?.33:0,side:key==='loom'?T.DoubleSide:T.FrontSide});
  if(['loom','wall','clay','slip','belly','ashlar','chalk','shutter'].includes(key)){
   mat.customProgramCacheKey=()=> 'rook-recess-dress:'+key;
   mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 vTradeLocal;\n'+shader.vertexShader
     .replace('#include <begin_vertex>','#include <begin_vertex>\nvTradeLocal=position;');
    const base=`vec3 p=vTradeLocal; 
     float fade=1.-smoothstep(.008,.026,max(length(dFdx(p)),length(dFdy(p))));
     float w=sin(p.y*39.2+1.9*sin(p.x*12.1+p.z*18.3))*.5+.5;
     float pock=sin(p.x*41.+2.7*sin(p.z*41.+p.y*21.))*cos(p.y*34.1+sin(p.z*22.7));
     float isDark=(.5+.5*pock)*(.5+.5*sin(p.y*16.+p.x*13.+p.z*7.));`;
    const layer=key==='loom'?`float weave=sin(p.x*1330.)*sin(p.y*1180.);
     float end=1.-smoothstep(.018,.069,abs(p.y-1.552));
     float m=.83+.15*w+fade*.054*weave;
     diffuseColor.rgb*=m;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.227,.207,.142),end*.48);`
     :key==='ashlar'||key==='chalk'?`diffuseColor.rgb*=.83+isDark*.35+fade*.038*pock;
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.67,.69,.59),
       smoothstep(.26,.75,1.-p.y)*(.29+.4*isDark));`
     :key==='shutter'?`float chip=smoothstep(.84,.98,sin(p.x*87.+.23*pock)*(.8+.2*w));
       diffuseColor.rgb*=.82+.24*w;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.168,.128,.080),chip*(.32+.18*fade));`
     :key==='wall'?`diffuseColor.rgb*=.87+.22*w+.063*sin(p.x*43.+p.y*31.);`
     :`float glaze=smoothstep(.20,.82,w);diffuseColor.rgb*=.87+.23*glaze;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.87,.77,.62),.16*fade*(1.-w));`;
    shader.fragmentShader='varying vec3 vTradeLocal;\n'+shader.fragmentShader
      .replace('#include <color_fragment>','#include <color_fragment>\n'+base+layer);
   };
  }
  const mesh=new T.Mesh(geom,mat);
  mesh.receiveShadow=true; g.add(mesh);
 }
 // No fixture, hit target or route data is generated.
 return g;
}
