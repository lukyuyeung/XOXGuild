function shareCard(
  invite = false,
  prize = null,
  identity = false,
  draft = null,
  podium = false,
) {
  const code = referralCode,
    root = new URL("index.html", location.href).href;
  const time = prize
    ? prize.date + " UTC"
    : new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";
  const available = vistas.map((_, i) => i).filter((i) => canWear(0, i)),
    themes = identity
      ? available.map((i) => vistas[i])
      : ["聖誕夜", "星際航行", "極光", "黑曜金"];
  const labels = ["個人資料", "邀請碼", "時間", "交易量", "排名", "回報率"];
  const frame = draft?.b ?? frameChoice("cardFrame"),
    next = unlockedTier(level) + 1,
    unlock = tiers[next]
      ? "VIP " + tiers[next] + " " + metals[next] + "框"
      : "";
  if (frame) labels.push(metals[frame] + "框");
  if (identity) labels.push("稱號", "勝率");
  if (!draft)
    modal(
      identity
        ? "分享交易員檔案"
        : prize
          ? "分享獎品"
          : invite
            ? "分享邀請"
            : "分享戰績",
      `<div class="sharePanel">
 <div class="deck"><button aria-label="上一張">‹</button><canvas id="card" width="1080" height="1080" aria-label="分享卡"></canvas><button aria-label="下一張">›</button></div>
 <div class="dots"></div><div class="checks">${labels.map((x, i) => `<label ${prize && i >= 3 && i < 6 ? "hidden" : ""}><input type="checkbox" ${!invite || i < 3 || i === 6 ? "checked" : ""}>${x}</label>`).join("")}</div>
 <div class="actions">${["複製圖片", "保存圖片", "複製連結", "其他分享"].map((s, i) => `<button disabled><svg viewBox="0 0 24 24"><path d="${["M8 8h12v13H8zM4 16V3h12", "M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4", "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2", "M5 12h1m5 0h1m5 0h1"][i]}"/></svg>${s}</button>`).join("")}</div>
 <small id="notice" role="note">左右滑動換款 · ${unlock ? unlock + " 解鎖" : "已解鎖鉑金框"}</small>${prize ? btn("vault", "返回獎品倉庫", "link wide") : ""}</div>`,
    );
  const canvas = draft?.canvas || $("#card"),
    c = canvas.getContext("2d"),
    boxes = draft
      ? labels.map(() => ({ checked: true }))
      : [...dlg.querySelectorAll(".checks input")],
    actions = [...dlg.querySelectorAll(".actions button")],
    notice = $("#notice");
  let index = identity
      ? available.indexOf(draft?.c ?? currentCover())
      : podium
        ? 3
        : 0,
    x,
    loaded = false;
  const url = () => root + (boxes[1].checked ? "?ref=" + code : "");
  const copy = () =>
    (prize ? "XOXMAS 示意獎品 · " + prize.name + "。" : "") +
    `一齊參加 XOXMAS 跨年活動！活動期間合資格交易享雙倍 VIP XP，升級後永久保留手續費優惠，還可解鎖先鋒盲盒。${boxes[1].checked ? "我的邀請碼 " + code + "。" : ""}\n${url()}`;
  const pics = [
    "xox.png",
    draft?.source || faceURL(),
    "../assets/xoxmas-v10/tree.png",
    "../assets/xoxmas-v8/ship.png",
    "perk-5.webp",
    "perk-0.webp",
    ...(identity
      ? [
          "station.png",
          crestFile(draft?.f ?? frameChoice("portraitFrame")),
          "../assets/xoxmas-v10/tree.png",
          "cabins.png",
          "../assets/xoxmas-v8/ship.png",
          "../assets/xoxmas-v10/gift-4.png",
        ]
      : []),
    ...(prize
      ? [
          prize.pic,
          ...(prize.name.includes(" / ") && !prize.pic.startsWith("vip-")
            ? [
                prize.name.includes("Anker")
                  ? "product-10.webp"
                  : "product-4.webp",
              ]
            : []),
        ]
      : []),
    "cabins.png",
    "station.png",
    crestFile(draft?.f ?? frameChoice("portraitFrame")),
    ...(frame ? ["border" + frame + ".svg"] : []),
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
    const accent = podium
      ? "#ffdda0"
      : ["#90eaff", "#d4bcff", "#98ffed", "#ffe3a8", "#ffdf93"][index % 5];
    const grad = c.createRadialGradient(888, 324, 1, 736, 470, 920);
    grad.addColorStop(
      0,
      ["#066cef", "#6042bc", "#007776", "#895320", "#096be2"][index % 5],
    );
    grad.addColorStop(1, "#040913");
    c.fillStyle = grad;
    c.fillRect(0, 0, 1080, 1080);
    for (let n = 0; n < 145; n++) {
      c.fillStyle = n % 3 ? "#ffffff88" : accent;
      c.beginPath();
      c.arc((n * 271) % 1080, (n * n * 57) % 772, 1 + (n % 3), 0, 7);
      c.fill();
    }
    if (!identity) {
      const atlas = pics.at(frame ? -4 : -3),
        h = atlas.height / 4;
      const scene = podium ? [2, 1, 3, 2][index] : [0, 1, 3, 2][index];
      if (!index && !podium)
        c.drawImage(pics.at(frame ? -3 : -2), -75, 0, 1220, 772);
      else
        c.drawImage(
          atlas,
          0,
          scene * h + 5,
          atlas.width,
          h - 10,
          -100,
          0,
          1760,
          772,
        );
      const shade = c.createLinearGradient(0, 0, 950, 550);
      shade.addColorStop(0, "#040919be");
      shade.addColorStop(0.66, "#050b19ab");
      shade.addColorStop(1, "#04091729");
      c.fillStyle = shade;
      c.fillRect(0, 0, 1080, 772);
    }
    if (identity) {
      const showTitles = boxes.at(-2).checked,
        win = boxes.at(-1).checked;
      const skin = available[index],
        honor = draft?.honor ?? worn();
      c.fillStyle = "#070e1d";
      c.fillRect(0, 0, 1080, 1080);
      if (skin >= 5 && skin <= 8) {
        const im = pics[9],
          h = im.height / 4;
        c.drawImage(
          im,
          0,
          h * (skin - 5) + 4,
          im.width,
          h - 8,
          -230,
          0,
          1540,
          492,
        );
      } else if (skin === 4 || skin === 9) {
        c.drawImage(pics[6], 0, 0, 1080, 570);
        if (skin === 4) {
          c.drawImage(pics[8], 751, 83, 301, 407);
          c.drawImage(pics[11], 746, 365, 123, 128);
        } else c.drawImage(pics[10], 669, 95, 360, 255);
      } else {
        let gradient = c.createLinearGradient(0, 0, 980, 561);
        gradient.addColorStop(
          0,
          ["#075cdf", "#282e38", "#046d7b", "#553594"][skin],
        );
        gradient.addColorStop(1, "#030b19");
        c.fillStyle = gradient;
        c.fillRect(0, 0, 1080, 560);
        c.save();
        c.globalAlpha = 0.16;
        c.drawImage(pics[7], 580, -174, 660, 660);
        c.restore();
      }
      const dusk = c.createLinearGradient(0, 130, 0, 480);
      dusk.addColorStop(0, "#060e1c11");
      dusk.addColorStop(1, "#070e1d");
      c.fillStyle = dusk;
      c.fillRect(0, 0, 1080, 576);
      c.drawImage(pics[0], 62, 54, 177, 57);
      words("XOXMAS   /   26 — 27", 714, 97, 31, "white", 300);
      if (personal) {
        c.save();
        c.beginPath();
        c.arc(205, 302, 112, 0, 7);
        c.clip();
        c.drawImage(pics[1], 93, 190, 224, 224);
        c.restore();
        c.drawImage(pics[7], 63, 160, 284, 284);
      }
      const tx = personal ? 378 : 65;
      words(personal ? "VIP  " + level : "XOXMAS", tx, 246, 36, "#f2d39a");
      words(
        personal ? (draft?.name ?? demo.name) : "交易員檔案",
        tx,
        332,
        68,
        "white",
        1000 - tx,
      );
      words(
        showTitles && honor ? honors[honor][0] : "TRADER   /   XOX",
        tx,
        400,
        39,
        "#ddeaff",
        1000 - tx,
      );
      const stats = [];
      if (roi && !first) stats.push(["總回報率", "+8.42%"]);
      if (volume) stats.push(["合資格交易量 · USDT", activityVolume()]);
      if (win && !first) stats.push(["交易勝率", "62.5%"]);
      if (rank && !first) stats.push(["衝榜活動", "#18"], ["邀請活動", "#15"]);
      c.fillStyle = "#ffffff26";
      c.fillRect(62, 471, 956, 2);
      if (stats.length) {
        let [label, value] = stats.shift();
        words(
          value,
          56,
          653,
          142,
          label === "總回報率" ? "#64e8b8" : "white",
          560,
        );
        words(label, 65, 724, 36, "#c6d7eb");
      } else words("XOXMAS  2026", 65, 631, 76);
      stats.forEach(([k, v], i) => {
        words(k, 590, 535 + i * 64, 29, "#aabcce", 257);
        c.save();
        c.textAlign = "right";
        words(v, 1013, 535 + i * 64, 36, "white", 175);
        c.restore();
      });
    } else if (prize) {
      c.drawImage(pics[0], 60, 48, 222, 72);
      words("XOXMAS 跨年活動", 60, 209, 48, accent);
      words("私人預覽 · 示意獎品", 720, 95, 29, "white", 315);
      const art = pics[6],
        z = Math.min(450 / art.width, 420 / art.height);
      c.save();
      c.shadowColor = accent;
      c.shadowBlur = 48;
      if (
        prize.name.includes(" / ") &&
        !prize.pic.startsWith("vip-") &&
        pics[7]
      ) {
        pics.slice(6, 8).forEach((img, j) => {
          const ratio = 270 / Math.max(img.width, img.height);
          c.drawImage(
            img,
            725 + j * 150 - (img.width * ratio) / 2,
            370 + j * 155 - (img.height * ratio) / 2,
            img.width * ratio,
            img.height * ratio,
          );
        });
      } else
        c.drawImage(
          art,
          794 - (art.width * z) / 2,
          458 - (art.height * z) / 2,
          art.width * z,
          art.height * z,
        );
      c.restore();
      words("我在 " + prize.box + " 盲盒抽中了", 60, 331, 46, "white", 524);
      const lines = prize.pic.startsWith("vip-")
        ? [prize.name]
        : prize.name.replace(/ 獎金.*$/, "").split(" / ");
      const display =
        lines.length > 1
          ? ["二選一", lines[0].replace("無線滑鼠", "滑鼠"), lines[1]]
          : lines[0].length > 16
            ? lines[0].split(/ (?=MacBook|Duo|Ultra)/)
            : lines;
      display.forEach((v, i) => {
        const size = display.length > 1 ? 48 : 100;
        c.font = "bold " + size + "px Arial,sans-serif";
        words(
          v,
          56,
          (display.length > 1 ? 437 : 494) + 76 * i,
          Math.min(size, (size * 510) / c.measureText(v).width),
          i === 0 && lines.length > 1 ? accent : "white",
          510,
        );
      });
      if (prize.pic.startsWith("vip-"))
        words("參考價值  " + fmt(prize.value) + " USD", 60, 572, 41, accent);
      if (prize.pic === "token.svg") words("活動獎金", 60, 572, 42, accent);
      words(
        prize.source.includes("VIP")
          ? "VIP 升級開盲盒，活動期間享雙倍 VIP XP"
          : "邀請好友累積積分，兌換 XOXMAS 盲盒",
        60,
        711,
        40,
        accent,
      );
    } else {
      const im = pics[index + 2],
        w = Math.min(375, (394 * im.width) / im.height),
        h = (w * im.height) / im.width;
      c.save();
      c.beginPath();
      c.rect(520, 20, 550, 480);
      c.clip();
      if (!podium || !rank) c.drawImage(im, 813 - w / 2, 278 - h / 2, w, h);
      else {
        c.globalAlpha = 0.78;
        c.drawImage(pics.at(frame ? -2 : -1), 661, 111, 328, 328);
        c.globalAlpha = 1;
        c.textAlign = "center";
        words("TOP", 827, 268, 43, accent, 182);
        words("100", 827, 351, 87, "white", 195);
      }
      c.restore();
      c.fillStyle = "#040c1799";
      c.beginPath();
      c.roundRect(577, 504, 458, 226, 26);
      c.fill();
      words("VIP 永久保級", 609, 567, 44, "white", 400);
      words("Keep your VIP tier", 609, 612, 36, accent, 398);
      words("活動限定 · 雙倍經驗", 609, 668, 39, "white", 400);
      words("2× VIP XP during XOXMAS", 609, 709, 32, accent, 399);
      c.drawImage(pics[0], 60, 48, 222, 72);
      words(
        podium ? "XOXMAS    /    榮譽榜" : "XOXMAS   /   2026 — 2027",
        60,
        214,
        39,
        accent,
      );
      words(
        podium && rank && !first
          ? "#18"
          : roi && !first
            ? "+8.42%"
            : invite
              ? "邀你參戰"
              : "跨年活動",
        53,
        374,
        podium ? 180 : 139,
        podium ? accent : roi && !first ? "#65fbc1" : "white",
        535,
      );
      words(
        podium && rank && !first
          ? "衝榜活動 · 暫列"
          : roi && !first
            ? "本期總回報率"
            : "VIP XP ×2",
        60,
        446,
        43,
      );
      const lines = [];
      if (volume) lines.push("交易量   " + activityVolume() + " USDT");
      if (podium && rank && !first) lines.push("預估獎金   390 USDT");
      else if (rank) lines.push("衝榜活動   " + (first ? "待達標" : "#18"));
      if (!lines.length) lines.push("升級享永久費率優惠", "交易達標解鎖盲盒");
      lines.forEach((line, i) =>
        words(line, 60, 597 + 75 * i, 41, accent, 513),
      );
    }
    c.fillStyle = "#0b1423";
    c.fillRect(0, 770, 1080, 310);
    if (identity) {
      const collection = [
        ...new Set([
          ...(draft?.pins ?? demo.featured ?? []),
          ...honors
            .map((h, i) => (h[2] && i !== (draft?.honor ?? worn()) ? i : 0))
            .filter(Boolean),
        ]),
      ];
      if (boxes.at(-2).checked && collection.length) {
        collection.slice(0, 2).forEach((id, j) => {
          const x = 60 + 339 * j;
          c.fillStyle = "#152339";
          c.beginPath();
          c.roundRect(x, 795, 312, 74, 12);
          c.fill();
          c.save();
          c.textAlign = "center";
          words(honors[id][0], x + 156, 846, 34, "white", 280);
          c.restore();
        });
      } else words("XOXMAS   /   TRADER PROFILE", 60, 855, 38, accent, 650);
      words("公會 —　·　私人預覽示意戰績", 60, 914, 31, accent);
      if (date) words(time, 60, 955, 30, "#b0c8ee");
    } else {
      if (personal) {
        c.save();
        c.beginPath();
        c.arc(111, 880, 57, 0, 7);
        c.clip();
        c.drawImage(pics[1], 54, 823, 114, 114);
        c.restore();
        c.drawImage(pics.at(frame ? -2 : -1), 39, 808, 144, 144);
        words(demo.name + "   ·   VIP " + level, 195, 873, 47, "white", 544);
      } else words("XOXMAS", 60, 872, 54);
      if (!prize) words("私人預覽 · 示意資料", 782, 752, 24, "#becfea", 245);
      if (date) words(time, personal ? 195 : 60, 927, 33, "#afbcd2");
    }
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
    if (frame && boxes[6].checked && personal) {
      c.drawImage(pics.at(-1), 0, 0, 1080, 1080);
    }
    if (draft) return;
    if (frame) {
      boxes[6].disabled = !personal;
      boxes[6].parentElement.style.opacity = personal ? 1 : 0.45;
    }
    $(".dots").textContent =
      themes[index] +
      "   " +
      themes.map((_, i) => (index === i ? "●" : "○")).join(" ");
  }
  const change = (d) => {
    index = (index + d + themes.length) % themes.length;
    draw();
  };
  if (draft) {
    Promise.all(pics.map((i) => i.decode()))
      .then(() => {
        loaded = true;
        draw();
      })
      .catch(() => {
        if (canvas.isConnected) canvas.replaceWith("圖片未能載入");
      });
    return;
  }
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
