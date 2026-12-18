// Alder finish study, only material inputs; geometry and donor maps are untouched.
export const ALDER_SKIN_REGION=`
    float warmCheek=flZone(h.xy,vec2(sign(h.x)*.044,-.015),vec2(.026,.025))*frontal;
    float coolJaw=flZone(h.xy,vec2(sign(h.x)*.035,-.061),vec2(.033,.024))*frontal;
    float vellumSocket=flZone(h.xy,vec2(sign(h.x)*.034,.019),vec2(.021,.011))*frontal;
    float vellumTemple=flZone(h.xy,vec2(sign(h.x)*.057,.033),vec2(.020,.023))*frontal;
    float vellumMottle=(flNoise(h*131.)-.5)*warmCheek;
    diffuseColor.rgb*=vec3(1.)+warmCheek*vec3(.025,-.038,-.018)+coolJaw*vec3(-.034,.010,.026)
      +vellumSocket*vec3(-.064,-.065,-.041)+vellumTemple*vec3(.009,.004,.023)+vellumMottle*vec3(.023,-.043,-.035);
`;
export const ALDER_ROUGHNESS=`
   // Mild regional change in scatter: cheeks stay matte; vermilion, alar
   // folds and inner lids retain tighter local response, not global glaze.
   float wetRim=flZone(h.xy,vec2(sign(h.x)*.031,.012),vec2(.023,.005))*frontal;
   float softOil=flZone(h.xy,vec2(0.,.022),vec2(.016,.039))*frontal;
   roughnessFactor=clamp(.634+.056*cheek-.049*forehead-.056*softOil-.077*lip*frontal-.049*wetRim
     +.026*(pattern-.5)+.021*(grain-.5),.49,.73);
`;
export const ALDER_EYE_FINISH=`
   // Attenuate direct light progressively under the mobile upper fold.
   // No image-space pins: catchlights come from the lit corneal surface.
   float faceUpper=smoothstep(-.05,.64,ocularRest.y+.11*abs(ocularRest.x));
   float outerMoist=smoothstep(.35,.92,abs(ocularRest.x))*.21;
   vec3 apWhite=mix(vec3(.503,.478,.448),vec3(.36,.273,.252),outerMoist+.04*vein);
   apWhite*=1.-.43*faceUpper-.085*lowerRim;
   vec3 irisBody=mix(irisTone*.46+vec3(.017,.011,.006),irisTone*1.02+vec3(.034,.019,.009),clamp(.33+.48*fiber,0.,1.));
   irisBody=mix(irisBody,irisTone*.31,smoothstep(.283,.433,radius)*.78);
   irisBody=mix(vec3(.012,.009,.010),irisBody,smoothstep(.159-w,.208+w,radius));
   diffuseColor.rgb=mix(apWhite,irisBody*(1.-.34*faceUpper),(1.-smoothstep(.368-w,.421+w,radius))*step(0.,ocularRest.z));
`;
