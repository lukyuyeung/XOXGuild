# XOX persistent art-direction prompt

You are continuing the existing XOX Perp DEX Guild product, not inventing a new design system. The approved Home is the visual benchmark. Read this prompt and AGENTS.md before every XOX UI change. Reuse the established art and product rules before adding anything.

## Reference hierarchy
1. User instructions and the most recently approved mockup.
2. The actual Home: compact Featured Battle, complete Guild cover rows, official XOX divider, confident type hierarchy.
3. Original assets in dist/assets. Reuse carrier-bunny.png / carrier-neutral.png, emblems-approved.png with rank-frame composition, the six original Guild covers, season-pass-chests.png / chest-opening-frames.png, logo.png and starmap-depth.png. Guild Level uses guild-level-plates.png plus live numerical text. Never fabricate Guild identity or stretch art.

## Visual brief
Create a premium, calm interstellar trading-guild experience. Midnight #07121d, layered navy #102131, titanium #526779, ivory #e4edf3, ice #b1d4e3 and champagne #d7c297. The scene supplies atmosphere; interface surfaces protect readability. Money/rewards use restrained champagne, operational progress uses ice. No generic purple gradients, emoji, celestial pseudo-logos, loud lightning, every-row glow, six-column dashboards, or large empty blue cards.

Use locally hosted Manrope for headlines, names and hero amounts; Inter for operational text. Use actual text for data, never bake numbers or labels into generated art. Make headings visibly different from labels; use tabular financial numbers and natural sentence case. CJK needs natural tracking and long-name wrapping. Supporting text must not shrink into 8px dust.

A page has one primary action and one signature artwork. Keep the flagship physically separate from names. Preserve a strong, centered, native-proportion emblem. Use one continuous cover with a soft navy text-protection mask, not stitched image/text halves. Borders are light titanium separators, not equally loud frames on every section. Right rails share alignment and visual material with the main column.

## Information architecture
One Universe contains communities; each community contains Guilds. A flagship is the Guild's symbol. Competitive rank uses the shield frame. Permanent Guild Level uses a clearly readable numerical plate and Guild XP. GP is a separate research resource. Seasonal chest stages are a separate volume reward track.

My Guild primary navigation: Overview, Battles, Guild Vault, Community. Missions and Guild season rewards belong in the desktop right rail; compact entry actions on phone. Personal trading rewards remain on Home. Community combines persistent forum threads and Crew, while Chat remains fast communication. Notification bell opens a lightweight anchored overlay / mobile sheet, never forces a full-page visit.

Research hierarchy: six markets (Crypto, Equities, Indices, Commodities, FX, Rates & Credit) -> category/industry -> subindustry -> product, with five-stage specialization to Lv.99, joint studies and core breakthroughs. Equities includes all eleven sectors. RWA is a cross-market designation, not the parent of every asset. Only the existing local demo registry (BTC/ETH/SOL/NVDA/TSLA/XAU) opens spendable demo routes; other paths remain browsable plans. Preserve legacy IDs and research records. Guild Level unlocks access, parent research is required, GP permanently lights nodes. No swap/reset/refund. Numerical costs and eligibility levels are clearly demo configuration. No invented live multiplier: raw volume, fee income and prize unlocking stay unchanged until competitive weights are approved.

## Desktop vs phone
Desktop is an immersive composed Guild scene with a purposeful right rail. Phone is a clear sequence of tasks, not a reduced desktop. Do not stack three tool rows above the current battle. Fold secondary controls into a native menu. Keep 44px touch controls and safe areas; no floating Missions pill over battle names or amounts. Collapsed Chat remains small with an unread badge. Reward list scrolls independently while its major chest remains visible.

## Mandatory self-review before handoff
Compare the page against Home, not against the previous weak inner page. Inspect the hierarchy, cover identity, image ratios, baseline/grid alignment, typography, labels, empty/locked/pending states, English/Chinese/Japanese/Korean and long Guild names. Remove one decorative layer that does not help the user. Verify functional state and ledgers separately from pixels. If screenshots cannot be obtained, explicitly say so; passing DOM tests is not a visual quality score. Never claim '9/10' without evidence.


## Shared surface direction — 2026-11-13
Avoid repeating the same rounded navy box across every function. Use the explicit role map in docs/SURFACE-ART-DIRECTION.md: original scene crops for functional entrances and waiting context; a thin integrated announcement showing full content without a visible title or disclosure; charcoal/titanium data material; inset summaries; quiet record dividers. Preserve the already approved covers, flagships, battle scenes, home strip, reward popup and market modules. Do not tile new pictures behind every row or alter semantic status colours. Empty battle copy stays concise and factual; never invent an opponent or timer. New surfaces must not add account/storage writes or change numerical rules.

Personal Profile: use the exact Home starmap-depth.png page background and responsive crop. The user rejected the standalone trader-profile-cover.png planet banner; remove it and integrate identity directly into the continuous Home star field. Preserve proportional avatar/medal art and actual Guild covers. Lead with real per-member Guild contribution and participation; keep source Guild context, scoped display preferences, mobile disclosure rows and honest empty data. Do not copy the authored L sample into actual members. See docs/PROFILE-PERSONAL-CRAFT.md.

