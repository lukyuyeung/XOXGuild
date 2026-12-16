const $ = (s) => document.querySelector(s);
const paths = {
  profile: "M12 3a4 4 0 1 0 .01 8A4 4 0 0 0 12 3M3 21a9 7 0 0 1 18 0",
  trade:
    "M6 3h12v6a6 6 0 0 1-12 0V3M6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v6M7 21h10",
  vip: "M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C1 9 5 -3 12 9c7-12 11 0 0 0",
  invite:
    "M15 21a7 7 0 0 0-14 0M8 3a4 4 0 1 0 .01 8A4 4 0 0 0 8 3M19 7v8m-4-4h8",
  rules:
    "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M8 7h8m-8 5h8m-8 5h4",
  back: "M15 5l-7 7 7 7",
  close: "M6 6l12 12m0-12L6 18",
  check: "M4 13l5 5L20 6",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3",
  date: "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18",
  copy: "M8 8h13v13H8zM4 16H3V3h13v1",
};
const actionArt = k => `<img class="actionArt" alt="" src="ui-${k}.webp">`;
const icon = (k) => k==="lock" ? actionArt("lock") : k==="copy" ? actionArt("link") :
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const art = (n = 1, t = 0) =>
  `<i aria-hidden="true" class="art a${n}" style="--h:${[0, 28, -40, 80, 160, 203, 240, 290, 100, 125, 313, 180][t]}deg"></i>`;
const capsule = (series, i) =>
  `<i class="art capsule" style="background-image:url(${series}-${i}.webp)" aria-hidden="true"></i>`;
const vanguard = (i = 0) =>
  i === 0
    ? '<i class="art capsule" style="background-image:url(poster.webp);"></i>'
    : capsule("vip", i);
const invitation = (i) =>
  i === 6 ? '<i class="art capsule bronze"></i>' : capsule("invite", 6 - i);
const pages = {
  profile: "我的檔案",
  trade: "VIP衝刺",
  invite: "邀請衝刺",
  vip: "升級禮遇",
};
const btn = (key, text, c = "") =>
  `<button type="button" class="${c}" data-do="${key}">${text}</button>`;
const dlg = $("dialog");
dlg.id = "overlay";
let page,
  rankPage = 1,
  timer;
const defaults = {
  joined: true,
  // Fixture for the preview account. Production must read eligibility from XOX.
  campaignSignup: "2026-12-22T12:00:00Z",
  claimed: false,
  spent: 0,
  auth: false,
  face: 0,
  name: "Nova Trader",
  history: [],
};
const demo = { ...defaults };
if(fullSample){
  const recent=[[4,0],[6,3]];
  Object.assign(demo,{
    name:"Nova Trader",auth:true,openStats:true,face:3,portraitFrame:6,honor:5,
    vip:8,xp:300000,claimed:true,featured:[5,2,1],
    spent:recent.reduce((sum,[i])=>sum+Number(invitePools[i].cost),0),
    history:recent.map(([i,j])=>invitePools[i].name+"盲盒　−"+invitePools[i].cost+" 分 · "+invitePools[i].items[j].description)
  });
  document.body.classList.add("sample53");
}
try {
  Object.assign(
    demo,
    JSON.parse(
      (campaignSession.xoxStarter === "yes"
        ? campaignLocal.xoxStarterDemo
        : campaignLocal.xoxDemo2) || "{}",
    ),
  );
} catch {}
// Entry is a preview gate. Restoring this document must not restart onboarding.
const reloading =
  performance.getEntriesByType("navigation")[0]?.type === "reload";
if (new URLSearchParams(location.search).has("entry") && !reloading)
  demo.auth = false;
if (demo.auth) {
  demo.joined = true;
  demo.joinedBeforeTrade = true;
}
const save = () => {
  try {
    campaignLocal[first ? "xoxStarterDemo" : "xoxDemo2"] = JSON.stringify(demo);
  } catch {}
};
const fmt = (n) => n.toLocaleString("en-US");
const bar = (n, total) =>
  `<progress value="${n}" max="${total}" aria-label="完成度"></progress>`;
function showcase50(art,caption,main,detail=""){
  return `<section class="scene50"><img src="${art}" alt=""><div><small>${caption}</small><strong>${main}</strong>${detail ? `<span>${detail}</span>`:""}</div></section>`;
}
function modal(title, body) {
  dlg.innerHTML = `<div class="row"><h2 id="title">${title}</h2><button aria-label="關閉" data-do="close">${icon("close")}</button></div>${body}`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  dlg.querySelector("button").focus();
}
function toast(msg) {
  clearTimeout(timer);
  $("[role=status]").textContent = msg;
  timer = setTimeout(() => ($("[role=status]").textContent = ""), 3000);
}
const table = (heads, rows) =>
  `<table><thead><tr>${heads.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const tier = (l) => prizes.tiers.findLastIndex((t) => t.min <= l);
let first, level, xp, target, ready, fills, practice, nextFill;
function calculate() {
  first = demo.starter === true;
  level = demo.vip ?? (first ? (demo.beforeTrade ? 0 : 1) : 8);
  xp = demo.xp ?? (first ? 1000 : 300000);
  target = feeTable[level + 1]?.[0] ?? feeTable[level][0];
  ready = level < 75 && xp >= target;
  fills = first ? (demo.fills ?? Number(xp > 0)) : 48;
  practice = first && level < 2 && !ready;
  nextFill = level === 0 && !xp ? 200 : (target - xp) / 2;
}
calculate();
const points = () => (first && !demo.spent ? 0 : 11);
const available = () => points() - demo.spent;
function milestone() {
  const i = Math.min(unlockedTier(level) + 1, tiers.length - 1);
  return `<button data-do="stylePreview" class="milestone shade${i + 4}"><img alt="" src="${crestFile(i)}"><span><small>VIP ${tiers[i]} · ${level >= tiers[i] ? "已解鎖" : "造型預告"}</small><b>${metals[i]}系列 ›</b><small>封面、頭像框、分享框</small></span></button>`;
}
function vip() {
  const nextIndex = Math.min(tier(level) + 1, prizes.tiers.length - 1),
    next = prizes.tiers[nextIndex];

  return `<aside><section class="next passDock">${particles("snow", 14)}
  ${btn("box" + nextIndex, `${vanguard(nextIndex)}<span><small>VIP ${next.min} 解鎖</small>${next.name[0]} ›</span>`, "dockPrize")}
  </section>${milestone()}</aside>
