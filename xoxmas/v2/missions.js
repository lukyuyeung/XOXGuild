const $ = (selector) => document.querySelector(selector);
const tasks = [
  ["註冊 XOX 新帳戶", "確認活動新戶資格", "模擬註冊"],
  ["領取 10 USDT 體驗金", "可單獨使用或搭配自有資金", "模擬領取體驗金"],
  ["首筆合資格交易", "示範成交量 500 USD", "查看模擬成交"],
  ["升至 VIP 1", "累積 1,000 VIP XP 自動升級", ""],
  ["開啟先鋒 Capsule", "查看示範獎品", "開啟先鋒 Capsule"],
];
const key = "xoxmas.starter.v1";
let step = 0;
try {
  const n = Number(localStorage.getItem(key));
  if ([0, 1, 2, 4, 5].includes(n)) step = n;
} catch {}
const dialog = $("dialog");
function show(title, html, label, action) {
  $("#title").textContent = title;
  $("#details").innerHTML = html;
  if (label) {
    const b = document.createElement("button");
    b.className = "primary";
    b.textContent = label;
    b.onclick = () => {
      dialog.close();
      action();
    };
    $("#details").append(b);
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
const product = '<img class="detail" src="vanguard.webp" alt="先鋒 Capsule">';
function preview() {
  show(
    "先鋒 Capsule",
    product +
      "<p>VIP 1 至 15 每升一級可獲得一個。每次開啟獲得一項獎品。</p>" +
      prizes.tiers[0].items
        .map(
          ([tier, chance, name, amount]) =>
            '<div class="item"><b>' +
            tier +
            " · " +
            amount +
            "</b><strong>" +
            chance +
            "</strong><small>" +
            name +
            "</small></div>",
        )
        .join(""),
  );
}
function result() {
  show(
    "首次開箱完成",
    product +
      "<center><b>1 美元禮品卡</b><p>App Store 或 Google Play</p><small>固定示範結果，不代表實際抽獎。</small></center>",
    "回到任務",
    () => {},
  );
}
function update(n) {
  step = n;
  try {
    localStorage.setItem(key, String(n));
  } catch {}
  render();
  $(".controls button").focus({ preventScroll: true });
}
function render() {
  const vip = step >= 4;
  $("#level").textContent = vip ? "VIP 1" : "VIP 0";
  $("progress").value = vip ? 1000 : 0;
  $("#value").textContent = vip ? "1,000 / 1,000 VIP XP" : "0 / 1,000 VIP XP";
  $("#left").textContent = vip ? "已達 VIP 1" : "尚差 500 USD 交易量";
  $("#count").textContent = step + " / 5";
  $("ol").innerHTML = tasks
    .map(
      ([name, hint], i) =>
        '<li class="' +
        (i < step ? "done" : i === step ? "active" : "") +
        '"><i>' +
        (i < step ? "✓" : i + 1) +
        "</i><div><b>" +
        name +
        "</b><small>" +
        hint +
        "</small></div><span>" +
        (i < step ? "已完成" : i === step ? "進行中" : "待解鎖") +
        "</span></li>",
    )
    .join("");
  $("#next").textContent = step === 5 ? "查看示範獎品" : tasks[step][2];
  $("[role=status]").textContent =
    step === 5 ? "新手任務已完成" : tasks[step][0];
}
$("#next").onclick = () => {
  if (step === 0)
    return show(
      "新戶註冊",
      "<p>本次體驗使用模擬新帳戶。進度獨立保存，不會影響「我的檔案」中的 VIP 8 範例。</p>",
      "建立示範帳戶",
      () => update(1),
    );
  if (step === 1)
    return show(
      "10 USDT 體驗金",
      "<p>可單獨作為開倉保證金，也可搭配自己的資金。此處假設示範帳戶已符合領取條件。</p>",
      "模擬領取 10 USDT",
      () => update(2),
    );
  if (step === 2)
    return show(
      "模擬成交確認",
      "<p>這是合資格成交回報的範例，沒有連接交易所。</p><div class='calc'>500 USD × 2 XP / USD<br><b>+1,000 VIP XP</b></div><p>系統收到成交後自動升級。額外的手續費返還不計入 XP。</p>",
      "載入示範成交",
      () => {
        update(4);
        show(
          "已升至 VIP 1",
          product +
            "<center>首筆交易和升級任務已完成。<br>獲得先鋒 Capsule ×1</center>",
          "查看任務",
          () => {},
        );
      },
    );
  if (step === 4) update(5);
  result();
};
$("#close").onclick = () => dialog.close();
$("#odds").onclick = preview;
$("#product").onclick = () =>
  show(
    "Vanguard · 先鋒",
    product + "<center>VIP 1–15 · 第一階</center>",
    "查看獎品及機率",
    preview,
  );
$("#reset").onclick = () =>
  show("重新體驗", "<p>只重設本機的新手任務進度。</p>", "確認重玩", () =>
    update(0),
  );
$("#bonus").onclick = () =>
  show(
    "活動期間雙倍 VIP XP",
    "<p>2026/12/21 00:00 至 2027/01/31 23:59 UTC</p><p>每 1 USD 合資格交易量累積 2 VIP XP。交易量排名仍按實際成交計算。</p>",
  );
render();
