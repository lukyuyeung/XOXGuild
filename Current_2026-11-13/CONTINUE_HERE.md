# 新對話請從這裏接續

## 目前唯一最新原始碼
本資料夾就是完整最新快照，`dist/` 是可直接託管的靜態網站，`dist/assets/` 保存全部正式圖片、字型、SVG。請勿以根目錄舊 Website/ 覆蓋此版本。

## 發佈狀態
- 既有網站：https://xox-guild-studio.almondcrab34.chatgpt.site
- Sites project_id：`appgprj_6aeae69e3edc819186ae986ef38b0758`
- 最後成功發佈：v90，來源 `f3d80961a91b49c2a5bf7b10278a718650502155`。
- 此快照已包含最新未上線修改：`467eb5171337dd148ee43269c99bc8f6631285ba` 的 Missions / Guild Rewards 右側並排排版，及後續說明文件。不要重複套用 pending-utility-layout.patch。
- Sites 憑證接口回傳409 `sites_git_client_upgrade_required`，舊憑證過期，未能推送後續修改。因此不能把此 GitHub commit 當成已發佈的 Sites 版本；先恢復發佈途徑。勿為此改網站分享權限或任意建立新 Sites 專案。

## 最新已做好的排版
桌面>=1280px：`Guild主內容 | Missions | Guild Rewards`，後兩欄同屬右側工具區，頂部對齊。窄桌面保留右欄上下排列；手機為單欄，兩個入口各自打開底部抽屜。使用者已否決整條固定底部工具帶，不能重新加入。研究工作台維持全寬例外。

## 最近已實裝
- v83–86：首頁風格規範、獨立 Guild Level 銘牌、永久研發、四個主要 Guild 分頁、輕量通知、討論區、草稿、搜尋、未讀、Chat轉審閱草稿；移除失敗的底部 Chat 工具帶。
- v87：Fleet Research 六市場、245節點、股票十一行業、子行業、五階段產品路線、聯合研究及核心突破，Lv.1–99；原有研發紀錄保留。
- v88：獎勵下一階／可開箱數量、個人GP與公會研發庫分開、25GP捐獻確認／紀錄、研發入口。
- v89：Guild Vault 精簡策略列表、並排回報與回撤、展開次要資料、正確會長／Analyst身份。
- v90：越南星球、去背母艦、獨立河港環境、三個DEMO Guild、滑動／鍵盤／排名／公開主頁。Universe目前20個社區星體，3已公開、17未發現，另有XOX樞紐。

## 必須保持的設計與產品規則
先讀 `AGENTS.md` 及 `docs/prompts/XOX-HOME-ART-DIRECTION.md`。海軍藍、鈦金屬、冰藍、香檳金；Manrope標題、Inter數據。原徽章、框、母艦、封面保持比例，禁止拉長或發明替代標誌，禁止emoji，分隔使用正式XOX Logo。手機及桌面分別構圖。

競技段位、永久Guild Level／XP、GP技能樹、季節寶箱進度是不同系統。Guild Level開資格、GP永久研發，無更換／重置／退款。六市場為Crypto／股票／指數／商品／外匯／利率信用，RWA不是股票唯一父層。只有既有本機BTC／ETH／SOL／NVDA／TSLA／XAU示範路線可投入GP；其他可預覽但不能扣款。倍率、上限及實際交易優惠尚未啟用，原始成交額、Fee、獎池公式不變。

Guild Vault仍是個人控制的跟隨／模擬跟單，不是真實共同資金池。所有會員、交易、聊天、獎勵資料為browser-local demo，未接真實DEX或多人後端。

## 素材
Google Drive素材庫：https://drive.google.com/drive/folders/1y2sGgTEg4dSLUOdFfsTq7ycjPtpRXf18
正式網站素材用dist/assets。Generated_Originals/是本次保留的生成原圖，包含未採用去背草稿；以正式assets為準。素材對應見docs/VIETNAM-COMMUNITY.md、docs/FLEET-RESEARCH-DESIGN.md。未來新ART仍需放外置素材庫。

## 開啟及測試
Python：`python3 -m http.server 8000 --directory dist`，開http://localhost:8000/。
Node：`npm install`，然後 `npm run test:handoff`。測試使用JSDOM，不能證明像素對齊。
測試已覆蓋六市場圖／GP／權限／回滾、獎勵、Vault、社區切換、公開頁與四語。

## 視覺驗收限制
Review_v84_Historical/ 全部係v84歷史截圖，唔係v90或最新修改，唔可以當新版本畫面認證。之後Sites managed環境缺cua_repl，按技能規則未再做新截圖，不能聲稱9/10或已驗收。新對話應先檢查當時可用瀏覽器工具，再驗360/390/430/768/1280/1440/1920、中英日韓、長名稱、空／可領／鎖定、任務與獎勵抽屜、手機安全區與Chat遮擋。

## 下一步
1. 從此快照啟動網站，確認右側雙欄及手機抽屜。
2. 恢復發佈通道，才將未上線修改發佈到既有網站。
3. 繼續全站統一；保留已同意設計，不要再隨意換Theme／素材。

使用者曾報Load blocker，但未提供錯誤原文／截圖；當時站點metadata為active/public、伺服器logs無錯誤，本機未重現。不要宣稱已修復該未知blocker。
