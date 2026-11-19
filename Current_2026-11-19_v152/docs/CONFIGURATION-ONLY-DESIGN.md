# v115 configuration-only correction

User explicitly rejects permanent research/battle-setup modes, asks three independent desktop columns, a mobile left direction rail plus selected vertical column, concise nodes with hover-only explanations, and load/edit/save/apply of previous configurations. This overrides v114's dual-mode model and inspector layout.

## Final review structure

One Battle Configuration page. No permanent learning state, GP purchase, research tab, rank-price inspector, product-not-connected labels or long node paragraphs. The public page is still an isolated design review, not a production scoring change. All three complete illustrative family catalogues are present: each1core +5branches +15subgroups +26stocks x3=99 available ranks,47 node cards; total141 cards /297 ranks. Product examples are design content and do not assert live listings.

Desktop >=961px: exactly three independent vertical family sections. Every branch/subgroup/stock is a descendant of its own family panel. No cross-family connector layer. Each family has its own contained spine/branches, native art and restrained active light. Its five allocatable upper branch nodes all precede the lower subgroups/stocks, so prerequisites are configured before scrolling into leaf paths. Lower branch headings are context labels rather than duplicate allocatable nodes. No side inspector taking a fourth column.

Mobile <=960px:60px left navigation with three directions; the chosen family is the full right vertical content. Other family panels are hidden by responsive CSS. Names, effect and rank remain visible; descriptions are only hover/focus or short mobile tap dialog. Desktop click+1, context menu or keyboard minus/backspace refunds; mobile tap opens explicit +/- controls.

## Point rules

Guild Level supplies a shared1–99 point budget across all three directions. Each allocated rank costs1 point, no GP. Core/branch/subgroup each max1; stocks max3. Direct parent required. A subgroup also requires3 points in its family core+branch layer. StockI/II/III also requires5/8/12 points in that family's core+branch+subgroup layers. Leaf ranks cannot unlock themselves; another family's points cannot satisfy prerequisites. Whole catalogue remains exactly297 ranks.

Effects keep the previous illustrative weights:core1%,branch2%,subgroup3%,stock2/5/9% (highest selected rank only), per-product capx1.15. Default Lv35 draft15 points,20 left: tech upper12 plus NVDAIII3. These are review parameters, not live competition rules.

All points are reversible before deadline. If a refund breaks lower prerequisites, the UI lists the dependent nodes and explicitly confirms a cascade refund; no silent removal/downgrade. Empty/over-budget/invalid legacy drafts can be inspected and repaired, but cannot be saved/applied until valid.

## Presets

Top bar: saved configuration dropdown, Load, Save As, Save & Apply. Official direction examples are copied to custom names; existing custom selection can be edited and overwritten after confirmation. Save As does not apply. Save & Apply validates all prerequisites/budget, updates the named preset and an independent applied snapshot atomically with the review storage write; failure restores the previous applied snapshot and presets.

Dedicated key xox-battle-config-presets-v2 stores demo presets and last applied review session. Refresh restores last applied config, not unsaved edits. Deadline freezes last applied snapshot; subsequent draft edits do not alter it. Without an applied snapshot, no points are frozen. All storage remains separate from production data.

Previous xox-skill-art-presets-v1 is read-only migration input. Recognized old node IDs/ranks load into an editable draft; new upper-tier issues are highlighted without auto-filling, dropping or downgrading points. After repair it saves as v2. Original v1 storage remains untouched.

## Self-check

Pure model tests cover three99-rank families, parent/upper-tier gates, no circular/cross-family unlocks, Level shared budget, explicit cascade refunds, legacy editing, applied clone and lock immutability. DOM tests check47 nodes per family/141 total, descendant ownership and connector containment by structure, removal of tabs/inspector, point interactions, named save/update/apply, failed-write rollback, mobile direction switch and tap dialog, four languages and source-storage isolation. CSS contract is three columns desktop, rail+single panel mobile. Browser tools are absent; these are source/DOM/interaction checks, not screenshots or pixel QA. User screenshot identifies v114's defects; it does not verify v115.
