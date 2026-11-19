# XOX Guild

## v152 完整快照與接續入口

**[先讀 v152 CONTINUE_HERE.md](Current_2026-11-19_v152/CONTINUE_HERE.md)**

- 最新完整來源：[Current_2026-11-19_v152/](Current_2026-11-19_v152/)
- 可直接託管的網站及全部正式素材：[dist/](Current_2026-11-19_v152/dist/)
- 設計與產品記錄：[docs/](Current_2026-11-19_v152/docs/)；測試：[tests/](Current_2026-11-19_v152/tests/)
- Calendar 設計預覽：[原始頁面](Current_2026-11-19_v152/dist/calendar-design.html)／[線上預覽](https://xox-guild-studio.almondcrab34.chatgpt.site/calendar-design.html?v=152&lang=zh&scenario=scheduled)
- 已安裝技能：[Modern Web Guidance](Current_2026-11-19_v152/.agents/skills/modern-web-guidance/SKILL.md)
- 逐檔校驗：[V152_MANIFEST_SHA256.csv](V152_MANIFEST_SHA256.csv)；來源記錄：[SNAPSHOT.json](SNAPSHOT.json)

本快照為 Sites 已保存及發佈的 **v152**，共 **708 個來源檔案**。來源提交 `826aed6a8caeef106740b03cc213a72a7001124d`，來源樹 `c34f54917f1c57de1205b69a11f7a87d2f0c4fb3`。完整保留 v150 內容，並包含 v151／v152 Calendar 設計預覽：星期日至六完整色帶、第二週技能配置、已安排／未配對切換，以及 Current Battle 風格右側詳情。Calendar 預覽仍是唯讀設計頁；正式排期與資料規則見 CONTINUE_HERE.md。

## 本機開啟

```sh
cd Current_2026-11-19_v152
python3 -m http.server 8000 --directory dist
```

網站入口 `http://localhost:8000/`；Calendar 預覽 `http://localhost:8000/calendar-design.html?lang=zh&scenario=scheduled`。功能驗證先 `npm ci`，可執行 `npm run test:calendar-design`、`npm run test:dialogs`、`npm run test:startup`、`npm run test:battle-cycle`。已知較早測試斷言及實機驗收限制見 CONTINUE_HERE.md。

## 歷史資料

[v150 完整快照](Current_2026-11-19_v150/)及 [v150 校驗清單](V150_MANIFEST_SHA256.csv)完整保留。`Current_2026-11-13/`、根目錄 `Website/`、原始 PDF／影片／素材／研究／History 亦保留。根目錄舊 `MANIFEST_SHA256.csv` 屬原始交接包；本次校驗用 `V152_MANIFEST_SHA256.csv`。線上網址會隨 Sites 發佈更新，還原指定版本請以對應快照及 manifest 為準。
