## v152 — Sunday–Saturday preview and native Battle detail composition (latest)

User explicitly requests Sunday–Saturday periods and rejects legend/footer/monthly-cycle repetition. Only calendar-design preview updated: first/third Sundays locally calculated, seven-day battles and second-week configuration all occupy one entire calendar row. November2026 shows1–7 battle,8–14 skills,15–21 battle. Display end as Saturday23:59 (exclusive internal end Sunday00:00), hourCycle h23 for consistent00:00. Native BattleCycle/scheduler/presets/real assignments unchanged.

Right rail widened380px (320px at narrower desktops, stack below900px). Detail is one CurrentBattle-inspired scene with original native background, proportional calibrated Guild emblems/names, champagne date focal point, opposing carriers and energy capsule. Quiet inset schedule start/end columns, lock time and one CTA; no invented volume/prize/claims for assigned fixture. Pending has own ship/empty opponent slot; skill phase uses champagne. Container inline-size340px compacts scene and identity based on actual card width; base layout remains usable without query support. Removed legend/footer-rule/month-cycle markup and obsolete styles instead of hiding them. Source uses Home fonts/art/navy material, no new assets/generation.

Four-language preview regression covers full-row1/8 span7 bars, no continuation tails, assigned/pending/config/empty states, native art presence, no crossed-out sections,00:00/23:59 dates, month/year and focus/URL navigation, CSS parse and no local/session writes. Native Calendar regression passes. Browser/CUA unavailable: no screenshot/native pixel-fit certification. Prototype remains at calendar-design.html?lang=zh&scenario=scheduled (v152 assets).

## v151 — continuous-range Calendar design preview (latest)

User rejects caption-at-start/dots approach; requests iOS-style spanning color bars, assigned-match example and second-week skill configuration. New standalone hosted calendar-design.html?lang=zh&scenario=scheduled is an interactive design preview, not a replacement for native Calendar/scheduler. Existing production routes/ledgers/rules remain unchanged. Preview top switches pending/assigned, month navigation, Today, date/range selection and4languages use URL only, no local/session writes. Direct native Calendar comparison link and existing Battle/Fleet preview links provided.

Sunday-first month uses actual contiguous7-day BattleCycle Monday-start windows. Each weekly segment shares the same eventID; flat/double continuation edges connect across rows, captions remain on every visible segment including short tails. No dots. Native Month+Details concept referenced from Apple official search excerpt; original page fetch429, no claimed pixel clone. Navy/ice pending window, solid light-ice assigned with opponent text, champagne second-week configuration. Week2 starts after week1 battle and ends at week3 start; preview details explicitly show target battle and lock timestamp. This is a sample phase, not a new write restriction on native skill configuration. Assigned example Bunny Warriors HK vs Nova Fleet uses original frame/motif sprites and two original carrier images. No invented prize/volume/result/confirmed real assignment. DefaultNovember2026 for stable review; all displayed datesUTC+8.

Desktop broad month/320px details; phone7day grid/full-width detail beneath. Rem typography, minimum44px-height controls, wrapping month heading, parent minmax0 sizing; ordinary native buttons/links with aria-pressed/labels/controls and persistent live selection status, no unimplemented ARIA grid or intercepted arrows. Same Home starmap and fonts; no new generated artwork. Test:calendar-design covers7day segment totals/cross-row continuation, assigned/pending/empty/config phases, month/year navigation, language/URL/focus, CSS parse andzero storage writes. Existing native Calendar regression passes. Browser/CUA unavailable: no real screenshot or viewport geometry certification.

## v150 — consistent native dialogs and quieter Calendar (latest)

Common modal now has localized visible Close text/44px minimum/autofocus and accessible name from its existing heading (localized fallback for heading-free content). Shared xoxOpenDialog uses native showModal and native Esc/focus containment. One session per opening survives content replacement. Native focus return remains primary; only a disconnected/replaced trigger gets a matching new trigger fallback. Same-route changed scroll position is restored on close; navigation and open nested dialogs are not overridden. Personal rewards retain their existing dedicated fixed-page/scroll/focus restoration; the common close hook explicitly leaves it alone. No global manual focus trap/extra Esc handler or new body locks.

Source CSS rather than another override stylesheet: shared navy/titanium/radius/control/backdrop tokens in style.css; late visual-system/responsive-review modal overrides updated to the same values/safe-area max-height. Personal reward toolbar, milestone sticky header and Guild Rewards sticky toolbar use the same button treatment. Guild Rewards Close moves into its toolbar with a single explicit title; duplicate inner title hidden. Phone Guild Rewards bounded and rounded like personal rewards; long Guild sheet content still scrolls. Cinematic reward presentation and other specialized dialogs remain authored. No new art, animation, roles/accounting/Claim changes. Existing personal reward no-page-movement body lock retained per explicit user instruction despite new guide's generic root-lock preference; not generalized elsewhere.

Calendar window/assigned captions appear at event start or visible-month boundary instead of every day; all event dots, full per-day accessible descriptions, selected-day agenda and schedule dates remain. No event/resource changes.

New test:dialogs covers native dialog names/visible localized Close, replaced trigger recovery, same-route scroll/navigation exception, milestone resize recovery, four-language personal/Guild reward dialogs and Calendar accessible compact captions. Existing rewards/Mission sheets, mobile battle, Calendar/Claim, tutorial/state, entry integration, admission, skill navigation and startup regressions pass. Season reward assertions pass; teardown delayed100ms like other fixtures to let queued JSDOM load events finish. Legacy guild-craft test expects6 retired ra-market-card elements; same0==6 failure reproduced on pre-change HEAD, not altered. JS syntax/CSS parse/diff checks pass. Browser/CUA unavailable: real keyboard trap/Esc, 200%text/short-screen geometry and pixel quality are not browser-certified.

## v149 — responsive arrival image delivery (latest)

Arrival keeps the same original layers, ship/station placement, animation timings, brand and Founder/Member destination. Three full-size WebP equivalents at quality95 plus responsive flagship192/640/960/1536 and station480/800/1254 variants. Background stays full1671wide because cover cropping on tall phones needs the source resolution. Original PNGs remain as picture fallbacks. Source sizes follow existing actual layer CSS widths; tiny escorts reuse192variant. New picture wrapper receives the original flagship z-index1, so glow/trail stacking remains. World picture fills original background box. Background intrinsic width corrected1672 -> actual1671, height941 unchanged.

Full-resolution main layer files:5570636 ->1053412bytes (81.1%smaller). This is file-size comparison, not measured network transfer, load time/LCP or browser-selected candidate totals; escort thumbnail adds10722bytes if fetched. Full-size ship/station WebP alpha verified identical to PNG. Original vs converted ship/station asset comparison inspected on navy; this is asset QA, not real page screenshots. Two high-priority image elements (background/flagship); station/escorts default priority, no above-fold lazy loading. WebP-typed preload matches background source so unsupported browsers skip it and use PNG. No CSS/JS animation changes or new JS loaders.

Responsive srcset widths/dimensions/fallbacks, priority count and alpha checks pass. Welcome, native entry/battle integration, setup/resume and startup regressions checked. Browser/CUA unavailable: responsive candidate selection, pixel composition and cold-load speed still need real browser QA. Modern Web Guidance optimize-image-priority/performance consulted. No new product feature/state/accounting changes.

## v148 — consolidate initial rendering (latest)

All69 module-level initial render requests now use xoxInitialRender. startup.js opens a registration phase; startup-ready.js invokes the final registered renderer once. DOMContentLoaded is an idempotent fallback if ready script is missing. Real user events continue using render normally. Isolated legacy module fixtures without startup.js still render immediately. Ordered external scripts now use defer; no async reordering, dependencies/framework/bundler changes, routing/accounting/permissions changes or new UI/artwork.

Instrumented full-module JSDOM: Home69 ->1 main DOM replacements, normal weekly Battle69 ->2 (existing legacy-detail -> native-room adapter remains); preview room1. This measures DOM writes, not real paint count, elapsed time, LCP/INP or verified absence of visual flash. Startup test covers4locales/Home/Explore/weekly/Calendar, idempotent finish, DOMContentLoaded fallback and later phone navigation, with no duplicate-ready resource changes. Current Home compact battle, room/mobile, tutorial/state/resume, integration, Calendar, admission, skill navigation, Profile and rewards regressions pass. Browser/CUA unavailable. Existing old test:home broadcast assertion remains stale as documented in147; not altered here.

