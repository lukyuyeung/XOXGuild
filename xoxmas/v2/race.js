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
const icon = (k) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const art = (n = 1, t = 0) =>
  `<i aria-hidden="true" class="art a${n}" style="--h:${[0, 28, -40, 80, 160, 203, 240, 290, 100, 125, 313, 180][t]}deg"></i>`;
const capsule = (series, i) =>
  `<i class="art capsule" style="background-image:url(${series}-${i}.webp)" aria-hidden="true"></i>`;
const vanguard = (i = 0) =>
  i === 0
    ? '<i class="art capsule" style="background-image:url(poster.webp);border-radius:25%"></i>'
    : capsule("vip", i);
const invitation = (i) =>
  i === 6 ? '<i class="art capsule bronze"></i>' : capsule("invite", 6 - i);
const pages = {
  profile: "我的檔案",
  trade: "衝榜活動",
  invite: "邀請活動",
  vip: "升級禮遇",
};
const btn = (key, text, c = "") =>
  `<button class="${c}" data-do="${key}">${text}</button>`;
const dlg = $("dialog");
let page,
  board = sessionStorage.xoxBoard === "vip" ? "vip" : "trade",
  timer;
const demo = {
  joined: false,
  claimed: false,
  spent: 0,
  auth: false,
  face: 1,
  name: "Nova Trader",
  history: [],
};
try {
  Object.assign(
    demo,
    JSON.parse(
      (sessionStorage.xoxStarter === "yes"
        ? localStorage.xoxStarterDemo
        : localStorage.xoxDemo2) || "{}",
    ),
  );
} catch {}
const save = () => {
  try {
    localStorage[first ? "xoxStarterDemo" : "xoxDemo2"] = JSON.stringify(demo);
  } catch {}
};
const fmt = (n) => n.toLocaleString("en-US");
const bar = (n, total) =>
  `<progress value="${n}" max="${total}" aria-label="完成度"></progress>`;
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
const first = demo.starter === true,
  fresh = first && demo.beforeTrade,
  level = fresh ? 0 : first ? 1 : 8,
  xp = fresh ? 0 : first ? 1000 : 300000,
  target = 350000;
const points = () => (first && !demo.sampleInvite && !demo.spent ? 0 : 11);
const available = () => points() - demo.spent;
const firstTrade = () =>
  `<div class="start-flow">${!demo.joined ? "<small>想參加交易量榜？只有報名後的成交才計入。</small>" + btn("register", "報名個人交易賽", "wide") : "<small>已報名 · 下一筆有效成交會計入交易量榜</small>"}${btn("firstTrade", "模擬首筆成交 · 升至 VIP 1", demo.joined ? "wide" : "soft wide")}</div>`;
