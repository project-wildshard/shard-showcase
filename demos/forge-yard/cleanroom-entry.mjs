// The arena and camera are shared, but each route owns its entire model.
export const CLEANROOMS=Object.freeze({
 panel:'Panel-built foreman',
 sculpt:'Remeshed anatomy',
 pattern:'Cut-and-sewn shrouded',
 'visual-hull':'Section-built industrial',
 runtime:'JavaScript surface build',
 featured:'Foundry Executioner',
});
export function cleanroomEntry(query){
 const attempt=query.get('attempt');
 return query.get('study')==='executioner'&&Object.hasOwn(CLEANROOMS,attempt)?attempt:null;
}