Modern Web Guidance performance: keep dependent scripts in order with defer. Startup batching preserves completed module registration before first display. Images/CSS payload splitting is still future work; this update does not claim fewer asset downloads.

## v147 — readable type and public Home presentation (latest)

Home now omits global Demo tool/prototype tag, legacy full-demo journey, featured battle Demo chips and personal reward Demo badge/sample-progress button. Header/footer and shared cards remain contextual: non-Home tools and explicit sample actions inside reward dialogs remain available; transaction/reward explanations retain their true local-only behavior. Public Home footer is XOX GUILDS. No accounting, onboarding, role permissions or asset transfers changed.

Typography adjusted in existing Home/mobile/desktop/reward/Calendar/Battle/surface source rules, not another override sheet. 8–11px explicit font-size declarations in those files now have a .75rem floor, existing 12–16px values use rem. Calendar shorthand small labels use .75rem. Compact Home strip uses min-height rather than a fixed height. Original artwork, main type hierarchy and main layout preserved.

Modern Web Guidance typography applied: relative text sizes and content-led minimum height. Four-language public Home DOM checks at390/1440 retain battle, Guild rows and reward navigation without Demo/prototype copy. Current Home compact battle, Calendar and mobile room regressions pass. Reward-popup assertion updated for removed Demo badge. Legacy test:home still expects retired mf-broadcast DOM; same failure reproduced on pre-change HEAD. Browser/CUA unavailable: no pixel/real-device or 200%zoom visual certification. No refactor of initialization or image assets this turn.

## v146 — native Calendar and tracked battle cycle (latest)

User approves completing endedbattle -> Claim -> records -> configure next cycle, explicitly using Calendar as formal visible frontend. Existing Guild Battles > Calendar is now month/date-selectable with HK dates, selected-day agenda, assigned/Arena/result/lock markers, four tracked steps, canonical result history, exact receipt modal, native rewards-ledger links and native Fleet configuration links. Home-style starfield command scene, thin progress strip, bounded monthgrid/steel agenda; desktop two columns, phone stacked/2x2steps. Overview has a next-cycle entry; battle room has Calendar or earned receipt entry without extra header controls. No new imagery or altered 1v1/1v1v1 art.

Calendar rule from existingMon-Sun first/third weeks materializes as first/thirdMondays00:00UTC+8 for7days, labeledDEMO. Next window respects latest native result timing. Explicit prepare stores Guild-scoped plan, binds nativegdTarget deadline; actual registry assignments take priority and matching live assignment preserves actualtargetID. Onlyleader/deputy prepares/applies. No auto-apply, no GP cost; generic unassigned drafts preserved as draft onexplicitprepare. Saved presets/appliedpoints/lockstate are read fromnativegdRead, not fabricated completion flags. Calendar lock-boundaries refresh; storage events refresh relevant projections. ICSdownload uses stableGuild/windowUID and UTC timestamps/escaped/folded text.

General settledregistryClaim reuses GuildBattleRewards canonicalfrozenresult and preserves the first claimed result’s XP/GP rules for later members, active ownGuild member check, cents allocation/winner2x/losszero, atomiconeGuildsave, uniqueXPevent/receipt/claimrecord, rollbackandduplicateguards. NativeonboardingClaim remains its originalauthority/guide. Calendarreads do not award anything. Recordviews are per-member metadata, receipt andreport both count as viewed. Ledgerweeklyfilter includescycle/onboarding receipts; row+modal clearly separate personalUSDT fromGuildXP/GP. Native receiptdrill-down returns originalbattle andnextCalendar.

New /?v=146&battleCycle=preview&lang=zh#/my-guild/battles?preview=1&view=calendar is an explicit preview-scope entry, bypasses unfinished privateguide without modifying it. Emptypreview has explicitLoadCycleSample button that builds onefrozen1v1demoresult inpreviewregistry only; no reward credited untilClaim, no reset/reseed. NativeactualGuilds use their own records. NormalMember5/Founder8guides unchanged; preview modes skipold-guide recovery.

New tests/guild-battle-cycle.cjs (npmrun test:battle-cycle) checks HKcadence/yearrollover/invaliddates/ICS, fullUIgrid/keyboard4locales/read-onlyrender, explicitseed/noaward, frozenClaimrollback/idempotence/winner+loser/memberrights, ledger/receipt/reporttrace, nativepresetSaveApply, realdeadline/frozenhistory/assignedIDhandoff, Memberreadonly, actor-specificviews and reloadpersistence. Existingrooms/mobile/onboarding/state/integration/matchscenarios pass. JSsyntax/CSSparse/diffchecks. Nativebrowser/CUA unavailable: pixel fit/realdevice notverified. PublicexistingSite v146.

## v145 — Founder Claim handoff and legacy continuation (latest)

User asks where Founder teaching goes afterClaim. Founder6/8configuration intro,7/8skill path/presets,8/8returnMissions remain. Claim handler now focuses the newly rendered instruction, so it is brought into view from old claim scroll position. Skills-intro also focuses on render/reload; repeated startup renders otherwise removed the first focused heading.

Recover claimed legacyFounder marked done before the extended guide, or stuck onclaim, into6/8without reclaiming/resources. Already finished extended guide (skillsDetail2 or explicit postBattleGuideDone) stays finished. Newfinish-guide stores explicit marker. Preview modes excluded. Member5/5unchanged.

Tests: Founder freshClaim headingfocus, full6-8route/marker; legacy done+claimed-step recovery/headingfocus/configurationaccess withXP/GPunchanged/idempotentClaim; completedFounder notreopened; existingMember recovery/5of5/endrooms/rolelinks/rootgate integrated checks and native state tests. No browser pixelQA available; programmaticfocus tested inDOM, actual viewport scroll not visually verified. Existing publicSite v145.

## v144 — Member ends at battle, direct role cards, replay entry, horizontal desktop milestones (latest)

User correction: Member needs only5steps, notFounder8. Member battleClaim now atomically marks tutorial done and adds a dismissible5/5Explore notice; navigation unlocked immediately. Existing claimed Member states stuck atclaim/skills-intro/skills/community are repaired to done on native render, without reclaiming or changing balances/receipts. Founder still8steps. Review modes do not migrate state.

Role cards are native direct links to Founder/Member setup, correct4language URLs and keyboardEnter. Removed radio/Continue. TemporarySite root entry now always replays arrival, even existingGuild/seenmarker, including embeddedCodex opening. arrival has no automatic guide-resume script so movie cannot be skipped. Existing unfinished guide still resumes afterEnter; internal Explore/Home continues via one-use entry=continue parameter, immediately consumed from URL, so next root reload showsmovie again. Deep battle/review links and setup bridge remain usable; no Guild data reset.

Desktop battle replaces vertical milestone rail with fullwidth scene then centered horizontal5-node strip: fixed24px heading/54px nodes, thresholds+pool labels inline, connector through sockets, currentchampagne highlight, All17tier dialog retained. Lower three contribution panels unchanged; oneviewport/internal roster scrolling. Phone milestone unchanged.

Tests updated: native rolelinks/noContinue4locales, everyroot replay/internal bypass, Member completion plus migration of4stuckstates with unchangedXP/GP/idempotentClaim; Founder completeflow; horizontal milestone markup/current/labels; existing rooms/mobile/state/resume pass. JSsyntax/CSSparse/diffcheck pass. Browser/CUA unavailable; realdevice/pixel fit not verified. Existing publicSite v144.

## v143 — entry and native tutorial integration, shared 1v1 battle rooms (latest)

User approves production integration, requests smaller phone ship and completion of tutorial/allCurrent/Ended battle room entrances. Phone arrival flagship86% (short82%) with revised position. RootHome first Guild-entry gate redirects new unowned visitors to arrival.html; Enter records xox-guild-entry-v1 and language, then existingFounder/Member selector. Existing Guilds/unfinished guides/deep links/review embeds preserved. All preview copy updated to reflect integration.

