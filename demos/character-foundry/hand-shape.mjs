const smooth=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};

// Preserve the palm and cuff anchors. Beyond the knuckles, long and
// short digits curl at different rates rather than moving as one plate.
export function curlDigit(point,height,handSide,armFlex){
 const t=point.y+.054*height;
 if(t>=0)return point;
 const distal=smooth(-t,0,.076*height);
 const second=smooth(-t,.027*height,.076*height);
 const lane=smooth(point.z,-.024,.034);
 const outside=smooth(Math.abs(point.x),.031,.053);
 const flex=Math.min(.45,Math.abs(armFlex));
 const curl=(.095+.082*lane+.23*flex)*distal+(.057+.046*lane)*second;
 const angle=curl*(1-.52*outside),turn=handSide*Math.sin(angle),cos=Math.cos(angle);
 const x=point.x,y=t;
 point.x=x*cos+y*turn;
 point.y=-.054*height+y*cos-x*turn;
 point.z+=(lane-.47)*.0036*distal*(1-outside);
 return point;
}

// Four non-thumb plates painted and raised on the real dorsal topology.
// Reference-fit landmarks are in metres in the hand bone rest frame.
const nailRows=[[-.114,.024,-.050,.0074,.0046],[-.123,-.005,-.041,.0080,.0049],[-.116,-.029,-.029,.0076,.0047],[-.091,-.044,-.022,.0054,.0037]];
export function nailPlate(x,y,z,side,yScale,width){
 const sx=x*side/width,sy=y/yScale,sz=z/width;
 let mask=0;
 for(const [cy,cz,cx,ry,rz] of nailRows){
  const longitudinal=(sy-cy)/ry,transverse=(sz-cz)/rz;
  const ellipse=Math.hypot(longitudinal,transverse);
  const dorsal=smooth(sx,cx,cx+.006);
  mask=Math.max(mask,(1-smooth(ellipse,.67,1.12))*dorsal);
 }
 return mask;
}
