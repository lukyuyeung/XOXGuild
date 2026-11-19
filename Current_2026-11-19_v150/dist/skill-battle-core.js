/* Versioned local-demo competitive scoring. Raw volume is never multiplied for prizes. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./skill-tree-design-core.js'):root.SkillDesign);if(typeof module==='object'&&module.exports)module.exports=api;else root.SkillBattleCore=api})(typeof window!=='undefined'?window:globalThis,function(Design){
'use strict';const clone=x=>JSON.parse(JSON.stringify(x));
const registry=['BTC','ETH','SOL','NVDA','TSLA','XAU'];
function rules(catalog){return {version:catalog.version,catalog:clone(catalog),products:registry.map(symbol=>({symbol,node:catalog.nodes.find(n=>n.kind==='stock'&&n.name===symbol)?.id||null}))}}
function check(plan,r){if(!plan||plan.version!==r.version||!Number.isInteger(plan.level)||plan.level<1||plan.level>99)return false;return Design.create(r.catalog).validate({level:plan.level,draft:plan.config}).ok}
function planned(config,r){const api=Design.create(r.catalog),allowed=new Set(r.products.filter(p=>p.node).flatMap(p=>[...api.ancestors(p.node),p.node]));return Object.keys(config).filter(id=>!allowed.has(id))}
function freeze(match,plans,r,now=Date.now()){
 if(now<match.startAt)throw Error('not-started');const out={mode:'skill-volume-v1',rules:clone(r),plans:{},lockedAt:match.startAt};
 for(const team of match.teams){const p=plans[team.guildId];if(!check(p,r)||!Number.isFinite(p.at)||p.at>=match.startAt||planned(p.config,r).length)throw Error('invalid-plan');out.plans[team.guildId]=clone(p)}return out;
}
function project(match,orders=[]){const out=clone(match),s=out.scoring;out.scoringErrors=[];if(s?.mode!=='skill-volume-v1')return out;
 if(!s.rules||!s.plans||s.lockedAt!==match.startAt){out.scoringErrors.push('missing-skill-lock');return out}const api=Design.create(s.rules.catalog),seen=new Map();
 for(const t of out.teams){t.battleScore=0;if(t.validVolume!==0||!Array.isArray(t.members)||t.members.some(m=>m.volume!==0)){out.scoringErrors.push('unattributed-baseline');continue}if(!check(s.plans[t.guildId],s.rules)||s.plans[t.guildId].at>=match.startAt||planned(s.plans[t.guildId].config,s.rules).length)out.scoringErrors.push('invalid-skill-plan')}
 for(const o of orders){if(o?.kind!=='weekly'||o.battle!==out.id||o.state!=='included')continue;const evidence=JSON.stringify([o.guildId,o.member,o.market,o.notional,o.at,o.lineupEligible]);if(!o.id||typeof o.id!=='string'){out.scoringErrors.push('invalid-execution');continue}if(seen.has(o.id)){if(seen.get(o.id)!==evidence)out.scoringErrors.push('conflicting-execution');continue}seen.set(o.id,evidence);
 if(!Number.isFinite(o.at)||o.at<out.startAt||o.at>=out.endAt||o.lineupEligible===false)continue;const t=out.teams.find(t=>t.guildId===o.guildId),member=t?.members?.find(m=>m.id===o.member&&m.eligible!==false),p=s.rules.products.find(p=>p.symbol===o.market);if(!member||!p||!Number.isFinite(o.notional)||o.notional<=0||o.notional>1e12){out.scoringErrors.push('invalid-execution');continue}const plan=s.plans[t.guildId];if(!plan)continue;const mult=p.node?api.multiplier(plan.config,p.node):1;if(mult<1||mult>1.070001){out.scoringErrors.push('invalid-multiplier');continue}t.validVolume+=o.notional;member.volume+=o.notional;t.battleScore+=o.notional*mult;
 }for(const t of out.teams)t.battleScore=Math.round(t.battleScore*1e6)/1e6;out.scoringErrors=[...new Set(out.scoringErrors)];return out;
}
/* Exact tree knapsack: shared ancestors and prerequisites are counted once. */
function optimize(catalog,profile,budget){const api=Design.create(catalog),B=Math.max(0,Math.min(99,Math.floor(budget))),weights={};for(const [symbol,weight]of Object.entries(profile)){const n=Object.values(api.nodes).find(n=>n.kind==='stock'&&n.name===symbol);if(n&&Number.isFinite(weight)&&weight>0)for(const id of [...api.ancestors(n.id),n.id])weights[id]=(weights[id]||0)+weight}
 const merge=(a,b)=>{const out=[];for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length&&i+j<=B;j++)if(b[j]){const value=a[i].value+b[j].value;if(!out[i+j]||value>out[i+j].value+1e-12)out[i+j]={value,left:a[i],right:b[j]}}return out};
 function tree(n){const out=[{value:0,id:n.id,rank:0}];if(!weights[n.id])return out;for(let rank=1;rank<=n.ranks&&rank<=B;rank++){let row=[];row[rank]={value:weights[n.id]*n.step*rank,id:n.id,rank};for(const child of api.children(n.id))if(rank>=child.parentRank)row=merge(row,tree(child));for(let i=0;i<row.length;i++)if(row[i]&&(!out[i]||row[i].value>out[i].value+1e-12))out[i]=row[i]}return out}
 let result=[{value:0}];for(const f of api.families)result=merge(result,tree(api.nodes[f.id]));let cost=0;for(let i=1;i<result.length;i++)if(result[i]&&result[i].value>result[cost].value+1e-12)cost=i;const config={};function walk(n){if(!n)return;if(n.rank)config[n.id]=n.rank;walk(n.left);walk(n.right)}walk(result[cost]);return {config,used:cost,bonus:result[cost].value,multipliers:Object.fromEntries(Object.keys(profile).map(symbol=>{const n=Object.values(api.nodes).find(n=>n.kind==='stock'&&n.name===symbol);return [symbol,n?api.multiplier(config,n.id):1]}))};
}
return {registry,rules,check,planned,freeze,project,optimize};
});
