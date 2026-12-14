// One connected landform in the Frontier elevation field, not backdrop meshes.
// A flooded caldera opens onto the inland sea via the Sunken Teeth strait.
export const coastOrigin=[10080,8160];
const [OX,OZ]=coastOrigin;
const clamp=t=>Math.max(0,Math.min(1,t));
const sm=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u);};
const radians=a=>a*Math.PI/180;
const form=(x,z,rx,rz,sx,sz,yaw,top,shear=0)=>{
 const a=radians(yaw);
 return {x,z,rx,rz,sx,sz,cos:Math.cos(a),sin:Math.sin(a),top,shear};
};
export const coastForms=[
 form(-738,140,489,170,678,140,10,107,12),
 form(-384,172,215,186,403,129,-21,120,14),
 form(-301,401,299,188,410,151,-39,95,9),
 form(154,77,86,118,34,57,19,124,8),
 form(301,12,59,79,27,41,26,88,8),
 form(378,-128,61,96,25,38,20,115,12),
 form(513,-133,47,54,23,26,46,69,6),
 form(558,67,60,69,26,34,10,91,9),
 form(685,-37,70,117,35,40,25,127,11),
 form(994,-542,353,170,91,149,-39,159,23),
 form(1250,-776,381,222,146,175,-48,186,25),
 form(1120,523,419,195,155,160,-25,154,25),
 form(1520,600,465,161,159,136,11,198,27),
 form(-17,-873,444,174,234,99,38,83,9),
 form(-222,-1194,613,286,289,193,15,133,32),
];
export function blackglassRegion(x,z) {
 const u=x-OX,v=z-OZ;
 if(Math.abs(u)>4200||Math.abs(v)>3400)return 0;
 return 1-sm(.73,1,Math.hypot(u/4200,v/3400));
}
export function blackglassHeight(x,z,y,noise) {
 const q=blackglassRegion(x,z);
 if(!q)return y;
 const u=x-OX,v=z-OZ;
 const l=noise(u*.0031+972,v*.0031+711),m=noise(u*.014+43,v*.014+37),h=noise(u*.053-77,v*.053+41);
 const basin=-33+13*l+2*m,warp=(l-.5)*25+(m-.5)*9;
 let peak=basin;
 for(const [index,f] of coastForms.entries()){
  if(Math.abs(u-f.x)+Math.abs(v-f.z)>f.rx+f.rz+70)continue;
  const m0=u-f.x,n0=v-f.z;
  const a=m0*f.cos+n0*f.sin,b=-m0*f.sin+n0*f.cos;
  const d=Math.hypot((a+warp)/(f.rx+f.sx),(b-warp*.27)/(f.rz+f.sz));
  const needle=index>=3&&index<=8;
  const distort=(noise(u*.026+index*7,v*.018-37)-.5)*(needle?.48:.13);
  const X=(a+warp*.8)/f.rx,Z=(b-warp*.48)/f.rz;
  const side=Math.atan2(Z,X),bias=needle?.12*Math.sin(side*3+index)+.11*Math.cos(side*5-index*2)+distort:distort;
  const b0=Math.hypot(X,Z)*(1.+bias);
  const platform=sm(1.11,.68,d);
  const blunt=(index===3||index===6);
  const bluff=needle?Math.pow(sm(1.10,0,b0),blunt?.47:(index%2?.95:1.64)):sm(1.02,.87,b0);
  const tilt=clamp((a/f.rx+1)*.5);
  const strata=(1-Math.abs(2*m-1))*f.shear*.30;
  const scallop=Math.sin(a*.051+b*.023)*.43+Math.sin(a*.019-b*.062)*.57;
  const crownNoise=noise(u*.018+index*31,v*.011-index*21);
  const crowns=needle?(index%2?.34:.58)*Math.pow(crownNoise,1.37):.04*crownNoise;
  const contours=f.top*(.50+.32*l+.11*tilt+crowns)+strata+5.7*h+scallop*(needle?17:9);
  peak=Math.max(peak,basin+platform*52+bluff*contours);
 }
 return y+(peak-y)*q;
}
export const coastEntry={
 'blackglass-overlook':{x:9826,z:8213,yaw:1.69,pitch:-.188},
 'blackglass-rim':{x:10153,z:8522,yaw:2.38,pitch:.020},
 'blackglass-landing':{x:9889,z:8066,yaw:1.484,pitch:.043}
};
