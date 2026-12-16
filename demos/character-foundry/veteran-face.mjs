const smooth=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const bell=(v,c,w)=>Math.exp(-(((v-c)/w)**2));

// Age affects the tissue between landmarks, not the neck join or the
// positions that close the eye and mouth. The asymmetry survives motion.
export function sculptVeteran(dst,i,x,y,z){
 const ax=Math.abs(x),s=Math.sign(x);
 const plate=smooth(z,.024,.077)*smooth(y,-.101,-.075);
 const jawSlope=bell(ax,.065,.025)*bell(y,-.066,.022)*plate;
 const lowerCheek=bell(ax,.055,.023)*bell(y,-.038,.023)*plate;
 const malar=bell(ax,.054,.021)*bell(y,-.012,.017)*plate;
 const temple=bell(ax,.069,.017)*bell(y,.038,.029)*smooth(z,.016,.049);
 const ridge=bell(x,.0035,.012)*bell(y,-.004,.031)*smooth(z,.068,.095);
 const tip=bell(x,.003,.015)*bell(y,-.020,.011)*smooth(z,.087,.107);
 const brow=bell(ax,.032,.025)*bell(y,.037,.015)*plate;
 const underEye=bell(ax,.038,.026)*bell(y,-.002,.0042)*smooth(z,.057,.076);
 const cheekFall=bell(ax,.071,.019)*bell(y,-.058,.021)*plate;
 const chin=bell(x,0,.029)*bell(y,-.078,.018)*plate;
 dst[i]+=s*(.0030*malar-.0035*temple+.0051*jawSlope)+.0027*ridge;
 dst[i+1]+=.0028*malar-.0048*lowerCheek-.0028*cheekFall-.0017*tip+.0015*brow*(s>0?1.2:.74);
 dst[i+2]+=.0053*ridge+.0030*tip+.0047*brow+.0023*underEye+.0034*chin+.0034*jawSlope-.0050*lowerCheek;
}
