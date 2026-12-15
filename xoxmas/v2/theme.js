const themeButton = document.querySelector("#theme-switch");
function applyMode(mode) {
  document.documentElement.dataset.mode = mode;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", mode === "dark" ? "#101010" : "#075bdc");
  themeButton.textContent = mode === "dark" ? "淺色" : "深色";
  themeButton.setAttribute(
    "aria-label",
    "切換至" + themeButton.textContent + "模式",
  );
}
let mode = "dark";
try {
  if (localStorage.xoxTheme === "light") mode = "light";
} catch {}
applyMode(mode);
themeButton.onclick = () => {
  mode = document.documentElement.dataset.mode === "dark" ? "light" : "dark";
  applyMode(mode);
  try {
    localStorage.xoxTheme = mode;
  } catch {}
};
