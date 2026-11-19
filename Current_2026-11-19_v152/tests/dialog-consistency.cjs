const fs=require('fs'),path=require('path'),assert=require('assert');
const prefix=fs.readFileSync(path.join(__dirname,'guild-battle-room.cjs'),'utf8').split('const w=boot(null')[0];
const boot=new Function('require','__dirname',prefix+';return boot')(require,__dirname),windows=[];
const w=boot(null,{},'https://example.test/?entry=continue#/');windows.push(w);
const $=s=>w.document.querySelector(s),ev=s=>w.eval(s);
const storage=()=>JSON.stringify(Object.fromEntries(Object.keys(w.localStorage).map(k=>[k,w.localStorage.getItem(k)]))),before=storage();
const original=w.document.createElement('button');original.id='dialog-test-trigger';original.textContent='Details';$('#app').append(original);original.focus();
let y=240;Object.defineProperty(w,'scrollY',{configurable:true,get:()=>y});w.scrollTo=o=>{y=o.top};
ev('modal(`<section><h2>Confirm changes</h2><p>Long details</p></section>`)');
let modal=$('#modal');assert(modal.open);assert.equal(modal.getAttribute('aria-labelledby'),modal.querySelector('h2').id);assert(modal.querySelector('.xox-dialog-close[autofocus]'));assert(modal.querySelector('.close').textContent.includes('Close'));assert(!modal.hasAttribute('aria-modal'));assert(!modal.hasAttribute('role'));
// Replacing content in an already open dialog must preserve the original invoker/session.
ev('modal(`<h2>Updated details</h2>`)');const replacement=original.cloneNode(true);original.replaceWith(replacement);y=400;modal.querySelector('[data-action=close]').click();assert(!modal.open);assert.equal(w.document.activeElement,replacement);assert.equal(y,240);
ev('modal(`<p>No heading</p>`)');assert(modal.getAttribute('aria-label'));assert(!modal.hasAttribute('aria-labelledby'));modal.close();assert.equal(storage(),before);
// Navigation wins over the scroll position captured on the previous page.
replacement.focus();ev('modal(`<h2>Previous route</h2>`)');w.history.replaceState(null,'','?entry=continue#/explore');y=600;modal.close();assert.equal(y,600);
const room=boot(null,{},'https://example.test/?battleRoom=preview&mobile=1#/battle/weekly');windows.push(room);const button=room.document.querySelector('[data-mb-milestones]');button.focus();button.click();const dialog=room.document.getElementById('mb-milestone-dialog');assert(dialog.open);assert.equal(dialog.getAttribute('aria-labelledby'),dialog.querySelector('h2').id);assert.equal(dialog.querySelectorAll('li').length,17);assert(dialog.querySelector('[data-mb-close][autofocus]'));
room.eval('roomMarkup(roomView)');assert(!button.isConnected);const nextButton=room.document.querySelector('[data-mb-milestones]');dialog.querySelector('[data-mb-close]').click();assert(!room.document.getElementById('mb-milestone-dialog'));assert.equal(room.document.activeElement,nextButton);
const calendar=boot(null,{},'https://example.test/#/my-guild/battles?preview=1&view=calendar');windows.push(calendar);assert(calendar.document.querySelector('.cy-calendar'));
const eventDays=[...calendar.document.querySelectorAll('.cy-day.has-event')],captions=eventDays.filter(day=>day.querySelector('small'));assert(eventDays.length>captions.length);assert(eventDays.every(day=>day.getAttribute('aria-label').includes(' · ')));assert(eventDays.every(day=>day.querySelector('.cy-event-dots')));
for(const language of ['en','zh','ja','ko']){ev('lang='+JSON.stringify(language));ev('modal(`<h2>Details</h2>`)');assert(modal.querySelector('.close').textContent.trim().replace(/\s*×$/,'')===ev("t('close')"));modal.close();ev('craftOpenRewards()');assert.equal(modal.getAttribute('aria-labelledby'),'craft-rewards-title');assert(modal.querySelector('.sr-popup-toolbar>.xox-dialog-close'));modal.querySelector('[data-action=close]').click();assert(!modal.open)}
for(const win of windows)setTimeout(()=>win.close(),100);
console.log('PASS named native dialogs, localized visible Close/autofocus, replaced trigger recovery, same-route scroll preservation/navigation exception, milestone resize recovery, compact Calendar labels with full event accessibility and no resource writes. Native focus trap/Esc/scroll pixels need browser QA.');
