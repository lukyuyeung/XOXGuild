# XOX Guild — production integration contract

This is an integration proposal accompanying the browser-local design prototype, not a deployed XOX backend. There is no real identity, membership, trade execution, custody, payout, team delivery, token conversion or public share service connected. Proposed route names below do not imply endpoints exist.

## Sources and precedence

- `rules-2.pdf`: **XOX 公會系統規則與技術需求整合版**, §§1–59.
- `rules-1.pdf`: **Phase 3：Guild Arena 完整功能規則**, §§1–36.
- `rules-3.pdf`: role/management supplement, parts I–IV.
- Preserve explicit user choices: Missions rail/drawer instead of Tasks navigation; approved interstellar art and six native-proportion emblems; Fleet Development and pair bonuses remain Building; optional real-asset Vault/manual allocation remain disabled.
- Season volume governs tiers despite the “14-Day” table heading. Platinum retention example (100M) conflicts with the tier table (25M): configuration must resolve this; the prototype follows the table and labels the discrepancy.
- Suggested promotion wait 24–72h, cooldowns, task targets/rewards, point multipliers and event schedules remain configurable examples. Initial Weekly earned GP has no formula in the supplied PDF; receive its platform-issued amount.

## Authority and transactions

1. Authenticated user ID is global across guilds; demo persona selectors are not authentication. Enforce one active membership and at most one leader/two deputies on the server.
2. All mutations require server-side permission checks, version checks, idempotency keys and an audit event. Hiding a button is not authorization. Audit operators, timestamps and roles must come from the session.
3. Accepting an Open challenge must atomically reserve both stakes and set one opponent. Reject duplicate/racing accepts. High-stake consent must refer to the reviewed terms/version.
4. Use a server clock, stable UTC timestamps and explicit window IDs. Missions use Hong Kong midnight/Monday boundaries. Store actual event time, not animation time. Reconnect returns state and missing event sequence.
5. Use integer minor units / fixed-precision decimals for GP, fees, payouts and share units. The prototype uses 2-decimal allocation with a stable largest-remainder method to conserve its sample pool; precision/rounding policy must be aligned across backend and clients.
6. A completed result is immutable. Corrections require linked compensating/reversed ledger entries, never deleting audit evidence or historical member contributions.
7. Publishing the design Site does not activate or publicly share any real Guild.

## Proposed read models

### Guild and membership

`Guild {id,name,description,announcement,rules,tags,social:{telegram,discord,x},cover:{preset|assetId,focal},emblem:{preset|approvedAssetId},tier,capacity,policy,requirements,seasonId,version}`

`Membership {guildId,userId,uid,role,status,joinedAt,departedAt,cooldownUntil,activityStatus,priority,permissions,titleId,metrics:{day,week,season},windowIds}`

- `status` (active/left/removed) is distinct from `activityStatus` (recent active/inactive).
- Removal preserves past valid volume and contributions. War contribution history includes departed members from that locked roster.
- Deputies may edit configured description/tags/announcement and approve/kick ordinary members; no rename, deputy appointment, leader transfer, distribution edits, core-rule edits or Vault fund operations.
- Social links are HTTPS on the intended official domains. Original image assets require durable object storage, ownership, validation and retention. The prototype uses IndexedDB only.
- Custom emblem request lifecycle: original → requested → production → preview → changes / approval → applied. Store immutable delivery revisions; only leader approval changes the active center mark. Rank frames remain a separate native-proportion layer.

### Contributions and rankings

`VolumeWindow {id,type,start,end,asOf,validVolume,netFees,activeMembers,achievedAt,rank,previousRank}`

`MemberContribution {guildId,userId,windowId,validVolume,share,taskPoints,tasksCompleted,battleId,rewardEstimate,status}`

- Main order: valid volume → net fee revenue → active members → earlier achievement → higher tier. Never multiply volume by GP/mission/tier benefits.
- Daily, 7D, Season and a specific battle are independent named snapshots. All shares in a table use the same denominator/window. Do not mix the prototype's independent historical fixtures into live totals.
- Weekly assigned match: normal/risk-eligible, recent 7D volume, no conflicting promotion/retention/cooldown, same tier/near volume and active count, avoid same opponent for 7 days.
- Promotion/retention candidate queues use the PDF's natural pairing and no-opponent paths; no fabricated complex Elo. A win/loss in a normal Weekly or Arena match does not itself change main tier/ranking.