## Profile panel hierarchy — user correction v101
Reducing repeated plain-blue boxes does NOT mean removing panel boundaries. The user rejected the open/unframed v99–100 Profile. Keep the Home starfield as page canvas, a bounded identity scene with native avatar and an integrated inset metrics strip, a clearly framed contribution scene using the actual Home battle background with text protection, the original Guild scene card, and quieter titanium record cards. Each main section has visible boundary, consistent internal padding and shared row edges. Only rows inside a card are border-light. Mobile preserves card grouping with 16px internal gutters and 44px controls. No return to the rejected standalone planet banner.

## Editorial restraint — v103
Retain approved primary panel boundaries. Scene/identity cards carry the strongest art and elevation; records keep quieter framed reading surfaces and flat inner rows. Headings describe actual information, not motivational slogans. Remove duplicate contextual labels and empty growth modules. Keep comparisons only with evidence, DEMO provenance, rank/XP distinctions and battle-vs-season scopes. Put each primary action in its established location: Guild Missions utility/sidebar remains; do not repeat it in the no-battle card beside the calendar. No new art/theme for this cleanup.

## Operational pages — v105
User accepted v104 phone Missions/Rewards provisionally; preserve that layout while refining Battles/Community. Calendar shows current-Guild assigned dates first and folds the three-month illustrative rhythm into a reference disclosure. Do not invent dates from season patterns or show pending invitations as assigned. Arena state labels must use the matching start/end/expiry/settlement source and Hong Kong time. Community uses concrete headings, source-backed last-activity dates, role-aware posting, quiet bounded lists. Crew keeps identity and selected-period contribution visible on phone, secondary metrics disclosed and filters recoverable. Keep original covers, phone drawers, primary navigation and all financial rules.

## Odd-queue weekly battles — v106
Weekly 1v1v1 uses the same approved Home materials and native ships/emblems. Show three distinct names/scores with one timer and one combined-volume prize; do not cram a third ship into the old two-team tug bar. Phone stays compact, desktop shares aligned rows. Data comes from the scoped match record; same rank/state/score source across Home, Universe, Guild, calendar, Crew, Profile, trade and report. Keep legacy 1v1 and Arena stake math intact. No extra reward multiplier or arbitrary tie-break winner. See docs/THREE-WAY-GUILD-BATTLES.md.


## v108 — restore approved 1v1; three-way concept only
User clarified original 1v1 was already accepted. v107 composition was a mistaken redesign; revert its entire UI/code/test change to exact v106 behavior. Cache keys bumped to108. Do not redesign or simplify the approved 1v1. For 1v1v1, user requests ONE image concept of a shallow triangular shared battlefield within existing card height; no new concept implementation authorized. Existing v106 three-way functionality is retained unchanged.


## v110 — isolated 1v1v1 depth preview
User requests no energy capsule for three-way battle and a smaller center-axis ship travelling forward into depth. `/three-way-concept.html` is now responsive HTML using original battle-b-background, native side ships and new reference-based `carrier-vietnam-rear.png`. Three independent volume bars replace the two-team tug metaphor. One shared low scene, no giant foreground third ship. Static demo explicitly labelled, no application/storage changes; approved 1v1 stays byte-identical. See docs/THREE-WAY-DEPTH-PREVIEW.md. Production battle UI still awaits composition approval.


## v111 — authorized three-way implementation and Universe rail
User explicitly requests implementation, reversal of center bow/stern, preserved shooting and volume-pressure effects, a Sites page showing both formats, and a more polished Universe right rail using Home Current Battle effects. Triple wmCard now branches to shared depth component using canonical snapshots; front-angle VN/neutral assets, 3 source-proportional pressure segments and original battle atlases. Default legacy 1v1 markup/visual math remains intact. Multi-panel Home combat engine initializes Universe 1v1 too; rail typography/framing improved. Active triples share the same full scene in Universe, refresh score/state, respect existing pause/reduced-motion/document/viewport suspension. `/battle-review.html` embeds actual 1v1 and triple renderers through showcase routes; former /three-way-concept.html links there. No automatic active-selection, balance, reward or scoring-rule changes. Complete regression evidence in docs/THREE-WAY-LIVE-DIRECTION.md; browser pixel QA remains unavailable. Confirm version via Sites metadata.


## User delivery requirement — all concept art belongs on Sites
User has repeatedly required every new art/concept asset to be placed on the existing Sites review area with a direct URL, without needing to ask again. Inline chat generation alone is not delivery. v112 adds /skill-tree-review.html, the original generated skill-tree-art-concept.png, and prominent /review.html navigation. Art-only page; no live skill rules, scores or battle UI changed. Research, activation budget and multiplier documents remain proposals. Future new concepts must be uploaded/linked in Sites as part of completion.


## v113 — skill-tree left-family copy and saved configurations
User requests Preset saving/loading for next battle, concise always-visible effects and hover/focus explanations (phone tap details). First deliver complete copy for the left Tech & Digital tree. docs/TECH-DIGITAL-SKILL-COPY.md and JSON define 47 cards /99 ranks:1 core,5 branches,15 subbranches,26 stocks x3. Every node has a scope and short effect. Three ranks use the prior test proposal (full paths x1.08/x1.11/x1.15), not settled/live modifiers. Only NVDA is an already-connected demo stock in this family; other25 are planned and cannot charge resources before actual integration. Classification is editorial, one main path per product. Presets are guild-scoped, retain selected ranks, validate learned prerequisites/budget/product/rules, never auto-purchase/research/drop/rerank and cannot alter locked matches. /skill-tree-copy.html is a read-only text specification linked in the Sites art/gallery pages. No actual tree, GP, presets or scoring code implemented this turn.


