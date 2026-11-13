# Guild utility columns

User clarification: both Missions and Guild Rewards belong on the right; within that utility region Missions is the left column and Rewards is the right column. The Guild battle/content remains the main left area.

At >=1280px, reserve min500px or 38% for the right utility pair, split .94/1.06 with16px gap. Align both at top and610px height; Missions body and reward track scroll independently. Show full mission list rather than silently hiding later tasks. At1101–1279 retain a single320px right rail with stacked utilities to protect content legibility. At<=1100 keep a single content column and separate44px utility entry buttons. Research intentionally retains its dedicated full-width composition.

Phone<=720: Missions and Rewards open independent bottom sheets, around86–88dvh maximum, safe-area padding, explicit44px close controls and internal scroll. No fixed bottom utility strip. Existing routes, membership checks, task claims and reward transactions unchanged.

Source/DOM regression checks do not replace screenshot QA. Current managed Sites browser tool unavailable; rendered geometry still needs visual verification.

Publication status: local changes committed, but not published. Sites write-credential endpoint returned409 sites_git_client_upgrade_required twice. Previously issued credential expired; Git push failed. Production remains v90. Do not save/deploy an archive against a different pushed commit.
