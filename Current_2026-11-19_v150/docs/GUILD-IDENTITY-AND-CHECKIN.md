# v118 — Demo navigation, immediate check-in XP, consistent Guild badge

User reports Demo skills leading to creation, asks check-in to earn Guild XP immediately without manual verification, removes XP total from public Profile and fixes Guild Level/XP badge position beside Guild name.

- Harden Demo links: build preview route from true preview base and force preview=1; explicitly handle normal clicks, including opening from creation/no-membership/owned-Guild contexts. No Guild creation or data reset.
- Local check-in is directly observable. Complete, mark checked and add the existing20XP exactly once per member/day immediately. Seven-day consistency completes automatically at its existing threshold and adds80XP once per week. Existing GP mission rewards become available receipts; claiming remains separate. Trading/Arena validity stays source-validated. Persist ops and growth together with rollback on either storage failure.
- Reuse one name-and-level composition. The native Level plate follows the Guild name on its right in My Guild, public Guild, discovery/ranking, Universe and Guild identity on a personal Profile. Unknown level stays unknown. Preserve name escaping, native badge ratio, long names and mobile. Do not attach a Guild badge to a person's name.
- Remove public Profile XP total and the duplicate badge in the honours card. Keep honours/results/milestones. Private growth/skills may show XP progress as operational information; the identity badge appears beside the Guild name only.
- Home assets/style, approved battle composition, raw volume/fees/rewards arithmetic and existing data remain. Check-in is local demo, no backend claim.

Tests: actual Demo menu clicks (not just direct route), no-created/owned/creation contexts, idempotent day/member/week XP, storage rollback, immediate UI/Level/skill-budget refresh, four languages, badge parent/order and public XP exclusion. Browser tools absent; DOM tests cannot certify pixels.

Verification completed: new `test:guild-identity` covers actual Demo menu clicks, no-created/creation/owned contexts, daily/member idempotency, seven-day auto-credit, second-write rollback, old local-check migration, public XP removal and badge structure across4 locales/3 widths. Existing Guild development, Home, Profile/public Guild, sheets/layout and Vietnam/Universe hull suites pass. Shared CSS parses; JS syntax and whitespace checks pass. Browser screenshot/pixel QA unavailable.
