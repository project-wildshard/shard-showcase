import * as T from 'three';
const V=(...v)=>new T.Vector3(...v),C=x=>new T.Color(x),tau=2*Math.PI;
const R=(a,b)=>{const x=Math.sin(47.447*a+113.781*b+12.52)*58320.461;return x-Math.floor(x);};
const cardinal=V(0,1,0),ortho=V(1,0,0);
const groves=[
 {kind:'amber field elm',s:1,c:[[-22.5,77.8],[-22.5,82.6],[-24,82.6],[-21,84.2]],height:9.65,spread:5.07,age:74,key:551},
 {kind:'silver fastigiate elm',s:-1,c:[[-49.5,82.6],[-51,84.2],[-54,85.8],[-48,85.8]],height:7.4,spread:3.47,age:39,key:827},
 {kind:'young copper common elm',s:1,c:[[-16.5,98.6],[-18,100.2],[-16.5,96.8],[-15,101.8]],height:6.18,spread:3.36,age:24,key:719}
];
const barkColors=['#4f594b','#665a46','#786a52','#776c57','#a19472'].map(C);
const palettes=[
 ['#876535','#a67d3b','#b18845','#bd9955','#847648','#8d803c'],
 ['#64754e','#768c64','#899c6a','#99a476','#707e5b','#737a5d'],
 ['#8a6b44','#9d7046','#a16e42','#8b784c','#8f653e','#776943']
].map(a=>a.map(C));
function layer(){
 const p=[],c=[],ix=[];return{
 v(q,t){const n=p.length/3;p.push(q.x,q.y,q.z);c.push(...t.toArray());return n;},
 tr(a,b,d){ix.push(a,b,d);},
 mesh(name,opts){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,...opts}));m.name=name;return m;
 }
 };
}
function tube(out,path,radii,key,count){
 let last=[];
 for(let j=0;j<path.length;j++){
  const point=path[j],v=path[Math.min(path.length-1,j+1)].clone().sub(path[Math.max(0,j-1)]).normalize();
  const a=(Math.abs(v.y)>.92?ortho:cardinal).clone().cross(v).normalize(),b=v.clone().cross(a),cur=[];
  for(let k=0;k<count;k++){
   const angle=tau*k/count,rad=radii[j]*(.92+.10*Math.sin(angle*5.0+key)+.065*Math.sin(angle*9.0+j*.58));
   const pin=point.clone().addScaledVector(a,Math.cos(angle)*rad).addScaledVector(b,Math.sin(angle)*rad);
   const tint=barkColors[(k+key)%5].clone().multiplyScalar(.80+.29*R(k,j+key)+(k%3===0?.09:0));
   cur.push(out.v(pin,tint));
  }
  if(j)for(let k=0;k<count;k++){
   const n=(k+1)%count;out.tr(last[k],cur[n],cur[k]);out.tr(last[k],last[n],cur[n]);
  }
  last=cur;
 }
}
function leaf(out,q,len,width,phi,tip,tint){
 const a=V(Math.sin(phi),tip,Math.cos(phi)).normalize(),b=V(a.z,.21,-a.x).normalize(),d=a.clone().cross(b);
 const profile=[[-1,0],[-.47,-.54],[.17,-1],[.65,-.68],[1,0],[.55,.61],[.06,1],[-.55,.55]];
 const ring=profile.map(([u,v])=>out.v(q.clone().addScaledVector(a,len*u).addScaledVector(b,width*v).addScaledVector(d,len*.18*u*u),tint));
 const stem=out.v(q.clone().addScaledVector(d,-len*.16),tint.clone().multiplyScalar(1.15));
 for(let i=0;i<8;i++)out.tr(ring[i],ring[(i+1)%8],stem);
}
export function buildRangeWindbreakElms(scene,base,floorY){
 const terrain=base.getObjectByName('WIP_precinct_ground');
 if(!terrain?.isMesh)throw Error('Original precinct floor required for all three elms');
 const ground=terrain.geometry,barriers=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(n=>{
  if(!n.isMesh||!n.geometry||!/path|route|range|bench|garden|gate|bark|fence|oak|wayfinding|water|canal|building|road|paving|verge|post|trough/i.test(n.name))return;
  const b=new T.Box3().setFromObject(n,true),d=b.getSize(V(0,0,0));
  if(b.max.x>-57&&b.min.x<-10&&b.max.z>73&&b.min.z<108&&d.y>.04&&d.x<31&&d.z<28)barriers.push([n,b]);
 });
 const ray=new T.Raycaster(),down=V(0,-1,0);
 const placement=groves.map(q=>{
  for(const [x,z] of q.c){
   if(Math.abs(x+36)<q.spread+6.5)continue;
   const a=floorY(x,z),e=[];
   if(a===null||a<-.071||a>.14)continue;
   for(let j=0;j<10;j++){
    const phi=tau*j/10,rad=j===0?0:j%2?1.21:1.45,u=x+rad*Math.cos(phi),v=z+rad*Math.sin(phi),h=floorY(u,v);
    if(h===null||Math.abs(a-h)>.10)continue;
    const picks=barriers.filter(([,bb])=>u>bb.min.x-.024&&u<bb.max.x+.024&&v>bb.min.z-.024&&v<bb.max.z+.024).map(([n])=>n);
    ray.set(V(u,12.8,v),down);ray.far=13;
    if(ray.intersectObjects(picks,false).some(i=>i.point.y>h+.072))continue;
    e.push(h);
   }
   if(e.length===10)return {q,x,y:a,z};
  }
  throw Error('No proven seating for Range '+q.kind);
 });
 const wood=layer(),leaves=layer(),root=new T.Group();root.name='Range Common · wind-split field elms';
 let leafCount=0,branches=0,roots=0;
 const proof=[];
 for(const [idx,{q,x,y,z}] of placement.entries()){
  const base=V(x,y-.13,z),height=q.height,foot=.29+.20*height/9.65,key=q.key;
  const from=(x,y,z)=>base.clone().add(V(x,y,z));
  const bole=[base,from(-.06,.63,.17),from(.13,1.61,.32),from(.36,2.71,.29),from(.23,height*.46,.47),from(.36,height*.63,.49),from(.49,height*.76,.62)];
  tube(wood,bole,[foot*1.29,foot,.70*foot,.55*foot,.43*foot,.25*foot,.066],key,15);
  const tips=[];
  for(let i=0;i<15;i++){
   const phi=tau*i/15+.44*Math.sin(i*2.26+key),rr=.47+.55*R(i,key),ym=height*(.55+.27*R(i+7,key));
   const s=.84+.16*R(i+23,key),f=.76+.24*R(i,key+4);
   // A dominant sail of branches away from the road, with separate
   // fine lobes rather than one cylinder canopy.
   const px=q.s*(.37+.78*R(i,key)) + q.spread*rr*Math.sin(phi);
   const pz=q.spread*rr*Math.cos(phi)*.89;
   const a=bole[i<6?3:i<11?4:5].clone(),b=from(px*.44,ym*.80,pz*.49+.26),c=from(px*.77,ym*.98,pz*.78+.36),d=from(px,ym+(i%3)*.39,pz+.31);
   const w=.087+.075*(1-R(i,key+9));
   tube(wood,[a,b,c,d],[w*1.31,w,.57*w,.027],i+key,9);branches++;
   for(let j=0;j<4;j++){
    const alpha=phi+(.28+j*.47)*(j%2===0?-1:1),peri=.64+1.03*R(i*11+j,key);
    const a1=b.clone().lerp(c,.46+.40*R(i*11+j,key+17)),b1=c.clone().lerp(d,.21+.64*R(i*11+j,key+21));
    const target=d.clone().add(V(peri*Math.sin(alpha),(.58+.69*R(i+j,key))*f,peri*Math.cos(alpha)));
    tube(wood,[a1,b1,target],[w*.56,.039,.014],i*4+j+key,6);branches++;
    tips.push({tip:target,k:i*27+j+key,w:s*(.69+peri*.43),long:peri+.39});
   }
  }
  tips.push({tip:bole.at(-1).clone().add(V(.67,1.05,.28)),k:27+key,w:1.37,long:1.65});
  for(const {tip,k,w,long} of tips){
   for(let j=0;j<41;j++){
    const p=k*101+j,az=tau*R(p,9),rad=Math.sqrt(R(p,12))*w,tier=(R(p,17)-.52)*w*1.44;
    const q=tip.clone().add(V(Math.sin(az)*rad*long*.75,tier-.24*rad*rad,Math.cos(az)*rad));
    const len=.122+.164*R(p,12),wid=len*(.42+.19*R(p,22));
    const tint=palettes[idx][Math.floor(R(p,43)*palettes[idx].length)].clone().multiplyScalar(.72+.43*R(p,13));
    leaf(leaves,q,len,wid,tau*R(p,15),.92*(R(p,18)-.51),tint);leafCount++;
   }
  }
  let rootSprays=0;
  for(let i=0;i<8;i++){
   const d=tau*i/8+R(i,key)*.31,m=.54+.71*R(i,key+19),dx=Math.sin(d),dz=Math.cos(d);
   const py=floorY(x+dx*m,z+dz*m);if(py===null||Math.abs(py-y)>.10)continue;
   tube(wood,[from(0,.45,0),from(dx*m*.51,.18,dz*m*.51),V(x+dx*m,py-.019,z+dz*m)],[foot*.51,foot*.34,.020],i+key,8);roots++;rootSprays++;
  }
  if(rootSprays<4)throw Error("Fewer than four supported roots for "+q.kind+": "+rootSprays);
  proof.push({rootSprays,kind:q.kind,seat:[x,y,z],originalRootSamples:10,height,plannedRadius:q.spread});
 }
 if(ground!==terrain.geometry||leafCount<7000||roots<15)throw Error('Original Range ground or usable grove layout changed '+[ground===terrain.geometry,leafCount,roots]);
 const stems=wood.mesh('Split slender trunks and curved branch joints',{roughness:.91});
 const crowns=leaves.mesh('Overlapping open-crown leaves and uneven silhouettes',{roughness:.89,side:T.DoubleSide});
 stems.castShadow=true;stems.receiveShadow=true;crowns.castShadow=true;crowns.receiveShadow=true;
 root.add(stems,crowns);scene.add(root);
 const toggle=on=>{root.visible=!!on;};toggle(true);
 return {toggle,receipt:{sceneryOnly:true,preservedTerrain:true,newColliders:0,drawBatches:2,trees:proof,branches,roots,leafCount}};
}
