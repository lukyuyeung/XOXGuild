# XOX design and review workflow

Apply these installed skills to all UI work in this repository. Read their SKILL.md before first use in a session:

- `/home/agent/.agents/skills/frontend-design/SKILL.md`: art direction, hierarchy and deliberate composition.
- `/home/agent/.agents/skills/responsive-design/SKILL.md`: independent mobile and desktop compositions, touch and responsive media.
- `/home/agent/.agents/skills/web-design-guidelines/SKILL.md`: fetch its latest upstream guidelines before code reviews.
- `/home/agent/.agents/skills/agent-browser/SKILL.md`: browser review when supported and permitted. Use its core/dogfood instructions; do not bypass environment restrictions.

## Modern Web Guidance (project-installed)

- Read `.agents/skills/modern-web-guidance/SKILL.md` for HTML/CSS and client-side JavaScript work, then search and retrieve the relevant guidance before implementation.
- Prefix CLI checks with `DISABLE_TELEMETRY=1`, for example `DISABLE_TELEMETRY=1 npx -y modern-web-guidance@latest search "responsive container layout"`.
- Use it for web-platform implementation, compatibility, accessibility and performance. Keep the approved XOX Home art direction and user requirements as the visual authority; installation does not certify visual quality.

User instructions and established XOX direction take precedence over stylistic defaults in skills. Installation is not evidence of adoption or verification.

## Brand and product constraints

- Preserve the approved interstellar setting, navy surfaces, titanium ships, ice-blue light, champagne highlights and original Guild cover identities.
- Never stretch emblem art or invent replacement community marks. Keep emblem and tier frame centered and proportional.
- Homepage slogan: “Trade Together with Your Guild.” Make joining, trading together and earning XOX Points understandable.
- Mobile needs a compact journey and clear next action. Desktop needs its own immersive composition, not enlarged phone controls.
- Preserve EN/ZH/JA/KO and allow long names and translated labels without overlaps.
- Use visual spectacle selectively in Universe and battle scenes. Operational screens need stable alignment, readable data and predictable navigation.
- Editorial serif, grain, asymmetric layout, custom cursors, magnetic buttons and scroll choreography are optional techniques, never mandatory decorations.

## Required workflow

1. Inspect existing routes, art and current product rules before designing.
2. Record the page's primary action, hierarchy, artwork, typography and separate mobile/desktop layout before implementing.
3. Review that plan against approved XOX art and user requirements. Reuse coherent components; avoid adding another override layer without inspecting the cascade.
4. Implement complete behavior and error/empty/loading states. Preserve image ratios and numeric legibility.
5. Review relevant code using the latest web-design-guidelines. Check keyboard focus, labels, safe areas, touch targets, reduced motion and long text.
6. Run relevant existing regression checks. DOM tests do not verify pixels or visual alignment.
7. When browser access works, inspect screenshots and interactions at narrow mobile, wide mobile, tablet and desktop widths. Include all four languages, long Guild names, empty states and populated states. Also check keyboard and reduced motion.
8. Fix observed defects before reporting completion. Report code checks, visual checks and unverified areas separately. Never claim an award, a jury score or browser verification without evidence.

## Page coverage

Apply this workflow across home, Universe/community selection, Explore/join/approval, Create Guild/identity, My Guild, battle/Arena/calendar, rankings, missions/achievements, season rewards/chests, Fleet Development, member profiles, chat and settings. A homepage review does not certify the other pages.

## Motion

Use transform and opacity for routine UI motion, respect reduced motion and suspend decorative activity when hidden. Essential gestures need keyboard/tap alternatives. Honor the user's existing no-pause-button direction without silently reintroducing one; prefer finite decorative sequences or reduced/static variants and explicitly report remaining accessibility conflicts. Do not introduce animation libraries unless the interaction warrants their cost.

## Persistent Home art direction

Read `docs/prompts/XOX-HOME-ART-DIRECTION.md` before future UI work. It records the approved Home visual benchmark, original assets, typography and updated Guild navigation/research rules. Use it for subsequent pages and self-review; do not restart the art direction each turn.
