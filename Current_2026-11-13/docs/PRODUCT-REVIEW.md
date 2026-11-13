# Product clarity and presentation pass — 2026-11-10

Goal: raise the prototype through clearer priorities, consistent artwork and simpler first-use flows. This is an implementation review, not a claim that a numerical design score has been independently verified.

| Area | Implemented acceptance criteria |
| --- | --- |
| Brand and art | Preserve approved native-proportion flagship assets, Guild covers and six centered Guild emblems. Add a transparent 3×2 atlas of six distinct personal collectible medals using titanium, bronze and ice-blue materials. |
| Homepage | Trade Together, Guild participation and eligible XOX Points are explained together. Find Guild is primary, points explanation secondary, Universe remains interactive. |
| Universe | Universe contains communities, communities contain Guilds. Flagships represent Guild identity. |
| Explore and joining | Original Guild covers retained; policy-specific next steps and pending review timeline added without invented approval ETA. |
| Creation | Appearance step remains separate; defaults can be accepted without completing optional appearance choices. |
| My Guild | Five primary tabs retained. Progression integrated into banner identity instead of an extra large overview block. First-voyage guidance is disclosed. |
| Weekly | Existing contest, pool and timer retained. A counted-execution highlight occurs only after explicit successful sample validation; pool flash only on a real milestone transition. |
| Arena | Quick Challenge is one page: opponent, whole Guild, valid volume, all markets, 3h, zero stake and explicit consent. Opponent must accept before 60s countdown. Existing permissions, restrictions, schedule conflicts and advanced form retained. Request ticket prevents repeated submission in the same form session. |
| Member recognition | Six personal badges have evidence requirements and historical achievement dates. One can be displayed. They do not change GP, Guild tier or allocation. Official Arena honours remain available separately. |
| Missions | Three initial cards; remaining tasks disclosed without deleting their logic or reward requirements. |
| Points and Airdrop | Personal recorded points and claimable records remain accessible. Reserve/TGE details are advanced. Eligibility awaits official announcement; no token conversion or allocation invented. |
| Flagship Studio | Hull, engine and identity studies are local previews. Building actions disabled. No purchases, volume spending or pair bonuses activated. |
| Responsive layout | Desktop two-column content collapses on mobile, 44px mobile controls, no forced search keyboard, native ship proportions, reduced-motion support. Actual browser screenshots still required. |

## Self-review corrections

- Removed a guessed ship aspect ratio in Studio so ID/flag overlays retain the existing calibrated image coordinates.
- Badge dates derive from qualifying events instead of the time the collection is opened.
- Added Quick Challenge form-session deduplication; accepting a challenge remains a separate opponent action.
- Kept Arena honours accessible after changing the Crew badge entry.
- Preserved all personal receipt filters/claims and explicit advanced deep links when simplifying the rewards landing page.

## Verification limits

Automated DOM/state tests exercise existing PDF-driven flows and new upgrade behavior. JavaScript parsing and stylesheet checks cover the static implementation. Browser-control tooling is unavailable in this session, so desktop/mobile visual alignment, clipping, animation feel and perceived art quality have not been screenshot-verified. No claim of completed visual QA or guaranteed 8/10 rating is made.

This remains a browser-local prototype. Real execution validation, chat delivery, approvals, balances, award issuance and token eligibility require authoritative backend integration. Demo actions do not place orders or transfer funds.

Artwork source: `/workspace/generated_images/exec-8494cfbe-c938-4322-b61d-35909dcf6101.png`; deployed unchanged as `dist/assets/personal-badges.png` (1536×1024 RGBA).

## Demo availability follow-up

On site entry, an expired Weekly sample is archived and replaced with a fresh 24-hour sample. An active countdown is preserved across refreshes, and runtime expiry remains visible until the next entry. This does not settle or pay rewards, mutate production battles, or discard prior execution records. The owner-requested browser-local Guild named exactly `FUCK` (case-insensitive, trimmed) is removed from the active created-Guild slot and matching draft; unrelated Guilds/storage remain unchanged.

