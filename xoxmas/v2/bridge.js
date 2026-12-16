(() => {
  const race = !!document.querySelector("#player");
  const bar = document.createElement("xox-bridge");
  const root=bar.attachShadow({mode:"open"});
  const rail=document.querySelector(".appRail");
  bar.setAttribute("translate","no");
  document.body.append(bar);
  let timer;
  const en=()=>document.documentElement.lang==="en";
  const t=(zh,eng)=>en()?eng:zh;
  const signed=()=>race && demo.auth;
  const icons={
    vault:"M3 8l9-5 9 5v10l-9 4-9-4zM3 8l9 5 9-5M12 13v9M8 5l9 5v4",
    more:"M3 5h18M3 12h18M3 19h18",
    mode:"M20 15A9 9 0 019 4a9 9 0 1011 11Z",
    bell:"M5 10a7 7 0 0114 0v5l2 3H3l2-3ZM10 21h4",
    user:"M3 21a9 7 0 0118 0M17 7a5 5 0 11-10 0 5 5 0 0110 0"
  };
  const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
  const button=(key,label,cls="",aria="")=>`<button type="button" data-k="${key}" class="${cls}" ${aria?'aria-label="'+aria+'"':""}>${label}</button>`;
  const brand='<img src="fast-logo.webp" alt="XOXMAS">';
  const labels=()=>({
    trade:t("交易","Trade"),markets:t("行情","Markets"),earn:t("理財","Earn"),portfolio:t("投資組合","Portfolio"),more:t("更多","More"),
    profile:t("我的檔案","Profile"),invite:t("邀請衝刺","Invite Sprint"),vip:t("升級禮遇","VIP perks"),sprint:t("VIP 衝刺","VIP Sprint"),vault:t("獎品倉庫","Rewards"),rules:t("規則","Rules"),account:t("我的","Account"),bell:t("通知","Notifications"),deposit:t("入金","Deposit"),events:t("活動","Events")
  });
  const css=`
  :host{font:600 14px/1.4 Manrope,Inter,Arial,"Noto Sans CJK TC",sans-serif;color:white}
  *{box-sizing:border-box}
  button,a{border:0;color:inherit;font:inherit;background:none;cursor:pointer;padding:0;text-decoration:none;white-space:nowrap}
  button:hover,a:hover,button[aria-expanded=true]{color:#88bcff}
  button:focus-visible,a:focus-visible{outline:2px solid #7ec7ff;outline-offset:2px}
  svg{display:block;width:19px;height:19px;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;fill:none}
  .line{height:100%;display:flex;align-items:center;gap:clamp(12px,1.25vw,26px);padding:0 clamp(18px,1.7vw,40px);background:#111216;color:#e4e8ef;border-bottom:1px solid #ffffff18}
  .home img{width:74px;display:block}
  .line button{height:100%;display:flex;align-items:center;gap:7px}
  .section:after,.account:after{content:"";border:4px solid transparent;border-top-color:#99a1ae;margin-top:5px}
  .line .cta{background:#106ffc;color:#fff;border-radius:9px;padding:0 20px;height:33px}
  .fest{position:relative;margin-inline:2px}
  .fest:before{content:"";position:absolute;inset:0 -10px;border-bottom:2px solid #448aff;background:linear-gradient(0deg,#106aff28,transparent)}
  .fest img{width:102px;position:relative}
  .fest i{width:6px;height:6px;border-radius:50%;background:#6df9c7;box-shadow:0 0 9px #61ffbe;position:relative}
  .spacer{flex:1}
  .line .small{position:relative;min-width:24px;justify-content:center}
  .small b{position:absolute;left:60%;top:7px;font-size:10px;background:#1878ff;border-radius:20px;min-width:15px;color:white}
  .account{font-size:13px;color:#ffe1a0}
  .face{width:33px;aspect-ratio:1;position:relative}
  .face img{width:80%;height:80%;object-fit:cover;border-radius:50%;margin:10%}
  .face img+img{position:absolute;inset:0;width:100%;height:100%;margin:0}
  .drop{position:absolute;top:100%;width:254px;background:#16191f;color:#f4f6fa;padding:10px;border:1px solid #333b48;box-shadow:0 20px 60px #0009;border-radius:0 0 16px 16px;max-height:75dvh;overflow:auto}
  .drop:empty{display:none}
  .drop>button,.drop>a,.actions button{display:flex;align-items:center;justify-content:space-between;width:100%;padding:11px 14px;border-radius:8px;text-align:left}
  .drop button:after,.drop>a:after{content:"›";opacity:.6}
  .drop button:hover,.drop a:hover{background:#ffffff0b}
  .drop small{display:block;color:#a6b5ca;font-size:12px;padding:10px 14px;line-height:1.6}
  .drop h3{margin:9px 14px;font-size:17px}
  .drop.feature:not(:empty){display:grid;width:min(540px,96vw);grid-template-columns:1.2fr 1fr;gap:10px}
  .scene{background:linear-gradient(90deg,#041432ed,#04143233),url(station.png) center/cover;border-radius:11px;padding:18px;display:flex;flex-direction:column;align-items:start;gap:9px;justify-content:center}
  .scene img{width:118px}.scene strong{font-size:22px;line-height:1.21;max-width:215px}
  .scene span{font-size:12px;color:#c8daff}.scene .enter{margin-top:6px;padding:8px 14px;border-radius:8px;background:#086bfd;color:white}
  .actions{align-self:center;min-width:0}.actions progress{width:90%;margin:0 5%;height:7px;accent-color:#408fff}
  @media(max-width:1130px){.line{gap:12px;font-size:13px}.line .cta{padding:0 12px}.fest img{width:86px}.line .account:after{display:none}}
  @media(min-width:960px) and (max-width:1199px){
    .line{gap:clamp(8px,1vw,12px);padding:0 14px;font-size:14px}
    .line .account .desk,.line .account:after{display:none}
    .line .home img{width:59px}
    .line .cta{padding-inline:11px}
    .line .fest img{width:86px}
    .line .section{gap:3px}
    .line .section:after{display:none}
  }
  @media(max-width:959px){.line .desk{display:none}.line{font-size:13px;gap:10px;padding:0 12px}.home img{width:48px}.fest img{width:85px}.fest i{display:none}.line .small{min-width:20px}.drop.feature:not(:empty){grid-template-columns:1fr 1fr;gap:2px}.scene{padding:12px}.scene strong{font-size:18px}.scene img{width:96px}.actions button{padding:10px 6px}.drop{padding:6px}}
  @media(max-width:365px){.line{gap:7px;padding:0 8px}.fest img{width:70px}.home img{width:44px}.line .bell{display:none}}
  .line .fest{padding:0 7px;gap:10px}
  .line .fest:before{inset:0 -4px;background:linear-gradient(#07327715,#1154b25c);border-bottom:2px solid #75b4ff}
  .line .fest em{color:#ffe6ae;position:relative;font:750 10px Manrope,Arial;letter-spacing:.08em}
  .line .fest img{filter:drop-shadow(0 2px 8px #5582d740)}
  .drop.feature .scene{background:linear-gradient(90deg,#021536f5 0%,#021536af 57%,#06132e25),url(fast-tree.webp) right 95%/43% auto no-repeat,url(station.png) center/cover}
  .drop.feature .scene strong{max-width:78%;overflow-wrap:anywhere}
  .actions small{font-variant-numeric:tabular-nums;color:#d3e4ff}
  @media(max-width:1240px){.line .fest em{display:none}.line .fest{padding:0}}
  @media(max-width:959px){.line .fest{display:none}.line .account{gap:0}
    .drop.fromRail:not(:empty){position:fixed;top:auto;bottom:var(--railHeight);left:50%!important;transform:translateX(-50%);width:var(--railWidth);max-height:calc(100dvh - var(--railHeight) - 60px);overflow:auto;border-radius:18px 18px 0 0;padding:12px;box-shadow:0 -18px 46px #0006}
    .fromRail .actions button,.fromRail .scene .enter{white-space:normal;text-align:left;min-height:44px;line-height:1.35}
    .fromRail .scene strong{max-width:100%;font-size:16px}
    .fromRail .scene img{max-width:100%}
    .fromRail .scene{min-width:0}
    .fromRail .actions{overflow-wrap:anywhere}
    .drop.fromRail.feature:not(:empty){grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}}
  @media(max-width:410px){.line .bell{display:none}.line{padding-inline:8px;gap:8px}}
  @media(prefers-reduced-motion:no-preference){
    .line .fest i{animation:lamp54 2.4s ease-in-out infinite alternate}
    .drop:not(:empty){animation:open54 .16s ease-out}
    @keyframes open54{from{opacity:0;translate:0 -5px}}
    @keyframes lamp54{to{box-shadow:0 0 0 4px #36e6aa25,0 0 12px #37fbae}}
  }
  `;
  function close(){
    clearTimeout(timer);
    rail?.querySelectorAll("[aria-expanded]").forEach(el=>el.setAttribute("aria-expanded","false"));
    root.querySelector(".drop")?.replaceChildren();
    root.querySelectorAll("[aria-expanded]").forEach(b=>b.setAttribute("aria-expanded","false"));
  }
  const pending=()=>signed()?inventory().filter(r=>!r.claim).length:0;
  function draw(){
    const l=labels(),n=pending(),auth=signed();
    const eventTime=Date.now(), live=eventTime>=Date.parse("2026-12-21T00:00Z")&&eventTime<Date.parse("2027-02-01T00:00Z");
    root.innerHTML=`<style>${css}</style><div class="line" role="navigation" aria-label="XOX">
      <a class="home" href="index.html#home"><img src="xox.png" alt="XOX"></a>
      ${["trade","markets","earn","portfolio"].map(k=>button(k,l[k],"desk section")).join("")}
      ${button("events",brand+(live?"<i></i><em>LIVE</em>":"<em>"+l.events+"</em>"),"fest",l.events+" XOXMAS")}
      ${button("more",l.more,"desk section")}<span class="spacer"></span>
      ${button("deposit",l.deposit,"desk cta")}
      ${auth?button("vault",icon("vault")+(n?"<b>"+n+"</b>":""),"small",l.vault)+button("bell",icon("bell"),"small bell",l.bell)+button("account",'<span class="face">'+avatar()+'<img src="'+crestFile(frameChoice("portraitFrame"))+'" alt=""></span><span class="desk">VIP '+level+'</span>',"account",l.account):button("join",t("參加","Join"),"small")}
      ${race?button("rules",l.rules,"small"):""}
      ${button("language",t("EN","繁中"),"small")}
      ${race?button("mode",icon("mode"),"small",t("切換主題","Toggle theme")):""}
      </div><div class="drop"></div>`;
    for(const el of root.querySelectorAll(".section,.fest,.account,.bell"))el.setAttribute("aria-expanded","false");
    if(rail){
      rail.removeAttribute("aria-hidden");
      [...rail.children].forEach((el,i)=>{
        const name=[t("首頁","Home"),l.markets,l.trade,l.events,l.account][i];
        if(i===3||i===4)el.innerHTML=icon(i===3?"vault":"user")+name;
        el.tabIndex=0;el.setAttribute("role","button");el.setAttribute("aria-label",name);
        if(i)el.setAttribute("aria-expanded","false");
        el.onclick=()=>action(["home","markets","trade","events","account"][i],el);
        el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();el.click()}};
      });
    }
  }
  function show(k,anchor){
    close();
    const d=root.querySelector(".drop"),l=labels(),auth=signed();
    const destinations={trade:t("永續合約|現貨|股票|預測市場","Perpetuals|Spot|Stocks|Prediction"),markets:t("市場行情|市場情報","Market overview|Market intelligence"),earn:t("金庫|策略|理財產品","Vault|Strategies|Earn products"),portfolio:t("總覽|持倉|訂單|歷史紀錄|資產","Overview|Positions|Orders|History|Assets"),deposit:t("選擇資產|選擇網絡|入金地址","Asset|Network|Deposit address")};
    const links=(keys)=>keys.map(x=>button(x,l[x])).join("");
    d.className="drop"+(k==="events"?" feature":"");
    if(k==="events"){
      const start=Date.parse("2026-12-21T00:00Z"), end=Date.parse("2027-02-01T00:00Z"),now=Date.now();
      const days=Math.ceil(((now<start?start:end)-now)/86400000);
      const remaining=now>=end?t("活動已結束","Event ended"):now<start?t("距開始 "+days+" 天","Starts in "+days+" days"):t("剩餘 "+days+" 天",days+" days left");
      const pct=auth?(level>=75?100:Math.min(100,Math.max(0,100*(xp-feeTable[level][0])/(target-feeTable[level][0])))):0;
      d.innerHTML=`<div class="scene">${brand}<strong>${t("跨年雙衝刺","Holiday Double Sprint")}</strong><span>2026.12.21 — 2027.01.31<br>${remaining}</span>${button(auth?"profile":"join",t("進入活動","Enter event"),"enter")}</div><div class="actions">${auth?`<small>VIP ${level} · ${pct.toFixed(1)}% XP${first?"":" · #18"}</small><progress max="100" value="${pct}"></progress>${links(["sprint","invite","vip"])}${button("vault",l.vault+" · "+pending())}`: `<h3>VIP XP ×2</h3><small>${t("活動期間經本站新開立的 XOX 帳戶可參加。","Join with a new XOX account opened here during the event.")}</small>${button("join",t("註冊新帳戶","Register"))}`}</div>`;
    }else if(k==="account"||k==="more")d.innerHTML=(auth?links(["profile"])+button("trader",t("交易員身份","Trader ID"))+links(["vault","invite"])+button("affiliate","XOX Affiliate"):button("join",t("登記或登入","Join or sign in")))+ (race?links(["rules"]):"")+'<a href="https://docs.xox.exchange/" target="_blank" rel="noopener">XOX Docs</a>';
    else if(k==="bell")d.innerHTML='<h3>'+l.bell+'</h3>'+button("vault",l.vault+" · "+pending())+button("vip",ready?t("可以升級","Upgrade ready"):l.vip);
    else if(destinations[k])d.innerHTML="<h3>"+l[k]+"</h3>"+destinations[k].split("|").map(x=>"<small>"+x+"</small>").join("")+"<small>"+t("導覽預覽 · 未連接交易平台","Navigation preview · Platform not connected")+"</small>";
    if(rail?.contains(anchor)){
      d.classList.add("fromRail");
      d.style.setProperty("--railHeight",rail.offsetHeight+"px");
      d.style.setProperty("--railWidth",rail.offsetWidth+"px");
    }
    anchor?.setAttribute("aria-expanded","true");
    const x=anchor?.getBoundingClientRect().left??8;
    d.style.left=Math.max(5,Math.min(x-9,document.documentElement.clientWidth-d.offsetWidth-6))+"px";
  }
  function action(k,a){
    if(["trade","markets","earn","portfolio","deposit","events","more","account","bell"].includes(k)){
      if(a?.getAttribute("aria-expanded")==="true" && a.dataset.hover!=="yes")return close();
      show(k,a);if(a)a.dataset.hover="";return;
    }
    close();
    if(k==="language")return document.querySelector(".languageButton").click();
    if(k==="mode")return document.getElementById("theme-switch").click();
    if(k==="home")return location.href="index.html#home";
    if(k==="join")return location.href="race.html?entry=1#profile";
    if(["profile","trader","sprint","invite","vip"].includes(k))return location.hash=({sprint:"trade",trader:"trader/me"})[k]||k;
    if(k==="rules")return document.querySelector("header [data-do=rules]").click();
    if(k==="vault")return vault();
    if(k==="affiliate")return affiliate();
  }
  root.addEventListener("click",e=>{const a=e.target.closest("[data-k]");if(a)action(a.dataset.k,a)});
  root.addEventListener("pointerover",e=>{
    clearTimeout(timer);
    if(e.pointerType!=="mouse"||!matchMedia("(min-width:960px)").matches)return;
    const a=e.target.closest(".section,.fest,.account,.bell");
    if(a && !a.contains(e.relatedTarget)){show(a.dataset.k,a);a.dataset.hover="yes"}
    else if(!a && e.target.closest(".line button,.home"))close();
  });
  root.addEventListener("focusout",e=>{if(!root.contains(e.relatedTarget))close()});
  bar.onpointerleave=e=>{if(e.pointerType==="mouse")timer=setTimeout(close,240)};
  document.addEventListener("pointerdown",e=>{if(!e.composedPath().includes(bar)&&!rail?.contains(e.target))close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  window.addEventListener("xoxlanguage",draw);
  window.addEventListener("resize",close);
  if(race){
    const obs=new MutationObserver(draw);
    obs.observe(document.querySelector("#player"),{childList:true});
    document.querySelector("#overlay").addEventListener("close",draw);
    window.addEventListener("hashchange",draw);
  }
  draw();
})();