New guild-battle-integration.js/css after desktop module adapts original weekly/current-match registry/historicalreport/native onboarding result into approved phone/desktop1v1room. Preserves matchIDs, participant identities, actual rosters, own actor, validated local trade events and frozen pool/allocations. Empty unavailable roster stated honestly. CurrentTrade keeps correct battleID. Ended stops combat/countdown, labelsVictory/Defeat, shows frozen ownprize (loserzero), native earned onboardingXP/GP/Claim only; pending is distinct/no prize orTrade. Rules dialog preserves dates/payoutrules/native resultallocations/existing manager demo-check/finalize authority. No automatic settlement or cash actions. Three-Guild scenario/invalid/scheduled/cancelled presentation and Arena remain separate; never discard third team or invent missing data.

Native guide now continues Claim -> skills-intro -> realFleet3explanations(Levelpoints,parentpaths,leader/deputypermissions,presets/lock) -> returnMissions -> done. Short rounded gold instructions target real controls; all steps persisted. No auto edits/apply/purchase. Existing atomicClaim rollback/idempotence andXP/GP rules retained. Reload/standalone pages resume into realFleet where appropriate. Phone battle guide moves above scene when highlighting lowerpersonalarea.

Tests: new guild-entry-battle-integration.cjs covers root gate bypasses, source identity, matched Trade routing, pending/ended/loserzero, no read-only ledger writes, PC/phone/4locales; Member afterClaim read-only skills/reload/finish/native endedClaimed; updated Founder fulljourney and standalone resume; existing state/rooms/mobile/welcome/match-scenario/reward core pass. JSsyntax/CSSparse/diffchecks. No native browser/CUA available; no pixel/real-device verification. Existing publicSite v143.

## v142 — cinematic first-entry design (latest)

User wants right-bottom fleet/station scene animated as real layers, XOX logo, positioning + Home slogan +3 concise benefits +EnterGuild, NO intro paragraph. New arrival.html/css/js is an isolated full-screen first-entry DESIGN, not yet a forced first-visit gate. Existing welcome.html remains Founder/Member selector;Enter preserves language and links there. Existing onboarding resume guard prevents unfinished guide resets. No seen-flag, role choice, Guild/XP/GP mutations.

Generated/inspected3new assets with imagegen from approved welcome-fleet-station.png: repaired starfield/Earth background, transparent flagship and transparent station. Transparent RGBA checked. Artwork independently positioned for desktop and phone; finite5second arrival with engine glow/escort trails, immediately usableCTA, reduced-motion/hidden-tab handling. Native XOXlogo, localManrope/Inter, navy/ice/champagne. arrival-review.html shows PC1280x850 /phone390x844,4languages and all layers; review.html+assetgallery link newdesign.

JSsyntax/CSSparse,4locale immediateCTA/lang/asset/storage contracts and existing welcome regression pass. No browser/CUA installed/available, so no pixel/viewport screenshots verified. PublicSite v142.

## v141 — repair screenshot-rejected phone milestones (latest)

User screenshot proves v140 milestone pool values clipped, connector through target text and oversize current-tier box. Removed obsolete milestone cascade; explicit96px section/54px node tracks (18target/18socket/18pool), inline labels, connector at socket center, no current box, native socket/text champagne highlight. All3 pool values andUSDT remain in markup.96px minimum also on short viewports. Remove empty trade ticker colored backing; keep independent event lanes and totals unchanged. Desktop separate milestone rail unchanged. CSS parsed, JS syntax and existing mobile/desktop/tutorial regression passed across4locales. No browser tools/CUA available; pixel rendering not verified. Publish existing publicSite v141.

## v140 — battle screenshot repairs (latest)

Same-side trade events, totals and tug effect now occupy explicit separate grid rows; reset inherited absolute positioning and clip effects to their track. Fixed nowrap rank columns, hide floating chat only inside battle rooms, distinguish milestone/leader/personal surfaces, tighten personal metric spacing, label milestone target versus pool with units/current-tier highlight/progress, and remove duplicate room title/DEMO. Desktop retains its own one-viewport composition. Shared data, rewards and tutorial unchanged. Mobile/desktop room and onboarding regression tests pass. Browser/CUA unavailable; pixel fit is not visually verified.

## v139 — desktop one-screen battle desk and label removal (latest)

User removes the visible valid-volume label and wants desktop without page scrolling. Battle room mobile removes compact-volume-label, preserving side totals/tickers/ARIA; desktop reuses data/native scene but has its own composition: slimXOX commandbar with countdown; large scene/broadcast left and5 adjacent milestone tiers/currentpool/combinedvolume/nextgoal right; lower full-value leader tables flanking own contribution/share/prize/Trade.100dvh, no body scroll; long rosters/tier lists scroll internally. Native Home assets/surfaces/ice/champagne, explicit desktop sizing including1280x720compact case, no enlarged390px phone frame. Mobile layout preserved apart from label removal.

New desktop module after mobile composes shared components with desktop dimensions; media config/manual/error fallback and explicit study remain supported. Data feed andClaim/Guild models untouched. Native guides remap exact targets after moving clock/replacing milestone block. Root mode cleans up on navigation and responsive resize. Preview bootstrap concealment until desktop is composed, load fallback prevents stuck blank state.

Sites /?v=139&battleRoom=preview&lang=zh#/battle/weekly desktop; &mobile=1 forcedphone. Tests updated for new desktop structure, compact milestone list/countdown/full rosters, same-side feed/snapshot updates/media/error/no ledger writes, phone/guide regression;CSSparse/syntax. Browser/CUA unavailable: viewport pixel fit and alignment not browser verified. Publish existing public Site v139.

## v138 — same-side trade lanes and compact Home trading rows (latest)

User rejects center-only latest trade and oversized3-person blue side blocks. Latest valid contribution is now independent per Guild, left above left volume/right above right volume. Explicit Guild/member ownership or unique matching roster name required; unknown/ambiguous events never guessed. Latest timestamp wins with stable tie handling; an opposite-side event remains visible when the other side updates. Decimal amounts preserved, accessiblefullUSDT labels. No fake transaction feed, existingdemo control only.

Both lower side panes now render the entire sorted roster as compact rank/name/volume rows with real native Guild shield headers, thin separators and volume-weight hairlines. No3-person slice, no large per-person tiles; independent roster scrolling for long rosters, wholeviewport remains fixed. Continuous transparent Home starfield/ice/champagne surface replaces opaque blue pane fills; center contribution still primary without a separate filled card. Original upper Home scene/milestones preserved; desktop unchanged.

Tests mobile same-side+retained opposite-side amounts,5 rows each/nativecrests/unknownGuild rejection, coherent snapshot/no ledger writes, prior mobile/guide and room regressions. CSS parsed/JS checked; latest upstream guidelines reviewed. Native browser/CUA unavailable; screenshot/visual alignment not verified. Public existing Site v138.

## v137 — phone-first one-screen battle board (latest)

User rejects long v136 page and defines phone layout: no main vertical scroll; upper Current Battle Banner+Milestone, lower3parts leftGuild top volume/centerownContribution/rightGuildtopvolume. Latest username +increment sits immediately above valid volume in Banner. New guild-battle-mobile module renders phone independently using EXACT existing spotlight/assets, no giant title, site navbar, long stacked rosters or separate activity card. One continuous lower panel, native ice/champagne, compact money with full-value titles/ARIA. Current+adjacent3milestones visible, deliberate All sheet for complete17tiers. NormalTop3/short-phoneTop2; short phone condenses units/share on same lines without scaling whole page.100dvh and safe areas, nestedmin-height0 grids, overflowhidden main; no claim of pixel fit without browser.

Review /?v=137&battleRoom=preview&mobile=1#/battle/weekly forces390px phone composition on desktop; phone uses new board automatically. Desktop v136 remains unchanged. Review demo button and readonly snapshot API update all panels from same snapshot, ticker includes Guild ID/tint. Realfeed not connected. Existing native guide retained as contextual overlay + precise target, not extra scroll height. Missions/XP/Claim ledgers unchanged. Milestones uses original socket art. Old removed settlement paragraphs stay removed.

Checks: new mobile structure/order/native art/ticker-before-volume/coherent increment/no ledger writes/all17tiers/4locales; existing phone tutorial and desktop room regressions, CSSparse/JSsyntax. CUA/browser unavailable, no screenshot/pixel-fit verification. Publish existing public Site v137.

## v136 — composed Guild Battle detail room (latest)

