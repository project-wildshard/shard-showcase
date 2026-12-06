import * as T from 'three';

// Five originally flat, explicitly residential art shells. Never replace
// an authored roof mesh, and never target the gameplay Zip or gatehouse decks.
const lotsSpec={
 10:['half-hip','weathered clay',2.6,'x',0.4],
 13:['saltbox','burnished clay',2.9,'x',0.52],
 14:['half-hip','weathered clay',3.1,'x',0.55],
 36:['saltbox','weathered clay',3.08,'x',-0.55],
 38:['half-hip','burnished clay',2.85,'z',0.52],
};
const colors={
 'weathered clay':['#765448','#936957','#baa393'],
 'burnished clay':['#8c5948','#a67157','#b7a393'],
};
const numeric=c=>'vec3('+new T.Color(c).toArray().map(t=>t.toFixed(6)).join(',')+')';
function matOf(role){
 const colors2=colors[role];
 const m=new T.MeshStandardMaterial({roughness:.86,side:T.DoubleSide});
 m.name='Supported residence roof: '+role;
 m.customProgramCacheKey=()=> 'w0b-new-residential-roof-v1-'+role;
 const grain=`
 float rr(vec2 h){h=fract(h*vec2(.1091,.1037));h+=dot(h,h.yx+27.13);return fract((h.x+h.y)*h.x);}
 float rn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
 return mix(mix(rr(i),rr(i+vec2(1.,0.)),u.x),mix(rr(i+vec2(0.,1.)),rr(i+vec2(1.,1.)),u.x),u.y);}
 `;
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 vNewRoofUV;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n vNewRoofUV=uv;');
  s.fragmentShader='varying vec2 vNewRoofUV;\n'+grain+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  {
   vec2 p=vNewRoofUV,dd=fwidth(p);
   vec2 s=p/vec2(.32,.29);
   float row=floor(s.y);s.x+=.16*mod(row,2.0);
   vec2 f=fract(s),edge=min(f,1.-f);
   float cell=rr(floor(s)),variation=.66*cell+.34*rn(p*.87);
   vec3 a=${numeric(colors2[0])},b=${numeric(colors2[1])},edgeCol=${numeric(colors2[2])};
   vec3 plate=mix(a,b,variation)*(.92+.17*rn(p*5.2));
   float joints=smoothstep(.016,.053+min(.13,max(dd.x,dd.y)*.35),min(edge.x,edge.y));
   float shoulder=sin(f.x*3.1415926)*.28;
   plate=mix(plate*.53,plate*(.84+shoulder),joints);
   diffuseColor.rgb*=plate;
  }
  `);
 };
 return m;
}
export function articulateResidentialRoofs({scene,base,lots}){
 const donorNodes=[],sets=new Map();
 const root=new T.Group();root.name='Five new residential profiles above original supported roof plates';
 const info=[];base.traverse(o=>{if(o.isMesh)donorNodes.push(o);});
 const cast=new T.Raycaster(), down=new T.Vector3(0,-1,0);
 const lotTag=o=>{for(let n=o;n&&n!==base;n=n.parent){const m=n.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;};
 const push=(bucket,a,b,c,uv)=>{
  const n=new T.Vector3().subVectors(b,a).cross(new T.Vector3().subVectors(c,a));
  if(n.y<0){[b,c]=[c,b];[uv[1],uv[2]]=[uv[2],uv[1]];}
  for(const p of [a,b,c])bucket.pos.push(...p.toArray());
  for(const p of uv)bucket.uv.push(...p);
 };
 for(const [idstr,[profile,tint,height,axis,front]] of Object.entries(lotsSpec)){
  const id=Number(idstr),l=lots[id-1];
  if(l?.kind!=='house'||l.roof!==false||[6,8,9].includes(id))throw Error('Non-residential roof target '+id);
  const x=(l.x0+l.x1)/2,z=(l.z0+l.z1)/2;
  const wx=(l.x1-l.x0)*.5-.34,wz=(l.z1-l.z0)*.5-.34;
  let samples=0;
  for(const ux of [-.74,0,.74])for(const uz of [-.74,0,.74]){
   cast.set(new T.Vector3(x+ux*wx,l.h+4,z+uz*wz),down);cast.far=4.2;
   const top=cast.intersectObjects(donorNodes,false)[0];if(!top||lotTag(top.object)!==id||Math.abs(top.point.y-(l.h+.3))>.02)throw Error('Unsupported roof overlay at lot '+id);
   samples++;
  }
  const longX=axis==='x', u=longX?wx:wz, v=longX?wz:wx;
  const eaves=l.h+.305;
  const P=(U,V,H=0)=>longX?new T.Vector3(x+U,eaves+H,z+V):new T.Vector3(x+V,eaves+H,z+U);
  const bucket=label=>{if(!sets.has(label))sets.set(label,{pos:[],uv:[]});return sets.get(label);};
  const finish=bucket(tint), stone=bucket('plaster under eaves'), lining=bucket('roof edge bands');
  const uvFor=q=>[longX?q.x-x:q.z-z,(longX?q.z-z:q.x-x)+.53*(q.y-eaves)];
  const tri=(r,a,b,c)=>push(r,a,b,c,[a,b,c].map(uvFor));
  const quad=(r,a,b,c,d)=>{tri(r,a,b,c);tri(r,a,c,d);};
  const [a,b,c,d]=[P(-u,-v),P(u,-v),P(u,v),P(-u,v)];
  const U=profile==='half-hip'?u*.68:u;
  const V=front*v;
  const topLeft=P(-U,V,height),topRight=P(U,V,height);
   quad(finish,a,b,topRight,topLeft);quad(finish,d,topLeft,topRight,c);
   const ends=profile==='half-hip'?finish:stone;
   tri(ends,a,topLeft,d);tri(ends,b,c,topRight);
  const top=(p,dY)=>p.clone().add(new T.Vector3(0,dY,0));
  for(const [from,to] of [[a,b],[b,c],[c,d],[d,a]])quad(lining,top(from,-.105),top(to,-.105),top(to,.011),top(from,.011));
  const ridge=.072;
  const ribA=P(-U,V-ridge,height-.026),ribB=P(U,V-ridge,height-.026),ribC=P(U,V+ridge,height+.02),ribD=P(-U,V+ridge,height+.02);
  quad(lining,ribA,ribB,ribC,ribD);
  info.push({id,profile,material:tint,roofBaseY:eaves,peakY:eaves+height,registeredFootprint:[l.x0+.34,l.x1-.34,l.z0+.34,l.z1-.34],originalSupportSamples:samples});
 }
 for(const [role,attrs] of sets){
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(attrs.pos,3));geom.setAttribute('uv',new T.Float32BufferAttribute(attrs.uv,2));geom.computeVertexNormals();
  let m;
  if(role==='plaster under eaves'||role==='roof edge bands')m=new T.MeshStandardMaterial({color:role==='roof edge bands'?'#4b473e':'#aa9780',roughness:.91,side:T.DoubleSide});
  else m=matOf(role);
  const o=new T.Mesh(geom,m);o.name=role;o.castShadow=true;o.receiveShadow=true;root.add(o);
 }
 scene.add(root);
 return {lots:info,addedMeshes:sets.size,addedTriangles:[...sets.values()].reduce((n,r)=>n+r.pos.length/9,0),unchangedOriginalShells:true};
}