## v114 — Home-style interactive skill-tree art workbench
User asks for finished art/state design including unlearned/learned/current rank, Guild Level allocation, GP balance and upgrade cost. /skill-tree-design.html is an isolated prototype with native Home starfield, research module/Level art, full47-node left tree, branch focus/whole view, hover/focus details and phone sheet. Nine review states and EN/ZH/JA/KO; presets save in xox-skill-art-presets-v1 only. Actual application GP/XP/research/scoring code is untouched. Guild Level follows existing500XP per level; proposed active points=Lv capped99. GP research demo: core25, branch50, subgroup60, stock75/125/225. Example Lv35 XP240/500, GP1250, NVDAII uses5 points; learningIII costs225 ->1025 GP without auto-selectingIII. Explicit submit->deadline freeze; upgrades do not rewrite current/frozen/preset ranks. Only NVDA route is actionable; other25 stocks/planned exclusive ancestors remain disabled for spend. Scenarios include insufficient GP/level/budget, member, locked. New desktop art lives at assets/skill-tree-desktop-design.png and is linked in the prototype and art/review pages. Pure model and DOM/multilingual/keyboard/storage tests passed; browser pixel QA unavailable. See docs/SKILL-TREE-WORKBENCH-DESIGN.md. All prices/gates/multipliers are design proposals, not deployed economy parameters.


## v115 — user rejects dual mode; configuration only
User screenshot rejects v114: the whole left tree spread across width, too much text, a permanent-research/setup split and side inspector. New requirement is ONE battle configuration; three full independent desktop columns, phone left3-direction rail with chosen vertical column, hover/focus/tap explanations only, presets load/edit/save/apply. v115 replaces the isolated workbench model/UI/CSS accordingly, with3x47 nodes/297 rank catalogue and upper-tier3/5/8/12 point prerequisites, no GP/permanent learning, Level shared point budget. Dedicated v2 presets + last applied review session persist; old v1 presets load read-only into repairable drafts. Original production research/score/economy untouched. See docs/CONFIGURATION-ONLY-DESIGN.md. Never reintroduce v114 dual-mode/inspector design. /skill-tree-review.html routes to latest configuration page. Source/DOM checks are not pixel verification; managed browser tools remain unavailable.


### v116 skill-tree flow refinement
- Each of the3 direction columns browses one branch at a time. Chosen branch appears immediately under its selector, no unrelated sections above it. Preserve independent column views and hidden allocations.
- Browse and allocation are separate actions. Explicit +/- changes points; selected route underline differs from allocated rank/light. Compact hover/focus or touch details; no added inspector.
- Direct-route prerequisites supersede v115 family-wide thresholds. Core1 → branch1 → subgroup1 → stockI/II/III sequential; no unrelated filler investment. Presets auto-focus most-invested route. Keep99 ranks per family and shared GuildLevel budget.


### v117 — accepted Guild development integration
- Skills are now the actual Fleet route, configuration only. Supersede v116 with multi-rank core5/branch3/subgroup2/stock3, parent thresholds3/2/1 and smaller additive effects. Full path13 points/x1.07. SharedLevel1–99 budget, no GP research. Old balances/history retained.
- Guild-scoped slots3→8 by Level; roles and current context rechecked on save/apply. Only one applied config per match, frozen at real scheduled start. No retroactive effects on current battles or old records.
- XOX assigns missions automatically; Level expands the weekly task pool, not daily workload. Public Guild pages visibly show earned identity, Level milestones, seasonal archives and settled results without exposing private configurations/member finance.
- Flagship appearance work is explicitly deferred. Keep Home art/emblems/covers and existing1v1 composition. All current data remains browser-local demo; do not imply shared backend or pixel verification.


### v118 — permanent identity placement and check-in rule
- Guild Level/XP identity badge always sits immediately to the right of the Guild name in the shared `.guild-name-level` row. This supersedes older rank-row/region-row/standalone heading placements. Preserve this in every new component, dynamic filter/locale refresh and mobile layout. Never attach a Guild badge to a person's name. Do not duplicate the identity plate elsewhere on the same page.
- Public Profile has no numerical XP total. Show Level by name, honours, milestones and battle records. Operational XP progress belongs to private Guild growth/configuration context.
- A locally observable check-in credits20 Guild XP immediately, once/member/day, with no extra manual validation. Completing assigned weekly consistency credits80XP once/week. Validated trade missions retain their validation path. Existing records and same event IDs prevent duplicate credits; save failures roll back both task and growth state.
- Demo directory entries explicitly preserve `preview=1` and must open without creating or joining a Guild. Test actual clicks, not only manually supplied URLs.


### v119 — component events must not activate the creation wizard
The actual forced-creation bug was a shared `data-step` collision. Skill controls use `data-cfg-step`; global creation handlers must be scoped to actual wizard elements/routes. Future components use their own event namespaces. Test point interactions through the complete app and wait for hashchange before claiming navigation is fixed; direct-route tests alone are insufficient. No visual redesign in this fix.