User removes all three settlement footer paragraphs; ob-settlement-meta markup removed. Settled card retains only native scene, outcome, reward numbers andClaim. New guild-battle-room.js/css recompose native weekly/onboarding Detail with original Home Current Battle media fallback, paired Guild headers and sorted member contribution rosters, You highlight, latest contribution feed, full-width milestone rail, then personal volume/share/estimated-or-settled prize strip and optional compact rules. Native Home navy/ice/champagne, real ships/emblems/energy/tug assets, no replacement generated art. Desktop two Guild columns; phone keeps them side-by-side with separate readable name/amount lines. All4 locales.

Broadcast: optional window.XOXBattleMedia[matchId] config accepts validated YouTubeID or HTTPS native video. Missing/invalid config uses original Current Battle scene. Nativevideo error or manual scene button falls back. Stream layout study is explicitly a nonconnected placeholder, not a fake livefeed. No live backend data is claimed. XOXBattleRoom.setSnapshot accepts matching validated read-only snapshots; totals/member volume/milestones/personal estimate derive together, no score/order/claim writes. Same actor/source model; missing unmatched roster is honestly empty rather than forged.

Sites route /?v=136&battleRoom=preview#/battle/weekly and &broadcast=layout use same renderer. Explicit demo contribution button changes only one in-memory snapshot and latest-activity list; no localStorage/Guild/wallet changes. Actual tutorial/Claim progression preserved: old native hint copied to exact new selector, moved outside native rows; rules open on final teaching step. New full detail overrides weekly route only, other assigned Wm/Arena authorities unchanged.

Passed new room tests: media fallback, paired10-member data/You, coherent3 demo trades/totals/personal/milestones/no ledger writes, invalid snapshot rejection, configured iframe/nativevideo/manual/error fallback, labelled media-layout study,4 locales; native onboarding/Claim/rollback/role/isolation and weekly-match regressions. CSS parse/syntax,latest upstream guidelines reviewed. CUA/browser/local skill paths remain unavailable; no screenshot/pixel verification. Publish existing public Site v136.

## v135 — inline Current Battle settlement and Claim (latest)

User removes/rejects victory/defeat overlays. All overlay code/styles/replay entry removed. Same native1v1 Current Battle card now transitions to settled: clear victory/defeat, settled time, original ships/final tug/prize scene retained, combat/timer stopped, three direct amounts (member-earned GuildXP, GuildGP, personalUSDT share) plus Claim. WinnerXP/GP2x loser; entirepool goes to winning Guild then existing raw-contribution allocation to members. Configurable example base per eligible participant100XP/50GP ->winner200XP/100GP, explicitly marked example rates. Current10% sample gives125USDT from1250 winning Guildpool, loser0USDT. Gold/ice Home palette, no giant result banner, no new art. Responsive2+2 metric/action arrangement on small cards, four-way row on wide card. Native Detail stays, final lesson assumeswin and returns here with Claim framed.

Pure guild-battle-rewards-core reusesWmCore winner/tie/pending/milestone/cent allocation; freezes original full scoring snapshot/rules, validates quote on read; weighted winner evidence preserved. Claim only for eligible current active member, re-reads persisted result/claim, native WebLock when available, one lifecycle-key transaction with rollback. Credits GuildXP event and shared growth.fundGP, separate claimed DEMOUSDT receipt; no wallet/cash/oldcompetitivehistory writes. Reload and duplicate calls never credit twice. Old completed overlay studies migrate to assumed-win/unclaimed settled card without automatic awards. Later claims retain rate snapshot. User's numeric base not prescribed, only2x/WTA fixed.

Sites comparison route /?v=135&battleResults=preview#/battle/results renders same card for win/loss, Claim disabled, no award mutation. Existing ownGuild route is primary. Tests core winner2x/WTA/cent conservation/weighted snapshot/pending/tie/early/corrupt/unknown; UI settledcard/nooverlay, claimfailure rollback, exactXP/GP/personalreceipt, duplicate/reload, legacy migration, loss0pool, readonlypreview, prior setup/layout/check-in/guide regressions. Browser/CUA unavailable: no screenshots/pixel verification. Existing public Site v135. No requested skill introduction expansion.

## v134 — rounded champagne guidance and exact targets (latest)

User rejects guidance appearance and loose framing.16px rounded champagne-bordered navy instruction, restrained shadow, gold CTA;2px rounded gold target frame. Only actual check-in button is highlighted, not its whole card. Identity intro focuses text/emblem group, XP existing exact status, Battle entry actual View button. Detail deadline, volume, milestone controls and personal metrics each have specific targets. Stable outer anchors keep hint boxes out of native grid/flex rows and scroll rails. Target aria-describedby links copy; cleanup preserves other descriptions. No progress/data/XP changes. Existing guide/phone/desktop/resume checks plus exact target/anchor assertions. Original Home art retained; pixel QA unavailable. Publish public existing Site v134.

## v133 — continuous guide, no handoff flash, inline desktop Missions (latest)

User reports lost guidance after check-in/closing Missions, intermediate success flash and desktop right drawer. Root cause: opsRefresh reopened drawer after successful check-in, covering XP guide; closing drawer discarded its only instruction. Fix openMissions to keep XP cue visible after success, refresh framed instruction on phone Close/Escape, one-click Mission CTA opens daily check-in with frame around both card and actual button. Competing task/period navigation is blocked during first check-in. Desktop uses native in-flow Mission section for all Guild contexts, no right drawer; native cards/periods/details/close/focus kept. Phone retains existing sheet. Resize migrates presentation without resetting task/step.

Unfinished guide guards unrelated in-app/hash routes, returns to current Guild/Detail, saves detail index. Opening Welcome/setup resumes same saved Guild using read-only local pointer; no reimport/reset. Completed guide free navigation. Actual task events recover check-in even on another day; repeated return does not award again. Creator/instant-join no longer renders confirmation before location.replace. Main app hides intermediate boot renders until actual bridge/guide ready; resume entry hides its temporary body. Browser flash geometry unverified.

Tests: setup no intermediate success DOM; phone cancel/close/reopen followed by no reopened sheet coveringXP; desktop inline/check-button frame/period gate/close/reopen/routes/prior-day recovery; read-only resume and boot concealment contract; prior bridge/eligibility/role/rollback/result isolation; native layout and mobile sheets. Existing desktop-layout assertions updated for owner-requested inline Mission behavior. Latest upstream web guidelines fetched/reviewed; installed skills/CUA/source helper remain absent; no screenshot/pixel verification. Existing public Site v133.

## v132 — native Guild Page onboarding through result banners (latest)

User explicitly rejects separate tutorial page. Founder creation/open Member join now immediately navigates to main app /?guildSetup=1#/my-guild. New last adapter guild-onboarding.js imports saved identity into real browser-local xox-created/lifecycle models atomically with rollback/retry, stable Guild id and preserved prior groups. Member stays member and canonical admission rules recheck; pending never creates membership. No backend or multiplayer claims. Standalone v130 tutorial/functions/CSS retired. Older confirmation page has native workspace entry.

Native framed flow: own Guild identity introduction -> existing Missions entry/drawer/check-in -> actual20XP instantly visible in native mg-xp-status -> original Current Battle position gets native spotlight teaching sample -> existing Battle Detail components with5 framed explanations (monthly1st/3rd weeks,7days; eligible validated volume; combined highest noncumulative Prize Pool; own contribution/provisional share;XP/GP/pool rules) -> assumed victory reusable overlay. Close finishes guidance; replay banner allows both outcomes. Overlay function showGuildBattleOutcome has ship-free large VICTORY/champagne vs DEFEAT/coral, semantic heading, native dialog/focus/Escape/Close, optionaldemo footnote. No fake settlement, wins, payout receipts or wallet credits. Skills stop out of scope.

Existing opsCheckIn authority produces20XP/available10GP receipt once/member/day, without manual review. Original check-in storage rollback stays intact; coach progress has own rollback and derives success from actual task state. Sample battle uses existing1v1 spotlight/Detail, restores original demoBattle synchronously, no match/trade/result ledger writes. Bypass legacy gtSyncWeekly only inside this context via existing native Detail base; default detail unaffected. Actual new identity emblems retain original cutout masks. Scene-free operational frames, desktop/native layout and phone in-flow guidance. Native location remains local Guild, not separate facsimile.

