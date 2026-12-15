// The chart worker and the main renderer share only coordinates. This
// module has no WebGL dependencies or reliance on the page import map.
import {glassCoilSeat} from './glasscoil-caldera.mjs';
export const SILL_U=25338,SILL_V=4528;
export const SILL_SITE=glassCoilSeat(SILL_U,SILL_V);
export const sillMapPin={id:'arc-first-sill',name:'First Arc Survey Sill',...glassCoilSeat(SILL_U-44,SILL_V)};
