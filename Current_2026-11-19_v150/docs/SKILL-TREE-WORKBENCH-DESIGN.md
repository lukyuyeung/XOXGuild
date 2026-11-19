> 已由使用者最新要求取代：只有出戰配置；取消永久研發／GP購買。最新三欄、手機左列及上層點數前置請看 docs/CONFIGURATION-ONLY-DESIGN.md。下文保留作前版紀錄。

# v114 skill-tree art workbench

User approves left-tree copy and requests Home-level art plus unlearned/learned/selected/current-rank, Guild Level allocation, GP and upgrade cost states. Deliver isolated interactive design review on Sites, not production scoring/economy changes.

## Art and composition

Reuse Home starmap-depth, native research-market-modules atlas, native Guild Level plates, Manrope/Inter, midnight #07121d / navy #102131 / titanium #526779 / ivory #e4edf3 / ice #b1d4e3 / champagne #d7c297. Signature is one coherent research circuit; ordinary data and controls are quiet. Avoid another cockpit frame around each paragraph. Desktop tree + sticky inspector; mobile selected branch + tap detail sheet. Single page offers focused branch and entire left tree,47 cards /99 ranks; do not shrink desktop into a phone. Other two families are labelled future design, not fake completed trees. Key effects stay on node; scope/prereqs/costs use hover/focus or phone details.

## Separate resources

Guild Level uses existing XP formula (500XP per level), capped at99 for this proposed workbench; GP does not buy Guild Level. Each Guild Level grants one active allocation capacity, up to99. GP pays for permanent research and skill ranks; selecting/loading battle setup costs no GP. TotalXP17,240 => Lv35 with240/500,260 to Lv36. Sample available GP1,250; NVDA II->III costs225 =>1,025. Learning III does not auto-activate it or rewrite presets. Research costs proposed using first existing catalogue tiers: core25, branch50, subbranch60, stock I75 /II125 /III225. Gates1/2/3, stock4/15/35 are proposal parameters. Full learned NVDAIII path lifetime GP560; configured path uses6 points; NVDAII uses5. Both NVDAIII+AMDIII would use9 shared-parent points, but AMD is planned and unavailable in this review's actionable catalogue.

## Design-only controls

Scenarios: unlearned Lv1/250GP; learned Lv35/1,250GP; configured Lv35/NVDAIII/1,025GP; insufficient GP100 vs225 (short125); level14 needing15 forII; allocation pressure with30 explicitly reserved other-route demo points,5/35 within tech, III would exceed by1; locked; member read-only. Every value is labelled sample. No real app imports or money/score writes.

Permanent research requires learned parent, level, sufficient GP, supported product branch, manager and fresh confirmation revision. Only current NVDA path is actionable; all other25 planned stocks and exclusively planned branches remain browseable with no charge. Per-rank GP costs aren't automatically deducted on selection. Confirm dialog shows before/after GP and unchanged battle allocation.

Configuration includes learned ancestors once and selected leaf rank cost. Can chooseII even ifIII learned. Removing a parent explicitly confirms descendant removal; removing a leaf keeps its parent choices. A separate inspector identifies 'viewing' vs 'learned' vs 'active rank'.

Preset saves selected IDs/ranks + rule version to a dedicated design-review namespace only. Load previews missing learning, product support, gates and budget; no silent downgrade, no automatic GP research. Apply is separate; research does not change saved rank. Storage failure leaves existing saved presets intact.

Submission stores a copy; deadline auto-locks last submitted setup, including its reserved other-route points. No submission means no skill bonus, explicitly shown. Later draft edits require resubmission to affect this match. Locked snapshot cannot be changed by later GP upgrades, selection or preset load. A fresh-next-battle demo keeps research/presets but opens a new selection window.

## Verification

Pure model math/gates/config/shared parents/preset/clock tests, DOM interaction/focus/confirm/namespace/escaping checks. Browser tools unavailable: do not claim screenshot/pixel verification or improvise browser paths. Generated desktop art board is labelled art concept; authoritative demo values are HTML. New art and states must be available via Sites before handoff.

## Completed validation
`tests/skill-tree-design-core.cjs` validates exact XP/GP/capacity math, level99 cap, research without auto-allocation, prerequisites, rank lowering, namespace-independent pure operations, submission copies and frozen snapshots. `tests/skill-tree-design-ui.cjs` validates confirm/cancel, exact1250->1025/5->6 behavior, presets and quota failure rollback of saved presets,47 nodes, planned/level/GP/budget/member/lock cases, mobile focus restoration, tooltip Escape,9 states x4 locales and no production-storage writes. Native browser pixel checks are unavailable; generated art is a labelled concept rather than a captured prototype screenshot. Demo GP/XP/research reset on review scenario/reload; saved demo presets persist. The page cannot transact real resources.
