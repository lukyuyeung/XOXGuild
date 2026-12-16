// Built from overdrive.js. Warm the animation while the trader signs up.
const warmedCore = new Image();
warmedCore.fetchPriority = "low";
warmedCore.src = "idle-atlas.webp";
warmedCore.decode?.().catch(() => {
  warmedCore.src = "core.webp";
});
function runCapsule(root, onExit) {
  const embedded = !!onExit;
  function notifyParent(action) {
    cancelAnimationFrame(anim);
    observer.disconnect();
    window.removeEventListener("blur", release);
    document.removeEventListener("visibilitychange", onVisibility);
    audio?.close?.();
    onExit(action);
  }
  const $ = (s) => root.querySelector(s),
    app = $("#app"),
    press = $("#press"),
    auto = $("#auto"),
    core = $("#core"),
    coreCtx = core.getContext("2d"),
    atlas =
      embedded && !(rewardState.read().pending?.level >= 16) && !rewardState.read().pending?.origin?.startsWith("invite-")
        ? warmedCore
        : new Image();
  core.classList.add("loading");

  const idleRate = 0.5;
  let spin = 0,
    flowTime = 0,
    rate = idleRate,
    frame = -1;
  function drawCore(dt) {
    if (!atlas.naturalWidth || phase === "done") return;
    const driving = phase === "charge" || phase === "stop";
    flowTime += dt;
    const drift =
      idleRate +
      0.042 * Math.sin(flowTime * 1.21) +
      0.018 * Math.sin(flowTime * 2.08);
    const speed = driving ? idleRate + (3.15 + powerRatio*.98) * p * (0.68 + 0.32 * p) : drift;
    rate += (speed - rate) * (1 - Math.exp(-dt * (driving ? 8 : 4.5)));
    if (!reduced) spin = (spin + dt * rate) % 1;
    const position = spin * 48;
    if (position === frame) return;
    frame = position;
    const index = Math.floor(position);
    drawCell(index);
    // Interpolate adjacent poses at low speeds, including across the loop seam.
    if (rate < 1.25 && !reduced) {
      coreCtx.globalAlpha = (position - index) * Math.min(1, (1.25 - rate) * 2);
      drawCell((index + 1) % 48);
      coreCtx.globalAlpha = 1;
    }
    core.classList.remove("loading");
  }
  function drawCell(index) {
    const cell = atlas.naturalWidth / 8;
    coreCtx.drawImage(
      atlas,
      (index % 8) * cell,
      Math.floor(index / 8) * cell,
      cell,
      cell,
      0,
      0,
      512,
      512,
    );
  }
  const style = document.createElement("style");
  style.textContent = `
  #app header .languageButton{position:absolute;left:3%}
  #app[data-phase="stop"] #core{mask-image:none;transition:none}
  #app.emerging[data-phase="stop"] #prize:not([hidden]),
  #app.emerging[data-phase="stop"] #physical[hidden]{
    display:flex!important;position:absolute;inset:0;margin:auto;align-items:center;justify-content:center;z-index:3;
    opacity:1;transform:scale(1);transition:none;animation:extract48 .64s cubic-bezier(.19,.85,.23,1) both
  }
  #app.emerging[data-phase="stop"] #physical[hidden]{height:72%;width:100%;bottom:20%}
  #app.emerging[data-phase="stop"] #physical[hidden]>:not(.products){display:none}
  #app .products img{animation:none}
  #app[data-phase="done"] #physical h2,#app[data-phase="done"] #physical p{animation:caption48 .42s both ease-out}
  @keyframes caption48{from{opacity:0;transform:translateY(8px)}}
  #app[data-phase="stop"] #breakthrough{display:none}
  #app .products{height:100%}
  #app[data-phase="done"] #physical p:after{content:none}
  #app[data-phase="done"] .unit{letter-spacing:.16em;text-indent:.16em}
  @keyframes extract48{from{opacity:0;transform:scale(.08) translateY(30%)}65%{opacity:1;transform:scale(1.035)}to{transform:scale(1)}}
  @media(prefers-reduced-motion:reduce){#app *{animation:none!important;transition:none!important}}
  `;
  app.append(style);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PI = Math.PI,
    clamp = (x) => Math.min(1, Math.max(0, x)),
    mix = (a, b, p) => a + (b - a) * p;
  let reward = rewardState.read().pending;
  const opts = new URLSearchParams(location.search);
  const requested = opts.get("box");
  const requestedIndex =
    requested === "bronze"
      ? 6
      : /^[0-6]$/.test(opts.get("invite"))
        ? Number(opts.get("invite"))
        : null;
  const requestedBox = invitePools[requestedIndex];
  const previewKey = location.search;
  if (reward?.origin === "preview" && reward.previewKey !== previewKey) {
    const state = rewardState.read();
    delete state.pending;
    localStorage.setItem(rewardState.key, JSON.stringify(state));
    reward = null;
  }
  if (!reward) {
    const pick = requested === "bronze" ? "0" : opts.get("pick");
    const q = Number(opts.get("amount"));
    const sample = requested==="vip" && opts.has("vipTier") ? prizes.tiers[Number(opts.get("vipTier"))] : null;
    const sampleRow = sample?.items[/^[0-4]$/.test(pick)?Number(pick):0];
    const amount = requestedBox
      ? (/^[0-4]$/.test(pick) && requestedBox.items[pick]
          ? requestedBox.items[pick]
          : sampleInvitation(requestedBox)
        ).amount
      : requested === "vip"
        ? sampleRow ? Number(sampleRow[3].replace(/[^0-9.]/g,"")) : 19
        : Number.isInteger(q) && q >= 3 && q <= 99999
          ? q
          : 35;
    reward = rewardState.issue(amount, "preview", previewKey, "member", sample?.min);
  }
  if (!embedded && reward.origin === "new") sessionStorage.xoxStarter = "yes";
  const redeemed =
    reward.origin.startsWith("invite-") || reward.origin === "bronze";
  const pool = redeemed
    ? invitePools[
        reward.origin === "bronze" ? 6 : Number(reward.origin.slice(7))
      ]
    : reward.origin === "preview"
      ? requestedBox
      : null;
  const item = pool?.items.find((x) => x.amount === reward.amount);
  const realBox = !pool && (reward.origin !== "preview" || requested === "vip");
  const vipItem = vipPrize(reward.level || 1, reward.amount);
  const physical = item ? !item.cash : realBox;
  const floor = pool?.minimum ?? (physical ? 1 : 3);
  const grade = pool?.grade ?? Math.min(6,Math.round(vipItem.index/2)+1);
  const powerRatio = pool ? grade/6 : vipItem.index/11;
  const aura = Aura.attach($(".stage"), grade, pool ? null : vipItem.index);
  const idleAura = Aura.attach($(".orbit"), grade, pool ? null : vipItem.index);
  if (!embedded || atlas !== warmedCore) {
    atlas.onerror = () => {
      atlas.onerror = null;
      atlas.src = "idle-atlas.webp";
    };
    atlas.src = pool || vipItem.index ? "charge-" + grade + ".webp" : "core.webp";
  }
  app.classList.toggle("physical", physical);
  if (physical) {
    $("#prize").hidden = true;
    const illustrations = {
      "iPad Pro": 0,
      "16-inch MacBook Pro M5 Max": 1,
      "iPhone 18 Duo": 2,
      "Apple Watch Ultra": 3,
      "AirPods Max": 4,
      "AirPods Pro": 5,
      "Nintendo Switch 2": 6,
      "Ledger Stax": 7,
      "Ledger Nano X": 8,
    };
    const ids = item
      ? item.description.split(" / ").map((name) => illustrations[name])
      : vipItem.index || vipItem.slot !== 2
        ? []
        : [9, 10];
    for (const id of ids) {
      if (id === undefined) continue;
      const img = new Image();
      img.alt = "";
      img.src = "product-" + id + ".webp";
      $(".products").append(img);
    }
  }
  if (physical && !pool) {
    document.title=vipItem.box+"盲盒 · XOXMAS";
    if(vipItem.index)core.style.setProperty("--fallback","url(vip-"+vipItem.index+".webp)");
    $(".unit").textContent = "參考價值 USD";
    $(".products").innerHTML = vipItem.pictures.map(src=>`<img src="${src}" alt="">`).join("");
    $("#physical h2").textContent = vipItem.description;
    $("#physical small").textContent = vipItem.box + "盲盒 · " + vipItem.rank;
    $("#physical p").textContent = "圖片僅供參考 · 私人試玩";
  }
  if (pool) {
    document.title = pool.name + "盲盒 · XOX";
    app.classList.add("invite-mode");
    $("#unlock-img").src = "invite-" + grade + ".webp";
    $("#core").style.setProperty(
      "--fallback",
      "url(invite-" + grade + ".webp)",
    );
    $("#phase-name").textContent = [
      "BRONZE",
      "SILVER",
      "GOLD",
      "PLATINUM",
      "DIAMOND",
      "LEGENDARY",
      "XOX",
    ][grade];
    $("#intro h1").textContent = pool.name;
    $("#new-title").textContent = pool.index
      ? pool.cost + " 分兌換 · " + (redeemed ? "已扣積分" : "試玩不扣分")
      : "邀請榜前三名限定 · 試玩";
    $("#unlock").textContent = pool.name + "盲盒 × 1";
    $("#historyName").textContent = pool.name + "盲盒 · " + item.rank;
    $("#return").href = redeemed
      ? "race.html#invite"
      : "pools.html#invite-" + pool.index;
    $("#return").textContent = redeemed
      ? "返回好友邀請衝刺"
      : "返回" + pool.name + "獎池";
    $(".unit").textContent = "獎池價值";
    if (physical) {
      $("#physical small").textContent = pool.name + " · " + item.rank;
      $("#physical h2").textContent = item.description;
      $("#physical p").textContent =
        item.alternative || "示範獎品 · 金額為參考價值";
    }
  }
  if (reward.origin === "vip8") {
    $("#return").href = "race.html#vip";
    $("#return").textContent = "返回升級禮遇";
  }
  if (realBox || pool) $("#scenarios").hidden = true;
  let phase = "upgrade",
    p = 0,
    held = false,
    automatic = false,
    activePointer = null,
    start = performance.now(),
    last = start,
    blast = -10000;
  let w,
    h,
    cx,
    cy,
    dy,
    cols = 1,
    anim,
    lit = -1,
    audio,
    enabled = false,
    targets = [],
    turns = 0;
  const canvas = $("#drums"),
    ctx = canvas.getContext("2d"),
    fx = $("#fx"),
    g = fx.getContext("2d");
  const digits = (n) => String(n).padStart(width, "0").split("").map(Number);
  let width, plan, tier, pulse, finalTier;
  const colors = ["#269dff", "#02ed97", "#b15aff", "#ff7210", "#ffdf71"];
  const names = ["藍光", "翡翠", "紫電", "熾金", "白金"];
  // Demo only. Production should supply box maximum and tier with the award.
  function prepare() {
    const params = new URLSearchParams(location.search);
    const preview = reward.origin === "preview";
    const max = pool
      ? pool.maximum
      : physical
        ? Math.min(
            999999,
            Math.max(
              ...prizes.tiers[vipItem.index].items.map(
                (x) => Number(x[3].replace(/[^0-9.]/g, "")) || 0,
              ),
            ),
          )
        : preview
          ? Number(params.get("max"))
          : 99;
    const ceiling =
      Number.isInteger(max) && max >= 10 && max <= 999999 && max >= reward.amount
        ? max
        : reward.amount > 99
          ? 99999
          : 99;
    width = String(ceiling).length;
    finalTier = pool
      ? Math.round(4 * (1 - item.slot / (pool.items.length - 1)))
      : physical
        ? vipItem.slot
        : [4, 15, 30, 99].filter((n) => reward.amount >= n).length;
    // Seed the choreography per award so rewind/reload cannot reshuffle it.
    let seed = parseInt(reward.id, 36) >>> 0;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    plan = [];
    const sequence = preview && params.get("cue") === "rise";
    const late =
      !sequence && ((preview && params.get("cue") === "late") || rand() < 0.28);
    if (finalTier) {
      const end = late
        ? 4.22 + rand() * 0.45
        : finalTier >= 3
          ? 3.65 + rand() * 0.91
          : 0.85 + rand() * 3.64;
      let next = end;
      plan.push({ at: end, t: finalTier });
      if (!late)
        for (let t = finalTier - 1; t > 0; t--) {
          if (t !== finalTier - 1 && rand() < 0.24) continue;
          next -= 0.82 + rand() * 0.55;
          if (next < 0.58) break;
          plan.unshift({ at: next, t });
        }
    }
    if (sequence)
      plan = Array.from({ length: finalTier }, (_, i) => ({
        at: 4.48 - (finalTier - i - 1) * 1.07,
        t: i + 1,
      }));
    tier = -1;
    pulse = -10000;
    tint(0);
  }
  function tint(n) {
    tier = n;
    app.dataset.tier = n + 1;
    app.style.setProperty("--glow", colors[n]);
    app.style.setProperty("--hue", [0, -59, 69, 181, 200][n] + "deg");
    app.style.setProperty("--sat", n === 4 ? ".48" : "1.16");
  }
  function advance(now) {
    const n = plan.filter((e) => e.at <= p * 5).at(-1)?.t || 0;
    if (n === tier) return;
    const up = n > tier;
    tint(n);
    pulse = up ? now : -10000;
    const tag = $("#breakthrough");
    tag.replaceChildren();
    if (up && !reduced) {
      const line = document.createElement("span");
      line.textContent = ["", "翡翠突破", "紫電突破", "熾金突破", "白金爆發"][
        n
      ];
      tag.append(line);
      const k = n === 4 ? 1.125 : 1.065;
      $("#meter").animate(
        [
          { transform: "scale(.97)" },
          { transform: "scale(" + k + ")", offset: 0.37 },
          { transform: "scale(1)" },
        ],
        { duration: 570, easing: "ease-out" },
      );
      tone(190 + n * 60, 0.62, 0.08, 570 + n * 235);
    }
    if (up) {
      tone(105, 0.45, 0.1, 34);
      tone(330 + n * 120, 0.45, 0.045, 880 + n * 160);
      if (!reduced && enabled) navigator.vibrate?.(n === 4 ? [45, 50, 90] : 35);
    }
  }
  const steps = [...root.querySelectorAll(".energy i")];

  const fragments = Array.from({ length: 125 }, (_, i) => ({
    angle: i * 2.39996,
    speed: 0.32 + Math.random() * 0.85,
    delay: Math.random() * 0.1,
    size: 1 + Math.random() * 3,
  }));
  function resize() {
    const scale = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2);
    for (const c of [canvas, fx]) {
      c.width = Math.round(c.clientWidth * scale);
      c.height = Math.round(c.clientHeight * scale);
      c.getContext("2d").setTransform(scale, 0, 0, scale, 0, 0);
    }
    w = fx.clientWidth;
    h = fx.clientHeight;
    cx = w / 2;
    const b = $(".stage").getBoundingClientRect(),
      m = app.getBoundingClientRect();
    cy = b.top - m.top + b.height * 0.5;
    dy = b.top - m.top;
    if (phase === "done" || phase === "idle") paint();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(app);
  function tone(f, len = 0.1, volume = 0.035, end = f) {
    if (!enabled || !audio) return;
    const o = audio.createOscillator(),
      a = audio.createGain(),
      n = audio.currentTime;
    o.frequency.setValueAtTime(f, n);
    o.frequency.exponentialRampToValueAtTime(end, n + len);
    a.gain.setValueAtTime(0.0001, n);
    a.gain.exponentialRampToValueAtTime(volume, n + 0.012);
    a.gain.exponentialRampToValueAtTime(0.0001, n + len);
    o.connect(a).connect(audio.destination);
    o.start();
    o.stop(n + len + 0.02);
  }
  $("#sound").onclick = () => {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) {
      $("#sound").hidden = true;
      return;
    }
    audio ||= new Factory();
    enabled = !enabled;
    audio.resume();
    $("#sound").setAttribute("aria-pressed", enabled);
    $("#mute").setAttribute(
      "d",
      enabled ? "M16 8q4 4 0 8M19 5q7 7 0 14" : "M17 10l5 5m-5 0 5-5",
    );
    tone(650);
  };
  function change(x) {
    phase = x;
    $("#auto").hidden = x === "done" || x === "receipt";
    $("#intro").inert = x !== "upgrade";
    app.dataset.phase = x;
    const names = {
      idle: pool ? pool.name + "盲盒" : physical ? "起始價值" : "起始獎金",
      charge: "充能中",
      rewind: "充能暫停",
      stop: "揭曉中",
      done: "獎金揭曉",
    };
    $("#label").textContent = names[x] || "先鋒盲盒";
    $(".sr").textContent =
      x === "done"
        ? physical
          ? (item || vipItem).description
          : reward.amount + " USDT"
        : names[x] || "";
    $("#press span").textContent =
      {
        idle: "長按 5 秒充能",
        charge: automatic ? "自動充能中" : "持續按住",
        rewind: "繼續充能",
        stop: "能量釋放",
        done: reward.origin === "preview" ? "完成預覽" : "查看入倉紀錄",
      }[x] || "";
    auto.disabled = automatic || x === "stop";
    auto.textContent = auto.disabled ? "充能中…" : "自動充能";
  }
  function boot() {
    app.classList.remove("emerging");
    prepare();
    p = 0;
    held = automatic = false;
    activePointer = null;
    turns = 0;
    blast = -10000;
    lit = -1;
    start = performance.now();
    $("#receipt").hidden = true;
    if (!pool)
      $("#level").textContent =
        reward.level || (reward.origin === "vip8" ? "8" : "1");
    $("#reason").textContent =
      reward.origin === "vip8"
        ? "VIP 8　·　升級獎勵"
        : "首筆合資格成交　＋1,000 VIP XP";
    if (reward.origin === "vip8")
      $("#new-title").textContent = "VIP 7 → VIP 8　·　費率優惠已升級";
    if (pool)
      $("#reason").textContent = pool.items.length + " 款獎勵 · 長按 5 秒充能";
    if (!realBox && !pool) {
      $("#new-title").textContent = "數字滾輪 · 動畫示範";
      $("#unlock").textContent = "USDT 開獎測試";
      $("#reason").textContent = "示範金額不代表先鋒盲盒獎品";
    }
    if (!pool && realBox) {
      $("#open-now").textContent = "開啟盲盒　›";
      app.classList.add("levelup");
      const to = reward.level || (reward.origin === "vip8" ? 8 : 1),
        prev = feeTable[to - 1],
        after = feeTable[to];
      const t = tiers.indexOf(Number(to)),
        boxIndex = prizes.tiers.findLastIndex((x) => x.min <= to);
      if (boxIndex > 0) {
        $("#unlock-img").src = "vip-" + boxIndex + ".webp";
        $("#unlock").textContent =
          prizes.tiers[boxIndex].name[0] +
          " × 1" +
          (to > 70 ? "（示例 · 獎品待確認）" : "");
      }

      $("#new-title").textContent = `VIP ${to - 1} → VIP ${to}　·　永久保級`;
      $("#reason").innerHTML =
        `<div class="fees"><span>合約費率</span><span>升級前</span><span>升級後</span>${["Maker", "Taker"].map((k, i) => `<strong>${k}</strong><span>${prev[i + 1]}</span><b>${after[i + 1]}</b>`).join("")}</div>${titleForVIP[to] ? `<div class="gained">解鎖稱號「${titleForVIP[to]}」${t > 0 ? `<br>${metals[t]}系列 · 封面、頭像框及分享框` : ""}</div>` : ""}`;
      $(".upgrade-panel").insertBefore($("#reason"), $(".orbit"));
    }
    change("upgrade");
    ($("#load").getAnimations?.({ subtree: true }) || []).forEach((a) => {
      a.cancel();
      a.play();
    });
    rate = idleRate;
    if (reward.stage === "revealed") {
      finish(false);
    } else if (reward.stage === "opened" || redeemed) {
      if (redeemed && reward.stage !== "opened")
        rewardState.set(reward, "opened");
      $("#intro").style.display = "none";
      change("idle");
    }
  }
  $("#open-now").onclick = () => {
    if (phase === "upgrade") {
      change("idle");
      paint();
      rewardState.set(reward, "opened");
    }
  };
  function begin(isAuto = false) {
    if (!["idle", "charge", "rewind"].includes(phase) || automatic) return;
    rewardState.set(reward, "opened");
    automatic = isAuto;
    held = !isAuto;
    change("charge");
    tone(120, 0.25, 0.05, 450);
  }
  function release() {
    if (!held) return;
    held = false;
    activePointer = null;
    if (phase === "charge" && !automatic) change("rewind");
  }
  press.oncontextmenu = (e) => e.preventDefault();
  let ignoreRelease = false;
  press.onpointerdown = (e) => {
    ignoreRelease = phase !== "done";
    if (
      !e.isPrimary ||
      e.button !== 0 ||
      automatic ||
      !["idle", "rewind"].includes(phase)
    )
      return;
    press.setPointerCapture(e.pointerId);
    activePointer = e.pointerId;
    begin();
  };
  for (const evt of ["pointerup", "pointercancel", "lostpointercapture"])
    press.addEventListener(evt, (e) => {
      if (activePointer === e.pointerId) release();
    });
  press.onkeydown = (e) => {
    if (phase === "done") ignoreRelease = false;
    if (phase !== "done" && [" ", "Enter"].includes(e.key)) {
      e.preventDefault();
      if (!e.repeat) begin();
    }
  };
  press.onkeyup = (e) => {
    if ([" ", "Enter"].includes(e.key)) release();
  };
  window.addEventListener("blur", release);
  function onVisibility() {
    if (document.hidden) release();
  }
  document.addEventListener("visibilitychange", onVisibility);
  auto.onclick = () => {
    if (!automatic && phase !== "stop") begin(true);
  };
  press.onclick = (e) => {
    if (
      phase === "done" &&
      reward.origin === "preview" &&
      (!ignoreRelease || e.detail === 0)
    )
      collect();
    else if (phase === "idle" && e.detail === 0) begin(true);
  };
  $("#return").onclick = (e) => {
    e.preventDefault();
    if (embedded) return notifyParent("vault");
    location.replace(e.currentTarget.href);
  };
  function collect() {
    rewardState.collect(reward);
    change("receipt");
    $("#receipt").hidden = false;
    $("#earned").textContent = reward.amount.toLocaleString("en-US") + " USDT";
    if (physical)
      $("#earned").textContent = item ? item.description : vipItem.description;
    if (!pool)
      $("#historyLevel").textContent =
        reward.level || (reward.origin === "vip8" ? "8" : "1");
    if (realBox)
      $("#historyName").textContent =
        `VIP ${reward.level || 8} · ${vipItem.box}盲盒`;
    if (reward.origin !== "preview") {
      const share = document.createElement("button");
      share.textContent = "分享獎品 ↗";
      share.id = "prizeShare";
      share.onclick = () =>
        embedded
          ? notifyParent("share")
          : location.replace(
              "race.html?prize=" + encodeURIComponent(reward.id) + "#profile",
            );
      $("#return").after(share);
      $("#return").href = "race.html?vault=1#profile";
      $("#return").textContent = "前往獎品倉庫";
    } else {
      $("#receipt h2").textContent = "預覽完成";
      $("#receipt small").textContent = "預覽不會存入倉庫";
    }
    $("#return").focus({ preventScroll: true });
  }
  function replay(amount) {
    history.replaceState(null, "", "reveal.html?amount=" + amount);
    reward = rewardState.issue(amount, "preview", location.search);
    boot();
  }
  for (const [title, n] of [
    ["3", 3],
    ["8", 8],
    ["18", 18],
    ["35", 35],
    ["99", 99],
  ]) {
    const b = document.createElement("button");
    b.textContent = title;
    b.style.setProperty("--sample", colors[$(".examples").childElementCount]);
    b.onclick = () => replay(n);
    $(".examples").append(b);
  }
  $("form").onsubmit = (e) => {
    e.preventDefault();
    replay(Number($("input").value));
  };
  function stop(now) {
    held = false;
    activePointer = null;
    change("stop");
    start = now;
    targets = digits(reward.amount).map((v, i) => {
      const from = turns * (1 + i * 0.093) + digits(floor)[i];
      const count = v + 10 * Math.ceil((from + 6 + i * 1.2 - v) / 10);
      return { from, count };
    });
    tone(870, 0.065, 0.045, 125);
    tone(98, 0.39, 0.085, 28);
    tone(330, 0.78, 0.028, 1320);
  }
  function finish(burst = true) {
    if (phase === "done") return;
    rewardState.set(reward, "revealed");
    rewardState.stash(reward);
    tint(finalTier);
    core.style.removeProperty("opacity");
    core.style.removeProperty("transform");
    change("done");
    if (!reduced && burst)
      $("#drums").animate(
        [
          { transform: "scale(.72)", opacity: 0.35 },
          { transform: "scale(1.04)", offset: 0.58 },
          { transform: "scale(1)" },
        ],
        { duration: 430, easing: "ease-out" },
      );
    if (reward.origin !== "preview") {
      rewardState.collect(reward);
      const actions = document.createElement("div");
      actions.className = "winActions";
      actions.innerHTML =
        '<button id="prizeShare"><img width="21" height="21" style="vertical-align:middle;margin-right:5px" src="ui-share.webp" alt="">分享獎品</button><button id="toVault"><img width="21" height="21" style="vertical-align:middle;margin-right:5px" src="ui-vault.webp" alt="">前往倉庫</button><button id="toRace">返回活動</button>';
      $(".bottom").append(actions);
      const go = (action, url) =>
        embedded ? notifyParent(action) : location.replace(url);
      $("#prizeShare").onclick = () =>
        go(
          "share",
          "race.html?prize=" + encodeURIComponent(reward.id) + "#profile",
        );
      $("#toVault").onclick = () => go("vault", "race.html?vault=1#profile");
      $("#toRace").onclick = () => go("back", "race.html#profile");
    }
    $("#label").textContent = item
      ? physical
        ? item.rank + " · 實物獎品"
        : item.rank
      : physical
        ? vipItem.rank
        : names[tier] + "獎金";
    if (pool) $(".unit").textContent = physical ? "參考價值 USD" : "USDT";
    $("#breakthrough").replaceChildren();
    if (physical) {
      $("#physical").hidden = false;
      $(".sr").textContent = item ? item.description : vipItem.description;
    }

    blast = burst ? performance.now() : -10000;
    p = 1;
    automatic = held = false;
    paint();
    if (burst) {
      tone(135, 0.6, 0.1, 36);
      [523, 659, 784, 1047].forEach((n, i) =>
        setTimeout(() => tone(n, 0.7, 0.045), 85 * i),
      );
    }
  }
  function paint(now = performance.now()) {
    const W = canvas.clientWidth,
      H = canvas.clientHeight;
    if (!W || !H) return;
    const done = phase === "done",
      rest = phase === "idle" || p === 0;
    if (done || (phase === "stop" && now - start > 780 + (width - 1) * 88)) {
      ctx.clearRect(0, 0, W, H);
      const text = reward.amount.toLocaleString("en-US");
      ctx.save();
      ctx.font = "800 100px Manrope, Arial, sans-serif";
      const fs = Math.min(
        H * 0.94,
        (100 * W * 0.94) / ctx.measureText(text).width,
      );
      ctx.font = "800 " + fs + "px Manrope, Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const shine = ctx.createLinearGradient(0, H * 0.22, 0, H * 0.94);
      shine.addColorStop(0, "white");
      shine.addColorStop(0.52, "#f4faff");
      shine.addColorStop(1, colors[tier]);
      ctx.fillStyle = shine;
      ctx.fillText(text, W / 2, H * 0.54, W * 0.96);
      ctx.restore();
      return;
    }
    const target = digits(reward.amount);
    cols = width;
    const step = Math.min(W / cols, H * 0.76),
      size = Math.min(H * 1.09, step * 1.38);
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "900 " + size + 'px "Arial Black", Arial, sans-serif';
    ctx.lineJoin = "round";
    for (let i = 0; i < cols; i++) {
      const x = W * 0.5 + (i - (cols - 1) / 2) * step;
      let pos = done
        ? target[i]
        : rest
          ? digits(floor)[i]
          : turns * (1 + i * 0.093) + digits(floor)[i];
      if (phase === "stop") {
        const progress = clamp((now - start) / (780 + i * 88));
        pos = mix(targets[i].from, targets[i].count, 1 - (1 - progress) ** 2.5);
      }
      if (reduced && !done) pos = digits(floor)[i];
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - step * 0.5, 0, step, H);
      ctx.clip();
      if (!done && !rest) {
        const glass = ctx.createLinearGradient(
          x - step / 2,
          0,
          x + step / 2,
          0,
        );
        [
          "#65bcff44",
          "#0651c024",
          "#03091622",
          "#08225055",
          "#54acff55",
        ].forEach((v, j) =>
          glass.addColorStop([0, 0.065, 0.45, 0.94, 1][j], v),
        );
        ctx.fillStyle = glass;
        ctx.fillRect(x - step / 2, 0, step, H);
      }
      for (let j = Math.floor(pos) - 1; j <= Math.floor(pos) + 2; j++) {
        const d = j - pos,
          dist = Math.abs(d);
        if (dist > 1.27 || ((done || rest || reduced) && dist > 0.5)) continue;
        const y = H * 0.536 + d * size * 0.81;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, Math.max(0.3, 1 - 0.26 * dist));
        ctx.globalAlpha =
          Math.max(0.1, 1 - 0.69 * dist) *
          (phase === "stop" && dist > 0.5
            ? clamp(1 - (now - start - 550 - i * 88) / 210)
            : 1);
        const glyph = String((j + 100) % 10);
        const grad = ctx.createLinearGradient(0, -size * 0.385, 0, size * 0.34);
        const stops = done
          ? [
              "#ffffff",
              "#ffffff",
              colors[tier],
              "#ffffff",
              colors[tier],
              "#ffffff",
            ]
          : ["#b3d1f3", "#ffffff", "#bad1ef", "#f8ffff", "#92b4dd", "#ffffff"];
        stops.forEach((v, k) =>
          grad.addColorStop([0, 0.16, 0.42, 0.51, 0.8, 1][k], v),
        );
        ctx.fillStyle = done ? "#273d59" : "#355581";
        ctx.shadowColor = done ? colors[tier] + "aa" : "#349bff88";
        ctx.shadowBlur = 13;
        ctx.fillText(glyph, 0, 4, step * 0.94);
        ctx.shadowBlur = 0;
        ctx.strokeStyle = done ? "#fff" : "#e5f6ff";
        ctx.lineWidth = 1.4;
        ctx.strokeText(glyph, 0, step * 0.002, step * 0.94);
        ctx.fillStyle = grad;
        ctx.fillText(glyph, 0, 0, step * 0.94);
        ctx.restore();
      }
      ctx.restore();
    }
  }
  function glow(x, y, r, col, strength = 1) {
    const gradient = g.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, col);
    gradient.addColorStop(1, "transparent");
    g.globalAlpha = clamp(strength);
    g.fillStyle = gradient;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.globalAlpha = 1;
  }
  // Local hardware coordinates in the upright, 512px atlas cell.
  const shell = document.createElement("canvas");
  shell.width = shell.height = 512;
  const metal = shell.getContext("2d");
  const lid = new Path2D(
    "M132 20H380V140 Q366 191 244 194 L235 218 212 216 204 188 Q143 177 132 140Z",
  );
  const foot = new Path2D(
    "M132 353 Q152 399 208 402 L212 395 235 396 242 412 Q351 417 380 350 V480 H132Z",
  );
  const seam = new Path2D(
    "M148 156 Q172 184 206 185 M244 193 Q340 195 365 156 M146 368 Q157 394 206 403 M242 413 Q340 416 366 371",
  );
  const smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t));
  function hardware(now) {
    if (reduced || !atlas.naturalWidth || !p || phase === "done") return;
    const c = coreCtx,
      opening = phase === "stop";
    if (!opening && p < 0.72) return;
    const seconds = opening ? (now - start) / 1000 : 0;
    const pressure = smooth((p - 0.72) / 0.24);
    const hush = smooth((p - 0.958) / 0.042);
    const unlock = smooth(seconds / 0.15);
    const split = smooth((seconds - 0.12) / (0.43 + powerRatio*.13 + (tier === 4 ? .12 : 0)));
    const shake = pressure * (1 - hush) * 3;
    metal.clearRect(0, 0, 512, 512);
    metal.drawImage(core, 0, 0);
    c.clearRect(0, 0, 512, 512);
    c.save();
    c.translate(
      256 + shake * Math.sin(now * 0.096),
      256 + shake * Math.cos(now * 0.073),
    );
    c.rotate(0.51 - 0.25 * split - 0.07 * hush);
    const scale = 1 - 0.1 * hush - 0.15 * split;
    c.scale(scale, scale);
    c.translate(-256, -256);
    function part(path, offset, alpha) {
      c.save();
      if (path) c.clip(path);
      c.globalAlpha = alpha;
      c.translate(256, 256 + offset);
      c.rotate(-0.51);
      c.drawImage(shell, -256, -256);
      c.restore();
    }
    // Retract both halves of the glass into their corresponding end caps.
    const gap = 9 * unlock + 125 * split;
    const fade = 1 - smooth((seconds - 0.45) / 0.35);
    for (const sign of [-1, 1]) {
      c.save();
      const y = sign < 0 ? 194 : 413;
      c.translate(0, y + sign * gap);
      c.scale(1, Math.max(0.001, 1 - smooth((seconds - 0.07) / 0.37)));
      c.translate(0, -y);
      c.beginPath();
      c.rect(0, sign < 0 ? 0 : 275, 512, sign < 0 ? 275 : 237);
      c.clip();
      part(null, 0, 1 - smooth(seconds / 0.27));
      if (opening) {
        c.globalCompositeOperation = "lighter";
        const spark = c.createRadialGradient(256, 275, 0, 256, 275, 132);
        spark.addColorStop(0, "#fff");
        spark.addColorStop(0.56, colors[tier]);
        spark.addColorStop(1, "transparent");
        c.fillStyle = spark;
        c.globalAlpha = unlock;
        c.fillRect(110, 140, 292, 270);
      }
      c.restore();
      c.save();
      c.translate(0, sign * gap);
      part(sign < 0 ? lid : foot, 0, fade);
      c.beginPath();
      c.rect(120, sign < 0 ? 120 : 330, 272, 120);
      c.clip();
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = pressure * fade;
      c.shadowColor = colors[tier];
      c.shadowBlur = 11;
      c.strokeStyle = colors[tier];
      c.lineWidth = 5;
      c.stroke(seam);
      c.strokeStyle = "white";
      c.lineWidth = 1.8;
      c.stroke(seam);
      c.restore();
    }
    c.restore();
  }
  function releaseFX(t, unit) {
    const col = colors[tier],
      top = tier === 4;
    const a = clamp((t - 0.12) / (top ? 0.82 : 0.64));
    const bloom = Math.sin(Math.PI * a) ** 2;
    glow(cx, cy, unit * (0.18 + 0.52 * a), col, 0.84 * bloom);
    glow(cx, cy, unit * (0.09 + 0.25 * a), "#fff", bloom);
    if (top) glow(cx, cy, h * 1.15, "#fff9e6", bloom * 0.89);
    const ignition = Math.sin(Math.PI * clamp(t / 0.42));
    glow(cx, cy, unit * 0.39, col, ignition * 0.94);
    glow(cx, cy, unit * 0.2, "#ffffff", ignition * 0.94);
    if (t < 0.12) return;
    const spread = 1 - (1 - a) ** 2;
    g.save();
    g.translate(cx, cy);
    for (let i = 0; i < 18 + tier * 21 + Math.round(22*powerRatio); i++) {
      const f = fragments[i],
        angle = f.angle;
      const r = unit * f.speed * spread * (.7+.23*powerRatio);
      g.save();
      g.rotate(angle);
      g.globalAlpha = (1 - a) * 0.92;
      g.fillStyle = i % 3 === 0 ? "white" : col;
      if (tier === 1) {
        g.translate(r, 0);
        g.rotate(angle + a * 4);
        g.beginPath();
        g.moveTo(-9, 0);
        g.lineTo(0, -3);
        g.lineTo(9, 0);
        g.lineTo(0, 3);
        g.closePath();
        g.fill();
      } else if (tier === 2) {
        for (let k = 0; k < 3; k++) {
          g.globalAlpha = (1 - a) * (0.9 - 0.26 * k);
          g.fillRect(r * (1 - k * 0.14), 0, unit * 0.079, f.size * 0.6);
        }
      } else {
        g.translate(r, 0);
        if (tier >= 3) g.rotate(4 * a + angle);
        g.fillRect(
          0,
          0,
          (tier === 0 ? 20 : 11) * f.speed,
          f.size * (tier >= 3 ? 1.2 : 0.5),
        );
      }
      g.restore();
    }
    g.restore();
  }
  function effects(now) {
    g.clearRect(0, 0, w, h);
    if (phase === "receipt" || reduced) return;
    const time = now / 1000,
      elapsed = Math.max(0, now - blast) / 1000;
    g.save();
    g.globalCompositeOperation = "lighter";
    if (phase === "done") {
      if (elapsed < 2.6) {
        for (let i = 0; i < (tier >= 3 ? 15 : 0); i++) {
          const angle = (2 * PI * i) / 15 + 0.1 * elapsed;
          g.save();
          g.translate(cx, cy);
          g.rotate(angle);
          const grad = g.createLinearGradient(0, 0, 0, -w);
          grad.addColorStop(0, colors[tier]);
          grad.addColorStop(1, "transparent");
          g.globalAlpha = 0.42 * clamp(1 - elapsed / 2.6);
          g.fillStyle = grad;
          g.beginPath();
          g.moveTo(0, 0);
          g.lineTo(-16, -w);
          g.lineTo(18, -w);
          g.fill();
          g.restore();
        }
        const r = elapsed * 1.65;
        if (r < 1.2) {
          glow(cx, cy, w * 0.85, colors[tier], 1 - r);
        }
        for (const f of fragments.slice(0, 18 + tier * 23)) {
          const t = elapsed - f.delay;
          if (t < 0) continue;
          const d = w * f.speed * (1 - Math.exp(-t * 3.5)),
            a = f.angle;
          const x = cx + Math.cos(a) * d,
            y = cy + Math.sin(a) * d + t * t * h * 0.31 - t * h * 0.29;
          g.save();
          let opacity = 1;
          if (tier === 4) {
            const lane = (f.angle * 0.191) % 1;
            const edge = Math.min(lane, 1 - lane);
            const fall = t * 0.65 - f.delay * 5;
            opacity =
              1 -
              0.92 *
                smooth((edge - 0.08) / 0.1) *
                (1 - smooth((fall - 0.37) / 0.11));
            g.translate(w * lane, h * fall);
          } else g.translate(x, y);
          g.rotate(a + t * 4);
          g.globalAlpha =
            opacity * clamp((2.45 - t) * 1.1) * (0.35 + 0.14 * tier);
          g.fillStyle = f.speed > 0.87 ? "#ffffff" : colors[tier];
          g.fillRect(
            0,
            0,
            f.size * 1.3,
            3 + f.size * (2 + 9 * Math.max(0, 1 - 3 * t)),
          );
          g.restore();
        }
      }
      g.restore();
      return;
    }
    for (let j = 0; j < 46; j++) {
      const f = fragments[j],
        y = h * ((10 + f.delay * 10 - time * 0.047 * f.speed) % 1),
        x = w * (0.5 + 0.5 * Math.sin(f.angle * 21));
      glow(
        x,
        y,
        f.size,
        colors[tier],
        0.3 + 0.22 * Math.sin(f.angle + time * 2),
      );
    }
    if (p > 0) {
      const c = colors[tier],
        unit = (cy - dy) * 2,
        age = (now - pulse) / 1000;
      const peak = tier === 4;
      const next = plan.find((e) => e.at > p * 5);
      if (next && phase === "charge") {
        const hush = clamp(1 - (next.at - p * 5) / 0.235);
        if (hush > 0) {
          g.save();
          g.translate(cx, cy);
          for (const f of fragments.slice(0, 57)) {
            g.rotate(f.angle);
            g.globalAlpha = hush;
            g.fillStyle = "#e7faff";
            g.fillRect((1 - hush) * unit * 0.5 * f.speed, 0, unit * 0.09, 1.8);
          }
          g.restore();
        }
        g.save();
        g.globalCompositeOperation = "source-over";
        g.fillStyle = "rgba(0,3,19," + 0.58 * hush + ")";
        g.fillRect(0, 0, w, h);
        g.restore();
      }
      glow(cx, cy, unit * 0.56, c, 0.1 + p * 0.12);
      if (age >= 0 && age < 1) {
        const fade = (1 - age) ** 1.52;
        const strength = 0.36 + tier * 0.15;
        glow(cx, cy, h * (0.25 + age), c, fade * strength);
        if (peak) {
          glow(cx, cy, h * 1.32, "#fff8da", fade * 0.92);
          glow(cx, cy, h * 0.72, "#fff", fade);
        }
        glow(cx, cy, w * 0.62, c, fade);
        g.save();
        g.translate(cx, cy);
        for (const f of fragments.slice(0, peak ? 125 : 25 + tier * 12)) {
          g.save();
          g.rotate(f.angle);
          const r = (1 - Math.exp(-age * 4)) * f.speed * (peak ? h : w * 0.58);
          g.globalAlpha = fade;
          g.fillStyle = f.size > 2.5 ? "white" : c;
          g.fillRect(r, 0, (peak ? 110 : 32) * fade * f.speed, f.size * 0.7);
          g.restore();
        }
        g.restore();
      }
      if (phase === "stop") {
        const t = (now - start) / 1000;
        releaseFX(t, unit);
        if (t > 0.33) app.classList.add("emerging");
      } else if (p > 0.955) {
        g.globalCompositeOperation = "source-over";
        g.fillStyle = "rgba(0,4,14," + smooth((p - 0.955) / 0.045) * 0.48 + ")";
        g.fillRect(0, 0, w, h);
      }
    }
    g.restore();
  }
  let lastPaint = -1000;
  function tick(now) {
    const dt = Math.max(0, Math.min(0.25, (now - last) / 1000));
    last = now;
    if (
      phase === "upgrade" &&
      reward.origin === "preview" &&
      now - start > 3600
    ) {
      change("idle");
      paint();
    }
    if (phase === "charge" || phase === "rewind") {
      p = clamp(p + dt * (held || automatic ? 1 / 5 : -0.53));
      advance(now);
      turns = 28 * p + 68 * p * p;
      if (p <= 0) change("idle");
      if (p >= 1) {
        cols = digits(reward.amount).length;
        stop(now);
      }
    }
    if (phase === "stop" && now - start > Math.max(1020, 860 + (cols - 1) * 88))
      finish();
    const count = Math.floor(p * 5);
    if (lit !== count) {
      if (count > lit && count > 0 && phase === "charge")
        tone(330 * 2 ** (count / 6), 0.15);
      steps.forEach((el, i) => el.classList.toggle("active", i < count));
      lit = count;
    }
    if (phase !== "receipt") {
      const age = Math.max(0, now - pulse) / 1000;
      const beat = Math.max(0, 1 - age / 1.05);
      if (phase === "upgrade") idleAura(reduced ? 0 : now);
      else if (!reduced || frame === -1 || phase === "done")
        aura(
          reduced ? 0 : now,
          phase === "done" ? 0.18 : p,
          tier ? colors[tier] : null,
          reduced ? 0 : beat,
          phase === "done",
        );
      app.style.setProperty("--p", p);
      app.style.setProperty("--power", reduced ? 0 : p);
      drawCore(dt);
      if (tier && phase !== "done" && !reduced) {
        // Tint only the interior; retain the grade's alloy, hardware and logo.
        coreCtx.save();
        coreCtx.translate(256, 265);
        coreCtx.rotate(0.51);
        coreCtx.beginPath();
        coreCtx.roundRect(-78, -94, 156, 189, 38);
        coreCtx.clip();
        coreCtx.globalCompositeOperation = "color";
        coreCtx.globalAlpha = 0.93;
        coreCtx.fillStyle = colors[tier];
        coreCtx.fillRect(-82, -100, 164, 200);
        coreCtx.restore();
      }
      if ((phase !== "done" && phase !== "idle") || now - lastPaint > 110) {
        paint(now);
        lastPaint = now;
      }
      hardware(now);
      effects(now);
    } else g.clearRect(0, 0, w, h);
    anim = requestAnimationFrame(tick);
  }
  resize();
  boot();
  anim = requestAnimationFrame(tick);

  if (!embedded) document.getElementById("boxLoading")?.remove();
}
if (document.getElementById("app")) runCapsule(document);
