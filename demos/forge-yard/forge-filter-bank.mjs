import { Box3, Group } from 'three';
export const FILTER_BANK=[
 {file:'duplex-strainer.glb',x:1.30,y:1.08,z:-11.13},
 {file:'gauge-manifold.glb',x:-4.52,y:1.08,z:-11.13},
];

// The cabinet faces are outside the simulation boundary. Do not add these
// decorative fixtures to COVER or let attachment fail arena startup.
export async function addForgeFilterBank(scene,loader,base,arena){
 const bank=new Group();bank.name='Foundry desalination station';
 const props=await Promise.all(FILTER_BANK.map(async ({file,x,y,z})=>{
  const {scene:prop}=await loader.loadAsync(new URL(file,base).href);
  prop.position.set(x,y,z);
  const bounds=new Box3().setFromObject(prop,true);
  if(bounds.isEmpty()||!Number.isFinite(bounds.max.z)||bounds.max.z>=-arena){
   throw new Error('Foundry filter fixture crosses the playable edge: '+file);
  }
  prop.name=file.slice(0,-4);
  return prop;
 }));
 bank.add(...props);scene.add(bank);
 return props.length;
}
