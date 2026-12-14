const $ = (s) => document.querySelector(s);
const paths = {
  trade: "M4 20v-6m7 6V9m7 11V4M2 9l6-5 4 1 5-4",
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
const pages = { trade: "我的戰績", vip: "升級禮遇", invite: "邀請活動" };
const btn = (key, text, c = "") =>
  `<button class="${c}" data-do="${key}">${text}</button>`;
const dlg = $("dialog");
let page,
  board = "trade",
  timer;
const demo = {
  joined: false,
  claimed: false,
  spent: 0,
  team: false,
  history: [],
};
try {
  Object.assign(demo, JSON.parse(localStorage.xoxDemo1 || "{}"));
} catch {}
const save = () => {
  try {
    localStorage.xoxDemo1 = JSON.stringify(demo);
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
const level = 8,
  xp = 300000,
  target = 350000;
function vip() {
  const next = prizes.tiers[tier(level) + 1];
  return `<aside><section class="hero">
${art()}<span class="tag">✦　活動 XP ×2</span><p>目前等級</p><strong>VIP ${level}</strong>
<div class="row"><b>下一級 VIP ${level + 1}</b><em>${((xp / target) * 100).toFixed(1)}%</em></div>
${bar(xp, target)}<small>${fmt(xp)} / ${fmt(target)} VIP XP</small>
<p>再交易 <em>${fmt((target - xp) / 2)} USD</em> 即可升級</p></section>
<section class="next"><div class="row"><h2>下一檔盲盒</h2>${btn("tiers", "全部檔位 ›", "link")}</div>
<div class="row">${art(1, 1)}<div><h3>${next.name[0]}</h3><em>VIP ${next.min} 解鎖</em></div>${btn("box1", "預覽", "soft")}</div>
<small>尚欠 ${fmt((Number(next.xp.replaceAll(",", "")) - xp) / 2)} USD 交易量</small></section></aside>
<section class="ladder"><div class="row"><h2>逐級獎勵</h2><em>${demo.claimed ? "已領取所有可用獎勵" : "1 份獎勵可領取"}</em></div>
<div class="steps" tabindex="0" aria-label="VIP 1 至 75 級獎勵">${Array.from(
    { length: 75 },
    (_, i) => {
      const l = i + 1,
        t = tier(l),
        n = prizes.tiers[t].name;
      return `<div class="step ${l === level ? "current" : l < level ? "past" : ""}"><div>VIP <b>${l}</b>${l === level ? "<small>目前</small>" : ""}</div><u></u>
${btn("box" + t, `${art(1, t)}<span>${n[0]}<small>${n[1]} ×1</small></span>`, "prize")}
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
function ranks(k) {
  let rows = people.map((p, i) => [
    i + 1,
    p,
    k === "trade"
      ? fmt((21 - i) ** 3 * 2500 + 100000)
      : k === "vip"
        ? "VIP " + (29 - i)
        : scores[i] + " 分",
  ]);
  if (k === "trade" && demo.joined) rows.splice(19, 1, [20, "我", "100,000"]);
  if (k === "invite" && demo.team) rows.splice(14, 0, [15, "我", "11 分"]);
  return `<section class="leader"><div class="row"><h2>${k === "invite" ? "邀請人榜" : "排行榜"}</h2>${btn("awards", "名次獎勵 ›", "link")}</div>
${k === "invite" ? "" : `<div class="tabs">${["trade", "vip"].map((v, i) => btn(v + "Rank", ["交易量榜", "VIP 榜"][i], k === v ? "active" : "")).join("")}</div>`}
<div class="scores">${table(
    [
      "名次",
      "參賽者",
      k === "trade"
        ? "有效交易量 (USDT)"
        : k === "vip"
          ? "VIP 等級"
          : "邀請積分",
    ],
    rows
      .slice(0, 20)
      .map((r, i) => [
        `<span class="medal">${i + 1}</span>`,
        r[1] === "我" ? "<em>我</em>" : r[1],
        r[2],
      ]),
  )}</div></section>`;
}
function trade() {
  const vip = board === "vip";
  return `<aside><section class="hero">${art(0)}<span class="tag">${vip ? "VIP 升級" : "個人交易"}獎池</span>
<strong>${vip ? "36,000" : "26,000"}</strong><b>USDT</b>
<div class="row"><small>下一階段解鎖 +1,000</small><em>64%</em></div>${bar(64, 100)}<small>全場再累積 3,600,000 USDT 有效量</small></section>
<section><div class="row"><h2>${vip ? "VIP 戰績" : "個人交易競賽"}</h2><em>${vip ? "自動參賽" : demo.joined ? "第 20 名" : "尚未報名"}</em></div>
${
  vip
    ? '<h3>VIP 8</h3><p>已累積 300,000 VIP XP，暫未進入前 20 名。</p><a class="btn" href="#vip">查看升級禮遇</a>'
    : [
        ["活躍交易日", 3, "天"],
        ["有效成交", 20, "筆"],
        ["有效交易量", 100000, "USDT"],
      ]
        .map(
          ([s, n, u]) =>
            `<p class="row">${s}<b>${demo.joined ? fmt(n) : 0} / ${fmt(n)} ${u}</b></p>`,
        )
        .join("") +
      (demo.joined
        ? "<em>✓ 已達門檻，待審核</em>"
        : btn("register", "立即報名", "wide"))
}</section></aside>${ranks(board)}`;
}
function invite() {
  return `<aside><section class="hero">${art(2)}<span class="tag">我的邀請積分</span><strong>${demo.team ? 11 : 0} 分</strong>
<p>可用 ${demo.team ? 11 - demo.spent : 0} 分　·　合資格 ${demo.team ? 5 : 0} 人</p>
${demo.team ? `<div class="row">${btn("share", "邀請好友")}${btn("members", "隊伍明細 ›", "link")}</div>` : `<div class="row">${btn("team", "建立隊伍")}${btn("enter", "受邀入隊 ›", "link")}</div>`}</section>
<section><div class="row"><h2>積分兌換</h2>${btn("history", "兌換紀錄 ›", "link")}</div><p>兌換後保留排名積分</p><div class="shop">${prizes.boxes
    .map(([n, c], i) =>
      i
        ? btn("redeem" + i, `${art(1, i)}${n}<small>${c} 分</small>`, "soft")
        : "",
    )
    .reverse()
    .join("")}</div></section></aside>${ranks("invite")}`;
}
function render() {
  page = Object.hasOwn(pages, location.hash.slice(1))
    ? location.hash.slice(1)
    : "vip";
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
<div class="grid">${{ vip, trade, invite }[page]()}</div><footer><span>XOXMAS 2026–2027　 ·　 前端示範資料</span></footer>`;
  if (page === "vip") $(".steps").scrollTop = $(".step").offsetHeight * 6;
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
    `<p>${k === "vip" ? "保底 10,000 USDT。按最高核實 VIP 等級排名，同級比較實際合資格交易量。" : "獎池從零起算，無保底。按報名後累積有效交易量排名。"}每滿 1,000 萬 USDT 解鎖 1,000 USDT，依活動表於 99 億 USDT 封頂 1,000,000 USDT。</p>` +
    table(["名次", "每人", "組別合計"], prizes[k]) +
    `<p>前 10 名獲限定稱號。${k === "vip" ? "前 10 名另享賽後 12 個月交易量獎勵，單月 500 萬 USDT 可獲 100 USDT，2,000 萬可獲 2,000 USDT。" : "前三名佣金率依序為 40%、35%、30%，另享賽後 12 個月按月度有效量計算的額外 USDT。"}</p>`
  );
}
function rules() {
  modal(
    "活動規則",
    `<p>2026/12/21 00:00 至 2027/01/31 23:59（UTC）</p>
<p>限活動期間開戶的 XOX 新用戶。符合各賽規則的同一筆成交可同時計入兩賽。個人賽及受邀人均須累積 3 個活躍交易日、20 筆有效成交、100,000 USDT 有效交易量並通過審核。交易日按 UTC 計，可不連續。</p>` +
      Object.entries(pages)
        .map(
          ([k, n]) =>
            `<details ${page === k ? "open" : ""}><summary>${n}</summary>${
              {
                trade: "<p>全賽期可報名，自報名成功起計算個人賽成績。</p>",
                vip: `<p>新戶自動參加，從第一筆合資格成交起，每 1 USD 合資格交易量永久累積 2 VIP XP。每升一級可領一個盲盒。活動結束後恢復正常倍率，實際交易量不加倍。</p><h3>XOX Rewind</h3><p>${prizes.rewind}</p>`,
                invite: `<p>新戶可開隊或受邀入隊，每個 UID 限一隊。隊長與隊員均可邀請，邀請人可零交易。只計入隊後的合資格交易，直接及第二層受邀人（L1、L2）均計分。</p>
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
  const i = Number(key.match(/\d+/)?.[0] || 0);
  const k = page === "invite" ? page : board;
  const box = prizes.boxes[i];
  if (key.startsWith("box")) {
    const t = prizes.tiers[i];
    return modal(
      t.name[0],
      `${art(1, i)}<center>${t.name[1]} · VIP ${t.min}–${(prizes.tiers[i + 1]?.min || 76) - 1}</center><p>解鎖門檻 ${t.xp} VIP XP</p>` +
        table(
          ["獎品", "機率"],
          t.items.map(([, p, n, v]) => [n + " " + v, p]),
        ) +
        btn("tiers", "全部檔位", "soft wide"),
    );
  }
  if (key.startsWith("redeem"))
    return modal(
      box[0] + "盲盒",
      art(1, i) +
        box[2]
          .split("\n")
          .map((s) => `<p>${s}</p>`)
          .join("") +
        (i
          ? demo.team && 11 - demo.spent >= +box[1]
            ? btn("buy" + i, `確認兌換 · ${box[1]} 分`, "wide")
            : `<small>需要 ${box[1]} 分，目前積分不足</small>`
          : "<small>邀請榜前三名專屬</small>"),
    );
  if (key.startsWith("buy") && demo.team && i && 11 - demo.spent >= +box[1]) {
    demo.spent += +box[1];
    demo.history.unshift(box[0] + "盲盒　−" + box[1] + " 分");
    toast("已模擬兌換 " + box[0] + "盲盒");
  } else
    switch (key) {
      case "rules":
        return rules();
      case "close":
        return dlg.close();
      case "tiers":
        return modal(
          "盲盒檔位",
          prizes.tiers
            .map((t, i) =>
              btn(
                "box" + i,
                `${art(1, i)}${t.name[0]}<small>VIP ${t.min} 起　›</small>`,
                "tier",
              ),
            )
            .join(""),
        );
      case "claim":
        return modal(
          "VIP 8 升級獎勵",
          `${art()}<center>先鋒盲盒 ×1</center><p>此為示範領取，紀錄只保留在這個瀏覽器。</p>${btn("receive", "確認領取", "wide")}`,
        );
      case "receive":
        demo.claimed = true;
        toast("已領取先鋒盲盒 ×1（示範）");
        break;
      case "tradeRank":
      case "vipRank":
        board = key.replace("Rank", "");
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
        demo.joined = true;
        toast("已載入示範戰績");
        break;
      case "team":
        return modal(
          "建立邀請隊伍",
          "<p>每個 UID 只限加入一隊。建立示範隊伍後會載入 5 位合資格受邀人的範例資料。</p>" +
            btn("create", "建立示範隊伍", "wide"),
        );
      case "enter":
        return modal(
          "受邀入隊",
          "<p>你已受邀加入示範隊伍 Snow Club。每個 UID 限加入一隊，入隊後才開始計算邀請成績。</p>" +
            btn("accept", "接受示範邀請", "wide"),
        );
      case "accept":
        demo.team = true;
        toast("已加入示範隊伍");
        break;
      case "create":
        demo.team = true;
        toast("示範隊伍已建立");
        break;
      case "members":
        return modal(
          "隊伍明細",
          table(
            ["受邀人", "層級", "有效量 (USDT)", "積分"],
            [4, 3, 2, 1, 1].map((n, i) => [
              "UID **" + (35 + i),
              i < 3 ? "L1" : "L2",
              ["5,200 萬", "1,500 萬", "200 萬", "18 萬", "12 萬"][i],
              n,
            ]),
          ),
        );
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
          `<p>示範邀請碼，尚未連接正式入隊服務。</p><div class="row"><code>XOXMAS-0826</code>${btn("copy", icon("copy") + "複製邀請碼")}</div>`,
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
window.onhashchange = () => {
  dlg.close();
  render();
  scrollTo(0, 0);
};
render();
