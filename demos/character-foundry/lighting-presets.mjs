// Fixed, deliberately distinct looks for judging the same geometry.
// Reviewers can switch light without altering the character or outfit.
export const LIGHT_PRESETS=Object.freeze({
 studio:Object.freeze({
  key:[0xffede2,2.55,2.5,4,3],rim:[0xc3d9ed,1.25,-2.7,2.8,-3.7],
  hemi:[0xe8eff3,0x635750,.81],env:.68,exposure:1.07,bg:0x22282b,floor:0x191e20,pedestal:0x353e41
 }),
 overcast:Object.freeze({
  key:[0xdde8ff,1.62,-2.7,4.8,2.2],rim:[0xfff0d8,.61,1.6,3.1,-2.8],
  hemi:[0xdde7f6,0x625e55,1.04],env:.44,exposure:1.05,bg:0x314048,floor:0x253238,pedestal:0x44545b
 }),
 evening:Object.freeze({
  key:[0xffd6a4,2.65,-3.0,2.4,3.2],rim:[0xb7d4fc,1.52,2.5,2.0,-3.1],
  hemi:[0xc9d6f2,0x3e393a,.60],env:.52,exposure:1.03,bg:0x272731,floor:0x1c2026,pedestal:0x373943
 })
});
