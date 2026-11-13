# Home-to-Guild craft review

## Observed gaps before implementation
- The permanent skill page still used three unrelated fee/perk cards, not the approved market -> industry -> stock tree.
- Guild Level was an XP readout in Overview, absent from public Guild identity.
- The bell navigated to a complete page.
- Five primary tabs still included Rewards, while the agreed sidebar placement was absent.
- Copy Trading had not been renamed Guild Vault; no persistent Guild discussion surface existed.

## Corrections
The fixed prompt in docs/prompts/XOX-HOME-ART-DIRECTION.md is now referenced by AGENTS.md. Original covers/ships/crests/chests and shared Manrope/Inter roles remain authoritative. The new transparent Guild Level plate atlas is an original generated asset; live numbers are overlaid on native square sprite cells with measured center offsets, never stretched artwork. Its original is in the connected Drive material folder.

The primary IA is Overview / Battles / Guild Vault / Community. Missions and the single-lane Guild pass share a desktop rail, with inline phone utility entries. Duplicate reward counters moved into the closed extras disclosure. Existing Crew routes remain compatible; Community opens the new forum view and still exposes Crew/honours.

The permanent research tree uses explicit parent, Guild Level, GP, role and revision gates. Spending GP does not change XP. Already researched nodes cannot be replaced or refunded. Demo gates/costs are labelled; one explicit demonstration tool can add sample XP/GP. Raw orders, fee calculation, valid volume, pool thresholds and settlement math are untouched. The proposed scoring bonus remains unconfigured.

Guild Vault retains the existing strategy/following authority and clearly says it is not a shared deposit pool. Forum threads/replies/pins/read cursors are Guild-scoped browser-local data; no messages are sent externally. Notification actions reuse the original notice authority and archived-receipt handler. Opening the tray does not mark everything read.

## Verification boundaries
Functional checks cover the four-language IA, original Guild covers, public levels, notifications/focus/read state, market research permanence, parent/level/GP/role/stale/storage errors, forum posting/replies/pins/unread and isolated Guild Vault behavior. Existing public, Crew, community hull/swipe and reward tests cover their current interfaces.

The old journey-polish public-profile assertion still targets a screen superseded before this change (see MY-GUILD-REFINEMENT.md). Its Overview hierarchy assertion was updated for the approved right-rail layout. Current public-guild tests are the public-profile authority.

Managed preview has no cua_repl.js relay in this checkout. No new browser path was improvised; no screenshot/pixel pass or numerical design score is claimed. Typography, art proportions and interaction structure were reviewed in source and functional DOM checks; live visual alignment still needs browser inspection.