### v120 — Crypto fourth direction, research-backed taxonomy
Preserve the three stock directions, NVDA/TSLA IDs and all previous saved configurations. Crypto is direction4, sharing99points. Desktop now has4 direction selectors and a single focused full-width tree; phone keeps its left rail and focused content. This supersedes the earlier3-parallel-column requirement to avoid narrow four-column cards. Native Crypto research tile0, existing Home materials only.

Organize by economic purpose, not temporary volume rank: monetary/payments; chains/scaling; trading/DeFi; privacy/infrastructure; community/meme. Keep stable quote/collateral and contract identity separate from the underlying skill asset. HYPE/ASTER/LIT belong to trading protocols, PUMP to issuance; stocks and gold remain their underlying class. Source-backed24h venue snapshots are dated research, not live global rankings. Asset7/30-day histories remain unverified. Other Crypto leaves beyond BTC/ETH/SOL are planning coverage, not trade listings. Research must appear on existing Sites with original source links.


## v121 — new weekly skill scoring and gradual allocation
User authorizes battle multiplier integration and balance fixes. New scheduled weekly matches use versioned frozen per-Guild plans for weighted ranking only. Raw volume still drives prizes/member shares, fees/XP/matching unchanged. Old matches/Arena remain raw. Rule5 ranks10/5/5/10, direct gates3/2/1, full path30pt/max7%; original188 node IDs/taxonomy and v4 frozen effects preserved. Supported demo routes only; planning saves stay available. New standalone /skill-balance.html uses native Home starfield/battle crop/fonts and actual calculator functions, clearly synthetic/local, never a battle-scene redesign. See docs/SKILL-SCORING-AND-BALANCE.md. No shared backend/real-payment/visual9-of10 claim.


## v122 — complete local demo and isolated three-way study
User asks a continuous demonstration from joining through trade/battle/rewards/Profile. Main entry #/demo/journey/home uses existing Home starfield, native Guild covers/emblems/ships, bounded identity/contribution scenes, quiet record panels and a compact next-action rail. Phone is one sequence; desktop main plus operational rail. Same single source ledger drives every stage; clearly labelled sample execution inputs and controlled clock, no real money/backend claims. Public XP and Guild-name-right Level rules remain. Actual skill route gains3 Level-matched starters; never auto-apply. Independent /three-way-study.html is unapproved concept only; do not replace accepted1v1. No claim of100% visual completion without browser/user acceptance. See docs/DEMO-JOURNEY.md.


## v123 — Guild welcome design and corrected creation defaults
User confirms leader AND deputy retain skill editing. Guided creation uses preset Emblem/Banner, open membership, no entry requirements; later design/requirements can be edited on Guild page. Founder/Member selects an onboarding route, not permanent identity. Welcome design at /welcome.html and side-by-side /welcome-review.html uses exact native Home starfield/ships/fonts with concise framed role choices, desktop parallel and phone stacked with safe-area CTA. No new art direction or automatic live onboarding changes in this design turn. Next implementation must cover Home-button removal, creation refresh and real role routes as separately described by user. See docs/GUILD-WELCOME-DESIGN.md.


## v124 — welcome correction
User rejects tiny welcome typography and inert role choices. Use the supplied lower-right rear-carrier/orbital-station/Earth composition for welcome art, keep whole scene visible, enlarge operational copy and role headings, make selection obvious. Phone controls stay in flow to avoid overlaying text; no shrink-to-fit typography. Reference-adapted hero is not an exact crop of the supplied collage. Desktop/phone review defaults to one large preview rather than making both unreadably small. Only welcome design changes; existing account/onboarding rules remain.


## v125 — no decorative emoji-like role icons
User rejects the welcome's flag/person SVGs as emoji-like. Remove them without debating format or replacing them with another symbol. Use neutral orbital-station art for Community Member, no Bunny/mascot/community-specific theme. Keep clear text, real scene art, radio selection and functional navigation controls. Remove redundant bottom setup hint and keep hero background coherent with Home.


## v126 — next onboarding design pages
Approved welcome now routes directly to Founder/Member design prototypes at /guild-start.html. Founder chooses name + native preset emblem/banner only; initial Guild is public with no entry rules. Later Guild-page customization stays deferred. Member selects existing illustrative identities with explicit open/approval state; never invent acceptance. Desktop form/preview and phone preview-first / inline chosen-card action use Home starfield, original covers, native emblems and concise16px operational type. No decorative emoji/SVG pictograms. Session design drafts only; actual account/Guild data untouched. Level plate immediately right of name, unknown demo levels not invented. See docs/GUILD-START-DESIGN.md.


## v127 — creation is one step; Member still sees requirements
User directs maximum simplification: Founder only supplies the Guild name, preset appearance/open membership/no requirements are automatic. No appearance, flagship or requirement editor during onboarding. Later changes belong on Guild page. Member views full existing Guild requirements and own qualification before joining/applying; open policy never means requirements are absent. Show thresholds/current values/shortfalls and clearly distinguish eligible application from approved membership. Retain Home style and no decorative emoji.


## v128 — complete Founder creation journey (latest)

