# Guild utility columns

Both Missions and Guild Rewards belong on the right; within that utility region Missions is the left column and Guild Rewards is the right column. Guild content remains the main left area.

At >=1280px retain the existing min500px/38% utility allocation and .94/1.06 width ratio with 16px gap. The left content determines the grid row height; size containment removes the right rail's intrinsic contribution and stretching aligns its top and bottom with that content. Both utility panels fill the row rather than using a fixed 610px height. Their lists scroll internally. If the left content is unusually short, the reward panel remains scrollable so its controls stay reachable. Expanded left content naturally grows the right rail without JavaScript measurements.

At 1101–1279px keep stacked utilities in the 320px right rail. The rail still matches the main content height; the stack scrolls inside that rail to retain readable panel sizes. Research keeps its dedicated full-width exception.

At <=1100px the utility entrances use two equal minmax(0,1fr) grid tracks. Each child has width100%, min-width0 and border-box sizing, independent of its different artwork/padding. Retain the original scene entrances and touch sizes. English label is Guild Rewards.

Phone<=720px keeps independent Missions and reward bottom sheets, safe-area padding and explicit close controls. No fixed bottom utility strip. Routes, membership, tasks, claims and financial data are unchanged.

The announcement shows its escaped full content directly, with no visible Leader Announcement heading, pinned caption or Expand/Collapse control. Preserve line breaks and natural wrapping; retain authorized editing and accessible section context.

Checks: guild-utility-layout.cjs covers four locales/six widths in the full script chain, long multiline/escaped announcements, both drawer entries and financial invariants. CSS contracts cover equal mobile tracks, containment/stretch and removal of fixed height in the wide utility pair. These are source/DOM checks; pixel alignment still requires the currently unavailable supported managed browser.

Publication: prior utility layout was published in v91 and latest materials in v96. This source prepares the user's alignment/announcement corrections; use Sites get_site for the actual newest published version.
