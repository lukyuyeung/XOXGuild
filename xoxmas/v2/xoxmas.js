const art = '../assets/xoxmas-v8/';
const cleanArt = '../assets/xoxmas-v10/';
const rewardArtVersions = [3, 3, 3, 3, 3];
const rewardArtVersion = index => '?v=' + rewardArtVersions[index];
const giftArt = ['gift-0.png', 'gift-1.png', 'gift-2.png', 'gift-3.png', 'gift-4.png'];
const giftArtVersions = [2, 2, 2, 3, 3];
const rewards = [
  ['永久 4.5 bps 手續費', '累計交易量達 1,000,000 USDT\n即可解鎖永久手續費優惠'],
  ['20% Bonus Credit', '入金可享 20% Bonus Credit，最高 $5,000。'],
  ['Buy $10 Gift $10', '買 $10，送 $10。'],
  ['登記送 $5 Trial Fund', '完成登記可獲 $5 Trial Fund。'],
  ['爆倉返還', '交易量達到指定門檻後，可分階段解鎖返還。詳情待公布。']
];
const scene = document.querySelector('.scene');
const giftArea = document.querySelector('.gifts');
const benefit = document.querySelector('.benefit');
const guild = document.querySelector('.guild');
const rewardArt = benefit.querySelector('img');
const collect = benefit.querySelector('button');
const count = document.querySelector('output');
const opened = new Set();
let selected;
let previousFocus;

function openDialog(dialog, trigger) {
  previousFocus = trigger;
  scene.classList.add('paused');
  scene.classList.remove('intro');
  dialog.showModal();
}

const gifts = rewards.map(([title, copy], index) => {
  const button = document.createElement('button');
  button.className = 'gift gift-' + index;
  button.setAttribute('aria-label', '拆開禮物：' + title);
  button.innerHTML = '<img alt=""><span class="tooltip"></span>';
  button.firstElementChild.src = cleanArt + giftArt[index] + '?v=' + giftArtVersions[index];
  button.lastElementChild.textContent = '拆開禮物';
  button.addEventListener('click', () => {
    selected = index;
    rewardArt.src = cleanArt + 'reward-' + index + '.png' + rewardArtVersion(index);
    document.querySelector('#benefit-title').textContent = title;
    document.querySelector('#benefit-copy').textContent = copy;
    collect.textContent = opened.has(index) ? '返回' : '收下禮物';
    openDialog(benefit, button);
  });
  giftArea.append(button);
  return {button};
});

collect.addEventListener('click', () => {
  if (opened.has(selected)) {
    benefit.close();
    return;
  }
  showGift(selected);
  try { sessionStorage.xoxGifts = JSON.stringify([...opened]); } catch {}
  benefit.close();
});

function showGift(selected) {
  opened.add(selected);
  const {button: gift} = gifts[selected];
  gift.classList.add('opened');
  gift.firstElementChild.src = cleanArt + 'reward-' + selected + '.png' + rewardArtVersion(selected);
  gift.firstElementChild.hidden = false;
  gift.lastElementChild.textContent = rewards[selected][0];
  gift.setAttribute('aria-label', '查看福利：' + rewards[selected][0]);
  count.value = '(' + opened.size + '/5)';
}
try {
  for (const index of JSON.parse(sessionStorage.xoxGifts || '[]')) {
    if (Number.isInteger(index) && gifts[index]) showGift(index);
  }
} catch {}

document.querySelector('.window').addEventListener('click', event => {
  guild.querySelector('h2').textContent = 'Guild 预告';
  guild.querySelector('.preview-placeholder').textContent = 'Guild 预告正在按新风格重新制作。';
  openDialog(guild, event.currentTarget);
});

for (const dialog of [benefit, guild]) {
  dialog.addEventListener('close', () => {
    scene.classList.remove('paused');
    previousFocus?.focus({preventScroll: true});
  });
}
document.addEventListener('visibilitychange', () => {
  scene.classList.toggle('offscreen', document.hidden);
});

const giftTransition = document.querySelector('.gift-transition');
const giftAnimation = fetch('../assets/gift.json').then(response => {
  if (!response.ok) throw new Error('Gift animation unavailable');
  return response.json();
}).then(async data => {
  const assets = new Map(await Promise.all(data.assets.map(asset => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve([asset.id, image]);
    image.onerror = reject;
    image.src = asset.p.startsWith('data:') ? asset.p : asset.u + asset.p;
  }))));
  return {data, assets};
});

