# XOX skills-based review — 2026-11-12

Scope: source review plus rendered DOM checks for home, Explore, Create 1/2, My Guild overview, Arena quick challenge, Season Rewards, Battle and Rankings. Applied frontend-design, responsive-design and freshly fetched Vercel web-interface guidelines. No live pixel inspection: the live domain remains unavailable to the browser environment. No UI changes or deployment in this review.

## Prioritized changes

1. Mobile homepage readability (`dist/mobile-first-home.css:16`, final mobile discovery overrides). Eligibility text is 9px and metadata reaches 8px. Remove redundant captions before increasing meaningful status text to 12–13px. Allow necessary vertical space instead of forcing every phone height to fit a single screen. Preserve the three compact recommendations and compact Universe.
2. Recommendations (`dist/mobile-first-home.js:4` and `:5`). Current score is eligibility (100) plus available capacity (10), based on demo profiles. This is not a personalized trading-fit engine. Introduce transparent recommendation reasons for eligibility, language and trading-volume suitability using actual connected data when available; do not imply an existing live integration.
3. Homepage message (`dist/desktop-home.js:3`). Desktop introduction explains shared rewards but does not explicitly name XOX Points. Clarify this once in existing explanatory copy, without reintroducing the removed Earn Points button or three-step banner.
4. Season Rewards (`dist/season-pass-ui.js:10`). Keep independent 99-level personal/Guild routes. Default the view near each route's next claimable reward, with claimable count and remaining valid volume. Keep chapter navigation and full historical access. Render fewer offscreen stages only if focus and jump behavior remain correct. Rendered DOM contains 231 buttons; this is not a claim that all are visible simultaneously. Legacy Points/Rewards headings are inside closed details and must not be reported as visible duplicated sections.
5. Profile (`dist/trader-profile.css`). Mobile uses a 365px minimum-width trading table and 8–10px metadata. Prefer a compact position list on narrow phones (pair/side, time, PnL) with tap-to-expand trade details. Preserve the full desktop table and honour badge descriptions/dates. Verify privacy for each field independently of layout.
6. Chat/mobile controls (`dist/chat.css:6`). Composer column is 34px; inspect the final send-button hit area before claiming accessibility compliance. Give actions a 44px target without enlarging the icon. Existing safe-area and keyboard-offset handling should be preserved and tested with Missions and creation footer.
7. Image stability (all sampled routes). Every sampled img lacks width/height attributes, including 31 on home and 42 on Create 2. CSS may already reserve space, so this does not prove visible layout shift. Set intrinsic dimensions where appropriate and preserve object-fit/approved emblem geometry; verify asset loading and offscreen lazy loading.
8. Hierarchy and styling. Retain the existing visual-direction tokens, native emblem ratios, covers and ships. Reduce tiny tracked eyebrow labels. Keep one dominant scene per screen; use aligned quiet surfaces for operational data. Inspect the existing 39 stylesheet cascade before adding overrides.

## Positive checks and limitations

- All sampled textless buttons have accessible labels.
- No unlabelled visible form inputs were found by this bounded check. Hidden state inputs are excluded from accessibility findings.
- Desktop and phone home already have separate compositions; preserve this.
- Closed details and hidden states need real browser interaction review; DOM counts alone do not establish visual density.
- Next screenshot coverage: 360/390/430px phones, 768px tablet, 1440px desktop, all locales, long names, empty and populated states, soft keyboard and reduced motion. Do not claim a score or visual pass before this evidence exists.
