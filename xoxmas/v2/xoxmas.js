const art = '../assets/xoxmas-v8/';
const cleanArt = '../assets/xoxmas-v10/';
const badgeSrc = i => i === 1 ? cleanArt + 'reward-1.png' : 'gift-art-' + i + '.webp';
const giftArt = ['gift-0.png', 'gift-1.png', 'gift-2.png', 'gift-3.png', 'gift-4.png'];
const giftArtVersions = [2, 2, 2, 3, 3];
const rewards = [
 ['VIP 永久保級','升級後，手續費永久減免','即使暫停交易，也能保留\n已達到的 VIP 等級及優惠費率。'],
 ['20% Bonus Credit','最高加送 5,000 USDT 保證金','入金滿 1,000 USDT 即享 20% 加成，僅作保證金，不可提取。\n提款時按比例扣減。'],
 ['10 USDT 體驗金','可獨立使用，也可搭配本金','可用 10 USDT 直接開倉，\n或加上自有資金提高開倉金額。'],
 ['5 USDT 體驗券','一張券包辦全部開倉保證金','開倉時選用體驗券，\n無需使用自己的資金。'],
 ['XOX Rewind','返還手續費差額的 150%','按活動最終 VIP 費率重算。\n每多付 10 USDT，返還 15 USDT。']
];
const scene = document.querySelector('.scene');
const giftArea = document.querySelector('.gifts');
const benefit = document.querySelector('.benefit');
const guild = document.querySelector('.guild');
let rewardArt = benefit.querySelector('.reward-art');
const badges = rewards.map((_,i)=>{
 const img=new Image();
 img.className='reward-art';
 img.alt=rewards[i][0];
 img.src=badgeSrc(i);
 return img;
});
let openingGift=false;
const collect = benefit.querySelector('.collect');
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