<section class="ladder"><div class="row holidayHead">${particles("snow", 16)}<h2>聖誕升級禮</h2><div class="arrows52"><button aria-label="上一頁" data-move="-1">‹</button><button aria-label="下一頁" data-move="1">›</button></div>${btn("tiers", "全部檔位 ›", "link")}</div>
<div class="steps" tabindex="0" aria-label="VIP 1 至 75 級獎勵">${Array.from(
    { length: 75 },
    (_, i) => {
      const l = i + 1,
        t = tier(l),
        n = prizes.tiers[t].name;
      if(l>70)return `<div class="step pending50" tabindex="0"><div>VIP <b>${l}</b></div><u></u><span>獎品待確認</span><small class="passStatus">${icon("lock")}</small></div>`;
      const opened = l <= level,
        state = opened ? "已開啟" : "未解鎖";
      return `<div class="step ${l === level ? "current" : l < level ? "past" : ""}" ${l === level ? 'aria-current="step"' : ""}>
<div>VIP <b>${l}</b></div><u></u>
${btn("box" + t, `${vanguard(t)}<span>${n[0]}</span>`, "prize")}
${ready && l === level + 1 ? btn("upgrade", "升級") : l === level && !demo.claimed ? btn("claim", "開箱") : `<small class="passStatus" aria-label="${state}" title="${state}">${icon(opened ? "check" : "lock")}</small>`}</div>`;
    },
  ).join("")}</div>${gallery52()}</section>`;
}
const people = [
  "BlueWave",
  "Orion",
  "Mochi",
  "Skyline",
  "PolarFox",
  "晴空",
  "Frost",
  "NorthStar",
  "Kuma",
  "Ocean",
  "Yuki",
  "Atlas",
  "月光",
  "Luna",
  "Neo",
  "Ivy",
  "Leo",
  "阿森",
  "Zen",
  "Pine",
];
if(fullSample){
  people[3]="NorthernLights_88";
  people[6]="星際交易員 Nova";
  people[9]="OceanCapital";
  people[10]="Skyline Research";
}
const scores = [
  92, 78, 65, 58, 52, 44, 36, 32, 29, 26, 23, 19, 16, 12, 10, 8, 7, 6, 4, 2,
];

const nameHTML = (value = demo.name) =>
  String(value).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const faceURL = (i = demo.face) =>
  i === -1 && demo.photo ? demo.photo : "pfp-" + Math.max(0, i) + ".webp";
const avatar = (i = demo.face) =>
  `<img class="face" src="${faceURL(i)}" alt="">`;
const stat = (a, b) => `<div><small>${a}</small><b>${b}</b></div>`;
const inventory = () =>
  (rewardState.read().receipts || []).filter(
    (r) =>
      r.origin !== "preview" &&
      (r.owner || (r.origin === "new" ? "starter" : "member")) === owner(),
  );
const owner = () => demo.uid || (first ? "starter" : "member");
const activityVolume = () => (first ? fmt(xp / 2) : "150,000");
const xpText =
  "2026/12/21 00:00 至 2027/01/31 23:59（UTC）活動期間，合資格交易可獲雙倍 VIP EXP。";
const honors = [
  ["不佩戴", "隱藏稱號", true],
  ["菜鳥交易員", "VIP 1", level >= 1],
  ["星際領航員", "VIP 5", level >= 5],
  ["極光先鋒", "VIP 16", level >= 16],
  ["巔峰交易員", "VIP 升級衝刺前十", false],
  ["XOXMAS 聖誕星", "活動開戶限定", seasonalCover()],
  ["交易王者", "VIP 升級衝刺冠軍", false],
  ["百強交易員", "VIP 升級衝刺前百", false],
  ["銀穹交易師", "VIP 升級衝刺亞軍", false],
  ["赤曜交易師", "VIP 升級衝刺季軍", false],
  ["千強先鋒", "VIP 升級衝刺前千", false],
  ["邀請王者", "好友邀請衝刺冠軍", false],
  ["銀翼召集者", "好友邀請衝刺亞軍", false],
  ["星火召集者", "好友邀請衝刺季軍", false],
  ["人脈領航員", "好友邀請衝刺前十", false],
  ["連結先鋒", "好友邀請衝刺前二十", false],
  ...[30, 50, 75].map((n) => [titleForVIP[n], "VIP " + n, level >= n]),
];
function awardsFor(inv, r) {
  const top = inv ? [0, 11, 12, 13] : [0, 6, 8, 9];
  return [
    top[r],
    r <= 10 ? (inv ? 14 : 4) : 0,
    inv ? (r <= 20 ? 15 : 0) : r <= 100 ? 7 : 0,
    !inv && r <= 1000 ? 10 : 0,
  ].filter(Boolean);
}
function titleLegend(inv) {
  const levels = inv ? [1, 2, 3, 10, 20] : [1, 2, 3, 10, 100, 1000];
  return `<h3>限定稱號</h3><div class="rankLegend">${levels.map((n) => `<div><b>${n < 4 ? "第 " + n + " 名" : "前 " + fmt(n) + " 名"}</b>${chip(awardsFor(inv, n)[0])}</div>`).join("")}</div><p>按最終排名累積發放，前三名各有專屬稱號。</p>`;
}
function seasonalWindow(dt) {
  return (
    Date.parse(dt) >= Date.parse("2026-12-21T00:00:00Z") &&
    Date.parse(dt) < Date.parse("2027-02-01T00:00:00Z")
  );
}
function seasonalCover() {
  const at = Date.parse(demo.campaignSignup);
  return (
    demo.auth &&
    demo.joined &&
    at >= Date.parse("2026-12-21T00:00:00Z") &&
    at < Date.parse("2027-02-01T00:00:00Z")
  );
}
function frameChoice(k) {
  if (k === "portraitFrame" && demo[k] === 6 && seasonalCover()) return 6;
  const max = unlockedTier(level);
  return Number.isInteger(demo[k]) && demo[k] >= 0 && demo[k] <= max
    ? demo[k]
    : max;
}
function canWear(tab, i) {
  if (tab === 1 && i === 6) return seasonalCover();
  return !tab && i === 4
    ? seasonalCover()
    : (tab ? i : i - 4) <= unlockedTier(level);
}
function currentCover() {
  return seasonalCover() ? 4 : 0;
}
function chooseCover(preview = false) {
  editPlayer(false, preview ? 2 : 1);
}
function worn() {
  if (demo.hideTitle) return 0;
  return honors[demo.honor]?.[2] ? demo.honor : level ? 1 : 0;
}
function particles(kind, count) {
  return (
    '<span aria-hidden="true" class="shower ' +
    kind +
    '">' +
    Array.from(
      { length: count },
      (_, i) =>
        `<i class="${i % 3 ? "powder" : "flake"}" style="left:${(i * 37 + 3) % 98}%;animation-delay:-${(i * 0.71) % 4}s;animation-duration:${2 + (i % 6) * 0.36}s"></i>`,
    ).join("") +
    "</span>"
  );
}
function chip(i) {
  if (!i) return honors[0][0];
  const animated = [5,6,8,9,11,12,13,16,17,18].includes(i);
  return `<span class="engraved plate${i}" style="--face:url(plate-${i}.svg)">${animated ? '<i aria-hidden="true"></i>' : ''}<span>${honors[i][0]}</span></span>`;
}
function launchButton() {
  return btn("upgrade", "升級 VIP " + (level + 1), "levelAction");
}
function rookie() {
  return chip(1);
}
function firstGift() {
  return `<section class="giftTrack">
 ${particles("snow", 12)}
 <button class="giftDetail" data-do="box0" aria-label="查看先鋒盲盒獎品"><i class="fixedPod" aria-hidden="true"></i><small>VIP ${level + 1}　·　升級禮遇</small>
 <strong>先鋒盲盒 × 1　<span>›</span></strong></button>
 <div class="bonusLine">${level === 0 ? "新稱號 " + rookie() : "合約手續費永久減免"}</div>
 </section>${ready ? "" : btn("practice", "模擬成交", "repeatFill")}`;
}
function showLevelPoster(prize) {
  const next = prize.level,
    old = next - 1,
    box = tier(next),
    gift = prizes.tiers[box].name[0],
    metal = tiers.indexOf(next);
  const panel = document.createElement("dialog");
  panel.id = "levelPoster";
  panel.setAttribute("aria-labelledby", "levelHeading");
  panel.innerHTML = `<div class="unbox">
 <div class="unboxArt">${particles("snow", 18)}<img src="gift-art-0.webp" alt="">
 <div><small>XOXMAS　/　LEVEL UP</small>
 <h2 id="levelHeading"><span>VIP ${old}</span><svg viewBox="0 0 48 18" aria-hidden="true"><path stroke="currentColor" stroke-width="2" d="M1 9h44M37 2l8 7-8 7" fill="none"/></svg>VIP ${next}</h2>
 <span>升級成功，永久保留優惠費率</span></div></div>
 <div class="awardRows">
 <div class="newGift"><img src="${box ? "vip-" + box + ".webp" : "poster.webp"}" alt=""><div><small>升級禮物</small><b>${gift}</b></div><b>× 1</b></div>
 ${titleForVIP[next] ? `<div><span>新稱號</span>${next === 1 ? rookie() : `<b>${titleForVIP[next]}</b>`}<small>${next === 1 ? "已佩戴" : "已解鎖"}</small></div>` : ""}
 ${metal > 0 ? `<div><span>${metals[metal]}系列</span><b>封面、頭像框及分享框</b></div>` : ""}
 <div class="feeGrid"><b>合約費率</b><span>VIP ${old}</span><b>VIP ${next}</b>
 ${["Maker", "Taker"].map((label, i) => `<span>${label}</span><span>${feeTable[old][i + 1]}</span><b>${feeTable[next][i + 1]}</b>`).join("")}</div></div>
 <button id="open-now">立即開啟${gift}</button>
 <small class="stashNote">開獎後，請到獎品倉庫確認領取</small></div>`;
  document.body.append(panel);
  panel.oncancel = (e) => e.preventDefault();

  panel.querySelector("button").onclick = () => {
    const current = rewardState.read().pending;
    if (!current || current.id !== prize.id) {
      panel.close();
      panel.remove();
      render();
      if (current) restoreDraw();
      else vault();
      return;
    }
    rewardState.set(current, "opened");
    openReward(panel, current);
  };
  panel.showModal();
  if (prize.stage !== "upgrade") panel.querySelector("button").click();
}
function showExchange(prize) {
  dlg.close();
  const panel = document.createElement("dialog");
  panel.id = "levelPoster";
  panel.oncancel = (e) => e.preventDefault();
  document.body.append(panel);
  panel.showModal();
  openReward(panel, prize);
}
function openReward(panel, prize) {
  panel.className = "drawing";
  panel.removeAttribute("aria-labelledby");
  panel.setAttribute("aria-label", "開啟盲盒");
  const stage = document.createElement("div");
  panel.replaceChildren(stage);
  const root = stage.attachShadow({ mode: "open" });
  root.append($("#drawMarkup").content.cloneNode(true));
  const rail = document.querySelector(".appRail");
  if (rail) root.append(rail.cloneNode(true));
  window.xoxObserve(root);
  runCapsule(root, (action) => {
    panel.close();
    panel.remove();
    if (prize.origin === "vip8") demo.claimed = true;
    render();
    const reward = inventory().find((r) => r.id === prize.id);
    if (action === "share" && reward) shareCard(false, prizeInfo(reward));
    else if (action === "vault") vault();
  });
}
function player() {
  const goal = target;
  const startXP = feeTable[level][0],
    pct =
      level === 75
        ? 100
        : Math.min(
            100,
            Math.round((1000 * (xp - startXP)) / (goal - startXP)) / 10,
          );

  return `<section class="passport"><div class="sideCover scenery shade${currentCover()}"></div>
 <div class="identity"><button class="portrait uniform trim${frameChoice("portraitFrame")}" data-do="openSelf" aria-label="完整交易員檔案">${avatar()}<img class="rim" src="${crestFile(frameChoice("portraitFrame"))}" alt=""></button><div><h2><a class="ownLink" href="#trader/me">${nameHTML()} ›</a></h2><span class="vipChip">VIP ${level}</span> ${ready ? launchButton() : ""} <button class="wear" data-do="titles">${worn() ? chip(worn()) : '<span class="titleChip fx0">選擇稱號 ›</span>'}</button></div></div>
 <div class="lifetime">累積 XP<b>${fmt(xp)}</b></div><div class="row goal"><b>${ready ? "升級已就緒" : level === 75 ? "VIP 75 已達最高級" : "距離 VIP " + (level + 1)}</b>${ready ? "VIP " + (level + 1) : level === 75 ? "" : "尚差 " + fmt((target - xp) / 2) + " USDT 交易量"}</div>
 ${bar(pct, 100)}
 <div class="row xp"><span>${level === 75 ? "最高級" : "本級 " + fmt(xp - startXP) + " / " + fmt(goal - startXP) + " XP · " + pct + "%"}</span><span class="boostWrap"><button class="xpBoost" data-do="fees" aria-describedby="xpDetails">XP ×2</button><span id="xpDetails" role="tooltip">${xpText}</span></span></div>
 <div class="rates"><b>合約費率</b><span>Maker <strong>${feeTable[level][1]}</strong></span><span>Taker <strong>${feeTable[level][2]}</strong></span></div>
 </section>`;
}
function accelerator() {
  return `<button class="accelerate" data-do="affiliate"><small>XOX TRADER ACCELERATOR</small><span>最高 <strong>US$10,000</strong> 交易資金</span><b>探索 XOX Affiliate 計劃　›</b></button>`;
}
function affiliate() {
  const url = document.body.dataset.applicationUrl;
  const benefits = [
    [
      "reach",
      "品牌推廣",
      "與 XOX 團隊策劃推廣活動，讓更多人認識你的交易風格。",
    ],
    ["network", "社群營運", "從內容規劃到社群活動，協助你建立自己的交易社群。"],
    [
      "capital",
      "基金發展",
      "合資格者可洽談由 FOFO（NASDAQ: FOFO）協助籌建基金的方案。合作安排待確認。",
    ],
  ];
  modal(
    "XOX Trader Accelerator",
    `<div class="partner">
