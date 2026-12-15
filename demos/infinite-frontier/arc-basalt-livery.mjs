export function coatArcBasalt(m){
 const old=m.onBeforeCompile.bind(m),prior=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  old(s);const key='#include <normal_fragment_maps>';
  s.fragmentShader=s.fragmentShader.replace(key,key+`
  {
   vec3 p=pFrontier;vec2 w=p.xz-vec2(258280.,-168440.);
   vec2 q=vec2(dot(w,vec2(.9427547,.3334871)),dot(w,vec2(-.3334871,.9427547)));
   if(q.x>6700.&&q.x<71100.){
    float arcT=q.x-9700.;
    float axis=-5680.+.26*arcT+3480.*sin(arcT/20100.)+930.*sin(arcT/5510.+.2);
    float d=q.y-axis;
    float region=smoothstep(6700.,15200.,q.x)*(1.-smoothstep(59400.,71100.,q.x))*(1.-smoothstep(7600.,20700.,abs(d)));
    if(region>.001){
     vec3 R=frontierDerivativePosition(),n=normalize(cross(dFdx(R),dFdy(R))+vec3(0.,1e-12,0.));
     float slope=1.-smoothstep(.39,.85,abs(n.y));
     vec2 slab=planeProj(p,n);float grain=fBm(q*.105+vec2(86.,37.));
     float shelve=fBm(vec2(slab.x*.069,slab.y*.201)+15.)*.77+lsN(q*.019)*.23;
     float ochre=lsN(q*.0065+vec2(31.,61.))*lsN(q*.029-85.);
     float layers=.5+.5*sin(p.y*.30+q.x*.024+q.y*.0097+5.9*fBm(q*.024-13.));
     float edge=length(fwidth(pFrontierFrame.xz));
     float grit=(lsN(q*1.18)-.42)*(1.-smoothstep(.07,1.13,edge));
     vec3 basalt=mix(vec3(.067,.081,.085),vec3(.231,.219,.176),shelve*.66+layers*.18);
     vec3 scree=mix(vec3(.106,.091,.067),vec3(.296,.218,.133),grain*.58+ochre*.42);
     vec3 burnt=mix(scree,basalt,slope*.87);
     burnt=mix(burnt,vec3(.375,.262,.163),smoothstep(.32,.70,ochre)*(.40-.30*slope));
     burnt=mix(burnt,vec3(.199,.224,.217),smoothstep(450.,699.,p.y)*shelve*.56);
     diffuseColor.rgb=mix(diffuseColor.rgb,burnt*(.87+.21*grain+.37*grit),region*.98);
     roughnessFactor=mix(roughnessFactor,.88-.36*slope*smoothstep(.72,.97,layers),region*.84);
     // Same local drainage field as the CPU land function. Moss stays
     // on the protected benches; exposed cliffs retain the parent rock.
     vec2 fold=q-vec2(54540.,17780.);
     vec2 field=mat2(.98200424,-.1888589,.1888589,.98200424)*fold;
     float river=290.*sin(field.x/1000.+.56)+440.*sin(field.x/2380.-.35);
     float distanceToWater=abs(field.y-river);
     if(abs(field.x)<4750.&&distanceToWater<4030.){
      float cover=(1.-smoothstep(3260.,4700.,abs(field.x)))*(1.-smoothstep(2800.,4020.,distanceToWater));
      float mossPatches=fBm(field*vec2(.013,.019)+17.)*.73+lsN(field*.081+19.)*.27;
      float pores=lsN(slab*.74+23.)*(1.-smoothstep(.06,1.05,edge));
      vec3 moss=mix(vec3(.063,.119,.060),vec3(.217,.267,.109),mossPatches*.83+pores*.12);
      vec3 stone=mix(vec3(.057,.080,.072),vec3(.224,.206,.169),shelve*.83);
      float mulch=smoothstep(.21,.78,fBm(field*.039+49.));
      vec3 floorTint=mix(moss,vec3(.142,.134,.075),mulch*.42);
      floorTint=mix(floorTint,vec3(.104,.086,.047),(1.-smoothstep(17.,67.,distanceToWater))*.61);
      float path=(1.-smoothstep(9.,19.,abs(field.y-river-145.)))*smoothstep(.13,.68,mossPatches);
      vec3 valley=mix(floorTint,stone,slope*.82);
      valley=mix(valley,vec3(.248,.198,.127),path*.67);
      diffuseColor.rgb=mix(diffuseColor.rgb,valley,cover*.98);
      roughnessFactor=mix(roughnessFactor,.91-.23*(1.-smoothstep(42.,235.,distanceToWater)),cover);
     }

     // The exposed collapse cuts through pale welded ash over red iron
     // seams. Use a world-locked vertical section and basin-scale colour
     // grading so the amphitheatre reads from both opposite rim and foot.
     vec2 volcanic=q-vec2(42410.,6790.);
     vec2 spin=mat2(.90896575,.4168708,-.4168708,.90896575)*volcanic;
     float crown=length(spin/vec2(2530.,1810.));
     if(crown<1.58){
      float mass=1.-smoothstep(1.21,1.58,crown);
      float strataP=p.y+volcanic.x*.017+volcanic.y*.008+35.*(fBm(spin*.0039)-.5);
      float lavabed=.5+.5*cos(strataP*.173);
      float chalkBand=smoothstep(.56,.86,lavabed);
      float hematite=smoothstep(.66,.93,.5+.5*cos(strataP*.089+1.4));
      float saltWash=smoothstep(.48,.77,fBm(spin*vec2(.0033,.00094)+46.));
      float erode=smoothstep(.30,.78,fBm(vec2(slab.x*.162,slab.y*.288)-37.));
      vec3 glass=mix(vec3(.058,.075,.081),vec3(.163,.188,.169),erode);
      vec3 ochrous=mix(vec3(.236,.086,.043),vec3(.406,.214,.098),grain);
      vec3 ash=mix(vec3(.277,.267,.203),vec3(.492,.460,.334),saltWash);
      vec3 cliff=mix(glass,ochrous,hematite*.91);
      cliff=mix(cliff,ash,chalkBand*(.72+.19*saltWash));
      float interior=(1.-smoothstep(.34,.86,crown))*smoothstep(505.,570.,p.y);
      vec3 deposits=mix(vec3(.189,.142,.092),vec3(.327,.323,.162),grain*.51+saltWash*.28);
      vec3 exposure=mix(deposits,cliff,clamp(.42+.62*slope-.33*interior,0.,1.));
      diffuseColor.rgb=mix(diffuseColor.rgb,exposure*(.92+grit*.40),mass*.96);
      roughnessFactor=mix(roughnessFactor,.91-.18*erode-.11*hematite,mass);
     }

    }
   }
  }
  `);
 };
 m.customProgramCacheKey=()=>prior()+':arc-cloudroot-moss-r3';
}
