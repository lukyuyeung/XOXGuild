# My Guild refinement

Primary action: understand the current battle and participate. Header identity, rank, permanent Guild XP, announcement and current battle have distinct jobs. Preserve all existing routes, permissions, selected Guild covers and financial behavior.

Palette: same Home midnight #07121d, navy #102131, titanium #526779, ivory #e4edf3, ice #b1d4e3 and champagne #d7c297. Reuse starmap-depth.png for the page atmosphere, the Guild's actual cover for its banner and its fitted native-proportion flagship. No new symbols or replacement crests. Manrope display and Inter operational typography remain shared with Home.

Desktop: a blended full-cover hero has physically separate identity and flagship columns, a compact options menu, and a two-part rank/XP status band on Overview. Five primary tabs lead into announcement + current battle + personal contribution. A right Missions rail stays aligned with the top of the content. The parent rail scrolls naturally; no forced gigantic cards.

Phone: flagship stage above a clean emblem/name row, shorter tab labels without wrapping, rank and Guild XP in a compact status band. Secondary destinations live in a native Guild options disclosure, not two extra tool rows. Missions becomes an inline button in the hero actions. Chat is a small icon with its unread badge. No floating Missions pill covers battle names or numbers. Subpages use the compact identity without repeating the flagship stage.

Banner interaction: retain fitted hull, region flag, ID plate and flight cycle. Give the stage its own coordinate space. In the new stage, use container units in a transform rather than moving left/top on each frame. Expose a repaint hook for the initial/reduced-motion state.

Review before implementation: avoid an ornamental new space background, a stack of six progression cards or a 3-column SaaS grid. The large flagship is the single hero artwork. Keep text out of its layer, preserve native emblem aspect ratios, keep 44px controls and four-language long-name wrapping. Keep rank independent from Guild Level, and do not put Guild XP in Season Rewards.

Verification: DOM/interaction regressions across five primary routes, Arena/fleet/rules/management, four locales, empty states, role gating, Missions focus/close, pinned notice expansion, unchanged ledgers, and initial flight geometry. Browser screenshot QA is unavailable: the managed preview relay is absent.

Legacy test note: journey-polish.cjs still asserts the pre-public-profile .jx-ranking-profile screen. Running it with the refinement module excluded produces the same failure. The current public-guild regression is used for public-profile coverage; this work does not change public routes.

## Community completion — v84
Primary action: preserve useful chat context as a reviewed Guild topic. Chat excerpts include author, Guild, channel and time; they are drafts until explicitly published. Topic and reply drafts persist per Guild/actor, have a discard action and surface storage errors. Successful publication removes the matching draft in the same storage transaction. Stale persona forms cannot publish under a new identity.

Search covers titles, bodies and replies within the selected channel; unread uses the existing per-member read cursor. Desktop keeps search and unread controls on a compact row; mobile stacks them with 44px targets. Reuses Home navy/titanium/ice surfaces and existing type rather than new artwork. Public research badges expose only researched node names for the resolved Guild; no private GP balance or invented scoring perks.

Functional DOM checks cover drafts, quota rollback, reviewed quotes, filtering, public scope and four languages. Browser screenshot QA remains unavailable in the managed environment; these checks do not certify pixel alignment.

## v85 shared craft repairs
Primary task: reach the active Guild Battle promptly on mobile. Shorten the ship stage without changing image proportions; keep competitive rank and permanent XP visible; retain four equal navigation targets. Missions/rewards shortcuts follow the battle on Overview and remain above content on other Guild tabs. Compact announcement keeps its title and expansion action, revealing the full message on request.

Fix the generic legacy span badge rule at its source so Vault labels inherit tab typography. Replace external-link arrow text nodes with decorative SVG while preserving text labels. Desktop Missions gets an explicit internally scrolling body; the entire right rail no longer clips its own children. Reward rows reserve status width and stack the small currency unit to protect the amount. A quiet persistent bottom chat dock supplies a solid reading boundary; full map retains its separate utility placement.

No artwork replaced, no original ratios changed, no reward/research/permission logic changed. Browser screenshot QA for this edit is unavailable under the current Sites managed-preview rule (missing cua_repl tool). DOM regressions and source rule checks are reported separately.

## v86 correction
Removed the v85 full-width Chat utility dock and its bottom padding after user rejection. Restored the original floating launcher, original mobile Guild icon and 16px safe-area offset. Other v85 layout fixes remain.
