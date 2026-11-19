/* One initial paint after ordered module registration; no route or ledger changes. */
window.XOXStartup={pending:true,finish(){
 if(!this.pending||typeof render!=='function')return;
 this.pending=false;
 render();
}};
// The explicit final module normally finishes first. This also covers a missing ready script.
document.addEventListener('DOMContentLoaded',()=>window.XOXStartup.finish(),{once:true});
