import {chartExchangeRumors} from './frontier-atlas-exchange-rumors.mjs';
import {drawFrontierAtlas} from './frontier-atlas-model.mjs';
self.onmessage=({data})=>{
 const {generation,layout,known=[]}=data;
 try{
  const result=drawFrontierAtlas(layout);
  self.postMessage({generation,layout,result:result.buffer},[result.buffer]);
  const rumors=chartExchangeRumors(layout,known);
  self.postMessage({generation,layout,rumors});
 }catch(e){self.postMessage({generation,error:e.message});}
};
