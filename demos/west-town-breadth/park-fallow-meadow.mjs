import * as T from 'three';
const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z),{smoothstep:S,lerp:L}=T.MathUtils;
const rand=(i,j)=>{const x=Math.sin(47.813*i+133.41*j+7.3)*41238.633;return x-Math.floor(x);};
const brown=C('#8e8354'),dried=C('#ae955d'),dark=C('#4e613d'),flower=C('#d4c9a1'),leaf=C('#687d46');
const tau=Math.PI*2;

const plots=[
 {start:[-156.1,89.4],end:[-151.6,103.1],bend:2.1,half:3.0},
 {start:[-151.3,107.35],end:[-135.1,109.22],bend:1.26,half:2.3},
 {start:[-133.0,85.4],end:[-118.42,89.78],bend:-1.5,half:2.1},
];

function forms(wildflowers){
 const p=[],c=[],is=[];
 function tri(a,b,d,col){const n=p.length/3;for(const o of [a,b,d]){p.push(...o);c.push(...col.toArray());}is.push(n,n+1,n+2);}
 function ribbon(a,b,w,du,dv,col){
  const t=[a[0]+du*w,a[1]-.004,a[2]+dv*w],u=[a[0]-du*w,a[1]+.004,a[2]-dv*w],v=[b[0]+du*w*.46,b[1],b[2]+dv*w*.46],z=[b[0]-du*w*.46,b[1],b[2]-dv*w*.46];
  tri(t,u,v,col);tri(u,z,v,col);
 }
 for(let n=0;n<(wildflowers?7:12);n++){
  const a=n*2.399963+.6*rand(n,3),dx=Math.cos(a),dz=Math.sin(a),dr=lerpWidth(n),x=dr*dx,z=dr*dz;
  const h=wildflowers?.40+rand(n,14)*.29:.37+rand(n,14)*.48;
  const lean=.14+.24*rand(n,8),r0=.013+.008*rand(n,11);
  const stem=dark.clone().lerp(wildflowers?leaf:brown,.42+.41*rand(n,1));
  function at(u){return [x+dx*lean*u**2,h*u,z+dz*lean*u**2];}
  for(let k=0;k<6;k++){
   const u=k/6,v=(k+1)/6,r=r0*(1.-.73*u);
   ribbon(at(u),at(v),r,-dz,dx,stem);
   ribbon(at(u),at(v),r,dx,dz,stem.clone().multiplyScalar(.92));
  }
  for(let k=0;k<3;k++){
   const u=.24+k*.132+.083*rand(n,k+13),o=at(u),sgn=k%2?1:-1,a0=a+.49*sgn,da=Math.cos(a0),db=Math.sin(a0);
   const len=.105+.094*rand(n,k+17),w=wildflowers?.044:.019,tip=[o[0]+len*da,o[1]+len*.52,o[2]+len*db],mid=[o[0]+len*.50*da,o[1]+len*.48,o[2]+len*.50*db];
   const left=[mid[0]+db*w,mid[1]-.021,mid[2]-da*w],right=[mid[0]-db*w,mid[1]-.017,mid[2]+da*w];
   tri(o,left,mid,stem);tri(o,mid,right,stem);tri(mid,left,tip,stem);tri(mid,tip,right,stem);
  }
  if(wildflowers){
   const o=at(1),rr=.066+.045*rand(n,12);
   for(let k=0;k<9;k++){
    const a=k*2.4+.24*rand(n,k),r=rr*Math.sqrt((k+1)/9),cy=o[1]+.019*(1.-r/rr)+rand(n,k)*.011;
    const v=[o[0]+r*Math.cos(a),cy,o[2]+r*Math.sin(a)],size=.012+.007*rand(k,n);
    ribbon(at(.955),v,.0035,-dz,dx,stem);
    for(let j=0;j<5;j++){
     const b=a+j*tau/5,bb=b+.71,cc=b-.71;
     tri(v,[v[0]+size*Math.cos(bb),cy+.004,v[2]+size*Math.sin(bb)],[v[0]+size*Math.cos(cc),cy+.003,v[2]+size*Math.sin(cc)],flower.clone().multiplyScalar(.72+.25*rand(n,j+k)));
    }
   }
  }else{
   for(let j=0;j<5;j++){
    const o=at(.77+j*.043),sgn=j%2?1:-1,axx=dx*.56-dz*.82*sgn,azz=dz*.56+dx*.82*sgn,sz=.024+.032*rand(j,n);
    const m=[o[0]+axx*.06,o[1]+sz*1.6,o[2]+azz*.06];
    ribbon(o,m,.0035,-azz,axx,stem);
    for(let k=0;k<4;k++){
     const d=a+k*tau/4,dd=a+(k+1)*tau/4;
     const l=[m[0]+sz*.35*Math.cos(d),m[1],m[2]+sz*.35*Math.sin(d)],r=[m[0]+sz*.35*Math.cos(dd),m[1],m[2]+sz*.35*Math.sin(dd)];
     tri(l,r,[m[0]+axx*.004,m[1]+sz*.80,m[2]+azz*.004],dried.clone().multiplyScalar(.72+.24*rand(j,n+k)));
     tri(r,l,[m[0],m[1]-sz*.48,m[2]],brown);
    }
   }
  }
 }
 function lerpWidth(n){return .022+rand(n,7)*.135;}
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(is);
 geo.computeVertexNormals();geo.computeBoundingSphere();return geo;
}

