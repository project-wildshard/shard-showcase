// Alder: original Vesper-family alternate. Start from the clean donor cage;
// retain the fitted eye socket and neck seam, not the Aster lower face.
// The blockout uses coherent nose, upper jaw and mandibular volumes.
const bell=(x,m,r)=>Math.exp(-(((x-m)/r)**2));
const smooth=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function alderCage(stock,x,y,z){
 const a=Math.abs(x),sgn=Math.sign(x);
 const front=smooth(z,.032,.076);
 const neck=smooth(y,-.098,-.075);
 const lidV=bell(y,.011,.013),lidU=bell(a,.0308,.017);
 const rimHold=smooth(lidV*lidU,.08,.42)*smooth(z,.043,.062);
 const shape=(1-rimHold)*neck;
 const side=smooth(z,-.017,.045);
 const lipGuard=bell(y,-.049,.0125)*bell(a,0,.026)*front;
 const lower=shape*(1-.93*lipGuard)*(1-smooth(y,-.040,-.018))*side;
 const bridge=bell(x,-.0003,.013)*bell(y,-.004,.034)*smooth(z,.060,.088);
 const tip=bell(x,.0005,.017)*bell(y,-.022,.010)*smooth(z,.069,.099);
 const ala=bell(a,.013,.0095)*bell(y,-.021,.0095)*front;
 const jaw=bell(a,.043,.027)*bell(y,-.059,.023)*side;
 const chin=bell(a,0,.027)*bell(y,-.073,.014)*front;
 const mid=bell(a,.042,.024)*bell(y,-.021,.034)*side;
 const underOrbit=bell(a,.040,.020)*bell(y,-.004,.017)*front;
 const mouthCenter=bell(a,0,.024)*bell(y,-.049,.013)*front;
 const mouthCorner=bell(a,.023,.009)*bell(y,-.046,.009)*front;
 const philtrum=bell(a,0,.0061)*bell(y,-.037,.0055)*smooth(z,.065,.081);
 const orbitalRoll=bell(a,.036,.022)*bell(y,.022,.012)*smooth(z,.047,.066)*(1-rimHold);
 const yzL=stock[1]*(1-.62*lower)+y*(.62*lower),xzL=stock[0]*(1-.81*lower)+x*(.81*lower);
 const depth=stock[2]*(1-.65*lower)+z*(.65*lower);
 return [
  xzL+shape*sgn*(.0026*jaw+.0012*mid-.0018*ala-.0017*mouthCorner),
  yzL+shape*(.0021*chin+.0016*jaw+.0029*tip+.00067*mouthCorner-.00085*mouthCenter)-.00115*orbitalRoll,
  depth+shape*(.00145*mid+.00145*underOrbit+.0014*jaw+.00065*chin-.0022*bridge-.00245*tip-.00045*ala-.0012*mouthCenter-.0014*philtrum)+.00135*orbitalRoll,
 ];
}