### Arena and execution evidence

`ArenaBattle {id,challengerGuildId,opponentGuildId?,targetGuildId?,format,squadSize,duration,startMode,metric,scope,marketId,stakeGP,status,createdAt,expiresAt,startAt,endAt,settledAt,lineupLockAt,lineups,termsVersion,version}`

`ArenaSnapshot {battleId,userIds,memberNames,startRanks,positions,markTimestamp,marketCatalogVersion}`

`ScoreFrame {battleId,sequence,at,windowId,rows:[{guildId,userId,validVolume,netPnL,qualifiedTrades,qualified,qualificationEvidence}],netFeeRevenue}`

- Filter executions by battle window and market, risk exclusions and platform notional/per-member caps. Validate Qualified Trades minimum member volume and anti-fragmentation; no threshold was specified in the PDFs.
- PnL = realised + incremental unrealised at a common mark time − trading fees ± funding. Exclude deposits/transfers/referrals/airdrops/Guild rewards. Preserve negative member PnL in team score. Reward weights follow the PDF's positive-PnL/fallback rules.
- Whole Guild roster locks at start; immediate acceptance locks membership through countdown/live/settling. Scheduled squads lock at T−10m. Persist start-rank/member-name snapshots for Giant Slayer and historical attribution.
- Weekly countdown/live/settling status remains authoritative before scheduled start and after scheduled end until completion. Reject/expire unaccepted immediate requests involving a Weekly-blocked guild; cancel/refund conflicting accepted scheduled matches.
- Arena: 1/3/6/24h points 10/20/30/50, Best3 ×1.5. Repeat pair within 24h can settle money/stakes but earns no extra points/badge progress. Record season closure before awarding Season Champion.
- Public market catalog includes eligible K-Stocks only when supplied by XOX; the six current tickers are examples.

### Financial ledger

`Treasury {guildId,poolId,totalGP,availableGP,lockedGP,version}`

`LedgerEntry {id,guildId,poolId,type,status,amountAvailableDelta,totalDelta,balanceAfter,relatedBattleId?,sourceEventId,operator,at,reversalOf?}`

Types: `weekly_inflow`, `stake_lock`, `stake_unlock`, `stake_won`, `stake_lost`, `task_reward`, `voluntary_exit`, `kick_compensation`, `tge_distribution`, `admin_adjustment`. Status: pending/completed/reversed. Only show supported recorded events; do not fabricate historical rows. Non-battle membership/TGE records must not link to a nonexistent Arena battle.

`TreasuryUnitAttribution {guildId,poolId,userId,eventId,inflowContribution,navBefore,newUnits,unitsAfter}`

`PersonalReceipt {id,userId,originGuildId,originGuildName,source,battleId?,windowId?,GP,USDT,status,recordedAt,validatedAt?,claimedAt?,calculationSnapshot}`

- Personal ownership survives Guild change; archived GP is not transferred into the next Guild treasury or converted to its units. A receipt is globally unique, actor-owned and claimed at most once.
- Weekly platform-issued earned GP splits 75% direct personal /25% collective reserve for **both sides**, weighted by that guild's valid battle volume. Losing-side GP never implies a winner-only USDT payout. No valid volume means hold for resolution, not equal allocation.
- Mint attributable units at pre-inflow NAV. Total reserve includes available+locked; direct personal payouts are excluded. Losses lower NAV without burning units. A zero/undefined weight or zero-NAV recapitalization needs explicit platform policy.
- Exit = base claim × tenure ×0.8; ordinary kick = base × tenure ×1.2. Tenure factors: <7d .7, 7–30d .8,31–90d .9,91–180d .95,>180d1. Apply each once. Check available funds, active battle and pending settlements; cancel all departing units, debit only the actual claim. Preserve reason, operator, multiplier and before/after balances. Confirmed misconduct is handled by platform risk, without automatic normal compensation.
- Dashboard exposes total/available/locked/history, not all members' units/NAV. Own units, NAV and exit/kick estimates are private member views. Managers see the approved operational/audit data, not unrelated personal wallets.

