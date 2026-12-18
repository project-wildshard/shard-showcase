const bell=(v,c,r)=>Math.exp(-(((v-c)/r)**2));
const gate=(x,a,b)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};

// The outline is broad at the temple and mandibular angle and tapers into
// a long squarish chin. Leave the cornea pivots and neck join untouched.
export function sculptSlate(x,y,z){
 const ax=Math.abs(x),s=Math.sign(x);
 const active=gate(y,-.100,-.080)*gate(z,.013,.061);
 const jaw=bell(ax,.056,.021)*bell(y,-.059,.021)*active;
 const chin=bell(ax,.017,.022)*bell(y,-.076,.012)*active;
 const hollow=bell(ax,.052,.018)*bell(y,-.031,.015)*active;
 const cheek=bell(ax,.059,.020)*bell(y,-.011,.016)*active;
 const ridge=bell(ax,.033,.021)*bell(y,.035,.009)*gate(z,.050,.073);
 const nose=bell(x,.003,.019)*bell(y,-.015,.022)*gate(z,.079,.104);
 const temple=bell(ax,.074,.019)*bell(y,.050,.023)*gate(z,.024,.056);
 return [s*(.0081*jaw+.0062*temple+.0035*cheek+.0031*chin)-.0018*nose,
  -.0077*chin-.0033*jaw+.0027*cheek-.0016*ridge+.0011*ridge*s,
  .0065*chin+.0018*jaw-.0071*hollow+.0039*ridge-.0044*nose];
}
