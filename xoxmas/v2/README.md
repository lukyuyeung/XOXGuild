# XOXMAS v2 互動設計評審

[六張工作表核對與待確認事項](RULES.md) · [獎池預覽](pools.html) · [內部試玩](review.html)
[第一階待機影片](idle.mp4) · [USDT 開獎預覽](https://xoxmas-sprint-2627.almondcrab34.chatgpt.site/reveal.html) · [五份禮物與雙倍 XP](gifts.jpg) · [分享卡](cards.jpg) · [設計圖鑑](https://xoxmas-sprint-2627.almondcrab34.chatgpt.site/design.html)

[私密 Site](https://xoxmas-sprint-2627.almondcrab34.chatgpt.site) · [手機版四頁](preview.jpg)

在 xoxmas 目錄啟動靜態伺服器，打開 /v2/ 或 /v2/race.html#profile。沿用上一層 assets 和 icons.webp，獎品資料使用本目錄 campaign-data.js。Sites 部署時將 v2 內容放入網站根目錄並把以上兩項相對路徑從 ../ 改成 ./。v1 原型在上一層保留。

## 接線與規則

- 這是互動樣本，註冊及登入均不接收真實憑證。正式版需接 XOX 官方註冊、登入及新戶資格查詢，伺服器須檢查開戶時間、UID、報名時間與有效成交，前端 localStorage 的 xoxDemo2 不可作為驗證依據。
- 顯示名稱與頭像選項目前只儲存在本機。待接入費率表，按市場及掛單／吃單顯示。戰績需確認勝負按平倉還是訂單、報酬率分母、是否扣費、獎池快照及審核狀態。報名前為活動整體樣本，報名後載入已參賽樣本。
- 排名依有效交易量。XP 不加倍計入交易量。VIP 進度暫採累積值除以下級門檻，待提供每一級起點。邀請獨立計分，預覽採個人綁定，保留 L1/L2。正式計分起點及取消組隊待確認。
- 兌換僅扣可用分，保留累積分。兌換成功預留 #opening-stage，六款積分盲盒均可模擬兌換開箱，XOX 僅供邀請榜前三名，七個獎池皆可指定獎品試玩。預覽採用固定 Capsule 搭配 12 階 VIP 與 7 款邀請獎池、Guild 頭像和前三名獎牌，4–10 使用暫定名次徽章。正式上線前須換上審定的獎章、盲盒原圖，並複核 XOX Brand Kit。

[邀請 Capsule 圖鑑](collection.html) 展示青銅至 XOX 共七款。選取後進入對應獎池，可播放或暫停雙螺旋動畫。首頁五份禮物以原有 popup.png 顯示，選「查看示例」或「返還試算」可在相同框內切換試算說明。渲染指令見 [動畫說明](animation/README.md)。
