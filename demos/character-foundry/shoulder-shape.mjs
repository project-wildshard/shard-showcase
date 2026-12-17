const smooth=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const bell=(v,c,w)=>Math.exp(-(((v-c)/w)**2));

// Anatomical masses carved into the existing outer torso surface.
// The bony clavicle and round deltoid have different longitudinal
// profiles, and the shallow axillary notch does not change arm pivots.
export function shoulderShape(x,h,z,build=1){
 const a=Math.abs(x),sign=Math.sign(x);
 const gate=smooth(a,.088,.132)*(1-smooth(a,.194,.238))*smooth(h,.202,.248)*(1-smooth(h,.354,.393));
 if(gate<=0)return [0,0,0];
 const face=smooth(z,.017,.071),back=1-smooth(z,-.064,-.012);
 const cap=bell(a,.174,.035)*bell(h,.305,.043);
 const pecGap=bell(a,.145,.016)*bell(h,.259,.031);
 const blade=bell(a,.120,.034)*bell(h,.285+.27*(a-.118),.036);
 const rearPocket=bell(a,.173,.023)*bell(h,.248,.029);
 const rearDeltoid=bell(a,.170,.030)*bell(h,.274,.046);
 return [sign*gate*build*(.0050*cap-.0026*pecGap),
  gate*build*(.0015*cap-.0036*pecGap-.0021*rearPocket),
  gate*build*(face*(.0053*cap-.0043*pecGap)-back*(.0041*blade+.0047*rearDeltoid-.0031*rearPocket))];
}

// The scan-like body morph can lift the back rows enough to reverse
// their order at the neck blend. Preserve width and depth; only taper
// the vertical offset on the dorsal side of the rib cage.
export function rearVerticalMorph(z,offset){
 const rear=1-smooth(z,-.063,-.024);
 return offset*(1-.86*rear);
}
