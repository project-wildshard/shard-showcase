const g=(v,c,w)=>Math.exp(-(((v-c)/w)**2));
const ease=(v,a,b)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t);};

// A closed, unposed mouth: shift both lip edges and the connected
// cheek, not just the upper lip. Keep jaw/neck and lid rig anchors.
export function restMouth(x,y,z){
 const ax=Math.abs(x);
 if(y>-.022||y<-.073||z<.054)return [0,0];
 const field=ease(z,.054,.080)*ease(y,-.073,-.063)*(1-ease(y,-.034,-.022));
 const angle=g(ax,.027,.012)*g(y,-.048,.013);
 const lowerCheek=g(ax,.042,.016)*g(y,-.041,.015);
 const lipMid=g(ax,.010,.016)*g(y,-.054,.009);
 const lowerTrack=g(ax,.012,.019)*g(y,-.062,.007);
 return [
  field*(-.0043*angle-.0018*lowerCheek+.0008*lipMid),
  field*(-.0019*angle-.0019*lipMid+.0008*lowerTrack)
 ];
}

// Keep the nasal bridge bone but round off the wedge-like point in
// profile. The softer paired cartilages broaden as the tip retracts.
export function nasalCartilage(x,y,z){
 const a=Math.abs(x),s=Math.sign(x);
 if(a>.024||y<-.034||y>.018||z<.078)return [0,0,0];
 const guard=(1-ease(a,.015,.024))*ease(y,-.034,-.025)*(1-ease(y,.004,.018));
 const crown=g(x,-.0009,.011)*g(y,-.010,.013)*ease(z,.089,.109);
 const wing=g(a,.0135,.0061)*g(y,-.0215,.0082)*ease(z,.081,.097);
 const slope=g(a,.009,.0104)*g(y,-.011,.015)*ease(z,.085,.104);
 return [s*guard*(.0028*wing+.0015*slope),guard*(-.0017*crown+.0006*wing),guard*(-.0053*crown+.0010*wing)];
}
