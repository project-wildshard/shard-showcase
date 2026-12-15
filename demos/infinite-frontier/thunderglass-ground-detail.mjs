// Physical metre scale and derivative filtering for stable running shots.
export const thunderGravelAmount=(pixelMetres,cliffFace,altitude)=>{
 const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
 return (1-smooth(.075,.25,pixelMetres))*(1-smooth(.36,.87,cliffFace))*(1-smooth(180,260,altitude));
};
export const thunderGravel=`
      float gravelAmount=(1.-smoothstep(.075,.25,w))*(1.-smoothstep(.36,.87,stoneFace))*(1.-smoothstep(180.,260.,yy));
      if(gravelAmount>.015){
       vec2 axis=vec2(dot(G,vec2(.864,-.503)),dot(G,vec2(.503,.864)));
       float chipsPatch=smoothstep(.29,.76,fBm(G*vec2(.77,1.15)+vec2(34.,22.)))*(.55+.45*pockets);
       vec2 uv=axis*vec2(6.1,8.75)+vec2(v*6.9+shear*1.65,pockets*4.4);
       uv+=vec2(fBm(axis*1.85+12.19),fBm(axis*1.76-13.91))*1.29;
       vec2 cell=floor(uv),sp=fract(uv);
       float first=9.,second=10.,flint=0.;
       vec2 pebble=vec2(0.);
       for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
        vec2 n=vec2(float(i),float(j));
        vec2 shift=vec2(lsN((cell+n)*1.718+vec2(19.31,42.17)),lsN((cell+n)*1.731+vec2(53.74,18.62)));
        vec2 o=n+.14+.72*shift-sp;float r=dot(o,o);
        if(r<first){second=first;first=r;pebble=o;flint=lsN((cell+n)*2.51+vec2(95.7,27.1));}
        else if(r<second)second=r;
       }
       float faced=max(0.,second-first);
       float chips=1.-smoothstep(.54,.96,first);
       float crack=1.-smoothstep(.027,.142+fwidth(faced)*.45,faced);
       float shoulder=smoothstep(.165,.274,faced)*(1.-smoothstep(.57,.87,first));
       float scatter=smoothstep(.40,.62,flint)*(.57+.43*pockets);
       float sheen=.54+.43*dot(normalize(pebble+vec2(1.e-8)),vec2(-.438,.899));
       vec3 shale=mix(vec3(.206,.25,.245),vec3(.461,.48,.412),.53*flint+.27*pockets+.11*grain);
       shale=mix(shale,vec3(.536,.516,.396),.30*shoulder*sheen);
       float packed=(.21+.53*path+.49*route)*(1.-.48*smoothstep(.36,.58,first));
       float outcrop=(.26+.52*scatter)*chips;
       rock=mix(rock,shale,gravelAmount*chipsPatch*(.41*outcrop+.32*packed));
       rock*=1.-gravelAmount*chipsPatch*crack*smoothstep(.38,.79,flint)*(.11+.16*outcrop);
       rock+=shale*gravelAmount*chipsPatch*.071*shoulder*sheen;
       roughnessFactor=mix(roughnessFactor,.94-.17*sheen*shoulder,gravelAmount*.48);
      }
`;
