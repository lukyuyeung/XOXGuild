// Sheet rows are listed from the highest award down. All amounts are reference USD unless explicitly denominated in USDT.
const invitePools = prizes.boxes.map(([name, cost, contents], index) => {
  const items = contents
    .trim()
    .split("\n")
    .map((line, slot) => {
      const [, rank, odds, description, amount, alternative] = line
        .trim()
        .match(
          /^(.+?)\s*\[([\d.]+)%\]\s*(.*?)\s*\(\$([\d,]+)(?:\s*\/\s*(.*?))?\)$/,
        );
      return {
        rank,
        odds: Number(odds),
        description,
        amount: Number(amount.replaceAll(",", "")),
        alternative,
        cash: /^\d+ USDT/.test(description),
        slot,
      };
    });
  return {
    index,
    name,
    cost,
    grade: 6 - index,
    items,
    maximum: items[0].amount,
    minimum: items.at(-1).amount,
  };
});
function sampleInvitation(box) {
  let draw = (crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) * 100;
  return box.items.find((item) => (draw -= item.odds) < 0) || box.items.at(-1);
}
