// Only the drawn detail budget changes. Physics continues to use the
// unchanged near-height sampler when the sail rises or comes down.
export function aerialSurveyBudget(wasAerial,flying,altitude,horizonEnabled=true){
 if(!flying||!horizonEnabled||!Number.isFinite(altitude))return false;
 return altitude>=(wasAerial?128:171);
}
export function drawnTileBudget(tile,aerial=false){
 return {detailed:!aerial&&tile.ring<=1,formed:tile.ring<=(aerial?2:3),forestBand:aerial?Math.max(2,tile.ring):tile.ring};
}
