import {batch,box,mat,rod,seed} from '../copperline-yard/kit.mjs';

function makeArrival(T) {
 const g=new T.Group();g.name='Oreline Arrival · sign, curb and drainage-side armor';
 const iron=mat('#3b4540',.78,.36), paint=mat('#a38457',.78,.19), zinc=paint;
 const foot=mat('#837a67',.94), spall=mat('#5b5146',.96), cap=paint;
 const panel=document.createElement('canvas');panel.width=960;panel.height=488;
 const ctx=panel.getContext('2d');
 ctx.fillStyle='#293a34';ctx.fillRect(0,0,960,488);
 for(let j=0;j<13500;j++){
  const k=seed(j*13);ctx.fillStyle=j%2?'#c3ad7e':'#0d1511';ctx.globalAlpha=.04+k*.18;
  ctx.fillRect(960*seed(j*17+16),488*seed(j*19+19),.8+6*k,.5+2.5*seed(j*11));
 }
 ctx.globalAlpha=1;ctx.textAlign='left';ctx.strokeStyle='#d2ac6d';ctx.lineWidth=4;ctx.strokeRect(18,18,924,452);
 ctx.fillStyle='#d0aa74';ctx.font='700 36px system-ui';ctx.fillText('E02  /  EAST SERVICE',55,93);
 ctx.fillStyle='#e1d3ae';ctx.font='900 100px system-ui';ctx.fillText('COPPERLINE',48,213);
 ctx.font='800 80px system-ui';ctx.fillText('YARD',47,304);
 ctx.strokeStyle='#ae8b55';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(50,354);ctx.lineTo(910,354);ctx.stroke();
 ctx.fillStyle='#c9bb93';ctx.font='700 33px system-ui';ctx.fillText('ORE TRANSFER  •  RETIRED',53,423);
 ctx.globalCompositeOperation='source-over';
 for(let i=0;i<2100;i++){
  const x=960*seed(i*79+2),y=488*seed(i*53+11);const a=Math.min(x,960-x,y,488-y)/95;
  if(seed(i*37)>Math.max(.34,.96-a*.25)){ctx.globalAlpha=.27;ctx.fillStyle=i%2?'#3b4639':'#6c4b39';ctx.fillRect(x,y,2+13*seed(i*43),1+3.5*seed(i*39));}
 }
 const tex=new T.CanvasTexture(panel);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const s=new T.Group();s.position.set(10.62,.015,-1.65);s.rotation.y=.35;
 for(const side of [-1,1]){
  const x=.99*side;box(s,foot,x,.092,0,.39,.184,.50);
  box(s,iron,x,1.33,0,.104,2.54,.122);
  box(s,cap,x,2.627,0,.135,.065,.146);
  rod(s,iron,[x,.21,.29],[x,1.08,.027],.036,.027,8);
  for(const z of [-.17,.17])rod(s,zinc,[x,.185,z],[x,.211,z],.032,.025,6);
 }
 box(s,iron,0,1.828,0,2.04,1.095,.093);
 box(s,paint,0,1.828,-.051,1.995,1.047,.024);
 for(const y of [1.21,2.46])box(s,iron,0,y,.069,2.04,.055,.114);
 const board=new T.Mesh(new T.PlaneGeometry(1.957,.996),new T.MeshStandardMaterial({map:tex,roughness:.81}));
 board.rotation.y=Math.PI;board.position.set(0,1.828,-.065);s.add(board);g.add(s);
 // Short discontinuous guards stop before the portal pads. No geometry in lanes or drains.
 for(const [i,z] of [-8.75,-6.02,-3.30,7.56,10.34].entries())for(const sign of [-1,1]){
  const x=sign*(9.78+(i>2?.21:0)), y=i>2?-.051:.015;
  const curb=new T.Group();curb.position.set(x,y,z);curb.rotation.y=(seed(i*9+sign)-.5)*.016;
  box(curb,foot,0,.099,0,.29,.198,2.12);
  box(curb,spall,sign*.143,.131,0,.025,.082,2.09);
  box(curb,paint,0,.202,0,.27,.012,2.05);
  for(let j=0;j<15;j++)box(curb,j%3?foot:spall,(seed(j*53+i)-.5)*.264,.21,(seed(j*89+i)-.5)*1.98,.025+seed(j*22)*.06,.014,.02+seed(j*7)*.065);
  g.add(curb);
 }
 for(const [x,z] of [[-10.12,-10.1],[9.94,-10.1],[-10.12,-2.25],[9.94,7.1]]) {
  const y=z>6?-.051:.015;
  box(g,foot,x,y+.083,z,.33,.166,.32);
  rod(g,iron,[x,y+.16,z],[x,y+1.03,z],.069,.063,12);
  rod(g,paint,[x,y+.80,z],[x,y+.92,z],.074,.071,12);
  rod(g,cap,[x,y+1.025,z],[x,y+1.071,z],.065,.04,12);
 }
 return batch(g);
}