## Three-system and monthly season concept

A native responsive preview is now accessible through My Guild → Rank · Level · Season (`progression?view=ecosystem`). It replaces dependence on chat image visibility. It distinguishes competitive rank, permanent Guild Level with Fee Reduction/Trading Perk slots, and the resettable seasonal reward track. Numeric level/XP and slot milestones are explicitly examples; no new balances or claims are enabled.

Latest user direction supersedes the Week-12-only promotion concept: one season is three months; each month has battles in weeks 1 and 3, possible promotion/retention in week 4 based on those two battles, repeated all three months. Calendar uses date-free placeholders until an official calendar anchor and the treatment of calendar months versus four-week blocks are defined. Arena must not overlap Guild Battles or assigned promotion battles. Daily Battle removed from the displayed calendar.

The seasonal leaderboard and seasonal prize pool are distinct from monthly tier reviews and individual battle pools. Prize amounts, scoring aggregation and allocation remain unconfigured, explicitly awaiting confirmation. The existing settlement/rank simulation engine has not been migrated to the new monthly rules by this design-only view; it remains a separate legacy demo. Backend rule migration requires confirmed thresholds, tie/no-opponent handling, season dates and payout configuration.

## Guild XP, seasonal supply chests and GP skills

Implemented an interactive browser-local concept through My Guild → Season rewards and Fleet Development. Guild XP derives from validated daily/weekly tasks and included Guild Battle trading volume; it raises permanent Guild Level. Seasonal chest tiers require both the viewer's contribution and aggregate Guild contribution. Chests issue one saved random demo reward: GP or a personal credit voucher. No paid opening or redemption is enabled.

Six new transparent assets are used as native square atlas cells: closed/open supply chest, GP token, credit voucher, Guild XP core and skill cartridge. Original artwork is retained at `/workspace/generated_images/exec-0d4f9280-54ca-4274-aae5-3104b5ec566c.png`.

Personal chest GP can be explicitly donated to a shared development fund, after confirmation. Managers can research three skill branches using shared GP with level gates, costs, stale-state checks and an audit log. XP is not spent. Perk percentages, stacking, durations and live-order application remain unconfigured. Vouchers are non-redeemable prototype inventory; their production meaning still needs definition.

The new demo ledger is intentionally separate from legacy GP/Reserve/TGE records, which remain available in a collapsed historical section. It does not invent a conversion or silently migrate existing balances. Production migration requires an authoritative resource definition and server ledger.

Example configuration: 20 XP per validated daily mission, 80 XP per validated weekly mission, 1 XP per 1,000 included battle volume capped at 1,000 per member/battle; 500 XP per level. Six chest tiers require personal 40×tier and Guild 200×tier contribution. Sample loot: 25 GP 50%, 50 GP 30%, 100 GP 10%, one voucher 10%. All are visibly labelled examples, not approved economics. Stored outcomes cannot be rerolled by refreshing. Client randomness is for concept testing only.

## Seasonal Pass revision — Lv.1–99

The Season Rewards page now removes the permanent Guild Level/XP panel. It presents a 99-level reward route with personal trading volume on the left, collective volume on the right, and the chest path in the middle. Both volume targets must be met. Permanent XP and task progress do not unlock this Pass. Mobile places the two volume summaries above the internally scrollable route. Chapter shortcuts and next-chest navigation avoid rendering 99 full-page blocks.

Every fifth level is special, cycling through GP bonus (Lv.5,25,45,65,85), guaranteed voucher (10,30,50,70,90), two random rolls (15,35,55,75,95), and Epic-minimum supply plus GP (20,40,60,80). Lv.99 has a distinct finale vault. The page includes the full milestone schedule. These are example rewards and configurable targets, not approved economics.