<div class="partnerHero"><img src="xox.png" alt="XOX"><small>TRADER ACCELERATOR</small>
<h3>成為 XOX Affiliate</h3><p>最高交易資金</p><strong>US$10,000</strong></div>
<div class="partnerBody">
<p>提交交易成績及社群資料，申請交易資金與團隊支援。實際額度視審核結果而定。</p>
${benefits.map(([art, name, copy]) => `<div class="benefitLine"><img alt="" class="partnerArt" src="accelerator-${art}.webp"><div><h4>${name}</h4><p>${copy}</p></div></div>`).join("")}
</div></div>
${url ? '<a class="partnerApply" target="_blank" rel="noopener noreferrer">提交交易成績　↗</a>' : '<div class="pendingForm">申請表準備中 · 暫未開放申請</div>'}`,
  );
  if (url) dlg.querySelector(".partnerApply").href = url;
}
// Historical series are fixtures for the returning sample account only.
function desktopStats(){
  const collection=honors.map((h,i)=>h[2]&&i?i:0).filter(Boolean);
  return `<section class="history52"><div class="trendHead"><h3>交易表現</h3>${!first?'<span>示意資料</span>':""}</div>
    ${first?`<div class="onboard52"><img src="poster.webp" alt=""><div><small>VIP XP ×2</small><h3>${level===0?"先鋒盲盒":"聖誕升級禮"}</h3>${btn("seePerks","升級禮遇 ›","soft")}</div></div>`:
    '<div class="series52"><button data-line="0">交易量</button><button data-line="1">總回報率</button><button data-line="2">我的排名</button></div><div class="plot52"></div>'}
  </section>
  <section class="show52"><div class="trendHead"><h3>稱號收藏 <small>${collection.length}</small></h3><a href="#trader/me">交易員身份 ›</a></div><div class="case52">${collection.length?[...collection].sort((a,b)=>Number(b===worn())-Number(a===worn())).map(i=>`<button data-emblem="${i}" class="${i===worn()?"active54":""}">${chip(i)}<small>${i===worn()?"已佩戴":i===5?"XOXMAS 26 / 27":"VIP "+({1:1,2:5,3:16,16:30,17:50,18:75}[i]??level)}</small></button>`).join(""):btn("seePerks","升級禮遇 ›","soft")}</div></section>`;
}
function line52(k){
  const host=$(".plot52");
  if(!host)return;
  const series=[[0,18500,38400,51500,72200,110000,128500,150000],[0,1.6,1.1,4.9,3.7,5.6,8.8,8.42],[null,92,78,82,46,34,21,18]][k];
  const scale=[150000,10,100][k], color=["#4a92ff","#25bc91","#b18aff"][k];
  const fmtY=v=>v===null?"—":k===2?"#"+v:k===1?v+"%":fmt(v);
  const x=i=>9+i*96, y=v=>12+178*(k===2?(v-1)/99:1-v/scale);
  const firstIndex=k===2?1:0;
  const curve=series.map((v,i)=>v===null?"":(i===firstIndex?"M":"L")+x(i)+" "+y(v)).join("");
  document.querySelectorAll(".series52 button").forEach((el,j)=>el.setAttribute("aria-pressed",k===j));
  host.style.setProperty("--chart",color);
  host.innerHTML=`<div class="chartHead56"><div class="read52"></div><div class="change56"></div></div>
  <div class="chartBody56"><div class="axis56">${(k===2?[1,25,50,75,100]:[4,3,2,1,0].map(j=>j*scale/4)).map(v=>`<span>${k===0&&v?v/1000+"k":fmtY(v)}</span>`).join("")}</div><svg viewBox="0 0 690 202" preserveAspectRatio="none" aria-hidden="true">
  <defs><linearGradient id="fill52" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${color}" stop-opacity=".32"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
  ${[12,56,101,146,190].map(v=>`<path d="M9 ${v}H681" stroke="currentColor" opacity=".12"/>`).join("")}
  <path d="${curve} V190 H${x(firstIndex)} Z" fill="url(#fill52)"/>
  <path d="${curve}" stroke="${color}" stroke-width="2.5" vector-effect="non-scaling-stroke" fill="none" stroke-linejoin="round"/>
  <path class="guide56" stroke="${color}" stroke-opacity=".65" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>
  ${series.map((v,i)=>v===null?"":`<circle data-point="${i}" cx="${x(i)}" cy="${y(v)}" r="4" fill="${color}"/>`).join("")}</svg></div>
  <div class="dates52">${series.map((v,i)=>`<button aria-label="12/${21+i} · ${fmtY(v)}">12/${21+i}</button>`).join("")}</div>`;
  let selected=7, shown=-1;
  function read(i){
    if(i===shown)return;
    shown=i;
    const diff=i<=firstIndex?null:k===2?series[i-1]-series[i]:series[i]-series[i-1];
    const change=host.querySelector(".change56");
    change.textContent="";
    if(diff!==null){
      const label=document.createElement("span"), delta=document.createElement("b");
      label.textContent="較前一日";
      delta.textContent=(diff>0?"+":"")+(k===1?diff.toFixed(2)+" pp":fmt(diff)+(k===0?" USDT":""));
      delta.dataset.direction=diff<0?"down":"up";
      change.append(label,delta);
    }
    host.querySelector(".guide56").setAttribute("d",`M${x(i)} 12V190`);
    host.querySelectorAll("[data-point]").forEach(dot=>{
      const chosen=Number(dot.dataset.point)===i;
      dot.setAttribute("r",chosen?7:3);
      dot.setAttribute("stroke",chosen?"#fff":"none");
      dot.setAttribute("stroke-width","2");
    });
    host.querySelectorAll(".dates52 button").forEach((b,j)=>b.setAttribute("aria-pressed",i===j));
    host.querySelector(".read52").textContent="12/"+(21+i)+"　"+fmtY(series[i])+(k===0?" USDT":"")}
  read(7);
  host.querySelectorAll("button").forEach((b,i)=>{
    b.onfocus=b.onclick=()=>read(selected=i);
    b.onkeydown=e=>{
      if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
      e.preventDefault();
      const j=e.key==="Home"?0:e.key==="End"?7:Math.max(0,Math.min(7,i+(e.key==="ArrowLeft"?-1:1)));
      host.querySelectorAll("button")[j].focus();
    };
  });
  const plot=host.querySelector("svg");
  plot.onpointermove=e=>{
    const rect=plot.getBoundingClientRect();
    if(rect.width)read(Math.max(0,Math.min(7,Math.round(((e.clientX-rect.left)*690/rect.width-9)/96))));
  };
  plot.onpointerleave=()=>read(selected);
}
function gallery52(i=level>70?-1:Math.max(0,tier(level||1))){
  if(i===-1)return '<section class="preview52" data-series="-1"><div class="trendHead"><h3>VIP 71–75</h3><small>獎品待確認</small></div></section>';
  const t=prizes.tiers[i];
  return `<section class="preview52" data-series="${i}"><div class="trendHead"><h3>${t.name[0]} <small>VIP ${t.min}–${(prizes.tiers[i+1]?.min??71)-1}</small></h3>${btn("box"+i,"可獲獎品 ›","link")}</div>
  <div class="prizes52">${t.items.map(([rank,,,price],j)=>btn("box"+i,`<span>${vipPictures(i,j).map(pic=>`<img src="${pic}" alt="">`).join("")}</span><small>${rank}</small><b>${price}</b><span class="model54">${nameHTML(t.items[j][2])}</span>`)).join("")}</div><small>圖片僅供參考 · 金額為參考價值</small></section>`;
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-line],[data-move]");
  if(!b)return;
  if(b.hasAttribute("data-line"))return line52(Number(b.dataset.line));
  const rail=$(".steps");
  rail.scrollBy({left:Number(b.dataset.move)*rail.clientWidth*.87,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
});

function profile() {
  const n = inventory().filter((r) => !r.claim).length;
  return `<section class="score">${first && level === 0 ? firstGift() : practice ? btn("practice", "模擬成交", "repeatFill") : ""}
 <div class="row"><h2>本期戰績</h2>${btn("card", actionArt("share")+"分享戰績", "soft")}</div>
 <div class="numbers"><div><small>合資格交易量 · USDT</small><strong>${activityVolume()}</strong></div><div><small>總回報率</small><strong>${first ? "—" : "+8.42%"}</strong></div></div>
 <div class="winLine"><span>勝率 <b>${first ? "—" : "62.5%"}</b></span><span>${first ? fills + " 筆交易" : "48 筆交易　30 勝 / 18 負"}</span></div>
 ${first ? "" : '<div class="winMeter"></div>'}</section>
 <section class="myRanks"><div><h2>我的排名</h2><small>預估獎勵</small></div>
 <a href="#trade">VIP衝刺 <b>${first ? "待達標" : "#18"}</b><strong>${first ? "—" : "390 USDT"}</strong></a>
 <a href="#invite">邀請衝刺 <b>${points() ? "#15" : "未上榜"}</b><strong>${points() ? "白金盲盒 ×2" : "—"}</strong></a></section>
 <div class="locker">${milestone()}${btn("vault", actionArt("vault")+"獎品倉庫 <b>" + n + "</b>")}${accelerator()}</div>${desktopStats()}`;
}
const badge = (r) => String(r);
const seasonPool = Math.min(1000000, Math.floor(260000000 / 10000000) * 1000);
const roster = () =>
  Array.from({ length: 100 }, (_, i) => {
    const r = i + 1,
      me = !first && demo.joined && r === 18;
    const name = me
      ? "我 · " + nameHTML()
      : people[i] ||
        ["Nova", "Orion", "Atlas", "Mint", "Pixel", "Comet", "Luna", "Zero"][
          i % 8
        ] +
          (r + 7);
    const volume =
      r <= 3
        ? [82999700, 63000000, 46000000][i]
        : r < 18
          ? (20 - r) ** 3 * 3100 + 150000
          : r === 18
            ? 150000
            : r === 19
              ? 130000
              : 105000 - (r - 20) * 60;
    const share =
      prizes.trade[r <= 5 ? i : r <= 10 ? 5 : r <= 20 ? 6 : r <= 50 ? 7 : 8][1];
    const amount =
      r > 50
        ? "待結算"
        : fmt(Math.round((seasonPool * parseFloat(share)) / 100));
    return {
      r,
      name,
      volume,
      amount,
      me,
      vip: me ? level : Math.max(1, Math.round(23 - i * 0.94)),
    };
  });
let members = roster();
function invitePrize(r) {
  const j = r <= 3 ? r - 1 : r <= 5 ? 3 : r <= 10 ? 4 : 5;
  const [, name, n, commission] = prizes.invite[j];
  return {
    label: name.split("|").pop().trim().replace(/^XOX$/, "XOX ") + "盲盒 ×" + n,
    rate: commission.replace("佣金率 ", ""),
    index: Math.max(0, j - 2),
  };
}
function portal() {
  return `<button class="toHall" data-do="hall" aria-label="前往榮譽榜"><img src="passage.svg" alt=""></button>${hall()}`;
}
// Stable fixture deltas, until two successive server snapshots are available.
function drift(r) {
  const n = [1, -1, 0, 2, -1, -1, 0, 1, -1, 0][(r - 1) % 10];
  return `<span class="delta d${Math.sign(n)}" aria-label="${n > 0 ? "上升" : n < 0 ? "下降" : "持平"}${Math.abs(n)}">${n > 0 ? "▲" + n : n < 0 ? "▼" + -n : "–"}</span>`;
}
// Fixture UID shared by the two leaderboards. Rank is display data only.
let ownUid = demo.uid || "nova";
function participantId(inv, r) {
  if (inv ? r === 15 && points() : members[r - 1]?.me) return ownUid;
  const alias = people[r - 1] || members[r - 1]?.name;
  return "tr-" + encodeURIComponent(alias);
}
function locate(inv, uid) {
  return Array.from({ length: inv ? 20 : 100 }, (_, i) => i + 1).find(
    (r) => participantId(inv, r) === uid,
  );
}
function rankLink(r, label, self=false) {
  return `<button class="rankLink" translate="no" title="${label}" data-member="${r}" data-uid="${participantId(page === "invite", r)}">${self?'<span class="self56"></span>':""}${label}</button>`;
}
function playerRoute() {
  const m = location.hash.match(
    /^#trader\/(me|trade|invite|id)(?:\/([^/]+))?$/,
  );
  if (!m || !demo.auth) return;
  const self = m[1] === "me";
  let inv = m[1] === "invite",
    r = Number(m[2]);
  if (m[1] === "id") {
    inv = history.state?.from === "#invite" || !locate(false, m[2]);
    r = locate(inv, m[2]);
  }
  if (!self && !(Number.isInteger(r) && r >= 1 && r <= (inv ? 20 : 100)))
    return;
  const uid = self ? ownUid : participantId(inv, r),
    mine = uid === ownUid,
    person = members[r - 1],
    paired = !mine && !!locate(!inv, uid);
  const name = mine ? nameHTML() : inv ? people[r - 1] : person.name;
  const open = self || (mine ? demo.openStats === true : r <= 3 || r % 4 !== 2);
  const collected = mine
    ? honors
        .map((h, i) => (h[2] ? i : 0))
        .filter(Boolean)
        .reverse()
    : !open
      ? []
      : [
          ...awardsFor(paired ? false : inv, r),
          ...(paired ? awardsFor(true, r) : []),
          5,
          ...(person.vip >= 16 ? [3] : []),
          ...(person.vip >= 5 ? [2] : []),
          1,
        ];
  return {
    mine: self,
    ownAccount: mine,
    cover: open ? 4 : 0,
    open,
    name,
    inv,
    r,
    collected,
    active: !open ? 0 : mine ? worn() : collected[0],
    vip: mine ? level : person.vip,
    face: mine ? demo.face : ([0, 3, 1, 5][r] ?? r % 6),
    volume: mine ? activityVolume() : fmt(person.volume),
    rate: mine ? (first ? "—" : "62.5%") : 72 - (r % 23) + "%",
    roi: mine
      ? first
        ? "—"
        : "+8.42%"
      : "+" + (20 / (1 + r / 9)).toFixed(2) + "%",
    trade: mine ? (first ? "待達標" : "#18") : inv && !paired ? "—" : "#" + r,
    invite: mine
      ? points()
        ? "#15"
        : "未上榜"
      : inv || paired
        ? "#" + r
        : "—",
  };
}
function traderPage(d, visitor=false) {
  hideCondition();
  const {name,face,vip}=d;
  const mine=d.mine && !visitor;
  const open=visitor ? !!demo.openStats : d.open;
  const visible=k=>open && (mine || !d.ownAccount || demo.visibility?.[k]!==false);
  const active=visible("titles")?d.active:0, collected=visible("titles")?d.collected:[];
  const pins=d.ownAccount?demo.featured||[]:collected.slice(0,3);
  const back =
    history.state?.from || (mine ? "#profile" : d.inv ? "#invite" : "#trade");
  $(".backHome").href = back;
  $("header button").textContent="規則";
  document.body.dataset.page = "trader";
  document.body.classList.add("signed");
  document.title = "交易員檔案 · XOXMAS";
  $("#player").innerHTML = "";
  $("nav").hidden = true;
  $("nav").innerHTML = "";
  const tool = visitor ? '<button id="preview46">返回自己檔案</button>' : mine
    ? '<button id="preview46">訪客預覽</button>'+btn("edit","編輯","glass")
    : `<a href="${back}">返回榮譽榜</a>`;
  const set = [
    ...new Set(
      [...pins,active,...collected].filter(
        (id) => collected.includes(id),
      ),
    ),
  ];
  $("main").innerHTML = `<div class="folio pass46">
 <section class="front46"><div class="arena shade${d.cover}"></div>${particles("snow", 20)}
 <div class="folioTop">${mine?'<a class="home54" href="#profile" aria-label="我的檔案"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg></a>':""}<span>交易員身份</span>${tool}</div>
 <div class="pilot">${open ? `<div class="frameArt">${active === 6 ? `<span class="tokenRain" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => `<img src="token.svg" alt="" style="animation-delay:-${i * 0.43}s">`).join("")}</span>` : ""}${avatar(face)}<img class="wing" src="${crestFile(d.ownAccount ? frameChoice("portraitFrame") : unlockedTier(vip))}" alt=""><b>VIP ${vip}</b></div>` : icon("lock")}
 <h1 translate="no">${name}</h1>
 ${open ? `<div class="seasonIdentity"><span>XOXMAS</span><b>26 / 27</b>${visible("titles")?`<i></i>${collected.length}　已收藏稱號`:""}</div>` : ""}
 ${open ? `<div class="mainHonor">${active ? `<button data-emblem="${active}" class="titlePlate">${chip(active)}</button>` : mine ? btn("titles", "選擇稱號", "glass") : ""}${visible('guild')?'<small>公會　—</small>':''}</div>` : `<p>未公開個人檔案</p>${d.r?`<p>${d.inv ? "好友邀請衝刺" : "VIP 升級衝刺"}　#${d.r}</p>`:""}`}
 </div></section>
 ${open ? `<section class="back46">${profileTabs(d,visible)}
 ${visible("titles") && set.length ? `<div class="collection46">
 <div class="caseHead"><h2>稱號收藏 <small>${set.length}</small></h2>${mine ? btn("titles", "精選展示 ›", "link") : set.length > 6 ? "<small>左右滑動</small>" : ""}</div>
 <div class="trophies gallery44">${Array.from(
   { length: Math.ceil(set.length / 6) },
   (_, j) =>
     `<div class="shelfPage rack44">${set
       .slice(j * 6, j * 6 + 6)
       .map(
         (i) =>
           `<button class="displayPiece" data-pinned="${pins.includes(i)}" data-emblem="${i}" aria-pressed="${active === i}">${chip(i)}</button>`,
       )
       .join("")}</div>`,
 ).join("")}</div>
 ${set.length > 6 ? '<div class="shelfNav"><button aria-label="向左">‹</button><small>1 / ' + Math.ceil(set.length / 6) + '</small><button aria-label="向右">›</button></div>' : ""}
 </div>`:""}
 ${mine ? `<div class="folioActions"><button data-do="privacy46">${demo.openStats ? "已公開" : "僅自己可見"} ›</button>${btn("shareID", actionArt("share")+"分享完整檔案", "shareID")}</div>` : "<small class='caption46'>私人預覽 · 戰績及稱號為示例</small>"}</section>`
     : ""
 }
 </div>`;
  if ($("#preview46")) $("#preview46").onclick=()=>traderPage(d,!visitor);
  document.querySelectorAll(".tabs46 button").forEach(button=>button.onclick=()=>{
    document.querySelectorAll(".tabs46 button").forEach(t=>t.setAttribute("aria-pressed",t===button));
    $(".pane46").innerHTML=profilePane(d,visible,button.dataset.pane);
  });
  const shelf = $(".trophies"),
    nav = $(".shelfNav");
  if (nav) {
    nav.querySelectorAll("button").forEach(
      (b, i) =>
        (b.onclick = () =>
          shelf.scrollBy({
            left: shelf.clientWidth * (i ? 1 : -1),
            behavior: "smooth",
          })),
    );
    shelf.onscroll = () => {
      hideCondition();
      nav.querySelector("small").textContent =
        1 +
        Math.round(shelf.scrollLeft / shelf.clientWidth) +
        " / " +
        Math.ceil(set.length / 6);
    };
  }
}
function hideCondition() {
  document.getElementById("conditionTip")?.remove();
}
function showCondition(el, inspect=false) {
  hideCondition();
  const i = +el.dataset.emblem;
  const tips = [
    "",
    "VIP 升至 1 級",
    "VIP 升至 5 級",
    "VIP 升至 16 級",
    "VIP 升級衝刺結算時名列前十",
    "活動期間經本站開立新帳戶",
    "VIP 升級衝刺結算時獲得冠軍",
    "VIP 升級衝刺結算時名列前百",
  ];
  const tip = document.createElement("div");
  tip.id = "conditionTip";
  tip.role = "tooltip";
  const d = playerRoute(),
    earned = d?.mine ? demo.earned?.[i] : null;
  const date =
    earned ||
    (i === 5 && d?.mine
      ? demo.campaignSignup?.slice(0, 10)
      : [4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].includes(i)
        ? "2027-02-01"
        : d?.mine && !first
          ? "2026-12-24"
          : d?.mine
            ? "待同步"
            : "2026-12-28");
  if(inspect){
    modal("稱號鑑賞", `<section class="vfxStage inspect51"><div class="stageRank">XOXMAS   /   26 — 27</div>
      <button class="stageArt" aria-label="重播特效">${chip(i)}</button>
      <strong>${tips[i] || honors[i][1]}</strong><small class="replayNote">取得日期 ${date}（示例）</small></section>`);
    dlg.querySelector(".stageArt").onclick=e=>{e.currentTarget.innerHTML=chip(i)};
    return;
  }
  tip.innerHTML = `${chip(i)}<div>${tips[i] || honors[i][1]}</div><small>取得日期 ${date}（示例）</small>`;

  document.body.append(tip);
  requestAnimationFrame(() => {
    if (!tip.isConnected) return;
    const rect = el.getBoundingClientRect(),
      wrap = $("main").getBoundingClientRect();
    tip.style.left =
      Math.max(
        wrap.left + 4,
        Math.min(
          wrap.right - tip.offsetWidth - 4,
          rect.x + rect.width / 2 - tip.offsetWidth / 2,
        ),
      ) + "px";
    tip.style.top =
      (rect.y < tip.offsetHeight + 10
        ? rect.bottom + 4
        : rect.top - tip.offsetHeight - 6) + "px";
  });
}
document.addEventListener("pointerover", (e) => {
  const el = e.target.closest("[data-emblem]");
  if (el && e.pointerType === "mouse") showCondition(el);
});
document.addEventListener("pointerout", (e) => {
  const el = e.target.closest("[data-emblem]");
  if (el && e.pointerType === "mouse" && !el.contains(e.relatedTarget))
    hideCondition();
});
document.addEventListener("focusin", (e) => {
  if (e.target.matches("[data-emblem]:focus-visible")) showCondition(e.target);
});
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-emblem]");
  if (el) showCondition(el,el.matches(".displayPiece,.titlePlate,.case52 button"));
  else hideCondition();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideCondition();
});
document.addEventListener("focusout", (e) => {
  if (e.target.matches("[data-emblem]")) hideCondition();
});
window.addEventListener("scroll", hideCondition);
window.addEventListener("hashchange", hideCondition);
function viewPlayer(r) {
  const from = "#" + page;
  history.replaceState({ rankPage, top: scrollY }, "", location.href);
  history.pushState(
    { from },
    "",
    "#trader/id/" + participantId(page === "invite", r),
  );
  render();
  scrollTo(0, 0);
}
document.addEventListener("click", (e) => {
  const member = e.target.closest("[data-member]"),
    gift = e.target.closest("[data-gift]");
  if (member) viewPlayer(+member.dataset.member);
  if (gift) {
    const [title, , body, img] = giftSummary()[+gift.dataset.gift];
    modal(
      title,
      `<div class="giftRead"><img src="${img}" alt=""><p>${body}</p>${btn("close", "返回五大禮遇", "wide")}</div>`,
    );
  }
});
function hall() {
  const inv = page === "invite",
    count = inv ? 2 : 10,
    firstPage = rankPage === 1;
  const selfRank=inv?(points()?15:0):(!first&&demo.joined?18:0);
  const rankSummary = selfRank && rankPage!==Math.ceil(selfRank/10) ?
    `<div class="standing54"><span>我的排名 <b>#${selfRank}</b></span><span>${inv?points()+" 分":activityVolume()+" USDT"}</span><strong>${inv?invitePrize(selfRank).label:members[selfRank-1].amount+" USDT"}</strong></div>`:"";
  const seats = [2, 1, 3]
    .map((r) => {
      const t = members[r - 1],
        gift = invitePrize(r),
        title = awardsFor(inv, r)[0];
      return `<div class="seat place${r}"><div class="halo"><img src="pfp-${[0, 3, 1, 5][r]}.webp" alt=""><i class="medalRim" style="--rim:url(${crestFile(unlockedTier(t.vip))})"></i><b>${r}</b></div>
 <div class="podName">${rankLink(r, t.name)}</div>
 <span class="podLevel">VIP ${t.vip}<span class="podScore53">${inv?scores[r-1]+" 分":fmt(t.volume)+" USDT"}</span></span>
 <div class="plinth"><div class="podReward">${inv ? `<button class="peek" data-preview="${gift.index}">${gift.label}</button>` : `<strong>${t.amount}</strong> <small>USDT</small>`}</div>
 <div class="podTitle">${chip(title)}</div></div></div>`;
    })
    .join("");
  const rows = members
    .slice(firstPage ? 3 : (rankPage - 1) * 10, rankPage * 10)
    .map((t) => {
      const r = t.r,
        mine = inv ? r === 15 && points() > 0 : t.me,
        name = mine ? nameHTML() : inv ? people[r - 1] : t.name,
        volume = mine ? activityVolume() : fmt(t.volume),
        gift = invitePrize(r),
        title = awardsFor(inv, r)[0];
      return `<div role="row" class="contestRow ${mine ? "isSelf" : ""}">
 <div role="cell">${r}${drift(r)}</div><div role="cell" class="who"><span><b>VIP ${mine ? level : t.vip}</b> ${rankLink(r, name, mine)}</span><small class="rankRibbon">${chip(title)}</small></div>
 <div role="cell" class="metric53">${inv ? (mine ? points() : scores[r - 1]) : volume}</div>
 <div role="cell" class="est">${inv ? `<button class="peek" data-preview="${gift.index}">${gift.label}</button><small>佣金 ${gift.rate}</small>` : t.amount}</div></div>`;
    })
    .join("");
  return `<section class="ranking hall ${firstPage ? "podium" : "subpage"}" id="hall" aria-label="${pages[page]}榮譽榜">
 <div class="stage54"><div class="honorHead"><small>${inv ? "INVITATION SPRINT" : "VIP LEVEL-UP SPRINT"} · TOP ${count * 10}</small><h2>${inv ? "邀請榮譽榜" : "榮譽榜"}</h2></div>
 ${firstPage ? `<div class="seats">${seats}</div>` : ""}
 </div><div class="standings" role="table" aria-label="預計獎勵"><div class="contestRow labels" role="row"><div role="columnheader">名次</div><div role="columnheader"><span class="traderLabel53"><b>VIP</b>交易員</span><span class="titleLabel53">預計稱號</span></div><div role="columnheader">${inv ? "邀請積分" : "交易額 (USDT)"}</div><div role="columnheader">${inv ? "預計獎勵" : "預計 USDT"}</div></div>${rows}</div>
 ${rankSummary}<div class="asof">${inv ? "按積分排名 · 無固定 USDT 獎金　" : "升跌比較上期　"}示例 · 12/28 UTC</div><div class="pager"><button data-do="prev" ${firstPage ? "disabled" : ""}>上一頁</button><div class="pages56">${Array.from({length:count},(_,i)=>`<button type="button" data-rank-page="${i+1}" ${i+1===rankPage?'aria-current="page"':""}>${i+1}</button>`).join("")}</div><select aria-label="查看名次" id="jumpRank">${Array.from({ length: count }, (_, i) => `<option value="${i + 1}" ${i + 1 === rankPage ? "selected" : ""}>第 ${10 * i + 1}–${10 * i + 10} 名</option>`).join("")}</select><button data-do="next" ${rankPage === count ? "disabled" : ""}>下一頁</button></div></section>`;
}
document.addEventListener("click",e=>{
  const choice=e.target.closest("[data-rank-page]");
  if(!choice)return;
  const n=Number(choice.dataset.rankPage);
  if(n!==rankPage)turnRank(n);
  document.querySelector(".pages56 [aria-current]")?.focus({preventScroll:true});
});
function turnRank(n) {
  rankPage = Math.max(1, Math.min(page === "invite" ? 2 : 10, n));
  $("#hall").outerHTML = hall();
  if (matchMedia("(min-width:960px)").matches) {
    scrollTo(0, 0);
    return;
  }
  const y =
    $("#hall").getBoundingClientRect().top +
    scrollY -
    $("nav").offsetHeight - (parseFloat(getComputedStyle($("nav")).top)||0) -
    6;
  window.scrollTo({ top: y, behavior: "instant" });
}
new ResizeObserver(() =>
  document.body.style.setProperty("--navHeight", $("nav").offsetHeight + "px"),
).observe($("nav"));
document.addEventListener("change", (e) => {
  if (e.target.id === "jumpRank") turnRank(Number(e.target.value));
});
function trade() {
  const inRank = !first && demo.joined,
    rank = inRank ? "#18" : "待達標",
    earned = inRank ? members[17].amount + " USDT" : "—";
  const hasTrade = first && xp > 0,
    volume = activityVolume();
  const checks = [
    [first ? Number(hasTrade) : 3, 3, "交易日"],
    [first ? fills : 48, 20, "成交筆數"],
    [Number(volume.replaceAll(",", "")) || 0, 100000, "有效量 USDT"],
  ];
  return `<section class="score contest">
  <div class="numbers"><div><small>我的排名</small><strong>${rank}</strong></div><div><small>預估獎金</small><strong>${earned}</strong></div></div>
<div class="qualify">${checks.map(([num, min, label]) => `<div><span><i class="${num >= min ? "pass" : "fail"}" aria-label="${num >= min ? "已達標" : "未達標"}">${icon(num >= min ? "check" : "close")}</i>${label}</span><b>${fmt(num)} / ${fmt(min)}</b></div>`).join("")}</div>
 ${inRank ? `<div class="chase"><span>距第 17 名差 ${fmt(members[16].volume - members[17].volume)} USDT</span>${btn("rankShare", actionArt("share")+"分享排名", "rankShare")}</div>` : ""}</section>
 <button class="festive" data-do="awards">${particles("snow", 28)}<span>VIP 升級衝刺獎池　·　計算方式 ›</span><strong><b class="poolAmount">${fmt(seasonPool)}</b> <small>USDT</small></strong><span>前十可獲限定稱號「巔峰交易員」</span><img class="pine" alt="" src="fast-tree.webp"><img class="present" alt="" src="fast-gift-4.webp"></button>
 ${portal()}`;
}
let referralCode = demo.uid
  ? "XOX-" + demo.uid.slice(0, 8).toUpperCase()
  : "XOXMAS-0826";
