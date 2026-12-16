const art = '../assets/xoxmas-v8/';
const cleanArt = '../assets/xoxmas-v10/';
const badgeSrc = i => i === 1 ? 'fast-reward-1.webp' : 'gift-art-' + i + '.webp';
const giftArt = Array.from({length:5},(_,i)=>'fast-gift-'+i+'.webp');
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
  button.firstElementChild.src = giftArt[index];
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
  const assets = new Map(await Promise.all(data.assets.filter(a=>data.layers.some(l=>l.refId===a.id && ["盖子","礼物盒"].includes(l.nm))).map(asset => new Promise((resolve, reject) => {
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
  // Retain the original artist's two hardware layers and lid keyframes.
  const lid = data.layers.find(l => l.nm === '盖子');
  const box = data.layers.find(l => l.nm === '礼物盒');
  const canvas = giftTransition.querySelector('canvas');
  const title = giftTransition.querySelector('p');
  const ctx = canvas.getContext('2d');
  const clamp = x => Math.min(1,Math.max(0,x));
  const ease = x => clamp(x)**2 * (3-2*clamp(x));
  const mix = (a,b,t) => a+(b-a)*t;
  const slots = [1,4,0,3,2];
  const stage = canvas.parentElement;
  stage.style.cssText='width:100%;height:100%;min-height:0';
  giftTransition.style.cssText='background:transparent;backdrop-filter:none;grid-template:100% / 100%';
  title.style.cssText='top:18%;text-align:center;text-wrap:balance';
  giftArea.style.opacity='0';
  let w,h,size,targets,sky;
  function layout(){
    const rect=canvas.getBoundingClientRect();
    w=rect.width; h=rect.height;
    const ratio=Math.min(2,devicePixelRatio||1,2100/Math.max(1,w));
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    size=Math.min(w*.96,h*.84,760);
    slots[1]=w>950?0:4; slots[2]=w>950?4:0;
    sky=ctx.createRadialGradient(w/2,h*.49,0,w/2,h*.49,Math.hypot(w,h)*.54);
    sky.addColorStop(0,'#104584');sky.addColorStop(.52,'#061b40');sky.addColorStop(1,'#010918');
    targets=gifts.map(({button})=>{
      const r=button.getBoundingClientRect();
      return {x:r.x+r.width/2-rect.x,y:r.y+r.height/2-rect.y,
        angle:parseFloat(getComputedStyle(button).getPropertyValue('--tilt'))||0,
        width:button.clientWidth,height:button.clientHeight,img:button.firstElementChild};
    });
  }
  layout();
  const ro=new ResizeObserver(layout);
  ro.observe(stage);ro.observe(scene);
  function light(x,y,r,color,alpha,aspect=1){
    if(alpha<=0)return;
    ctx.save();ctx.translate(x,y);ctx.scale(1,aspect);
    const grad=ctx.createRadialGradient(0,0,0,0,0,r);
    grad.addColorStop(0,color);grad.addColorStop(1,'transparent');
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha*=alpha;
    ctx.fillStyle=grad;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore();
  }
  function star(x,y,r,alpha){
    ctx.save();ctx.translate(x,y);ctx.globalAlpha*=alpha;
    ctx.fillStyle='#fff6d9';ctx.beginPath();
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,d=i%2?r*.19:r;
      ctx.lineTo(Math.sin(a)*d,Math.cos(a)*d*1.3);
    }
    ctx.fill();ctx.restore();
  }
  // Composite the moving highlight into the actual alpha of the silver ribbon.
  const film=document.createElement('canvas');
  film.width=902;film.height=596;
  const metal=film.getContext('2d');
  function alloy(layer,x,y,sweep){
    const img=assets.get(layer.refId);
    metal.clearRect(0,0,902,596);
    metal.drawImage(img,0,0);
    metal.save();metal.globalCompositeOperation='source-atop';
    const sheen=metal.createLinearGradient(sweep-160,0,sweep+50,65);
    for(const [pos,a] of [[0,0],[.38,.08],[.54,.49],[.68,.12],[1,0]])
      sheen.addColorStop(pos,'rgba(222,247,255,'+a+')');
    metal.fillStyle=sheen;metal.fillRect(0,0,902,596);metal.restore();
    ctx.drawImage(film,x,y);
  }
  function drawBox(t){
    const open=ease((t-.35)/.5);
    const lift=ease((t-.64)/.48);
    const fade=ease((t-1.24)/.6);
    const frame=open*30;
    const [x,y]=giftValue(lid.ks.p,frame);
    const [ax,ay]=giftValue(lid.ks.a,frame);
    const k=size/1460*(1-.21*fade);
    ctx.save();
    ctx.globalAlpha=1-fade;
    ctx.translate(w/2,h*.56+size*(.04*(1-ease(t/.38))+.12*fade));
    ctx.scale(k,k);ctx.translate(-635,-904);
    light(635,1140,530,'#2376ff',.5,.22);
    alloy(box,178,688,1550*t-250);
    // Enamel seal in the proportions of the XOX O.
    ctx.save();ctx.translate(641,1047);
    const silver=ctx.createLinearGradient(0,-79,0,79);
    ['#fff','#7789ab','#f6fcff','#8198c6'].forEach((s,i)=>silver.addColorStop(i/3,s));
    ctx.fillStyle=silver;ctx.beginPath();ctx.arc(0,0,79,0,2*Math.PI);ctx.fill();
    ctx.fillStyle='#071936';ctx.beginPath();ctx.arc(0,0,70,0,2*Math.PI);ctx.fill();
    ctx.lineCap='round';ctx.strokeStyle='#217aff';ctx.lineWidth=26;
    ctx.beginPath();ctx.arc(0,0,42,-1.48,3.16);ctx.stroke();
    ctx.fillStyle='white';ctx.beginPath();ctx.arc(-31,-31,13,0,2*Math.PI);ctx.fill();ctx.restore();
    light(630,875,435,'#ffad38',open*.94,.22);
    light(630,878,315,'#fff1b3',open,.095);
    light(630,815,420,'#ffbb58',open*.39);
    ctx.save();
    ctx.translate(x+lift*115,y-lift*105);
    ctx.rotate((Number(giftValue(lid.ks.r,frame))+lift*10+1.8*Math.sin(t*19)*(1-open))*Math.PI/180);
    ctx.globalAlpha*=1-lift;
    alloy(lid,-ax,-ay,1750*t-40);ctx.restore();
    for(let i=0;i<32;i++){
      const f=(i*.618+t*.76)%1;
      star(635+Math.sin(i*4.9)*(110+320*f),876-438*f,3+i%7,Math.sin(f*Math.PI)*open);
    }
    ctx.restore();
  }
  function fly(i,t){
    const dest=targets[i],slot=slots.indexOf(i)-2;
    const delay=.075*Math.abs(slot)+(slot>0?.04:0);
    const launch=clamp((t-.69-delay)/.55);
    if(!launch)return;
    const rise=1-(1-launch)**3;
    const offset=w>950?[0,.16,.035,.055,.18][i]:delay;
    const go=ease((t-1.54-offset)/.76);
    const land=clamp((t-2.3-offset)/.29);
    const bounce=Math.sin(land*Math.PI)*(1-land);
    const peakX=w/2+slot*size*.19,peakY=h*.54-size*(.303-.046*slot**2);
    const x=mix(mix(w/2,peakX,rise),dest.x,go);
    const y=mix(mix(h*.54,peakY,rise),dest.y,go)-size*(.058*Math.sin(Math.PI*go)+.026*bounce);
    const d=size*.184*ease(launch*2);
    const wrap=ease((go-.31)/.33);
    for(let j=1;j<=7 && go>0 && go<1;j++){
      const k=Math.max(0,go-j*.025);
      const tx=mix(peakX,dest.x,k),ty=mix(peakY,dest.y,k)-size*.058*Math.sin(Math.PI*k);
      star(tx+Math.sin(12*j)*size*.012,ty,size*(.009-j*.0008),Math.sin(go*Math.PI)*(1-j/8));
    }
    light(x,y,size*.14,'#ffc469',.42*(1-go)*rise+.36*bounce);
    ctx.save();ctx.translate(x,y);
    ctx.rotate((slot*6*(1-go)+dest.angle*go)*Math.PI/180);
    function place(img,width,height,alpha){
      if(alpha<=0)return;
      const s=Math.min(width/img.naturalWidth,height/img.naturalHeight);
      const a=img.naturalWidth*s,b=img.naturalHeight*s;
      ctx.globalAlpha=alpha;ctx.drawImage(img,-a/2,-b/2,a,b);
    }
    ctx.scale(Math.max(.035,Math.abs(Math.cos(wrap*Math.PI))),1);
    if(wrap<.5)place(badges[i],d,d,1);
    else place(dest.img,mix(d,dest.width,go),mix(d,dest.height,go),1);
    ctx.restore();
    star(x+size*.065,y-size*.057,size*.024,Math.sin(land*Math.PI));
  }
  let start;
  try{
    await new Promise((resolve,reject)=>{
      function draw(now){
        if(cancelled())return resolve();
        try{
          start??=now;
          const t=(now-start)/1000;
          ctx.clearRect(0,0,w,h);
          ctx.globalAlpha=1-(w>950?ease((t-1.95)/.51):ease((t-1.65)/.68));
          ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
          for(let i=0;i<65;i++)star(w*((i*.618)%1),h*((i*.739)%1),.6+i%3,.28+.23*Math.sin(i+t*3));
          ctx.globalAlpha=1;
          title.style.opacity=1-ease((t-.98)/.38);
          if(t<1.84)drawBox(t);
          for(const i of slots)fly(i,t);
          if(t<2.8)requestAnimationFrame(draw);else resolve();
        }catch(error){reject(error)}
      }
      requestAnimationFrame(draw);
    });
  }finally{
    ro.disconnect();
    giftArea.style.removeProperty('opacity');
  }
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
    giftArea.style.removeProperty('opacity');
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
    const files=[...new Set([...Array.from(document.images,i=>i.src).filter(Boolean),cleanArt+'room.png',cleanArt+'popup.png',...giftArt.map((g,i)=>g),...badges.map(b=>b.src)])];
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
 timer.innerHTML=(now<start?'距離活動開始':'距離活動結束')+[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60].map((n,i)=>'<b>'+String(n).padStart(2,'0')+'</b>'+(document.documentElement.lang==='en'?'dhms':'天時分秒')[i]).join('');
}
updateEventClock();
setInterval(updateEventClock,1000);addEventListener("xoxlanguage",()=>updateEventClock());

const inbound=new URLSearchParams(location.search).get('ref');
if(inbound&&/^[A-Za-z0-9-]{3,32}$/.test(inbound))sessionStorage.xoxRef=inbound;
