/* Refresh expired sample battles on site entry only; no production battle or payout changes. */
function dsEnsureLiveSample(){
 const g=ghStore.groups.preview??=ghSeed(true),store=g.trading??={version:1,orders:[],tickets:{},weeklyCycle:null};
 const end=Date.parse(store.weeklyCycle?.endsAt||gtOriginalWeeklyEnd);
 if(Number.isFinite(end)&&end>Date.now())return false;
 const original=location.hash;
 try{
  history.replaceState(null,'','#/battle/weekly');
  const c=gtContext('weekly',gtWeeklyId());
  g.participation??={version:1,weeklyHistory:[],footprints:{},processed:{}};
  if(c&&!g.participation.weeklyHistory.some(h=>h.id===c.id))g.participation.weeklyHistory.push({id:c.id,endAt:c.endAt,durationMs:c.startAt>0?c.endAt-c.startAt:null,members:Object.fromEntries(mpRoster(c).map(m=>[m.id,m.volume])),complete:!store.orders.some(o=>o.kind==='weekly'&&o.battle===c.id&&o.state==='pending'),source:'local-sample-snapshot'});
  const now=Date.now();store.weeklyCycle={id:'weekly-sample-'+arId(),startAt:now,endsAt:new Date(now+24*3600000).toISOString()};
  localStorage.setItem(ghKey,JSON.stringify(ghStore));gtSyncWeekly();return true;
 }finally{history.replaceState(null,'',original||'#/')}
}
Object.assign(translations,{democlock:['Demo countdown is preserved on refresh. An expired sample is renewed when you open the site.','示範倒數於重新整理時保留；過期後再次開網站會自動開新一場示範。','デモの残り時間は保持。期限後にサイトを開くと新しいサンプル対戦に更新。','새로고침 시 남은 시간 유지. 종료 후 사이트를 열면 새 예시 대전 시작.']});
dsEnsureLiveSample();xoxInitialRender();