let referralLink = new URL("index.html?ref=" + referralCode, location.href)
  .href;
async function copyInvite() {
  const field = $("#inviteURL");
  try {
    await navigator.clipboard.writeText(field.value);
  } catch {
    field.focus();
    field.select();
    field.setSelectionRange(0, field.value.length);
    if (!document.execCommand("copy")) {
      toast("已選取網址，請長按複製");
      return;
    }
  }
  const button = $('[data-do="copyInvite"]');
  if (button) {
    button.textContent = "已複製";
    setTimeout(() => (button.innerHTML = icon("copy") + "複製"), 1800);
  }
}
function sharedInvite(){
 const dest=new URL(referralLink);
 if(document.documentElement.lang==="en")dest.searchParams.set("lang","en");
 return dest.href;
}
addEventListener("xoxlanguage",()=>{const field=$("#inviteURL");if(field)field.value=sharedInvite();});
function invite() {
  const ranked = points() > 0;
  const nextBox = [...invitePools]
    .reverse()
    .find((p) => Number(p.cost) > available());
  return `<section class="score contest referrals">
 <div class="row referralHead"><h2>我的邀請連結</h2><small>邀請碼　${referralCode}</small></div>
 <div class="urlLine"><input id="inviteURL" readonly aria-label="我的邀請連結" value="${nameHTML(sharedInvite())}">${btn("copyInvite", icon("copy") + "複製")}</div>
 <div class="numbers"><div><small>我的排名</small><strong>${ranked ? "#15" : "未上榜"}</strong></div><div><small>預估獎勵</small>${ranked ? '<button class="peek" data-preview="3">白金盲盒 ×2</button>' : "<strong>—</strong>"}</div></div>
 <div class="refStats">${stat("有效邀請", ranked ? "5 人" : "0 人")}${stat("累積積分", points() + " 分")}${stat("可用積分", available() + " 分")}<div class="exchange">${btn("shop", "兌換")}${btn("history", "兌換紀錄 ›", "link")}</div></div>${nextBox ? '<small class="nextHint">再得 ' + (nextBox.cost - available()) + " 分可兌換" + nextBox.name + "盲盒</small>" : ""}</section>
 <button class="festive invites" data-do="awards">${particles("snow", 24)}<span>邀請獎勵　·　名次詳情 ›</span><strong>最高 50% <small>永久佣金</small></strong><span>前 20 名再獲排名盲盒</span><img class="pine" alt="" src="fast-tree.webp"><img alt="" class="present" src="fast-gift-1.webp"></button>
 ${portal()}`;
}
function prizeSheet(title, art, subtitle, list, actions = "") {
  modal(
    title,
    `<div class="unbox"><div class="unboxArt">${particles("snow", 18)}${art}<div><small>${subtitle}</small><b>${title}</b><span>每盒隨機獲得一份</span></div></div><ul>${list}</ul>${actions}</div>`,
  );
}
function previewAtmosphere(grade,index=null) {
  const hero=dlg.querySelector(".unboxArt");
  const layer=document.createElement("aside");
  layer.className="vapour51";
  hero.prepend(layer);
  const stop=Aura.idle(layer,grade,!matchMedia("(prefers-reduced-motion: reduce)").matches,index);
  dlg.addEventListener("close",()=>{stop(false);layer.remove()},{once:true});
}
function vipSheet(i) {
  const tier = prizes.tiers[i],
    max = (prizes.tiers[i + 1]?.min ?? 71) - 1;
  const list = [...tier.items]
    .reverse()
    .map(([rank, , name, value], j) => {
      const art = vipPictures(i,tier.items.length-1-j).map(pic=>`<img alt="" src="${pic}">`).join("");
      return `<li><div>${art}</div><span><small>${rank}</small>${nameHTML(name)}</span><b>${nameHTML(value)}</b></li>`;
    })
    .join("");
  prizeSheet(
    tier.name[0],
    vanguard(i),
    `VIP ${tier.min}–${max} · ${tier.xp} XP 起`,
    list,
    `<small>圖片僅供參考 · 金額為參考價值${i === 11 ? " · VIP 71–75 獎品待確認" : ""}</small>`,
  );
  previewAtmosphere(Math.min(6, Math.round(i/2)+1),i);
}
function previewBox(index, exchange = false) {
  const pool = invitePools[index];
  const images = [
    "iPad Pro",
    "16-inch MacBook Pro M5 Max",
    "iPhone 18 Duo",
    "Apple Watch Ultra",
    "AirPods Max",
    "AirPods Pro",
    "Nintendo Switch 2",
    "Ledger Stax",
    "Ledger Nano X",
  ];
  const list = pool.items
    .map((item) => {
      const art = item.description
        .split(" / ")
        .map((t) => images.indexOf(t))
        .filter((n) => n >= 0)
        .map((n) => `<img src="product-${n}.webp" alt="">`)
        .join("");
      return `<li><div>${art || '<img src="token.svg" alt="">'}</div><span>${nameHTML(item.description)}${item.alternative ? `<small>${nameHTML(item.alternative)}</small>` : ""}</span></li>`;
    })
    .join("");
  const actions =
    exchange && index
      ? (demo.auth && available() >= Number(pool.cost)
          ? btn("buy" + index, "確認兌換 · " + pool.cost + " 分", "wide")
          : `<small>需要 ${pool.cost} 分，目前積分不足</small>`) +
        btn("shop", "返回選擇盲盒", "link wide")
      : "";
  prizeSheet(
    pool.name + "盲盒",
    `<img alt="${pool.name}盲盒外觀" src="flow-${pool.grade}.webp">`,
    index ? "邀請獎勵" : "邀請榜前三名",
    list,
    actions,
  );
  previewAtmosphere(pool.grade);
}
let hold;
function clearHold() {
  clearTimeout(hold);
}
document.addEventListener("pointerdown", (e) => {
  const b = e.target.closest("[data-preview]");
  if (!b) return;
  clearHold();
  hold = setTimeout(() => {
    if (b.isConnected && !dlg.open) previewBox(Number(b.dataset.preview));
  }, 380);
});
for (const type of ["pointercancel", "pointerup", "scroll"])
  document.addEventListener(type, clearHold, true);