Latest user reverses name-only shortcut: Founder completes creation during onboarding rather than repeating setup later. Four steps: identity (name2–24/introduction optional), native preset Emblem/Banner, membership policy + optional14D-volume/VIP/assets thresholds, final review/edit/create. Defaults still open/no requirements. No unsupported flagship designer; existing neutral ship retained. Leader/deputy skill permissions unchanged. Member requirement/qualification route retained.

Art plan: native Home starfield/navy/titanium/ice/champagne. Desktop four-step rail + focused form left, sticky live Guild preview right. Phone compact four-step rail, current form only, full Guild preview on final review. Native atlas art/radios, no decorative emoji/icons.16px operational inputs,44–50px touch controls, visible keyboard focus and reduced motion. All4 locales. Name-right Level1 badge. Draft persists steps/settings in existing isolated session, edit/back preserves values, final storage error rolls back outcome. Still a design prototype, not a real account/Guild transaction.

Verification: extended existing DOM flow checks for selected art/policy/requirements, invalid numeric block, final review/edit, reload, storage failure, default open/no rules; retained Member regression. Native browser tools/CUA absent; installed design skills paths in AGENTS absent after search. Latest upstream web-interface-guidelines fetched/reviewed. Pixel/mobile screenshots unverified. Publish existing public Site v128.


## v129 — remove gratuitous scenery from Founder form (latest)

User screenshot rejects scenery behind identity inputs. Remove the covers-interstellar atlas from the entire Founder form across all four steps, desktop and phone. Use quiet deep-navy Home-family surface, existing titanium border, ice action and champagne step number. Global Home starfield remains; native scene art is confined to functional appearance choices and Guild previews. No invented replacement texture, scene or decorative icon. Four-step behavior unchanged. CSS parse and diff checks; browser pixel QA unavailable.


## v130 — same-Guild post-setup introduction (latest)

Next step continues saved Founder/Member identity through four concise lessons: own Guild, monthly first/third-week one-week battle windows and illustrative result, role-aware skill configuration introduction, Missions/check-in. Created/open-joined outcomes get Meet your Guild; pending applicants remain waiting and direct tour URLs cannot grant membership. Same name/native emblem/banner/member count/Level plate. No unrelated sample-Guild redirect. Actual1v1 and existing full product journey unchanged.

Tutorial only: direction preview does not spend skill points or apply configs; leader/deputy permissions explained; member can preview only. Battle volumes/result are explicitly illustrative and no payout credited. Check-in lesson records one tutorial completion, explains automatic routine check-ins and separate XP/GP, no real balance mutation. Nested tutorial draft saves atomic with outcome and rolls back on storage failure; new creation/join resets. Reload retains lesson/check-in/completion; all lessons revisitable. Four locales and native controls/focus. Quiet form/lesson panels remain scene-free; art only at Guild identity and battle. Desktop aligned lesson/instruction rail, phone single column. No emoji.

Passed existing welcome/admission/setup and extended same-Guild tour/result/direction/check-in/complete/reload/failed-save/pending-gate DOM checks. Latest upstream guidelines fetched. Browser/CUA and referenced local skills/source helper absent after search; pixel QA unverified. Existing public Site preserved; fallback exact-source Git push/archive/native save/deploy.


## v131 — remove black backing around all onboarding emblems (latest)

User requires all6 emblem options without black rectangle. Retain original exact approved raster identity, remove radial vignette and use6 precise native-silhouette SVG alpha masks in the UI, one per sprite cell (native positions differ). Applies shared gs-emblem across selector, preview, member list, confirmation and tutorial. Only outside bronze shield is transparent; navy shield interior stays. Image-generation cutout attempts did not preserve clean transparency and are NOT shipped. No generated/reinvented community marks. No unrelated app-wide emblem change.

Checks: CSS parse, JS syntax, referenced6 SVG assets, existing setup/admission/tour regression. Native browser pixel verification unavailable. Public Site v131, original atlas unchanged.


## v132 — native Guild Page onboarding through result banners (latest)

User explicitly rejects separate tutorial page. Founder creation/open Member join now immediately navigates to main app /?guildSetup=1#/my-guild. New last adapter guild-onboarding.js imports saved identity into real browser-local xox-created/lifecycle models atomically with rollback/retry, stable Guild id and preserved prior groups. Member stays member and canonical admission rules recheck; pending never creates membership. No backend or multiplayer claims. Standalone v130 tutorial/functions/CSS retired. Older confirmation page has native workspace entry.

Native framed flow: own Guild identity introduction -> existing Missions entry/drawer/check-in -> actual20XP instantly visible in native mg-xp-status -> original Current Battle position gets native spotlight teaching sample -> existing Battle Detail components with5 framed explanations (monthly1st/3rd weeks,7days; eligible validated volume; combined highest noncumulative Prize Pool; own contribution/provisional share;XP/GP/pool rules) -> assumed victory reusable overlay. Close finishes guidance; replay banner allows both outcomes. Overlay function showGuildBattleOutcome has ship-free large VICTORY/champagne vs DEFEAT/coral, semantic heading, native dialog/focus/Escape/Close, optionaldemo footnote. No fake settlement, wins, payout receipts or wallet credits. Skills stop out of scope.