function progressLine() {
  if (fresh)
    return (
      '<div class="row"><b>VIP 0</b><em>VIP 1</em></div>' +
      bar(0, 1000) +
      "<p>0 / 1,000 VIP XP · 尚差 500 USD 交易量</p>" +
      firstTrade()
    );

  if (first)
    return (
      '<div class="row"><b>VIP 1</b><em>已達成</em></div>' +
      bar(1000, 1000) +
      "<small>1,000 VIP XP · 首筆合資格成交</small>"
    );
  return progress();
}
function vip() {
  const nextIndex = tier(level) + 1,
    next = prizes.tiers[nextIndex];
  return `<aside><section class="hero">
${vanguard(0)}<span class="tag">✦　活動 XP ×2</span><p>目前等級</p><strong>VIP ${level}</strong>
${progressLine()}</section>
<section class="next"><div class="row"><h2>下一檔獎池</h2>${btn("tiers", "全部檔位 ›", "link")}</div>
<div class="row">${vanguard(nextIndex)}<div><h3>${next.name[0]}</h3><em>VIP ${next.min} 解鎖</em></div>${btn("box" + nextIndex, "預覽", "soft")}</div>
<small>尚欠 ${fmt((Number(next.xp.replaceAll(",", "")) - xp) / 2)} USD 交易量</small></section></aside>
<section class="ladder"><div class="row"><h2>逐級獎勵</h2><em>${fresh ? "升至 VIP 1 可領取" : demo.claimed ? "已領取所有可用獎勵" : "1 份獎勵可領取"}</em></div>
<div class="steps" tabindex="0" aria-label="VIP 1 至 75 級獎勵">${Array.from(
    { length: 75 },
    (_, i) => {
      const l = i + 1,
        t = tier(l),
        n = prizes.tiers[t].name;
      return `<div class="step ${l === level ? "current" : l < level ? "past" : ""}"><div>VIP <b>${l}</b>${l === level ? "<small>目前</small>" : ""}</div><u></u>
${btn("box" + t, `${vanguard(t)}<span>${n[0]}<small>${n[1]} ×1</small></span>`, "prize")}
${l === level && !demo.claimed ? btn("claim", "領取") : `<small>${l <= level ? icon("check") + "已領取" : icon("lock") + "未解鎖"}</small>`}</div>`;
    },
  ).join("")}</div></section>`;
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
const scores = [
  92, 78, 65, 58, 52, 44, 36, 32, 29, 26, 23, 19, 16, 12, 10, 8, 7, 6, 4, 2,
];

const nameHTML = () =>
  demo.name.replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const avatar = (i = demo.face) =>
  `<i class="avatar" style="background-position:${(i * 100) / 3}% center"></i>`;
const profileLine = () =>
  `<div class="identity">${avatar()}<div><h2>${nameHTML()}</h2><em>VIP ${level}</em></div>${btn("edit", "編輯檔案", "soft")}</div>`;
const stat = (a, b) => `<div><small>${a}</small><b>${b}</b></div>`;
const progress = () =>
  `<div class="row"><b>VIP 8</b><em>VIP 9</em></div>${bar(xp, target)}<div class="row"><small>${fmt(xp)} / ${fmt(target)} VIP XP</small><em>85.7%</em></div><p>再交易 <em>25,000 USD</em> 即可升級</p>`;
function profile() {
  const prize = rewardState
    .read()
    .receipts?.find((r) => r.origin === (first ? "new" : "vip8"));
  const entry =
    prize && !fresh
      ? `<div class="row fee">先鋒盲盒 · 已收下<em>參考價值 $${Number(prize.amount).toLocaleString()}</em></div>`
      : "";
  return `<section class="personal">${profileLine()}${progressLine()}<div class="boost"><img src="perk-5.webp" alt=""><b>VIP XP ×2</b><small>2026/12/21 00:00 – 2027/01/31 23:59 UTC</small></div><div class="row fee">VIP ${level} 交易費率<em>待官方費率表</em></div>${entry}</section>
<section class="personal"><div class="row"><h2>活動戰績</h2>${btn("card", "分享戰績 ↗", "soft")}</div>
<div class="stats">${stat("交易量 (USDT)", fresh ? "0" : first ? "500" : "150,000")}${stat("交易總筆數", fresh ? "0" : first ? "1" : "48")}${stat("勝負 · 勝率", first ? "—" : "30 W / 18 L · 62.5%")}${stat("總回報率", first ? "—" : "+8.42%")}${stat("交易量榜排名", demo.joined ? (first ? "待達標" : "第 18 名") : "尚未報名")}${stat("預估獎金", demo.joined && !first ? "390 USDT" : "—")}</div>
${demo.joined || fresh ? '<a class="btn wide" href="#trade">查看衝榜活動 ›</a>' : btn("register", "報名個人交易賽", "wide")}
${btn("logout", "登出示範帳戶", "link wide")}</section>`;
}
const badge = (r) =>
  r <= 3
    ? `<i aria-label="第 ${r} 名" class="award" style="background-position:${(r - 1) * 50}% center"></i>`
    : r <= 10
      ? `<b class="toprank">${String(r).padStart(2, "0")}</b>`
      : r;
function ranks(k) {
  const inv = k === "invite",
    v = k === "vip";
  const rows = people.map((n, i) => {
    const r = i + 1,
      me = inv
        ? points() > 0 && r === 15
        : !first && (v ? r === 20 : demo.joined && r === 18);
    const who = me ? `<em>${nameHTML()}</em>` : n;
    if (inv) {
      const row = r <= 3 ? r - 1 : r <= 5 ? 3 : r <= 10 ? 4 : 5;
      const [, name, qty] = prizes.invite[row],
        index = Math.max(0, row - 2);
      return [
        badge(r),
        who,
        (r === 15 ? 11 : scores[i]) + " 分",
        `<a class="rank-gift" href="pools.html?from=${page}#invite-${index}"><img src="invite-${6 - index}.webp" alt="">${name.split("|").pop().trim()} ×${qty} ›</a>`,
      ];
    }
    const pct = parseFloat(
      prizes[k][
        v ? Math.min(10, i) : Math.min(6, i < 5 ? i : i < 10 ? 5 : 6)
      ][1],
    );
    const volume = v
      ? i === 19
        ? 150000
        : (21 - i) ** 3 * 3100 + 150000
      : i < 17
        ? (19 - i) ** 3 * 3100 + 150000
        : [150000, 130000, 105000][i - 17];
    return [
      badge(r),
      `<b>VIP ${me ? 8 : Math.max(5, (v ? 27 : 23) - i)}</b><small>${who}</small>`,
      fmt(volume),
      fmt(Math.round(((v ? 36000 : 26000) * pct) / 100)),
    ];
  });
  return `<section class="ranking"><div class="row"><h2>${inv ? "邀請人榜" : "排行榜"}</h2>${btn("awards", "名次獎勵 ›", "link")}</div>

${table(inv ? ["排名", "邀請人", "累積積分", "排名獎勵"] : ["排名", "VIP 等級", "交易量 (USDT)", "預估 (USDT)"], rows)}</section>`;
}
function trade() {
  const isVIP = board === "vip";
  const inRank = !first && (isVIP || demo.joined);
  const rank = inRank
    ? isVIP
      ? "#20"
      : "#18"
    : isVIP
      ? "未入前 20"
      : demo.joined
        ? "待達標"
        : "未報名";
  const earned = inRank ? (isVIP ? "144" : "390") + " USDT" : "—";
  const hasTrade = first && !fresh && demo.joinedBeforeTrade;
  const volume = !demo.joined
    ? "—"
    : first
      ? hasTrade
        ? "500"
        : "0"
      : "150,000";
  const qualification = isVIP
    ? "<p>新戶自動參加，按 VIP 等級排名，同級比較有效交易量。雙倍 XP 僅用於升級。</p>"
    : !demo.joined
      ? "<p>報名後的成交才計入交易量榜。VIP 榜自動參加。</p>" +
        btn("register", "報名個人交易賽", "wide")
      : '<details class="qual" ' +
        (first ? "open" : "") +
        "><summary>" +
        (first ? "查看達標進度" : "已達三項門檻 · 查看資格") +
        "</summary><p>活躍日 " +
        (first ? Number(hasTrade) : 3) +
        " / 3 天（UTC）　成交 " +
        (first ? Number(hasTrade) : 48) +
        " / 20 筆<br>有效交易量 " +
        volume +
        " / 100,000 USDT<br>僅計報名後成交，最終資格須經審核。</p></details>";
  return `<section class="summary"><div class="tabs">${["trade", "vip"].map((n, i) => btn(n + "Rank", ["交易量榜", "VIP 榜"][i], n === board ? "active" : "")).join("")}</div>${profileLine()}<div class="stats">${stat(isVIP ? "VIP 排名" : "交易量排名", rank)}${stat(isVIP ? "VIP XP" : "有效量 (USDT)", isVIP ? fmt(xp) : volume)}${stat("預估獎金", earned)}</div>
  ${inRank ? '<div class="row track"><b>' + (isVIP ? "第 19 名為 VIP 9" : "距第 17 名差 24,800 USDT") + "</b>" + btn("locate", "我的名次 ↓", "link") + "</div>" : ""}
  ${qualification}</section>
<div class="row pool">示範${isVIP ? " VIP " : "個人交易"}獎池 <b>${isVIP ? "36,000" : "26,000"} USDT</b></div>${ranks(board)}`;
}
function invite() {
  return `<section class="summary"><div class="row"><div><small>可用邀請積分</small><strong>${available()} 分</strong></div>${btn("shop", "兌換盲盒")}</div>
  <div class="stats">${stat("邀請排名", points() ? "#15" : "未上榜")}${stat("累積積分", points() + " 分")}${stat("有效邀請", points() ? "5 人" : "0 人")}</div>
  ${points() ? '<div class="row track"><a href="pools.html?from=invite#invite-3">預估獎勵 · 白金盲盒 ×2 ›</a>' + btn("locate", "我的名次 ↓", "link") + "</div>" : "<p>好友達標後才計分。</p>" + btn("sampleInvite", "載入邀請示範 · 5 人 / 11 分", "soft wide")}
  <small>兌換只扣可用分，排名按累積積分計算。</small>
  <div class="row">${btn("share", "邀請好友", "soft")}${btn("history", "兌換紀錄 ›", "link")}</div></section><a href="collection.html" class="pool-access">邀請 Capsule 圖鑑 <small>七款盲盒 ›</small></a>${ranks("invite")}`;
}
function guest() {
  return `<section class="guest">${art(0)}<h2>加入 XOXMAS 跨年活動</h2><p>請先註冊新的 XOX 帳戶。活動期間已開戶的交易者可直接登入。</p>
${btn("signup", "註冊新 XOX 帳戶", "wide")}${btn("signin", "已有活動新戶？登入", "soft wide")}
<a href="design.html" class="gallery-link">查看 Capsule 與禮物圖鑑 ›</a><small>互動預覽 · 僅使用示範帳戶，無需提供密碼</small></section>`;
}

function render() {
  page = Object.hasOwn(pages, location.hash.slice(1))
    ? location.hash.slice(1)
    : "profile";
  if (!demo.auth) page = "profile";
  document.body.dataset.page = page;
  document.title = pages[page] + " · XOXMAS";
  $("nav").innerHTML = Object.entries(pages)
    .map(
      ([k, n]) =>
        `<a href="#${k}" ${k === page ? 'aria-current="page"' : ""}>${icon(k)}${n}</a>`,
    )
    .join("");
  $("header button").innerHTML = icon("rules") + "活動規則";
  $("main").innerHTML =
    `<div class="heading"><a aria-label="返回首頁" href="index.html#home">${icon("back")}</a><h1>${pages[page]}</h1><span>${icon("date")}2026.12.21 — 2027.01.31</span></div>
<a class="pool-access" href="pools.html?from=${page}#${page === "invite" ? "invite-6" : page === "trade" ? board + "-rank" : "vip-0"}">預覽獎池　› <small>名次獎勵・盲盒機率</small></a><div class="grid">${demo.auth ? { profile, vip, trade, invite }[page]() : guest()}</div><footer><span>示範帳戶 · 排名及獎勵僅供預覽</span></footer>`;
  if (page === "vip" && demo.auth)
    $(".steps").scrollTop = $(".step").offsetHeight * Math.max(0, level - 2);
}

function awards(k) {
  if (k === "invite")
    return (
      table(
        ["名次", "排名箱", "永久佣金"],
        prizes.invite.map(([r, n, q, c]) => [
          r,
          n.split("|").pop() + " ×" + q,
          c.replace("佣金率 ", ""),
        ]),
      ) +
      `<p>前 10 名另享官方 X 表揚、公會創建支援及公會戰段位優先資格。第 1–3 名為 Platinum，第 4–10 名為 Diamond。</p>${btn("redeem0", "查看 XOX 排名箱", "soft")}`
    );
  return (
    `<p>${k === "vip" ? "保底 10,000 USDT。按最高核實 VIP 等級排名，同級比較實際合資格交易量。" : "獎池從零起算，無保底。按報名後累積有效交易量排名。"}每滿 1,000 萬 USDT 解鎖 1,000 USDT，獎池上限 1,000,000 USDT。${k === "vip" ? "99 億 USDT 達上限。" : "原表的封頂交易量與級距計算不符，待確認。"}</p>` +
    table(["名次", "每人", "組別合計"], prizes[k]) +
    `<p>前 10 名獲限定稱號。${k === "vip" ? "前 10 名另享賽後 12 個月交易量獎勵，單月 500 萬 USDT 可獲 100 USDT，2,000 萬可獲 2,000 USDT。" : "前三名佣金率依序為 40%、35%、30%，另享賽後 12 個月按月度有效量計算的額外 USDT。"}</p>`
  );
}
function rules() {
  modal(
    "活動規則",
    `<p>2026/12/21 00:00 至 2027/01/31 23:59（UTC）</p>
<p>限活動期間開戶的 XOX 新用戶。符合各賽規則的同一筆成交可同時計入兩賽。個人賽自報名後、受邀人自入隊後均須累積 3 個活躍交易日、20 筆有效成交、100,000 USDT 有效交易量並通過審核。交易日按 UTC 計，可不連續。</p>` +
      Object.entries(pages)
        .slice(1)
        .map(
          ([k, n]) =>
            `<details ${page === k ? "open" : ""}><summary>${n}</summary>${
              {
                trade: "<p>全賽期可報名，自報名成功起計算個人賽成績。</p>",
                vip: `<p>新戶自動參加，從第一筆合資格成交起，每 1 USD 合資格交易量永久累積 2 VIP XP。每升一級可領一個盲盒。活動結束後恢復正常倍率，實際交易量不加倍。</p><h3>XOX Rewind</h3><p>${prizes.rewind.replace("退回多付的差額", "按多付手續費差額的 150% 返還")}</p>`,
                invite: `<p>依原表，每個 UID 只屬一隊，可開隊或受邀入隊。此版只示範邀請人榜，不會建立隊伍。邀請人可零交易，只計成功入隊後的合資格交易，直接及第二層受邀人（L1、L2）均計分。</p>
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
<p>每人只計最高一檔，未通過審核為 0 分。同分比較所有合資格直邀的完整有效量，不設上限。積分兌換、排名箱與額外福利可疊加。</p>`,
              }[k]
            }${awards(k)}</details>`,
        )
        .join("") +
      `<p>${prizes.review}</p><small>本頁為前端示範，不會實際報名、入隊或派獎。</small>`,
  );
}
document.addEventListener("click", async (e) => {
  const key = e.target.closest("[data-do]")?.dataset.do;
  if (!key) return;
  if (key.startsWith("face")) {
    dlg
      .querySelectorAll(".faces button")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.do === key));
    return;
  }
  const i = Number(key.match(/\d+/)?.[0] || 0);
  const k = page === "invite" ? page : board;
  const box = prizes.boxes[i];
  if (key.startsWith("box")) {
    const t = prizes.tiers[i];
    return modal(
      t.name[0],
      `${vanguard(i)}<center>${t.name[1]} · VIP ${t.min}–${(prizes.tiers[i + 1]?.min || 76) - 1}</center>${i === 11 ? "<small>VIP 71–75 適用範圍待確認</small>" : ""}<p>解鎖門檻 ${t.xp} VIP XP</p>` +
        table(
          ["獎品", "機率"],
          t.items.map(([, p, n, v]) => [n + " " + v, p]),
        ) +
        `<a class="gallery-link" href="pools.html?from=${page}#vip-${i}">完整獎池預覽 ›</a>` +
        btn("tiers", "全部檔位", "soft wide"),
    );
  }
  if (key.startsWith("redeem"))
    return modal(
      box[0] + "盲盒",
      invitation(i) +
        `<a class="gallery-link" href="pools.html?from=${page}#invite-${i}">完整獎池預覽 ›</a>` +
        box[2]
          .split("\n")
          .map((s) => `<p>${s}</p>`)
          .join("") +
        (i
          ? demo.auth && available() >= +box[1]
            ? btn("buy" + i, `確認兌換 · ${box[1]} 分`, "wide")
            : `<small>需要 ${box[1]} 分，目前積分不足</small>`
          : "<small>邀請榜前三名專屬</small>") +
        (i ? btn("shop", "返回選擇盲盒", "link wide") : ""),
    );
  if (key.startsWith("buy") && demo.auth && i && available() >= +box[1]) {
    const pool = invitePools[i];
    const prize = sampleInvitation(pool);
    if (
      rewardState.read().pending?.origin &&
      rewardState.read().pending.origin !== "preview"
    ) {
      location.replace("reveal.html");
      return;
    }
    rewardState.issue(prize.amount, "invite-" + i);
    demo.spent += Number(pool.cost);
    demo.history.unshift(
      pool.name + "盲盒　−" + pool.cost + " 分 · 示範 " + prize.description,
    );
    save();
    location.replace("reveal.html");
    return;
  } else
    switch (key) {
      case "locate": {
        const row = $(".ranking tr:has(em)");
        if (row) row.scrollIntoView({ block: "center", behavior: "instant" });
        return;
      }
      case "sampleInvite":
        demo.sampleInvite = true;
        break;
      case "card":
        return shareCard();
      case "signup":
      case "signin":
        return modal(
          key === "signup" ? "註冊新 XOX 帳戶" : "登入 XOX",
          `<p>正式版將由 XOX 驗證活動期間新開戶的 UID。這裡只載入本機範例，不會建立真實帳戶。</p>${btn(key === "signup" ? "startVIP" : "auth", key === "signup" ? "建立示範新戶 · 進入我的檔案" : "使用示範帳戶體驗", "wide")}`,
        );
      case "firstTrade":
        if (!fresh) return;
        demo.beforeTrade = false;
        demo.claimed = true;
        save();
        rewardState.issue(19, "new");
        location.replace("reveal.html");
        return;
      case "startVIP":
        sessionStorage.xoxBoard = "trade";
        sessionStorage.xoxStarter = "yes";
        localStorage.xoxStarterDemo = JSON.stringify({
          auth: true,
          starter: true,
          beforeTrade: true,
          joined: false,
          claimed: false,
          name: "Nova Trader",
          face: 1,
          history: [],
          spent: 0,
        });
        history.replaceState(null, "", "race.html#profile");
        location.reload();
        return;
      case "auth":
        demo.auth = true;
        location.hash = "profile";
        break;
      case "logout":
        sessionStorage.xoxBoard = board = "trade";
        if (first) {
          sessionStorage.removeItem("xoxStarter");
          const other = JSON.parse(localStorage.xoxDemo2 || "{}");
          other.auth = false;
          localStorage.xoxDemo2 = JSON.stringify(other);
          history.replaceState(null, "", "race.html#profile");
          location.reload();
          return;
        }
        demo.auth = false;
        break;
      case "edit":
        return modal(
          "編輯我的檔案",
          `<p>選擇頭像</p><div class="faces">${[0, 1, 2, 3].map((n) => `<button data-do="face${n}" aria-label="頭像 ${n + 1}" aria-pressed="${n === demo.face}">${avatar(n)}</button>`).join("")}</div><label>用戶名稱<input maxlength="14" value="${nameHTML()}"></label>${btn("save", "儲存", "wide")}`,
        );
      case "save": {
        let input = dlg.querySelector("input");
        if (!input.value.trim()) {
          input.focus();
          return;
        }
        demo.name = input.value.trim();
        demo.face = Number(
          dlg.querySelector("[aria-pressed=true]").dataset.do.slice(-1),
        );
        break;
      }
      case "shop":
        return modal(
          "兌換盲盒",
          `<p>可用 ${available()} 分 · 兌換不影響排名</p><div class="shop">${prizes.boxes
            .map(([n, c], j) =>
              j
                ? btn(
                    "redeem" + j,
                    `${invitation(j)}${n}<small>${c} 分</small>`,
                    "soft",
                  )
                : "",
            )
            .reverse()
            .join("")}</div><p>點選盲盒預覽獎品及機率。</p>`,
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
        rewardState.issue(19, "vip8");
        location.replace("reveal.html");
        return;
      case "tradeRank":
      case "vipRank":
        board = key.replace("Rank", "");
        sessionStorage.xoxBoard = board;
        break;
      case "awards":
        return modal(
          { vip: "VIP 榜", trade: "交易量榜", invite: "邀請人榜" }[k] + "獎勵",
          awards(k),
        );
      case "register":
        return modal(
          "個人交易競賽",
          "<p>僅限活動期間開戶的新用戶。自成功報名後開始累積有效交易量。示範報名後會載入樣本戰績。</p>" +
            btn("join", "確認示範報名", "wide"),
        );
      case "join":
        sessionStorage.xoxBoard = board = "trade";
        demo.joinedBeforeTrade = !!fresh;
        demo.joined = true;
        toast("已報名，從現在起計算有效成交");
        break;
      case "history":
        return modal(
          "兌換紀錄",
          demo.history.length
            ? demo.history.map((s) => `<p>${s}</p>`).join("")
            : "<p>還沒有兌換紀錄</p>",
        );
      case "share":
        return modal(
          "邀請好友",
          `<p>示範邀請碼，尚未連接正式邀請服務。</p><div class="row"><code>XOXMAS-0826</code>${btn("copy", icon("copy") + "複製邀請碼")}</div>`,
        );
      case "copy":
        try {
          await navigator.clipboard.writeText("XOXMAS-0826");
          e.target.closest("button").textContent = "已複製";
        } catch {
          getSelection().selectAllChildren($("code"));
          e.target.closest("button").textContent = "請手動複製";
        }
        return;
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
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});
window.onhashchange = () => {
  dlg.close();
  render();
  scrollTo(0, 0);
};
render();
// Review links open the same confirmation dialogs as the public entry buttons.
const reviewAction = new URLSearchParams(location.search).get("review");
if (!demo.auth && ["signup", "signin"].includes(reviewAction)) {
  document.querySelector('[data-do="' + reviewAction + '"]')?.click();
}
