const fs=require('fs'),path=require('path'),assert=require('assert');
const tags=[...fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8').matchAll(/<script src="([^"]+)"([^>]*)>/g)];
assert(tags.every(t=>/\bdefer\b/.test(t[2])),'dependent scripts retain ordered deferred execution');
assert(tags[0][1].startsWith('startup.js?'));assert(tags.at(-1)[1].startsWith('startup-ready.js?'));
// Reuse the current full-module room harness so startup follows production script order.
let prefix=fs.readFileSync(path.join(__dirname,'guild-battle-room.cjs'),'utf8').split('const w=boot(null')[0];
prefix=prefix.replace("w.addEventListener('error'",`w.__appWrites=0;const descriptor=Object.getOwnPropertyDescriptor(w.Element.prototype,'innerHTML');Object.defineProperty(w.Element.prototype,'innerHTML',{...descriptor,set(value){if(this.id==='app')w.__appWrites++;return descriptor.set.call(this,value)}});w.addEventListener('error'`);
const boot=new Function('require','__dirname',prefix+';return boot')(require,__dirname),windows=[];
(async()=>{
for(const lang of ['en','zh','ja','ko'])for(const hash of ['#/','#/explore','#/battle/weekly','#/my-guild/battles?preview=1&view=calendar']){
 const w=boot(null,{},'https://example.test/?entry=continue&lang='+lang+hash);windows.push(w);
 const expected=hash==='#/battle/weekly'?2:1;assert.equal(w.__appWrites,expected,lang+' '+hash+' initial DOM writes');assert.equal(w.XOXStartup.pending,false);
 const html=w.document.querySelector('#app').innerHTML,store=JSON.stringify(Object.fromEntries(Object.keys(w.localStorage).map(k=>[k,w.localStorage.getItem(k)])));
 w.XOXStartup.finish();w.document.dispatchEvent(new w.Event('DOMContentLoaded'));assert.equal(w.__appWrites,expected,'ready is idempotent');assert.equal(w.document.querySelector('#app').innerHTML,html);
 assert.equal(JSON.stringify(Object.fromEntries(Object.keys(w.localStorage).map(k=>[k,w.localStorage.getItem(k)]))),store,'duplicate ready leaves resources unchanged');
 w.innerWidth=390;w.history.replaceState(null,'','?entry=continue&lang='+lang+'#/');w.eval('render()');assert(w.document.querySelector('.mf-pinned'));assert.equal(w.__appWrites,expected+1,'later navigation still renders');await new Promise(resolve=>setTimeout(resolve,20));w.close();
}
// DOMContentLoaded completes startup even when the final ready file is unavailable.
const original=fs.readFileSync;let fallback;
try{fs.readFileSync=function(file,...args){if(String(file).endsWith('/startup-ready.js'))return '';return original.call(this,file,...args)};fallback=boot(null,{},'https://example.test/?entry=continue#/');windows.push(fallback)}finally{fs.readFileSync=original}
assert.equal(fallback.__appWrites,0);fallback.document.dispatchEvent(new fallback.Event('DOMContentLoaded'));assert.equal(fallback.__appWrites,1);assert(fallback.document.querySelector('.mf-home'));
for(const w of windows)setTimeout(()=>w.close(),100);
console.log('PASS coalesced startup render, idempotent ready, four locales/routes, phone navigation, stable resource state and missing-ready fallback. No browser timing claim.');

})().catch(e=>{for(const w of windows)w.close();console.error(e);process.exitCode=1});