document.addEventListener("contextmenu", (e) => {
  if (e.target.closest("[data-preview]")) e.preventDefault();
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-preview]");
  if (b && !dlg.open) previewBox(Number(b.dataset.preview));
});
function giftSummary() {
  return [
    [
      "VIP 永久保級",
      "升級後永久享有優惠費率",
      "即使暫停交易，也保留已達到的 VIP 等級和相應費率。活動期間每 1 USD 合資格交易量可累積 2 VIP XP。",
    ],
    [
      "20% Bonus Credit",
      "入金滿 1,000，最高加送 5,000 USDT",
      "入金 25,000 USDT 即達加成上限。加成只可用作保證金，不可提取。中途提款會按比例扣減。",
    ],
    [
      "10 USDT 體驗金",
      "獨立開倉或搭配本金",
      "可單獨使用，也可搭配自有資金。最多抵扣 10 USDT 虧損或費用。",
    ],
    [
      "5 USDT 體驗券",
      "一張券提供全部開倉保證金",
      "毋須入金，不能加入自有資金。每張券提供固定 5 USDT 開倉保證金。",
    ],
    [
      "XOX Rewind",
      "返還多付手續費差額的 150%",
      "活動期間新開戶並至少升一級。假如由 VIP 0 升至 VIP 7，按期末 VIP 7 費率重算每筆合資格交易。原付 100、重算 80 USDT，返還 20 × 150% ＝ 30 USDT。核實後分階段解鎖。",
    ],
  ].map((a, i) => [
    ...a,
    i === 1 ? "fast-reward-1.webp" : "gift-art-" + i + ".webp",
  ]);
}
function guest() {
  const short = ["永久保級", "20% 入金加成", "10 USDT", "5 USDT", "150% 返還"];
  const caption = [
    "保留優惠費率",
    "最高 5,000 USDT",
    "體驗金",
    "體驗券",
    "手續費差額",
  ];
  return `<dialog id="entryPoster" class="invitation36" aria-label="跨年雙衝刺新戶邀請">
 <div class="winterStage"><button type="button" class="languageButton">EN</button>
 <a class="toHome" href="index.html#home" aria-label="返回首頁"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M10 5l-7 7 7 7M4 12h16"/></svg>返回</a>
 ${particles("snow", 23)}
 <img class="masBrand" src="fast-logo.webp" alt="XOXMAS">
 <h1>跨年雙衝刺</h1><div class="english36">HOLIDAY DOUBLE SPRINT</div>
 <div class="art36"><img class="tree36" src="fast-tree.webp" alt="">${[2, 3, 1, 4].map((i) => `<img class="wrap${i}" alt="" src="fast-gift-${i}.webp">`).join("")}</div>
 <div class="jackpot36"><span>衝刺獎池最高可達</span><strong>1,000,000</strong><b>USDT</b></div>
 </div>
 <div class="inside36">
 <div class="dates36"><b>只限活動期間新開立的 XOX 帳戶參加</b><time>2026.12.21 00:00 — 2027.01.31 23:59 UTC</time></div>
 <div class="ribbon36">聖誕五重禮</div>
 <div class="loot36">${giftSummary()
   .map(
     ([name, brief, , img], i) =>
       `<button aria-label="${name}，${brief}" data-gift="${i}"><img src="fast-perk-${i}.webp" alt=""><span><b>${short[i]}</b><small>${caption[i]}</small></span></button>`,
   )
   .join("")}</div>
 <div class="double36">活動期間 <b>VIP XP ×2</b>　·　開戶即自動參賽</div>
 ${btn("signup", "註冊全新 XOX 帳戶　›", "join36")}
 ${btn("signin", "已在活動期間開戶？登入", "login36")}
 <small class="fine36">私人預覽 · 從 VIP 0 開始，不會建立真實帳戶</small></div></dialog>`;
}
function switchAccount(data) {
  for (const k of Object.keys(demo)) delete demo[k];
  Object.assign(demo, defaults, data);
  calculate();
  rewardState.useAccount(demo);
  ownUid = demo.uid || "nova";
  referralCode = demo.uid
    ? "XOX-" + demo.uid.slice(0, 8).toUpperCase()
    : "XOXMAS-0826";
  referralLink = new URL("index.html?ref=" + referralCode, location.href).href;
  rankPage = 1;

  dlg.close();
  save();
  if (demo.auth && new URLSearchParams(location.search).get("review")==="profile")
    history.replaceState(null,"","#trader/me");
  render();
  scrollTo(0, 0);
  restoreDraw();
}
// Animate the last five units of the confirmed pool, never extrapolate its value.
function revealPool(el) {
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const start = performance.now();
  const steps = Math.min(5,seasonPool);
  function tick(now) {
    if (!el.isConnected) return;
    const delta = Math.min(steps,Math.floor((now-start)/300));
    const amount=fmt(seasonPool-steps+delta);
    if(el.textContent!==amount) el.textContent=amount;
    if(delta<steps) requestAnimationFrame(tick);
  }
  tick(start);
}

