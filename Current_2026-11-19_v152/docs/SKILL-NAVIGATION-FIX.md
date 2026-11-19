# v119 — stop skill allocation opening Guild creation

Reproduced v118 using the complete application: enter the skill tree from the actual Demo menu; click the core plus button. The hash immediately changed from `#/my-guild/fleet?preview=1` to `#/create/1`, and after the hashchange event the creation wizard replaced the tree.

Root cause: the shared skill component used `data-step="1"` / `data-step="-1"` for allocation. app.js's document-level wizard handler treated any `data-step` control as creation navigation. The v118 Demo entrance fix did not address this collision. Previous integration tests checked point state without asserting the hash after allocation and allowed later explicit route changes to mask it.

Fix:
- Skill allocation uses component-specific `data-cfg-step` / dataset.cfgStep throughout markup, role guards and handlers.
- The wizard's legacy data-step handler only accepts steps1–4 from inside `.wizard` on an actual `#/create/1..4` route.
- No changes to visuals, XP, membership, presets, multipliers or finances.
- App and shared skill script cache versions bumped119; live/gallery links point at119.

`test:skill-navigation` exercises real Demo links, desktop +/- and mobile sheets, then awaits hashchange processing before asserting the route and content. It also checks a foreign data-step cannot navigate, genuine creation steps work and an owned Guild is not changed. Integration step helpers assert route invariance immediately after every allocation.