Six new transparent chest props: Common, Rare, Epic, Legendary, milestone and finale. Source retained at `/workspace/generated_images/exec-c871becb-e346-4b41-afab-66bac2a743e5.png`; deployed unchanged as `assets/season-pass-chests.png`.

Opening rolls rarity once (example 70% maintain, 20% +1, 8% +2, 2% +3), capped at Legendary. Special caches start Rare; Epic and finale caches start Epic. Random GP rewards scale by rarity 1–4; vouchers and guaranteed milestone bonuses do not scale. Outcomes and inventory are persisted atomically BEFORE the short reveal animation, so closing/refreshing cannot reroll. Reduced motion bypasses the animation.

Trading-volume source uses included demo execution receipts (Guild Battle/Arena) and complete full-window Guild Battle snapshots inside the season, avoiding snapshot/receipt double counting. Arbitrary task XP, pending/excluded and pre-season executions do not count. The adapter is not a full DEX volume feed. Explicit Pass-only demo volume buttons do not change Guild XP, actual scores or legacy GP.

Old six-chest contribution awards remain historical data; new Pass claims use a separate `pass:` namespace. Existing personal GP/voucher inventory, donations and skill research remain available. Server authority, economic budgets, real season dates and full DEX volume integration are still required before production.

## Corrected independent routes and cinematic opening

The prior combined-gate interpretation was incorrect. The Pass now has TWO independent 99-level routes on one continuous surface: personal volume unlocks the personal route; collective volume unlocks the Guild route. There is no personal-volume condition on the Guild route. Active members claim their Guild-route entitlement individually. Personal trades naturally also contribute to collective volume, but neither route checks the other route's threshold.

The redesign removes detached volume sidecards and uses mirrored reward lanes around a central level spine, distinct ice-blue/champagne accents, independent header progress, consistent compact reward rows and every-five-level milestone treatments. Mobile preserves both routes side by side with 44px opening controls. New claims include season/member/lane/level. Existing combined-route claims are recognized as personal-route claims without repaying inventory; Guild-route claims are separate. Prior inventory and development resources remain unchanged.

New opening art: eight prop frames from closed through illuminated latch, mechanical release, opening lid and fully open supply. Source retained at `/workspace/generated_images/exec-22853a22-d3e8-4a40-8ead-0c4b9c5040d7.png`; native 1774×887 RGBA, 4×2 square-cell atlas. The cinematic uses frame crossfades, charging/recoil, orbital light, sequential rarity upgrades and staggered reward reveal. No-rarity-upgrade openings do not show a false upgrade. Outcome/inventory is saved before animation, skip never rerolls, modal closing cancels callbacks, and reduced motion shows the final saved result immediately. Native square prop proportions are retained even on narrow screens.

Functional state-machine, migration, entitlement and financial isolation checks passed. Actual browser/pixel and animation-feel QA remains unavailable because browser-control tooling is not exposed in this environment; no numerical visual-quality score is claimed.

## Shared visual system — 2026-11-11

Implemented the brief in `VISUAL-DIRECTION.md` across Home/Explore, My Guild, Guild Battle and Seasonal Pass. Shared design tokens define midnight navy surfaces, titanium borders, ice-blue controls, restrained champagne rewards, type hierarchy, control sizes and responsive spacing. Preserved approved images and calibrated flagship/emblem geometry; no asset regeneration or economic rule changes.

Concrete structural corrections include navigation-only header scoping, route-accurate selected global navigation, pre-mount hero page marking, aligned emblem/name grid columns and an accessible compact Create action. Headers, prizes, tabs, Missions, disclosures and Pass routes use one visual grammar. Home's hero, contest and content now share a content edge. Mobile controls keep 44px target sizes; existing Missions drawer and native image ratios remain.

