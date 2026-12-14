import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const C=x=>new T.Color(x),V=(...p)=>new T.Vector3(...p),M=(a,b,t)=>a+(b-a)*t;
const U=(a,k)=>{const q=Math.sin(a*71.33+k*159.7+.31)*47257.059;return q-Math.floor(q);};
const spec=[
 {lot:1,side:-1,kind:'Rook instrument-maker',stone:'#9c8f77',oak:'#5a4532',metal:'#806e49',cloth:'#322e37',loft:'#adc6be',
  banner:'#726a46',windows:[-4.32,-1.49,1.77,4.47],tones:['#683c26','#578077','#947c42']},
 {lot:2,side:1,kind:'Guild smith shop',stone:'#867d6f',oak:'#3d4237',metal:'#4f6a5e',cloth:'#5d3729',loft:'#9eabba',
  banner:'#653a2b',windows:[-4.44,-1.73,1.42,4.32],tones:['#5d4634','#7d806a','#9f674b']}
];
function lintel(d,t,u,y,r,height,out,stone,id){
 const g=[];
 for(let j=0;j<13;j++) {
  const a=(j+.04)/13*Math.PI,b=(j+.96)/13*Math.PI;
  for(const z of [out-.155,out])for(const [q,k] of [[a,0],[b,0],[b,.15],[a,.15]])
   g.push([u+(r+k)*Math.cos(q),y+(height+k)*Math.sin(q),z]);
  const h=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(g.flat(),3));
  h.setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0]);
  h.computeVertexNormals();d.add('limestone',h,stone.clone().multiplyScalar(.79+.25*U(id,j)),t,.035,id*27+j);
  g.length=0;
 }
}
function slot(u,y0,y1,r,h){
 const s=new T.Shape();s.moveTo(u-r,y0);s.lineTo(u+r,y0);s.lineTo(u+r,y1);
 for(let i=1;i<=20;i++){const a=i/20*Math.PI;s.lineTo(u+r*Math.cos(a),y1+h*Math.sin(a));}
 s.lineTo(u-r,y0);return s;
}
function turned(d,t,x,y,z,r,h,color,i){
 const g=new T.LatheGeometry([[0,0],[.77,.02],[.81,.125],[1,.53],[.83,.78],[.47,.86],[.53,.98],[.49,1],[.41,.95],[.38,.86],[0,.83]]
  .map(([a,b])=>new T.Vector2(r*a,h*b)),18).translate(x,y,z);
 d.add('tile',g,color,t,.032,i);
}
function fittedGlass(t,slot,z,dim,root,id){
 const shape=new T.ShapeGeometry(slot,20).translate(0,0,z).applyMatrix4(t);
 const m=new T.MeshPhysicalMaterial({color:dim,roughness:.23,metalness:.26,transparent:true,opacity:.19,depthWrite:false,side:T.DoubleSide,
  clearcoat:.60,clearcoatRoughness:.27});
 const pane=new T.Mesh(shape,m);pane.name='Guild shopfront; inner oriel glazing '+id;pane.renderOrder=4;root.add(pane);
}
function rotate(side,x,z,y){return new T.Matrix4().makeRotationY(side===1?Math.PI:0).setPosition(x,y,z);}
export function rebuildGuildShopfronts(scene,base,townLots,floorY){
 const out=new T.Group(),d=drafter(),records=[];
 out.name='Rebuilt Rook and Smith arched street shopfronts';
 for(const p of spec){
  const lot=townLots[p.lot-1];
  if(!lot||lot.x0!==-72||lot.x1!==-57)throw Error('Guild workshop lots changed '+p.lot);
  const cx=(lot.x0+lot.x1)*.5,z=p.side<0?lot.z1:lot.z0;
  // The original merged source lot, textures and colliders stay in place.
  // New alcoves are genuinely recessed into a fitted shallow oriel layer.
  const donor=[];
  base.traverse(o=>{if(o.isMesh&&new RegExp('LOT[^0-9]*0?'+p.lot+'([^0-9]|$)','i').test(o.parent?.name+' '+o.name))donor.push(o);});
  if(donor.length<5)throw Error('Expected signed underlying shop volume for '+p.kind);
  const floor=[];
  for(const dx of [-5.8,-4,-2,0,2,4,5.8])for(const dz of [.24,.91]){
   const y=floorY(cx+dx,z-p.side*dz);
   if(!Number.isFinite(y)||y<-.12||y>.31)throw Error('Guild storefront has no native street footing');
   floor.push(y);
  }
  const g=Math.min(...floor),t=rotate(p.side,cx,z,g);
  if(Math.max(...floor)-g>.30)throw Error('Storefront would bridge unsupported paving');
  const front=.82,back=.105,sp=p.lot,o=C(p.oak),lim=C(p.stone),met=C(p.metal),panel=C(p.banner);
  const box=(type,w,h,dep,x,y,z,col)=>d.box(type,w,h,dep,x,y,z,col,t);
  const panelRoot=new T.Group();panelRoot.name=p.kind+' with lit tools, glazing and arched masonry';out.add(panelRoot);
  const wall=new T.Shape();
  wall.moveTo(-6.4,.025);wall.lineTo(6.4,.025);wall.lineTo(6.4,3.31);wall.lineTo(-6.4,3.31);wall.closePath();
  const portal=slot(0,.10,2.51,.77,.36);wall.holes.push(portal);
  for(const [i,x] of p.windows.entries()){
   const width=(i%2?.90:.85),top=2.03+.16*U(sp,i),rise=.37+.08*U(sp+i,6),lower=.62;
   const window=slot(x,lower,top,width,rise);wall.holes.push(window);
   lintel(d,t,x,top,width,rise,front+.13,lim,sp*11+i);
   box('limestone',width*2+.42,.138,.519,x,lower-.048,front-.042,lim.clone().multiplyScalar(1.18));
   box('oak',width*2+.24,.167,.21,x,lower+.04,front-.107,o);
   box('oak',width*2+.23,.096,.137,x,top+.057,front-.17,o);
   box('oak',.058,top-lower+.36,.072,x,(top+lower+.28)/2,front-.225,o.clone().multiplyScalar(.86));
   for(const end of [-1,1]){
    box('limestone',.19,top-lower,.42,x+end*(width+.095),(top+lower)/2,front-.107,lim.clone().multiplyScalar(.86+.12*U(i,end)));
    box('oak',.085,top-lower+.18,.08,x+end*(width-.04),(top+lower+.1)/2,front-.189,o);
   }
   const reveal=new T.ShapeGeometry(slot(x,lower-.06,top+.04,width+.07,rise+.04),20).translate(0,0,back).applyMatrix4(t);
   const backing=new T.Mesh(reveal,new T.MeshBasicMaterial({color:p.cloth,side:T.DoubleSide}));panelRoot.add(backing);
   box('oak',width*2+.028,.048,.41,x,lower+.42,front*.51,o.clone().multiplyScalar(1.39));
   box('oak',width*2+.028,.048,.39,x,lower+.97,front*.50,o.clone().multiplyScalar(1.42));
   for(let n=0;n<9;n++){
    const q=sp*111+i*20+n,u=x+(n%5-2)*width*.306+(U(q,15)-.5)*.066,y=lower+.445+.55*(n%2),
     v=.25+.37*U(q,13),h=.125+.21*U(q,4),tint=C(p.tones[(n+i)%p.tones.length]);
    if(sp===1)turned(d,t,u,y,v,.075+.055*U(q,5),h,tint,q);
    else{
     const stem=.092+.033*U(q,5);
     box('oak',.047,h,.055,u,y+h*.45,v,tint);
     d.add('iron',new T.OctahedronGeometry(stem).scale(.60,.57,.34).translate(u,y+h,v),met,t,.035,q);
    }
   }
   fittedGlass(t,window,front-.105,p.loft,panelRoot,sp*10+i);
  }
  d.add('limestone',new T.ExtrudeGeometry(wall,{depth:.155,bevelSize:.022,bevelThickness:.025,bevelSegments:2,steps:1,curveSegments:13})
   .translate(0,0,front-.155),lim,t,.034,sp*29);
  const door=new T.ShapeGeometry(portal,22).translate(0,0,back).applyMatrix4(t);
  panelRoot.add(new T.Mesh(door,new T.MeshBasicMaterial({color:sp===1?'#2f2724':'#212627',side:T.DoubleSide})));
  lintel(d,t,0,2.51,.77,.36,front+.135,lim,sp+80);
  for(const j of [-1,1]){
   box('limestone',.22,2.42,.50,j*.87,1.31,front-.055,lim);
   box('oak',.057,1.8,.06,j*.63,1.03,.31,o);
   box('iron',.042,.27,.041,j*.48,1.23,.35,met);
  }
  // Bound arched sign in original bank. The original text remains above the
  // new facade and two flickering work windows can be read at crossing speed.
  box('oak',12.89,.137,.47,0,3.32,front-.06,o);
  box('oak',13.02,.14,.49,0,3.44,front-.09,o.clone().multiplyScalar(1.26));
  box('tile',12.85,.163,.23,0,3.58,front-.24,panel);
  for(let j=0;j<29;j++)box('limestone',.426,.174,.39,(j-14)*.435,.23,front+.058,lim.clone().multiplyScalar(.72+.38*U(j,sp)));
  records.push({lot:p.lot,label:p.kind,signedOriginalMeshes:donor.length,streetSupportSamples:floor.length,
   recessedAlcoves:p.windows.length,fixtureSeatDepth:front-back,originalRoofAndColliderRetained:true});
 }
 d.attach(out);scene.add(out);
 return {root:out,toggle:on=>{out.visible=!!on;},receipt:{fronts:records,pairedArchOpenings:10,designedDisplayObjects:72,
  inputFixturesAreNotInteractable:true,nativeMeshesChanged:0,collidersAdded:0}};
}