function render() {
  calculate();
  members = roster();
  for (const [i, t] of [
    [1, 1],
    [2, 5],
    [3, 16],
    [16, 30],
    [17, 50],
    [18, 75],
  ])
    honors[i][2] = level >= t;
  honors[5][2] = seasonalCover();
  $("#entryPoster")?.close();
  const route = playerRoute();
  if (route) return traderPage(route);
  $(".backHome").href = "index.html#home";
  if (location.hash !== "#" + page) rankPage = history.state?.rankPage || 1;
  page = Object.hasOwn(pages, location.hash.slice(1))
    ? location.hash.slice(1)
    : "profile";
  if (!demo.auth) page = "profile";
  else if (!first) rewardState.examples(owner(), invitePools);
  document.body.dataset.page = page;
  document.body.classList.toggle("signed", !!demo.auth);
  document.title = pages[page] + " · XOXMAS";
  $("#player").innerHTML = demo.auth ? player() : "";
  $("nav").hidden = !demo.auth;
  $("nav").innerHTML = Object.entries(pages)
    .map(
      ([k, n]) =>
        `<a href="#${k}" ${(k === "profile" && inventory().some((r) => !r.claim)) || (k === "vip" && ready) ? 'class="notice"' : ""} ${k === page ? 'aria-current="page"' : ""}>${n}</a>`,
    )
    .join("");
  if(fullSample && demo.auth)$("nav").insertAdjacentHTML("beforeend",'<span class="sampleTag53">示意資料</span>');
  $("header button").innerHTML = "規則";
  $("main").innerHTML = demo.auth
    ? `<div class="grid">${{ profile, vip, trade, invite }[page]()}</div>`
    : guest();
  if(page==="profile" && demo.auth)line52(0);
  revealPool($(".poolAmount"));
  if (!demo.auth) {
    const entry = $("#entryPoster");
    entry.showModal();
    entry.oncancel = () => (location.href = "index.html#home");
  }
  if (page==="vip" && demo.auth && matchMedia("(min-width:960px)").matches){
    const rail=$(".steps"), current=rail.querySelector(".current");
    let timer;
    const updateTier=(row)=>{
      const i=row?.matches(".pending50")?-1:Number(row?.querySelector(".prize")?.dataset.do?.slice(3));
      if(!Number.isInteger(i)||!rail.isConnected)return;
      const old=$(".preview52");
      if(old && i!==Number(old.dataset.series))old.outerHTML=gallery52(i);
      rail.querySelector(".picked54")?.classList.remove("picked54");
      row.classList.add("picked54");
    };
    const edges=()=>{
      if(!rail.isConnected)return;
      $(".arrows52 [data-move='-1']").disabled=rail.scrollLeft<=1;
      $(".arrows52 [data-move='1']").disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1;
    };
    const centerTier=()=>{
      if(!rail.isConnected)return;
      const active=document.activeElement?.closest(".step");
      if(active&&rail.contains(active)){
        const a=active.getBoundingClientRect(), bounds=rail.getBoundingClientRect();
        if(a.left>=bounds.left&&a.right<=bounds.right)return updateTier(active);
      }
      const x=rail.getBoundingClientRect().left+rail.clientWidth/2;
      const row=[...rail.children].find(el=>{
        const r=el.getBoundingClientRect();return r.left-6<=x&&r.right+6>x;
      });
      updateTier(row);
    };
    rail.addEventListener("scroll",()=>{edges();clearTimeout(timer);timer=setTimeout(centerTier,125)},{passive:true});
    rail.addEventListener("focusin",e=>updateTier(e.target.closest(".step")));
    rail.addEventListener("pointerover",e=>{
      if(e.pointerType==="mouse" && e.target.closest(".prize,.pending50"))updateTier(e.target.closest(".step"));
    });
    rail.addEventListener("keydown",e=>{
      if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key)||e.altKey||e.metaKey)return;
      const currentRow=e.target.closest(".step")||rail.querySelector(".picked54")||rail.firstElementChild;
      const next=e.key==="Home"?rail.firstElementChild:e.key==="End"?rail.lastElementChild:
        e.key==="ArrowLeft"?currentRow.previousElementSibling:currentRow.nextElementSibling;
      e.preventDefault();
      if(!next)return;
      (next.querySelector(".prize")||next).focus({preventScroll:true});
      next.scrollIntoView({inline:"nearest",block:"nearest"});
    });
    updateTier(current||rail.firstElementChild);
    if(current)rail.scrollLeft=current.offsetLeft-rail.firstElementChild.offsetLeft-(rail.clientWidth-current.offsetWidth)/2;
    edges();
    const observer=new ResizeObserver(edges);
    observer.observe(rail);
    const watcher=new MutationObserver(()=>{
      if(!rail.isConnected){observer.disconnect();watcher.disconnect();clearTimeout(timer)}
    });
    watcher.observe($("main"),{childList:true});
  } else if (page === "vip" && demo.auth)
    $(".steps").scrollTop =
      $(".step").offsetHeight *
      Math.max(0, level - ($(".steps").clientHeight < 150 ? 1 : 2));
}

function awards(k) {
  if (k === "invite")
    return (
      table(
        ["名次", "排名箱", "永久佣金"],
        prizes.invite.map(([r, n, q, c]) => [
          r,
          n.split("|").pop().trim().replace(/^XOX$/, "XOX ") + "盲盒 ×" + q,
          c.replace("佣金率 ", ""),
        ]),
      ) +
      titleLegend(true) +
      `<p>前 10 名另享官方 X 表揚、公會創建支援及公會戰段位優先資格。第 1–3 名為 Platinum，第 4–10 名為 Diamond。</p>${btn("redeem0", "查看 XOX 盲盒", "soft")}`
    );
  return table(
    ["名次", "個人佔比", "預估 USDT"],
    prizes.trade.map(([r, a, b], i) => [
      i === 8 ? "第 51 名起" : r,
      i === 8 ? "共分 " + b : a,
      i === 8 ? "待結算" : fmt(Math.round((seasonPool * parseFloat(a)) / 100)),
    ]),
  );
}
function rules(
  active = page === "trade"
    ? "pool"
    : page === "invite"
      ? "invite"
      : page === "vip"
        ? "vip"
        : "entry",
) {
  const groups = [
    [
      "entry",
      "參賽資格",
      `<h3>新戶自動參賽</h3><p>活動期間經本網站開立全新 XOX 帳戶可解鎖「XOXMAS 聖誕星」稱號及「XOXMAS 聖誕夜」封面及「聖誕星」頭像框，開戶後的有效交易量計入VIP 升級衝刺。按累積有效量由高到低排名。</p>
 <div class="minimums"><span>活躍交易日<b>3 天</b></span><span>有效成交<b>20 筆</b></span><span>交易量 USDT<b>100,000</b></span></div>
 <p>三項均須達標並通過審核。交易日按 UTC 計，可不連續。同一筆交易符合各自條件時，可同時計入衝榜與邀請積分。</p>${btn("rulepool", "查看獎池計算 ›", "wide")}`,
    ],
    [
      "pool",
      "獎池計算",
      `<h3>衝榜獎池如何累積？</h3><p>全體合資格交易量每滿 10,000,000 USDT，獎池增加 1,000 USDT。由零起算，最高 1,000,000 USDT，未滿一檔不計。</p>
 <div class="formula">示例 · 合資格交易量 260,000,000 USDT<b>26 檔 × 1,000 = 26,000 USDT</b>第 18 名可獲 1.5%<b>26,000 × 1.5% = 390 USDT</b></div>
 <h3>按名次分配</h3>${awards("trade")}
 <p>第 51 名至最後一位合資格者共分 11%，個人比例待確認。榮譽榜只顯示前 100 名。獎池及名次以最終審核為準。</p>
 ${titleLegend(false)}<p>前三名佣金率依序為 40%、35%、30%，另享賽後 12 個月按月度有效量計算的額外 USDT。</p>`,
    ],
    [
      "invite",
      "邀請獎勵",
      `<h3>積分如何計算？</h3><p>好友邀請衝刺按積分排名，交易額僅供參考。排名獎勵為盲盒及佣金率，沒有固定 USDT 獎金。每個 UID 只可歸屬一隊，透過邀請連結綁定隊伍。私人預覽僅模擬邀請關係。邀請人可零交易，只計成功綁定後的合資格交易，直接及第二層受邀人（L1、L2）均計分。</p>
${table(
  ["每名合資格受邀人交易量 (USDT)", "積分"],
  [
    "10 萬至未滿 100 萬",
    "100 萬至未滿 1,000 萬",
    "1,000 萬至未滿 5,000 萬",
    "5,000 萬至未滿 1 億",
    "1 億以上",
  ].map((n, i) => [n, i + 1]),
)}
<p>每人只計最高一檔，未通過審核為 0 分。同分比較所有合資格直邀的完整有效量，不設上限。積分兌換、排名箱與額外福利可疊加。</p><p>受邀人綁定後須達到 3 個活躍交易日、20 筆成交及 100,000 USDT 有效交易量。</p>${awards("invite")}<a class="gallery-link" href="pools.html?from=invite#invite-6">兌換盲盒與獎品 ›</a>`,
    ],
    [
      "vip",
      "升級禮遇",
      `<h3>活動限定 · 雙倍 VIP XP</h3><p>每 1 USD 合資格交易量累積 2 XP。交易量本身不加倍，活動結束後 XP 恢復正常倍率。達標後手動升級、永久保留對應費率，並獲得該級盲盒。開盒後請到獎品倉庫確認領取。</p><a class="gallery-link" href="pools.html?from=vip#vip-0">逐級盲盒與機率 ›</a><h3>XOX Rewind · 150%</h3><p>${prizes.rewind.replace("退回多付的差額", "返還多付差額的 150%")}</p><div class="formula">例如由 VIP 0 升至 VIP 7，按 VIP 7 費率重算後多付 10 USDT。<b>10 × 150% = 15 USDT</b></div>`,
    ],
    [
      "review",
      "審核與派獎",
      `<h3>帳戶及交易審核</h3><p>${prizes.review}</p><p>開獎結果入倉後須再確認申請。私人預覽只保存本機紀錄，不會建立真實帳戶或派獎。</p>`,
    ],
  ];
  modal(
    "活動規則",
    `<div class="guide"><small>2026/12/21 00:00 – 2027/01/31 23:59 UTC</small><div class="guideTabs">${groups.map(([k, n]) => btn("rule" + k, n, k === active ? "chosen" : "")).join("")}</div>${groups.find((g) => g[0] === active)[2]}</div>`,
  );
}
document.addEventListener("click", async (e) => {
  const key = e.target.closest("[data-do]")?.dataset.do;
  if (!key) return;
  if (key.startsWith("rule") && key !== "rules") return rules(key.slice(4));
  if (key.startsWith("face")) {
    dlg
      .querySelectorAll(".faces button")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.do === key));
    return;
  }
  const i = Number(key.match(/\d+/)?.[0] || 0);
  const k = page === "invite" ? page : "trade";
  const box = prizes.boxes[i];
  if (key.startsWith("box")) return vipSheet(i);
  if (key === "copyInvite") return copyInvite();
  if (key.startsWith("redeem")) return previewBox(i, true);
  if (key.startsWith("buy") && demo.auth && i && available() >= +box[1]) {
    const pool = invitePools[i];
    const prize = sampleInvitation(pool);
    if (
      rewardState.read().pending?.origin &&
      rewardState.read().pending.origin !== "preview"
    ) {
      showExchange(rewardState.read().pending);
      return;
    }
    const issued = rewardState.issue(prize.amount, "invite-" + i, "", owner());
    if (issued.id !== rewardState.read().pending?.id)
      return modal("兌換未完成","<p>未能儲存獎品，沒有扣除積分。請開啟瀏覽器儲存功能再試。</p>");
    demo.spent += Number(pool.cost);
    demo.history.unshift(
      pool.name + "盲盒　−" + pool.cost + " 分 · " + prize.description,
    );
    save();
    showExchange(issued);
    return;
  } else
    switch (key) {
      case "prev":
        return turnRank(rankPage - 1);
      case "next":
        return turnRank(rankPage + 1);
      case "hall":
        return turnRank(1);
      case "fees":
        return modal(
          "活動限定 · VIP EXP ×2",
          `<p>${xpText}</p><p>每 1 USD 合資格交易量可累積 2 VIP XP。升級後永久保留對應費率。</p><p>VIP ${level} 現貨費率<br>Maker ${feeTable[level][3]} · Taker ${feeTable[level][4]}</p>`,
        );
      case "titles":
        return editPlayer(true);
      case "affiliate":
        return affiliate();
      case "seePerks":
        dlg.close();location.hash="vip";return;
      case "vault":
        return vault();

      case "openSelf":
        location.hash = "trader/me";
        return;
      case "stylePreview":
        return chooseCover(true);
      case "cover":
        return chooseCover();
      case "shareID":
        return shareCard(false, null, true);
      case "rankShare":
        return shareCard(false, null, false, null, true);
      case "card":
        return shareCard();
      case "signin": {
        let resume = "";
        try {
          if (campaignLocal.xoxStarterDemo)
            resume = btn(
              "resumeStarter",
              "繼續使用上次註冊的帳戶",
              "soft wide",
            );
        } catch {}
        return modal(
          "登入 XOX",
          showcase50("pfp-0.webp","XOXMAS","VIP 8","跨年雙衝刺") +
          "<p>繼續查看預覽帳戶的戰績與獎品。<br>私人試玩，不會建立真實帳戶或下單。</p>" +
            btn("auth", "進入 VIP 8 預覽帳戶", "wide") +
            resume,
        );
      }
      case "practice":
        if (!demo.auth || !practice) return;
        return modal(
          "模擬第 " + (fills + 1) + " 筆成交",
          `${showcase50("poster.webp","合資格交易量",fmt(nextFill)+" USDT","+"+fmt(nextFill*2)+" VIP XP")}<div class="practice"><div class="row"><strong>VIP ${level} → VIP ${level+1}</strong><span>${fmt(xp+nextFill*2)} / ${fmt(target)} XP</span></div>${bar(xp + nextFill * 2, target)}<small>私人試玩 · 不會下單或扣款</small><p>${xp + nextFill * 2 === target ? "達標後按 VIP 等級旁的升級鍵領取先鋒盲盒。" : "再成交 300 USDT 就能升至 VIP 1。"}</p></div>${btn("fill", "確認模擬成交", "wide")}`,
        );
      case "fill":
        if (
          !demo.auth ||
          !practice ||
          !dlg.open ||
          !dlg.querySelector(".practice")
        )
          return;
        dlg.close();
        demo.xp = xp + nextFill * 2;
        demo.fills = fills + 1;
        demo.joinedBeforeTrade = true;
        save();
        render();
        return;
      case "upgrade":
        if (!ready || demo.vip > level || !demo.auth) return;
        demo.vip = level + 1;
        const unlocked = honors.findIndex(
          ([t]) => t === titleForVIP[level + 1],
        );
        if (unlocked > 0)
          (demo.earned ??= {})[unlocked] = new Date()
            .toISOString()
            .slice(0, 10);
        demo.beforeTrade = false;
        demo.claimed = true;
        if (level === 0) {
          demo.hideTitle = false;
          demo.honor = 1;
        }
        const award = rewardState.issue(
          level < 15 ? drawVanguard() : vipPrize(level + 1).amount,
          first ? "new" : "vip" + (level + 1),
          "",
          owner(),
          level + 1,
        );
        if (rewardState.read().pending?.id !== award.id) {
          demo.vip = level;
          return modal(
            "暫時無法儲存升級紀錄",
            "<p>請開啟瀏覽器的網站儲存功能後重試。</p>",
          );
        }
        save();
        showLevelPoster(award);
        return;
      case "resumeStarter":
        campaignSession.xoxStarter = "yes";
        return switchAccount({
          ...JSON.parse(campaignLocal.xoxStarterDemo || "{}"),
          auth: true,
        });
      case "signup": {
        e.preventDefault();
        if (demo.auth || !e.target.isConnected) return;
        let invitedBy = null;
        try {
          invitedBy = campaignSession.xoxRef || null;
        } catch {}
        const user = {
          auth: true,
          starter: true,
          isolated: true,
          uid:
            crypto.randomUUID?.() ||
            Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-"),
          invitedBy,
          beforeTrade: true,
          vip: 0,
          xp: 0,
          fills: 0,
          joinedBeforeTrade: true,
          joined: true,
          claimed: false,
          history: [],
          spent: 0,
        };
        try {
          const prior = JSON.parse(campaignLocal.xoxStarterDemo || "null");
          if (prior?.uid)
            campaignLocal["xoxStarterArchive." + prior.uid] =
              JSON.stringify(prior);
          campaignSession.xoxStarter = "yes";
        } catch {}
        return switchAccount(user);
      }
      case "auth": {
        const user = JSON.parse(campaignLocal.xoxDemo2 || "{}");
        if (!seasonalWindow(user.campaignSignup || defaults.campaignSignup))
          return toast("只限活動期間開立的新帳戶");
        campaignSession.removeItem("xoxStarter");
        return switchAccount({ ...user, auth: true, joined: true });
      }
      case "logout":
        campaignSession.removeItem("xoxStarter");
        return switchAccount({
          ...JSON.parse(campaignLocal.xoxDemo2 || "{}"),
          auth: false,
        });
      case "privacy46":
        editPlayer();
        $("#privacy46").open=true;
        $("#privacy46").scrollIntoView({block:"center"});
        return;
      case "edit":
        return editPlayer();
      case "shop":
        return modal(
          "兌換盲盒",
          `<div class="balance50"><b>${available()} 分</b><span>可用積分</span><small>兌換不影響排名</small></div><div class="shop">${prizes.boxes
            .map(([n, c], j) =>
              j
                ? btn(
                    "redeem" + j,
                    `<img src="invite-${6-j}.webp" alt=""><span>${n}</span><small>${c} 分</small>`,
                    "soft grade50 g"+j+(+c>available()?" short50":""),
                  )
                : "",
            )
            .reverse()
            .join("")}</div><p>點選盲盒預覽獎品。</p>`,
        );

      case "rules":
        return rules();
      case "close":
        return dlg.close();
      case "tiers":
        return modal(
          "獎池檔位",
          prizes.tiers
            .map((t, i) =>
              btn(
                "box" + i,
                `${vanguard(i)}${t.name[0]}<small>VIP ${t.min} 起　›</small>`,
                "tier",
              ),
            )
            .join(""),
        );
      case "claim":
      case "receive":
        if (first || demo.claimed || !demo.auth) return;
        rewardState.issue(drawVanguard(), "vip8", "", owner(), 8);
        showExchange(rewardState.read().pending);
        return;
      case "awards":
        return k === "trade" ? rules("pool") : modal("邀請人榜獎勵", awards(k));
      case "history":
        return modal(
          "兌換紀錄",
          demo.history.length
            ? demo.history.map((s) => {
                const [cost,...item]=s.split(" · ");
                const pool=invitePools.find(b=>cost.startsWith(b.name));
                return `<div class="log50"><img src="invite-${pool?.grade??0}.webp" alt=""><div><small>${nameHTML(cost)}</small><strong>${nameHTML(item.join(" · "))}</strong></div></div>`;
              }).join("") + btn("vault","前往倉庫","wide")
            : showcase50("invite-0.webp","XOXMAS","還沒有兌換紀錄") + btn("shop","兌換盲盒","wide"),
        );

      default:
        return;
    }
  dlg.close();
  save();
  render();
});
$("nav").onclick = (e) => {
  if (!demo.auth) {
    e.preventDefault();
    modal(
      "請先登入",
      "<p>請先註冊或登入活動期間新開的 XOX 帳戶。</p>" +
        btn("signup", "註冊新 XOX 帳戶", "wide") +
        btn("signin", "登入", "soft wide"),
    );
  }
};

