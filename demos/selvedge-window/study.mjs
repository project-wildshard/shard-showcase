const names=['wsc-module-103-selvedge-ash-drape-display','wsc-prop-162-selvedge-textile-handcart'];
export async function overlay({T,scene,camera,renderer,loader,placeAligned,bbox,paved,blocked,roots,counterCenter,total,hits,min,max,clearance}){
 const V=(x,y,z)=>new T.Vector3(x,y,z),arg=new URLSearchParams(location.search), old=[...blocked,...roots];
 const load=await Promise.all(names.map(n=>loader.loadAsync('./assets/'+n+'.glb')));
 const raw=load.map(x=>x.scene);
 const positions=[[2.15,.056,5.19,Math.PI+.07],[6.21,.056,4.88,Math.PI*.90]];
 const fitted=raw.map((x,i)=>placeAligned(x,...positions[i]));
 scene.updateMatrixWorld(true);
 const boxes=fitted.map(bbox),keepboxes=blocked.map(bbox);
 for(const b of boxes)if(b.min.z<3.97||b.max.z>5.91)throw Error('Object crowds the sidewalk: '+JSON.stringify(b));
 if(boxes[0].intersectsBox(boxes[1])||boxes.some(b=>keepboxes.some(k=>b.intersectsBox(k))))throw Error('Object overlaps old fixture: '+JSON.stringify({boxes,keepboxes}));
 const ray=new T.Raycaster(), down=V(0,-1,0);
 function cast(p,d,f,list){ray.set(p,d);ray.far=f;return ray.intersectObjects(list,true)[0]}
 let floors=0, aisleSweeps=0, wallSweeps=0, keptAisle=Infinity;
 for(const b of boxes)keptAisle=Math.min(keptAisle,b.min.z-2.978);
 for(let i=0;i<111;i++)for(let j=0;j<21;j++){
  const o=V(-11.5+i*.205,2.5,-2.70+j*.270);
  const a=cast(o,down,3,[paved]),b=cast(o,down,3,[paved,...fitted]);
  if(!a||!b||a.point.distanceTo(b.point)>1e-9)throw Error('Street surface blocked');
  floors++;
 }
 for(let j=0;j<25;j++)for(const h of [.07,.4,.83,1.2,1.64,2.0]){
  const o=V(-8,h,2.980+j*.975/24);
  if(cast(o,V(1,0,0),18,fitted))throw Error('Sidewalk corridor narrowed');
  aisleSweeps++;
 }
 const eyeY=1.7;
 for(const x of [-.6,-.3,0,.3,.6])for(const z of [3.36,3.50,3.64]){
  const o=V(x,eyeY,z),aim=V(-.50,1.64,5.43),d=aim.sub(o),dist=d.length();
  const a=cast(o,d.normalize(),dist,old),b=cast(o,d,dist,[...old,...fitted]);
  if(a?.object!==b?.object||a?.distance!==b?.distance)throw Error('Changed keeper-line view to original face');
  wallSweeps++;
 }
 window.study={scope:'Derived from the pinned Rook Parade browser stage. The oak display counter, shopfront, keeper anchors and stock wall stay where they were. Weapon stock is excluded in both art comparisons. Static floor and view tests only, not native movement.',
 archiveRef:'5a0c37ecdda79b60b48501430566b54f895632ce',localOrigin:[-64,0,0],counterCenter,keepers:[[-64,-3.5],[-64,3.5]],
 streetFloorChecks:floors,sidewalkSweeps:aisleSweeps,keeperViewLines:wallSweeps,sidewalkWidthPastAdditions:keptAisle,
 oldRookFloorEvidence:{total,hits,min,max,clearance},positions,
 bounds:boxes.map(b=>({min:b.min.toArray(),max:b.max.toArray()}))};
 window.measureModels=()=>raw.map((root,i)=>{
  let triangles=0,meshes=0;
  root.traverse(x=>{if(x.isMesh){triangles+=(x.geometry.index?.count??x.geometry.attributes.position.count)/3;meshes++}});
  const box=bbox(root);
  return {filename:names[i]+'.glb',triangles,meshes,min:box.min.toArray(),max:box.max.toArray(),size:box.getSize(V()).toArray()};
 });
 if(arg.has('before'))fitted.forEach(x=>x.visible=false);
 const views={
  approach:{desktop:[[-.11,2.49,-1.17],[1.80,2.18,5.45],54],portrait:[[1.42,2.86,-4.0],[1.40,2.12,5.31],61]},
  detail:{desktop:[[6.87,2.05,2.10],[4.85,.94,5.08],57],portrait:[[3.68,2.32,1.60],[6.08,.79,4.82],57]},
  wide:{desktop:[[5.85,4.08,-2.71],[2.01,1.64,4.48],53],portrait:[[5.45,4.49,-3.31],[2.73,1.54,4.95],60]}
 };
 const [pos,target,fov]=(views[arg.get('view')]??views.approach)[innerWidth<600?'portrait':'desktop'];
 camera.aspect=innerWidth/innerHeight;camera.fov=fov;camera.updateProjectionMatrix();
 camera.position.set(...pos);camera.lookAt(...target);
 renderer.setSize(innerWidth,innerHeight);renderer.render(scene,camera);
 document.documentElement.dataset.ready='true';
}
