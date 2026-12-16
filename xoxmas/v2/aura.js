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
  function attach(host, grade, vipTier = null) {
    const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const power = vipTier == null ? grade/6 : vipTier/11;
    const motion = vipTier == null ? grade : [0,1,2,3,4,1,5,3,4,6,5,6][vipTier];
    const tempo = .72 + power*.85;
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
      // The alloy controls motion. Only the locked prize controls the reveal colour.
      if (now && !quiet) {
        const time=t*tempo, force=(.42+.36*power+.22*energy)*(revealed?.48:1);
        g.save();
        for(let i=0;i<8+power*23;i++){
          const a=(i*.618034+.23)%1, side=i%2?1:-1;
          const u=(time*(.22+.21*a)+i*.4142)%1;
          const x=side*(.11+.32*a+.026*sin(time*3+i));
          const y=vipTier===5||vipTier===8 ? .9*u-.45 : .45-.9*u;
          const r=.003+.007*a;
          g.globalAlpha=force*sin(Math.PI*u);
          g.fillStyle=g.strokeStyle=accent||((motion===5||motion===6)&&i%3===0?"#ffd891":i%2?bright:base);
          g.lineWidth=.002;
          g.beginPath();
          switch(motion){
            case 0: // updraft
              g.moveTo(x,y);g.lineTo(x+.008*sin(i+time),y+.022*a);g.stroke();break;
            case 1: // ice scintillation
              g.globalAlpha*=sin(5*time+i)**6;
              g.fillRect(x-r*2,y,r*4,.002);g.fillRect(x,y-r*3,.002,r*6);break;
            case 2: // tumbling foil
              g.save();g.translate(x,-y);g.rotate(time+i);
              g.fillRect(-r,-r*.5,2*r*cos(i+time*4),r);g.restore();break;
            case 3: // ribbons
            case 5: // twin plumes
              g.globalAlpha*=.29;
              g.lineWidth=.002+a*.004;
              g.moveTo(x,y);
              g.bezierCurveTo(x+.07*sin(i+time),y-.08,side*(motion===5 ? (vipTier===10?.42:.08) : (vipTier===7?.18:.38)),y-.19,x,y-.31);
              g.stroke();break;
            case 4: // prism
              g.moveTo(x,y-3*r);g.lineTo(x+r,y);g.lineTo(x-r,y+2*r);g.closePath();
              g.globalAlpha*=.62;g.fill();break;
            case 6: // depth streaks
              {const dist=vipTier===9?.52-.4*u*u:.12+.4*u*u,dx=cos(i*2.4),dy=sin(i*2.4);
              g.moveTo(dx*dist,dy*dist);g.lineTo(dx*(dist+.08*u),dy*(dist+.08*u));g.stroke();}
          }
        }
        g.restore();
      }
      g.globalAlpha = 1;
    };
  }
  function idle(host, grade, playing = true, vipTier = null) {
    const paint = attach(host, grade, vipTier);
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
