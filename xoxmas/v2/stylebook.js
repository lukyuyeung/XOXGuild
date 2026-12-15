const tiers = [0, 5, 16, 30, 50, 75],
  metals = ["原生藍", "鈦銀", "冰晶", "香檳金", "黑金", "鉑金"],
  vistas = [
    "XOX 藍",
    "午夜黑",
    "極光青",
    "星雲紫",
    "聖誕夜",
    "鈦銀艙",
    "觀景窗",
    "金弦",
    "指揮艙",
    "星際旗艦",
  ];
const unlockedTier = (v) => tiers.filter((n) => n <= v).length - 1;
const frameNames = [...metals, "聖誕星"];
const crestFile = (i) => "ring" + i + ".svg";
const titleForVIP = {
  1: "菜鳥交易員",
  5: "星際領航員",
  16: "極光先鋒",
  30: "日冕統領",
  50: "星海主宰",
  75: "永恆星尊",
};
// Preview draw only. Production must persist the server award ID.
function drawVanguard() {
  let n = (crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) * 100;
  const rows = prizes.tiers[0].items;
  const row = rows.find((r) => (n -= parseFloat(r[1])) < 0) || rows.at(-1);
  return Number(row[3].slice(1));
}
function vipPrize(l, amount) {
  const i = Math.max(
      0,
      prizes.tiers.findLastIndex((x) => x.min <= l),
    ),
    tier = prizes.tiers[i],
    row =
      (i === 0 && tier.items.find((r) => Number(r[3].slice(1)) === amount)) ||
      tier.items[i === 0 ? 2 : 0];
  const slot = tier.items.indexOf(row);
  return {
    box: tier.name[0].replace(/盲盒$/, ""),
    description: row[2],
    rank: row[0],
    amount: Number(row[3].replace(/[^0-9.]/g, "")),
    pic: i
      ? "vip-" + i + ".webp"
      : [
          "vip-gift1.svg",
          "vip-gift5.svg",
          "product-9.webp",
          "vip-tag.svg",
          "vip-phone.svg",
        ][slot],
    slot,
    index: i,
  };
}
