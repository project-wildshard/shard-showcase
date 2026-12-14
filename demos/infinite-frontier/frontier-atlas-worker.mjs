import {drawFrontierAtlas} from './frontier-atlas-model.mjs';
self.onmessage=({data})=>{
 const {generation,layout}=data;
 try{
  const result=drawFrontierAtlas(layout);
  self.postMessage({generation,layout,result:result.buffer},[result.buffer]);
 }catch(e){self.postMessage({generation,error:e.message});}
};