Verification: setup/welcome/admission regressions; new native full-flow and bridge-state tests (same identity, realXP, failed bridge second-write rollback/retry, reload/idempotence, pending/eligibility/member-role/preview isolation, Detail originals restored, both overlays/Close/no ships/no fake wins); native Guild layout and check-in regressions. Fixed preexisting check-in test to put six-day scenario explicitly on Sunday in its own week rather than currentdate+6days (previously date-dependent). Latest upstream web guidelines reviewed. Browser/CUA and specified local skill/source-helper absent; screenshot/pixel QA unverified. Publish existing public Site v132.

## v131 — remove black backing around all onboarding emblems (latest)

User requires all6 emblem options without black rectangle. Retain original exact approved raster identity, remove radial vignette and use6 precise native-silhouette SVG alpha masks in the UI, one per sprite cell (native positions differ). Applies shared gs-emblem across selector, preview, member list, confirmation and tutorial. Only outside bronze shield is transparent; navy shield interior stays. Image-generation cutout attempts did not preserve clean transparency and are NOT shipped. No generated/reinvented community marks. No unrelated app-wide emblem change.

Checks: CSS parse, JS syntax, referenced6 SVG assets, existing setup/admission/tour regression. Native browser pixel verification unavailable. Public Site v131, original atlas unchanged.

## v130 — same-Guild post-setup introduction (latest)

Next step continues saved Founder/Member identity through four concise lessons: own Guild, monthly first/third-week one-week battle windows and illustrative result, role-aware skill configuration introduction, Missions/check-in. Created/open-joined outcomes get Meet your Guild; pending applicants remain waiting and direct tour URLs cannot grant membership. Same name/native emblem/banner/member count/Level plate. No unrelated sample-Guild redirect. Actual1v1 and existing full product journey unchanged.

Tutorial only: direction preview does not spend skill points or apply configs; leader/deputy permissions explained; member can preview only. Battle volumes/result are explicitly illustrative and no payout credited. Check-in lesson records one tutorial completion, explains automatic routine check-ins and separate XP/GP, no real balance mutation. Nested tutorial draft saves atomic with outcome and rolls back on storage failure; new creation/join resets. Reload retains lesson/check-in/completion; all lessons revisitable. Four locales and native controls/focus. Quiet form/lesson panels remain scene-free; art only at Guild identity and battle. Desktop aligned lesson/instruction rail, phone single column. No emoji.

Passed existing welcome/admission/setup and extended same-Guild tour/result/direction/check-in/complete/reload/failed-save/pending-gate DOM checks. Latest upstream guidelines fetched. Browser/CUA and referenced local skills/source helper absent after search; pixel QA unverified. Existing public Site preserved; fallback exact-source Git push/archive/native save/deploy.

## v129 — remove gratuitous scenery from Founder form (latest)

User screenshot rejects scenery behind identity inputs. Remove the covers-interstellar atlas from the entire Founder form across all four steps, desktop and phone. Use quiet deep-navy Home-family surface, existing titanium border, ice action and champagne step number. Global Home starfield remains; native scene art is confined to functional appearance choices and Guild previews. No invented replacement texture, scene or decorative icon. Four-step behavior unchanged. CSS parse and diff checks; browser pixel QA unavailable.

## v128 — complete Founder creation journey (latest)

Latest user reverses name-only shortcut: Founder completes creation during onboarding rather than repeating setup later. Four steps: identity (name2–24/introduction optional), native preset Emblem/Banner, membership policy + optional14D-volume/VIP/assets thresholds, final review/edit/create. Defaults still open/no requirements. No unsupported flagship designer; existing neutral ship retained. Leader/deputy skill permissions unchanged. Member requirement/qualification route retained.

Art plan: native Home starfield/navy/titanium/ice/champagne. Desktop four-step rail + focused form left, sticky live Guild preview right. Phone compact four-step rail, current form only, full Guild preview on final review. Native atlas art/radios, no decorative emoji/icons.16px operational inputs,44–50px touch controls, visible keyboard focus and reduced motion. All4 locales. Name-right Level1 badge. Draft persists steps/settings in existing isolated session, edit/back preserves values, final storage error rolls back outcome. Still a design prototype, not a real account/Guild transaction.

Verification: extended existing DOM flow checks for selected art/policy/requirements, invalid numeric block, final review/edit, reload, storage failure, default open/no rules; retained Member regression. Native browser tools/CUA absent; installed design skills paths in AGENTS absent after search. Latest upstream web-interface-guidelines fetched/reviewed. Pixel/mobile screenshots unverified. Publish existing public Site v128.

## v127 — name-only Founder and visible Member admission requirements (latest)

User confirms the simplest creation route: Founder enters ONLY the Guild name and creates; automatically assign preset emblem4/banner0/neutral flagship, open membership and no requirements. No emblem/banner/bio/flagship/entry-setting fields at this stage. Appearance/requirements can be changed on Guild page later. Legacy session preset/bio values do not leak into new creation outcomes. Preserve leader/deputy skill permissions.

Member must still see OTHER Guilds’ requirements. New read-only `guild-start-admission.js` separates open/approval from eligibility. Four explicitly illustrative rule sets and demo Kai account (14D volume142000,VIP3,assets1250). List shows no requirements or leading requirement+remaining count; selected desktop detail and phone inline action show every threshold/current value/met or shortfall. No emoji/status icons. Unknown/full/unmet states block the handler as well as disable the button. Eligible approval only produces pending; eligible open produces joined. Existing stale pending/joined design confirmations are rechecked before display. Save qualifying rule/account snapshot in the design receipt, no real Guild/account writes.

Routes v127: welcome.html → guild-start.html?role=founder/member; guild-start-review.html for both/desktop/phone. Same session design key, Home art, no new visual identity. requirements are clearly illustrative, not claims about actual live Guild policies. New Guild gets Level1 plate at name right; existing unknown levels remain—.

Tests test:guild-start now cover Founder one input/automatic defaults, admission pure exact thresholds/shortfall/unknown/full/open-vs-approval, UI values and forced-click blocking, stale session recheck,4 locales, live name/session/edit/rollback, search/IME and all existing design navigation. No native browser pixel QA available. Do not claim real onboarding/backend activation. See docs/GUILD-START-DESIGN.md.

## v126 — Founder/Member next-step design and direct welcome routing (latest)

User approves welcome and asks to design the next step. New `/guild-start.html?v=126&role=founder&lang=zh` and `role=member`; review `/guild-start-review.html?v=126&lang=zh`. Welcome Continue now links directly to the selected path (native anchor), replacing the old explanatory modal. Existing accepted welcome art, neutral Member banner and no decorative emoji/pictograms remain.

Founder design: name2–24, optional bio120, all6 native emblem presets and6 original interstellar banners, live Guild preview, public membership/no requirements fixed for initial creation. No upload/custom editor, no GP/research/entry-rule fields. Desktop form + sticky preview, phone preview before form; controls50px+, text16px, no fixed overlay. Create confirms a design-only Guild identity with native Level1 plate directly right of name; edit/back/reload preserved.

Member design:4 explicitly illustrative existing Guild identities, search/IME-safe input, open/approval filter and recoverable empty state. Selected Guild detail on desktop; phone action directly beneath selected card (no scrolling to list bottom). Open join preview increments illustrative member count; approval shows pending with no granted membership. Unknown Guild levels display native—plate instead of invented levels. Confirmed next-page Guild preview links existing independent battle demo with provenance note.

Drafts/outcome persist only in `sessionStorage[xox-guild-start-design-v1]`, not actual Guild/account storage. These are design prototypes, not changes to main app creation/membership backend. Both paths/locale/full-size/phone review linked from gallery. Creation skills still leader/deputy editable in intended onward flow. No new art assets or generated identity marks; use approved emblem and interstellar banner sprites with native aspect ratio.

Checks `npm run test:guild-start` include welcome URL routes, both review controls,4 locales/360–1440 DOM widths, name/preset/live preview, all public/no requirements, session reload, failed-save rollback, member search/filter/empty/IME, open vs pending and no actual account writes. CSS/assets checked. Browser CUA/native pixel QA remains unavailable; do not claim screenshots or fully implemented live onboarding. Read docs/GUILD-START-DESIGN.md.

## v125 — remove rejected decorative icons and neutralize Member banner (latest)

