async function load(name,dy,scale=.00001){
 const response=await fetch(new URL('./assets/'+name,import.meta.url));
 if(!response.ok)throw new Error('Reference mesh could not load: '+name);
 const raw=await response.arrayBuffer(),view=new DataView(raw);
 if(view.getUint32(0,true)!==0x31484657)throw new Error('Invalid WFH1: '+name);
 const count=view.getUint32(4,true),n=view.getUint32(8,true);
 if(n%3||12+count*6+n*2!==raw.byteLength)throw new Error('Invalid reference topology: '+name);
 const positions=new Float32Array(count*3),indices=new Uint16Array(n);
 for(let i=0;i<positions.length;i++)positions[i]=view.getInt16(12+2*i,true)*scale+(i%3===1?dy:0);
 for(let i=0;i<indices.length;i++){indices[i]=view.getUint16(12+count*6+2*i,true);if(indices[i]>=count)throw new Error('Reference index out of bounds');}
 return {positions,indices};
}
const [head,upper,male,female,leg,bodyLower]=await Promise.all([load('reference-head.bin',0),load('reference-upper.bin',-.25,.00002),load('upper-male-morph.bin',0),load('upper-female-morph.bin',0),load('reference-leg.bin',-.9,.00002),load('reference-lower.bin',-.9,.00002)]);
export const {positions,indices}=head;
export {upper,male,female,leg,bodyLower};
