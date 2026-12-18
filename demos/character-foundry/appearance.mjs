import {COPPERCLASP} from './facial-groom.mjs';
import {BREAKWATER_FRAME} from './sera-breakwater-frame.mjs';
import {HARBOR_CLIMBER} from './orin-harbor-climber.mjs';
import {ESTUARY_FRAME} from './sera-estuary.mjs';
import {VALE_RUNNER} from './sera-vale-runner.mjs';
import {SERA_CROSSWIND} from './sera-crosswind.mjs';
import {BRAM_WATCHFRAME} from './bram-watchframe.mjs';
import {RAVENE_BODY,RAVENE_VIGIL} from './ravene-figure.mjs';
import {seraAthlete,seraLongRider} from './sera-athlete.mjs';
import {veyraBody,veyraDuelistBody,veyraFace,veyraStyle} from './veyra-study.mjs';
import {IVARA_BODY,IVARA_STAGE,IVARA_FACE,IVARA_STYLE} from './ivara.mjs';
import {LIORA_BODY,LIORA_FACE} from './liora.mjs';
export const BODIES={
 Liora:LIORA_BODY,
 Ravene:RAVENE_BODY,
 RaveneVigil:RAVENE_VIGIL,
 Ivara:IVARA_BODY,
 IvaraStage:IVARA_STAGE,
 Nari:{label:'Nari · willow dancer',height:1.741,shoulder:.176,chest:.171,hip:.182,waist:.126,arm:.0445,leg:.090,depth:.991,legReach:1.044,feminine:true},
 Vesper:{label:'Vesper · poised scholar',height:1.718,shoulder:.179,chest:.182,hip:.187,waist:.132,arm:.050,leg:.092,depth:1.020,feminine:true},
 Veyra:veyraBody,
 VeyraDuelist:veyraDuelistBody,
 OrinHarbor:HARBOR_CLIMBER,
 Orin:{label:'Orin · masculine',height:1.82,shoulder:.224,chest:.202,hip:.155,waist:.137,arm:.058,leg:.091,depth:.985},
 Mira:{label:'Mira · feminine',height:1.69,shoulder:.188,chest:.174,hip:.171,waist:.126,arm:.049,leg:.090,depth:1.045,feminine:true},
 BramWatchframe:BRAM_WATCHFRAME,
 Bram:{label:'Bram · broad masculine',height:1.86,shoulder:.240,chest:.223,hip:.169,waist:.153,arm:.069,leg:.103,depth:1.092},
 Sera:{label:'Sera · athletic feminine',...seraAthlete},
 SeraLongRider:seraLongRider,
 SeraValeRunner:VALE_RUNNER,
 SeraBreakwater:BREAKWATER_FRAME,
 SeraEstuary:ESTUARY_FRAME,
 SeraCrosswind:SERA_CROSSWIND,
};
export const FACES={Slate:[.083,.071,.086,.015],Liora:LIORA_FACE,Sable:[.080,.060,.082,.016],Rowan:[.080,.060,.082,.016],Garnet:IVARA_FACE,Nari:[.078,.052,.078,.0117],Aster:[.077,.056,.086,.016],Alder:[.077,.056,.086,.016],'Alder vellum':[.077,.056,.086,.016],Nacre:veyraFace,Lark:[.080,.055,.081,.013],Oval:[.079,.065,.080,.014],Square:[.087,.082,.074,.017],Heart:[.087,.054,.077,.011],Long:[.074,.061,.089,.016],Broad:[.094,.072,.077,.014],Fine:[.075,.051,.078,.010],Angular:[.085,.059,.081,.018],Rounded:[.093,.078,.072,.009],Veteran:[.086,.075,.086,.020],Jade:[.076,.051,.077,.012],Ember:[.080,.055,.081,.013]};
export const HAIR=['Shaved','Crop','Quiff','Bob','Braids','Topknot','Waves','Side sweep','Twin buns','High crest','Locs','Half-up','Low tie','Silk curtain','Ribbon half-up','Crown ponytail','Sera low tie','Sera skyloop','Pewter page','Ashfall bob','Meridian part','Inkfall drape','Jade chignon','Bankside sweep','Harbor utility braid','Cinder cascade','Garnet wayfarer braid','Lamplight sweep','Velvet sweep','Marcel waves','Liora sweep','Liora crossfall','Liora hearth tuck','Liora flux bob','Bram swept curls','Quarry side part','Ridgeline sweep','Hedgefell crop'];
export const SKIN=[0x594038,0x81594a,0xa87963,0xbc937e,0xcba594,0xdbc0ae];

