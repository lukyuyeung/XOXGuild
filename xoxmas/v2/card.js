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
  const permitted = (i) => {
    if(first && (i===4 || i===5 || (identity && i===labels.length-1)))return false;
    if (!identity) return true;
    if(i===4)return !!demo.openStats && demo.visibility?.rank!==false;
    const field = i===3 ? "volume" : i===5 ? "roi" : i===labels.length-1 ? "rate" : i===labels.length-2 ? "titles" : "";
    if (!field) return true;
    return !!demo.openStats && demo.visibility?.[field]!==false;
  };
  const checked = (i) => permitted(i) && (
    i < 2 ||
    (i === 6 && !!frame) ||
    (identity && i === labels.length - 2) ||
    (!prize && !invite && (podium ? i === 4 : i === 5)) || (identity && i===4 && !first) || (identity && i===labels.length-1 && !first));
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
 <div class="dots" aria-live="polite"></div><div class="checks">${labels.map((x, i) => `<label ${prize && i >= 3 && i < 6 ? "hidden" : ""}><input type="checkbox" ${permitted(i)?"":"disabled"} ${checked(i) ? "checked" : ""}>${x}</label>`).join("")}</div>
 <div class="actions">${["複製圖片", "保存圖片", "複製連結", "其他分享"].map((s, i) => `<button disabled>${i===2 || i===3 ? actionArt(i===2?"link":"share") : `<svg viewBox="0 0 24 24"><path d="${["M8 8h12v13H8zM4 16V3h12", "M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4", "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2", "M5 12h1m5 0h1m5 0h1"][i]}"/></svg>`}${s}</button>`).join("")}</div>
 <small id="notice" role="note">${identity?"未公開的戰績與稱號不會出現在檔案卡":("左右滑動換款 · "+(unlock ? unlock + " 解鎖" : "已解鎖鉑金框"))}</small>${prize ? btn("vault", "返回獎品倉庫", "link wide") : ""}</div>`,
    );
  const canvas = draft?.canvas || $("#card"),
    c = canvas.getContext("2d"),
    boxes = draft
      ? labels.map((_, i) => ({ checked: checked(i) }))
      : [...dlg.querySelectorAll(".checks input")],
    actions = [...dlg.querySelectorAll(".actions button")],
    notice = $("#notice");
  let index = identity ? Math.max(0, available.indexOf(4)) : podium ? 3 : 0,
    x,
    loaded = false;
  const url = () => {
    const link=new URL(root);
    if (boxes[1].checked) link.searchParams.set("ref",code);
    if (document.documentElement.lang==="en") link.searchParams.set("lang","en");
    return link.href;
  };
  const copy = () => document.documentElement.lang==="en"
    ? (prize ? "XOXMAS sample prize · "+xoxText(prize.name)+". " : "")+
      "Join the XOXMAS Holiday Double Sprint! Earn 2× VIP XP on eligible trades, keep your lower fees for life and unlock a Vanguard Box. Only new XOX accounts opened Dec 21, 2026 – Jan 31, 2027 UTC qualify."+
      (boxes[1].checked?" My invite code is "+code+".":"")+"\n"+url()
    :
    (prize ? "XOXMAS 示意獎品 · " + prize.name + "。" : "") +
    `一齊參加 XOXMAS 跨年雙衝刺！限 2026/12/21 至 2027/01/31（UTC）期間新開立的 XOX 帳戶參加。活動期間合資格交易享雙倍 VIP XP，升級後永久保留手續費優惠，還可解鎖先鋒盲盒。${boxes[1].checked ? "我的邀請碼 " + code + "。" : ""}\n${url()}`;
  const equipped = draft?.honor ?? worn();
  const selectedTitles = identity && permitted(labels.length-2)
    ? [...new Set([...(draft?.pins??demo.featured??[]),...honors.map((h,i)=>h[2]?i:0)])].filter(i=>i&&i!==equipped&&honors[i]?.[2]).slice(0,3) : [];
  const titleImages = identity && permitted(labels.length-2) ? [...selectedTitles,equipped].filter(i=>i && honors[i]?.[2]) : [];
  const paired = prize?.pictures ? prize.pictures.length>1 : prize?.name.includes(" / ");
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
          ...titleImages.map(id=>"plate-"+id+".svg"),
        ]
      : []),
    ...(prize
      ? [
          prize.pic,
          ...(paired
            ? [
                prize.pictures?.[1] || (prize.name.includes("Anker")
                  ? "product-10.webp"
                  : "product-4.webp"),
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
    c.font =
      "bold " +
      s +
      "px Manrope, Arial, 'PingFang TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', sans-serif";
    c.fillText(t===demo.name || t===draft?.name || String(t).startsWith(demo.name+"   ·") ? t : xoxText(t), x, y, max);
  }
  function draw() {
    if (!loaded || !canvas.isConnected) return;
    const [personal, ref, date, volume, rank, roi] = boxes.map(
      (b,i) => permitted(i) && b.checked,
    );
    const showTitles = identity && permitted(labels.length-2) && boxes.at(-2).checked;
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
      const
        win = permitted(labels.length-1) && boxes.at(-1).checked;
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
      words("XOXMAS   /   26 — 27", 62, 148, 24, "#c8d9f5", 340);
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
      function plate(id,x,y,w,h){
        const idx=titleImages.indexOf(id);
        if(idx<0) return;
        c.drawImage(pics[12+idx],x,y,w,h);
        c.save();c.textAlign="center";
        words(honors[id][0],x+w/2,y+h*.62,h*.34,"white",w*.74);
        c.restore();
      }
      if(showTitles && honor && titleImages.includes(honor))plate(honor,tx-8,350,318,82);
      else words("TRADER   /   XOX",tx,397,33,"#acc8ed");
      const stats=[];
      if(roi&&!first)stats.push(["總回報率","+8.42%"]);
      if(volume)stats.push(["交易量",activityVolume()+" USDT"]);
      if(win&&!first)stats.push(["交易勝率","62.5%"]);
      if(rank&&!first)stats.push(["VIP衝刺","#18"],["邀請衝刺","#15"]);
      const span=960/Math.max(1,stats.length);
      c.save();c.textAlign="center";
      stats.forEach(([label,value],i)=>{
        const mid=60+span*(i+.5);
        const unit=value.endsWith(" USDT");
        words(unit?label+" · USDT":label,mid,493,31,"#b6cde8",span-12);
        words(value.replace(" USDT",""),mid,565,stats.length>3?44:58,label==="總回報率"?"#75f1bf":"white",span-14);
      });
      if(!stats.length)words("HOLIDAY   DOUBLE   SPRINT",540,535,46,"#e6efff");
      if(showTitles && selectedTitles.length){
        const row=Math.min(368,960/selectedTitles.length);
        selectedTitles.forEach((id,i)=>plate(id,540+row*(i+.5-selectedTitles.length/2)-156,629,312,92));
      } else {
        const beam=c.createLinearGradient(40,0,1040,0);
        beam.addColorStop(0,"#2484ff00");beam.addColorStop(.5,"#378cff55");beam.addColorStop(1,"#2484ff00");
        c.fillStyle=beam;c.fillRect(40,614,1000,112);
        words(personal?"VIP  " + level + "    /    " + (document.documentElement.lang==="en"?"LIFETIME TIER":"永久保級"):"KEEP YOUR VIP TIER",540,685,41,"#ffe0a2");
      }
      c.restore();
    } else if (prize) {
      c.drawImage(pics[0], 60, 48, 222, 72);
      words("XOXMAS    /    26 — 27", 60, 183, 28, accent);
      words("私人預覽 · 示意獎品", 720, 95, 29, "white", 315);
      const art = pics[6],
        z = Math.min(450 / art.width, 420 / art.height);
      c.save();
      c.shadowColor = accent;
      c.shadowBlur = 32;
      const light=c.createRadialGradient(808,397,10,808,397,365);
      light.addColorStop(0,accent+"68");light.addColorStop(1,accent+"00");
      c.fillStyle=light;c.fillRect(440,25,640,745);
      if (
        paired &&
        pics[7]
      ) {
        pics.slice(6, 8).forEach((img, j) => {
          const ratio = 270 / Math.max(img.width, img.height);
          c.drawImage(
            img,
            725 + j * 150 - (img.width * ratio) / 2,
            280 + j * 175 - (img.height * ratio) / 2,
            img.width * ratio,
            img.height * ratio,
          );
        });
      } else
        c.drawImage(
          art,
          794 - (art.width * z) / 2,
          373 - (art.height * z) / 2,
          art.width * z,
          art.height * z,
        );
      c.restore();
      const english=document.documentElement.lang==="en";
      const boxName=xoxText(prize.box.trim()+"盲盒");
      words(english?"From the "+boxName:"我在"+boxName+"抽中了",60,291,39,"#d4e5ff",510);
      const shortName=xoxText(prize.name).split(/[（(]/)[0].replace(/ (獎金|reward|prize|bonus).*$/i,"").trim();
      const lines=paired?shortName.split(" / "):[shortName];
      const voucher=prize.pic.startsWith("vip-gift")||prize.pic==="lux-store.svg";
      const cut = shortName.lastIndexOf(" ",18);
      const splitAt=cut>4?cut:14;
      const display = voucher
        ? [prize.name.split(" 全球")[0],english?"Global gift card":"全球禮品卡"]
        : prize.pic==="vip-phone.svg" ? ["iPhone 17","256 GB"]
        : lines.length > 1
          ? ["二選一", lines[0].replace("無線滑鼠", "滑鼠"), lines[1]]
          : lines[0].length > 16
            ? [shortName.slice(0,splitAt),shortName.slice(splitAt).trim()]
            : lines;
      display.forEach((v, i) => {
        const size = display.length > 1 ? (i===0?61:46) : 100;
        c.font =
          "bold " +
          size +
          "px Manrope, Arial, 'PingFang TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', sans-serif";
        words(
          v,
          56,
          (display.length > 1 ? 374 : 454) + 70 * i,
          Math.min(size, (size * 510) / c.measureText(xoxText(v)).width),
          i === 0 && lines.length > 1 ? accent : "white",
          510,
        );
      });
      if (prize.pictures)
        words("參考價值  " + fmt(prize.value) + " USD", 60, 569, 36, accent,510);
      else if(prize.alt) words(xoxText(prize.alt),60,569,36,accent,510);
      if (prize.pic === "token.svg") words("活動獎金", 60, 572, 42, accent);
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
      c.drawImage(pics[0], 60, 55, 187, 60);
      const lead = podium && rank && !first;
      const primary = lead
        ? "#18"
        : roi && !first
          ? "+8.42%"
          : invite
            ? "邀請你加入"
            : "VIP XP ×2";
      const caption = lead
        ? "VIP 升級衝刺 · 暫列"
        : roi && !first
          ? "本期總回報率"
          : "跨年雙衝刺";
      words(caption, 60, 232, 42, "#dbe8ff", 533);
      words(
        primary,
        54,
        407,
        lead ? 168 : 135,
        lead ? accent : roi && !first ? "#6fe5ba" : "white",
        535,
      );
      const extra = [];
      if (volume) extra.push(activityVolume() + " USDT 交易額");
      if (rank && !first) extra.push(lead ? "預估獎金 390 USDT" : "暫列 #18");
      if (lead && roi) extra.push("+8.42% 回報率");
      if (extra.length)
        words(extra.join("    ·    "), 62, 511, 34, "#d1deee", 940);
    }
    if (!identity) {
      const fade = c.createLinearGradient(0, 535, 0, 800);
      fade.addColorStop(0, "#06101d00");
      fade.addColorStop(0.8, "#080f19");
      c.fillStyle = fade;
      c.fillRect(0, 535, 1080, 545);
      c.fillStyle = "#080f19";
      c.fillRect(0, 770, 1080, 310);
      const en=document.documentElement.lang==="en";
      c.fillStyle=accent;
      c.fillRect(60,646,56,5);
      words(en?"KEEP YOUR VIP TIER":"VIP 永久保級",60,722,en?46:59,"#ffe2a3",563);
      words(en?"Keep your lower fees, even after a break.":"暫停交易，仍享升級後的優惠費率",60,773,32,"#d2e1f4",948);
      c.save();
      c.textAlign="right";
      words(en?"XOXMAS    /    26 — 27":"KEEP YOUR VIP TIER",1015,715,27,accent,387);
      c.restore();
    }
    c.fillStyle = "#ffffff30";
    c.fillRect(60, identity ? 776 : 805, 955, 2);
    if (identity) {
      words(showTitles && selectedTitles.length?"VIP 永久保級":"VIP XP ×2",60,865,47,"#ffdc97",621);
      words(showTitles && selectedTitles.length?"暫停交易，仍享升級後的優惠費率":"2026.12.21 — 2027.01.31   UTC",60,912,30,"#cad8eb",645);
      if (date) words(time, 60, 955, 28, "#afc2df", 650);
    } else {
      if (personal) {
        c.save();
        c.beginPath();
        c.arc(116, 907, 53, 0, 7);
        c.clip();
        c.drawImage(pics[1], 63, 854, 106, 106);
        c.restore();
        c.drawImage(pics.at(frame ? -2 : -1), 48, 839, 136, 136);
        words(demo.name + "   ·   VIP " + level, 205, 892, 40, "white", 494);
      } else words("HOLIDAY DOUBLE SPRINT", 60, 887, 35);
      if (date) words(time, personal ? 205 : 60, 942, 28, "#afc2df", 510);
    }
    if (!prize) words("示意資料", 860, 70, 23, "#bbcad9", 135);
    if (ref) {
      words(
        "邀請碼   " + code,
        identity || !personal ? 60 : 205,
        identity ? 1003 : date ? 1000 : 960,
        35,
        "#c6dcf1",
        510,
      );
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
    const selector=canvas.closest(".sharePanel").querySelector(".dots");
    if(!selector.childElementCount){
      themes.forEach((name,i)=>{
        const b=document.createElement("button");
        b.textContent=name;
        b.onclick=()=>{index=i;draw()};
        selector.append(b);
      });
    }
    [...selector.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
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
  canvas.tabIndex=0;
  canvas.onkeydown=e=>{
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
      e.preventDefault();change(e.key==="ArrowRight"?1:-1);
    }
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
      if(canvas.isConnected)actions.forEach((b) => (b.disabled = false));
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