All linked stylesheet parsing, component-header isolation, navigation/route semantics and ledger-isolation checks pass. Existing functional regressions are also run. The managed environment advertises a remote desktop capability, but no desktop NodeREPL/browser control tool or `cua_repl.js` is available; Sites instructions forbid improvising a browser path in that condition. Accordingly no screenshot, real-pixel alignment, device or animation-feel validation is claimed. No automatic 8/10 or 9/10 rating is asserted.

## Overview, admission and state polish

Implemented `JOURNEY-POLISH-PROMPT.md`. Overview now moves existing nodes into the notice → current battle → personal impact → reward-actions hierarchy. Additional growth/copy/summary panels are available through a closed native disclosure. The permanent right Missions rail/drawer and five primary tabs remain. Reward actions distinguish ready Pass chests, existing reward receipts and ready mission claims; nothing is claimed automatically.

Ranking names/emblems and non-control row areas open public profiles. Existing admission Guild IDs reuse original covers, emblems, policy, requirements and consent handlers. Ranking-only records expose available public metrics and explicitly unpublished admission information; no fake join policy or cover is assigned. Ranking pagination/filter rendering still goes through the same link adapter.

Joining includes concise progress navigation, policy-specific next steps, compact pending/decision states and an actionable welcome. The shared Bunny roster handoff selects the approved member by UID, including subsequent bare My Guild navigation. Other admitted Guilds retain their own member-home identity. User-created Guilds and explicit Demo preview are never silently replaced by this handoff.

A shared orbital state component covers no/next battle, empty history, zero/missing application records and unavailable public profiles. Settlement uses provisional-score guidance. Locked/claimed Pass controls have specific accessible state explanations. Original task, trading, capacity, consent, membership, tier, GP, voucher and claim rules are preserved.

Validation: the original regression suites plus a new journey suite cover hierarchy, identity isolation, published/unpublished public profiles, original covers, submission/pending/approval, correct member persona, next/no battle, empty history, resource isolation and four languages. No browser-control tool is currently exposed; actual pixel/device/animation-feel QA remains unperformed.

## L community and Universe conflict view

Added the approved L world as a native transparent square map asset, replacing one reserved world: 20 total worlds, 2 revealed communities, 18 undiscovered. The XOX hub stays substantially larger. L search supports English/Korean, planet labels follow hover/focus/membership behaviour, and selecting L opens its own dock with three clearly labelled sample Guilds (L Alpha, L Seoul, L Orbit), native-proportion neutral flagships, Korean flags and separate ID plates. Bunny's original dock/roster remains separate.

The featured current demo opponent is L Alpha instead of the old Polar fixture. Current Battle, My Guild and Universe war-room figures share the canonical Weekly adapter; no random scoring animation or second set of balances is introduced. Historical reports and Arena records are retained. New L public profiles reuse the approved L concept as their configured cover, and L appears in rankings/filtering. Zero completed wars display an undefined win rate as a dash, avoiding NaN.

The expanded Universe includes a right war room with the one currently available canonical Guild Battle: teams, valid volume in USDT, proportional score, unlocked pool, state and countdown. It explicitly says other wars require a public data source. Decorative conflict routes, two sortie lanes and localized pulses link L/Bunny without declaring entire communities at war; each world badge represents a Guild battle. War visuals can be hidden; existing pause/offscreen/reduced-motion behaviour is respected. No trade events, rewards, GP or ranks are generated by the visuals.

On mobile the war room collapses to a compact bottom entry and expands on request. The hero war entry avoids existing zoom/expand/world-counter controls. Entering/exiting either community preserves Universe camera restoration. L selection supports arrows, keyboard and swiping. Actual browser/pixel QA is still unavailable; automated flow, state, ledger, stylesheet and asset checks are used without claiming a numerical visual score.

Original approved art: `/workspace/generated_images/exec-e7100ba8-e399-461d-b875-d46ff7a0e11e.png`. Transparent map asset generated from that reference: `/workspace/generated_images/exec-f1b88aa3-a443-4e7a-b87a-040dd34af9c8.png`; native 1254×1254 RGBA. Both originals are retained.