Existing opsCheckIn authority produces20XP/available10GP receipt once/member/day, without manual review. Original check-in storage rollback stays intact; coach progress has own rollback and derives success from actual task state. Sample battle uses existing1v1 spotlight/Detail, restores original demoBattle synchronously, no match/trade/result ledger writes. Bypass legacy gtSyncWeekly only inside this context via existing native Detail base; default detail unaffected. Actual new identity emblems retain original cutout masks. Scene-free operational frames, desktop/native layout and phone in-flow guidance. Native location remains local Guild, not separate facsimile.

Verification: setup/welcome/admission regressions; new native full-flow and bridge-state tests (same identity, realXP, failed bridge second-write rollback/retry, reload/idempotence, pending/eligibility/member-role/preview isolation, Detail originals restored, both overlays/Close/no ships/no fake wins); native Guild layout and check-in regressions. Fixed preexisting check-in test to put six-day scenario explicitly on Sunday in its own week rather than currentdate+6days (previously date-dependent). Latest upstream web guidelines reviewed. Browser/CUA and specified local skill/source-helper absent; screenshot/pixel QA unverified. Publish existing public Site v132.


## v133 — continuous guide, no handoff flash, inline desktop Missions (latest)

User reports lost guidance after check-in/closing Missions, intermediate success flash and desktop right drawer. Root cause: opsRefresh reopened drawer after successful check-in, covering XP guide; closing drawer discarded its only instruction. Fix openMissions to keep XP cue visible after success, refresh framed instruction on phone Close/Escape, one-click Mission CTA opens daily check-in with frame around both card and actual button. Competing task/period navigation is blocked during first check-in. Desktop uses native in-flow Mission section for all Guild contexts, no right drawer; native cards/periods/details/close/focus kept. Phone retains existing sheet. Resize migrates presentation without resetting task/step.

Unfinished guide guards unrelated in-app/hash routes, returns to current Guild/Detail, saves detail index. Opening Welcome/setup resumes same saved Guild using read-only local pointer; no reimport/reset. Completed guide free navigation. Actual task events recover check-in even on another day; repeated return does not award again. Creator/instant-join no longer renders confirmation before location.replace. Main app hides intermediate boot renders until actual bridge/guide ready; resume entry hides its temporary body. Browser flash geometry unverified.

Tests: setup no intermediate success DOM; phone cancel/close/reopen followed by no reopened sheet coveringXP; desktop inline/check-button frame/period gate/close/reopen/routes/prior-day recovery; read-only resume and boot concealment contract; prior bridge/eligibility/role/rollback/result isolation; native layout and mobile sheets. Existing desktop-layout assertions updated for owner-requested inline Mission behavior. Latest upstream web guidelines fetched/reviewed; installed skills/CUA/source helper remain absent; no screenshot/pixel verification. Existing public Site v133.


## v134 — rounded champagne guidance and exact targets (latest)

User rejects guidance appearance and loose framing.16px rounded champagne-bordered navy instruction, restrained shadow, gold CTA;2px rounded gold target frame. Only actual check-in button is highlighted, not its whole card. Identity intro focuses text/emblem group, XP existing exact status, Battle entry actual View button. Detail deadline, volume, milestone controls and personal metrics each have specific targets. Stable outer anchors keep hint boxes out of native grid/flex rows and scroll rails. Target aria-describedby links copy; cleanup preserves other descriptions. No progress/data/XP changes. Existing guide/phone/desktop/resume checks plus exact target/anchor assertions. Original Home art retained; pixel QA unavailable. Publish public existing Site v134.


## v135 — inline Current Battle settlement and Claim (latest)

User removes/rejects victory/defeat overlays. All overlay code/styles/replay entry removed. Same native1v1 Current Battle card now transitions to settled: clear victory/defeat, settled time, original ships/final tug/prize scene retained, combat/timer stopped, three direct amounts (member-earned GuildXP, GuildGP, personalUSDT share) plus Claim. WinnerXP/GP2x loser; entirepool goes to winning Guild then existing raw-contribution allocation to members. Configurable example base per eligible participant100XP/50GP ->winner200XP/100GP, explicitly marked example rates. Current10% sample gives125USDT from1250 winning Guildpool, loser0USDT. Gold/ice Home palette, no giant result banner, no new art. Responsive2+2 metric/action arrangement on small cards, four-way row on wide card. Native Detail stays, final lesson assumeswin and returns here with Claim framed.

Pure guild-battle-rewards-core reusesWmCore winner/tie/pending/milestone/cent allocation; freezes original full scoring snapshot/rules, validates quote on read; weighted winner evidence preserved. Claim only for eligible current active member, re-reads persisted result/claim, native WebLock when available, one lifecycle-key transaction with rollback. Credits GuildXP event and shared growth.fundGP, separate claimed DEMOUSDT receipt; no wallet/cash/oldcompetitivehistory writes. Reload and duplicate calls never credit twice. Old completed overlay studies migrate to assumed-win/unclaimed settled card without automatic awards. Later claims retain rate snapshot. User's numeric base not prescribed, only2x/WTA fixed.

Sites comparison route /?v=135&battleResults=preview#/battle/results renders same card for win/loss, Claim disabled, no award mutation. Existing ownGuild route is primary. Tests core winner2x/WTA/cent conservation/weighted snapshot/pending/tie/early/corrupt/unknown; UI settledcard/nooverlay, claimfailure rollback, exactXP/GP/personalreceipt, duplicate/reload, legacy migration, loss0pool, readonlypreview, prior setup/layout/check-in/guide regressions. Browser/CUA unavailable: no screenshots/pixel verification. Existing public Site v135. No requested skill introduction expansion.


