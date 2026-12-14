const $ = (s) => document.querySelector(s);
function render() {
  const [, group = "vip", id = "0"] =
    location.hash.match(/^#(vip|invite|trade)-(rank|\d+)$/) || [];
  const rank = id === "rank" || group === "trade",
    inv = group === "invite",
    n = Number(id) || 0;
  const tab = rank ? 0 : inv ? 2 : 1;
  $("#tabs").innerHTML = ["名次獎勵", "VIP 盲盒", "邀請盲盒"]
    .map(
      (s, i) =>
        `<a class="${i === tab ? "active" : ""}" href="#${["trade-rank", "vip-0", "invite-6"][i]}">${s}</a>`,
    )
    .join("");
  $("#back").href = "race.html#" + (inv ? "invite" : rank ? "trade" : "vip");
  const from = new URLSearchParams(location.search).get("from");
  if (["profile", "vip", "trade", "invite"].includes(from))
    $("#back").href = "race.html#" + from;
  const choices = rank
    ? [
        ["trade-rank", "個人交易量榜"],
        ["vip-rank", "VIP 升級榜"],
        ["invite-rank", "邀請人榜"],
      ]
    : inv
      ? prizes.boxes
          .map(([name, c], i) => [
            "invite-" + i,
            name + "盲盒 · " + (i ? c + " 分" : "排名限定"),
          ])
          .reverse()
      : prizes.tiers.map((t, i) => [
          "vip-" + i,
          `VIP ${t.min}–${(prizes.tiers[i + 1]?.min || 76) - 1}　${t.name[0]}`,
        ]);
  const value = rank ? group + "-rank" : group + "-" + n;
  if (!choices.some(([k]) => k === value)) {
    location.replace("#vip-0");
    return;
  }
  const select =
    '<select aria-label="切換獎池">' +
    choices
      .map(
        ([k, s]) =>
          `<option value="${k}" ${k === value ? "selected" : ""}>${s}</option>`,
      )
      .join("") +
    "</select>";
  let result = "";
  if (rank) {
    const description = {
      vip: "自動參加，按期末核實的 VIP 等級排名，同級比較實際有效交易量。保底 10,000 USDT，99 億 USDT 達上限。",
      trade:
        "須報名，按報名後有效交易量排名。獎池從零起算，無保底。第 51 名起的每人分配方式及封頂交易量待確認。",
      invite:
        "按累積積分排名，兌換不扣排名積分。同分比較合資格直邀的完整有效交易量。點選排名箱查看內容。",
    };
    result = `<section id="list"><h2>${inv ? "前 20 名排名箱" : "動態獎池 · 最高 1,000,000 USDT"}</h2><p>${description[group]}</p><p>${inv ? "前 10 名另享官方表揚、公會創建支援及段位優先資格。" : "每滿 1,000 萬 USDT 經審核的合資格交易量，增加 1,000 USDT。"}</p><table><tr><th>名次</th><th>${inv ? "排名箱" : "每人佔比"}</th><th>${inv ? "永久佣金" : "組別合計"}</th></tr>${prizes[group].map(([r, a, b, c], i) => `<tr><td>${r}</td><td>${inv ? `<a class="gallery-link" href="#invite-${Math.max(0, i - 2)}">${a.split("|").pop()} ×${b} ›</a>` : a === "N/A" ? "待定" : a}</td><td>${inv ? c.replace("佣金率 ", "") : b}</td></tr>`).join("")}</table></section>`;
  } else {
    const t = inv ? prizes.boxes[n] : prizes.tiers[n];
    const items = inv
      ? t[2]
          .split("\n")
          .filter(Boolean)
          .map((s) => {
            const [, type, odds, prize] = s
              .trim()
              .match(/^(.+?)\s*\[(.+?)\]\s*(.*)$/);
            return [type, odds, prize, ""];
          })
      : t.items;
    const src = inv
      ? "invite-" + (6 - n) + ".webp"
      : n
        ? "vip-" + n + ".webp"
        : "poster.webp";
    result = `<div class="showcase"><img src="${src}" alt=""><div><small>${inv ? ["XOX EXCLUSIVE", "LEGENDARY", "DIAMOND", "PLATINUM", "GOLD", "SILVER", "BRONZE"][n] : t.name[1]}</small><h2>${inv ? t[0] + "盲盒" : t.name[0]}</h2><p>${inv ? (n ? t[1] + " 分兌換一次" : "邀請榜前三名限定") : t.xp + " VIP XP 解鎖"}</p></div></div>
 <section id="list">${!inv && n === 11 ? "<p>第 12 檔總覽列 VIP 66–75，明細列 66–70。VIP 71–75 待確認。</p>" : ""}<div class="row"><h2>可獲獎品</h2><small>單次機率</small></div>${items.map(([type, odds, prize, price]) => `<article><div><small>${type}　${price}</small>${prize}</div><b>${odds}</b></article>`).join("")}<p>${inv ? "每次獲得一份獎品。標明可兌換的獎品才列出替代選項。" : "每升一級獲一個對應盲盒。美元標價為獎品參考價值。"}</p></section>${!inv && !n ? '<a class="btn wide" href="reveal.html?box=vip&amount=19">試玩 VIP 1 升級與開箱</a>' : ""}`;
  }
  $("#content").innerHTML = select + result;
  if (inv && !rank) {
    const showcase = $(".showcase");
    const pic = showcase.querySelector("img");
    const slot = document.createElement("div");
    slot.className = "aura-frame";
    pic.replaceWith(slot);
    slot.append(pic);
    const atmospheric = Aura.idle(slot, 6 - n);
    const toggle = document.createElement("button");
    toggle.className = "link";
    let play = !matchMedia("(prefers-reduced-motion:reduce)").matches;
    function preview() {
      atmospheric(play);
      pic.src = (play ? "flow-" : "invite-") + (6 - n) + ".webp";
      toggle.textContent = play ? "暫停動畫" : "播放動畫";
    }
    toggle.onclick = () => {
      play = !play;
      preview();
    };
    showcase.lastElementChild.append(toggle);
    preview();
    const pool = invitePools[n];
    showcase.insertAdjacentHTML(
      "afterend",
      `<section class="trial"><div class="row"><b>開箱試玩</b><a href="collection.html" class="gallery-link">七款圖鑑 ›</a></div>
    <select id="outcome" aria-label="指定示範獎品"><option value="random">隨機試開 · 按表列機率</option>${pool.items.map((r) => `<option value="${r.slot}">${r.rank} · ${r.description}</option>`).join("")}</select>
    <a id="try" class="btn wide" href="reveal.html?invite=${n}">試開${pool.name}盲盒</a><small>不扣積分 · 操作不影響結果</small></section>`,
    );
    $("#outcome").onchange = () => {
      const slot = $("#outcome").value;
      $("#try").href =
        "reveal.html?invite=" + n + (slot === "random" ? "" : "&pick=" + slot);
    };
    document.querySelectorAll("#list article").forEach((el, j) => {
      const a = document.createElement("a");
      a.className = "test-row";
      a.textContent = "試玩 ›";
      a.href = "reveal.html?invite=" + n + "&pick=" + j;
      el.querySelector("b").append(a);
    });
  }
  $("select").onchange = (e) => (location.hash = e.target.value);
  scrollTo(0, 0);
}
window.onhashchange = render;
render();