User explicitly forbids emoji/emoji-like decorative symbols and circles the Founder flag and Member people icons. Both SVG icon blocks and their CSS are removed, not replaced with another decorative symbol. Member banner now uses native neutral `community-orbital-harbor.png`, with no Bunny theme, mascot or community-specific branding. Main fleet/station hero remains. Left hero background uses Home starfield to reduce plain empty navy space; bottom repeated open-membership setup hint is removed from visible markup and JS updates. Preserve normal selection controls and functional navigation arrows.

Full `/welcome.html?v=125&lang=zh`, review `/welcome-review.html?v=125&lang=zh`. Four-locale interactions/CSS/assets checked via test:welcome. No account/onboarding data change. Still no browser pixel QA; do not claim screenshot verification. Continue to honor public/no-requirement guided defaults and leader/deputy skill permissions.

## v124 — welcome readability and fleet/station art revision (latest)

User rejects v123 as dull/tiny and requests the lower-right reference composition: rear-view carrier/escorts heading toward a C-shaped orbital station above Earth. New hero asset `assets/welcome-fleet-station.png` is a reference-adapted standalone artwork (not a pixel-exact crop of the uploaded collage); do not claim an exact source extraction. Desktop presents full image beside larger copy; phone keeps the complete image in normal flow below compact copy, not a cropped floating ship.

Desktop/phone role options now use stronger native scene backgrounds, larger type, clear action labels,22px selection indicators and distinct restrained champagne/ice selection frames. Desktop title25px, phone23px, descriptions16px, Continue16px/min52px, instructions14px. Main heading/intro simplified. No fixed phone CTA obscures cards or instructions; short screens scroll naturally without reducing core type. Review defaults to one large desktop view, or phone on narrow screens, to avoid tiny scaled parallel previews; comparison remains available. Full page `/welcome.html?v=124&lang=zh`; review `/welcome-review.html?v=124&lang=zh`.

Design preview only. Public/no-requirement presets and leader/deputy rules unchanged; no onboarding interception, account or existing wizard data changes. `test:welcome` covers selection/4 locales/resume/previews/Close/focus/no storage/review controls/assets/CSS. Browser pixel verification remains unavailable; do not claim all screen alignments visually verified. See docs/GUILD-WELCOME-DESIGN.md for scope and image provenance.

## v123 — desktop/mobile Guild welcome design only (latest)

User requests the welcome page design first, preserving Home art and concise framed instructions. Confirmed latest rules: skills stay leader/deputy editable; creation uses preset Emblem/Banner, OPEN membership and NO requirements, with later customization/requirements on Guild page. Founder/Member are onboarding paths, not permanent roles. Do not reinstate leader-only permissions or add requirements during initial guided creation.

Design review `/welcome-review.html?v=123` shows real1280x850 desktop and390x844 phone iframe viewports, both/desktop/phone controls and4 locale selector. Full responsive page `/welcome.html?v=123&lang=zh`; gallery links it. Original Home starfield/flagship/crops, Manrope/Inter, titanium framing, navy/ice/champagne, one purpose: choose role and continue. Desktop equal cards, phone stacked choices and safe-area bottom Continue. Native radio keyboard behavior, no default choice, concise selected-role hint, modal next-step preview with Close/Escape/focus return, Explore-first Home link. URL-only choice/language; no membership/account/storage writes. 'First-ever community-driven DEX' is supplied brand copy, not researched exclusivity.

This is a design-only review. First-visit auto welcome, Home Find/Create button removal, refreshed creation wizard and real Founder/Member routing are subsequent onboarding implementation; they are not silently enabled. Existing data and accepted1v1/Home presentation remain unchanged. Read `docs/GUILD-WELCOME-DESIGN.md` before continuing. `npm run test:welcome` validates interactions/4 locales/width DOM/copy/no storage/CSS/assets. Browser screenshots/native dialog/actual pixel alignment remain unverified; CUA tools/local required design skills and official source helper are unavailable. Do not claim visual9/10 or completion of full onboarding.

## v122 — complete local demo journey and separate three-way study (latest)

User authorizes implementing the complete demo experience with existing XOX/Home art, clearer level-matched presets and a separate rework of rejected1v1v1. Read `docs/DEMO-JOURNEY.md` before editing. Main `/?v=122#/demo/journey/home`; concept `/three-way-study.html?v=122`. Home action row, Demo menu and gallery link the journey. Existing Guild/account/demo data stays separate.

Journey uses `xox-complete-demo-v1`, one CAS-revision ledger. Approval/open admission, withdraw/reject/reapply, check-in20XP immediate35→36, manager view, current-Level presets/save/load/overwrite/delete, pre-start apply, frozenv5 skill match, pending/validated player trades, labelled crew/opponent inputs, demo clock advance/end, WmCore final result, exact-cent simulated claim and contribution/public records all work through the same source. No real money/account/GP/XOX Points changes. Check-in and tradeXP30 are clearly journey demo inputs. Member identity stays Kai when switching manager view. Public profiles omit numericalXP; native Level badge stays right of Guild name.

Shared skill component now accepts provided savedData/starters. Main Guild skill route has3 actual supported-profile starter presets at its currentLevel. Browse/load never auto-applies. Planned stock/crypto leaves explicitly labelled; new skill match apply checks remain supported-only. Unsaved draft reload warning added with destroy cleanup. Preserve data-cfg-step (never reuse creation data-step).

Three-way study is UNAPPROVED. New low triangular native-ship scene, rear center heading into depth, closer side fleets, finite/replayable crossfire, separate3 volume tracks, shared pool, phone preview/four locales. It does not replace live scenes. Old battle-review labels rejected triple as unapproved and links the study. Existing1v1 untouched.

Tests: test:demo-journey (pure + complete application + concept), skill-design/development/navigation/Crypto, weekly matches/Home/identity/skill-battle. Check docs for details. DOM widths are not screenshots. Managed browser/CUA unavailable; no100% visual quality acceptance claimed. Browser-local only; opposing samples explicitly illustrative, not actual multiplayer. Reset confirms and only clears journey state; corrupt data is preserved until explicit reset, stale tabs must reload.

## v121 — skill-weighted battles and measured allocation choices (latest)

Authorized fixes for4/10 integration and6/10 balance. Read `docs/SKILL-SCORING-AND-BALANCE.md`. Sites calculator `/skill-balance.html?v=121`; actual tree `/?v=121#/my-guild/fleet?preview=1`. Both linked inside tree/gallery. New catalog rule5 uses core10/sector5/subgroup5/product10 ranks; existing direct parent gates3/2/1; full path30points, additive max7%. Stock steps0.1/0.3/0.3/0.3%, Crypto0.05/0.3/0.4/0.3%. IDs/taxonomy retained, v4 coefficients archived in docs/SKILL-RULES-V4.json and assets/skill-rules-v4.js. Storage key staysv4, envelope accepts4/5; no silent rank remap or automatic apply. Old applied configs need explicit v5 review/reapply for new skill matches; frozen v4 evaluator remains original.

Newly scheduled weekly matches copy rule coefficients/product registry and pre-start per-Guild plans. Snapshot locks at actual start; included in-window eligible executions produce raw volume and weighted battleScore. Weighted decides winner; raw unlocks pool and member shares. No leverage boost; unknown/conflicting evidence blocks settlement. Legacy matches/sample scenes/Arena/fees/XP retain original behavior. New match apply/scheduling use two-store rollback and role/context/Level/revision checks. Opponent plans default explicitly empty1x; no backend/opponent manager integration. Do not claim real multiplayer completion. Actual1v1/triple scene and Home art retained; only new-rule figures/pressure sources change.

Old5 demo products all maxed at52pt; rule5 needs125>99. Exact tree-knapsack optimizer respects shared ancestors/prerequisites and shows assumed-profile matrix. Synthetic, not historical returns/backtest. Draft transfer is explicit and cannot auto-save/apply; insufficient Guild points remain visible. Supported products BTC/ETH/SOL/NVDA/TSLA; XAU remains1x. Planning-only branches can be saved but cannot be applied to new executable skill battles.

Validation: test:skill-battle (pure/exhaustive optimizer + actual application flow + multilingual lab), skill-design/development/crypto/navigation/identity, weekly matches and Home. Browser pixel QA unavailable. Full balance outputs `research/skill-balance-v5.json`; do not give a9/10 quality claim or interpret synthetic mixes as observed markets.