document.addEventListener("click", (e) => {
  if (
    document.body.dataset.page === "trader" &&
    history.state?.from &&
    e.target.closest(".backHome,.folioTop a")
  ) {
    e.preventDefault();
    history.back();
  }
});
window.onhashchange = () => {
  const returning = document.body.dataset.page === "trader";
  if (returning && history.state?.rankPage) rankPage = history.state.rankPage;
  dlg.close();
  render();
  if (returning || playerRoute()) {
    scrollTo(0, history.state?.top || 0);
    return;
  }
  scrollTo(0, 0);
};
render();
// A direct sample deep link starts on the standings. Subsequent tab changes keep the usual flow.
if(fullSample && ["trade","invite"].includes(page) && matchMedia("(max-width:959px)").matches){
  const board=$("#hall");
  requestAnimationFrame(()=>{
    if(board?.isConnected)turnRank(rankPage);
  });
}
function restoreDraw() {
  const waiting = rewardState.read().pending;
  if (
    !demo.auth ||
    !waiting ||
    waiting.origin === "preview" ||
    waiting.owner !== owner()
  )
    return;
  if (waiting.level && waiting.origin !== "vip8") showLevelPoster(waiting);
  else showExchange(waiting);
}
restoreDraw();
// A preview URL never creates an account without a tap.
const reviewAction = new URLSearchParams(location.search).get("review");
if (!demo.auth && ["signin","profile"].includes(reviewAction)) {
  document.querySelector('[data-do="signin"]')?.click();
}