export const FACIAL_HAIR=['Clean-shaven','Stubble','Short beard',COPPERCLASP];

export const EYE_TONES=Object.freeze({Natural:null,Brown:0x785237,Hazel:0x77804a,Green:0x526d52,Gray:0x788382,Blue:0x5a7b98});

export const CHARACTER_STYLES=Object.freeze({
 Liora:Object.freeze({label:'Liora · bell courier',body:'Liora',face:'Liora',hair:'Liora sweep',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-robe-1',boots:'mirror-duelist-boots-1'}),
 LioraFarstep:Object.freeze({label:'Liora · Farstep outrider',body:'Liora',face:'Liora',hair:'Liora flux bob',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-robe-farstep',boots:'mirror-duelist-boots-1'}),
 LioraBowfield:Object.freeze({label:'Liora · Bowfield Petal',body:'Liora',face:'Liora',hair:'Liora flux bob',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'thornrunner-body-bowfield',boots:'mirror-duelist-boots-1'}),
 LioraCoppergate:Object.freeze({label:'Liora · Coppergate',body:'Liora',face:'Liora',hair:'Liora flux bob',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-body-coppergate',boots:'mirror-duelist-boots-1'}),
 LioraRinghand:Object.freeze({label:'Liora · Ringhand brawler',body:'Liora',face:'Liora',hair:'Liora flux bob',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-robe-ringhand',boots:'mirror-duelist-boots-1'}),
 LioraFlux:Object.freeze({label:'Liora · Flux bob',body:'Liora',face:'Liora',hair:'Liora flux bob',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-robe-1',boots:'mirror-duelist-boots-1'}),
 LioraSablepoint:Object.freeze({label:'Liora · Sablepoint fencer',body:'Liora',face:'Liora',hair:'Liora sweep',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-robe-sablepoint',boots:'mirror-duelist-boots-1'}),
 LioraCrossfall:Object.freeze({label:'Liora · crossfall study',body:'Liora',face:'Liora',hair:'Liora crossfall',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-robe-1',boots:'mirror-duelist-boots-1'}),
 LioraHearthTuck:Object.freeze({label:'Liora · hearth tuck study',body:'Liora',face:'Liora',hair:'Liora hearth tuck',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-robe-1',boots:'mirror-duelist-boots-1'}),
 RaveneEvenshade:Object.freeze({label:'Ravene · Evenshade',body:'RaveneVigil',face:'Sable',hair:'Marcel waves',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'cinder-witch-evenshade-coat',boots:'cinder-witch-evenshade-boots'}),
 RaveneRowan:Object.freeze({label:'Ravene · Rowan portrait',body:'RaveneVigil',face:'Rowan',hair:'Velvet sweep',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'cinder-witch-evenshade-coat',boots:'cinder-witch-evenshade-boots'}),
 RaveneVelvet:Object.freeze({label:'Ravene · Velvet sweep',body:'RaveneVigil',face:'Sable',hair:'Velvet sweep',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'cinder-witch-evenshade-coat',boots:'cinder-witch-evenshade-boots'}),
 RaveneVigil:Object.freeze({label:'Ravene · High Vigil',body:'RaveneVigil',face:'Sable',hair:'Marcel waves',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'cinder-witch-witness-coat',boots:'cinder-witch-boots-1'}),
 RaveneWitness:Object.freeze({label:'Ravene · Night Witness',body:'Ravene',face:'Sable',hair:'Marcel waves',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'cinder-witch-witness-coat',boots:'cinder-witch-boots-1'}),
 Ravene:Object.freeze({label:'Ravene · Black Tides',body:'Ravene',face:'Sable',hair:'Marcel waves',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'cinder-witch-robe-2'}),
 Nari:Object.freeze({label:'Nari · Moon Courier',body:'Nari',face:'Nari',hair:'Jade chignon',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-robe-2',boots:'cinder-witch-boots-1'}),
 NariTravel:Object.freeze({label:'Nari · River Path',body:'Nari',face:'Nari',hair:'Jade chignon',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-travel-silk',boots:'frost-shepherd-river-boots'}),
 NariKeswick:Object.freeze({label:'Nari · Keswick Rider',body:'Nari',face:'Nari',hair:'Jade chignon',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-riding-tunic',boots:'frost-shepherd-river-boots'}),
 NariEmbassy:Object.freeze({label:'Nari · Midnight Embassy',body:'Nari',face:'Nari',hair:'Jade chignon',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-embassy-jacket',boots:'frost-shepherd-river-boots'}),
 NariBellgrove:Object.freeze({label:'Nari · Bellgrove boots',body:'Nari',face:'Nari',hair:'Jade chignon',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-embassy-jacket',boots:'frost-shepherd-bellgrove-boots'}),
 NariCairncoat:Object.freeze({label:'Nari · Silt Cairn',body:'Nari',face:'Nari',hair:'Jade chignon',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-river-cairncoat',boots:'frost-shepherd-bellgrove-boots'}),
 NariLilac:Object.freeze({label:'Nari · Lilac Step',body:'Nari',face:'Nari',hair:'Jade chignon',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-embassy-jacket',boots:'frost-shepherd-lilac-step'}),
 NariBankside:Object.freeze({label:'Nari · Bankside sweep',body:'Nari',face:'Nari',hair:'Bankside sweep',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-embassy-jacket',boots:'frost-shepherd-lilac-step'}),
 NariKeel:Object.freeze({label:'Nari · Keel Rider',body:'Nari',face:'Nari',hair:'Bankside sweep',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-keel-rider',boots:'frost-shepherd-lilac-step'}),
 NariWicker:Object.freeze({label:'Nari · Wicker Current',body:'Nari',face:'Nari',hair:'Bankside sweep',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-wicker-current',boots:'frost-shepherd-lilac-step'}),
 NariAutumn:Object.freeze({label:'Nari · Autumn Harvest',body:'Nari',face:'Nari',hair:'Bankside sweep',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'frost-shepherd-autumn-harvest',boots:'frost-shepherd-lilac-step'}),
 VesperLedger:Object.freeze({label:'Vesper · Cinder Ledger',body:'Vesper',face:'Aster',hair:'Meridian part',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'star-archivist-cinder-ledger',boots:'cinder-witch-boots-1'}),
 VesperWrap:Object.freeze({label:'Vesper · Field Wrap',body:'Vesper',face:'Aster',hair:'Meridian part',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'star-archivist-lune-wrap',boots:'cinder-witch-boots-1'}),
 VesperBiasRaglan:Object.freeze({label:'Vesper · Bias Raglan',body:'Vesper',face:'Aster',hair:'Meridian part',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'star-archivist-bias-raglan',boots:'cinder-witch-boots-1'}),
 VesperInkfall:Object.freeze({label:'Vesper · Inkfall drape',body:'Vesper',face:'Aster',hair:'Inkfall drape',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'star-archivist-robe-1'}),
 VesperAlder:Object.freeze({label:'Vesper · Alder portrait',body:'Vesper',face:'Alder',hair:'Meridian part',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'star-archivist-robe-1'}),
 Vesper:Object.freeze({label:'Vesper · Aster',body:'Vesper',face:'Aster',hair:'Meridian part',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'star-archivist-robe-1'}),
 Veyra:Object.freeze(veyraStyle),
 VeyraAshfall:Object.freeze({...veyraStyle,label:'Veyra · Ashfall bob',body:'VeyraDuelist',hair:'Ashfall bob',ensemble:'moon-cantor-robe-frostline',boots:'moon-cantor-boots-frostline'}),
 VeyraDuelist:Object.freeze({...veyraStyle,label:'Veyra · Longline duelist',body:'VeyraDuelist',ensemble:'moon-cantor-robe-frostline',boots:'moon-cantor-boots-frostline'}),
 VeyraFrostline:Object.freeze({...veyraStyle,label:'Veyra · Frostline',ensemble:'moon-cantor-robe-frostline',boots:'moon-cantor-boots-frostline'}),
 BramHeron:Object.freeze({label:'Bram · Night Heron',body:'Bram',face:'Veteran',hair:'Low tie',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'storm-lancer-robe-2',boots:'storm-lancer-boots-2'}),
 BramGroom:Object.freeze({label:'Bram · swept curls',body:'Bram',face:'Veteran',hair:'Bram swept curls',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'storm-lancer-robe-2',boots:'storm-lancer-boots-2'}),
 BramRidgeline:Object.freeze({label:'Bram · Ridgeline sweep',body:'Bram',face:'Veteran',hair:'Ridgeline sweep',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'storm-lancer-robe-2',boots:'storm-lancer-boots-2'}),
 BramBridgewatch:Object.freeze({label:'Bram · bridgewatch',body:'Bram',face:'Veteran',hair:'Bram swept curls',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'salt-marshal-robe-bridgewatch',boots:'salt-marshal-boots-1'}),
 BramCitadel:Object.freeze({label:'Bram · citadel gather',body:'Bram',face:'Veteran',hair:'Bram swept curls',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'ironward-robe-citadel-gather',boots:'salt-marshal-boots-1'}),
 BramKeelcourt:Object.freeze({label:'Bram · keelcourt vest',body:'Bram',face:'Veteran',hair:'Bram swept curls',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'storm-lancer-robe-keelcourt',boots:'salt-marshal-boots-1'}),
 BramGraystep:Object.freeze({label:'Bram · graystep',body:'Bram',face:'Veteran',hair:'Bram swept curls',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'thornrunner-robe-graystep',boots:'thornrunner-boots-stirrup'}),
 BramWatchframe:Object.freeze({label:'Bram · rangy watchman',body:'BramWatchframe',face:'Veteran',hair:'Bram swept curls',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'salt-marshal-robe-bridgewatch',boots:'salt-marshal-boots-1'}),
 BramHearthsmith:Object.freeze({label:'Bram · hearthsmith',body:'Bram',face:'Veteran',hair:'Bram swept curls',eyes:'Hazel',facialHair:'Short beard',tone:3,hue:0,ensemble:'ember-smith-robe-hearthsmith',boots:'ember-smith-boots-1'}),
 Slate:Object.freeze({label:'Slate · bridge warden',body:'Orin',face:'Slate',hair:'Crop',eyes:'Gray',facialHair:'Clean-shaven',tone:2,hue:2,ensemble:'thornrunner-robe-bridgewarden',boots:'thornrunner-boots-1'}),
 SlateCitadel:Object.freeze({label:'Slate · citadel gather',body:'Orin',face:'Slate',hair:'Crop',eyes:'Gray',facialHair:'Clean-shaven',tone:2,hue:2,ensemble:'ironward-robe-citadel-gather',boots:'thornrunner-boots-1'}),
 SlateKeelcourt:Object.freeze({label:'Slate · keelcourt vest',body:'Orin',face:'Slate',hair:'Crop',eyes:'Gray',facialHair:'Clean-shaven',tone:2,hue:2,ensemble:'storm-lancer-robe-keelcourt',boots:'thornrunner-boots-1'}),
 SlateGraystep:Object.freeze({label:'Slate · graystep',body:'Orin',face:'Slate',hair:'Crop',eyes:'Gray',facialHair:'Clean-shaven',tone:2,hue:2,ensemble:'thornrunner-robe-graystep',boots:'thornrunner-boots-stirrup'}),
 SlateHedgefell:Object.freeze({label:'Slate · Hedgefell crop',body:'Orin',face:'Slate',hair:'Hedgefell crop',eyes:'Gray',facialHair:'Clean-shaven',tone:2,hue:2,ensemble:'thornrunner-robe-bridgewarden',boots:'thornrunner-boots-1'}),
 SlateWaymark:Object.freeze({label:'Slate · Waymark gaiters',body:'Orin',face:'Slate',hair:'Crop',eyes:'Gray',facialHair:'Clean-shaven',tone:2,hue:2,ensemble:'thornrunner-robe-bridgewarden',boots:'thornrunner-waymark-gaiters'}),
 SlatePassrider:Object.freeze({label:'Slate · passrider',body:'Orin',face:'Slate',hair:'Crop',eyes:'Gray',facialHair:'Clean-shaven',tone:2,hue:2,ensemble:'bell-keeper-robe-passrider',boots:'bell-keeper-boots-1'}),
 OrinChoir:Object.freeze({label:'Orin · Glass Choir',body:'Orin',face:'Angular',hair:'Side sweep',eyes:'Brown',facialHair:'Stubble',tone:3,hue:0,ensemble:'moon-cantor-robe-2',boots:'moon-cantor-boots-1'}),
 OrinHarbor:Object.freeze({label:'Orin · Harbor climber',body:'OrinHarbor',face:'Angular',hair:'Side sweep',eyes:'Brown',facialHair:'Stubble',tone:3,hue:0,ensemble:'ink-cartographer-body-cairnline',boots:'thornrunner-boots-1'}),
 OrinGlassworker:Object.freeze({label:'Orin · glassworker',body:'Orin',face:'Angular',hair:'Side sweep',eyes:'Brown',facialHair:'Stubble',tone:3,hue:0,ensemble:'moon-cantor-robe-glassworker',boots:'thornrunner-boots-1'}),
 Kestrel:Object.freeze({label:'Lark · Ash Kestrel',body:'Sera',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'ember-smith-robe-2',boots:'ember-smith-boots-1'}),
 Lark:Object.freeze({label:'Sera · Lark study',body:'Sera',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-robe-2',boots:'mirror-duelist-boots-1'}),
 SeraRoad:Object.freeze({label:'Sera · Night Road',body:'Sera',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-road-silk',boots:'mirror-duelist-boots-1'}),
 SeraSaddlewing:Object.freeze({label:'Sera · Saddlewing',body:'Sera',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-saddlewing',boots:'mirror-duelist-boots-1'}),
 SeraLoomfall:Object.freeze({label:'Sera · Loomfall',body:'Sera',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-loomfall',boots:'mirror-duelist-boots-1'}),
 SeraEstuary:Object.freeze({label:'Sera · Estuary frame',body:'SeraEstuary',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-loomfall',boots:'mirror-duelist-boots-1'}),
 SeraBreakwater:Object.freeze({label:'Sera · Breakwater frame',body:'SeraBreakwater',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'moon-cantor-ivory-bias-tunic',boots:'mirror-duelist-boots-1'}),
 SeraValeRunner:Object.freeze({label:'Sera · Vale runner',body:'SeraValeRunner',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-saddlewing',boots:'mirror-duelist-boots-1'}),
 SeraLongRider:Object.freeze({label:'Sera · long rider frame',body:'SeraLongRider',face:'Lark',hair:'Crown ponytail',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-saddlewing',boots:'mirror-duelist-boots-1'}),
 SeraCrosswind:Object.freeze({label:'Sera · Crosswind study',body:'SeraCrosswind',face:'Lark',hair:'Sera low tie',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'mirror-duelist-robe-farstep',boots:'mirror-duelist-boots-1'}),
 SeraSkyloop:Object.freeze({label:'Sera · Skyloop',body:'Sera',face:'Lark',hair:'Sera skyloop',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-road-silk',boots:'mirror-duelist-boots-1'}),
 Mira:Object.freeze({label:'Mira · Jade',body:'Mira',face:'Jade',hair:'Silk curtain',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'glass-oracle-robe-2'}),
 Ivara:IVARA_STYLE,
 IvaraTerrace:Object.freeze({...IVARA_STYLE,label:'Ivara · Garnet Terrace',hair:'Garnet wayfarer braid',ensemble:'moon-cantor-robe-garnet-terrace',boots:'moon-cantor-boots-terrace'}),
 IvaraDancer:Object.freeze({...IVARA_STYLE,label:'Ivara · Terrace dancer',body:'IvaraStage',hair:'Garnet wayfarer braid',ensemble:'moon-cantor-robe-garnet-terrace',boots:'moon-cantor-boots-terrace'}),
 IvaraLamplight:Object.freeze({...IVARA_STYLE,label:'Ivara · Lamplight sweep',hair:'Lamplight sweep',hue:0,ensemble:'moon-cantor-robe-garnet-terrace',boots:'moon-cantor-boots-terrace'}),
 IvaraWayfarer:Object.freeze({...IVARA_STYLE,label:'Ivara · Wayfarer braid study',hair:'Garnet wayfarer braid'}),
 SeraLowTie:Object.freeze({label:'Sera · Low Tie',body:'Sera',face:'Lark',hair:'Sera low tie',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:0,ensemble:'storm-lancer-robe-2',boots:'mirror-duelist-boots-1'}),
 Sera:Object.freeze({label:'Sera · Ember',body:'Sera',face:'Ember',hair:'Ribbon half-up',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:1,ensemble:'cinder-witch-robe-2'})
});
