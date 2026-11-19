# Home focus strip — approved dual-Guild version

Primary action: open the featured Guild Battle. Phone/tablet uses the accepted v93 review design; desktop retains its independent full battle scene.

The 62px strip uses a 12px match label and 13px names/countdown, with 40px ship viewports to preserve the available text width. It contains, left to right: Guild name, its original representative ship, central status/countdown, the opposing original ship, opposing Guild name. L Alpha uses carrier-neutral.png mirrored inward; Bunny Warriors HK uses carrier-bunny.png facing inward. Native proportions are preserved with explicit dimensions and object-fit:contain. The complete strip remains one labelled link. Long names have two-line clamping, full title text and complete names in the link's accessible label.

Reuse battle-b-background.png, a continuous planet-horizon crop with navy text protection, ice-blue illumination behind both ships and a restrained champagne edge. Glow fades in once over .9s and remains static; reduced motion disables the fade. No hue cycling, permanent flashing, prize mini-dashboard or extra utility bar.

Names, end timestamp and state read the canonical lwWar() demo feed. The existing one-second mfRefresh() updates the countdown, names and validation state; initial markup uses the correct state immediately. Expiry clamps the countdown at zero. No score, GP, order, fee, prize or ledger math changes. Demo provenance stays visible; no live backend is implied.

Phone recommendation details remove repeated 14-day/VIP metadata while retaining the demo persona. Desktop metadata remains available. Member/rank and recommendation captions use 12px in the existing mobile homepage rules. Eligibility explanations remain visible, with the original three recommendations, covers, admission logic and Explorer link.

Reuse the official logo separator and personal reward launcher. Do not change desktop composition or introduce new art.

Functional verification: existing mobile-home, desktop-home/resize and single-pass regressions, plus full-script home-compact-battle coverage for canonical identities, four locales, five-second countdown advance, expiry/validation, long-name escaping and immutable ledgers. CSS syntax parsing and source checks are separate from visual QA. Managed Sites preview still lacks cua_repl.js; no screenshot/device/pixel acceptance is claimed.
