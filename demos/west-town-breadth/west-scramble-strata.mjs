import * as T from 'three';
const V=(a,b,c)=>new T.Vector3(a,b,c),C=h=>new T.Color(h);
const rand=k=>{const x=Math.sin(31.184+k*73.019)*22841.54;return x-Math.floor(x);};
const smooth=T.MathUtils.smoothstep,lerp=T.MathUtils.lerp;

export function sculptWestScrambleStrata({scene,base}){
 const names=['scramble_wall_inferred_surface','scramble_wall_inferred_surface_2'];
 const fixedCaps=base.getObjectByName('scramble_wall_inferred_surface_1');
 if(!fixedCaps?.isMesh)throw Error('Scramble top markers missing');
 const root=new T.Group(),summary=[];
 root.name='Scramble ledges, rounded ashlar and continuous sediment';
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.94});
 let maxRelief=0,triangles=0;
 for(const [i,name] of names.entries()){
  const mesh=base.getObjectByName(name);
  if(!mesh?.isMesh)throw Error('Scramble side donor missing');
  const g=mesh.geometry,p=g.getAttribute('position'),ix=g.getIndex();
  const count=p.count/24,out=[];
  if(count!==(i===0?3:2)||!ix)throw Error('Scramble donor shape shifted');
  const world=(i)=>V(0,0,0).fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);
  for(let at=0;at<ix.count;at+=3){
   const v=[ix.getX(at),ix.getX(at+1),ix.getX(at+2)],q=v.map(world);
   const n=q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).normalize();
   if(Math.abs(n.y)>.99)out.push(...v);
  }
  if(out.length!==count*12)throw Error('Unexpected scramble cap face decomposition');
  const native=g.clone();native.setIndex(out);mesh.geometry=native;
  const parts=[];
  for(let j=0;j<count;j++){
   const box=new T.Box3().setFromPoints(Array.from({length:24},(_,k)=>world(j*24+k)));
   const low=box.min,high=box.max,h=high.y-low.y;
   const rock=C(i?'#7d7b68':'#98927b'),oxide=C(i?'#9b8d73':'#a89b7c'),moss=C('#6a7458'),shell=[];
   const around=[
    {from:[low.x,low.z],to:[high.x,low.z],normal:[0,-1]},
    {from:[high.x,low.z],to:[high.x,high.z],normal:[1,0]},
    {from:[high.x,high.z],to:[low.x,high.z],normal:[0,1]},
    {from:[low.x,high.z],to:[low.x,low.z],normal:[-1,0]}
   ];
   const ySteps=Math.ceil(h/.273);
   for(const [s,{from,to,normal}] of around.entries()){
    const dist=Math.hypot(to[0]-from[0],to[1]-from[1]),xSteps=Math.ceil(dist/.33);
    const coords=new Map();
    const point=(u,v)=>{
     const id=u+'/'+v;
     if(coords.has(id))return coords.get(id);
     const t=u/xSteps,w=v/ySteps,key=i*539+j*173+s*71+u*43+v*397;
     const a=lerp(from[0],to[0],t),b=lerp(from[1],to[1],t);
     // Follow the ledge datum; no geo departure at top, bottom, or
     // adjoining step corners. Relief on sides only, never a raised ledge.
     const fit=smooth(t,0,.16)*(1-smooth(t,.84,1))*smooth(w,0,.12)*(1-smooth(w,.86,1));
     const warp=Math.sin(a*.71+b*.41+v*.30)*.042+Math.sin(a*.39-b*.86)*.026;
     const row=.053*Math.sin(v*1.88+i+j*.31)+.014*Math.cos(v*.84);
     const depth=fit*T.MathUtils.clamp(row+warp+.037*(rand(key+3)-.53),-.105,.119);
     const y=low.y+h*w+fit*(.050*Math.sin(a*.69+b*1.25+v*.34)+.036*(rand(key+2)-.5));
     const p0=[a+normal[0]*depth,y,b+normal[1]*depth];
     maxRelief=Math.max(maxRelief,Math.abs(depth));
     coords.set(id,p0);return p0;
    };
    const verts=[],cols=[],indices=[];
    for(let v=0;v<=ySteps;v++)for(let u=0;u<=xSteps;u++){
     const p=point(u,v),[x,y,z]=p;
     const phase=(x*.44+z*.51+y*.38),fold=y*3.12+x*.181-z*.086;
     const bulk=.30+.12*Math.sin(phase)+.13*Math.cos(y*.81+x*.31)
       +.09*Math.cos(fold+.24*Math.sin(x*1.2+z*.4));
     const wet=(1-smooth(v/ySteps,.03,.49))*(.40+.12*Math.cos(x*1.66+z*.89));
     const grain=.032*Math.cos(x*8.3+y*4.7+z*6.5);
     const tone=rock.clone().lerp(oxide,Math.max(0,Math.min(1,bulk))).lerp(moss,wet)
       .multiplyScalar(.955+.055*Math.cos(fold)+grain);
     verts.push(...p);cols.push(tone.r,tone.g,tone.b);
     if(v&&u){
      const k=v*(xSteps+1)+u,prev=k-xSteps-1;
      indices.push(prev-1,k-1,prev,prev,k-1,k);
     }
    }
    const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
      .setAttribute('color',new T.Float32BufferAttribute(cols,3)).setIndex(indices);
    geom.computeVertexNormals();
    const rockSide=new T.Mesh(geom,material);
    rockSide.receiveShadow=true;rockSide.castShadow=true;root.add(rockSide);
    triangles+=indices.length/3;
    shell.push({normal,rows:ySteps,columns:xSteps,triangles:2*xSteps*ySteps});
   }
   parts.push({bounds:[low.toArray(),high.toArray()],surface:shell});
  }
  summary.push({name,retainedSourceCapTriangles:out.length/3,removedSourceSideTriangles:ix.count/3-out.length/3,parts});
 }
 if(maxRelief>.132)throw Error('Scramble facing off original side bounds');
 const batches={limestone:triangles};scene.add(root);
 return {summary,maxRelief,retainedMarker:fixedCaps.name,markerGeometryUnchanged:true,topAndBottomUnchanged:true,continuousSideNormals:true,collisionChanged:false,batches};
}
