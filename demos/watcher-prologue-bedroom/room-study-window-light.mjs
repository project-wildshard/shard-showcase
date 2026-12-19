// Analytic diffuse transport from the room's real window and sunlit floor.
// Samples are fixed in world space so the lighting survives camera movement.
const profiles=[
 // Aperture sky color, floor relay, spread, directional character.
 {sky:[.38,.53,.88],floor:[1.30,.54,.23],spread:.80,steps:1},
 {sky:[.58,.69,.82],floor:[1.12,.69,.34],spread:1.05,steps:0},
 {sky:[.76,.87,1.48],floor:[1.10,.72,.56],spread:1.24,steps:0},
 {sky:[.31,.51,.92],floor:[1.52,.66,.28],spread:.66,steps:2}
];
export function windowIrradiance(n){
 const p=profiles[n], rgb=a=>'vec3('+a.join(',')+')';
 return `
 vec3 watcherSky = vec3(0.);
 vec3 watcherBounce = vec3(0.);
 vec3 watcherOrigin = geometryPosition;
 for(int i = 0; i < 6; i++){
   float f = float(i);
   float x = (mod(f, 3.) - 1.) * .66 * ${p.spread.toFixed(2)};
   float y = 1.26 + floor(f / 3.) * .68;
   vec3 windowSample = (viewMatrix * vec4(x, y, -2.44, 1.)).xyz;
   vec3 V = windowSample - watcherOrigin;
   float dist2 = dot(V,V);
   vec3 L = V * inversesqrt(max(.0001,dist2));
   vec3 apertureNormal = mat3(viewMatrix) * vec3(0.,0.,1.);
   float windowFacing = max(0.,dot(-L,apertureNormal));
   float surfaceFacing = max(0.,dot(geometryNormal,L));
   watcherSky += windowFacing * surfaceFacing / (1.2 + dist2);
   vec3 floorSample = (viewMatrix * vec4(x + ${[-.32,.43,-.21,-.46][n]}, .035, -1.36 + .85 * floor(f / 3.), 1.)).xyz;
   V = floorSample - watcherOrigin;
   dist2 = dot(V,V);
   L = V * inversesqrt(max(.0001,dist2));
   watcherBounce += max(0.,dot(geometryNormal,L)) *
     max(0.,dot(-L,mat3(viewMatrix)*vec3(0.,1.,0.))) / (1.24+dist2);
 }
 ${p.steps===2?'watcherSky = floor(watcherSky * 9. + .38) / 9.;':p.steps===1?'watcherSky = mix(watcherSky, floor(watcherSky * 11. + .4)/11., .5);':''}
 irradiance += watcherSky * ${rgb(p.sky)} + watcherBounce * ${rgb(p.floor)};
 `;
}
