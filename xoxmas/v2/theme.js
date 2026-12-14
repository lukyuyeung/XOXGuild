const themeButton = document.querySelector("#theme-switch");
function applyMode(mode) {
  document.documentElement.dataset.mode = mode;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",mode==="dark"?"#101010":"#075bdc");
  themeButton.textContent = mode === "dark" ? "淺色" : "深色";
  themeButton.setAttribute(
    "aria-label",
    "切換至" + themeButton.textContent + "模式",
  );
}
applyMode(localStorage.xoxTheme === "light" ? "light" : "dark");
themeButton.onclick = () =>
  applyMode(
    (localStorage.xoxTheme =
      document.documentElement.dataset.mode === "dark" ? "light" : "dark"),
  );
