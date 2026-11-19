# PDF coverage audit

All three supplied Guild specification documents were read in full. The separate 534-line XOX background/pitch presentation was also reviewed completely; it adds brand/product direction, not further Guild acceptance rules. Its confidential fundraising, tokenomics and forecasts are not reproduced. Every numbered section is mapped below; section-level coverage does not imply a connected production backend. The role supplement is mapped by its four main parts.

The browser includes an interactive version at `#/scope` and a searchable Rules & Help page. See [production integration contract](BACKEND-CONTRACT.md) for authoritative service requirements.

## XOX 公會系統規則與技術需求整合版

Source extract: `rules-2.txt`. Coverage: 59 main sections/parts.

| Sections | Feature | Local destination | Status |
| --- | --- | --- | --- |
| 1, 2, 3, 12, 45, 46 | 有效量及核心原則 / Valid volume & core principles | `rules` | demo |
| 4, 5, 6, 7, 8, 9 | 會籍、角色、入會及移除 / Membership, roles, admission & removal | `members` | demo |
| 10, 11, 25, 28, 29, 30, 32, 33, 34 | 段位、保級、冷卻及觀察期 / Tier progression, retention, cooldown & probation | `progression` | demo |
| 13, 14, 15, 16 | 公會、個人及公會戰排名 / Guild, member & war rankings | `members` | demo |
| 17 | 平台任務及成員貢獻 / Platform tasks & member contributions | `overview` | demo |
| 18, 19, 20, 21, 35 | 系統對戰及配對資格 / Assigned battles & matching eligibility | `matching` | demo |
| 22, 23, 24 | 獎池里程碑及自動分配 / Prize milestones & automatic allocation | `weekly` | demo |
| 26, 27, 31 | 晉級／保級配對及無對手流程 / Promotion / retention queues & no-opponent paths | `matching` | demo |
| 36 | 每日、每週、每月及季度節奏 / Daily, weekly, monthly & quarterly cadence | `calendar` | planned |
| 37 | 抽獎、Fee Pass、NFT、曝光及自訂頁 / Lucky Draw, Fee Pass, NFT, exposure & custom pages | `progression` | planned |
| 38 | 真資產 Vault 及高權限資金管理 / Real-asset Vault & high-privilege funds management | `progression` | planned |
| 39 | 個人稱號、Arena 勳章及核實榮譽 / Personal titles, Arena badges & verified honours | `titles` | demo |
| 40, 41, 42 | 公會工作台、管理及手機流程 / Guild workspace, management & mobile journeys | `manage` | demo |
| 43, 58 | 伺服器身份、交易量、風控、會計及審計 / Server identity, volume, risk, accounting & audit | `rules` | integration |
| 44 | MVP 及 Phase 2／3 範圍 / MVP and Phase 2/3 boundaries | `progression` | planned |
| 47, 49, 50, 51, 56, 57 | 儲備會計、私人 Claim 及帳本 / Reserve accounting, private claims & ledger | `reserve` | demo |
| 48 | 每週 GP：75% 個人／25% 儲備 / Weekly GP: 75% personal / 25% reserve | `allocations` | demo |
| 52, 53, 54 | 退出／移除倍率、限制及原因 / Exit / kick multipliers, restrictions & reasons | `members` | demo |
| 55, 59 | TGE 結算、快照、分配及新池 / TGE settlement, snapshot, release & new pool | `tge` | demo |

## Phase 3：Guild Arena 完整功能規則

Source extract: `rules-1.txt`. Coverage: 36 main sections/parts.

| Sections | Feature | Local destination | Status |
| --- | --- | --- | --- |
| 1, 2, 3, 4, 5, 6, 7, 11, 36 | 挑戰、形式、陣容、時間及大廳 / Challenges, formats, lineups, timing & lobby | `arena` | demo |
| 8, 9, 10 | 交易量、PnL、筆數、三項綜合及市場 / Volume, PnL, trades, Best of 3 & market scope | `arena` | demo |
| 8, 9, 26, 34 | 成交風控、持倉／標價快照及市場目錄 / Execution risk filters, position / mark snapshots & catalog | `rules` | integration |
| 12, 13, 14 | 5% 淨費用獎池、GP 押注及權重 / 5% net-fee pool, GP stakes & metric weights | `arena` | demo |
| 15, 16, 17, 18, 19, 23 | 儲備、NAV、單位、年資及私人估算 / Reserve, NAV, units, tenure & private claim estimates | `reserve` | demo |
| 20, 21, 22 | 離隊補償及對戰期間鎖定 / Departure compensation & active-battle locks | `members` | demo |
| 24 | TGE 暫停、固定快照及新儲備 / TGE freeze, immutable snapshot & post-TGE reserve | `tge` | demo |
| 25, 26, 27 | 每週戰優先、衝突取消及狀態 / Weekly priority, conflict cancellation & lifecycle states | `arena` | demo |
| 28, 29 | Arena 排名、連勝、逆襲及賽季榮譽 / Arena ranking, streaks, upset & season honours | `arena-rank` | demo |
| 30 | 七種整合式每週 Arena 任務 / Seven integrated weekly Arena task types | `overview` | demo |
| 31 | 對戰詳情、貢獻排名及計分依據 / Battle detail, contribution rank & scoring evidence | `arena` | demo |
| 32 | 倒數、陣容、領先及獎勵通知 / Timed, lineup, lead-change & reward notifications | `notifications` | demo |
| 33 | 挑戰／即時／結果卡、MVP 及再戰 / Challenge / Live / Result cards, MVP & Rematch | `arena` | demo |
| 33 | 逆轉及宣傳焦點須有核實歷史 / Comeback and campaign spotlights need verified history | `arena` | planned |
| 35 | 不開投注、USDT 押注、還價或自訂指標 / No betting, USDT stakes, counteroffers or custom metrics | `rules` | excluded |

