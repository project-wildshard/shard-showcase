import * as T from 'three';
import {groundAtWalk,noise,hash} from './world.mjs';
const mix=T.MathUtils.lerp;
export const outpostEntry={x:-211,z:-300,yaw:2.72,pitch:.015};
export const fire={x:-202.1,z:-318.24,y:groundAtWalk(-202.1,-318.24)};
const houses=[
 {name:'Bridgewatch Hall',x:-207.2,z:-332.4,w:10.1,l:6.9,h:3.72,roof:3.53,trim:'#755941',body:'#b0a285',cover:'#60554b',kind:0},
 {name:'The rope shed',x:-190.25,z:-321.9,w:6.0,l:5.25,h:2.78,roof:1.92,trim:'#6b4d39',body:'#a48565',cover:'#4d6862',kind:1},
 {name:'Waykeeper’s loft',x:-221.3,z:-315.21,w:5.86,l:7.13,h:3.45,roof:2.42,trim:'#65513f',body:'#b7a789',cover:'#876449',kind:2},
];
const P=[],C=[],ix=[];
const c=x=>new T.Color(x);
function color(a,i,t=.22){return c(a).multiplyScalar(1-t/2+t*hash(i,i+7,69344));}
function poly(a,b,c,d,k){
 const j=P.length/3;P.push(...a,...b,...c,...d);
 for(let i=0;i<4;i++)C.push(...k.toArray());
 ix.push(j,j+1,j+2,j,j+2,j+3);
}
function block(x,y,z,a,b,d,k){
 const u=x+a,v=y+b,w=z+d;
 poly([x,y,z],[u,y,z],[u,v,z],[x,v,z],k);
 poly([u,y,z],[u,y,w],[u,v,w],[u,v,z],k.clone().multiplyScalar(.81));
 poly([u,y,w],[x,y,w],[x,v,w],[u,v,w],k);
 poly([x,y,w],[x,y,z],[x,v,z],[x,v,w],k.clone().multiplyScalar(.88));
 poly([x,v,z],[u,v,z],[u,v,w],[x,v,w],k.clone().multiplyScalar(1.05));
}
function roofY(a,t,h,r){return h+r*(1.-Math.abs(a)**1.19)*(.89+.11*Math.cos(t*.96))+.15*Math.abs(a)**2*Math.abs(t)**4;}
function finish(name,m){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(ix);
 P.length=C.length=ix.length=0;
 g.computeVertexNormals();g.computeBoundingSphere();
 const mesh=new T.Mesh(g,m);mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;return mesh;
}
export function createBridgewatchOutpost(){
 const root=new T.Group();root.name='Bridgewatch Hollow · new Frontier settlement';const result=[];
 const stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 let shingles=0,seatSamples=0,stoneCourses=0;
 for(const [id,b] of houses.entries()){
  const seats=[];
  for(const x of [-.5,0,.5])for(const z of [-.5,0,.5])seats.push(groundAtWalk(b.x+x*b.w,b.z+z*b.l));
  seatSamples+=seats.length;
  const y=Math.max(...seats)+.25,low=Math.min(...seats)-.12;
  if(y-low>3.82)throw Error('Outpost seat exceeds the original terrain tolerance: '+b.name);
  const a=b.x-b.w*.5,z0=b.z-b.l*.5,l=b.l,w=b.w,top=y+b.h;
  // Foundations follow the original floor into the hillside; four sides
  // are built in separate courses, not a floating square under the house.
  for(let i=0;i<Math.ceil((y+.52-low)/.245);i++){
   const h=Math.min(.239,y+.52-(low+.245*i));
   if(h<=.025)continue;
   for(const side of [-1,1]){
    for(let j=0;j<11;j++){const x=a+j*w/11;
     block(x+.011,low+.245*i,b.z+side*l*.50-.16,w/11-.022,h,.32,color('#897963',i*11+j+id*97));
    }
    for(let j=0;j<7;j++){
     block(b.x+side*w*.50-.14,low+.245*i,z0+j*l/7+.013,.28,h,l/7-.026,color('#8e7f67',i*13+j+id*121));
    }
   }
   stoneCourses++;
  }
  block(a,y+.48,z0,w,b.h-.48,l,color(b.body,id,.16));
  // Strong projecting frame shadows, recessed dark face planes, timber
  // deep enough to curve with the hand-laid roof silhouette.
  for(const side of [-1,1]){
   const zz=b.z+side*l*.502;
   for(let i=0;i<=7;i++){
    const x=a+i*w/7;
    block(x-.066,y+.39,zz-.071,.132,b.h-.31,.142,color(b.trim,i+id*71));
   }
   for(const h0 of [1.04,b.h-.23])block(a-.09,y+h0,zz-.102,w+.18,.16,.194,color(b.trim,id+h0));
   for(let k=0;k<3;k++){
    const xx=b.x+(k-1)*w*.27,hh=1.83+.28*(k===1),dir=side,span=b.w*.12;
    block(xx-span,y+hh- .37,zz+dir*.047-.024,span*2,.84,.053,color('#3d4137',k+id*72));
    block(xx-span-.065,y+hh+.48,zz-.12,span*2+.13,.10,.232,color('#8b7256',id+k*12));
    for(let j=0;j<5;j++)block(xx+span*(j/2-1)-.022,y+hh-.30,zz+dir*.092-.023,.044,.74,.052,color('#7b6952',k+j));
    block(xx-span-.085,y+hh-.42,zz-.151,span*2+.17,.10,.288,color('#a38b69',k+id*9));
   }
  }
  for(const side of [-1,1]){
   const edge=b.x+side*w*.504,dir=side;
   for(let j=0;j<6;j++){
    const zz=z0+(j+.5)*l/6;
    const h=roofY((zz-b.z)/(l*.62),side*.89,top,b.roof)-y;
    block(edge-.062,y+.31,zz-.067,.135,h-.31,.13,color(b.trim,j+id*57));
   }
   for(let j=0;j<24;j++){
    const f=mix(-1,1,j/24),g=mix(-1,1,(j+1)/24),
     zf=b.z+f*l*.535,zg=b.z+g*l*.535;
    poly([edge,top-.013,zf],[edge,roofY(f*.863,side*.89,top,b.roof),zf],[edge,roofY(g*.863,side*.89,top,b.roof),zg],[edge,top-.013,zg],color(b.body,j+id*63));
   }
   // Road-side entry with an arched lintel and a shaded inner door face.
   const zz=b.z+l*.21,x=edge+dir*.142,base=y+.38;
   block(x-.048,base,zz-.65,.084,1.94,1.30,color('#403c34',id+67));
   for(let j=0;j<7;j++)block(x-.093,base+.02,zz-.621+j*.176,.084,1.89,.137,color('#78654f',j+id*24));
   for(const u of [-1,1])block(x-.145,base-.01,zz+u*.68-.07,.29,2.06,.146,color('#ab9679',id*41+u));
   for(let a=0;a<12;a++){
    const k=a/12*Math.PI,n=(a+1)/12*Math.PI;
    const f=(v,r)=>[x+dir*.091,base+1.94+Math.sin(v)*r,zz+Math.cos(v)*r];
    poly(f(k,.61),f(n,.61),f(n,.76),f(k,.76),color('#aa9474',a+id*11));
   }
  }
  const cap=(u,t)=>[b.x+t*w*.556,roofY(u,t,top,b.roof),b.z+u*l*.62];
  for(const side of [-1,1])for(let i=0;i<32;i++)for(let j=0;j<14;j++){
   const t=mix(-1,1,i/32),u=mix(-1,1,(i+1.025)/32),
    r=side*j/14,f=side*(j+1.026)/14;
   const pts=[cap(r,t),cap(r,u),cap(f,u),cap(f,t)];
   pts[2][1]+=.021;pts[3][1]+=.022;
   poly(...pts,color(b.cover,i*35+j+id*591,.39));shingles++;
  }
  for(let j=0;j<28;j++){
   const at=cap(0,mix(-1,1,(j+.5)/28));block(at[0]-w*.021,at[1]-.023,at[2]-.15,w*.042,.15,.3,color(b.cover,id*53+j));
  }
  result.push({name:b.name,groundMin:low,groundMax:y,roofHeight:top+b.roof,seats:seats.length});
 }
 root.add(finish('Bridgewatch stone timber and folded tile roofs',stone));
 // Banked gravel, block-set flagstone, benches and the camp hearth.
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide});
 const steps=[];
 for(let j=0;j<37;j++){
  const q=j/36,x=mix(-218,-172,q),z=mix(-307,-339,q)+5*Math.sin(q*Math.PI*1.1);
  steps.push([x,z]);
  for(let i=-2;i<=2;i++){
   const v=z+i*.69,r=.72+.34*hash(i,j,124672),y=groundAtWalk(x,v)+.036;
   block(x-r*.44,y-.14,v-.28,r,.143,.55,color('#93816a',j*22+i));
  }
 }
 for(let j=0;j<18;j++){
  const q=j*Math.PI/9,x=fire.x+Math.cos(q)*1.23,z=fire.z+Math.sin(q)*1.23;
  const y=groundAtWalk(x,z);
  block(x-.21,y-.09,z-.20,.44,.32,.40,color('#8c806b',j));
 }
 for(const [x,z,w] of [[-197.6,-317.2,2.3],[-206.4,-318.3,2.6]]){
  const y=groundAtWalk(x,z);
  block(x-w*.5,y+.49,z-.19,w,.12,.38,color('#796148',w*193));
  for(const a of [-.39,.39])block(x+w*a-.106,y-.04,z-.14,.21,.54,.29,color('#65553f',w*119+a));
 }
 root.add(finish('Seated paving and hearth',material));
 return {root,receipt:{structures:result,roofShingles:shingles,stoneCourses,seatSamples,originalHeightfieldUnchanged:true,footwaySamples:steps.length}};
}
export function outpostCanAdvance(s,x,z){
 for(const b of houses)if(Math.abs(x-b.x)<b.w*.5+.18&&Math.abs(z-b.z)<b.l*.5+.18)return false;
 if(Math.hypot(x-fire.x,z-fire.z)<.94)return false;
 return true;
}
