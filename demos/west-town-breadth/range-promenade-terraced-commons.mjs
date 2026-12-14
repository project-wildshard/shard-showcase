import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), C=x=>new T.Color(x), mix=T.MathUtils.lerp, S=T.MathUtils.smoothstep;
const rows=[
 [[-53.8,77.9],[-68.1,104.4],7.3,1.55,1],
 [[-56.8,120.0],[-72.6,144.8],7.85,1.71,2],
 [[-26.1,89.3],[-25.4,111.5],6.9,1.42,3],
 [[-24.3,118.1],[-25.4,142.6],6.15,1.18,4],
 [[-65.7,92.5],[-81.4,123.7],6.55,1.87,5],
];
const hues=['#4e6740','#66764a','#7e874f','#8e8652','#5d6e43','#3f593a'].map(C);
const mineral=['#777265','#8a8271','#a2987f','#605e54'].map(C);
const H=(a,b)=>{const v=Math.sin(a*79.21+b*136.075+11.7)*43159.512;return v-Math.floor(v);};
function out(){
 const p=[],c=[],i=[];
 return {point(v,x){const j=p.length/3;p.push(...v.toArray());c.push(...x.toArray());return j;},
  tr(a,b,c){i.push(a,b,c);},
  mesh(m){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(i);
   g.computeVertexNormals();g.computeBoundingSphere();const o=new T.Mesh(g,m);o.receiveShadow=true;return o;}};
}
export function growRangeTerracedCommons(scene,base,floorY,viewAt){
 const terrain=base.getObjectByName('WIP_precinct_ground');
 if(!terrain?.isMesh||typeof viewAt!=='function')throw Error('Range native walk and its foundation are required');
 scene.updateMatrixWorld(true);
 const route=Array.from({length:175},(_,i)=>viewAt(i/174).eye);
 const native=terrain.geometry,ray=new T.Raycaster(V(0,3.45,0),V(0,-1,0),0,3.8);
 const guard=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===terrain||o.isInstancedMesh||!/tree|root|gather|stone|bench|post|canopies|drain|courtyard|corner|shelter|recess|garden seat|gate|wall|stairs/.test((o.name+' '+o.parent?.name).toLowerCase()))return;
  const b=new T.Box3().setFromObject(o,true),s=b.getSize(V());
  if(b.min.x> -18||b.max.x< -87||b.min.z>151||b.max.z<73||b.max.y<.11||b.min.y>4.5||s.x>64||s.z>74)return;
  guard.push([o,b]);
 });
 const m=out(),stems=out(),rocks=out();
 let inspected=0,untouched=0,seatedPlants=0,runs=0,triangles=0,nearRoute=Infinity;
 function sample(x,z,seam=false){
  const pathDistance=Math.min(...route.map(([a,,b])=>Math.hypot(a-x,b-z)));
  if(pathDistance<4.7)return null;
  const ground=floorY(x,z);if(!Number.isFinite(ground)||ground<-.17||ground>.62)return null;
  const candidates=guard.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o);
  ray.ray.origin.set(x,3.45,z);inspected++;
  if(ray.intersectObjects(candidates,false).some(hit=>hit.point.y>ground+(seam?.035:.09)))return null;
  nearRoute=Math.min(nearRoute,pathDistance);
  return ground;
 }
 function form(row,t,u){
  const [[x,z],[a,b],w,h,k]=row,dx=a-x,dz=b-z,l=Math.hypot(dx,dz);
  const taper=(.44+.61*Math.sin(t*Math.PI)**.68)*(1+.085*Math.sin(t*13.4+k));
  const off=u*w*taper+.56*Math.sin(t*Math.PI)*Math.sin(t*12.1+k);
  const py=(.75+.22*Math.cos(t*14.48+k*.7)+.08*Math.sin(t*32.17+u))*h*Math.sin(Math.PI*t)**1.45*(1-Math.abs(u)**1.57)**1.82;
  return [x+t*dx-off*dz/l,z+t*dz+off*dx/l,py];
 }
 for(const row of rows){
  const k=row[4],grid=[],nt=54,nu=22;
  for(let i=0;i<=nt;i++)for(let j=0;j<=nu;j++){
   const t=i/nt,u=j/nu*2-1,[x,z,rise]=form(row,t,u),nativeY=sample(x,z);
   if(nativeY===null){grid.push(null);untouched++;continue;}
   const y=nativeY+rise-.025-.052*Math.abs(u)**8,tint=hues[(j+i+k)%hues.length].clone();
   const shoulder=S(Math.abs(u),.68,1);
   const base=hues[k].clone().lerp(tint,.12+.20*H(i+j,k)).lerp(hues[4],shoulder*.54).multiplyScalar(.82+.38*H(i,j+k));
   grid.push(rise<.02&&shoulder>.8?null:m.point(V(x,y,z),base));
   if(i&&j){
    const a=grid.length-1,b=a-1,c=a-(nu+1),d=c-1;
    if([a,b,c,d].every(id=>grid[id]!==null)){
     m.tr(grid[d],grid[b],grid[c]);m.tr(grid[c],grid[b],grid[a]);triangles+=2;
    }
   }
  }
  for(let j=0;j<271;j++){
   const id=j+k*400,t=.07+.85*H(id,44),u=(2*H(id,67)-1)*.77,[x,z,h]=form(row,t,u),base=sample(x,z);
   if(base===null||h<.094)continue;
   const y=base+h-.035,soil=V(x,y,z);
   if(H(id,33)<.17){
    const tone=mineral[id%4],wide=.08+.24*H(id,15),b=.04+.11*H(id,41),ring=[];
    for(let k=0;k<6;k++){
     const a=k/6*6.2832,r=wide*(.78+.42*H(id,k));
     ring.push(rocks.point(soil.clone().add(V(r*Math.cos(a),-.03,r*Math.sin(a))),tone.clone().multiplyScalar(.78)));
    }
    const p=rocks.point(soil.clone().add(V(.06,b,-.027)),tone);
    for(let k=0;k<6;k++)rocks.tr(ring[k],p,ring[(k+1)%6]);runs++;
   }else{
    for(let k=0;k<5;k++){
     const d=H(id,k)*6.2832,wide=.018+.032*H(k,id+3),len=.14+.42*H(k,id+81)**1.9,
      side=V(Math.cos(d),0,Math.sin(d)),bend=V(-side.z,0,side.x);
     const a=soil.clone().addScaledVector(side,.06*H(id,k+53)),top=a.clone().addScaledVector(side,len*.36).add(V(0,len,0)),
      mid=a.clone().lerp(top,.55).addScaledVector(bend,.02),tone=hues[(id+k)%6];
     const p=stems.point(a.clone().addScaledVector(bend,wide*.30),tone.clone().multiplyScalar(.69)),
      q=stems.point(mid.clone().addScaledVector(bend,-wide*.56),tone),r=stems.point(mid.clone().addScaledVector(bend,wide*.48),tone),
      s=stems.point(top,tone.clone().multiplyScalar(1.14));
     stems.tr(p,q,r);stems.tr(q,s,r);seatedPlants++;
    }
   }
  }
 }
 if(triangles<4700||seatedPlants<2300||nearRoute<4.7)throw Error('Range landscape must have a broad, grounded footprint, not a strip on the route');
 const g=new T.Group();g.name='Range approach · graded sunlit commons and fern-covered banks';
 for(const [o,rough] of [[m,.96],[stems,.94],[rocks,.91]])g.add(o.mesh(new T.MeshStandardMaterial({vertexColors:true,roughness:rough,side:T.DoubleSide})));
 scene.add(g);
 function toggle(on){if(terrain.geometry!==native)throw Error('The original Range walk floor changed');g.visible=!!on;}
 toggle(true);
 return {root:g,toggle,receipt:{surveyedBanks:rows.length,terrainTriangles:triangles,protectedGroundSamples:inspected,excludedGroundSeats:untouched,
  rootedPlantStems:seatedPlants,exposedChalkStones:runs,minDistanceFromWalk:+nearRoute.toFixed(2),
  routeSamples:route.length,addedDraws:g.children.length,addedColliders:0,originalFloorPreserved:true}};
}