function giftValue(property, frame) {
  if (!property.a) return property.k;
  const keys = property.k;
  if (frame <= keys[0].t) return keys[0].s;
  for (let index = 0; index < keys.length - 1; index++) {
    const from = keys[index], to = keys[index + 1];
    if (frame > to.t) continue;
    if (from.h) return from.s;
    const progress = (frame - from.t) / (to.t - from.t);
    const start = Array.isArray(from.s) ? from.s : [from.s];
    const end = Array.isArray(to.s) ? to.s : [to.s];
    return start.map((value, component) => {
      const x1 = Array.isArray(from.o?.x) ? from.o.x[component] : from.o?.x ?? 0;
      const y1 = Array.isArray(from.o?.y) ? from.o.y[component] : from.o?.y ?? 0;
      const x2 = Array.isArray(to.i?.x) ? to.i.x[component] : to.i?.x ?? 1;
      const y2 = Array.isArray(to.i?.y) ? to.i.y[component] : to.i?.y ?? 1;
      let low = 0, high = 1;
      for (let step = 0; step < 12; step++) {
        const mid = (low + high) / 2;
        const x = 3 * (1 - mid) ** 2 * mid * x1 + 3 * (1 - mid) * mid ** 2 * x2 + mid ** 3;
        if (x < progress) low = mid; else high = mid;
      }
      const t = (low + high) / 2;
      const eased = 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t ** 2 * y2 + t ** 3;
      return value + ((end[component] ?? end[0]) - value) * eased;
    });
  }
  return keys[keys.length - 1].s;
}

async function playGiftAnimation({data, assets}, cancelled) {
  const canvas = giftTransition.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  giftTransition.hidden = false;
  const duration = (data.op - data.ip) / data.fr * 1000;
  const start = performance.now();
  await new Promise(resolve => {
    const draw = now => {
      if (cancelled()) return resolve();
      const elapsed = Math.min(now - start, duration);
      const frame = Math.min(data.op - 0.001, data.ip + elapsed * data.fr / 1000);
      ctx.clearRect(0, 0, data.w, data.h);
      for (const layer of [...data.layers].reverse()) {
        if (frame < layer.ip || frame >= layer.op) continue;
        const asset = assets.get(layer.refId);
        if (!asset) continue;
        const ks = layer.ks;
        const [x, y] = giftValue(ks.p, frame);
        const [anchorX, anchorY] = giftValue(ks.a, frame);
        const [scaleX, scaleY] = giftValue(ks.s, frame);
        const rotation = giftValue(ks.r, frame);
        const opacity = giftValue(ks.o, frame);
        ctx.save();
        ctx.globalAlpha = (Array.isArray(opacity) ? opacity[0] : opacity) / 100;
        ctx.translate(x, y);
        ctx.rotate((Array.isArray(rotation) ? rotation[0] : rotation) * Math.PI / 180);
        ctx.scale(scaleX / 100, scaleY / 100);
        ctx.drawImage(asset, -anchorX, -anchorY);
        ctx.restore();
      }
      if (elapsed < duration) requestAnimationFrame(draw); else resolve();
    };
    requestAnimationFrame(draw);
  });
}

async function runLaunch() {
  const launch = document.querySelector('.launch');
  if (location.hash === "#home" || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    launch.hidden = true;
    return;
  }
  scene.inert = true;
  const ctx = launch.querySelector('canvas').getContext('2d');
  const progress = launch.querySelector('.loading-bar');
  const image = url => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
  let timeout;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timeout);
    launch.hidden = true;
    giftTransition.hidden = true;
    scene.inert = false;
  };
  launch.addEventListener("click",finish,{once:true});
  timeout = setTimeout(finish, 18000);
  try {
    const old = await image(art + 'old-logo.png');
    ctx.drawImage(old, 0, 0, 756, 238);
    const timings = window.XOX_LOGO_TIMINGS || await fetch(art + 'logo-timing.json').then(r => {
      if (!r.ok) throw new Error('Logo timing unavailable');
      return r.json();
    });
    const frames = await Promise.all(timings.map((_, index) => image(art + 'logo-frames/' + String(index).padStart(3, '0') + '.webp')));
    if (finished) return;
    await new Promise(resolve => setTimeout(resolve, 250));
    const ends = []; let total = 0;
    timings.forEach(duration => ends.push(total += duration));
    let start;
    await new Promise(resolve => {
      const draw = now => {
        if (finished) return resolve();
        if (start === undefined) start = now;
        const elapsed = now - start;
        let i = ends.findIndex(end => elapsed < end);
        if (i < 0) i = frames.length - 1;
        ctx.drawImage(frames[i], 0, 0, 756, 238);
        const pct = Math.min(100, elapsed / total * 100);
        progress.firstElementChild.style.width = pct + '%';
        progress.setAttribute('aria-valuenow', Math.round(pct));
        if (elapsed >= total) return resolve();
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    });
    if (finished) return;
    const gift = await giftAnimation;
    if (finished) return;
    await new Promise(resolve => setTimeout(resolve, 300));
    if (finished) return;
    giftTransition.hidden = false;
    giftTransition.getBoundingClientRect();
    giftTransition.classList.add('visible');
    launch.classList.add('handoff');
    const giftPlayback = playGiftAnimation(gift, () => finished);
    await new Promise(resolve => setTimeout(resolve, 400));
    launch.hidden = true;
    await giftPlayback;
    if (finished) return;
    await new Promise(resolve => setTimeout(resolve, 2000));
    if (finished) return;
    giftTransition.classList.add('fade-out');
    await new Promise(resolve => setTimeout(resolve, 600));
    finish();
  } catch {
    finish();
  }
}
runLaunch();