### TGE campaign

`TgeCampaign {id,phase,openedAt,globalClearingStatus,snapshotId?,poolId,version}`

`TgeSnapshot {id,campaignId,at,reserve,locked:0,eligible:[{userId,units,joinedAt,tenure,weight}],totalWeight,payouts,distributedAt?}`

- Platform administration opens the campaign; the prototype leader control is explicitly a local platform-process simulation.
- Stop all new Arena challenges/acceptances/stakes; complete all active Weekly/Arena, rewards/stakes and exit/kick settlements, verify global locked balance zero.
- Existing settlement inflows can finish before snapshot. After snapshot, freeze relevant membership/units/reserve changes until distribution; prevent exit + TGE double entitlement.
- Snapshot active eligible members only; weight=units×tenure. Distribute 100% of the old reserve once, cancel corresponding old units and start a new Post-TGE pool. Zero eligible weight with positive reserve requires platform resolution.
- Already personal GP is excluded. There is no token exchange rate or token-claim transaction in this design.

### Missions, badges and notices

`Mission {id,period,windowId,scope,target,individualMinimum,reward,configVersion,qualifiers}` with member attribution and server validation. Include daily/weekly volume, active users, pairs, invites, platform events, consecutive activity, and Arena participation/win/squad/RWA/Best3/1M/Open completion. Do not create separate missions per battle. Keep historical recorded contributions after departure; claim eligibility can still require active membership.

`Honour {id,scope,seasonId?,condition,evidence,unlockedAt,displayed}`. Core/platform awards cannot be minted by managers. Custom titles require separate configured permissions. Season MVP, Lucky Draw and promotion honours require supplied verified records.

`Notification {id,userId,guildId,category,eventId,at,target:{battleId?,receiptId?,requestId?},readAt?}`. Threshold events are deduplicated and short games are throttled. Prototype expiry warning 2m / lead throttle5m are configurable examples. Retain read state per persona/user. Server pushes drive genuine new-message badges; local chat never pretends to receive live remote replies.

### Sharing and invitation

Generate canonical public/read-authorized Challenge/Live/Result cards. Result MVP uses a platform-approved method; prototype shows highest settled weight and lists ties together. Rematch prefills terms but requires fresh eligibility, lineup, consent and atomic stake acceptance. Comeback highlights require actual score history, not final-score inference.

Invitation codes must be server-issued/revocable and obey policy, capacity, one-membership and eligibility. The current code/link is a clearly labelled local example opening the example entry profile; it does not synchronize browser-local Guild data or bypass Invite Only.

## Explicit later phases / exclusions

- Building/configuration: Lucky Draw, Fee Pass, NFT display/ownership, custom pages, official events/exposure/KOL, monthly promotion events, quarterly championship concepts.
- Disabled: pooled real assets, deposits/withdrawals, custody, manual allocation/templates without platform activation, governance and fleet trading-pair bonuses.
- Arena §35 exclusion remains: betting, USDT stake, counteroffer, custom metrics, manual reward allocation, complex Elo/tournaments and per-battle missions.

## Acceptance before live activation

Use authenticated service tests for races/idempotence, double settlement, stale eligibility, risk filtering, timestamp/market boundaries, locked funds, zero weights, member privacy and campaign isolation. Validate UI on physical desktop/mobile browsers and touch gestures. The current environment has no callable supported browser tool; source/DOM/geometry checks are not screenshot-based visual acceptance.

## Source revision check

The latest GitHub root PDFs were rechecked against the fully read local copies using Git blob hashes:

| Source | Git blob |
| --- | --- |
| Guild Arena 完整功能規則.pdf | `497c2ad37f8b9b44134d15463c495acf72feaa18` |
| XOX 公會系統規則與技術需求整合版.pdf | `e53cb829139a834bb2e1019b17e2bde1254dc4c9` |
| XOX 公會長副會長權限.pdf | `c3ea017e1d8b3a3b3ef685c29cc150cbf739acaa` |

`lukyuyeung/XOXGuild` was rechecked through the connected GitHub reader. It contains the design/reference backup and browser-local frontend; the handoff explicitly says authenticated services, real trading/signing/membership/reward/chat delivery and credentials are not included. The separate XOX introduction deck was read as brand context, without copying its private financial projections into the product.

