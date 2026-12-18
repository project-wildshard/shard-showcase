// Pearl-river dancer. Direct surface map from the rig's rest correspondence:
// no stack of preset head deltas, and no deformation of the neck attachment.
const sat=x=>Math.max(0,Math.min(1,x)), r=(x,a,b)=>{const u=sat((x-a)/(b-a));return u*u*(3-2*u)}, g=(x,c,s)=>Math.exp(-(((x-c)/s)**2));
export function sculptNari(dst,i,x,y,z){
 const a=Math.abs(x),side=Math.sign(x), bone=r(z,-.022,.046),face=r(z,.026,.066),neck=r(y,-.096,-.072);
 const landmark=(cx,cy,wx,wy)=>g(a,cx,wx)*g(y,cy,wy);
 const temple=landmark(.067,.046,.030,.039),cheek=landmark(.058,-.014,.026,.032), jaw=landmark(.057,-.058,.039,.026),chin=landmark(0,-.080,.029,.016);
 const orbit=landmark(.031,.011,.024,.016),edge=r(a,.019,.051),lower=landmark(.037,-.007,.028,.016);
 const brow=landmark(.032,.035,.029,.012), bridge=landmark(0,.002,.012,.030), alae=landmark(.014,-.023,.008,.011);
 const lips=landmark(0,-.048,.025,.012),end=landmark(.024,-.047,.008,.009);
 const jawline=(.0037*cheek-.0069*jaw-.0022*temple)*bone;
 dst[i]=x+neck*(side*(jawline-.0018*alae*face)+orbit*face*(a-.031)*.16*side);
 dst[i+1]=y+neck*bone*(.0012*cheek-.0016*chin+.0012*brow+.0013*end+.0026*orbit*(edge-.35)-.006*lower*(1.-face));
 dst[i+1]+=face*orbit*(y-.011)*.23+face*lips*(-.048-y)*.40;
 // Tip, radix and philtrum are deliberately separate from the malar mass.
 dst[i+2]=z+neck*face*(.0036*cheek+.0030*lower-.0025*brow-.00305*bridge+
 .0012*landmark(0,-.017,.010,.010)-.0039*alae+ .00065*lips+.0041*chin-.0018*jaw);
 // Curve the external third of each lid upward; seat the mid-lid
 // against a slightly wider opening without changing the rigid eyeball.
 const mid=landmark(.031,.011,.012,.010)*face;
 dst[i+1]+=(y>.011?.00075:-.00055)*mid+.0011*landmark(.042,.013,.010,.014)*face;
 dst[i+2]-=.00145*landmark(.014,-.055,.021,.006)*face;
}

