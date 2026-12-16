// Profile display preferences are local to this preview account. Production must
// filter the response at the API boundary before sending any visitor data.
const profileFields = {
 rank:"活動排名", volume:"交易量", roi:"總回報率", rate:"交易勝率", titles:"稱號收藏",
 guild:"公會", dna:"交易風格", history:"活動紀錄"
};
function profilePrivacy(){
 return Object.keys(profileFields).map(k=>
  '<label><input type="checkbox" data-visibility="'+k+'" '+(demo.visibility?.[k]===false?'':'checked')+'>'+profileFields[k]+'</label>').join('');
}
function profilePane(d, visible, key){
 const account=d.ownAccount, sample=!account || !first;
 if(key==="dna" && visible("dna")){
  if(!sample)return '<div class="empty46 dnaEmpty50"><svg aria-hidden="true" viewBox="0 0 80 80" fill="none"><path d="M39 10a30 30 0 1 1-29 32" stroke="#224a85" stroke-width="10" stroke-linecap="round"/><path d="M39 10a30 30 0 0 1 24 48" stroke="#4d9bff" stroke-width="10" stroke-linecap="round"/><circle cx="17" cy="19" r="5.5" fill="#fff"/><path d="M23 48l11-11 8 6 12-13" stroke="#92e7db" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div><strong>尚無已平倉交易可供分析</strong><small>平倉後可查看交易幣種、多空比例與平均持倉時間。</small></div></div>';
  // Static closed-position fixture for the preview. Never infer actual positions from volume.
  const sampleData=account?[54,29,17,64,42]:[[45,37,18,48,67],[58,28,14,57,38],[32,43,25,65,92]][d.r%3];
  const [btc,eth,other,long,minutes]=sampleData;
  return `<div class="dna46"><div class="market46" style="--btc:${btc}%;--eth:${btc+eth}%"><strong>${btc>=eth?'BTC':'ETH'}</strong></div><div class="data46">
    <div class="legend46"><span>BTC <b>${btc}%</b></span><span>ETH <b>${eth}%</b></span><span>其他 <b>${other}%</b></span></div>
    <div class="split46"><span>做多 ${long}%</span><span>做空 ${100-long}%</span></div>
    <div class="ratio46" style="--long:${long}%"></div>
    <div class="split46"><span>平均持倉</span><b>${minutes} min</b></div></div></div>
    <small class="caption46">示例 · 按已平倉交易筆數計算</small>`;
 }
 if(key==="history" && visible("history")){
  const past=sample&&visible('rank')?`<div><time>2026.09</time><span>Autumn Sprint</span><b>#${account?36:d.r+12}</b></div>`:'';
  return `<div class="timeline46"><div><time>2026.12</time><span>XOXMAS 26–27</span><b>${visible('rank')?d.trade:'—'}</b></div>${past}</div>
   <small class="caption46">${sample?'示例 · 本期排名尚未結算':'尚未有已結算的活動'}</small>`;
 }
 let metrics=[];
 if(visible('volume'))metrics.push(stat("合資格交易量 · USDT",d.volume));
 if(visible('roi'))metrics.push('<div class="gain46"><small>總回報率</small><b>'+d.roi+'</b></div>');
 const win=visible('rate')?stat('交易勝率',d.rate):'';
 const rank=visible('rank')?stat('VIP衝刺',d.trade)+stat('邀請衝刺',d.invite):'';
 if(!metrics.length&&!rank&&!win)return '<p class="empty46">未公開本期戰績</p>';
 return `<div class="figures46">${metrics.join('')}</div><div class="ranks46">${win}${rank}</div>`;
}
function profileTabs(d,visible){
 const tabs=[['stats','本期戰績'],['dna','Trading DNA'],['history','活動紀錄']].filter(([k])=>k==='stats'||visible(k));
 return `<section class="insights46"><div class="tabs46">${tabs.map(([key,name],i)=>`<button data-pane="${key}" aria-pressed="${!i}">${name}</button>`).join('')}</div><div class="pane46">${profilePane(d,visible,'stats')}</div></section>`;
}
