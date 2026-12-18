// Nacre: original, sculpted as horizontal section curves rather than warped donor features.
// Units below are millimetres. Front = +Z. A section's axis travels from mandible to occiput.
import * as T from 'three';
const S=T.MathUtils.smoothstep, cl=(x,a,b)=>Math.min(b,Math.max(a,x)), g=(x,s)=>Math.exp(-(x*x)/(s*s)), pi=Math.PI;
const sections=[[-87,2,41,31],[-82,19,57,13],[-73,32,65,-16],[-59,48,65,-44],[-41,58.8,69,-72],[-21,68,68,-94],[-3,73.4,67,-103],[16,75,67,-104],[36,77,75,-103],[58,77,80,-95],[78,72,78,-80],[99,54,64,-65],[115,30,43,-41],[122,2,5,-1]];
function section(y,k){
 let i=0;while(i<sections.length-2&&y>sections[i+1][0])i++;
 let a=sections[i],b=sections[i+1],prev=sections[Math.max(i-1,0)],next=sections[Math.min(i+2,sections.length-1)],d=b[0]-a[0],t=cl((y-a[0])/d,0,1);
 let m=d*(b[k]-prev[k])/(b[0]-prev[0]),n=d*(next[k]-a[k])/(next[0]-a[0]);
 return a[k]*(2*t**3-3*t*t+1)+b[k]*(-2*t**3+3*t*t)+m*(t**3-2*t*t+t)+n*(t**3-t*t);
}
// The lips, mouth corners and sublabial groove are sculpted directly into
// the maxilla. No offset pink strips, inset decals, or mesh edge can catch a specular line.
export function nacreMouthLift(x,y){
 const t=x/23.4,ax=Math.abs(t),fade=1-S(ax,.61,1.03);
 const crease=-40.1+.56*(ax*ax)+.52*t+.36*g(ax-.30,.25);
 const dy=y-crease,profile=Math.max(0,1-t*t)**.82;
 return fade*(1.8*profile*g(dy-2.1,2.7)+2.5*profile*g(dy+2.5,3.1)
  -.86*g(dy,.77)*(.71+.27*ax))
  -.65*g(ax-.964,.159)*g(dy,.99)+.94*g(x,17.3)*g(y+48.4,5.2)
  -.95*g(x,12)*g(y+52.9,3.2);
}
function relief(x,y){
 const a=Math.abs(x),H=(cx,cy,rx,ry)=>g(a-cx,rx)*g(y-cy,ry);
 return 5.8*H(40,-8,23,17)-4.1*H(30,11,19,9)+5.3*H(31,29,22,9)+3.1*H(0,23,13,19)
 +12.1*H(0,0,8.4,24)+16.8*H(0,-12,9.1,10.4)+4.8*H(9.3,-16,4.8,5.0)-2.7*H(10,-19.7,3.0,1.9)
 +2.2*H(4.2,-26,2.7,6.8)+3.4*H(5,-38.7,20.4,15)+6.6*H(0,-66,22,12)+nacreMouthLift(x,y)
 -2.3*H(46,-36,19,14)+.85*Math.sin(x/42+.2)*g(y+8,44);
}
function front(x,y){const w=section(y,1),f=section(y,2),b=section(y,3),t=Math.sqrt(Math.max(0,1-(x/w)**2));return (f+b)/2+(f-b)/2*t+relief(x,y)*S(t,0,.58);}
function surface(root,name,mat,n,m,fn,pig){
 const pos=[],c=[],idx=[];
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const u=i/n,v=j/m,pt=fn(u,v);pos.push(...pt.map(x=>x*.001));if(pig){const tc=pig(...pt,u,v);c.push(tc.r,tc.g,tc.b);}
  if(i&&j){const a=j*(n+1)+i;idx.push(a-1,a-n-2,a,a,a-n-2,a-n-1);}
 }
 const z=new T.BufferGeometry().setIndex(idx).setAttribute('position',new T.Float32BufferAttribute(pos,3));if(pig)z.setAttribute('color',new T.Float32BufferAttribute(c,3));z.computeVertexNormals();
 const o=new T.Mesh(z,mat);o.name=name;o.castShadow=false;root.add(o);return o;
}
function mat(color,roughness=.59){return new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});}
// Trace the open base of the rig, preserving every original edge vertex.
export function nacreNeckLoop(points,indices){
 const edges=new Map(),n=points.length/3;
 for(let j=0;j<indices.length;j+=3){
  const [a,b,c]=indices.slice(j,j+3);for(const [i,k] of [[a,b],[b,c],[c,a]]){
   if(points[i*3+1]>-.103||points[k*3+1]>-.103)continue;
   const h=Math.min(i,k)*n+Math.max(i,k);edges.set(h,(edges.get(h)||0)+1);
  }
 }
 const boundary=new Set();
 for(const [k,use] of edges)if(use===1){boundary.add(Math.floor(k/n));boundary.add(k%n);}
 return [...boundary].sort((a,b)=>neckAngle(points,a)-neckAngle(points,b));
}
const neckAngle=(p,i)=>Math.atan2(p[3*i],p[3*i+2]+.045);
const neckRows=28,radial=200,rows=204;
function cranium(a,y){const t=Math.cos(a),w=section(y,1),f=section(y,2),b=section(y,3),x=w*Math.sin(a);return [x,y,(f+b)/2+(f-b)/2*t+relief(x,y)*S(t,0,.58)];}
// Lay the groom above the same continuous section that the face uses.
export function nacreCranialGroom(v,d=0){
 const y=v.y*1000;if(y< -41||y>121.5)return v;
 const w=section(y,1),f=section(y,2),b=section(y,3),center=(f+b)*.5;
 const x=v.x*1000,z=v.z*1000-center,a=Math.atan2(x/w,z/((f-b)*.5)),cs=Math.cos(a);
 const boundaryX=(w+2.6+d*1000)*Math.sin(a),boundaryZ=(f-b)*.5*cs+relief(w*Math.sin(a),y)*S(cs,0,.58)+(2.9+d*1000)*cs;
 if(x*boundaryX+z*boundaryZ<boundaryX*boundaryX+boundaryZ*boundaryZ){
  v.x=boundaryX*.001;v.z=(center+boundaryZ)*.001;
 }
 return v;
}
function neckRig(raw,index){
 const samples=[];
 for(let i=0;i<=radial;i++){
  const r=i==radial?0:i/radial*index.length,j=Math.floor(r),f=r-j;
  const ia=index[j],ib=index[(j+1)%index.length],a=neckAngle(raw,ia),b=neckAngle(raw,ib)+(j===index.length-1?2*pi:0);
  samples.push([ia,ib,f,(1-f)*a+f*b]);
 }
 return samples;
}
export function nacrePortrait(head,tone,eyes=0x796e55,neck=null){
 const root=new T.Group();root.name='Nacre / independent section sculpt';head.add(root);
 const skin=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.60,metalness:0,clearcoat:.043,clearcoatRoughness:.44,sheen:.12,sheenColor:0xbc998c,side:T.DoubleSide,vertexColors:true});
 skin.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 mmLand;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n mmLand=position*1000.;');
 sh.fragmentShader='varying vec3 mmLand;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float poreAA=1.-smoothstep(.35,1.4,length(fwidth(mmLand))*.86);
 float dots=sin(mmLand.x*6.23+sin(mmLand.y*3.7))*cos(mmLand.y*8.19+.7*sin(mmLand.z*3.78));
 float skinZone=smoothstep(.04,.16,diffuseColor.g);
 diffuseColor.rgb*=1.+skinZone*(.025*poreAA*dots+.011*sin(mmLand.x*.42+.35*mmLand.y)*cos(mmLand.y*.91));
 // Match the sculpt's resting commissure and blend pigment across the wet/dry border.
 float lipX=mmLand.x/23.4, lipAbs=abs(lipX);
 float lipY=mmLand.y-(-40.1+.56*lipAbs*lipAbs+.52*lipX+.36*exp(-pow((lipAbs-.30)/.25,2.)));
 float lipArch=pow(max(0.,1.-lipX*lipX),.82);
 float lipBow=lipArch*(3.52+1.36*exp(-pow((lipAbs-.27)/.17,2.)));
 float lipBase=-lipArch*(4.9-.35*lipX);
 float enfronte=smoothstep(43.,62.,mmLand.z);
 float lipSide=1.-smoothstep(.75,.999,lipAbs);
 float lipBorder=smoothstep(lipBase-.62,lipBase+.60,lipY)*(1.-smoothstep(lipBow-.55,lipBow+.43,lipY));
 float lipWash=enfronte*lipSide*lipBorder;
 float lipCrease=exp(-pow(lipY/.57,2.))*enfronte*(.70*lipSide+.20*exp(-pow((lipAbs-.89)/.15,2.)));
 float lipWarm=smoothstep(-.7,2.45,lipY);
 diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.99,.74,.72),vec3(.96,.67,.67),lipWarm),lipWash*.83);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.67,.47,.46),lipCrease);
 `);};const base=new T.Color(tone),blush=new T.Color(0xb57770),shade=new T.Color(0x916765),nostril=new T.Color(0x764945);
 const H=(x,y,a,b,w,h)=>g(x-a,w)*g(y-b,h);
 const ring=neck?neckRig(neck.rest,neck.indices):null;
 function headPoint(u,v,posed){
  const n=Math.round(radial*u),[ia,ib,f,a]=ring?.[n]??[0,0,0,(u-.5)*pi*2];
  // Rise above the angle of the mandible at the mastoid, but leave the front
  // curve intact to keep the underside of the chin and submental fold.
  const c=Math.cos(a),sn=Math.sin(a),start=-86+(.5-.5*c)**.69*38;
  if(!ring)return cranium(a,-87+209*v);
  const band=v*rows;
  if(band>=neckRows)return cranium(a,start+(122-start)*(band-neckRows)/(rows-neckRows));
  const t=band/neckRows,reference=posed?neck.live:neck.rest;
  const from=[0,1,2].map(k=>1000*((1-f)*reference[3*ia+k]+f*reference[3*ib+k]));
  const blend=S(t,0,1),top=cranium(a,start),next=cranium(a,start+3);
  // Bridge tangents are calibrated to the neck column: the donor collar lip
  // is often wider than the side plane directly under the ear.
  const control=[40*sn,-122+20*(.5-.5*c),-31+35*c];
  return top.map((q,k)=>(1-blend)*from[k]+blend*q+Math.sin(pi*t)*(.51*(control[k]-(from[k]+q)*.5)) +
   t*t*(t-1)*(q-next[k])*(-23));
 }
 const shell=surface(root,'Nacre / continuous cranium malar maxilla mandible',skin,radial,rows,(u,v)=>headPoint(u,v,false),
 (x,y,z,u)=>{const a=Math.abs(x),f=S(Math.cos(ring?.[Math.round(radial*u)]?.[3]??(u-.5)*2*pi),.2,.7);
  return base.clone().lerp(blush,f*(.25*H(a,y,42,-9,17,13)+.12*H(a,y,5,-15,13,6)))
   .lerp(shade,f*(.23*H(a,y,31,17,21,7)+.08*H(a,y,29,5,16,7))).lerp(nostril,.90*f*H(a,y,8.6,-18.7,3.5,1.55));});
 if(ring){
  const geom=shell.geometry,p=geom.attributes.position,normal=geom.attributes.normal,ng=new T.Vector3();
  root.userData.fitNeck=()=>{
   for(let j=0;j<neckRows;j++)for(let i=0;i<=radial;i++){
    const a=headPoint(i/radial,j/rows,true);p.setXYZ(j*(radial+1)+i,a[0]*.001,a[1]*.001,a[2]*.001);
   }
   p.needsUpdate=true;geom.computeVertexNormals();
   for(let i=0;i<=radial;i++){
    const [a,b,f]=ring[i];ng.fromBufferAttribute(neck.normals,a).multiplyScalar(1-f);
    const tmp=new T.Vector3().fromBufferAttribute(neck.normals,b);ng.addScaledVector(tmp,f).normalize();
    normal.setXYZ(i,ng.x,ng.y,ng.z);
   }
   // The rear is split for material coordinates, not for normals.
   const tmp=new T.Vector3();
   for(let j=0;j<=rows;j++){const a=j*(radial+1),b=a+radial;
    ng.fromBufferAttribute(normal,a);tmp.fromBufferAttribute(normal,b);ng.add(tmp).normalize();
    normal.setXYZ(a,ng.x,ng.y,ng.z);normal.setXYZ(b,ng.x,ng.y,ng.z);
   }normal.needsUpdate=true;
  };
 }
 const corneaMat=new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.37,clearcoat:.16,clearcoatRoughness:.29,side:T.DoubleSide});
 const shutters=[];
 for(const s of [-1,1]){
  surface(root,'Nacre / helix and conchal bowl '+s,skin,62,17,(u,v)=>{
   const a=2*pi*u,r=v,w=Math.sin(a),h=Math.cos(a),rim=1.8*g(r-.87,.14);
   return [s*(65+6.5*(1-r*r)+2.6*r*w+rim),-2+18*r*h,-8.5+9.3*r*w+4.2*r*h];},
   (x,y,z,u,v)=>base.clone().lerp(blush,.42*g(v-.35,.32)).lerp(shade,.38*g(v-.60,.10)));
  const patch=(t,h)=>{const x=s*(31+15.6*t),b=10.1+2.1*t,arch=(Math.max(0,1-t*t))**.82,yt=b+4.95*arch,yb=b-3.9*arch;
   const y=yb+(yt-yb)*h;const z=front(x,y)+.37+1.7*arch*(.23+.77*Math.sin(pi*h));return [x,y,z];};
  const eyeWhite=new T.Color(0xb9a89d),iris=new T.Color(eyes),ring=new T.Color(0x483c34),pupil=new T.Color(0x231d1f);
  surface(root,'Nacre / almond corneal surface '+s,corneaMat,88,35,(u,v)=>patch(u*2-1,v),(x,y,z,u,v)=>{
   let dx=(Math.abs(x)-30.5),dy=y-11.35,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
   return eyeWhite.clone().lerp(shade,.24*S(Math.abs(2*u-1),.65,1)+.22*S(v,.65,1)).lerp(ring,1-S(r,5.7,6.1)).lerp(iris.clone().multiplyScalar(.76+.22*Math.sin(a*43+.45*r)+.23*(dy<0)),1-S(r,5.24,5.68)).lerp(pupil,1-S(r,2.68,3.13)).lerp(new T.Color(0xfff4df),.56*(1-S(Math.hypot(dx+s*1.65,dy-2.2),.26,.88)));});
  // A cut upper lid covers, rather than compresses, the corneal cap on blink.
  const lidAt=(u,v,close)=>{
   const t=2*u-1,edge=patch(t,1-close),top=patch(t,1),arch=Math.max(0,1-t*t)**.74;
   const y=edge[1]+(top[1]-edge[1]+(3.35+1.05*u)*arch)*v;
   return [edge[0],y,front(edge[0],y)+.36+arch*(2.95*Math.sin(pi*(1-close))*(1-v)+1.38*Math.sin(pi*v))];};
  const lid=surface(root,'Nacre / mobile upper eyelid '+s,skin,50,8,(u,v)=>lidAt(u,v,0),
   (x,y,z,u,v)=>base.clone().lerp(shade,.30*(1-v)*Math.sin(pi*u)));
  shutters.push([lid,50,8,lidAt]);
  for(const top of [true,false]){
   const lash=surface(root,top?'Nacre / tapered upper lashline':'Nacre / lower waterline',mat(top?0x392c30:0xb88882),70,6,(u,v)=>{
    const t=2*u-1,p=patch(t,top?1:0),w=(top?1.75:.59)*(Math.max(0,1-t*t))**.55*(top?.65+.64*u:1);p[1]+=(top?1:-1)*w*v;p[2]=front(p[0],p[1])+.57+v*.16;return p;});
   if(top)shutters.push([lash,70,6,(u,v,close)=>{const t=2*u-1,p=lidAt(u,0,close);p[1]+=1.75*v*Math.max(0,1-t*t)**.55*(.65+.64*u);p[2]+=.39;return p;}]);
  }
  surface(root,'Nacre / tapered individual brow hairs',skin,94,12,(u,v)=>{
   const x=s*(14+37*u),y=22.3+3.9*Math.sin(pi*u**.88)-1.5*u+(2*v-1)*(1.09*Math.sin(pi*(.09+.91*u))**.48+.20*Math.sin(pi*u));return [x,y,front(x,y)+.33];},
   (x,y,z,u,v)=>new T.Color(0x574843).lerp(base,.28+.47*Math.abs(v*2-1)**2+.09*Math.sin(263*u-3*v)));
 }
 let was=0;
 root.userData.blink=(phase)=>{const t=((phase%22)+22)%22,amt=t>21.15?Math.sin(Math.PI*(t-21.15)/.85)**2:0;if(Math.abs(was-amt)<.018)return;was=amt;
  for(const [mesh,n,m,fn] of shutters){const p=mesh.geometry.attributes.position;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const a=fn(i/n,j/m,amt);p.setXYZ(j*(n+1)+i,a[0]*.001,a[1]*.001,a[2]*.001);}p.needsUpdate=true;mesh.geometry.computeVertexNormals();}
 };return root;
}
