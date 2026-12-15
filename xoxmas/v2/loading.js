setTimeout(() => {
  const overlay = document.getElementById("boxLoading");
  if (!overlay) return;
  overlay.querySelector("strong").textContent = "載入時間較長，請重新載入";
  overlay.querySelector("a").hidden = false;
}, 8000);
