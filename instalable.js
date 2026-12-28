// Abre al instante desde la copia del móvil; busca versión nueva por detrás. Versión 539a716711d5
if('serviceWorker'in navigator){const W=navigator.serviceWorker,habia=!!W.controller;navigator.storage?.persist?.().catch(()=>{});
let reg,nueva=false,tocada=false,n=Date.now();const aplica=()=>{if(nueva&&!document.querySelector('dialog[open]')&&(document.hidden||!tocada)){nueva=false;location.reload()}};
addEventListener('pointerdown',()=>tocada=true,true);
if(habia)W.addEventListener('controllerchange',()=>{nueva=true;aplica()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)aplica();else{tocada=false;aplica();if(reg&&Date.now()-n>20000){n=Date.now();reg.update().catch(()=>{})}}});
addEventListener('load',()=>setTimeout(()=>W.register('sw.js',{updateViaCache:'none'}).then(r=>{reg=r;if(habia)return r.update()}).catch(()=>{}),400))}
