const cn = require("@napi-rs/canvas"),
  jsqr = require("jsqr");
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const { JSDOM, VirtualConsole } = require("jsdom"),
  fs = require("fs"),
  assert = require("assert");
// DOM and canvas regression tests only. No CSS layout or external services.
const base = require("path").resolve(__dirname, "../v2") + "/";
const scripts = [];
let src = fs
  .readFileSync(base + "race.html", "utf8")
  .replace(/<style>[\s\S]*?<\/style>/g, "");
src = src
  .replace(
    /<script (?:defer )?src="([^"?]+)(?:\?[^"]+)?"><\/script>/g,
    (_, file) => {
      scripts.push(fs.readFileSync(base + file, "utf8"));
      return "";
    },
  )
  .replace(
    "</body>",
    () =>
      scripts.map((code) => "<script>" + code + "<" + "/script>").join("") +
      "</body>",
  );
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => {
  console.log("ERROR", String(e.detail || e).slice(0, 146));
  process.exitCode = 1;
});
async function test(lang, scenario) {
  const starter = scenario === "signup";
  let callbacks = new Map(),
    counter = 0;
  const dom = new JSDOM(src, {
    url:
      "https://example.org/race.html?lang=" +
      lang +
      (starter ? "" : "&sample=full") +
      "#profile",
    runScripts: "dangerously",
    virtualConsole: vc,
    beforeParse(w) {
      w.ResizeObserver = w.IntersectionObserver = class {
        observe() {}
        disconnect() {}
        unobserve() {}
      };
      w.HTMLDialogElement.prototype.showModal = function () {
        this.open = true;
      };
      w.HTMLDialogElement.prototype.close = function () {
        this.open = false;
      };
      w.performance.getEntriesByType = () => [];
      w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = () => {};
      w.document.fonts = { ready: Promise.resolve() };
      w.Path2D = cn.Path2D;
      w.requestAnimationFrame = (cb) => {
        callbacks.set(++counter, cb);
        return counter;
      };
      w.cancelAnimationFrame = (n) => callbacks.delete(n);
      w.Element.prototype.animate = () => ({
        cancel() {},
        finished: Promise.resolve(),
      });
      w.HTMLCanvasElement.prototype.getContext = function () {
        if (!this.buf)
          this.buf = cn.createCanvas(this.width || 400, this.height || 400);
        const ctx = this.buf.getContext("2d");
        if (!ctx.rawDraw) {
          ctx.rawDraw = ctx.drawImage;
          ctx.drawImage = function (pic, ...a) {
            return this.rawDraw(pic.buf || pic, ...a);
          };
        }
        return ctx;
      };
      w.Image = class extends cn.Image {
        set src(v) {
          this.path = v;
          super.src = fs.readFileSync(base + v);
        }
        get src() {
          return this.path;
        }
      };
      w.matchMedia = (q) => ({
        matches: q.includes("960px") || q.includes("reduced-motion"),
        addEventListener() {},
      });
    },
  });
  const w = dom.window,
    d = w.document,
    q = (k) => d.querySelector(k),
    root = q("xox-bridge")?.shadowRoot;

  assert(root);
  const ready = async (selector) => {
    for (let i = 0; i < 180; i++) {
      if (q(selector)) return;
      await delay(25);
    }
    throw new Error("Timeout waiting for " + selector);
  };
  if (starter) {
    q("[data-do=signup]").click();
    await delay(65);
    for (let i = 0; i < 2 && !q("[data-do=upgrade]"); i++) {
      q("[data-do=practice]").click();
      q("[data-do=fill]").click();
    }
    q("[data-do=upgrade]").click();
    const reward = w.eval("rewardState.read().pending");
    assert(reward.id);
    q("#open-now").click();
    let host = q("#levelPoster > div").shadowRoot;
    const get = (k) => host.querySelector(k);
    const step = async (n) => {
      for (let i = 0; i < n; i++) {
        const entries = [...callbacks.values()];
        callbacks.clear();
        time += 225;
        entries.forEach((f) => f(time));
      }
      await delay(20);
    };
    let time = w.performance.now();
    await delay(80);
    assert.equal(get("#app").dataset.phase, "idle");
    const press = get("#press");
    press.onkeydown(new w.KeyboardEvent("keydown", { key: "Enter" }));
    await step(6);
    press.onkeyup(new w.KeyboardEvent("keyup", { key: "Enter" }));
    await step(7);
    assert.equal(get("#app").dataset.phase, "idle");
    get("#auto").click();
    await step(32);
    assert.equal(get("#app").dataset.phase, "done");
    assert.equal(w.eval("inventory().length"), 1);
    assert.equal(w.eval("inventory()[0].amount"), reward.amount);
    assert.equal(w.eval("inventory()[0].id"), reward.id);
    assert(get("#prizeShare"));
    get("#toVault").click();
    assert(q(".vaultHead"));
    q("[data-take]").click();
    assert(q("#confirmClaim"));
    q("#confirmClaim").click();
    assert(q(".ack50"));
    assert(!q("[data-take]"));
    assert.equal(
      w.eval('rewardState.claim(inventory()[0].id,owner(),"again")'),
      false,
    );
    console.log(lang, "VIP 1 • rewind • auto • inventory • claim OK");
  } else if (scenario === "sharing") {
    await delay(80);
    for (const [name, args] of [
      ["stats", "false"],
      ["prize", "false,prizeInfo(inventory()[0])"],
      ["identity", "false,null,true"],
    ]) {
      w.eval("shareCard(" + args + ")");
      await ready(".sharePanel .actions button:enabled");
      assert(
        q(".sharePanel .actions button:enabled"),
        q("#notice").textContent,
      );
      const pic = q("#card").buf;
      assert.equal(pic.width, 1080);
      assert.equal(pic.height, 1080);
      const qr = () =>
        jsqr(
          pic.getContext("2d").getImageData(0, 0, 1080, 1080).data,
          1080,
          1080,
        )?.data;
      console.log(lang, name, qr(), q(".dots").childElementCount);
      assert.equal(
        new URL(qr()).searchParams.get("ref"),
        w.eval("referralCode"),
      );
      for (const [i, b] of Array.from(
        d.querySelectorAll(".dots button"),
      ).entries()) {
        b.click();
        assert.equal(b.getAttribute("aria-pressed"), "true");
        assert(pic.toBuffer("image/png").length > 10000);
      }
      if (q(".checks input:nth-child(1)")) {
        const check = d.querySelectorAll(".checks input")[1];
        if (check.checked) check.click();
        assert(!qr());
      }
      q("#overlay").close();
    }
  } else {
    await delay(60);
    w.location.hash = "trader/me";
    await delay(60);
    q('[data-do="edit"]').click();
    q("#openStats").checked = true;
    for (const input of d.querySelectorAll("[data-visibility]"))
      input.checked = false;
    q("#saveProfile").click();
    await delay(60);
    assert(q("#preview46"));
    q("#preview46").click();
    assert(!q(".collection46"));
    assert(!q(".pass46").textContent.includes("150,000"));
    assert(!q(".pass46").textContent.includes("8.42%"));
    q("#preview46").click();
    q("[data-do=shareID]").click();
    await ready(".sharePanel .actions button:enabled");
    assert(q(".sharePanel .actions button:enabled"));
    assert(!q(".checks input:disabled:checked"));
    assert(d.querySelectorAll(".checks input:disabled").length >= 5);

    for (let box of d.querySelectorAll(".checks input:checked")) box.click();

    q("#overlay").close();
    console.log(lang, "profile privacy OK");
    w.location.hash = "invite";
    await delay(80);
    const tests = w.eval(
      '[...prizes.tiers.map((t,i)=>[t.min,vipPrize(t.min).amount,"vip"+t.min]),...invitePools.map((p,i)=>[null,p.items[0].amount,"invite-"+i])]',
    );
    let time = w.performance.now();
    for (const [level, amount, origin] of tests) {
      const last = w.eval("inventory().length");
      const issued = w.eval(
        "rewardState.issue(" +
          amount +
          ',"' +
          origin +
          '","",owner(),' +
          level +
          ")",
      );
      w.eval("showExchange(rewardState.read().pending)");
      const host = q("#levelPoster>div").shadowRoot;
      const get = (k) => host.querySelector(k);
      if (get("#app").dataset.phase === "upgrade") get("#open-now").click();
      get("#auto").click();
      for (let i = 0; i < 34; i++) {
        const frames = [...callbacks.values()];
        callbacks.clear();
        time += 237;
        frames.forEach((fn) => fn(time));
      }
      assert.equal(get("#app").dataset.phase, "done");
      assert.equal(w.eval("inventory().length"), last + 1);
      assert.equal(w.eval("inventory()[0].amount"), amount);
      assert.equal(
        w.eval('rewardState.claim(inventory()[0].id,"wrong","cash")'),
        false,
      );
      assert.equal(
        w.eval('rewardState.claim(inventory()[0].id,owner(),"")'),
        false,
      );
      if (origin === "invite-6") {
        get("#prizeShare").click();
        await ready(".sharePanel .actions button:enabled");
        assert(q(".sharePanel .actions button:enabled"));
        q("#overlay").close();
      } else get("#toRace").click();
      await delay(12);
    }
    console.log(lang, "all", tests.length, "capsules OK");

    assert.equal(tests.length, 19);
  }
  await delay(100);
  w.close();
}
(async () => {
  for (const lang of ["zh", "en"])
    for (const scenario of ["signup", "sharing", "rewards"])
      await test(lang, scenario);
})();
