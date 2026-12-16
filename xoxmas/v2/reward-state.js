// Standalone QA fixtures are ephemeral and never read or modify the user's reward queue.
const fullSample = location.pathname.endsWith("/race.html") && new URLSearchParams(location.search).get("sample")==="full";
function sampleMemory(){
  return {getItem(k){return this[k]??null},setItem(k,v){this[k]=String(v)},removeItem(k){delete this[k]}};
}
function campaignStore(kind){
  if(fullSample)return sampleMemory();
  try{return window[kind]}catch{return sampleMemory()}
}
const campaignLocal=campaignStore("localStorage");
const campaignSession=campaignStore("sessionStorage");
// Local prototype only. Live rewards must come from an authenticated, idempotent API.
const rewardState = (() => {
  let key = "xox.overdrive.v1";
  try {
    const starter =
      campaignSession.xoxStarter === "yes" &&
      JSON.parse(campaignLocal.xoxStarterDemo || "{}");
    if (starter?.isolated && starter.uid) key += "." + starter.uid;
  } catch {}

  // A direct scenario must never advance or replace an account draw.
  if (location.pathname.endsWith("/reveal.html") &&
      ["amount","invite","box","pick"].some(k => new URLSearchParams(location.search).has(k)))
    key = "xox.overdrive.scenario";

  function useAccount(user) {
    key =
      "xox.overdrive.v1" + (user.isolated && user.uid ? "." + user.uid : "");
  }
  function read() {
    try {
      return JSON.parse(campaignLocal.getItem(key) || "{}");
    } catch {
      return {};
    }
  }
  function save(data) {
    try {
      campaignLocal.setItem(key, JSON.stringify(data));
    } catch {}
  }
  function issue(
    amount = 35,
    origin = "preview",
    previewKey = "",
    owner = "member",
    level = null,
  ) {
    const { pending, receipts = [] } = read();
    if (pending && (origin === "preview" || pending.origin !== "preview"))
      return pending;
    const now=Date.now();
    const prize = {
      id: now.toString(36)+"-"+crypto.getRandomValues(new Uint32Array(1))[0].toString(36),
      date: stamp(now),
      amount,
      origin,
      owner,
      level,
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
      save({
        receipts: state.receipts.some(r=>r.id===prize.id) ? state.receipts : [{...prize,stage:"revealed"}, ...state.receipts],
      });
      if (prize.origin === "vip8") {
        const user = JSON.parse(campaignLocal.xoxDemo2 || "{}");
        user.claimed = true;
        campaignLocal.xoxDemo2 = JSON.stringify(user);
      }
    }
  }
  function resume() {
    if (document.getElementById("drawMarkup") || location.pathname.endsWith("race.html")) return;
    if (
      /(index\.html|\/)$/.test(location.pathname) ||
      new URLSearchParams(location.search).has("entry") ||
      document.getElementById("entryPoster")
    )
      return;
    const r = read().pending;
    if (location.pathname.endsWith("race.html") && r && r.level) return;
    if (
      r &&
      r.origin !== "preview" &&
      !location.pathname.endsWith("reveal.html")
    )
      location.replace("reveal.html");
  }
  addEventListener("pageshow", resume);
  resume();
  function stash(prize) {
    const state = read();
    if (
      prize.origin === "preview" ||
      state.pending?.id !== prize.id ||
      state.receipts.some((r) => r.id === prize.id)
    )
      return;
    state.receipts.unshift({ ...prize, stage: "revealed" });
    save(state);
  }
  function claim(id, owner, choice) {
    const state = read(),
      r = state.receipts?.find((x) => x.id === id);
    if (
      !r ||
      typeof choice !== "string" || !choice.trim() ||
      r.claim ||
      r.origin === "preview" ||
      (r.owner || (r.origin === "new" ? "starter" : "member")) !== owner
    )
      return false;
    r.claim = choice;
    r.applied = stamp(Date.now());
    r.ref = "XM-" + r.id.toUpperCase().slice(-9);
    save(state);
    return read().receipts?.some((x) => x.id === id && x.claim === choice);
  }
  function stamp(ms) {
    return new Date(ms).toISOString().slice(0, 16).replace("T", " ");
  }
  function examples(owner, pools) {
    const state = read();
    state.receipts ??= [];
    if (state.receipts.some((r) => r.example && r.owner === owner)) return;
    [
      [0, 2],
      [3, 2],
      [4, 0],
      [6, 3],
    ].forEach(([index, slot], j) => {
      const item = pools[index].items[slot],
        ms = Date.now() - (j + 1) * 86400000;
      const r = {
        owner,
        example: true,
        id: "sample-" + owner + "-" + j,
        origin: "invite-" + index,
        amount: item.amount,
        date: stamp(ms),
      };
      if (j)
        Object.assign(r, {
          status: j,
          claim: item.description,
          ref: "XM-TEST-00" + j,
          applied: stamp(ms + 60000),
        });
      if (j >= 2) r.sent = stamp(ms + 3600000);
      if (j === 3) r.done = stamp(ms + 7200000);
      state.receipts.push(r);
    });
    save(state);
  }
  return {
    get key() {
      return key;
    },
    useAccount,
    resume,
    examples,
    read,
    issue,
    set,
    collect,
    stash,
    claim,
  };
})();