export function finish({T,scene,camera,renderer,sky,zone,mb,fixtures,shapes}) {
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const art=makeArrival(T);scene.add(art);scene.updateMatrixWorld(true);
 const ray=new T.Raycaster();
 function hit(from,dir,far,objects){ray.set(from,dir);ray.far=far;return ray.intersectObjects(objects,true)[0]}
 const down=V(0,-1,0),fwd=V(0,0,1),top=(x,z)=>hit(V(x,2.6,z),down,2.8,zone)?.point.y;
 const walk=new T.CatmullRomCurve3([V(6.05,0,-12.2),V(6.35,0,-6.56),V(5.85,0,-.59),V(5.15,0,5.69),V(5.05,0,13.91)]);
 const minBoxDistance=(b,x,z)=>Math.hypot(Math.max(b.min.x-x,x-b.max.x,0),Math.max(b.min.z-z,z-b.max.z,0));
 const boxes=[...fixtures,mb(shapes[1])];
 let samples=0,miss=0,minGap=Infinity,minHead=Infinity,lanes=0,maxHeightDelta=0;
 for(let i=0;i<=120;i++){
  const p=walk.getPointAt(i/120);
  for(const dx of [-.32,0,.32])for(const dz of [-.32,0,.32]){
   const x=p.x+dx,z=p.z+dz,y=top(x,z);
   if(!Number.isFinite(y))throw Error('Missing floor');
   minGap=Math.min(minGap,...boxes.map(b=>minBoxDistance(b,x,z)));
   maxHeightDelta=Math.max(maxHeightDelta,Math.abs(y-top(p.x,p.z)));
   if(hit(V(x,y+1.9,z),down,1.84,[art]))miss++;
   const roof=hit(V(x,y+.04,z),V(0,1,0),8.5,shapes);
   if(roof)minHead=Math.min(minHead,roof.point.y-y);
   samples++;
  }
 }
 for(const cx of [-5,5])for(let j=0;j<=14;j++)for(const y of [.06,.2,.88,1.7,3.3]){
  if(hit(V(cx-2.42+4.84*j/14,y,-12.2),fwd,58.23,[art]))throw Error('New art narrows service lane');
  lanes++;
 }
 art.traverse(o=>{if(o.isMesh)for(let i=0,p=o.geometry.attributes.position;i<p.count;i++){
  if(Math.abs(p.getX(i))<9.38||p.getZ(i)>12.9||p.getZ(i)<-12.13)throw Error('Fixture outside shoulder pockets');
 }});
 if(miss||minGap<1.2||minHead<5.2||maxHeightDelta>.073)throw Error('Archive walk safety check '+[miss,minGap,minHead,maxHeightDelta]);
 const on=new URLSearchParams(location.search).get('mode')==='yard',desktop=innerWidth>=600;
 art.visible=on;
 function shoot(from,to,field){
  camera.fov=field;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
  camera.position.copy(from);camera.lookAt(to);sky.position.set(from.x,0,from.z);renderer.render(scene,camera);
 }
 window.galleryProof=()=>({...window.study,pathM:walk.getLength(),positions:Array.from({length:29},(_,i)=>walk.getPointAt(i/28).toArray()),exposure:renderer.toneMappingExposure,collision:{tested:samples,miss,minGap,minHead,lanes,maxHeightDelta},note:'Static archived browser art. Existing portal, drive, lanes, yard fixtures, geometry and illumination preserved.'});
 window.setRouteTime=t=>{
  const p=walk.getPointAt(t),from=V(p.x,top(p.x,p.z)+1.66,p.z);
  const blend=T.MathUtils.smoothstep(t,.22,.58);
  const aim=V(T.MathUtils.lerp(14.1,-4.9,blend),T.MathUtils.lerp(2.91,2.30,blend),p.z+18.7);
  shoot(from,aim,desktop?56:69);
 };
 window.setYardDetail=()=>shoot(V(8.11,1.81,-5.63),V(10.62,1.60,-1.35),desktop?50:59);
 window.rendererStats=()=>({draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
 window.measureAtLowRasterScale=()=>{renderer.setPixelRatio(.40);renderer.setSize(innerWidth,innerHeight,false);};
 renderer.setSize(innerWidth,innerHeight);
 window.setRouteTime(.16);document.documentElement.dataset.ready='true';
}
