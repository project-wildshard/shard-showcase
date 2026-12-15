import assert from 'node:assert/strict';
import {landingJetties,nacreJettyDeck} from './nacre-landing-jetty-field.mjs';
import {buildNacreLandingJetty} from './nacre-landing-jetty.mjs';

for(const dock of landingJetties){
 const canopy=buildNacreLandingJetty(dock),roof=canopy.root.children[0].geometry;
 assert(canopy.receipt.drawCalls===4&&canopy.receipt.copperBays===28);
 assert(roof.index.count===28*20*6&&roof.attributes.color.count===roof.attributes.position.count);
 let ymin=Infinity,ymax=-Infinity;
 for(let i=0;i<roof.attributes.position.count;i++){
  const v=roof.attributes.position.getY(i);
  ymin=Math.min(ymin,v);ymax=Math.max(ymax,v);
  assert(roof.attributes.normal.getY(i)>.87);
 }
 const maxDeck=nacreJettyDeck(dock,dock.end+26.5);
 assert(ymin-maxDeck>3.2&&ymax-ymin>.7);
 console.log(JSON.stringify({...canopy.receipt,minHeadroom:ymin-maxDeck,bow:ymax-ymin}));
 canopy.dispose();
}
