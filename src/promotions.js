export const promotions = [
{id:'consumer',monthlyInterest:0.89,cae:11.86,bonuses:{model3:1500000,modelY:3000000},name:'Santander Consumer',logo:'santander-consumer-new.gif',min:1,max:60,until:'2026-12-31',unknownTerm:true,note:'Automotriz. Plazos por confirmar. Inventario OTG seleccionado: bono $1,5 MM Model 3 / $3 MM Model Y; excluye MY L y MY LR RWD. Wall Connector puede sumarse al crédito. El bono se descuenta del valor del vehículo menos el pie para calcular las cuotas.'},
{id:'bci',monthlyInterest:0.49,cae:6.47,name:'BCI',logo:'bci-logo.jpg',kind:'Tarjeta premium',min:12,max:48,until:'2026-12-31',note:'Tarjetas Premium · Personal · Clientes nuevos o existentes. Pago vía link UPAGO. Confirmar cupo.'},
{id:'itau-legend',monthlyInterest:0.79,name:'Itaú',logo:'itau.png',kind:'Legend',cae:10.03,min:24,max:36,until:'2026-12-31',note:'Tarjeta Legend. Pago UPAGO; confirmar condiciones para clientes nuevos.'},
{id:'itau-black',monthlyInterest:0.89,name:'Itaú',logo:'itau.png',kind:'Black / Signature',cae:12.26,min:24,max:36,until:'2026-12-31',note:'Tarjetas Black o Signature. Promoción industria automotriz.'},
{id:'itau-gold',monthlyInterest:1.09,name:'Itaú',logo:'itau.png',kind:'Gold / Blue / Platinum',cae:14.92,min:24,max:36,until:'2026-12-31',note:'Tarjetas Gold, Blue o Platinum. Promoción industria automotriz.'}
];
export const monthlyFromCAE=cae=>cae/1200;
