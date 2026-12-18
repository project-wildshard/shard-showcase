// Module starts from the neutral head cage for the lower face instead of
// inheriting Sable's recessed jaws. Eye sockets keep their production rig.
const g=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
const s=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);};
export function rowanCage(stock,x,y,z){
 const a=Math.abs(x),sign=Math.sign(x);
 const half=s(z,-.029,.042),front=s(z,.048,.078);
 const seal=s(y,-.099,-.076);
 const mandible=g(y,-.060,.027)*g(a,.043,.034)*half*seal;
 const lower=g(y,-.067,.018)*g(a,.023,.027)*half*seal;
 const chin=g(y,-.076,.013)*g(a,0,.027)*front*seal;
 const mid=g(y,-.028,.029)*g(a,.047,.025)*s(z,.019,.066);
 const cut=g(y,-.024,.027)*g(a,.048,.027)*s(z,.035,.077);
 const mouth=g(y,-.049,.0056)*g(a,.020,.010)*front;
 const upperBridge=g(x,0,.0111)*g(y,-.001,.029)*s(z,.072,.101);
 const noseTip=g(x,0,.011)*g(y,-.019,.009)*s(z,.079,.101);
 const orbital=g(a,.031,.019)*g(y,.011,.011)*s(z,.049,.068);
 const orbitMask=1-s(orbital,.11,.63);
 const mouthGuard=g(y,-.048,.012)*g(a,0,.033)*front;
 const wash=(1-.95*mouthGuard)*seal*(1-s(y,-.043,-.021))*half*.91;
 const lx=stock[0]*(1-wash)+x*wash, lz=stock[2]*(1-wash)+z*wash;
 return [lx+sign*(.00405*mandible+.00204*lower-.00166*mid*orbitMask),
   stock[1]+.00125*chin+.00125*mandible-.00045*mouth+.0017*noseTip,
   lz+.00225*mandible+.0033*chin-.00112*cut*orbitMask-.0018*upperBridge-.0016*noseTip+.00039*mouth];
}
