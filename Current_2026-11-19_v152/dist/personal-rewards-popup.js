/* Personal rewards stay above the current page; the original ledgers and reveal dialog remain authoritative. */
let srPopupState=null;
function srPopupDialog(){
 let dialog=document.getElementById('sr-personal-dialog');
 if(dialog)return dialog;
 dialog=document.createElement('dialog');dialog.id='sr-personal-dialog';dialog.className='sr-personal-popup';
 dialog.addEventListener('cancel',event=>{event.preventDefault();srPopupClose()});
 dialog.addEventListener('close',()=>{if(!dialog.open)srPopupFinishClose()});
 dialog.addEventListener('click',event=>{if(event.target.closest('[data-sr-popup-close]'))srPopupClose();else if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)srPopupClose()}});
 document.body.append(dialog);return dialog;
}
function srPopupOpen(trigger){
 const dialog=srPopupDialog();if(dialog.open)return;
 srImportLegacy();
 srPopupState={trigger:trigger||document.querySelector('.sr-mobile-entry')||document.activeElement,route:location.hash,x:window.scrollX,y:window.scrollY,bodyStyle:document.body.getAttribute('style'),rootOverflow:document.documentElement.style.overflow};
 const scrollbar=document.documentElement.clientWidth?Math.max(0,window.innerWidth-document.documentElement.clientWidth):0;
 const padding=parseFloat(getComputedStyle(document.body).paddingRight)||0;
 Object.assign(document.body.style,{position:'fixed',top:-srPopupState.y+'px',left:'0',right:'0',width:'100%',overflow:'hidden',paddingRight:padding+scrollbar+'px'});
 document.documentElement.style.overflow='hidden';
 dialog.setAttribute('aria-labelledby','sr-popup-title');
 dialog.innerHTML=`<header class="sr-popup-toolbar"><h2 id="sr-popup-title">${srTitle('personal')}</h2><button type="button" class="xox-dialog-close" data-sr-popup-close autofocus>${srWord('Close','關閉','閉じる','닫기')} <span aria-hidden="true">×</span></button></header><div class="sr-popup-content">${srWidget('personal',{popup:true})}</div>`;
 if(srPopupState.trigger?.hasAttribute('aria-haspopup'))srPopupState.trigger.setAttribute('aria-expanded','true');xoxOpenDialog(dialog,srPopupState.trigger);dialog.querySelector('[data-sr-popup-close]').focus({preventScroll:true});
}
function srPopupFinishClose(restore=true){
 const state=srPopupState;if(!state)return;if(state.trigger?.hasAttribute('aria-expanded'))state.trigger.setAttribute('aria-expanded','false');srPopupState=null;document.getElementById('sr-personal-dialog')?.replaceChildren();
 if(state.bodyStyle===null)document.body.removeAttribute('style');else document.body.setAttribute('style',state.bodyStyle);
 document.documentElement.style.overflow=state.rootOverflow;
 if(restore){window.scrollTo({left:state.x,top:state.y,behavior:'instant'});const trigger=state.trigger?.isConnected?state.trigger:document.querySelector('.sr-mobile-entry');trigger?.focus({preventScroll:true})}
}
function srPopupClose(restore=true){const nested=document.getElementById('modal');if(srPopupState&&nested.open&&nested.querySelector('.sr-inspector,.sr-rules,.du-cinematic'))nested.close();const dialog=document.getElementById('sr-personal-dialog');if(dialog?.open)dialog.close();srPopupFinishClose(restore)}
function srPopupBeforeRender(){if(srPopupState&&location.hash!==srPopupState.route)srPopupClose(false)}
function srPopupRefresh(){
 const dialog=document.getElementById('sr-personal-dialog');if(!dialog?.open)return;
 dialog.querySelector('#sr-popup-title').textContent=srTitle('personal');dialog.querySelector('[data-sr-popup-close]').firstChild.textContent=srWord('Close','關閉','閉じる','닫기')+' ';
 const content=dialog.querySelector('.sr-popup-content'),top=content.querySelector('.sr-track')?.scrollTop||0;
 content.innerHTML=srWidget('personal',{popup:true});content.querySelector('.sr-track').scrollTop=top;
}
function srPopupRefreshHome(){
 const pass=app.querySelector('.sr-home-rewards');if(pass){const top=pass.querySelector('.sr-track')?.scrollTop||0;pass.innerHTML=srWidget('personal');pass.querySelector('.sr-track').scrollTop=top}
 const entry=app.querySelector('.sr-mobile-entry');if(entry){const target=spRequirements(srChapter('personal').end).personal,volume=srVolume('personal');entry.querySelector('small').textContent=srNumber(volume)+' / '+srNumber(target)+' USDT';const progress=entry.querySelector('progress');progress.max=target;progress.value=Math.min(volume,target)}
}
function srPopupUpdateAfterAction(){if(document.getElementById('sr-personal-dialog')?.open){srPopupRefresh();srPopupRefreshHome()}else render()}
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-sr-personal-popup],a[href="#/rewards"]');
 if(!trigger||event.defaultPrevented||event.button>0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();srPopupOpen(trigger);
});

document.getElementById('modal').addEventListener('close',()=>{const popup=document.getElementById('sr-personal-dialog');if(popup?.open)(popup.querySelector('.sr-step.current .sr-claim.ready')||popup.querySelector('[data-sr-popup-close]'))?.focus({preventScroll:true})});
