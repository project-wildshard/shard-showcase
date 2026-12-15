// Only the drawn detail budget changes. Physics continues to use the
// unchanged near-height sampler when the sail rises or comes down.
export function aerialSurveyBudget(wasAerial,flying,altitude,horizonEnabled=true){
 if(!flying||!horizonEnabled||!Number.isFinite(altitude))return false;
 return altitude>=(wasAerial?128:171);
}
export function drawnTileBudget(tile,aerial=false,fast=false){
 const ring=tile.ring;
 return {detailed:!aerial&&ring<=(fast?0:1),formed:ring<=(aerial||fast?2:3),
  forestBand:aerial||fast&&ring>0?Math.max(2,ring):ring};
}
