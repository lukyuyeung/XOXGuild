# XOX visual unification prompt — implementation brief

Act as the product art director and interface designer for the existing XOX Guild prototype. Complete the visual integration across Home/Explore, My Guild, Guild Battle and the independent two-route Seasonal Pass. Preserve working interaction and resource rules. Build the final interface rather than another standalone marketing mockup.

## Art direction

A calm premium interstellar trading community. Midnight navy provides space, brushed titanium defines functional surfaces, ice blue identifies interaction, muted champagne marks rewards and milestones. Existing approved metallic emblems, native-proportion flagships, soft Guild covers and Universe art are the visual anchors. Keep the atmosphere soft and layered. Remove the competing bright-blue, turquoise, purple and gold UI treatments around them. Do not add new decorative frames, emojis, giant empty cards, excessive glow or more navigation.

## Shared visual grammar

- Canvas #09131f; surface #102131; raised #172d3f; fine border #344c60. Text #e4edf3, secondary #adc0cf, auxiliary #90a9bb. Interactive ice #b1d4e3. Reward champagne #d7c297. Preserve rank-specific colours and semantic live/error states.
- Inter/system CJK sans throughout. Page title 32px desktop / 26px mobile; section 20/18; card title 15/14; body 13/14 with 1.65 line height; labels 11px. Tabular figures for numbers. One prize treatment: small silver caption, 32px ice-blue amount, proportionate currency. No serif headlines or stylized UI numerals.
- Spacing rhythm 4/8/12/16/24/32. Main surfaces 12px radius, internal controls 8px. Hairline borders rather than luminous outlines. Main section separation 24px desktop / 20px mobile. Surface padding 20px desktop / 16px mobile.
- Primary action: muted steel-blue gradient, pale lettering and a restrained edge. Secondary: dark transparent surface with the same geometry. One clear selected-tab treatment. Desktop controls at least 40px; mobile actions 44px. Use text and structure, not colour alone, for states.
- One content edge: Home hero, battle, Explore and footer align. My Guild identity, notice, content and Missions follow a shared grid. Keep the Universe camera and banner heights stable. Do not change calibrated ship/ID/flag geometry or assembled emblem coordinates.

## Page application

Home: Trade Together remains the message; retain interactive Universe. Give Explore and ranking a shared material and compact, readable cards. Keep reward amount in the middle of the contest.
My Guild: identity -> notice -> current battle -> concise personal participation. Right Missions shares top alignment, uses the same surface and typography. Permanent Level stays outside Season Rewards. Keep five primary tabs.
Battle: cinematic artwork is the main composition. Consistent identity sizes, prize, timer and volume typography in Home, My Guild and details. Do not replace the contest with a new visual theme or cover the data with effects.
Pass: personal and Guild routes remain independent. One integrated dual-lane surface with a central level spine; ice blue left, champagne right. Use the same font and card geometry as the rest of the product. Every fifth level is distinguishable without louder framing. Keep all 99 levels, individual claim ownership and historical inventory.

## Self-review / acceptance

1. No bare `header` selector may apply navigation sizing to a component header.
2. Core page titles, controls, tabs, surfaces and prizes use shared tokens, including responsive states.
3. No ship image or emblem gets a new non-native aspect ratio; no reward calculation, balance, eligibility or ranking changes.
4. Long Guild names and four-language copy can wrap without pushing content beyond its grid. Flex/grid children have min-width:0 where needed.
5. At 390/768/1440 widths, structure has explicit appropriate breakpoints and mobile controls are 44px. Validate actual pixels if browser control is available; otherwise report that limit and still complete implementation/state/stylesheet checks.
6. No new features. No promised Seedance-quality transformation: current opening remains a prototype until suitable video assets arrive.
7. Record concrete defects found and corrections, run relevant regression checks, and publish the revised Site.

## Implemented self-review findings

- Scoped the navigation's bare `header` rules in both base and responsive styles to `.site-header`. Component headers (Pass, ecosystem intro, opening dialog) no longer inherit navigation height, background or padding.
- Global navigation previously kept Explore selected on other pages. Selection and `aria-current` now follow the actual route.
- Applied the page marker BEFORE mounting the interactive Universe so its first size measurement uses the finished hero geometry.
- Standardized the contest emblem's grid column together with its visible size; a larger emblem cannot spill into the name column.
- Compact-phone Create Guild becomes a labelled 44px plus action, retaining accessibility and function while leaving room for language, Demo and notifications.
- Kept Missions' existing 900px drawer breakpoint and the calibrated flagship/emblem coordinate systems.
- All new visual work is isolated in `visual-system.css`; `visual-system.js` only marks pages and navigation, without awarding or altering ledger values.