### Season checkpoint evidence

The browser's added `progress.checkpoints` is a local display adapter. Production must persist an immutable season-close ID, source season, verified valid volume, retained/promoted/relegated tier, policy/configuration version, opponent search history and probation origin season. Reject duplicate/stale close requests, unresolved battle/financial locks and unauthorized clients. Advance the season exactly once; next-season volume must come from its own server window rather than the previous total. No-opponent probation must be assessed at the following season's close, not extended automatically by resetting its origin. A promotion loss preserves earned volume; one failed retention battle enters probation and a second consecutive failure relegates once. Browser demo controls, editable quantities and 30-day example dates are never authoritative.

### Battle-linked execution bridge

The new trading view is a browser-local demonstration; do not expose its simulation/validation buttons in the production client. Production needs the DEX account/execution API plus a server-owned battle association. An execution event should carry immutable execution ID, account/member/Guild IDs at fill time, symbol, side, fill quantity/price/notional, actual fee/funding provenance, UTC filledAt, battle and scoring-window IDs, qualification policy version, pending/included/excluded status, reason code and monotonically increasing score sequence. Validate membership/locked lineup, eligible markets, risk policy and time windows on the server. Client-provided amounts, qualification, fills or score deltas are never authoritative.

Idempotency is required both at submission and score projection. A fill made inside the window may finish validation during settling; finalized results must not be silently mutated. One fill's battle attribution must respect Weekly/Arena scheduling conflicts; do not attach it to every visible sample match. PnL requires real incremental position/mark snapshots including fees/funding, not the local fee-only illustration. Scores, personal contributions, milestone pool and execution statuses must come from one versioned read model across home, workspace and battle detail. Reconnect returns missing event sequences without resetting countdowns or replaying credits. Use explicit authenticated return links and preserve selected battle/symbol when moving into the real trading interface. Provide the actual account connection, available margin, open-order/position, reduce-only/close and order-risk controls through the DEX integration; none is implemented by the fixed-mark sample ticket.

### Member impact and participation recognition

Provide a server read model keyed by battle/member/scoring sequence: valid volume and Guild share, counted participants and roster snapshot, current qualification state, and an optional previous completed comparable-battle reference. Compare only matching formats/durations/metrics/market scopes and eligible member snapshots. Missing/zero baselines must not imply a growth percentage; do not substitute another member's history or mix live and finalized results. Weekly comparison snapshots must be finalized, not simply a client timer expiry; the browser's explicit archived sample snapshot is not a production finalization mechanism.

Personal participation footprints are separate from official achievements, GP, payouts, rankings and fee/market bonuses. Award/revoke them from qualified evidence with stable battle/member/code IDs and retain their provenance. Reflect score reversals without silently retaining invalid recognition. Member-private details and comparisons require authenticated access; aggregate participation is not online presence. Existing mission progress consumes each eligible execution once in its authoritative UTC+8 window. Team-goal achievement, individual reward minimum, platform verification and actual claiming remain distinct states. A delayed read-model projection must be replayable without duplicate task progress or reward receipts.

## Product upgrade adapter contracts

- Quick Challenge preset: whole Guild, volume metric, all supported markets, 3 hours, zero GP stake. Server must validate caller authority, both Guild gates, time conflicts and explicit terms consent. Opponent acceptance is independently authorized; only then set the 60-second countdown. Replace browser form tickets with server-scoped idempotency keys.
- Personal collectible badges are separate from official Arena medals and Guild ranks. Server must attest counted contributions, completion, mission validation, comparable battle windows and closed-season participation. Store first qualifying event time, unique member/badge awards and a single equipped badge. No automatic financial side effects.
- Personal points landing aggregates only the viewer's claimed/available personal GP receipts, never reserve NAV or share units. Airdrop eligibility and conversion remain unpublished until official configuration is supplied.
- Flagship Studio material/module selections are presentation studies only. Disabled Building actions must not invoke purchases, spend volume or enable trading-pair bonuses.

## Guild growth concept authority

