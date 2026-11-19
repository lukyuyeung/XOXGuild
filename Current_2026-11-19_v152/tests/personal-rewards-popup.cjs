const fs=require('fs'),assert=require('assert'),{JSDOM}=require('jsdom');const root=require('path').join(__dirname,'../dist/');const d=new JSDOM('<div id="app"></div><dialog id="modal"></dialog><div id="toast"></div>',{url:'https://example.test/#/',runScripts:'dangerously',pretendToBeVisual:true});const w=d.window;Object.defineProperty(w,'innerWidth',{configurable:true,writable:true,value:390});const appErrors=[];w.addEventListener('error',e=>appErrors.push(e.error||new Error(e.message)));w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};w.requestAnimationFrame=()=>1;w.cancelAnimationFrame=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>({setTransform(){},clearRect(){},drawImage(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},save(){},restore(){},ellipse(){},fillRect(){}});for(const m of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"?]+)[^"]*"/g)){const el=w.document.createElement('script');el.textContent=fs.readFileSync(root+m[1],'utf8');w.document.body.appendChild(el)}const $=s=>w.document.querySelector(s),click=s=>{assert($(s),'missing '+s);$(s).click()};
const ev=s=>w.eval(s),route=p=>{w.history.replaceState(null,'',p);ev('render()')};
route('#/');
Object.defineProperty(w,'scrollY',{configurable:true,value:378});
const scrolls=[];w.scrollTo=(...args)=>scrolls.push(args);
const main=$('main'),entry=$('.sr-mobile-entry'),hash=w.location.hash,bodyStyle=w.document.body.getAttribute('style');
entry.click();
assert($('#sr-personal-dialog').open);assert.equal(w.location.hash,hash);assert.equal($('main'),main);
assert.equal(w.document.body.style.position,'fixed');assert.equal(w.document.body.style.top,'-378px');assert.equal(w.document.documentElement.style.overflow,'hidden');assert.equal(scrolls.length,0);
assert($('#sr-personal-dialog [data-sr-popup-close]').textContent.includes('Close'));
assert(!$('#sr-personal-dialog .sr-inventory'));assert(!$('#sr-personal-dialog [data-sr-inventory=personal]'));assert(!$('.sr-home-rewards [data-sr-inventory=personal]'));
$('#sr-personal-dialog [data-sr-map=personal]').click();assert($('#modal').open);assert($('#sr-personal-dialog').open);$('#modal [data-action=close]').click();assert(!$('#modal').open);assert($('#sr-personal-dialog').open);
$('#sr-personal-dialog [data-sr-popup-close]').click();assert(!$('#sr-personal-dialog').open);assert.equal(w.document.body.getAttribute('style'),bodyStyle);assert.equal(w.document.documentElement.style.overflow,'');assert.equal(scrolls.at(-1)[0].top,378);assert.equal(w.document.activeElement,entry);assert.equal($('main'),main);
// A sample/claim updates only the reward panel and keeps the same homepage DOM.
entry.click();$('#sr-personal-dialog [data-sr-demo=personal]').click();assert($('#modal').open);$('#modal [data-sr-target="74000"]').click();assert(!$('#modal').open);assert($('#sr-personal-dialog').open);assert.equal($('main'),main);assert.equal(ev('srVolume("personal")'),74000);
const ledger=ev('JSON.stringify([gxWallet(),gxStore().fund,gxStats().xp])');
$('#sr-personal-dialog [data-sr-open="1"]').click();assert($('#modal').open);assert(ev('srClaim(1,"personal")'));assert.equal($('main'),main);assert.equal(ev('JSON.stringify([gxWallet(),gxStore().fund,gxStats().xp])'),ledger);
$('#modal [data-du-skip]').click();$('#modal [data-du-done]').click();assert(!$('#modal').open);assert($('#sr-personal-dialog').open);assert.equal($('#sr-personal-dialog .sr-step.current').dataset.srStage,'2');assert.equal(ev('srOpen(1,"personal").error'),'claimed');
$('#sr-personal-dialog').dispatchEvent(new w.Event('cancel',{cancelable:true}));assert(!$('#sr-personal-dialog').open);assert.equal(w.document.body.getAttribute('style'),bodyStyle);
entry.click();$('#sr-personal-dialog [data-sr-map=personal]').click();assert($('#modal').open);route('#/explore');assert(!$('#modal').open);assert(!$('#sr-personal-dialog').open);assert.equal(w.document.body.style.position,'');
route('#/rewards');assert.equal(w.location.hash,'#/');assert($('#sr-personal-dialog').open);assert($('.mf-home'));ev('srPopupClose()');
for(const language of ['en','zh','ja','ko']){ev(`lang='${language}'`);route('#/');$('.sr-mobile-entry').click();assert($('#sr-personal-dialog').open);assert(!$('#sr-personal-dialog').textContent.includes('undefined'));assert(!$('#sr-personal-dialog .sr-demo-tag'));ev('srPopupClose()')}
assert.equal(appErrors.length,0,appErrors.map(e=>e.stack).join('\n'));
console.log('PASS: reward popup keeps homepage DOM/route/scroll, restores focus/styles, closes by button/Escape, supports nested inspector and claim return, retains account rewards, cleans up on navigation and supports four locales. Native focus trap/pixels unverified.');
setTimeout(()=>w.close(),100);