function editPlayer(showTitles = false, mode = 0) {
  const set = [
      currentCover(),
      frameChoice("portraitFrame"),
      frameChoice("cardFrame"),
    ],
    saved = set.slice(),
    pins = (demo.featured || []).filter((i) => honors[i]?.[2]);
  let honor = worn();
  let selected = demo.face,
    photo = demo.photo;
  modal(
    "編輯我的檔案",
    `<div class="editor"><div class="editTabs"><button id="facesTab">頭像</button><button data-mode="0">封面</button><button data-mode="1">頭像框</button><button data-mode="2">分享框</button><button id="honorTab">稱號</button></div>
<div id="stylePane" hidden><div class="coverLive"><div class="arena"></div><div class="frameArt"><img class="face" alt=""><img class="wing" alt=""></div><strong></strong></div><div id="realCard"></div><div class="coverGrid"></div><p id="coverHelp"></p></div><div id="facesPane">
 <div class="pickers">${["雪峰", "夜航", "星貓", "琥珀", "聖誕", "極光"].map((n, i) => `<button aria-label="${n}" aria-pressed="${i === selected}" data-pfp="${i}">${avatar(i)}</button>`).join("")}<button data-pfp="-1" aria-label="自訂頭像" aria-pressed="${selected === -1}" ${photo ? "" : "hidden"}><img class="face" alt=""></button></div>
 <label class="upload">上載個人頭像<input type="file" accept="image/jpeg,image/png,image/webp" hidden></label>
 <small id="hint">512 × 512 px · JPG、PNG 或 WebP · 2 MB 以內</small></div>
 <div id="honorPane"><div class="pinBar"><small>精選展示 · 最多 3 個</small>${honors.map(([n, , own], i) => (i && own ? `<button data-pin="${i}" aria-pressed="${pins.includes(i)}">${n}</button>` : "")).join("")}</div><div class="honorList">${honors.map(([title, rule, own], i) => (own ? `<button data-title-id="${i}" aria-pressed="${honor === i}">${chip(i)}</button>` : "")).join("")}</div><small id="honorNote">排名稱號於活動結算後發放</small></div>
 <details id="privacy46"><summary>公開設定</summary><label class="pubOpt"><input id="openStats" type="checkbox" ${demo.openStats ? "checked" : ""}>公開個人檔案</label><fieldset>${profilePrivacy()}</fieldset><small>名稱、排名及榜單數據仍會在排行榜顯示。</small></details>
 <label>用戶名稱<input type="text" maxlength="14" value="${nameHTML()}"></label>
 <button id="saveProfile" class="wide">儲存變更</button>${btn("logout", "登出", "link wide")}</div>`,
  );
  $("#openStats").onchange=()=>$("#privacy46 fieldset").disabled=!$("#openStats").checked;
  $("#openStats").onchange();
  const styleButtons = [...dlg.querySelectorAll("[data-mode]")],
    saveBtn = $("#saveProfile");
  function show(mode) {
    const tab = mode - 1,
      styling = tab >= 0 && tab < 3;
    $("#facesPane").hidden = mode !== 0;
    $("#honorPane").hidden = mode !== 4;
    $("#stylePane").hidden = !styling;
    [$("#facesTab"), ...styleButtons, $("#honorTab")].forEach((x, i) =>
      x.setAttribute("aria-pressed", i === mode),
    );
    set.forEach((v, i) => {
      if (i !== tab && (i === 0 || !canWear(i, v))) set[i] = saved[i];
    });
    saveBtn.disabled = false;
    saveBtn.textContent = "儲存變更";
    if (!styling) return;
    const [c, f, b] = set,
      source = selected === -1 ? photo : faceURL(selected),
      name = $(".editor input[type=text]").value.trim() || demo.name;
    $(".coverLive").hidden = tab === 2;
    $("#realCard").hidden = tab !== 2;
    if (tab === 2) {
      $("#realCard").innerHTML = '<canvas width="1080" height="1080"></canvas>';
      shareCard(false, null, true, {
        canvas: $("#realCard canvas"),
        c,
        f,
        b,
        source,
        name,
        honor,
        pins,
      });
    } else {
      $(".coverLive .arena").className = "arena shade" + c;
      $(".coverLive .face").src = source;
      $(".coverLive .wing").src = crestFile(f);
      $(".coverLive strong").textContent = name;
    }
    const list = tab === 1 ? frameNames : tab ? metals : vistas;
    $(".coverGrid").innerHTML = list
      .map(
        (n, i) =>
          `<button data-cover="${i}" aria-pressed="${set[tab] === i}" class="${canWear(tab, i) ? "" : "tryOn"}">${tab === 0 ? `<span class="scenery shade${i}"></span>` : tab === 2 && !i ? '<span class="blankFrame">—</span>' : `<img src="${tab === 1 ? crestFile(i) : "border" + i + ".svg"}" alt="">`}${tab === 2 && !i ? "無框" : n}${canWear(tab, i) ? "" : icon("lock")}</button>`,
      )
      .join("");
    dlg.querySelectorAll("[data-cover]").forEach(
      (x, i) =>
        (x.onclick = () => {
          set[tab] = i;
          show(mode);
        }),
    );
    const id = set[tab],
      t = tab ? id : id - 4;
    $("#coverHelp").textContent =
      (!tab && id === 4) || (tab === 1 && id === 6)
        ? "活動期間經本站開戶限定"
        : t > 0
          ? "VIP " + tiers[t] + " 解鎖 · " + (tab ? metals[id] : vistas[id])
          : "基本款";
    saveBtn.disabled = !canWear(tab, id);
    if (saveBtn.disabled) saveBtn.textContent = "僅供預覽 · 尚未解鎖";
    if (!tab) {
      $("#coverHelp").textContent =
        "活動期間檔案使用聖誕夜封面，其他款式僅供預覽";
      saveBtn.disabled = id !== saved[0];
      if (saveBtn.disabled) saveBtn.textContent = "僅供預覽";
    }
  }
  function orderPins(){
    dlg.querySelectorAll("[data-pin]").forEach(el=>el.dataset.place=String(pins.indexOf(+el.dataset.pin)+1));
  }
  orderPins();
  dlg.querySelectorAll("[data-pin]").forEach(
    (el) =>
      (el.onclick = () => {
        const i = +el.dataset.pin;
        if (pins.includes(i)) pins.splice(pins.indexOf(i), 1);
        else if (pins.length < 3) pins.push(i);
        else {
          $("#honorNote").textContent = "請先取消一個精選稱號";
          return;
        }
        el.setAttribute("aria-pressed", pins.includes(i));orderPins();
      }),
  );
  styleButtons.forEach((el, i) => (el.onclick = () => show(i + 1)));
  $("#facesTab").onclick = () => show(0);
  $("#honorTab").onclick = () => show(4);
  if (mode === 2) set[1] = Math.min(tiers.length - 1, unlockedTier(level) + 1);
  show(showTitles ? 4 : mode);
  const custom = $('[data-pfp="-1"]');
  if (photo) custom.firstElementChild.src = photo;
  dlg.querySelectorAll("[data-title-id]").forEach(
    (b) =>
      (b.onclick = () => {
        const i = Number(b.dataset.titleId),
          [title, rule, open] = honors[i];
        $("#honorNote").textContent =
          title + " · " + rule + (open ? " · 儲存後生效" : " 解鎖");
        if (!open) return;
        honor = i;
        dlg
          .querySelectorAll("[data-title-id]")
          .forEach((x) => x.setAttribute("aria-pressed", x === b));
      }),
  );
  dlg.querySelectorAll("[data-title-id]").forEach((b) => {
    const explain = () => {
      const [title, rule] = honors[Number(b.dataset.titleId)];
      $("#honorNote").textContent = title + " · " + rule;
    };
    b.onmouseenter = explain;
    b.onfocus = explain;
    b.onmouseleave = () => {
      $("#honorNote").textContent = "排名稱號於活動結算後發放";
    };
  });
  function pick(i) {
    selected = i;
    if (i === -1) {
      custom.hidden = false;
      custom.firstElementChild.src = photo;
    }
    dlg
      .querySelectorAll("[data-pfp]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", Number(b.dataset.pfp) === i),
      );
  }
  dlg
    .querySelectorAll("[data-pfp]")
    .forEach((b) => (b.onclick = () => pick(Number(b.dataset.pfp))));
  $(".upload input").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const hint = $("#hint"),
      button = $("#saveProfile");
    button.disabled = true;
    try {
      if (
        !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 2097152
      )
        throw Error();
      const img = await createImageBitmap(file);
      if (img.width !== 512 || img.height !== 512) {
        img.close();
        throw Error();
      }
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 512;
      canvas.getContext("2d").drawImage(img, 0, 0);
      img.close();
      photo = canvas.toDataURL("image/webp", 0.91);
      pick(-1);
      hint.textContent = "已選擇 512 × 512 px 頭像，儲存後生效";
    } catch {
      hint.textContent = "請選擇 512 × 512 px、2 MB 內的 JPG、PNG 或 WebP";
      e.target.value = "";
    } finally {
      button.disabled = false;
    }
  };
  $("#saveProfile").onclick = () => {
    if (!set.every((i, t) => canWear(t, i))) return;
    const name = $(".editor input[type=text]").value.trim();
    if (!name) {
      show(0);
      $("#hint").textContent = "請輸入用戶名稱";
      return;
    }
    const update = {
      ...demo,
      cover: set[0],
      portraitFrame: set[1],
      cardFrame: set[2],
      featured: pins,
      name,
      openStats: $("#openStats").checked,
      visibility: Object.fromEntries([...dlg.querySelectorAll("[data-visibility]")].map(x=>[x.dataset.visibility,x.checked])),
      face: selected,
      honor,
      hideTitle: !honor,
      photo: selected === -1 ? photo : null,
    };
    try {
      campaignLocal[first ? "xoxStarterDemo" : "xoxDemo2"] =
        JSON.stringify(update);
    } catch {
      $("#hint").textContent = "儲存空間不足，請清理後再試";
      return;
    }
    Object.assign(demo, update);
    dlg.close();
    render();
    toast("已更新個人檔案");
  };
}
function prizeInfo(r) {
  const pool = invitePools[Number(r.origin.split("-")[1])],
    item = pool?.items.find((x) => x.amount === r.amount);
  const vipItem = vipPrize(r.level || 1, r.amount);
  const name = item?.description || vipItem.description;
  const id = [
    "iPad Pro",
    "16-inch MacBook Pro M5 Max",
    "iPhone 18 Duo",
    "Apple Watch Ultra",
    "AirPods Max",
    "AirPods Pro",
    "Nintendo Switch 2",
    "Ledger Stax",
    "Ledger Nano X",
    "Logitech Pebble",
    "Anker",
  ].findIndex((x) => name.startsWith(x));
  return {
    name,
    box: pool?.name || vipItem.box,
    alt: item?.alternative,
    value: r.amount,
    pictures: pool ? null : vipItem.pictures,
    pic: !pool ? vipItem.pic : id < 0 ? "token.svg" : "product-" + id + ".webp",
    date:
      r.date ||
      new Date(parseInt(r.id, 36)).toISOString().slice(0, 16).replace("T", " "),
    source: pool
      ? r.example
        ? "好友邀請衝刺"
        : "邀請積分兌換"
      : "VIP " + (r.level || (r.origin === "vip8" ? 8 : 1)) + " 升級禮",
    example: r.example,
  };
}
function vault() {
  const rewards = inventory();
  const info = prizeInfo;
  modal(
    "獎品倉庫",
    `<div class="vaultHead"><b>${rewards.filter((r) => !r.claim).length} 份待領取</b><small>私人預覽 · 不會真實派發</small></div>
 ${
   rewards
     .map((r, i) => {
       const data = info(r),
         state = r.status ?? (r.claim ? 1 : 0);
       return `<article data-state="${state === 0 ? 0 : state < 3 ? 1 : 2}" class="stored receiptItem"><img src="${data.pic}" alt=""><div><small>${data.box}盲盒 · ${data.date.slice(0, 10)}${r.example ? " · 示例" : ""}</small><b>${nameHTML(data.name)}</b></div>
 <div class="journey">${["待領取", "審核中", "已派發", "已完成"].map((x, j) => `<span class="${j <= state ? "reached" : ""}" ${j === state ? 'aria-current="step"' : ""}>${x}</span>`).join("")}</div>
 <details><summary>獎品紀錄</summary><p>來源　${data.source}<br>獲獎　${data.date} UTC<br>${r.claim ? "申請編號　" + nameHTML(r.ref || r.id) + "<br>申請項目　" + nameHTML(r.claim) + "<br>申請　" + (r.applied || "未記錄") + (r.sent ? "<br>派發　" + r.sent : "") + (r.done ? "<br>完成　" + r.done : "") : "尚未提交領取申請"}</p></details>
 <div class="prizeButtons"><button class="soft" data-prize="${i}">${actionArt("share")}分享</button>${r.claim ? "" : '<button data-take="' + i + '">領取</button>'}</div></article>`;
     })
     .join("") || showcase50("poster.webp","VIP "+(level+1),"暫無獎品","升級後開啟盲盒，獎品會存入這裡。")+btn("seePerks","升級禮遇","wide")
 }`,
  );
  if(!rewards.length)return;
  $(".vaultHead").insertAdjacentHTML(
    "afterend",
    `<div class="vaultTabs">${["全部", "待領取", "處理中", "已完成"].map((x, i) => `<button aria-pressed="${i === 0}">${x}</button>`).join("")}</div><p id="emptyVault" hidden>此分類暫無獎品</p>`,
  );
  const filters = dlg.querySelectorAll(".vaultTabs button");
  filters.forEach(
    (el, i) =>
      (el.onclick = () => {
        filters.forEach((b) => b.setAttribute("aria-pressed", el === b));
        let n = 0;
        dlg.querySelectorAll(".stored").forEach((r) => {
          r.hidden = !!i && +r.dataset.state !== i - 1;
          if (!r.hidden) n++;
        });
        $("#emptyVault").hidden = n > 0 || !rewards.length;
      }),
  );
  dlg
    .querySelectorAll("[data-prize]")
    .forEach(
      (b) =>
        (b.onclick = () => shareCard(false, info(rewards[+b.dataset.prize]))),
    );
  dlg.querySelectorAll("[data-take]").forEach(
    (b) =>
      (b.onclick = () => {
        const r = rewards[Number(b.dataset.take)],
          data = info(r);
        const options = data.pictures?.length===1
          ? [data.name]
          : data.name.split(" / ");
        if (data.alt) options.push(data.alt);
        modal(
          "確認領取",
          `${showcase50(data.pic,data.box+"盲盒",data.name)}${options.map((x, i) => `<label class="option"><input type="radio" name="option" value="${i}" ${i === 0 ? "checked" : ""}> ${x}</label>`).join("")}<p>確認帳戶 · ${nameHTML()}</p><small>此預覽只記錄申請。正式領取須經 XOX 安全驗證。</small><button class="wide" id="confirmClaim">確認申請</button>${btn("vault", "返回倉庫", "link wide")}`,
        );
        $("#confirmClaim").onclick = () => {
          const ok = rewardState.claim(
            r.id,
            owner(),
            options[Number(dlg.querySelector("input:checked").value)],
          );
          render();
          vault();
          if (!ok) $("#title").textContent = "未能重複申請";
          else {
            $(".vaultHead").insertAdjacentHTML("afterend",'<p class="ack50" aria-live="polite">申請已送出，可在處理中查看進度。</p>');
            dlg.querySelectorAll(".vaultTabs button")[2].click();
          }
        };
      }),
  );
}
if (demo.auth && new URLSearchParams(location.search).get("vault") === "1") {
  history.replaceState(null, "", "race.html#profile");
  vault();
}

const requestedPrize = new URLSearchParams(location.search).get("prize");
if (demo.auth && requestedPrize) {
  const r = inventory().find((x) => x.id === requestedPrize);
  history.replaceState(null, "", "race.html#profile");
  if (r)
    window.addEventListener("DOMContentLoaded", () =>
      shareCard(false, prizeInfo(r)),
    );
}
