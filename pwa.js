{
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
try{navigator.storage?.persist?.()}catch{}
const b=document.getElementById('inst');let pedido=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedido=e;b.hidden=false});
addEventListener('appinstalled',()=>{b.hidden=true;pedido=null});
b.onclick=async()=>{if(!pedido)return;pedido.prompt();await pedido.userChoice;pedido=null;b.hidden=true};
}
