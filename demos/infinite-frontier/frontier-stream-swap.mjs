// Prioritize the player's nearest mesh and keep one old cell for each new
// cell until its replacement is rendered. A normal seam never blanks a ring.
import {drawnTileBudget} from './frontier-air-travel-budget.mjs';
export function streamTileCompatible(tile,want,aerial,fast=false){
 if(!tile||!want)return false;
 const b=drawnTileBudget(want,aerial,fast);
 return tile.n===want.n&&tile.detailed===b.detailed&&tile.formed===b.formed&&(!(tile.forest||tile.morrowPines)||tile.forestBand===b.forestBand);
}
export function planStreamSwaps(tiles,wanted,aerial=true,fast=false){
 const needs=new Set(wanted.map(w=>w.key)),replace=[];
 // Pair new outer cells with the farthest old cells so the old edge
 // survives until its forward replacement is available.
 const center=wanted[0];
 const dist=k=>{const [x,z]=k.split(':').map(Number);return (x-center.x)**2+(z-center.z)**2;};
 const aged=[...tiles.keys()].filter(k=>!needs.has(k)).sort((a,b)=>dist(b)-dist(a));
 for(const a of wanted){
  const old=tiles.get(a.key);
  if(!streamTileCompatible(old,a,aerial,fast))replace.push({a,remove:old?a.key:aged.shift()});
 }
 return {replace,aged};
}
