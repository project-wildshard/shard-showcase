const smooth=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};

// Preserve the palm and cuff anchors. Beyond the knuckles, long and
// short digits curl at different rates rather than moving as one plate.
export function curlDigit(point,height,handSide,armFlex){
 const t=point.y+.054*height;
 if(t>=0)return point;
 const distal=smooth(-t,0,.076*height);
 const second=smooth(-t,.027*height,.076*height);
 const lane=smooth(handSide*point.z,-.024,.034);
 const outside=smooth(Math.abs(point.x),.031,.053);
 const flex=Math.min(.45,Math.abs(armFlex));
 const curl=(.095+.082*lane+.23*flex)*distal+(.057+.046*lane)*second;
 const angle=curl*(1-.52*outside),turn=handSide*Math.sin(angle),cos=Math.cos(angle);
 const x=point.x,y=t;
 point.x=x*cos+y*turn;
 point.y=-.054*height+y*cos-x*turn;
 point.z+=handSide*(lane-.47)*.0036*distal*(1-outside);
 return point;
}
