const $ = (s) => document.querySelector(s),
  app = $("#app"),
  press = $("#press"),
  auto = $("#auto"),
  video = $("video");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const PI = Math.PI,
  clamp = (x) => Math.min(1, Math.max(0, x)),
  mix = (a, b, p) => a + (b - a) * p;
let reward = rewardState.read().pending;
const query = Number(new URLSearchParams(location.search).get("amount"));
if (
  reward?.origin === "preview" &&
  query >= 3 &&
  query <= 99999 &&
  Number.isInteger(query) &&
  query !== reward.amount
) {
  const existing = rewardState.read();
  delete existing.pending;
  localStorage.setItem("xox.overdrive.v1", JSON.stringify(existing));
  reward = null;
}
if (!reward)
  reward = rewardState.issue(
    Number.isInteger(query) && query >= 3 && query <= 99999 ? query : 35,
  );
if (reward.origin === "new") sessionStorage.xoxStarter = "yes";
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
const digits = (n) => String(n).split("").map(Number);
const steps = [...document.querySelectorAll(".energy i")];
const palettes = ["#27bcff", "#01e4ff", "#31ffff", "#76e6ff", "#bafaff"];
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
new ResizeObserver(resize).observe(app);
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
  app.dataset.phase = x;
  const names = {
    idle: "起始獎金",
    charge: "充能中",
    rewind: "充能暫停",
    stop: "揭曉中",
    done: "獎金揭曉",
  };
  $("#label").textContent = names[x] || "先鋒盲盒";
  $(".sr").textContent =
    x === "done" ? reward.amount + " USDT" : names[x] || "";
  $("#press span").textContent =
    {
      idle: "長按充能",
      charge: automatic ? "自動充能中" : "持續按住",
      rewind: "繼續充能",
      stop: "能量釋放",
      done: "收下獎勵",
    }[x] || "";
  auto.textContent = automatic || x === "stop" ? "直接揭曉" : "自動充能";
}
function boot() {
  p = 0;
  held = automatic = false;
  activePointer = null;
  turns = 0;
  blast = -10000;
  lit = -1;
  start = performance.now();
  $("#receipt").hidden = true;
  $("#level").textContent = reward.origin === "vip8" ? "8" : "1";
  $("#reason").textContent =
    reward.origin === "vip8"
      ? "VIP 8　·　升級獎勵"
      : "首筆合資格成交　＋1,000 VIP XP";
  change("upgrade");
  $("#load")
    .getAnimations({ subtree: true })
    .forEach((a) => {
      a.cancel();
      a.play();
    });
  if (reduced) video.pause();
  else video.play().catch(() => {});
  if (reward.stage === "revealed") {
    finish(false);
  } else if (reward.stage === "opened") change("idle");
}
function begin(isAuto = false) {
  if (!["idle", "charge", "rewind"].includes(phase) || automatic) return;
  rewardState.set(reward, "opened");
  automatic = isAuto;
  held = !isAuto;
  change("charge");
  tone(120, 0.25, 0.05, 450);
  if (!reduced) video.play().catch(() => {});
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
document.addEventListener("visibilitychange", () => {
  if (document.hidden) release();
});
auto.onclick = () => {
  if (automatic || phase === "stop") finish();
  else begin(true);
};
press.onclick = (e) => {
  if (phase === "done" && (!ignoreRelease || e.detail === 0)) collect();
  else if (phase === "idle" && e.detail === 0) begin(true);
};
function collect() {
  rewardState.collect(reward);
  change("receipt");
  $("#receipt").hidden = false;
  $("#earned").textContent = reward.amount.toLocaleString("en-US") + " USDT";
  $("#historyLevel").textContent = reward.origin === "vip8" ? "8" : "1";
  $("#return").focus({ preventScroll: true });
}
function replay(amount) {
  history.replaceState(null, "", "reveal.html?amount=" + amount);
  reward = rewardState.issue(amount);
  boot();
}
for (const [title, n] of [
  ["保底 3", 3],
  ["35", 35],
  ["99,999", 99999],
]) {
  const b = document.createElement("button");
  b.textContent = title;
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
    const from = turns * (1 + i * 0.093) + (i === cols - 1 ? 3 : 0);
    const count = v + 10 * Math.ceil((from + 6 + i * 1.2 - v) / 10);
    return { from, count };
  });
  tone(270, 0.74, 0.05, 990);
}
function finish(burst = true) {
  if (phase === "done") return;
  rewardState.set(reward, "revealed");
  change("done");
  video.pause();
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
  const target = digits(reward.amount);
  cols = rest && !done ? 1 : target.length;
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
        ? 3
        : turns * (1 + i * 0.093) + (i === cols - 1 ? 3 : 0);
    if (phase === "stop") {
      const progress = clamp((now - start) / (780 + i * 88));
      pos = mix(targets[i].from, targets[i].count, 1 - (1 - progress) ** 2.5);
    }
    if (reduced && !done) pos = i === cols - 1 ? 3 : 0;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - step * 0.5, 0, step, H);
    ctx.clip();
    if (!done && !rest) {
      const glass = ctx.createLinearGradient(x - step / 2, 0, x + step / 2, 0);
      ["#65bcff44", "#0651c024", "#03091622", "#08225055", "#54acff55"].forEach(
        (v, j) => glass.addColorStop([0, 0.065, 0.45, 0.94, 1][j], v),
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
      const colors = done
        ? ["#fffbd1", "#ffe174", "#ffa509", "#fff4ab", "#ffaf10", "#fff2a3"]
        : ["#b3d1f3", "#ffffff", "#bad1ef", "#f8ffff", "#92b4dd", "#ffffff"];
      colors.forEach((v, k) =>
        grad.addColorStop([0, 0.16, 0.42, 0.51, 0.8, 1][k], v),
      );
      ctx.fillStyle = done ? "#965112" : "#355581";
      ctx.shadowColor = done ? "#ffab12aa" : "#349bff88";
      ctx.shadowBlur = 13;
      ctx.fillText(glyph, 0, 4, step * 0.94);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = done ? "#fff7bd" : "#e5f6ff";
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
function effects(now) {
  g.clearRect(0, 0, w, h);
  if (phase === "receipt" || reduced) return;
  const time = now / 1000,
    elapsed = Math.max(0, now - blast) / 1000;
  g.save();
  g.globalCompositeOperation = "lighter";
  if (phase === "done") {
    if (elapsed < 2.6) {
      for (let i = 0; i < 15; i++) {
        const angle = (2 * PI * i) / 15 + 0.1 * elapsed;
        g.save();
        g.translate(cx, cy);
        g.rotate(angle);
        const grad = g.createLinearGradient(0, 0, 0, -w);
        grad.addColorStop(0, "#fff4ad");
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
        glow(cx, cy, w * 0.85, "#ffebad", 1 - r);
        g.beginPath();
        g.arc(cx, cy, w * r, 0, 2 * PI);
        g.strokeStyle = "#ffdf74";
        g.lineWidth = 6 * clamp(1 - r);
        g.globalAlpha = clamp(1 - r);
        g.stroke();
      }
      for (const f of fragments) {
        const t = elapsed - f.delay;
        if (t < 0) continue;
        const d = w * f.speed * (1 - Math.exp(-t * 3.5)),
          a = f.angle;
        const x = cx + Math.cos(a) * d,
          y = cy + Math.sin(a) * d + t * t * h * 0.31 - t * h * 0.29;
        g.save();
        g.translate(x, y);
        g.rotate(a + t * 4);
        g.globalAlpha = clamp((2.45 - t) * 1.1);
        g.fillStyle = f.speed > 0.87 ? "#fff3b3" : "#ffb324";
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
    glow(x, y, f.size, "#3cafff", 0.3 + 0.22 * Math.sin(f.angle + time * 2));
  }
  if (p > 0) {
    const energy = phase === "stop" ? 1 : p;
    glow(cx, cy, w * 0.45, "#007cfc", energy * 0.44);
    g.shadowColor = "#05cfff";
    g.shadowBlur = 5;
    for (let j = 0; j < 3; j++) {
      g.beginPath();
      for (let k = 0; k <= 90; k++) {
        const t = k / 90,
          ang = t * 9 + time * 6 + (2 * PI * j) / 3;
        const r = w * (0.27 - 0.22 * t + 0.05 * Math.sin(t * 4));
        const x = cx + w * 0.1 * Math.sin((t - 0.3) * 4) + r * Math.cos(ang),
          y = cy + (cy - dy) * (0.64 - t * 1.73) + r * 0.43 * Math.sin(ang);
        if (k === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.strokeStyle = "#018cff";
      g.lineWidth = 7 + j;
      g.globalAlpha = 0.05 + energy * 0.17;
      g.stroke();
      g.strokeStyle = palettes[j];
      g.lineWidth = 1.5 + j * 0.55;
      g.globalAlpha = 0.28 + energy * 0.52;
      g.stroke();
    }
    g.shadowBlur = 0;
    for (let j = 0; j < 68; j++) {
      const f = fragments[j],
        q = (time * f.speed * 1.45 + f.angle) % 1;
      const x =
        cx +
        (q - 0.5) * w * 0.21 +
        Math.sin(f.angle * 10 + q * 4) * w * (0.33 - 0.22 * q);
      const y = cy + (cy - dy) * (0.8 - 2 * q);
      g.globalAlpha = clamp(energy * 1.65) * Math.sin(q * PI);
      g.fillStyle = "#acfdff";
      g.fillRect(x, y, 1 + f.size * 0.45, f.size * (1 + energy * 2));
    }
    if (phase === "stop")
      glow(cx, cy, w * 0.55, "#cfffff", clamp((now - start) / 1030) * 0.68);
  }
  g.restore();
}
let lastPaint = -1000;
function tick(now) {
  const dt = Math.max(0, Math.min(0.25, (now - last) / 1000));
  last = now;
  if (phase === "upgrade" && now - start > 1850) {
    change("idle");
    paint();
  }
  if (phase === "charge" || phase === "rewind") {
    p = clamp(p + dt * (held || automatic ? 1 / 3.8 : -0.53));
    turns = 76 * p;
    if (p <= 0) change("idle");
    if (p >= 1) {
      cols = digits(reward.amount).length;
      stop(now);
    }
  }
  if (phase === "stop" && now - start > 860 + (cols - 1) * 88) finish();
  const count = Math.floor(p * 5);
  if (lit !== count) {
    if (count > lit && count > 0 && phase === "charge")
      tone(330 * 2 ** (count / 6), 0.15);
    steps.forEach((el, i) => el.classList.toggle("active", i < count));
    lit = count;
  }
  if (phase !== "receipt") {
    app.style.setProperty("--p", p);
    app.style.setProperty("--power", reduced ? 0 : p);
    if (!reduced && Math.abs(video.playbackRate - (1 + p * 1.6)) > 0.1)
      video.playbackRate = 1 + p * 1.6;
    if ((phase !== "done" && phase !== "idle") || now - lastPaint > 110) {
      paint(now);
      lastPaint = now;
    }
    effects(now);
  } else g.clearRect(0, 0, w, h);
  anim = requestAnimationFrame(tick);
}
resize();
boot();
anim = requestAnimationFrame(tick);