## Universe combat intensity and compact featured-match card

Replaced continuous transport-like conflict lanes with two combat motherships, six staggered textured plasma salvos, three collision sites and shield-hit pulses. Uses the existing transparent combat-energy and 16-frame clash art rather than persistent programmatic line beams. Combat converges above the hub; depth layering keeps the hub/planets readable. Paused/offscreen/hidden/reduced-motion behaviour is retained, and the effects stop when the canonical Battle is no longer live. Effects do not generate trading events or scores.

The war room now embeds the SAME `spotlight()` renderer used by the featured match, with contextual compact geometry: two native-proportion emblems/ships, central unlocked pool, energy capsule, volume tug and a single battle-details action. The former stacked team data table and long paragraphs are removed from the default view. Source notes are in a native disclosure; the rail floats at content height rather than filling the entire right column. Mobile keeps the collapsible war-room entry.

Shared-renderer adaptation strips duplicate IDs/heading references and binds the mini score, clock, prize and tug ratio to the same canonical data. It does not duplicate financial calculations or claim real live API coverage. Tests cover card structure, ID uniqueness, FX composition, pause/settlement behaviour, ledger isolation, Universe/L/Bunny navigation, shared visual styles and the execution bridge. Browser pixel/animation-feel validation remains unavailable.

## Universe known-community framing and phone pass
The previous camera centered the Bunny side (x1040), clipping the L community at the left of the world. Initial hero and expanded-map framing now derives bounds from both revealed communities and the hub; unknown worlds remain discoverable by panning. Explicit L / hub / Bunny / overview shortcuts magnify a target without entering its dock. Planet clicks still enter the community.
Phone search is collapsed by default, the battle sheet hides competing controls while open, controls respect bottom safe areas, and short-screen L dock spacing is compacted. Planet artwork retains its native aspect ratio.
Validated known-planet bounds at 390x540, 360x430, 680x240 and 1060x760, zoom/reset, search expansion, sheet close on focus and dock restoration with tests/universe-framing.cjs. Existing L integration suite passes. Browser/device visual QA unavailable in this managed session.

## Phone Universe simplification
Removed the phone planet navigation strip, Battle Watch panel and hero war shortcut from the visible layout. The expanded star map now uses the full area below its header, retaining direct planet entry and combat artwork. Desktop retains its compact featured-battle card without the redundant Battle Watch heading. Planet labels use 11px screen-sized text, 10px on phones, with smaller padding and quieter surfaces. No reward or battle state changes. Existing L-world integration and camera bounds checks pass; no browser visual QA available.

## Unified trader profile prototype
New #/trader/l page: short community cover, avatar and three selectable earned-demo honour slots, hover/focus/tap detail popovers with date and condition. No Recent Honours feed or Analyst marketing card. Two profile tabs, four compact season summary metrics. Desktop content split 68/32 between performance/history and Guild identity/canonical featured battle; phone single-column with horizontally scrollable closed-position table and full-size Guild blocks after trading. Existing member quick profiles retain role controls and gain a public trader-page link. Global profile demo entry added to site tools.
Browser-local showcase editor supports 0–3 medals, history/PnL visibility and private visitor preview. These are explicitly local demo controls, not server authorization or actual platform identities. Demo trade rows/returns are labelled; live-looking battle values share the existing canonical demo source. No cross-community copy entry. Four-language content. Tested profile routing, badge detail toggles, editor save, visibility rendering, tabs and all four locales. Browser/device visual QA unavailable.

