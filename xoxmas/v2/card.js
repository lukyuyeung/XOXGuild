function shareCard() {
  modal(
    "分享戰績",
    `<canvas id="card" aria-label="分享卡預覽"></canvas>
 <div class="row"><select aria-label="主題" id="theme"><option>聖誕限定</option><option>XOX Blue</option><option>Classic</option><option>Guild</option></select><select aria-label="比例" id="ratio"><option>正方形 1:1</option><option>橫向 16:9</option></select></div>
 <div class="choices"><label><input type="checkbox" id="volume">交易量</label><label><input type="checkbox" id="position" checked>排名</label><label><input type="checkbox" id="nickname" checked>用戶名稱</label></div>
 <div class="row"><button class="soft wide" id="saveImage">儲存圖片</button><button class="wide" id="sendCard">分享圖片</button></div><small id="notice" role="note"></small>`,
  );
  const canvas = $("#card"),
    c = canvas.getContext("2d");
  const images = [
    "../assets/xoxmas-v10/logo.png",
    "xox.png",
    "../assets/xoxmas-v10/tree.png",
    "../assets/xoxmas-v8/ship.png",
    "vip-1.webp",
    "usdt.webp",
  ].map((src) => {
    const im = new Image();
    im.onload = draw;
    im.src = src;
    return im;
  });
  function draw() {
    if (!canvas.isConnected) return;
    const t = $("#theme").selectedIndex,
      wide = $("#ratio").selectedIndex;
    const w = (canvas.width = wide ? 1600 : 1080),
      h = (canvas.height = wide ? 900 : 1080);
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, ["#061339", "#034bea", "#090a0e", "#0e1434"][t]);
    bg.addColorStop(1, ["#064897", "#008cff", "#252936", "#31295d"][t]);
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    function text(s, x, y, size, weight = 700, color = "#fff", max = w - 140) {
      c.font = weight + " " + size + 'px Arial,"Noto Sans CJK TC",sans-serif';
      c.fillStyle = color;
      c.fillText(s, x, y, max);
    }
    function img(i, x, y, width) {
      const a = images[i];
      if (a.naturalWidth)
        c.drawImage(a, x, y, width, (width * a.naturalHeight) / a.naturalWidth);
    }
    const x = wide ? 90 : 68;
    for (let i = 0; i < 110 && t !== 2; i++) {
      c.fillStyle = "rgba(255,255,255," + ((i % 7) + 1) / 12 + ")";
      c.beginPath();
      c.arc((i * 773) % w, (i * 397) % (h * 0.73), (i % 4) + 1, 0, 7);
      c.fill();
    }
    c.save();
    c.globalAlpha = 0.16;
    c.strokeStyle = "#fff";
    c.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.arc(w * 0.92, h * 0.36, w * 0.2 + i * 24, 0, 7);
      c.stroke();
    }
    c.restore();
    if (t === 2) {
      c.save();
      c.fillStyle = "#36d8af";
      c.translate(w * 0.84, h * 0.36);
      c.rotate(-0.24);
      for (let j = 0; j < 3; j++)
        c.fillRect(j * 62 - 90, 100 - j * 63, 40, 40 + j * 63);
      c.restore();
    }
    if (!t) img(2, w - (wide ? 528 : 403), wide ? 20 : 163, wide ? 480 : 409);
    else if (t === 3) {
      img(4, w - (wide ? 472 : 352), wide ? 55 : 202, wide ? 386 : 310);
      img(3, w - (wide ? 620 : 425), wide ? 310 : 422, wide ? 378 : 295);
    } else if (t === 1)
      img(5, w - (wide ? 590 : 347), wide ? 108 : 278, wide ? 480 : 320);
    img(1, x, 52, 214);
    text("2026.12.21  –  2027.01.31", x, 178, 31, 500, "#deeaff");
    text(
      ($("#nickname").checked ? demo.name + "   ·   " : "") + "VIP " + level,
      x,
      wide ? 280 : 310,
      42,
      700,
      "white",
      w * 0.55,
    );
    const y = wide ? 376 : 422;
    text("活動總回報率", x, y, 36, 500, "#c9e2ff");
    text(
      first ? "—" : "+8.42%",
      x,
      y + 151,
      wide ? 173 : 154,
      800,
      t === 2 ? "#37e5aa" : "#fff",
      w * 0.57,
    );
    const stats = [
      ["勝率", first ? "—" : "62.5%"],
      ["勝 / 負", first ? "—" : "30 / 18"],
    ];
    if ($("#volume").checked)
      stats.push(["交易量 (USDT)", fresh ? "0" : first ? "500" : "150,000"]);
    if ($("#position").checked)
      stats.push([
        "個人排名",
        demo.joined ? (first ? "待達標" : "#18") : "未報名",
      ]);
    c.fillStyle = "#071327cf";
    c.beginPath();
    c.roundRect(x, h - 305, w - 2 * x, 177, 28);
    c.fill();
    stats.forEach(([label, value], i) => {
      let l = x + 30 + (i * (w - 2 * x - 32)) / stats.length;
      text(label, l, h - 242, 28, 500, "#c6dafc");
      text(value, l, h - 173, 46);
    });
    text(
      "XOXMAS    /    跨年活動                                          示範數據",
      x,
      h - 59,
      29,
      600,
      "#daeaff",
      w - 2 * x,
    );
  }
  dlg.onchange = draw;
  draw();
  const save = () => {
    const a = document.createElement("a");
    a.download = "XOXMAS-" + $("#theme").value + "-" + canvas.width + ".png";
    a.href = canvas.toDataURL();
    a.click();
  };
  $("#saveImage").onclick = save;
  $("#sendCard").onclick = () =>
    canvas.toBlob(async (blob) => {
      const files = [new File([blob], "XOXMAS.png", { type: "image/png" })];
      try {
        if (navigator.canShare?.({ files })) {
          await navigator.share({ files });
          return;
        }
      } catch (e) {
        if (e.name === "AbortError") return;
      }
      $("#notice").textContent = "此瀏覽器未支援圖片分享，已改為下載。";
      save();
    });
}
