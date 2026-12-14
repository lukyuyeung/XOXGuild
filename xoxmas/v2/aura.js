// Atmospheric particles stay tied to the shell. A separate wave belongs to the award.
const Aura = (() => {
  const hues = [
    "#ff8621",
    "#bbdeff",
    "#ffcc34",
    "#16ffd3",
    "#4dcaff",
    "#ca56ff",
    "#128aff",
  ];
  const hot = [
    "#ffd28a",
    "#ffffff",
    "#fff9ac",
    "#99ffef",
    "#bdffff",
    "#ffd276",
    "#96f6ff",
  ];
  const sin = Math.sin,
    cos = Math.cos,
    tau = 2 * Math.PI;
  let seed = 172;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const particles = Array.from({ length: 124 }, () => [
    random(),
    random(),
    random(),
    random(),
  ]);
  const tile = Float32Array.from({ length: 4096 }, random);
  function noise(x, y) {
    const u = Math.floor(x),
      v = Math.floor(y),
      s = x - u,
      t = y - v;
    const at = (i, j) => tile[((j & 63) << 6) + (i & 63)];
    return (
      (at(u, v) * (1 - s) + at(u + 1, v) * s) * (1 - t) +
      (at(u, v + 1) * (1 - s) + at(u + 1, v + 1) * s) * t
    );
  }
  let mist;
  function cloud() {
    if (mist) return mist;
    mist = document.createElement("canvas");
    mist.width = mist.height = 144;
    const ctx = mist.getContext("2d"),
      data = ctx.createImageData(144, 144);
    for (let j = 0; j < 144; j++)
      for (let i = 0; i < 144; i++) {
        const x = i / 72 - 1,
          y = j / 72 - 1,
          edge = Math.max(0, 1 - x * x - y * y);
        let v = 0;
        for (let f = 2; f <= 64; f *= 2)
          v += (noise(20 + x * f, 28 + y * f) - 0.5) * Math.pow(2 / f, 0.53);
        data.data.set(
          [
            255,
            255,
            255,
            Math.min(255, Math.max(0, 0.45 + v) * 255 * edge ** 1.5),
          ],
          4 * (j * 144 + i),
        );
      }
    ctx.putImageData(data, 0, 0);
    return mist;
  }
  const clouds = new Map();
  function puff(color) {
    if (!clouds.has(color)) {
      let a = document.createElement("canvas");
      a.width = a.height = 144;
      let g = a.getContext("2d");
      g.drawImage(cloud(), 0, 0);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = color;
      g.fillRect(0, 0, 144, 144);
      clouds.set(color, a);
    }
    return clouds.get(color);
  }
  function attach(host, grade) {
    const canvas = document.createElement("canvas");
    canvas.className = "atmosphere";
    canvas.setAttribute("aria-hidden", "true");
    host.prepend(canvas);
    const g = canvas.getContext("2d"),
      base = hues[grade],
      spark = hot[grade];
    host.style.setProperty("--alloy", base);
    let clock = 0,
      prev = 0;
    return function paint(
      now,
      energy = 0,
      accent = null,
      beat = 0,
      revealed = false,
    ) {
      if (!canvas.clientWidth) return;
      clock += Math.min(60, now - prev) * 0.001 * (1 + energy * 2.1);
      prev = now;
      const t = clock,
        w = canvas.clientWidth,
        h = canvas.clientHeight,
        d = Math.min(devicePixelRatio, 1.6);
      if (
        canvas.width !== Math.round(w * d) ||
        canvas.height !== Math.round(h * d)
      ) {
        canvas.width = Math.round(w * d);
        canvas.height = Math.round(h * d);
      }
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, w, h);
      const unit = Math.min(w, h);
      g.translate(w / 2, h / 2);
      g.scale(unit, unit);
      if (revealed) g.translate(0, -0.09);
      const bright = accent || spark;
      g.globalCompositeOperation = "lighter";
      if (grade > 0 || energy > 0.25) {
        for (let j = 0; j < 10 + grade * 2; j++) {
          const [a, b, c] = particles[j];
          const u = (a + t * (0.072 + 0.03 * b)) % 1;
          const x =
            (j % 2 ? 1 : -1) * (0.29 + 0.11 * sin(a * 45 + u * 5)) -
            0.12 * (1 - u);
          const y = 0.51 - u * 0.94;
          const size = 0.44 + c * 0.35 + energy * 0.17;
          g.save();
          g.translate(x, y);
          g.rotate(t * 0.3 + j * 4);
          g.globalAlpha =
            (0.22 + grade * 0.035 + energy * 0.23) * sin(u * Math.PI) ** 1.4;
          g.drawImage(
            puff(j % 3 === 0 ? bright : base),
            -size / 2,
            -size / 2,
            size,
            size,
          );
          g.restore();
        }
      }
      for (
        let i = 0;
        i < 16 + grade * 9 + Math.floor(energy * 46) + (grade === 2 ? 25 : 0);
        i++
      ) {
        const [a, b, c, d] = particles[i],
          u = (a + t * (0.11 + 0.15 * b)) % 1;
        let x = (c - 0.5) * 1.27 + 0.055 * sin(u * 6 + a * 25),
          y = 0.5 - u;
        if (grade === 6) {
          const theta = c * tau + u * 1.55,
            r = 0.66 - 0.46 * u;
          x = cos(theta) * r;
          y = sin(theta) * r * 0.87;
        }
        g.globalAlpha = sin(u * Math.PI) * (0.54 + 0.45 * b);
        g.fillStyle = i % 3 ? bright : base;
        const r = 0.0015 + d * 0.004;
        if (grade >= 4 && i % 7 === 0) {
          g.save();
          g.translate(x, y);
          g.rotate(t * 0.62 + 19 * c);
          g.scale(r * 3, r * 6);
          for (const side of [-1, 1]) {
            g.fillStyle = side === 1 ? bright : "#fff";
            g.beginPath();
            g.moveTo(0, -1.6);
            g.lineTo(side, 0.25);
            g.lineTo(0, 1);
            g.fill();
          }
          g.restore();
        } else {
          g.fillRect(x, y, r, r * (grade === 0 ? 3 : 1.3));
          if (grade >= 2 && i % 6 === 0) {
            g.fillRect(x - r * 2, y, r * 5, r * 0.35);
            g.fillRect(x, y - 3 * r, r * 0.35, r * 6);
          }
        }
      }
      if (!revealed && (grade === 3 || grade === 6 || beat > 0.1)) {
        for (let i = 0; i < 2; i++) {
          const k = (t * 0.37 + i * 0.5) % 1;
          g.globalAlpha = (1 - k) * (0.4 + energy * 0.32);
          g.strokeStyle = i ? bright : base;
          g.lineWidth = 0.003;
          g.beginPath();
          g.arc(0, 0, 0.25 + 0.36 * k, 0, tau);
          g.stroke();
        }
      }
      if (!revealed && (grade >= 5 || beat > 0.04)) {
        for (let j = 0; j < (grade === 6 ? 5 : 3); j++) {
          const a = t * 0.39 + j * 2.4,
            v = Math.floor(t * 7 + j);
          g.globalAlpha =
            Math.min(1, 0.42 + energy * 0.44 + beat) *
            (0.7 + 0.3 * sin(t * 6 + j));
          g.beginPath();
          for (let k = 0; k < 25; k++) {
            const angle = a + k * 0.051,
              r =
                0.37 +
                0.019 * sin(k * 1.41 + v * 9.5) +
                0.013 * sin(k * 5 + v) +
                0.06 * beat;
            g.lineTo(r * cos(angle), r * sin(angle));
          }
          g.strokeStyle = j % 2 ? base : bright;
          g.shadowColor = g.strokeStyle;
          g.shadowBlur = 9;
          g.lineWidth = 0.005;
          g.stroke();
          g.shadowBlur = 0;
          g.strokeStyle = "#f6ffff";
          g.lineWidth = 0.0025;
          g.stroke();
        }
      }
      g.globalAlpha = 1;
    };
  }
  function idle(host, grade, playing = true) {
    const paint = attach(host, grade);
    let task,
      active = false;
    function loop(now) {
      if (!host.isConnected) return;
      paint(now);
      if (active) task = requestAnimationFrame(loop);
    }
    function toggle(play) {
      cancelAnimationFrame(task);
      active = play;
      task = requestAnimationFrame(loop);
    }
    toggle(playing);
    return toggle;
  }
  return { attach, idle, hues };
})();