const details=[
['即使暫停交易，也能保留已達到的 VIP 等級與優惠費率。','VIP 0 → VIP 7','費率依市場及掛單或吃單而定。','活動期間每 1 USD 有效交易量獲 2 VIP XP，永久累積。'],
['入金滿 1,000 USDT 即享 20% 加成，僅作保證金，不可提取。','1,000 入金 ＋ 200 加成','可用保證金合計 1,200 USDT。入金 25,000 USDT 即達加成上限 5,000 USDT。','加成只可作保證金，不可提取。中途提款按比例扣減加成。'],
['可單獨開倉，也可搭配自有資金，最多抵扣 10 USDT 虧損或費用。','10 體驗金 ＋ 20 自有資金','合計可用 30 USDT 作保證金。體驗金亦可抵扣交易虧損或費用，最多 10 USDT。','新戶首筆體驗交易寶箱與 VIP 升級盲盒分開計算。'],
['無需入金。每張券提供固定 5 USDT 保證金，不能加入自有資金。','5 USDT × 10 倍槓桿','50 USDT 是倉位價值，並非獎金。','槓桿會放大損益。若要加入本金，可選 10 USDT 體驗金。'],
['活動期間新開戶並至少升一級，即可按期末核實等級回算合資格成交。','VIP 0 → VIP 7','從開戶至活動截止，逐筆依原市場及掛單或吃單身分按 VIP 7 費率重算，包括升級當筆。','核實後分階段解鎖。']
];
const examples = [
  ['保級示例','VIP 0 → VIP 7','暫停交易一個月','保留 VIP 7','再交易時沿用 VIP 7 費率'],
  ['入金示例','1,000 USDT','20% 加成','+200 USDT','可用保證金 1,200 USDT'],
  ['混合開倉','10 USDT 體驗金','加入自有資金','+20 USDT','共 30 USDT 開倉保證金'],
  ['槓桿示例','5 USDT 體驗券','選用槓桿','10 倍','倉位價值 50 USDT'],
  ['手續費回算','VIP 0 → VIP 7','升級期間實付','100 USDT','按 VIP 7 重算','80 USDT','多付差額','20 USDT','20 × 150% ＝ 30 USDT 返還']
];
const exampleButton = document.querySelector('#example');
function showExample(index, expanded) {
  const [title,value]=rewards[index];
  const [lead,,explain,note]=details[index];
  const [kind,headline,...rows]=examples[index];
  const result=rows.pop();
  const terms=document.querySelector('#terms');
  terms.innerHTML='<small>'+kind+'</small><h3>'+headline+'</h3><dl>'+rows.map((s,i)=>i%2?'<dd>'+s+'</dd>':'<dt>'+s+'</dt>').join('')+'</dl><b>'+result+'</b>';
  terms.hidden=!expanded;
  rewardArt.hidden=expanded;
  benefit.classList.toggle('expanded',expanded);
  exampleButton.setAttribute('aria-expanded',expanded);
  exampleButton.textContent=expanded?'返回介紹':index===4?'返還試算':'查看示例';
  document.querySelector('#benefit-title').textContent=title;
  document.querySelector('#benefit-value').textContent=value;
  document.querySelector('#benefit-copy').textContent=expanded?explain+' '+note:lead;
  document.querySelector('#vip-link').hidden=!(expanded && index===0);
  benefit.querySelector('.gift-scroll').scrollTop=0;
}
exampleButton.onclick=()=>showExample(selected,!benefit.classList.contains('expanded'));
const gifts = rewards.map(([title], index) => {
  const button = document.createElement('button');
  button.className = 'gift gift-' + index;
  button.setAttribute('aria-label', '拆開禮物：' + title);
  button.innerHTML = '<img alt=""><span class="tooltip"></span>';
  button.firstElementChild.src = cleanArt + giftArt[index] + '?v=' + giftArtVersions[index];
  button.lastElementChild.textContent = '拆開禮物';
  button.addEventListener('click', async () => {
    if(openingGift||benefit.open)return;
    openingGift=true;
    const next=badges[index];
    try{await next.decode()}catch{
      next.src=badgeSrc(index);
      try{await next.decode()}catch{openingGift=false;button.lastElementChild.textContent='圖片載入失敗，請重試';return}
    }
    openingGift=false;
    selected=index;
    rewardArt.replaceWith(next);
    rewardArt=next;
    showExample(index,false);
    collect.textContent = opened.has(index) ? '返回' : '收下禮物';
    openDialog(benefit, button);benefit.querySelector(".gift-scroll").scrollTop=0;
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
  if (opened.size===5) scene.classList.add('complete');
  try { sessionStorage.xoxGifts = JSON.stringify([...opened]); } catch {}
  benefit.close();
});

function showGift(selected) {
  opened.add(selected);
  const {button: gift} = gifts[selected];
  gift.classList.add('opened');
  gift.firstElementChild.src = badgeSrc(selected);
  gift.firstElementChild.hidden = false;
  gift.lastElementChild.textContent = rewards[selected][0];
  gift.setAttribute('aria-label', '查看福利：' + rewards[selected][0]);
  count.value = '(' + opened.size + '/5)'; if(opened.size===5)document.querySelector('.prompt span').textContent='已收集全部禮物';
}
try {
  if(location.hash)for (const index of JSON.parse(sessionStorage.xoxGifts || '[]')) {
    if (Number.isInteger(index) && gifts[index]) showGift(index);
  }
} catch {}

document.querySelector('.window').addEventListener('click', event => {
  guild.querySelector('h2').textContent = 'Guild 預告';
  guild.querySelector('.preview-placeholder').textContent = 'XOX Guild 即將啟航。';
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
const loadGift = () => fetch('../assets/gift.json').then(response => {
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
      ctx.save();
      ctx.translate(data.w*.13,data.h*.07);
      ctx.scale(.74,.74);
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
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const u=Math.max(0,elapsed/duration-.32)/.68;
        ctx.save();
        ctx.translate(data.w*.5,data.h*.54);
        ctx.globalCompositeOperation='lighter';
        const halo=ctx.createRadialGradient(0,0,0,0,0,data.w*.34);
        halo.addColorStop(0,'#ffc566');halo.addColorStop(1,'#ffb24300');
        ctx.globalAlpha=.4*Math.sin(Math.PI*u);
        ctx.fillStyle=halo;ctx.fillRect(-data.w/2,-data.h/2,data.w,data.h);
        for(let j=0;j<42;j++){
          const angle=2.4*j, r=data.w*(.09+(1-(1-u)**3)*(.16+.15*(j%7)/7));
          ctx.globalAlpha=Math.sin(u*Math.PI)**.6;
          ctx.fillStyle=j%2?'#ffdc87':'#fff';
          const x=Math.cos(angle)*r,y=Math.sin(angle)*r+u*u*90;
          ctx.fillRect(x-2,y-6,4,12);ctx.fillRect(x-6,y-2,12,4);
        }
        ctx.restore();
      }
      ctx.restore();
      if (elapsed < duration) requestAnimationFrame(draw); else resolve();
    };
    requestAnimationFrame(draw);
  });
}

async function runLaunch() {
  const launch = document.querySelector('.launch');
  if (giftShortcut) {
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
  const retry=launch.querySelector('button');
  const status=document.querySelector('#loadStatus');
  retry.hidden=true;
  let playing=false;
  retry.onclick=()=>location.reload();
  const fail=()=>{
    if(finished)return;
    finished=true;clearTimeout(timeout);
    status.textContent="素材載入未完成";
    retry.textContent="重新載入";retry.hidden=false;
  };
  timeout=setTimeout(fail,60000);
  try {
    const old = await image(art + 'old-logo.png');
    ctx.drawImage(old, 0, 0, 756, 238);
    const timings = window.XOX_LOGO_TIMINGS || await fetch(art + 'logo-timing.json').then(r => {
      if (!r.ok) throw new Error('Logo timing unavailable');
      return r.json();
    });
    const files=[...new Set([...Array.from(document.images,i=>i.src).filter(Boolean),cleanArt+'room.png',cleanArt+'popup.png',...giftArt.map((g,i)=>cleanArt+g+'?v='+giftArtVersions[i]),...badges.map(b=>b.src)])];
    const totalAssets=files.length+timings.length+1;
    let loaded=0;
    function tick(){
      if(finished)return;
      const pct=Math.floor(++loaded*100/totalAssets);
      progress.firstElementChild.style.width=pct+'%';
      progress.setAttribute('aria-valuenow',pct);
      status.textContent='載入活動素材　'+pct+'%';
    }
    const ready=async url=>{const img=badges.find(b=>b.src===url)||await image(url);await img.decode();tick();return img};
    const [frames,gift]=await Promise.all([
       Promise.all(timings.map((_,i)=>ready(art+'logo-frames/'+String(i).padStart(3,'0')+'.webp'))),
       loadGift().then(g=>{tick();return g}),Promise.all(files.map(ready))
    ]);
    if(finished)return;
    clearTimeout(timeout);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}
    status.hidden=progress.hidden=true;
    playing=true;
    timeout=setTimeout(finish,22000);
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
    await new Promise(resolve => setTimeout(resolve, 690));
    if (finished) return;
    giftTransition.classList.add('fade-out');
    await new Promise(resolve => setTimeout(resolve, 600));
    finish();
  } catch {
    if(playing)finish();else fail();
  }
}
const giftShortcut = location.hash.match(/^#gift-([0-4])$/);
runLaunch();
if (giftShortcut) gifts[Number(giftShortcut[1])].button.click();

function updateEventClock(now=Date.now()){
 const start=Date.parse('2026-12-21T00:00:00Z'), end=Date.parse('2027-02-01T00:00:00Z');
 const timer=document.getElementById('event-clock');
 if(now>=end){timer.textContent='活動已結束 · 獎勵結算中';return}
 const left=Math.ceil(((now<start?start:end)-now)/1000);
 timer.innerHTML=(now<start?'距離活動開始':'距離活動結束')+[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60].map((n,i)=>'<b>'+String(n).padStart(2,'0')+'</b>'+'天時分秒'[i]).join('');
}
updateEventClock();
setInterval(updateEventClock,1000);

const inbound=new URLSearchParams(location.search).get('ref');
if(inbound&&/^[A-Za-z0-9-]{3,32}$/.test(inbound))sessionStorage.xoxRef=inbound;
