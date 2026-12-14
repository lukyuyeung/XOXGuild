// Local prototype only. Live rewards must come from an authenticated, idempotent API.
const rewardState = (() => {
  const key = "xox.overdrive.v1";
  function read() {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}");
    } catch {
      return {};
    }
  }
  function save(data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {}
  }
  function issue(amount = 35, origin = "preview", previewKey = "") {
    const { pending, receipts = [] } = read();
    if (pending && (origin === "preview" || pending.origin !== "preview"))
      return pending;
    const prize = {
      id: Date.now().toString(36),
      amount,
      origin,
      previewKey,
      stage: "upgrade",
    };
    save({ pending: prize, receipts });
    return prize;
  }
  function set(prize, stage) {
    const data = read();
    if (data.pending?.id !== prize.id) return;
    data.pending.stage = stage;
    save(data);
  }
  function collect(prize) {
    const state = read();
    if (state.pending?.id === prize.id) {
      save({ receipts: [prize, ...state.receipts].slice(0, 20) });
      if (prize.origin === "vip8") {
        const user = JSON.parse(localStorage.xoxDemo2 || "{}");
        user.claimed = true;
        localStorage.xoxDemo2 = JSON.stringify(user);
      }
    }
  }
  function resume() {
    const r = read().pending;
    if (
      r &&
      r.origin !== "preview" &&
      !location.pathname.endsWith("reveal.html")
    )
      location.replace("reveal.html");
  }
  addEventListener("pageshow", resume);
  resume();
  return { read, issue, set, collect };
})();
