# XOX Guild

## v150 完整快照與接續入口

**[先讀 v150 CONTINUE_HERE.md](Current_2026-11-19_v150/CONTINUE_HERE.md)**

- 指定版本：**v150**，來源提交 `6a95d418f2b674983abeea0ee0aa3b6ea56a48a5`。
- 完整原始碼與設定：[Current_2026-11-19_v150/](Current_2026-11-19_v150/)
- 可直接託管的網站與全部正式素材：[dist/](Current_2026-11-19_v150/dist/)
- 設計與產品記錄：[docs/](Current_2026-11-19_v150/docs/)
- 測試：[tests/](Current_2026-11-19_v150/tests/)
- 已安裝 Modern Web Guidance：[skill](Current_2026-11-19_v150/.agents/skills/modern-web-guidance/SKILL.md)
- 逐檔校驗：[V150_MANIFEST_SHA256.csv](V150_MANIFEST_SHA256.csv)；來源資料：[SNAPSHOT.json](SNAPSHOT.json)。

這份快照共 **703 個來源檔案**，與 Sites 已保存 v150 的來源逐檔一致。包含 v147 字級／首頁整理、v148 初始化整合、v149 入場圖層優化、v150 彈窗與 Calendar 整理；v151、v152 Calendar 設計預覽留在後續版本。

線上網站：https://xox-guild-studio.almondcrab34.chatgpt.site 。線上網址會隨 Sites 發佈更新；還原 v150 請以此快照及 manifest 為準。

## 本機開啟

```sh
cd Current_2026-11-19_v150
python3 -m http.server 8000 --directory dist
```

開啟 `http://localhost:8000/`。需要跑功能檢查時先 `npm ci`，可執行 `npm run test:dialogs`、`npm run test:startup`、`npm run test:battle-cycle`。其他測試的適用範圍與已知舊斷言見 CONTINUE_HERE.md。

## 歷史資料

`Current_2026-11-13/`、根目錄 `Website/`、Research、PDF、影片、Generated_Originals 與 History 保留作歷史參考。根目錄舊 `MANIFEST_SHA256.csv` 對應原始交接包；本次 v150 校驗請用 `V150_MANIFEST_SHA256.csv`。
