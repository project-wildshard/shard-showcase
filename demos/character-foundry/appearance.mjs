export const BODIES={
 Orin:{label:'Orin · masculine',height:1.82,shoulder:.224,chest:.202,hip:.155,waist:.137,arm:.058,leg:.091,depth:.985},
 Mira:{label:'Mira · feminine',height:1.69,shoulder:.188,chest:.174,hip:.171,waist:.126,arm:.049,leg:.090,depth:1.045,feminine:true},
 Bram:{label:'Bram · broad masculine',height:1.86,shoulder:.240,chest:.223,hip:.169,waist:.153,arm:.069,leg:.103,depth:1.092},
 Sera:{label:'Sera · athletic feminine',height:1.78,shoulder:.207,chest:.192,hip:.167,waist:.136,arm:.060,leg:.093,depth:1.02,feminine:true},
};
export const FACES={Oval:[.079,.065,.080,.014],Square:[.087,.082,.074,.017],Heart:[.087,.054,.077,.011],Long:[.074,.061,.089,.016],Broad:[.094,.072,.077,.014],Fine:[.075,.051,.078,.010],Angular:[.085,.059,.081,.018],Rounded:[.093,.078,.072,.009],Veteran:[.086,.075,.086,.020],Jade:[.076,.051,.077,.012],Ember:[.080,.055,.081,.013]};
export const HAIR=['Shaved','Crop','Quiff','Bob','Braids','Topknot','Waves','Side sweep','Twin buns','High crest','Locs','Half-up','Low tie','Silk curtain','Ribbon half-up'];
export const SKIN=[0x594038,0x81594a,0xa87963,0xbc937e,0xcba594,0xdbc0ae];

export const FACIAL_HAIR=['Clean-shaven','Stubble','Short beard'];

export const EYE_TONES=Object.freeze({Natural:null,Brown:0x785237,Hazel:0x77804a,Green:0x526d52,Gray:0x788382,Blue:0x5a7b98});

export const CHARACTER_STYLES=Object.freeze({
 Mira:Object.freeze({label:'Mira · Jade',body:'Mira',face:'Jade',hair:'Silk curtain',eyes:'Brown',facialHair:'Clean-shaven',tone:3,hue:0,ensemble:'glass-oracle-robe-2'}),
 Sera:Object.freeze({label:'Sera · Ember',body:'Sera',face:'Ember',hair:'Ribbon half-up',eyes:'Brown',facialHair:'Clean-shaven',tone:4,hue:1,ensemble:'cinder-witch-robe-2'})
});
