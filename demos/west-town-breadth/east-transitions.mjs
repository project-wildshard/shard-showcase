import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const C=x=>new T.Color(x);
const R=n=>{const x=Math.sin(n*86.721+19.047)*43758.5453123;return x-Math.floor(x);};
const banks=[
 {side:-1,curve:[[3.7,7.12],[7,7.78],[12,8.64],[18,9.14],[25,9.83],[33,11.2],[42,12.6]],shape:'scree-and-fern',dirt:'#887553',stone:'#999482',plant:['#65764b','#546436','#75804b']},
 {side:1,curve:[[3.7,7.28],[7,7.58],[12,8.28],[18,8.94],[25,10.7],[33,12.2],[42,13.4]],shape:'loam-and-grass',dirt:'#93836b',stone:'#9c8672',plant:['#7e7950','#8c855e','#677353']},
];
function shoulderX(points,x){
 let k=1;while(k<points.length-1&&x>points[k][0])k++;
 const a=points[k-1],b=points[k];
 return T.MathUtils.lerp(a[1],b[1],T.MathUtils.smoothstep(x,a[0],b[0]));
}
function nearBlend(x,z){
 return 1+.095*Math.sin(x*.71+z*.26)+.07*Math.cos(x*1.37-z*.52);
}
function bankStrip(d,cfg,sample){
 const x0=3.7,x1=42.0;
 let cells=0,stones=0,lo=Infinity;
 // Shape the hue transition on top of the exact same support. Cards are
 // recessed at the verge edge, not sheets spanning the gate or road.
 for(let i=0;i<72;i++){
  const a=T.MathUtils.lerp(x0,x1,i/72),b=T.MathUtils.lerp(x0,x1,(i+1)/72);
  for(let j=0;j<5;j++){
   const boundary=(x,j)=>{
    const u=j/5,breakAt=shoulderX(cfg.curve,x);
    return cfg.side*T.MathUtils.lerp(6.67,breakAt+1.55+.40*Math.sin(x*.31+cfg.side),u);
   };
   const q=[[a,boundary(a,j)],[b,boundary(b,j)],[a,boundary(a,j+1)],[b,boundary(b,j+1)]];
   const vv=q.map(([x,z])=>[x,sample(x,z),z]);
   if(vv.some(v=>v[1]===null))continue;
   const ys=vv.map(v=>v[1]);if(Math.max(...ys)-Math.min(...ys)>.26)continue;
   const basin=j<2?C(cfg.dirt):C(cfg.plant[1]).lerp(C(cfg.dirt),(5-j)*.17);
   const m=(a+b)/2;
   const pts=vv.flatMap(([x,y,z])=>[x,y+.016,z]);
   const ix=cfg.side>0?[0,2,1,1,2,3]:[0,1,2,1,3,2];
   d.add('bed',surf(pts,ix),basin.multiplyScalar(nearBlend(m,cfg.side*7)*(.82+.24*R(i*31+j*3))),null,.032);cells++;
  }
 }
 for(let x=4.08,k=0;x<40.;k++){
  const width=.29+.57*R(k*8+cfg.side),middle=x+width*.5;
  const band=shoulderX(cfg.curve,middle);
  // Gaps remain in the old stone toe so the cut edge does not read as a fence.
  if(R(k*413+cfg.side)>.13){
   const z=cfg.side*(band+R(k*89)*.40-.20),y=sample(middle,z);
   if(y!==null&&Math.abs(z)>=6.96){
    const h=.09+R(k*87+cfg.side)*.26;
    const g=new T.DodecahedronGeometry(1,0).scale(width*.62,h,.26+.20*R(k*19)).rotateY(R(k*64)*.76-.38).translate(middle,y+h*.33,z);
    g.computeBoundingBox(); const b=g.boundingBox;
    if(b.min.x>=3.1&&(cfg.side>0?b.min.z>=6.44:b.max.z<=-6.44)){
     d.add('limestone',g,C(cfg.stone).multiplyScalar(.74+.35*R(k*231+cfg.side)),null,.041);stones++;lo=Math.min(lo,cfg.side>0?b.min.z:-b.max.z);
    }else g.dispose();
   }
  }
  x+=width+.11+.38*R(k*67+cfg.side);
 }
 return {cells,stones,minimumRockClearance:lo};
}
function seedFoliage(cfg,sample){
 const leafParts=[],bladeParts=[];
 const grass=(x,y,z,size,k,c)=>{
  const ps=[],ix=[];
  for(let i=0;i<12;i++){
   const r=R(k*31+i*11),a=r*6.283185,tx=Math.cos(a),tz=Math.sin(a),px=x+(R(k+i*39)-.5)*size*.72,pz=z+(R(k*21+i)-.5)*size*.44;
   const wide=(.021+.032*R(k*83+i))*size,up=size*(.28+.78*R(k*91+i)),bend=size*(.17+.34*R(k*27+i));
   const foot=ps.length/3;
   ps.push(px+tz*wide,y,pz-tx*wide,px-tz*wide,y,pz+tx*wide,
    px+tx*bend*.42+tz*wide*.77,y+up*.58,pz+tz*bend*.42-tx*wide*.77,
    px+tx*bend*.42-tz*wide*.77,y+up*.58,pz+tz*bend*.42+tx*wide*.77,
    px+tx*bend,y+up,pz+tz*bend);
   ix.push(foot,foot+1,foot+2,foot+1,foot+3,foot+2,foot+2,foot+3,foot+4);
  }
  bladeParts.push([surf(ps,ix),c]);
 };
 const fern=(x,y,z,size,k,c)=>{
  const ps=[],ix=[];
  for(let a=0;a<9;a++){
   const phase=(a/9+R(k*3+a)*.056)*6.283185,tx=Math.cos(phase),tz=Math.sin(phase),ratio=.76+.42*R(k*919+a);
   for(let j=1;j<=7;j++){
    const t=j/8,height=(.82*Math.sin(t*2.33)+.20*t)*size*ratio,mid=size*t*.84*ratio;
    for(const sign of [-1,1]){
     const ex=sign*size*(.17*Math.sin(t*2.8)+.024)*ratio;
     const u=ps.length/3;
     ps.push(x+tx*mid,y+height,z+tz*mid,
      x+tx*(mid+size*.152),y+height+size*.018,z+tz*(mid+size*.152),
      x+tx*(mid+size*.18)+tz*ex,y+height+size*.017,z+tz*(mid+size*.18)-tx*ex,
      x+tx*(mid+size*.10)+tz*ex*.63,y+height+size*.047,z+tz*(mid+size*.10)-tx*ex*.63);
     ix.push(u,u+1,u+2,u,u+2,u+3);
    }
   }
  }
  leafParts.push([surf(ps,ix),c]);
 };
 let clumps=0,ferns=0,lo=Infinity;
 for(let i=0;i<161;i++){
  const x=4.42+R(i*13+cfg.side)*37.8,band=shoulderX(cfg.curve,x),z=cfg.side*(band+.47+2.52*R(i*29+cfg.side));
  const y=sample(x,z);
  if(y===null)continue;
  const t=R(i*71+cfg.side),size=.19+.63*t;
  if(Math.abs(z)-size*1.16<6.62)continue;
  const c=C(cfg.plant[Math.floor(R(i*39+cfg.side)*3)]).multiplyScalar(.73+.40*R(i*81));
  if(cfg.side<0&&i%4===0||cfg.side>0&&i%13===0){fern(x,y,z,size,i+cfg.side*71,c);ferns++;}
  else {grass(x,y,z,size,i+cfg.side*101,c);clumps++;}
  lo=Math.min(lo,Math.abs(z)-size*1.16);
 }
 return {bladeParts,leafParts,clumps,ferns,minimumPlantClearance:lo};
}
function colored(parts,name,roughness){
 if(!parts.length)return null;
 const list=parts.map(([g,c],i)=>{
  const n=g.index?g.toNonIndexed():g;if(n!==g)g.dispose();
  const p=n.attributes.position,a=new Float32Array(p.count*3),col=new T.Color();
  for(let j=0;j<p.count;j++){col.copy(c).multiplyScalar(.82+.27*R(i*91+j/3));a.set([col.r,col.g,col.b],3*j);}
  n.setAttribute('color',new T.BufferAttribute(a,3));return n;
 });
 const g=mergeGeometries(list);list.forEach(n=>n.dispose());
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness}));
 m.castShadow=false;m.receiveShadow=true;m.name=name;return m;
}
function treeline(d,sample,root){
 const choices=[
  [9.60,-12.6,4.75,-.32],[15.70,12.59,3.85,.31],
  [26.4,-15.8,6.34,-.38],[28.4,14.6,5.62,.19],
  [47.0,-17.1,7.18,-.24],[51.8,16.6,6.86,.32],
  [65.8,17.5,7.26,-.17],[64.9,-20.1,6.65,-.30],
 ];
 const proof=[],needles=[];
 const wood=C('#5e513c');
 for(const [i,[x,z,h,swerve]] of choices.entries()){
  const y=sample(x,z);
  if(y===null)throw Error('No exact bank support for tree');
  const lo=y-.046,base=[x,lo,z],tip=[x+swerve,y+h,z+swerve*.60];
  const trunk=new T.CylinderGeometry(.038,h*.036,h,9,9);
  const pos=trunk.attributes.position;
  for(let p=0;p<pos.count;p++){
   const t=(pos.getY(p)+h/2)/h;
   pos.setXYZ(p,x+pos.getX(p)+swerve*t*t,lo+pos.getY(p)+h/2,z+pos.getZ(p)+swerve*.60*t*t);
  }
  trunk.computeVertexNormals();d.add('oak',trunk,wood.clone().multiplyScalar(.77+.27*R(i*83)),null,.028);
  let loClear=Infinity,layers=0;
  const pine=C(i%2?'#586845':'#4c6243');
  for(let rung=0;rung<14;rung++){
   const t=.21+rung*.055,radius=h*.39*(1.0-t)*(1-.17*R(i*15+rung*53));
   const cy=y+h*t;
   for(let j=0,n=5+(rung%3);j<n;j++){
    const a=(j+R(i*9+rung*7+j)*.36)/n*6.283185+rung*.41,ux=Math.cos(a),uz=Math.sin(a),
      span=radius*(.72+.47*R(i*21+rung*19+j)),fan=span*(.22+.20*R(i*21+rung*18+j));
    const origin=[x+swerve*t*t,cy,z+swerve*.60*t*t];
    const outer=[origin[0]+ux*span,cy-.14*span,origin[2]+uz*span];
    if(Math.abs(outer[2])-fan<7.22)continue;
    d.bar('oak',origin,outer,.024+.032*span,.028,wood,null);
    for(let twig=0;twig<5;twig++){
     const u=.24+.18*twig;
     const ra=span*u,dr=span*(.20+.08*R(rung*259+twig*j+i));
     for(const side of [-1,0,1]){
      const lateral=fan*Math.sin(u*2.47)*(side||.06);
      const py=cy-span*.20*u,ox=origin[0]+ux*ra+uz*lateral,oz=origin[2]+uz*ra-ux*lateral;
      const leaf=side===0?fan*.51:fan*.47,hw=.17*leaf;
      const p=[ox-uz*hw,py,oz+ux*hw,ox+uz*hw,py,oz-ux*hw,
        ox+ux*dr*.56-uz*leaf,py+dr*.55,oz+uz*dr*.56+ux*leaf,
        ox+ux*dr*.56+uz*leaf,py+dr*.40,oz+uz*dr*.56-ux*leaf,
        ox+ux*dr,py+dr*.75,oz+uz*dr];
      loClear=Math.min(loClear,...p.filter((_,j)=>j%3===2).map(Math.abs));
      needles.push([surf(p,[0,1,2,1,3,2,2,3,4]),pine.clone().lerp(C('#8b8b5f'),.05+.15*R(i*37+rung*8+twig+side)).multiplyScalar(.77+.33*R(j*46+twig*19+rung))]);layers++;
     }
    }
   }
  }
  if(loClear<6.6)throw Error('Canopy crosses the road');
  proof.push({base,tip,height:h,leafPatches:layers,minimumLeafClearance:loClear});
 }
 const mesh=colored(needles,'Layered lower valley pines',.91);if(mesh){mesh.castShadow=true;root.add(mesh);}
 return proof;
}
export function rebuildEastTransition({scene,sample,sourceFloor,eastFloor}){
 const thickness=.042;
 const boundary=[
   {x:3.01,y:eastFloor(3.01,0)},{x:2.96,y:sourceFloor(2.96,0)}
 ];
 if(boundary.some(p=>p.y===null)||Math.abs(boundary[0].y-boundary[1].y)>.075)throw Error('East transition cannot start on disconnected floor');
 const d=drafter(),root=new T.Group();root.name='East Gate double verge art study';
 const shoulders=[];
 for(const cfg of banks){
  const stone=bankStrip(d,cfg,sample),plants=seedFoliage(cfg,sample);
  const {bladeParts,leafParts,...plantProof}=plants;
  for(const m of [colored(bladeParts,cfg.shape+' · ribbon grasses',.88),colored(leafParts,cfg.shape+' · cut fern leaves',.85)])if(m)root.add(m);
  shoulders.push({side:cfg.side,character:cfg.shape,...stone,...plantProof});
 }
 const continuity=[];
 for(let x=-2.8;x<42;x+=.23){
  const floor=x<3?sourceFloor:eastFloor;
  for(const z of [-5.2,-3.09,0,3.09,5.2]){
   const y=floor(x,z);if(y===null||y<-.07||y>.24)throw Error('East passage source support lost '+[x,z,y]);
   continuity.push(y);
  }
 }
 const trees=treeline(d,sample,root);
 const triangles=d.attach(root);scene.add(root);
 return {shoulders,trees,triangles,continuousSourceSamples:continuity.length,groundRange:[Math.min(...continuity),Math.max(...continuity)],vergeMaxRaisedSkin:thickness,wideLanePreserved:[-6.25,6.25],nativeNavTested:false,allCentralChangesMaterialOnly:true};
}
