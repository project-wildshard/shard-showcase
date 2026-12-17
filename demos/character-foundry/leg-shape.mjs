const smooth=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const bell=(v,c,w)=>Math.exp(-(((v-c)/w)**2));

// Refine the visible surface between existing knee and ankle anchors.
// The calf heads are asymmetric and taper into the Achilles; the
// tibial crest is narrower and firmer over the anterior shin.
export function shapeLowerLeg(shin,side,height,mass=1){
 const y=shin.y/height,x=shin.x*side,z=shin.z,d=-y;
 const mid=smooth(d,.032,.098)*(1-smooth(d,.273,.354));
 if(mid<=0)return shin;
 const front=smooth(z,.003,.043),back=1-smooth(z,-.042,-.006);
 const outer=bell(x,.028,.026)*bell(d,.139,.083);
 const inner=bell(x,-.017,.026)*bell(d,.165,.082);
 const bone=bell(x,.004-.039*(d-.13),.0095)*bell(d,.190,.083);
 const anterior=bell(x,.021,.026)*bell(d,.160,.076);
 const kneeBasin=bell(x,-.012,.023)*bell(d,.068,.028);
 const taper=bell(d,.284,.056);
 const gain=mid*mass;
 shin.z+=gain*(front*(.0037*bone+.0024*anterior-.0020*kneeBasin)-back*(.0061*outer+.0084*inner-.0024*taper));
 const widest=bell(d,.139,.078)*smooth(Math.abs(x),.016,.049);
 shin.x+=Math.sign(shin.x)*.0031*gain*widest;
 return shin;
}
