# XOX surface composition — 2026-11-13

Primary action: every page should make its next task legible, without repeating the same framed navy card for every level of information. Preserve the approved Home, Guild cover identities, flagships, emblems, six-market research modules and chest art.

## Shared materials and roles

- Scene entrances: original battle-standby.png for missions, original orbital harbour and original chest atlas for Guild rewards. Readable labels stay live text. No new logo, community identity, currency or scoring mechanic.
- Waiting scenes: battle-standby.png for the unassigned Guild Battle; a restrained horizon crop supplies context. Compact composition, no invented opponent or timer. Other empty states use a quieter transparent horizon with the existing factual copy/actions.
- Announcements: a thin warm notice strip integrated into the page, with a single left rule. Show escaped full content directly, preserving line breaks and authorized editing. Omit the repeated Leader Announcement label and Expand/Collapse control.
- Data panels: midnight #07121d and charcoal navy #0b1722, titanium #526779 edge light, ivory #e4edf3, ice #b1d4e3. A very subdued existing star field supplies depth; text-protection masks cover the reading region. Do not put ships behind tables or charts.
- Inset summaries: brushed titanium-grey light across the upper edge; darker than the scene entrances. Keep financial figures tabular and retain semantic status colours.
- Repeated rows: transparent surfaces and shared fine separators, rather than another rounded box around every item. Existing selected, disabled and severity states remain visible.

Headlines remain Manrope; operational text remains Inter. Existing font sizes and narrow-screen readability corrections are preserved. Mobile and desktop keep their own layouts: the utility entrances remain compact and 44px+ touchable; desktop Missions/Guild Rewards stay aligned in the right utility area. Research keeps its full-width exception. No extra permanent bottom bar.

## Application map

My Guild: utility entrances, leader notice, no-battle state, Missions sidebar and Guild-pass header; existing Guild banner/art untouched.

Guild Vault: strategy and follow records use quiet rows; account summaries and detail panels use the two data materials. Charts and risk/state colours remain unchanged.

Arena/Battles: forms, records and account summaries use data/inset materials. Actual battle scenes, effects, scoring and authored backgrounds remain unchanged.

Community/Crew/Notifications: topics, lists and message surfaces use quiet dividers and restrained material; empty community states remain factual. No new chat messages or publications.

Rewards/Settlement: existing personal scenic popup remains intact. Guild header and reward entrances share supply-dock artwork; ledgers/receipts remain quiet and numerical.

Research/Settings/Create/Profile/Rankings: use neutral materials behind controls and statistics; preserve original market modules, skins, covers, podium identity, figures, diagrams and previews.

## Implementation and acceptance

The explicit selector registry in surface-materials.js assigns a surface role only to reviewed existing containers. Role styling lives in surface-materials.css. Authored scenes and cover-bearing hero panels are excluded from the generic panel fallback. Register child lists rather than inserting decorative DOM or new buttons. Apply after existing renders and generic dialog rendering; no timers, account/storage writes, URL changes or financial changes.

The registry is a source-based whole-product pass, not pixel certification. Verify markup across representative routes, four languages, active/empty states, popup navigation, and unchanged ledgers. Run the existing functional suites for affected flows. Managed Sites browser QA remains unavailable without cua_repl.js; do not improvise another control path or claim screenshots/visual acceptance.