export function buildParkFallowMeadow(scene,base,originalFloor){
 const g=base.getObjectByName('WIP_precinct_ground'),meadow=scene.getObjectByName('Visible meadow substrate and sand fade');
 if(!g?.isMesh)throw Error('Missing native Park floor');
 scene.updateMatrixWorld(true);
 const probe=new T.Raycaster(V(0,4,0),V(0,-1,0),0,5);
 const surfaces=meadow?[g,meadow]:[g],native=g.geometry,staticBoxes=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===g||o===meadow||o.isInstancedMesh||!/road|route|pad|threshold|footpath|ramp|walk|step|fence|station|platform/i.test(o.name))return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.min.x>-116||b.max.x< -161||b.min.z>113.7||b.max.z<81.1||b.min.y>.9||b.max.y<-.30)return;
  staticBoxes.push([o,b]);
 });
 const patches=[[],[]],runs=[];
 function hit(x,z){
  probe.ray.origin.set(x,4,z);
  const r=probe.intersectObjects(surfaces,false)[0]?.point.y;
  const n=typeof originalFloor==='function'?originalFloor(x,z):null;
  const y=Number.isFinite(n)&&(!Number.isFinite(r)||Math.abs(r-n)>.25)?n:r;
  if(!Number.isFinite(y)||y<-.29||y>1.28)return;
  if(staticBoxes.some(([q,b])=>x>b.min.x-.08&&x<b.max.x+.08&&z>b.min.z-.08&&z<b.max.z+.08&&probe.intersectObject(q,false).some(q=>q.point.y>y-.045)))return;
  return y;
 }
 for(const [j,{start,end,bend,half}] of plots.entries()){
  const [x0,z0]=start,[x1,z1]=end,d=Math.hypot(x1-x0,z1-z0),sx=(z1-z0)/d,sz=(x0-x1)/d;
  let count=0;
  for(let n=0;n<=37;n++)for(let k=-5;k<=5;k++){
   const u=(n+rand(n,k+j)*.7)/38,w=k/5,grad=S(u,0,.16)*(1.-S(u,.82,1.)),l=grad*half*Math.pow(Math.max(0,1-w*w),.38);
   if(rand(n*11+k,j)<.31+(.65-.57*grad)*Math.abs(w)||(l<.25&&Math.abs(k)>1))continue;
   const lateral=bend*Math.sin(Math.PI*u)+(w*.89+(rand(k,n)-.5)*.23)*half*grad;
   const x=L(x0,x1,u)+sx*lateral,z=L(z0,z1,u)+sz*lateral,y=hit(x,z);
   if(y===undefined)continue;
   const kind=(Math.abs(w)<.56&&rand(k+n*7,j)>.59)?1:0;
   const a=.77+.30*j+rand(k,n+j)*1.7,h=.53+.51*rand(n,k+j+29)+.16*grad;
   patches[kind].push([x,y+.012,z,h,a]);count++;
  }
  runs.push(count);
 }
 if(patches[0].length<100||patches[1].length<25)throw Error('Insufficient open planted ground for fallow meadow');
 const root=new T.Group();root.name='Park outer meadow · fallow meanders of wild oat and yarrow';
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
 const object=new T.Object3D();
 for(let k=0;k<2;k++){
  const f=new T.InstancedMesh(forms(k===1),mat,patches[k].length);
  for(const [i,[x,y,z,h,a]] of patches[k].entries()){
   object.position.set(x,y,z);object.rotation.set(0,a,0);object.scale.set(h,h,h);object.updateMatrix();f.setMatrixAt(i,object.matrix);
  }
  f.name=k?'Cream yarrow umbels along the meander':'Rooted fallow oat sprays';
  f.computeBoundingSphere();f.receiveShadow=true;root.add(f);
 }
 scene.add(root);
 return {root,toggle:on=>{if(g.geometry!==native)throw Error('Native terrain changed');root.visible=!!on;},receipt:{sceneryOnly:true,noRoadChanges:true,nativeMeadowUnchanged:true,groundedOatClumps:patches[0].length,groundedYarrowClumps:patches[1].length,meanderSupport:runs,addedColliders:0,drawBatches:2}};
}
