const appRail = document.createElement("div");
appRail.className = "appRail";
appRail.setAttribute("aria-hidden", "true");
appRail.innerHTML = ["首頁", "行情", "", "探索", "設定"]
  .map(
    (n, i) =>
      `<div>${n ? `<svg viewBox="0 0 24 24"><path d="${["M3 10l9-7 9 7v11h-6v-8H9v8H3Z", "M4 20V9m8 11V3m8 17v-6", "", "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 9l-2 4-4 2 2-4Z", "M3 7h5m5 0h8M3 17h10m5 0h3M10 5v4m6 6v4"][i]}"/></svg>${n}` : '<svg class="brand" viewBox="0 0 50 50"><circle cx="25" cy="25" r="17" stroke="#287aff" stroke-width="10" stroke-dasharray="84 26" transform="rotate(-90 25 25)"/><circle cx="11" cy="11" r="5.3" fill="white" stroke="none"/></svg>'}</div>`,
  )
  .join("");
document.body.append(appRail);