## v120 — researched Crypto fourth direction (latest source)

User asks current on-chain pair/asset research and a properly organized Crypto fourth tree; NVDA/TSLA remain in the original three stock directions. Web research dated2026-11-16 HK: DefiLlama protocol scope, CoinGecko Hyperliquid/Lighter/Aster24h market tables, spot cross-checks and official Hyperliquid contract definitions. Source snapshots differ in clock/coverage, not a global synchronous volume ranking. Asset7/30-day histories were not obtained. Read `docs/CRYPTO-FOURTH-DIRECTION.md` and `research/crypto-2026-11-16/market-observations.json` before refreshing claims.

Actual entry `/?v=120#/my-guild/fleet?preview=1&tree=crypto`; research/source page `/crypto-research.html?v=120`, also linked in gallery. Four direction selectors on desktop, one focused readable tree (do not squeeze four trees side by side); phone keeps left rail with4 directions. Sector view and allocation remain separate, no automatic scrolling. Language and direction deep links preserved.

Added47 Crypto nodes:5 sectors/12 subgroups/29 unique assets. Categories: monetary/payments; smart contracts/scaling; trading/DeFi; privacy/infrastructure; community/meme. HYPE/ASTER/LIT are perp protocols; PUMP issuance; ZEC/XMR privacy. BTC/ETH/SOL are current demo trade products, other leaves planning coverage, not newly listed markets. Pair quotes/stables/wrappers are not duplicate skill leaves. Stocks/gold do not become Crypto just because settlement is on-chain.

Shared GuildLevel1–99 point budget. Crypto uses same5/3/2/3 ranks and3/2/1 parent gates; broad core0.1%/rank, sector0.5%, subgroup1%, asset1%, full13pt pathx1.07. All141 existing stock nodes and their effects/IDs are byte-equivalent, verified by `tests/fixtures/stock-catalog-before-crypto.json`. Old presets/frozen matches kept unchanged; schema4 retained. Total188 nodes; stock directions128 ranks each, Crypto131. No raw volume, fee, prize or historical-score changes.

Tests `test:crypto`, `test:skill-navigation`, `test:guild-identity`, `test:skill-design`, `test:guild-development`. Added coverage for exact old-node preservation, four-direction point retention, shared budget/no wizard redirect, planning labels, complete research taxonomy/four languages and research page no storage writes. CSS parses; browser pixel QA unavailable. Do not claim visual9/10 or verified global asset volume rankings.

## v119 — actual skill-click redirect root cause fixed (latest source)

Reproduced v118: Demo entrance was correct, but clicking a skill `+` immediately changed hash to `#/create/1`; delayed hashchange replaced the tree. Root cause was `data-step` shared between skill allocation and app.js's global creation-wizard handler. Previous entrance-only fix missed it.

Skills now use `data-cfg-step` exclusively. Legacy wizard data-step only works inside `.wizard`, on a creation route, for valid1–4 steps. App/skill JS caches119; entry `/?v=119#/my-guild/fleet?preview=1`. No design/XP/preset/economy changes.

Regression `npm run test:skill-navigation` clicks the real Demo menu, performs desktop+/- and mobile sheet changes, waits for asynchronous route events, checks route/content remain skill tree, verifies real wizard still works and owned Guild stays intact. Existing integration step helper now asserts hash stability on each allocation. See `docs/SKILL-NAVIGATION-FIX.md`. Never reuse unscoped wizard `data-step` for another component. Browser pixel QA still unavailable; this is an event-routing fix.

## v118 — Demo entry, automatic check-in XP, fixed identity badge (latest source)

Demo menu links explicitly route to `#/my-guild/fleet?preview=1` even without a created Guild; click handling preserves preview and does not invoke creation. Tested actual menu clicks from Home/creation/owned-Guild contexts. The creation wizard still has its own focused header; no extra Demo control was added there.

Check-in completes locally and immediately adds20 Guild XP once/member/day. Consistency at7 distinct counted days automatically adds80XP once/week when assigned. Existing mission GP receipts become available without manual validation; reward claiming stays separate. Trade/Arena verification unchanged. Both ops/growth persist with rollback on either write failure. Previously saved `local-checkin` events missing XP are credited once on entering their Guild; numeric demo progress alone never generates XP.

Permanent UI rule: native Guild Level/XP identity plate immediately follows the **Guild name on its right**, never on rank/region/member-count rows or an unrelated card heading. Shared `.guild-name-level` composition covers My Guild, public Guild, discovery/filter refresh, ranking refresh, Universe Guild identity and Guild card on personal Profile. It never attaches to a person's name. Preserve actual emblem/plate proportions, long names and four locales. No duplicate badge in public honours card or skill context heading.

Public Profile no longer displays numerical Guild XP. It retains the Level plate by the Guild name, milestones, earned honours and settled records. Private growth/configuration XP progress remains operational information. See `docs/GUILD-IDENTITY-AND-CHECKIN.md`; `npm run test:guild-identity`. Browser pixel QA remains unavailable; don't claim visual validation.

## v117 — Guild development integrated (latest source)

Latest application route: `/?v=117#/my-guild/fleet?preview=1`. Guild's existing Fleet route now contains the shared battle configuration tree, not permanent GP research. Public record: `/?v=117#/guild/bunny-hk`; own local Guild `#/guild/own`. Gallery `/review.html` links all. Standalone design page remains `/skill-tree-design.html?v=117`.

User accepted deeper multi-rank configuration: core5 (+0.2%/rank), branch3 (+0.5%), subgroup2 (+0.75%), stock3 (+1%). Parent gates3/2/1, shared GuildLevel1–99 point budget. Each family128 capacity; full single-stock path13points/x1.07. First stock unlock uses7points/x1.0335. These supersede v116's1/1 parents and old multipliers. Configuration calculation is integrated; raw volume/fees/prizes/existing historical battle scores are unchanged.

Guild-scoped presets use `xox-guild-battle-config-v4:<encoded group key>`. Slots Lv1/10/25/50/75/99 =>3/4/5/6/7/8. Leader/deputy edit; members view. Save/load/edit/overwrite/delete with confirmation, independent applied snapshot, rollback on storage failure, actor/context/Level/target and storage revision rechecks. Actual scheduled start freezes last applied setup; waiting configuration has no invented countdown; prior live battles receive no retroactive skills. No automatic prototype preset import. Old GP research histories/balances retained unchanged. Public display never exposes preset contents.

XOX programme assigns daily3/weekly3 automatically, expanding weekly rotation at Lv10/25/50 (settled-battle participation/NVDA/XAU). Period assignments/targets persist across Level/roster changes; targets scale for small Guilds. No leader selector. New focus tasks count only included, in-window, eligible, distinct executions. Existing validation/receipt/XP/reward mechanisms retained. All data still browser-local demo, not a shared server.

Public Guild identity now shows published Level/XP, earned featured honours, Level milestones, archived seasonal honours and settled battle history. Unknown sources show unpublished; authored historical demo totals are labelled, never fabricated into individual reports. Personal Guild card links to public records; private person settings remain respected. Flagship appearance design/implementation explicitly deferred.

Design/implementation: `docs/GUILD-DEVELOPMENT-INTEGRATION.md`. Tests `npm run test:guild-development`, `test:skill-design` and existing Home/Profile/layout/sheets/Battles/weekly-match checks. Browser/CUA absent; no pixel QA/9-point visual claim. Confirm actual publication version using Sites metadata.

## v116 — focused skill routes (latest)

Latest review: `/skill-tree-design.html?v=116`. Three independent desktop columns; mobile left direction rail. Each family has five browse-only selectors and exactly one selected branch immediately below. View underline differs from allocated light/check. Explicit +/- only, mobile tap details has44px controls. Hiding a branch preserves points and shows invested count. Loading/restoring presets focuses most-invested routes. No auto scrolling.

Rule v3 supersedes v115 family-wide3/5/8/12 thresholds: direct-parent core → branch → subgroup → stockI → II → III, one point per step. One stockIII path6pts. Still99 available ranks per family/297 total, GuildLevel1–99 shared allocation budget. No GP/research/production scoring changes. Old v1/v2 IDs/configs remain importable without deleting extra allocations. Test samples use this rule. See `docs/FOCUSED-CONFIGURATION-DESIGN.md`.

