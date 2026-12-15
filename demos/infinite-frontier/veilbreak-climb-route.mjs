import * as T from 'three';
import {groundAtWalk,noise,hash} from './world.mjs';
import {VEIL_CLIMB_START,VEIL_CLIMB_END,veilClimbLength,veilClimbSeat} from './veilbreak-climb-field.mjs';
export const veilClimbNear=(x,z)=>Math.min(Math.hypot(x-VEIL_CLIMB_START.x,z-VEIL_CLIMB_START.z),Math.hypot(x-VEIL_CLIMB_END.x,z-VEIL_CLIMB_END.z))<960;
const colours=['#906246','#bc9067','#ab7955','#d2a87f','#664a3d'].map(n=>new T.Color(n));
const shade=(i,j)=>hash(i,j,762301);
export function buildVeilClimb(){
 const O=VEIL_CLIMB_START,g=new T.Group();g.position.set(O.x,0,O.z);g.name='Veilbreak · Ladder Trail';
 const P=[],C=[],F=[];
 function add(x,y,z,c){P.push(x-O.x,y,z-O.z);C.push(...c.toArray());return P.length/3-1;}
 const along=Math.ceil(veilClimbLength/4.6),N=6,road=new T.Color('#c69d78');
 for(let j=0;j<=along;j++)for(let i=0;i<=N;i++){
  const s=j/along*veilClimbLength,d=i/N*2-1,w=3.8+.31*Math.cos(s*.059)+.42*Math.sin(s*.134),q=veilClimbSeat(s,w*d);
  const y=groundAtWalk(q.x,q.z)+.033+.045*(1-d*d);
  const c=road.clone().lerp(colours[0],Math.abs(d)**3*.70).multiplyScalar(.81+.28*noise(q.x*.22,q.z*.17,98763));
  const k=add(q.x,y,q.z,c);
  if(i&&j)F.push(k-N-2,k-1,k,k-N-2,k,k-N-1);
 }
 let cairns=0;
 function marker(s,v,id){
  const q=veilClimbSeat(s,v),Y=groundAtWalk(q.x,q.z),layers=3+(id%3),theta=.84*shade(id,1);
  for(let i=0;i<layers;i++){
   const rise=.31+.33*shade(id,i+17),K=10,r=(1.03-i*.125)*(.71+.48*shade(id,7+i)),A=P.length/3;
   for(let row=0;row<3;row++)for(let k=0;k<K;k++){
    const a=k/K*Math.PI*2+theta+.085*i,rr=r*(.87+.20*shade(id+i,k))*(row===2?.82:1);
    const x=q.x+rr*Math.cos(a)+.12*i,z=q.z+rr*.75*Math.sin(a)+.10*i;
    const y=row===0&&i===0?groundAtWalk(x,z)-.18:Y+(i+row*.57)*rise+.084*Math.sin(a*2+id);
    const j=add(x,y,z,colours[(i+row+id)%colours.length].clone().multiplyScalar(.84+.27*shade(id+k,row+i)));
    if(row){const b=A+row*K+(k+1)%K;F.push(j-K,b-K,j,j,b-K,b);}
   }
   const mid=add(q.x+.12*i,Y+(i+1.15)*rise,q.z+.10*i,colours[2]);
   for(let k=0;k<K;k++)F.push(A+2*K+k,A+2*K+(k+1)%K,mid);
  }
  cairns++;
 }
 for(let s=25;s<veilClimbLength-6;s+=48+19*shade(Math.round(s),76))marker(s,(Math.round(s)%2?1:-1)*5.65,Math.round(s));
 marker(veilClimbLength-8,6.5,770);marker(veilClimbLength-8,-6.4,771);
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);geom.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide});
 const mesh=new T.Mesh(geom,mat);mesh.receiveShadow=true;g.add(mesh);
 return {root:g,receipt:{veilClimbRoadMetres:veilClimbLength,veilClimbCairns:cairns},dispose(){geom.dispose();mat.dispose();}};
}