## v136 — composed Guild Battle detail room (latest)

User removes all three settlement footer paragraphs; ob-settlement-meta markup removed. Settled card retains only native scene, outcome, reward numbers andClaim. New guild-battle-room.js/css recompose native weekly/onboarding Detail with original Home Current Battle media fallback, paired Guild headers and sorted member contribution rosters, You highlight, latest contribution feed, full-width milestone rail, then personal volume/share/estimated-or-settled prize strip and optional compact rules. Native Home navy/ice/champagne, real ships/emblems/energy/tug assets, no replacement generated art. Desktop two Guild columns; phone keeps them side-by-side with separate readable name/amount lines. All4 locales.

Broadcast: optional window.XOXBattleMedia[matchId] config accepts validated YouTubeID or HTTPS native video. Missing/invalid config uses original Current Battle scene. Nativevideo error or manual scene button falls back. Stream layout study is explicitly a nonconnected placeholder, not a fake livefeed. No live backend data is claimed. XOXBattleRoom.setSnapshot accepts matching validated read-only snapshots; totals/member volume/milestones/personal estimate derive together, no score/order/claim writes. Same actor/source model; missing unmatched roster is honestly empty rather than forged.

Sites route /?v=136&battleRoom=preview#/battle/weekly and &broadcast=layout use same renderer. Explicit demo contribution button changes only one in-memory snapshot and latest-activity list; no localStorage/Guild/wallet changes. Actual tutorial/Claim progression preserved: old native hint copied to exact new selector, moved outside native rows; rules open on final teaching step. New full detail overrides weekly route only, other assigned Wm/Arena authorities unchanged.

Passed new room tests: media fallback, paired10-member data/You, coherent3 demo trades/totals/personal/milestones/no ledger writes, invalid snapshot rejection, configured iframe/nativevideo/manual/error fallback, labelled media-layout study,4 locales; native onboarding/Claim/rollback/role/isolation and weekly-match regressions. CSS parse/syntax,latest upstream guidelines reviewed. CUA/browser/local skill paths remain unavailable; no screenshot/pixel verification. Publish existing public Site v136.


## v137 — phone-first one-screen battle board (latest)

User rejects long v136 page and defines phone layout: no main vertical scroll; upper Current Battle Banner+Milestone, lower3parts leftGuild top volume/centerownContribution/rightGuildtopvolume. Latest username +increment sits immediately above valid volume in Banner. New guild-battle-mobile module renders phone independently using EXACT existing spotlight/assets, no giant title, site navbar, long stacked rosters or separate activity card. One continuous lower panel, native ice/champagne, compact money with full-value titles/ARIA. Current+adjacent3milestones visible, deliberate All sheet for complete17tiers. NormalTop3/short-phoneTop2; short phone condenses units/share on same lines without scaling whole page.100dvh and safe areas, nestedmin-height0 grids, overflowhidden main; no claim of pixel fit without browser.

Review /?v=137&battleRoom=preview&mobile=1#/battle/weekly forces390px phone composition on desktop; phone uses new board automatically. Desktop v136 remains unchanged. Review demo button and readonly snapshot API update all panels from same snapshot, ticker includes Guild ID/tint. Realfeed not connected. Existing native guide retained as contextual overlay + precise target, not extra scroll height. Missions/XP/Claim ledgers unchanged. Milestones uses original socket art. Old removed settlement paragraphs stay removed.

Checks: new mobile structure/order/native art/ticker-before-volume/coherent increment/no ledger writes/all17tiers/4locales; existing phone tutorial and desktop room regressions, CSSparse/JSsyntax. CUA/browser unavailable, no screenshot/pixel-fit verification. Publish existing public Site v137.


## v138 — same-side trade lanes and compact Home trading rows (latest)

User rejects center-only latest trade and oversized3-person blue side blocks. Latest valid contribution is now independent per Guild, left above left volume/right above right volume. Explicit Guild/member ownership or unique matching roster name required; unknown/ambiguous events never guessed. Latest timestamp wins with stable tie handling; an opposite-side event remains visible when the other side updates. Decimal amounts preserved, accessiblefullUSDT labels. No fake transaction feed, existingdemo control only.

Both lower side panes now render the entire sorted roster as compact rank/name/volume rows with real native Guild shield headers, thin separators and volume-weight hairlines. No3-person slice, no large per-person tiles; independent roster scrolling for long rosters, wholeviewport remains fixed. Continuous transparent Home starfield/ice/champagne surface replaces opaque blue pane fills; center contribution still primary without a separate filled card. Original upper Home scene/milestones preserved; desktop unchanged.

Tests mobile same-side+retained opposite-side amounts,5 rows each/nativecrests/unknownGuild rejection, coherent snapshot/no ledger writes, prior mobile/guide and room regressions. CSS parsed/JS checked; latest upstream guidelines reviewed. Native browser/CUA unavailable; screenshot/visual alignment not verified. Public existing Site v138.


## v139 — desktop one-screen battle desk and label removal (latest)

