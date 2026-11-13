/* Account-owned personal pass. Guild accounting remains in the existing adapter. */
const srPersonalKey='xox-personal-pass-v1',srSeasonId='concept-season-1';
let srPersonalStore;
try{srPersonalStore=JSON.parse(localStorage.getItem(srPersonalKey))}catch{}
if(!srPersonalStore||srPersonalStore.version!==1||!srPersonalStore.accounts)srPersonalStore={version:1,accounts:{}};
function srAccountId(){return String(jProfiles[jState.profile]?.uid||'demo-trader')}
function srAccount(){const key=srAccountId()+':'+srSeasonId;return srPersonalStore.accounts[key]??={sample:0,claims:{},vouchers:{buffer:0,fee:0,credit:0},legacyImported:false}}
function srPersonalMutate(fn){const before=JSON.stringify(srPersonalStore);try{const result=fn();if(result?.error){srPersonalStore=JSON.parse(before);return result}localStorage.setItem(srPersonalKey,JSON.stringify(srPersonalStore));return result}catch{srPersonalStore=JSON.parse(before);return {error:'storage'}}}
function srImportLegacy(){
 const group=ghGroup(),actor=ghActor()?.id;if(!actor)return {ok:true};const source=ghContext().key+':'+actor;
 if(srPersonalStore.legacyOwners?.[source]&&srPersonalStore.legacyOwners[source]!==srAccountId())return {ok:true};
 const old=Object.values(group.growth?.claims||{}).filter(r=>r.pass&&(!r.lane||r.lane==='personal')&&r.member===actor&&r.season===srSeasonId&&Number.isInteger(r.tier)&&r.tier>=1&&r.tier<=99);
 if(!old.length||old.every(record=>srAccount().claims[record.tier]))return {ok:true};
 return srPersonalMutate(()=>{srPersonalStore.legacyOwners??={};srPersonalStore.legacyOwners[source]??=srAccountId();for(const record of old)srAccount().claims[record.tier]??={...record,legacy:true};return {ok:true}})
}
function srPersonalTrades(){const rows=new Map();for(const group of Object.values(ghStore.groups))for(const o of group.trading?.orders||[]){if(o.accountUid!==srAccountId()||o.passSeason!==srSeasonId||o.state!=='included'||!Number.isFinite(o.notional)||o.notional<=0)continue;rows.set(o.id,o.notional)}return [...rows.values()].reduce((a,b)=>a+b,0)}
function srVolume(lane){return lane==='personal'?Math.max(srPersonalTrades(),Number(srAccount().sample)||0):spVolumes().guild}
function srClaim(level,lane){return lane==='personal'?srAccount().claims[level]||null:spClaim(level,'guild')}
function srGate(level,lane){if(!['personal','guild'].includes(lane)||!Number.isInteger(level)||level<1||level>99)return 'invalid';if(lane==='guild'&&!ghCan('member'))return 'member';if(srClaim(level,lane))return 'claimed';return srVolume(lane)<spRequirements(level)[lane]?'locked':''}
function srChapter(lane){for(let chapter=0;chapter<10;chapter++){const start=chapter*10+1,end=Math.min(99,start+9);if(Array.from({length:end-start+1},(_,i)=>start+i).some(n=>!srClaim(n,lane)))return {start,end,complete:false}}return {start:91,end:99,complete:true}}
function srRewardLabel(kind){return ({gp:'GP',voucher:gxWord('Credit voucher','泥碼券','クレジット券','크레딧 바우처'),credit:gxWord('Credit voucher','泥碼券','クレジット券','크레딧 바우처'),buffer:gxWord('Liquidation Buffer voucher','爆倉 Buffer 券','清算バッファ券','청산 버퍼 바우처'),fee:gxWord('Fee Discount voucher','手續費折扣券','手数料割引券','수수료 할인 바우처')})[kind]||String(kind)}
function srRewardSummary(record){return record.rewards.map(r=>r.amount+' '+srRewardLabel(r.kind)).join(' + ')}
function srOpen(level,lane){if(lane==='guild')return spOpen(level,'guild');const migrated=srImportLegacy();if(migrated.error)return migrated;const gate=srGate(level,lane);if(gate)return {error:gate};return srPersonalMutate(()=>{const config=spMilestone(level),rarity=spRarity(config.base),rewards=[];for(let i=0;i<config.rolls;i++){const n=spDraw(),kind=n<45?'buffer':n<90?'fee':'credit';rewards.push({kind,amount:1})}if(level%5===0||level===99)rewards.push({kind:'fee',amount:1,bonus:true});for(const r of rewards)srAccount().vouchers[r.kind]+=r.amount;const record={id:'personal:'+srSeasonId+':'+srAccountId()+':'+level,pass:true,lane:'personal',tier:level,member:srAccountId(),season:srSeasonId,at:Date.now(),base:config.base,rarity,rewards};srAccount().claims[level]=record;return {record}})}
function srSample(lane,target=74000){if(lane==='personal'){if(!Number.isFinite(target)||target<0||target>990000)return {error:'invalid'};return srPersonalMutate(()=>{srAccount().sample=Math.max(srAccount().sample,target);return {ok:true}})}return lane==='guild'?spSample('guild'):{error:'invalid'}}
/* Preserve the account association at execution creation, not at reward claim time. */