## XOX 公會長副會長權限

Source extract: `rules-3.txt`. Coverage: 4 main sections/parts.

| Sections | Feature | Local destination | Status |
| --- | --- | --- | --- |
| 1 | 會長、副會長及成員權限矩陣 / Leader, deputy and member permission matrix | `manage` | demo |
| 2 | 營運總覽、審批、成員、資料及紀錄 / Management overview, review, crew, profile & audit | `manage` | demo |
| 3 | 頁面架構、常置任務及手機隱藏列 / Page hierarchy with permanent Missions and mobile drawer | `overview` | demo |
| 4 | 可選 Vault、模板及高段位模組 / Optional Vault, templates and high-tier modules | `progression` | planned |

## Status meaning

- **demo:** implemented browser-local interface/state flow; real service activation still requires authoritative XOX APIs.
- **integration:** server identity, risk, execution/position snapshots, market catalog, accounting atomicity and delivery are not connected.
- **planned:** a source-backed concept or configurable entitlement, represented in a designed preview and kept inactive.
- **excluded:** explicitly excluded by Arena §35; not accidentally enabled in another menu.

## User-specific scope retained

Approved interstellar art, one revealed community plus 19 unknown worlds, native square emblems and rank layers, the C community selector, permanent desktop Missions/mobile drawer, Guild chat, custom emblem team review, and Analyst Copy Trading remain. Fleet pair bonuses are Building. The compact homepage combat component is not expanded with extra gap copy.

## Source discrepancies and examples

The level table says 14-Day while the main rule says Season. Platinum retention prose (100M) conflicts with its table (25M). Prototype follows Season/table and labels the conflict. The initial Weekly earned-GP generation formula, mission targets/rewards, promotion/cooldown values, expiry-warning/lead-throttle settings, market qualification caps and event schedules require platform configuration. No equal-split fallback, token conversion or real payout is invented.

## Verification

Meaningful source/DOM tests cover allocation conservation and duplicate guards; pre-inflow NAV unit attribution; TGE locks/snapshot/distribution/old-unit cancellation/post-pool; historical contribution preservation; archived personal rewards without new-Guild reserve transfer; roles, private claims and removal reasons; start-rank snapshots and upset derivation; share cards and reviewed Rematch; timed notice deduplication; all numbered source sections; four-language routes; CSS parsing and existing community, Arena, Join, Copy and Chat regressions. Image/asset-store tests use adapters. No supported callable browser is present: real-device visual, clipping, font and touch acceptance remains unverified.

## Shared membership sample

Fresh Bronze samples now begin at 8/9 rather than the legacy 18/20 entry fixture. New successful sample admissions create one shared UID member/roster record, preserve locked lineups and begin with zero Guild-attributable units/volume. Departure updates the application membership map, retains approved application history and keeps the UID-based cooldown. Existing saved browser records are retained; a fresh whole-lifecycle demo reset opts into the new seed. Application-only reset preserves linked memberships.


## Season checkpoint follow-up

Guild §§25–34 now include a six-tier threshold/capacity reference, dynamic season IDs, explicit local season-close form and immutable flight records. A no-opponent retention review carries probation into the following season; that season's successful threshold restores retention and another failure relegates one tier. Unmatched promotion is idempotent and promotion losses preserve volume. Pending battles, locks, TGE freeze, roles and stale submissions gate changes. Legacy saved progress is retained. Season duration and cooldowns remain labelled example configuration.


## Achievement delivery follow-up

Guild §39 and Arena §§29/32 now also have all-member achievement evaluation, recipient-specific exact-medal notices and a permanent season archive using existing medal art. Historical personal records remain actor-scoped; archived seasonal medals do not silently qualify for a later season's showcase. Initial local backfill does not spam notifications, and unlocks do not mint GP or bonuses.
