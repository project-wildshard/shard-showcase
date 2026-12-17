// Animate a closed-mouth expression on the actual sculpt. This pass and
// eyelids own disjoint vertex zones, so they never overwrite one another.
const ease=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const bell=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
const browWeight=(x,y,z)=>y>.031?bell(Math.abs(x),.041,.027)*bell(y,.045,.014)*ease(z,.042,.077)*ease(y,.031,.039):0;
export function expressionAt(phase,walking=false){
 const look=.5+.5*Math.sin(phase*.49+.85);
 const settle=.5+.5*Math.sin(phase*.18-.10);
 const brow=ease(look,.41,.98)*(.36+.64*settle)*(walking?.42:1);
 const corner=ease(.5+.5*Math.sin(phase*.29-1.77),.57,.99)*(walking?.21:1);
 return {brow,corner};
}
export function bindExpression(geometry,brows=[],calmSmile=0){
 const position=geometry.getAttribute('position'),raw=position.array,targets=[];
 for(let i=0;i<raw.length;i+=3){
  const x=raw[i],y=raw[i+1],z=raw[i+2],ax=Math.abs(x),side=Math.sign(x);
  const front=ease(z,.042,.077);
  if(y<-.069)continue;
  const brow=browWeight(x,y,z);
  const crease=bell(ax,.027,.011)*bell(y,-.049+.071*(ax-.027),.010)*front;
  const cheek=bell(ax,.046,.015)*bell(y,-.033,.009)*front;
  if(brow+crease+cheek>.006)targets.push({i,x,y,z,side,brow,crease,cheek});
 }
 let priorB=-1,priorC=-1;
 return (phase,walk)=>{
  const express=expressionAt(phase,walk),brow=express.brow,corner=Math.max(calmSmile,express.corner);
  if(Math.abs(brow-priorB)<.012&&Math.abs(corner-priorC)<.012)return false;
  priorB=brow;priorC=corner;
  for(const t of targets){
   const {i,x,y,z,side}=t;
   const left=side<0?.83:1,weighted=corner*left;
   raw[i]=x+side*.00145*t.crease*weighted;
   raw[i+1]=y+.0028*t.brow*brow*left+(.00242*t.crease+.0017*t.cheek)*weighted;
   raw[i+2]=z+.0012*t.brow*brow+.0016*t.cheek*weighted;
  }
  // Keep each brow strand attached to the same local forehead motion.
  for(const g of brows){
   const attr=g.getAttribute('position');
   g.userData.browRest??=Float32Array.from(attr.array);
   const rest=g.userData.browRest;
   for(let i=0;i<rest.length;i+=3){
    const x=rest[i],dy=browWeight(x,rest[i+1],rest[i+2])*brow;
    attr.array[i+1]=rest[i+1]+.0028*dy*(x<0?.83:1);
    attr.array[i+2]=rest[i+2]+.0012*dy;
   }
   attr.needsUpdate=true;
  }
  position.needsUpdate=true;geometry.computeVertexNormals();return true;
 };
}
