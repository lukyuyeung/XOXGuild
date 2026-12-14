# XOXMAS 2026–2027 跨年大賽

[新版四頁互動預覽與接線說明](v2/) · [私密 Site](https://xoxmas-sprint-2627.almondcrab34.chatgpt.site)

以 v11 首頁為入口的獨立靜態前端。從本目錄執行 `python3 -m http.server 8124`，開啟 http://localhost:8124/ 。可將本目錄原樣部署到子路徑。原始 v11 的說明及檔案清單僅供比對。

| 手機版 |  |  |
|---|---|---|
| ![戰績](preview/390trade.jpg) | ![升級](preview/390vip.jpg) | ![邀請](preview/390invite.jpg) |
| [桌面版戰績](preview/1360trade.jpg) | [桌面版升級](preview/1360vip.jpg) | [桌面版邀請](preview/1360invite.jpg) |

## 功能與資料

- `index.html` 保留開場與五份禮物。同一分頁透過 sessionStorage 保存拆禮物進度。
- `race.html#trade` 顯示個人賽報名、資格進度、交易量榜及 VIP 榜。
- `race.html#vip` 顯示雙倍經驗值、逐級領取與 12 檔盲盒。點擊任一箱子可查獎品與機率。
- `race.html#invite` 提供開隊、受邀入隊、複製示範碼、隊伍明細、積分換箱和邀請人榜。
- `prizes.js` 為活動表的靜態節錄，未自動同步。介面與示範狀態在 `race.js`。清除 localStorage 的 xoxDemo1 即可重設。
- 榜單只展示前 20 名樣本。報名、入隊、積分、邀請碼和領取均為本機示範。正式上線需由後端驗證身分及賽期，處理有效成交、風控、邀請歸屬、排名、開箱及防重複發獎。

## 上線前核對

- 個人賽從零起算，每 1,000 萬 USDT 解鎖 1,000 USDT，99 億對應 990,000 USDT。活動表另列此時封頂 1,000,000 USDT，需確認最後一階是否補差額。
- 創世盲盒總表列 VIP 66–75，明細列 66–70。目前依總表。部分標示 EV 與機率加權金額不一致，未顯示 EV。完整逐級 XP 門檻仍須接入，VIP 8 及 9 採設計參考值。
- v11 首頁的登記送 5 USDT 與活動架構表的限量 10 USDT 方案不同，保留原版首頁文案與圖檔，需核定最終推廣條件。
