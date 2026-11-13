# Single-lane reward pass

Primary action: open an earned chest. Personal trading rewards belong on Home, Guild collective rewards in My Guild. Permanent Guild XP and rank stay outside the pass.

Materials: midnight #09131f, titanium #526779, ivory #e4edf3, secondary #adc0cf, ice #b1d4e3, champagne #d7c297. Use existing Manrope display / Inter operational text. Original six-chest atlas and opening frames only; no generated replacement logos or chest art.

Desktop: Home uses a 340px right sidebar from 1180px, with hero, featured battle and discovery in the left column. A bounded single-lane panel scrolls its first nine rows; the tenth chest sits in a non-scrolling lower dock. The large chest is the signature; quiet rows share a fine progress spine. No heavy golden frame on every row.

Phone and smaller desktop: a compact personal progress launcher opens a dedicated rewards panel with a Home back link. The panel's header and large chest remain outside its scroll region and respect safe areas. The full-route inspector uses an accessible modal with a visible close control. Guild rewards use the same component within My Guild; details and GP inventory stay secondary.

Chapters: ten slots per chapter (1–10, 11–20, etc.; final 91–99 has nine). Default to first unfinished chapter. Advance only after every chest in the chapter is claimed, so no earned chest is stranded. Footer always shows that chapter's large chest, even while its list scrolls. A separate full-route inspector lets users view any chapter without changing the active reward panel. No duplicated tenth row.

Rules: keep existing demo trading-volume thresholds, rarity odds and Guild GP accounting. Personal draws now give buffer/fee/credit voucher examples, stored per demo account rather than Guild. Newly submitted demo trades carry account and season tags; only included trades count, deduplicated across Guild groups. Legacy untagged orders are not attributed to arbitrary accounts. Never equate a profile's 14-day volume with seasonal volume. Existing personal legacy rewards remain in historical records; do not reissue them. All claims persist before animation with rollback on quota failure. No real voucher redemption or live DEX feed is implied.

Critique before build: the illustrative gold frame and repeated raised cards would overwhelm a narrow sidebar. Reduce them to corner detail on the overall surface, a single spine and a stronger next-major-chest dock. Keep financial text at 12–14px on narrow widgets, 44px touch targets; do not shrink the atlas geometry.

Verification: existing functional and CSS regressions plus new chapter, account-isolation and claim tests. Managed preview relay is absent; do not claim screenshot/pixel verification.
