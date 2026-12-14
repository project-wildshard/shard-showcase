// Clockwork trade stations on the signed West Gate storefronts.
// All lifts, moving balances and fabric are visual only; the original walk is untouched.
import * as T from 'three';
const ease=(x)=>(1-Math.cos(Math.PI*2*x))*.5;
const mat=(color,roughness=.83,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function mesh(group,geometry,material,x=0,y=0,z=0){
 const o=new T.Mesh(geometry,material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;
}
function shape(group,m,w,h,d,x=0,y=0,z=0){return mesh(group,new T.BoxGeometry(w,h,d),m,x,y,z);}
function line(group,m,a,b,r){
 const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v),c=v.addScaledVector(d,.5);
 const o=mesh(group,new T.CylinderGeometry(r,r,d.length(),8),m,c.x,c.y,c.z);
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;
}
export function buildLivingWestTrades(scene,porch,floorY){
 const receipt=porch.receipt;
 const root=new T.Group(), wood=mat('#4c3325'), ash=mat('#9b7148'), forge=mat('#424742',.51,.34), bronze=mat('#ac8150',.35,.49), hemp=mat('#9c8561');
 root.name='Three working West Gate trades';
 const stations={}, animate=[];
 function seat(key,lot,x){
  const p=receipt.sites.find(s=>s.lot===lot);
  if(!p||x<=p.seats[0][0]||x>=p.seats.at(-1)[0])throw Error('Missing signed work bay '+key);
  const z=T.MathUtils.lerp(p.edge,p.wall,.52),y=floorY(x,z);
  if(!Number.isFinite(y)||Math.abs(z)<4.7||y<-.08||y>.32)throw Error('Unsigned West workfloor '+key);
  const g=new T.Group();root.add(g);g.name=key;g.position.set(x,y,z);g.rotation.y=z<0?0:Math.PI;
  stations[key]={lot,x,y,z,minStreetCenterDistance:Math.abs(z)-.53};
  return g;
 }
 const lift=seat('cargo',6,-114.29);
 // Pin the frame between the porch beam and the signed trade floor.
 for(const x of [-.51,.51]){
  shape(lift,wood,.117,2.49,.13,x,1.245,-.25);
  line(lift,ash,[x,2.24,-.25],[x*.63,2.87,.16],.045);
  line(lift,wood,[x,.34,-.25],[x,.09,.28],.048);
 }
 shape(lift,ash,1.26,.154,.18,0,2.88,.16);
 const hub=new T.Group();lift.add(hub);hub.position.set(0,2.70,.19);
 mesh(hub,new T.TorusGeometry(.245,.039,9,42),forge);
 mesh(hub,new T.TorusGeometry(.158,.023,8,36),bronze);
 for(let i=0;i<6;i++){const t=i*Math.PI/3;line(hub,ash,[0,0,0],[Math.cos(t)*.238,Math.sin(t)*.238,0],.021);}
 const rig=new T.Group();rig.position.z=.18;lift.add(rig);
 shape(rig,ash,.76,.17,.49,0,.085);
 for(const z of [-.23,.23])for(const x of [-.34,.34]){
  shape(rig,wood,.047,.39,.045,x,.28,z);
  line(rig,hemp,[x,.43,z],[0,.80,0],.013);
 }
 for(const z of [-.23,.23])for(const y of [.19,.29,.40])shape(rig,ash,.77,.076,.04,0,y,z);
 for(const x of [-.35,.35])for(const y of [.19,.29,.40])shape(rig,wood,.035,.076,.49,x,y);
 const cable=mesh(lift,new T.CylinderGeometry(.016,.016,1,8),hemp,.076,1.79,.18);
 animate.push(t=>{const dy=ease(t)*1.24;rig.position.y=.12+dy;hub.rotation.z=-dy/.245;cable.scale.y=2.70-(rig.position.y+.80);cable.position.y=2.70-cable.scale.y*.5;});

 const scale=seat('scale',5,-114.05);
 for(const x of [-.51,.51]){
  shape(scale,wood,.112,.84,.15,x,.42,-.14);
  shape(scale,wood,.112,.84,.15,x,.42,.26);
 }
 shape(scale,ash,1.20,.11,.59,0,.835,.065);
 const pivot=new T.Group();scale.add(pivot);pivot.position.set(0,1.92,.12);
 shape(scale,bronze,.088,1.12,.093,0,1.38,.12);
 mesh(scale,new T.SphereGeometry(.095,18,10),bronze,0,1.925,.12);
 shape(pivot,forge,1.24,.062,.09);
 const pans=[];
 for(const side of [-1,1]){
  const joint=new T.Group();pivot.add(joint);joint.position.x=side*.50;pans.push(joint);
  for(let k=0;k<3;k++){const a=k*Math.PI*2/3;line(joint,hemp,[0,0,0],[.225*Math.cos(a),-.463,.225*Math.sin(a)],.009);}
  const profile=[[0,-.494],[.102,-.493],[.218,-.478],[.235,-.449],[.220,-.446],[.187,-.467],[0,-.472]].map(p=>new T.Vector2(...p));
  mesh(joint,new T.LatheGeometry(profile,32),bronze);
  for(let k=0;k<(side<0?3:1);k++)mesh(joint,new T.CylinderGeometry(.067,.081,.055,9),forge,(k-1)*.099,-.450,.02*Math.cos(k));
 }
 animate.push(t=>{pivot.rotation.z=.187*Math.sin(2*Math.PI*t);for(const pan of pans)pan.rotation.z=-pivot.rotation.z;});

 const cloth=seat('cloth',4,-83.49);
 for(const x of [-.91,.91]){
  shape(cloth,wood,.09,2.48,.106,x,1.24,-.04);
  line(cloth,ash,[x,2.25,-.04],[x*.68,2.48,-.04],.044);
 }
 shape(cloth,ash,1.92,.087,.093,0,2.46,-.04);
 const panels=[];
 for(const [i,color] of ['#97533e','#355f60','#ad7c4f'].entries()){
  const g=new T.PlaneGeometry(.53,1.79,18,25);
  const colorAttr=new Float32Array(g.attributes.position.count*3);
  const base=new T.Color(color),stitch=new T.Color('#ddba85');
  for(let n=0;n<g.attributes.position.count;n++){
   const jy=Math.floor(n/19),ix=n%19;
   const accent=(ix===0||ix===18||jy===22||jy===24)?.61:jy===21?.26:0;
   const c=base.clone().lerp(stitch,accent).multiplyScalar(.89+.16*(.5+.5*Math.sin(ix*1.1+jy*.4)));
   c.toArray(colorAttr,n*3);
  }
  g.setAttribute('color',new T.BufferAttribute(colorAttr,3));
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96});
  const o=mesh(cloth,g,m,(i-1)*.58,1.555,-.015);
  const rest=Float32Array.from(g.attributes.position.array);panels.push({g,rest,i});
 }
 animate.push(t=>{for(const {g,rest,i} of panels){
  const a=g.attributes.position;
  for(let n=0;n<a.count;n++){
   const [x,y]=[rest[n*3],rest[n*3+1]],hang=(.895-y)/1.79;
   const phase=t*2*Math.PI-x*7.4-i*.92;
   a.setXYZ(n,x+.034*hang**2*Math.cos(phase),y+.013*hang**2*Math.sin(phase*2),hang*(.075*Math.sin(x*18-i)+hang*.19*Math.sin(phase)));
  }
  a.needsUpdate=true;g.computeVertexNormals();
 }});
 const change=(phase)=>{if(!Number.isFinite(phase))throw Error('Invalid trade phase');for(const f of animate)f(phase);};
 scene.add(root);change(0);
 return {root,stations,change,toggle(on){root.visible=!!on;},proof:{movingStations:3,liftTravel:1.24,scaledPanLevel:true,clothPinHeight:2.45,addedCollision:0}};
}
