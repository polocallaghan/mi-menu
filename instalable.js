// Funciona sin conexión y se actualiza sola al abrirla o al volver a ella
{const V="c4352f848809";navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
let n=0;const mira=async()=>{if(document.hidden||Date.now()-n<20000)return;n=Date.now();try{const r=await fetch('version.json',{cache:'no-store'}),{v}=await r.json();if(!v||v===V)return;
  if(document.querySelector('dialog[open]')){n=0;setTimeout(mira,30000);return}
  const k='recarga';if(sessionStorage.getItem(k)===v)return;sessionStorage.setItem(k,v);location.reload()}catch{}};
document.addEventListener('visibilitychange',mira);addEventListener('load',()=>setTimeout(mira,1500))}
