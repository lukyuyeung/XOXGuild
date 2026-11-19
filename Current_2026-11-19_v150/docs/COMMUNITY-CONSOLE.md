# Community fleet console

Approved reference: the desktop/mobile mockup with lower identity console and four metallic emblem pedestals. The production UI composes native ship/emblem art, live prototype data, real controls and separate environment images; it does not display a flattened screenshot.

## Art and layout

- Bunny: `assets/community-bunny-waterfront.png`, warm pixel-art rabbit city, lanterns, reflective harbor water and a floating circular berth. Background identity is owned by the community, not the selected Guild.
- L: `assets/community-l-command.png`, angular graphite command hangar, silver/champagne lighting, Korean city panorama.
- Ships remain separate native-proportion assets. Pedestals are layered metallic CSS surfaces beneath original emblem artwork, with an enlarged selected emblem, soft base light and champagne underline.
- Shared navy/silver typography and material system. Desktop: one stage, one lower identity/stat/action row, then selector strip. Phone: stage, identity, three stats, full-width action, then horizontally scrollable selectors. Small screens may scroll vertically rather than compress required information.
- The DOM uses one identity console; desktop/mobile do not duplicate selected information.

## Selection and scaling

- Desktop shows four stations at a time; phone shows three plus part of the next.
- Browsing the selector strip only changes scroll position. Clicking a station selects the Guild. Keyboard arrows move focus; Enter/Space selects via native buttons.
- Stage arrows and stage swipe cycle the selected Guild. The selected station is revealed without vertically scrolling the page. Selection preserves strip nodes and scroll position.
- Both communities use actual array lengths for cycling. Tests exercise eight temporary Guild fixtures in each community; production retains the real sample lists (four Bunny, three L).
- Range indicators and browse buttons reflect scroll position. Reduced-motion preferences remove transition motion and smooth scrolling.

## Verification

Focused jsdom tests cover eight-item browsing/selection, keyboard focus, wraparound, stable nodes, dedicated environment hooks, cleanup and camera restoration. Existing community and Universe framing tests cover four locales, swipe, standings, native aspect ratio geometry and navigation.

Live pixel inspection remains unverified because the environment cannot access the hosted domain and managed preview infrastructure is unavailable. DOM/CSS checks are not a visual acceptance result.

## Calibrated berth placement

Both environments declare native image dimensions and a normalized circular-berth anchor. The renderer computes the actual cover crop and aligns the visible hull baseline over that anchor, preserving native hull ratio. Bunny and L use the same positioning routine, with separate anchor metadata and hull alpha bounds. Stage resize observation and window-resize fallback recalculate both crop and hull placement. L stage swipe supports left/right, vertical/cancel guards and preserves community background identity. Numeric geometry tests are independent of browser pixel review.