User removes the visible valid-volume label and wants desktop without page scrolling. Battle room mobile removes compact-volume-label, preserving side totals/tickers/ARIA; desktop reuses data/native scene but has its own composition: slimXOX commandbar with countdown; large scene/broadcast left and5 adjacent milestone tiers/currentpool/combinedvolume/nextgoal right; lower full-value leader tables flanking own contribution/share/prize/Trade.100dvh, no body scroll; long rosters/tier lists scroll internally. Native Home assets/surfaces/ice/champagne, explicit desktop sizing including1280x720compact case, no enlarged390px phone frame. Mobile layout preserved apart from label removal.

New desktop module after mobile composes shared components with desktop dimensions; media config/manual/error fallback and explicit study remain supported. Data feed andClaim/Guild models untouched. Native guides remap exact targets after moving clock/replacing milestone block. Root mode cleans up on navigation and responsive resize. Preview bootstrap concealment until desktop is composed, load fallback prevents stuck blank state.

Sites /?v=139&battleRoom=preview&lang=zh#/battle/weekly desktop; &mobile=1 forcedphone. Tests updated for new desktop structure, compact milestone list/countdown/full rosters, same-side feed/snapshot updates/media/error/no ledger writes, phone/guide regression;CSSparse/syntax. Browser/CUA unavailable: viewport pixel fit and alignment not browser verified. Publish existing public Site v139.


### v140 battle screenshot correction
Keep native Home scene. Independent trade/totals/tug rows with clipped effects; fixed rank widths; no floating chat over battle data. Distinct steel milestone, recessed leader panels and raised personal surface; compact personal spacing. Explicit target/pool labels and current milestone. One context logo, one battle title/DEMO. Functional room/mobile/tutorial regression passed; no browser visual verification available.


### v141 screenshot lesson
Do not add labels into a fixed-height strip without budgeting every line. v140 clipped pool values and drew its connector through target text. Phone milestone now has deterministic18px target,18px native socket,18px pool rows, a centered connector and no current-tier box. Current uses champagne text/socket only. Reserved trade lane has no colored empty backing. Preserve native battle scene and lower tables. Functional tests do not certify screenshots.


### v142 first-entry cinematic design
Before Founder/Member selector, use right-bottom fleet/station art as independent repaired background, transparent station and transparent flagship layers. Keep original XOXlogo, FIRST-EVER COMMUNITY DRIVEN DEX, TradeTogether withYourGuild,3concise benefits, EnterGuild. No introductory paragraph. Desktop wide depth/left copy; phone station above/flagship middle/copy below. Finite5second arrival, immediately usable enter, reduced motion/hidden-tab handling. Design at arrival.html; all layers+desktop/mobile at arrival-review.html. Not yet a forced firstvisit gate. Existing guide resumes, no local product data writes.


### v143 integrated arrival and native guide
Phone flagship must leave breathing room:86% width, short82%; no return to115% oversized cutout. Arrival is actual root firstGuildentry for unowned newvisitors; clickEnter persists entry then Founder/Member. Preserve existingGuild/unfinishedguide/deeplinks. All normal1v1 Current/Ended rooms use approved scene/milestone/leader-self-leader composition via source adapters, frozen results and same-battle Trade routes. Settled stops shooting/countdown; pending distinct. Keep3Guild scenarios independent until approved design, never hide third team. Tutorial Claim is not the end: nativeFleet configuration/presets/role permissions thenMissions and completion, saved step/reload, actual gold frames, no auto configuration edits. Visual QA remains separate from functional checks.


### v144 user correction — Member guide and desktop milestones
Member ends after battleClaim at5/5 with freeExplore notice. Do NOT force Member through Founder skills/presets/community steps; repair old stuck claimed states without re-awarding. Founder retains8step route. Founder/Member cards navigate directly; no Continue button/radio selection. Temporary rootSite opening always starts movie even previously seen/owned, and arrival itself never autoresumes; existing guide resumes afterEnter. Internal explicit continuation avoids loops, no data resets. Desktop milestones belong centrally BELOW the fullwidth battle scene in a horizontal5node strip, not a right rail. Fixedtext/socket/text rows and labels, no currenttile. Phone unchanged.


### v145 Founder afterClaim
Founder retains6/8configuration,7/8actualpaths/presets,8/8Missions. Focus the new guide afterClaim and onskills-intro reload; otherwise the user can remain at the old claim scroll position and miss the next instruction. Recover pre-extension completedFounder only, preserving rewards and completed extendedguides. Member stays5/5freeExplore.


### v146 Calendar as visible battle-cycle frontend
ExistingGuildBattles/Calendar is the primary loop: settled -> Claim -> report/receipt -> nextappliedsetup. Derive statuses from canonicalresults, actualreceipts, memberviewmetadata and nativeconfiguration. Desktop monthgrid+agenda, mobile2x2steps/compactmonth/belowagenda; Home starfield command scene and steel surfaces, no imagepercell. Demo first/thirdMondays00:00UTC+8 for7days, assignedregistrydates priority, no inventedopponent. NativeSkillTarget binds only afterexplicitcalendarprepare; generic drafts cancarry asdraft, neverautoapply. Preserve locked snapshots/rolechecks. NativeGuildoverview andendedroom link intoCalendar/receipt. Member remains5steps, Founder8. Explicitcyclepreview andsampleloader onlytouchpreviewregistry untiluserClaims; actualGuilddata neverreset.
