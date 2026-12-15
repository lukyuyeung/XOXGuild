const tiers = [0, 5, 16, 30, 50],
  metals = ["原生", "冰藍", "紫晶", "鎏金", "星耀"],
  vistas = [
    "XOX 藍",
    "午夜黑",
    "極光青",
    "星雲紫",
    "聖誕夜",
    "冰環",
    "紫曜",
    "日冕",
    "星海",
  ];
const unlockedTier = (v) => tiers.filter((n) => n <= v).length - 1;
const crestFile = (i) => (i ? "pilot" + i + ".svg" : "crest.svg");
const titleForVIP = {
  1: "菜鳥交易員",
  5: "星際領航員",
  16: "極光先鋒",
  30: "日冕統領",
  50: "星海主宰",
  75: "永恆星尊",
};
