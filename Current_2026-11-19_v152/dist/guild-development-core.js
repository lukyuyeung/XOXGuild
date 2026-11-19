/* Pure progression policy; no ledger, reward or network writes. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GuildDevelopment=api})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const milestones=[1,10,25,50,75,99],slots=level=>3+milestones.slice(1).filter(n=>level>=n).length;
function level(events){return Math.min(99,1+Math.floor(Object.values(events||{}).reduce((s,e)=>s+(Number.isFinite(e.value)&&e.value>0?e.value:0),0)/500))}
function programme(level,week){const pool=['consistency'];if(level>=10)pool.push('guild-battle');if(level>=25)pool.push('focus-equities');if(level>=50)pool.push('focus-gold');return {daily:['checkin','volume','pairs'],weekly:['sprint','active',pool[Math.abs(Math.floor(week))%pool.length]],arena:['arena-play','arena-squad','arena-rwa']}}
function progress(orders,{start,end,members,symbol}){const allowed=new Set(members),seen=new Set(),values={};for(const o of orders||[]){if(typeof o.id!=='string'||seen.has(o.id)||o.state!=='included'||!allowed.has(o.member)||!Number.isFinite(o.at)||o.at<start||o.at>=end||!Number.isFinite(o.notional)||o.notional<=0||String(o.market||'').split(/[\/:-]/)[0].toUpperCase()!==symbol)continue;seen.add(o.id);values[o.member]=(values[o.member]||0)+o.notional}return values}
return {milestones,slots,level,programme,progress};});
