import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const V=(a,b,c)=>new T.Vector3(a,b,c);
const C=s=>new T.Color(s);
const S=n=>{const v=Math.sin(n*137.583+3.1)*39173.1;return v-Math.floor(v)};

export function anchorWardLandmarks({scene,base,lots,floorY}){
 const group=new T.Group();group.name='South ward cantilevers, carved cistern and wall growth';
 const layers={plaster:[],timber:[],masonry:[],slate:[],iron:[],agedGlass:[],green:[]};
 const surface=[];
 const ray=new T.Raycaster();base.traverse(o=>{if(o.isMesh)surface.push(o);});
 let n=0;
 const push=(k,geo,c,tf)=>{
  if(tf)geo.applyMatrix4(tf);
  const g=geo.index?geo.toNonIndexed():geo;if(g!==geo)geo.dispose();
  const p=g.getAttribute('position').count;
  if(!g.getAttribute('uv'))g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p*2),2));
  const v=new Float32Array(p*3);
  for(let j=0;j<p;j++){const f=.84+.24*S(n*317+j*.24);v[j*3]=c.r*f;v[j*3+1]=c.g*f;v[j*3+2]=c.b*f;}
  g.setAttribute('color',new T.Float32BufferAttribute(v,3));layers[k].push(g);n++;
 };
 const box=(k,w,h,d,x,y,z,c,f)=>push(k,new T.BoxGeometry(w,h,d).translate(x,y,z),c,f);
 const plank=(k,a,b,r,d,c,f)=>{
  const p=V(...a),q=V(...b),v=q.clone().sub(p),mid=p.clone().add(q).multiplyScalar(.5);
  const g=new T.BoxGeometry(r,v.length(),d).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize())).translate(...mid.toArray());push(k,g,c,f);
 };
 const shape=(k,points,start,end,c,tf)=>{
  const a=points.map(([x,y])=>new T.Vector2(x,y)),s=new T.Shape(a);
  const g=new T.ExtrudeGeometry(s,{depth:end-start,bevelEnabled:false,steps:1}).translate(0,0,start);
  push(k,g,c,tf);
 };
 const scenes=[];
 for(const [i,settings] of [[28,1,1.24,3.48,4.89,'#b29571','#5b4638','#745f55'],[30,-1,-2.99,3.2,7.21,'#aaa48d','#48473b','#68695f']].entries()){
  const [id,face,u,w,y,oldPlaster,wood,roof]=settings,l=lots[id-1],x=(l.x0+l.x1)/2+u,z=face===1?l.z1-.4:l.z0+.4;
  const t=new T.Matrix4().makeRotationY(face===1?0:Math.PI).setPosition(x,0,z);
  const depth=i===0?.64:.68,bodyH=i===0?2.49:2.24,foot=y-bodyH*.5,tooLow=foot-.51;
  if(tooLow<3.06)throw Error('Cantilever was placed too low');
  const stucco=C(oldPlaster),oak=C(wood),tiles=C(roof),glass=C('#28332e'),oakLight=oak.clone().lerp(stucco,.15);
  for(const d of [-.5,.5]){
   const s=d*w;
   box('timber',.24,bodyH+.08,.26,s,y,.52,oak,t);
   const points=[[s-.123,foot-.49],[s+.123,foot-.49],[s+.123,foot+.12],[s-.123,foot+.12]];
   const bracket=new T.Matrix4().makeRotationY(Math.PI*.5).setPosition(s,0,0);bracket.premultiply(t);
   shape('timber',[[-.04,foot-.49],[-.60,foot+.11],[-.60,foot+.25],[-.02,foot+.25]],-.108,.108,oak,bracket);
   box('plaster',.19,bodyH-.18,depth-.04,s,y,.28,stucco.clone().multiplyScalar(.89),t);
  }
  box('timber',w+.21,.201,depth+.25,0,foot+.031,depth*.40,oak,t);
  box('plaster',w-.18,.43,.17,0,foot+.34,depth-.029,stucco,t);
  box('plaster',w-.18,.26,.14,0,foot+bodyH-.19,depth-.03,stucco,t);
  for(let j=0;j<4;j++){
   const x1=(j/3-.5)*w;
   box('timber',.118,bodyH-.07,.153,x1,y,depth+.019,oakLight,t);
  }
  for(let j=0;j<3;j++){
   const u1=((j+.5)/3-.5)*w,wn=w/3-.143,h=bodyH-.77,cy=foot+.54+h/2;
   box('agedGlass',wn,h,.108,u1,cy,depth-.112,glass.clone().lerp(C('#68654b'),.10+.21*S(i*73+j*59)),t);
   box('timber',.047,h,.064,u1,cy,depth+.015,oak,t);
   box('timber',wn,.048,.059,u1,cy+.013,depth+.015,oak,t);
   box('timber',wn,.119,.166,u1,cy-h*.5-.032,depth+.044,oakLight,t);
  }
  const e=foot+bodyH;
  for(let j=0;j<Math.ceil((w+.34)/.26);j++){
   const a=(j-(Math.ceil((w+.34)/.26)-1)/2)*.26;
   const g=new T.BoxGeometry(.253,.093,depth+.34).rotateX(Math.atan2(.32,depth+.15)).translate(a,e+.17,depth*.45);
   push('slate',g,tiles.clone().multiplyScalar(.81+.31*S(i*17+j*47)),t);
  }
  box('timber',w+.40,.149,.134,0,e+.047,depth+.163,oak,t);
  scenes.push({kind:'cantilevered divided-light bay',id,outerDepth:depth+.23,minimumHeight:tooLow,raisedAboveStreetOnly:true});
 }
 // An actual carved limestone end wall and closed cistern recess anchor
 // the corridor. The original parcel behind the wall remains inaccessible.
 const endX=-127.37,z=34.045;
 const endT=new T.Matrix4().makeRotationY(Math.PI*.5).setPosition(endX,0,z);
 const probe=[];
 for(const u of [-1.62,-.81,0,.81,1.62])for(const h of [1.0,2.65,3.82]){
  const start=V(u,h,1.2).applyMatrix4(endT),toward=V(u,h,-1.2).applyMatrix4(endT).sub(start).normalize();
  ray.set(start,toward);ray.far=2.01;
  const p=ray.intersectObjects(surface,false).find(a=>/wall|curtain/i.test(a.object.name+' '+a.object.parent?.name));
  if(!p)throw Error('No original west wall behind the cistern panel');
  probe.push({from:start.toArray(),point:p.point.toArray(),node:p.object.name});
 }
 // Shade the retained curtain behind the fitted masonry, only in
 // this surveyed end panel. The source wall and its collision remain.
 const backing=surface.find(o=>o.name===probe[0].node);
 if(!backing?.material||Array.isArray(backing.material))throw Error('Original curtain material missing');
 const basePaint=backing.material,stonePaint=basePaint.clone();
 stonePaint.customProgramCacheKey=()=> 'sward-endwall-integrated';
 stonePaint.onBeforeCompile=(shader,r)=>{
  basePaint.onBeforeCompile(shader,r);
  shader.vertexShader='varying vec3 vEndWard;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vEndWard=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader='varying vec3 vEndWard;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 fw=vEndWard;
   float wrap=(1.-smoothstep(1.93,2.43,abs(fw.z-34.045)))*(1.-smoothstep(4.75,5.5,fw.y))*(1.-smoothstep(.09,.20,abs(fw.x+127.35)));
   vec2 set=vec2(fw.z/.63,fw.y/.36);set.x+=.5*mod(floor(set.y),2.);
   vec2 cell=floor(set),f=fract(set);
   float chip=sin(fw.z*18.7+fw.y*8.6)*sin(fw.y*15.2-fw.z*11.7)*.008;
   float j=smoothstep(.010,.029,min(min(f.x,1.-f.x)*.63,min(f.y,1.-f.y)*.36)+chip);
   float a=fract(sin(dot(cell,vec2(113.71,19.7)))*8337.4);
   vec3 stone=mix(vec3(.12,.111,.088),vec3(.24,.218,.179)*(.75+.33*a),j);
   diffuseColor.rgb=mix(diffuseColor.rgb,stone,wrap*.91);
  `);
 };
 backing.material=stonePaint;
 const stone=C('#8c8472'),weather=C('#706d5b'),light=C('#ab9a81'),midnight=C('#45483b');
 const archW=1.16,archY=2.45;
 // Heavy field courses set back behind the worked keystone and shallow
 // dry cistern basin; no gate or fake street opening.
 for(let j=0;j<11;j++){
  const y=.10+j*.365;
  for(let i=0;i<7;i++){
   const u=(i-3)*.597+(j%2?.13:-.13);
   if(Math.abs(u)<archW+.17&&y<archY+Math.sqrt(Math.max(0,archW**2-u*u))+.18)continue;
   const w=.58+.049*S(i*77+j*96),h=.351;
   shape('masonry',[[u-w*.5+.019,y],[u+w*.5-.032,y+.02],[u+w*.5,y+.113],[u+w*.5-.033,y+h-.013],[u-w*.5+.017,y+h],[u-w*.5,y+.083]],-.105,.022+.051*S(i*131+j*83),stone.clone().lerp(weather,S(i*781+j*83)*.64),endT);
  }
 }
 const arched=[[-archW,.32],[archW,.32],[archW,archY]];
 for(let j=1;j<=28;j++){const a=j/28*Math.PI;arched.push([Math.cos(a)*archW,archY+Math.sin(a)*archW]);}
 shape('masonry',arched,.031,.052,midnight,endT);
 for(let j=0;j<14;j++){
  const a=Math.PI*j/14+.01,b=Math.PI*(j+1)/14-.011,r=archW+.259+(j===7?.064:0);
  shape('masonry',[[archW*Math.cos(a),archY+archW*Math.sin(a)],[r*Math.cos(a),archY+r*Math.sin(a)],[r*Math.cos(b),archY+r*Math.sin(b)],[archW*Math.cos(b),archY+archW*Math.sin(b)]],-.10,.168,light.clone().multiplyScalar(.74+.26*S(j*54)),endT);
 }
 for(const s of [-1,1])for(let j=0;j<7;j++)
  box('masonry',.241,.329,.24,s*(archW+.13),.164+j*.350,.041,light.clone().multiplyScalar(.74+.24*S(j*189+s)),endT);
 box('masonry',2.84,.141,.22,0,4.11,.061,stone,endT);
 box('masonry',2.65,.118,.591,0,.087,.35,weather,endT);
 box('agedGlass',2.26,.019,.367,0,.385,.335,C('#465955'),endT);
 box('masonry',2.46,.434,.119,0,.314,.543,stone,endT);
 for(const s of [-1,1])box('masonry',.134,.439,.503,s*1.164,.315,.358,stone,endT);
 box('masonry',2.68,.100,.173,0,.568,.572,light,endT);
 for(const s of [-1,1])box('masonry',.165,.100,.589,s*1.207,.566,.348,light,endT);
 plank('iron',[0,1.52,-.116],[0,1.48,.276],.082,.077,C('#747359'),endT);
 plank('iron',[0,1.48,.276],[0,1.37,.346],.064,.066,C('#747359'),endT);
 scenes.push({kind:'shallow blind cistern end wall',bounds:[-127.48,-126.71,31.89,36.20],originalWallProbes:probe,unopened:true});
 // One vine crosses existing stone and oak. Leaves are folded geometry,
 // not billboards, and stay close to the end wall and two house margins.
 for(let i=0;i<3;i++){
  const a0=i===0?-1.68:i===1?1.69:1.98,h=2.69+i*.38;
  const plantOff=.089+(i===2?.12:0),plantRoot=V(a0,.14,plantOff),tip=V(a0+.27*Math.sin(i),h,plantOff);
  const path=new T.CatmullRomCurve3([plantRoot,V(a0+.24,h*.37,plantOff+.10),V(a0-.09,h*.73,plantOff+.076),tip]);
  const colors=['#536044','#6a744f','#7a8155','#4a6449'].map(C),bark=C('#5f6245');
  push('timber',new T.TubeGeometry(path,14,.019,5,false),bark,endT);
  for(let j=0;j<56;j++){
   const stem=path.getPoint(.15+.85*S(i*79+j*19.6)),rib=S(i*467+j*19),o=stem.clone().add(V((rib-.5)*.89,(S(j*72+i)-.5)*.49,.026+(S(j*89+i)-.23)*.29));
   const v=.051+.116*S(j*53+i*31),offset=(S(j*112+i)-.5)*.22;
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute([o.x-v*.78,o.y-.027,o.z,o.x+offset,o.y+v,o.z+.047,o.x+v*.64,o.y+.039,o.z,o.x+offset*.39,o.y-v*.71,o.z+.039,o.x,o.y,o.z+.055],3));
   g.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]);g.computeVertexNormals();
   push('green',g,colors[Math.floor(S(j*83+i)*4)],endT);
  }
 }
 const cost={};
 for(const [k,v] of Object.entries(layers)){
  const g=mergeGeometries(v);v.forEach(x=>x.dispose());
  const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:k==='agedGlass'?.42:k==='iron'?.55:.88,metalness:k==='agedGlass'?.15:k==='iron'?.29:0,side:k==='green'?T.DoubleSide:T.FrontSide}));
  m.castShadow=k!=='agedGlass';m.receiveShadow=true;m.name=k+' anchored street forms';group.add(m);
  cost[k]=g.getAttribute('position').count/3;
 }
 scene.add(group);return {anchors:scenes,cost,colliderChange:false};
}
