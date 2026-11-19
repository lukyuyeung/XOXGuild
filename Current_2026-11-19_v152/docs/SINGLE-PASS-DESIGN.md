# Single-lane reward pass

Primary action: open an earned chest. Personal trading rewards belong on Home, Guild collective rewards in My Guild. Permanent Guild XP and rank stay outside the pass.

Materials: midnight #09131f, titanium #526779, ivory #e4edf3, secondary #adc0cf, ice #b1d4e3, champagne #d7c297. Use existing Manrope display / Inter operational text. Original six-chest atlas and opening frames only; no generated replacement logos or chest art. Personal entry, header and chest dock use community-orbital-harbor.png with navy text masks and restrained champagne illumination. The personal Backpack button and full-page inventory section are withheld; account voucher records are preserved. Guild GP/donation inventory is unchanged.

Desktop: Home uses a 340px right sidebar from 1180px, with hero, featured battle and discovery in the left column. A bounded single-lane panel scrolls its first nine rows; the tenth chest sits in a non-scrolling lower dock. The large chest is the signature; quiet rows share a fine progress spine. No heavy golden frame on every row.

Phone and smaller desktop: a compact personal progress launcher opens a native personal rewards popup above the current page, with a persistent text Close button. Opening leaves the route and homepage DOM intact. Closing restores the original scroll position, inline styles and launcher focus. Legacy #/rewards deep links open the popup over Home. The panel's header and large chest remain outside its scroll region and respect safe areas. The full-route inspector, rules, demo controls and chest reveal remain separate native dialogs above the personal popup; closing them returns to the underlying pass. Personal claims and sample changes refresh only the pass/sidebar/launcher, retaining the homepage. Guild rewards use the same component within My Guild; details and GP inventory stay secondary.

Chapters: ten slots per chapter (1–10, 11–20, etc.; final 91–99 has nine). Default to first unfinished chapter. Advance only after every chest in the chapter is claimed, so no earned chest is stranded. Footer always shows that chapter's large chest, even while its list scrolls. A separate full-route inspector lets users view any chapter without changing the active reward panel. No duplicated tenth row.

Rules: keep existing demo trading-volume thresholds, rarity odds and Guild GP accounting. Personal draws now give buffer/fee/credit voucher examples, stored per demo account rather than Guild. Newly submitted demo trades carry account and season tags; only included trades count, deduplicated across Guild groups. Legacy untagged orders are not attributed to arbitrary accounts. Never equate a profile's 14-day volume with seasonal volume. Existing personal legacy rewards remain in historical records; do not reissue them. All claims persist before animation with rollback on quota failure. No real voucher redemption or live DEX feed is implied.

Critique before build: the illustrative gold frame and repeated raised cards would overwhelm a narrow sidebar. Reduce them to corner detail on the overall surface, a single spine and a stronger next-major-chest dock. Keep financial text at 12–14px on narrow widgets, 44px touch targets; do not shrink the atlas geometry.

Verification: existing functional and CSS regressions plus new chapter, account-isolation and claim tests. Managed preview relay is absent; do not claim screenshot/pixel verification.


## Popup acceptance
The independent #sr-personal-dialog freezes the background body at the captured offset, compensates for the removed scrollbar and restores the exact prior body style on Close/Escape/backdrop dismissal. Route navigation cleans up the lock. Only the reward list normally scrolls; short-height viewports may scroll the popup content while keeping Close visible. Native dialog semantics supply focus containment; focus returns to the launcher. Focus trapping and actual device geometry require supported browser QA.

Regression: personal-rewards-popup.cjs covers unchanged route/DOM on entry, retained scroll/style/focus, nested inspector, demo and claim return, no Guild ledger changes, Escape, navigation cleanup and all four locales. Existing single-pass and research-bridge tests now scope reward assertions to the active personal popup rather than the hidden background sidebar. Financial logic and claims remain unchanged.