Validation: core and JSDOM interaction regressions pass; no supported browser available, so pixel alignment/visual score remains unverified. Do not claim9/10 based on tests.

# 新對話請從這裏接續

## 目前唯一最新原始碼
本資料夾就是完整最新快照，`dist/` 是可直接託管的靜態網站，`dist/assets/` 保存全部正式圖片、字型、SVG。請勿以根目錄舊 Website/ 覆蓋此版本。

## 發佈狀態
- 既有網站：https://xox-guild-studio.almondcrab34.chatgpt.site
- Sites project_id：`appgprj_6aeae69e3edc819186ae986ef38b0758`，保留 public audience。
- 已確認成功發佈至 v96，來源 `18377660922b1265f14cd4de7c2ec0fcb71f5f6a`，全站材質已上線：首頁雙艦字級已放大、個人獎勵已有星港背景及保留首頁位置的 Close 彈窗，個人 Backpack 暫不顯示。本修訂準備修正手機入口等寬、桌面右側隨左內容等高、Guild Rewards 大楷 R，以及公告只顯示全文、無標題／Expand；接手時用 Sites get_site 確認最新實際版本，不以此文件推斷發佈完成。
- v91 已發佈 Missions／Guild Rewards 右側並排修改，勿重複套用 pending-utility-layout.patch。
- 發佈通道已恢復：新憑證使用 git.chatgpt-team.site，先呼叫 create_source_repository_write_credential；token 只透過 stdin 傳入記憶體，不寫檔或顯示。
- 素材過目頁 `/review.html` 包含全部111個正式素材、6張生成原圖／草稿及手機窄條比較；v93雙艦已獲使用者認可。正式首頁讀共用倒數與狀態；過目頁仍是靜態排版示例。
- 此為從 GitHub `Current_2026-11-13` 快照延續的 Sites 原始碼。根目錄舊 Website/ 仍不可用來覆蓋。

## 個人 Profile 最新修訂
v97 已成功發佈入口等寬、右欄等高及公告精簡。此版準備發佈 v98：My Profile 解析當前成員與來源 Guild；個人戰鬥貢獻、加入日期、完成參戰及已獲榮譽，手機交易紀錄逐列展開。交易及 PnL 展示預設關閉，設定按成員獨立保存。原 L 展示樣本保留獨立路徑，不借其資料給其他成員。詳見 docs/PROFILE-PERSONAL-CRAFT.md。用 Sites metadata 確認實際版本。

## 全站區塊材質
依 docs/SURFACE-ART-DIRECTION.md 處理普通藍色卡：場景入口、薄公告、待命星港、鈦灰資料面、無框紀錄列。原有封面、船艦、戰鬥場景及研究素材排除於通用底板覆寫之外。這是 source/DOM 已檢查的版本，仍不可聲稱完成像素驗收。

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
2. 發佈通道已恢復；先確認此首頁修訂的最新發佈版本。
3. 繼續全站統一；保留已同意設計，不要再隨意換Theme／素材。

使用者曾報Load blocker，但未提供錯誤原文／截圖；當時站點metadata為active/public、伺服器logs無錯誤，本機未重現。不要宣稱已修復該未知blocker。

## v99 Profile 視覺修正
v98 已發佈，但使用者明確拒絕獨立行星封面與非首頁底色。此修訂移除舊 Profile 封面，整頁直接使用主頁 starmap-depth.png 及相同手機裁切。身份及三項個人紀錄融入連續星空，貢獻去卡框，公會保留真實封面，記錄採薄分隔；保留 v98 資料／私隱行為。不可再宣稱只要發佈成功便代表視覺驗收。

## v100 populated Demo Profile
使用者要求有資料的示範個人頁。#/trader/demo 是獨立唯讀 DEMO：加入日期、6場參戰、218,000 USDT本場貢獻／12.46%佔比、+38,000可比較成長、勳章、6筆交易及示範曲線。個人頁上方有入口；不寫入實際會員／戰鬥／財務資料，不受舊 L 私隱設定影響。維持 v99 首頁星空背景。

## v101 Profile 版塊感修正
使用者拒絕v100分區太弱、風格偏離首頁。此修訂保留星空底，恢復身份場景外框／統計內嵌條、公會貢獻場景框、原公會封面卡、鈦金屬紀錄卡，統一內距、標題與邊界。減少普通藍格不等於拆掉主版塊；只精簡版塊內的列。Demo資料及私隱不變。

## v102 Profile 完成檢查
保留v101主版塊，修正Demo已完成參戰統計為6；加入日期採四位年份的本地短日期。長標題／名稱／控制可換行，手機勳章說明改為卡內展開，交易分頁用全寬圖及表，空公會／未公開交易提供對應操作。切分頁、篩選、週期及展開後保留鍵盤焦點，Escape關閉個人設定選單。資料及私隱預設不變；仍需真實瀏覽器視覺驗收。

## v103 閱讀層次與去模板化整理
保留首頁／Profile已認可背景及主版塊。Profile改為具體的對戰貢獻、所屬公會、參戰紀錄，移除口號、重複Guild record標籤及無資料的成長副區；有可比較紀錄才顯示變化。紀錄卡降低陰影與標題強度，場景卡保留重點。Guild保留任務入口／側欄，待命卡移除重複Missions按鈕只保留日程；操作面陰影收斂，段位／XP小字保持12px。資料、私隱及權限不變。

## v104 手機抽屜與Universe標籤
L星球名稱不再常駐；精確滑鼠hover或鍵盤focus才顯示。Missions/Guild Tasks改為完整場景標題、Close、分期選單、任務卡及獨立捲動區。Guild Season Rewards明確設定dialog／wrapper／pass滿寬滿高，移除舊440px窄框限制在手機的影響，獎勵階段獨立捲動、大寶箱置底，保留原素材／領獎規則。詳見docs/MOBILE-GUILD-SHEETS.md。

## v105 Battles／Calendar／Community／Crew
使用者已表示v104手機抽屜暫且正常，不再重做。此版整理Arena列表狀態及對應時間（香港UTC+8）、Calendar優先顯示當前公會已安排賽事、三個月示意節奏收進原生展開區。討論標題改為具體內容，列表以最後回覆時間顯示更新；公告頻道發文入口按權限顯示。手機Crew姓名旁可直接看所選期間成交額，其餘指標展開；無篩選結果可清除條件。保留主頁、原素材、任務／獎勵抽屜、賽制及財務計算。詳見docs/BATTLES-COMMUNITY-CRAFT.md。

## v106 1v1／1v1v1 每週公會戰
使用者要求單數公會時的三方戰完整設計及實裝。新共用引擎支援偶數配對、單數三方組、資格／近期對手／時段衝突、等待及原子批次。新對戰路徑 #/battle/matches（配對＋16情境），#/battle/match/sample-three-live（三方戰況）；新建立即時示範不會重置舊倒數或戰報。三隊沿用原Bunny／L／越南公會及母艦，手機窄條與桌面三隊版分開構圖。可明確設為目前示範對戰，連動首頁、Universe、My Guild、Calendar、Crew、Profile、交易貢獻及通知；可返回原1v1。
沿用最高有效交易量勝方與既有 weeklyMilestones，三隊合計只解鎖一次獎池；成員分配逐分守恆。第一名同分、零量、缺比分／成員歸屬、待核算會阻擋結算；第二名同分不妨礙唯一勝方。結算僅示範紀錄、不派真實USDT、不新增GP。Arena押注仍1v1，會檢查新每週賽事時段；TGE等待新已安排每週賽事完結。詳見docs/THREE-WAY-GUILD-BATTLES.md。


## v108 — restore approved 1v1; three-way concept only
User clarified original 1v1 was already accepted. v107 composition was a mistaken redesign; revert its entire UI/code/test change to exact v106 behavior. Cache keys bumped to108. Do not redesign or simplify the approved 1v1. For 1v1v1, user requests ONE image concept of a shallow triangular shared battlefield within existing card height; no new concept implementation authorized. Existing v106 three-way functionality is retained unchanged.


## v109 — standalone three-way concept review
User could not see the generated image in chat and requested it on Sites. Added /three-way-concept.html and linked it from /review.html, using the original generated image at assets/three-way-battle-concept.png. Concept-only provenance and non-live illustrative data stated. No changes to 1v1 or actual three-way functionality.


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
