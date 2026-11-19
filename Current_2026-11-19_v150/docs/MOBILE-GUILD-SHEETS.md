# Guild mobile sheets — v104

User fixes: L planet label must not persist in Universe. Reveal on hover for fine pointers or keyboard focus only; preserve accessible button name and map navigation.

Missions/Guild Tasks: a complete navy/titanium bottom sheet on phone, original battle-standby scenic header, clear single title, visible Close action, three 44px period tabs, separate scroll body, bounded mission cards with actual progress and GP, readable 13–16px text. No new rewards or scoring.

Season Rewards: full-width phone sheet with explicitly stretched wrapper and pass, zero inherited 440px/max-width constraint, original Guild reward/chest artwork, header inside the same sheet, full-width scrolling milestone list, major chest anchored below. Safe areas and short-height handling; preserve all reward gates, claim handlers and chapter inspector. Desktop keeps a centered 440px reward dialog and a right Missions drawer.

Inspect existing cascade before replacing old sheet CSS. Functional/source checks do not certify pixels. Managed browser remains unavailable without the supported cua_repl tool.
