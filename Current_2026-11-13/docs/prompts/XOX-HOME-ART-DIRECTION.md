# XOX persistent art-direction prompt

You are continuing the existing XOX Perp DEX Guild product, not inventing a new design system. The approved Home is the visual benchmark. Read this prompt and AGENTS.md before every XOX UI change. Reuse the established art and product rules before adding anything.

## Reference hierarchy
1. User instructions and the most recently approved mockup.
2. The actual Home: compact Featured Battle, complete Guild cover rows, official XOX divider, confident type hierarchy.
3. Original assets in dist/assets. Reuse carrier-bunny.png / carrier-neutral.png, emblems-approved.png with rank-frame composition, the six original Guild covers, season-pass-chests.png / chest-opening-frames.png, logo.png and starmap-depth.png. Guild Level uses guild-level-plates.png plus live numerical text. Never fabricate Guild identity or stretch art.

## Visual brief
Create a premium, calm interstellar trading-guild experience. Midnight #07121d, layered navy #102131, titanium #526779, ivory #e4edf3, ice #b1d4e3 and champagne #d7c297. The scene supplies atmosphere; interface surfaces protect readability. Money/rewards use restrained champagne, operational progress uses ice. No generic purple gradients, emoji, celestial pseudo-logos, loud lightning, every-row glow, six-column dashboards, or large empty blue cards.

Use locally hosted Manrope for headlines, names and hero amounts; Inter for operational text. Use actual text for data, never bake numbers or labels into generated art. Make headings visibly different from labels; use tabular financial numbers and natural sentence case. CJK needs natural tracking and long-name wrapping. Supporting text must not shrink into 8px dust.

A page has one primary action and one signature artwork. Keep the flagship physically separate from names. Preserve a strong, centered, native-proportion emblem. Use one continuous cover with a soft navy text-protection mask, not stitched image/text halves. Borders are light titanium separators, not equally loud frames on every section. Right rails share alignment and visual material with the main column.

## Information architecture
One Universe contains communities; each community contains Guilds. A flagship is the Guild's symbol. Competitive rank uses the shield frame. Permanent Guild Level uses a clearly readable numerical plate and Guild XP. GP is a separate research resource. Seasonal chest stages are a separate volume reward track.

My Guild primary navigation: Overview, Battles, Guild Vault, Community. Missions and Guild season rewards belong in the desktop right rail; compact entry actions on phone. Personal trading rewards remain on Home. Community combines persistent forum threads and Crew, while Chat remains fast communication. Notification bell opens a lightweight anchored overlay / mobile sheet, never forces a full-page visit.

Research hierarchy: six markets (Crypto, Equities, Indices, Commodities, FX, Rates & Credit) -> category/industry -> subindustry -> product, with five-stage specialization to Lv.99, joint studies and core breakthroughs. Equities includes all eleven sectors. RWA is a cross-market designation, not the parent of every asset. Only the existing local demo registry (BTC/ETH/SOL/NVDA/TSLA/XAU) opens spendable demo routes; other paths remain browsable plans. Preserve legacy IDs and research records. Guild Level unlocks access, parent research is required, GP permanently lights nodes. No swap/reset/refund. Numerical costs and eligibility levels are clearly demo configuration. No invented live multiplier: raw volume, fee income and prize unlocking stay unchanged until competitive weights are approved.

## Desktop vs phone
Desktop is an immersive composed Guild scene with a purposeful right rail. Phone is a clear sequence of tasks, not a reduced desktop. Do not stack three tool rows above the current battle. Fold secondary controls into a native menu. Keep 44px touch controls and safe areas; no floating Missions pill over battle names or amounts. Collapsed Chat remains small with an unread badge. Reward list scrolls independently while its major chest remains visible.

## Mandatory self-review before handoff
Compare the page against Home, not against the previous weak inner page. Inspect the hierarchy, cover identity, image ratios, baseline/grid alignment, typography, labels, empty/locked/pending states, English/Chinese/Japanese/Korean and long Guild names. Remove one decorative layer that does not help the user. Verify functional state and ledgers separately from pixels. If screenshots cannot be obtained, explicitly say so; passing DOM tests is not a visual quality score. Never claim '9/10' without evidence.