Guild XP and spendable GP are different resources. Validate mission-window/source IDs and battle executions once, cap XP under approved economics, and maintain a permanent XP ledger with season-scoped attribution. A chest requires BOTH personal and aggregate Guild contribution plus current membership; award once per season/member/tier. Roll on the server using an approved reward table and budget reservation, atomically persist inventory and claim before returning the result; client rolls are non-authoritative. Define voucher utility/redemption separately before enabling it.

A member must explicitly confirm donating personal GP to the development fund. Deduct personal GP and credit shared GP atomically with an idempotency key. Skill research requires manager authorization, current Guild Level, expected skill revision and enough shared GP; debit and upgrade in one transaction. Never reduce Guild XP, rank volume, legacy reserve NAV or TGE units. Existing GP conversion/migration is not specified by this prototype and must not be inferred.

Seasonal Pass v2 supersedes XP-based chest eligibility: use confirmed PERSONAL and COLLECTIVE seasonal trading volume for levels 1–99, not Guild XP or task completion. Publish which volume sources qualify. Deduplicate raw executions against settled snapshots; only count executions inside the current season. Use a separate immutable claim namespace from older six-chest awards. Rarity upgrades, random rolls and guaranteed milestone bonuses must be computed server-side and persisted with one atomic inventory update and idempotent claim; never let the reveal animation request another roll. Show approved odds and reserve budgets for all multipliers and guaranteed rewards.

Pass v3 correction: personal and Guild routes have INDEPENDENT volume gates. Award identity is (season, member, lane, level); Guild-route eligibility does not impose a personal volume threshold. Publish membership/season entitlement rules. Old combined claims should be migrated/read as personal-route claims without a second payout. Atomically persist each new lane-specific outcome and inventory once. Animation frames, skipping and replay must never trigger reward/rarity rolls. Personal executions can contribute to collective volume without introducing cross-lane gating.

Journey polish: public ranking records must link to stable public Guild IDs. A leaderboard fixture does not imply an admission policy, requirements or permission to apply; unpublished admission configuration must remain unavailable. Member-workspace resolution must use authenticated UID membership on the server, never client-selected demo identities. Existing created-Guild selection and explicit demo context remain separate. Reward-summary counts are read-only, independently sourced (Pass eligibility / receipt availability / mission claims); clicking a summary is navigation, not an award operation.

Universe war-room feed: bind public battle IDs to two Guild IDs and their community IDs, canonical valid volumes, unlocked pool/currency, state and UTC start/end times. Publish membership-safe public names/emblems only. Aggregate active-war counts per community; a Guild battle does not imply all Guilds of that community are fighting. Effects are presentation, never execution proof. The current adapter displays the single available featured demo battle; replace the adapter with an authenticated public feed/WebSocket before claiming all-platform live coverage. Keep score validation, settlement and reward ledgers server-authoritative. Do not reuse a changed demo opponent label to rewrite immutable historical reports.

## Weekly two/three-Guild matches
Frontend contract in guild-match-core.js supports exactly 2 or 3 unique Guild IDs. The backend must own queue eligibility, pool/region policy, recent-opponent avoidance, assignments, start/end timestamps, participant roster eligibility, validated volume, pending evidence and immutable result revisions. An odd compatible queue may form a triple; every pair within it must satisfy eligibility. Incompatible Guilds wait rather than receive a 1v0 or cross-tier match.

Use the existing weekly prize milestones once on combined validated volume. Highest volume wins; winner-member attribution must reconcile with its team volume before settlement. Top ties/all-zero/missing evidence remain unresolved until an approved authoritative result exists; do not fabricate a tie-break or second/third split. Integer-cent largest-remainder allocation conserves the full pool. Settlement, immutable frozen score/roster snapshot, per-member receipts and payout scheduling require one server transaction and idempotency key; the browser demo's paid:false records are never payment authority.

Included executions are scoped by match ID, source Guild group, member, scoring window and eligibility; deduplicate immutable execution IDs and prevent changes after cancellation/final settlement. Import source revisions or already-counted execution IDs explicitly if backend snapshots include executions, otherwise frontend base-snapshot projection would double count them. Check weekly assignments against Arena time conflicts and TGE readiness. Never trust client manager roles, queue flags, totals, outcome, cents or the browser's optimistic revision token for production authorization.