## Trader profile art-led reconstruction
Dedicated new panoramic cover (no baked-in text), transparent native-proportion titanium L portrait and three gold/silver/copper honour assets replace the editorial cover crop, CSS letter portrait and unrelated inherited medal sprites. Four-cell sheet uses 400% auto background scaling with centered square viewports, retaining original artwork aspect ratio.
Desktop now uses one 68/32 two-row parent grid: performance/Guild identity align in row 1, history/current battle align in row 2. Former independent flex stacks no longer determine column boundaries. Lower CTA anchors to the shared second-row bottom. Showcase editor uses the same new medal art. Profile actions grouped into one defined toolbar; metrics use consistent aligned insets. Tablet/phone switch to ordered single-column display with compact avatar/medals, native ratio visuals and table header/cell matching. Trader interaction, four-language and visual-system regression checks pass; transparent asset channel checked. No browser pixel QA available; no claim of visual approval.

## Mobile-first homepage and battle broadcast
Home: exact Trade Together with Your Guild slogan, one membership-aware primary action, compact interactive universe, no Points/Explore Universe action, no journey steps, pause controls or world counter, compact featured-battle link and no home ranking panel. Discovery becomes integrated-cover horizontal Guild rows; eligibility-aware sorting uses the existing authoritative admission checks including windowed 7/30-day settings, account level, margin, vacancy and policy. Demo identity/data are labelled; real user/account API is not connected. Filters are collapsed. Covers remain each Guild's existing cover.
New dedicated broadcast background inspected before integration. Weekly battle detail retains milestones and existing tabs, replacing the large spotlight with an upper broadcast area and bottom-corner team scores, central unlocked pool/countdown and volume-share line. Canonical demonstration state refreshes every second without generating orders or changing ledgers. No live stream is invented: absent a host-provided HTTPS XOX_BROADCAST_URL, an explicitly disconnected battle view uses existing native-ratio carriers. Video is playsInline with controls and an error state when configured. Small hero framing receives less vertical padding to avoid shrinking planets after the banner reduction.
Tests/mobile-first-home.cjs validates removals, discovery/eligibility, source-consistent volume/pool, absent fake livestream, milestones, ledger isolation and four languages. Browser pixel QA unavailable. Deployment was interrupted by environment outage; files recovered before resuming deployment.

## Homepage discovery composition
Featured strip reuses the inspected broadcast-stage artwork with blue/champagne edge accents. A custom vector orbital divider separates live event and discovery. Explore Guilds is now one titanium-blue surface with a shared header, profile context, three integrated-cover recommendation rows and an Explore all link. Homepage ignores retained explorer filters; full #/explore route has the complete list and working search, rank/policy/vacancy filters and ordering.
Eligibility text replaces success copy in-place: shortfalls are soft red with actual missing volume/margin or required/current VIP and count of additional unmet checks; full/invitation/closed recruitment is amber. Recommendations use the existing windowed qualification rules. Home shows exactly three available rows rather than an unbounded list. No forced viewport squeeze for small screens or large text. Existing cover identities/native emblem ratios retained. No newly generated assets needed: established broadcast artwork and Guild covers are reused for coherence. Tests include three-row cap, full explorer search, red-shortfall state, preserved battle data and all four languages. Browser pixel QA unavailable.

## Desktop/mobile homepage separation
Corrected the mobile-density pass applying to every screen. New desktop-home module owns a desktop composition at >=961px: 430–480px panoramic Universe with generous hub/planet framing, left-aligned introduction and one primary action, a full canonical featured-battle spotlight, and three integrated-cover Guild identity posters in a row. Phone keeps its compact Universe, thin event announcement and three horizontal recommendation rows. Ranking, Points explanation and world counters remain removed. Existing background/ship/cover art reused; no external media generation.
Breakpoint transitions explicitly mount/remove the desktop battle and descriptive copy while preserving the existing mobile DOM and canonical scores. Normal render, explorer and battle broadcast routes remain separate; no duplicate weekly title IDs. Added tests/desktop-home.cjs covering both breakpoint directions, identities/prize, finance-state isolation and four languages. Mobile-first test now explicitly executes at 390px instead of silently using jsdom's desktop default. Desktop, mobile-first and visual-system checks pass. Managed browser controls unavailable; no pixel QA claim.
