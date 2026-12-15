function shareCard(invite = false) {
  const code = "XOXMAS-0826",
    root = new URL("index.html", location.href).href;
  const time = new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";
  const themes = ["聖誕夜", "星際航行", "極光", "黑曜金"];
  const labels = ["個人資料", "邀請碼", "時間", "交易量", "排名", "回報率"];
  modal(
    invite ? "分享邀請" : "分享戰績",
    `<div class="sharePanel">
 <div class="deck"><button aria-label="上一張">‹</button><canvas id="card" width="1080" height="1080" aria-label="分享卡"></canvas><button aria-label="下一張">›</button></div>
 <div class="dots"></div><div class="checks">${labels.map((x, i) => `<label><input type="checkbox" ${!invite || i < 3 ? "checked" : ""}>${x}</label>`).join("")}</div>
 <div class="actions">${["複製圖片", "保存圖片", "複製連結", "其他分享"].map((s, i) => `<button disabled><svg viewBox="0 0 24 24"><path d="${["M8 8h12v13H8zM4 16V3h12", "M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4", "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2", "M5 12h1m5 0h1m5 0h1"][i]}"/></svg>${s}</button>`).join("")}</div>
 <small id="notice" role="note">左右滑動更換款式 · 1080 × 1080</small></div>`,
  );
  const canvas = $("#card"),
    c = canvas.getContext("2d"),
    boxes = [...dlg.querySelectorAll(".checks input")],
    actions = [...dlg.querySelectorAll(".actions button")],
    notice = $("#notice");
  let index = 0,
    x,
    loaded = false;
  const url = () => root + (boxes[1].checked ? "?ref=" + code : "");
  const copy = () =>
    `一齊參加 XOXMAS 跨年活動！活動期間合資格交易享雙倍 VIP XP，升級後永久保留手續費優惠，還可解鎖先鋒盲盒。${boxes[1].checked ? "我的邀請碼 " + code + "。" : ""}\n${url()}`;
  const pics = [
    "xox.png",
    faceURL(),
    "../assets/xoxmas-v10/tree.png",
    "../assets/xoxmas-v8/ship.png",
    "perk-5.webp",
    "perk-0.webp",
  ].map((src) => {
    let im = new Image();
    im.src = src;
    return im;
  });
  function words(t, x, y, s, col = "#fff", max = 945) {
    c.fillStyle = col;
    c.font = "bold " + s + "px Arial,sans-serif";
    c.fillText(t, x, y, max);
  }
  function draw() {
    if (!loaded || !canvas.isConnected) return;
    const [personal, ref, date, volume, rank, roi] = boxes.map(
      (b) => b.checked,
    );
    const accent = ["#90eaff", "#d4bcff", "#98ffed", "#ffe3a8"][index];
    const grad = c.createRadialGradient(888, 324, 1, 736, 470, 920);
    grad.addColorStop(0, ["#066cef", "#6042bc", "#007776", "#895320"][index]);
    grad.addColorStop(1, "#040913");
    c.fillStyle = grad;
    c.fillRect(0, 0, 1080, 1080);
    for (let n = 0; n < 145; n++) {
      c.fillStyle = n % 3 ? "#ffffff88" : accent;
      c.beginPath();
      c.arc((n * 271) % 1080, (n * n * 57) % 772, 1 + (n % 3), 0, 7);
      c.fill();
    }
    const im = pics[index + 2],
      w = 480,
      h = (w * im.height) / im.width;
    c.save();
    c.beginPath();
    c.rect(520, 10, 560, 750);
    c.clip();
    c.drawImage(im, 570, 395 - h / 2, w, h);
    c.restore();
    c.drawImage(pics[0], 60, 48, 222, 72);
    words("XOXMAS   /   2026 — 2027", 60, 214, 42, accent);
    words(
      roi && !first ? "+8.42%" : invite ? "邀你參戰" : "跨年活動",
      53,
      374,
      108,
      roi && !first ? "#65fbc1" : "white",
      535,
    );
    words(roi && !first ? "本期總回報率" : "VIP XP ×2", 60, 446, 43);
    const lines = [];
    if (volume) lines.push("交易量   " + activityVolume() + " USDT");
    if (rank) lines.push("交易量榜   " + (first ? "待達標" : "#18"));
    if (!lines.length) lines.push("升級享永久費率優惠", "交易達標解鎖盲盒");
    lines.forEach((line, i) => words(line, 60, 597 + 75 * i, 41, accent, 513));
    c.fillStyle = "#11161f";
    c.fillRect(0, 770, 1080, 310);
    if (personal) {
      c.save();
      c.beginPath();
      c.arc(111, 880, 57, 0, 7);
      c.clip();
      c.drawImage(pics[1], 54, 823, 114, 114);
      c.restore();
      words(demo.name + "   ·   VIP " + level, 195, 873, 47, "white", 544);
    } else words("XOXMAS", 60, 872, 54);
    if (date) words(time, personal ? 195 : 60, 927, 33, "#afbcd2");
    if (ref) {
      words("邀請碼   " + code, 60, 1018, 44, accent);
      const qr = qrcode(0, "M");
      qr.addData(url());
      qr.make();
      const n = qr.getModuleCount(),
        step = Math.floor(268 / (n + 8)),
        side = (n + 8) * step,
        ox = 905 - Math.floor(side / 2),
        oy = 925 - Math.floor(side / 2);
      c.fillStyle = "white";
      c.fillRect(ox, oy, side, side);
      c.fillStyle = "black";
      for (let a = 0; a < n; a++)
        for (let b = 0; b < n; b++)
          if (qr.isDark(a, b))
            c.fillRect(ox + (b + 4) * step, oy + (a + 4) * step, step, step);
    }
    $(".dots").textContent =
      themes[index] +
      "   " +
      themes.map((_, i) => (index === i ? "●" : "○")).join(" ");
  }
  const change = (d) => {
    index = (index + d + 4) % 4;
    draw();
  };
  $(".deck button").onclick = () => change(-1);
  $(".deck button:last-child").onclick = () => change(1);
  canvas.onpointerdown = (e) => {
    x = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointerup = (e) => {
    if (Math.abs(e.clientX - x) > 32) change(e.clientX < x ? 1 : -1);
  };
  boxes.forEach((b) => (b.onchange = draw));
  Promise.all(pics.map((i) => i.decode()))
    .then(() => {
      loaded = true;
      draw();
      actions.forEach((b) => (b.disabled = false));
    })
    .catch(() => (notice.textContent = "圖片未能載入，請重試"));
  const blob = () => new Promise((res) => canvas.toBlob(res, "image/png"));
  const download = async () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(await blob());
    a.download = "XOXMAS-" + index + ".png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };
  actions[0].onclick = async () => {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob() }),
      ]);
      notice.textContent = "已複製圖片";
    } catch {
      notice.textContent = "瀏覽器未允許複製，請使用保存圖片";
    }
  };
  actions[1].onclick = download;
  actions[2].onclick = async () => {
    try {
      await navigator.clipboard.writeText(copy());
      notice.textContent = "已複製活動介紹與連結";
    } catch {
      notice.textContent = copy();
      getSelection().selectAllChildren(notice);
    }
  };
  actions[3].onclick = async () => {
    try {
      const files = [
        new File([await blob()], "XOXMAS.png", { type: "image/png" }),
      ];
      if (navigator.share)
        await navigator.share({
          text: copy(),
          ...(navigator.canShare?.({ files }) ? { files } : {}),
        });
      else {
        await download();
        await actions[2].onclick();
      }
    } catch (e) {
      if (e.name !== "AbortError")
        notice.textContent = "請使用保存圖片及複製連結";
    }
  };
}
