/* Explicit presentation roles. Existing routes, art, state colours and financial authorities are retained. */
const xoxSurfaceRegistry={
 material:[
  '.gh-surface','.pg-surface','.previewpanel','.cp-surface','.ar-surface','.ops-panel','.ds-ledger','.tp-panel:not(.pc-guild):not(.pc-impact)','.gc-surface',
  '.st-editor-layout>form','.st-preview-card','.st-fleet-settings','.ra-path','.ra-inspector',
  '.craft-topic','.craft-tree-surface','.craft-node-detail','.guild-missions-sidebar',
  '.j-checks','.j-state','.j-state-fields','.j-admin-side','.j-admin-list','.gc-archive','.gc-audit-detail',
  '.pdf-coverage-list','.ranking-detail-row','.cp-mode-cards','.cp-follow-panel',
  '.gt-market','.gt-ticket','.gt-executions','.gt-validation','.ho-archive','.gx-contributions','.up-quick','.up-match-preview','.up-airdrop-state','.up-reward-records','.up-finance-advanced','.up-badge-card','.up-quick-form','.ds-toolbar','.mp-panel','.md-more-body','.gc-invite','.gc-profile-metrics','.cp-performance',
  '.br-breakdown','.br-personal','.br-milestone-receipt'
 ],
 inset:[
  '.gs-checkpoint','.gs-checkpoint-grid>article','.gt-battle-bar','.gx-wallet','.gx-fund','.up-points-hero','.gh-summary-grid','.cp-account-summary','.ranking-summary','.gc-balance-cards>article',
  '.gc-profile-metrics','.ds-equation','.j-review-metrics','.j-approval-summary',
  '.ops-design-note','.ra-effect-note','.craft-permanent-rule','.cp-stop-choice',
  '.gc-benefit-grid>article','.gh-benefit','.gc-planned-modules>article'
 ],
 records:[
  '.gh-receipt','.gh-crew-row','.gh-person','.gh-notification','.gc-crew-card',
  '.cp-strategy-card','.cp-studio-card','.cp-copy-card','.vc-strategy',
  '.ar-battle-row','.gc-event-grid>article','.gc-matching-list>article',
  '.j-app-row','.ops-rule','.gc-arena-ranking>article','.gc-platform-highlights>article'
 ],
 notice:['.leader-notice','.gh-notice','.cp-notice','.ar-notice','.ops-notice','.j-member-notice','.gc-demo','.cp-demo-bar','.st-info'],
 waiting:['.workspace-no-battle.jx-battle-state'],
 empty:['.jx-state:not(.workspace-no-battle)','.cp-empty','.craft-forum-empty','.gh-empty'],
 missions:['.craft-utility-row>.missions-trigger'],
 rewards:['.craft-utility-row>[data-craft-rewards]']
};
const xoxAuthoredSurface='.battle-spotlight,.compact-battle,.guild-orbit-identity,.mg-guild-banner,.j-guild-profile,.pg-hero,.pc-guild,.pc-identity-stage,.tp-cover,.ar-live-scene,.ar-pregame,.gh-reward-hero,.gh-achievement-banner,.ds-reward-hero,.gc-tge-hero,.gc-share-card,.gc-share-stage,.sr-pass,.mf-pinned,.ex-intro,.hero,.challenge,.appearance-preview';
function xoxSurfaceApply(root=app){
 if(!root)return;
 for(const [role,selectors] of Object.entries(xoxSurfaceRegistry))for(const node of root.querySelectorAll(selectors.join(','))){
  if((role==='notice'&&node.matches('[role=alert],.error,.danger,.warning,.is-error,.is-warning'))||node.matches(xoxAuthoredSurface)||(role==='records'&&node.matches('.gold,.silver,.bronze,.podium-gold,.podium-silver,.podium-bronze')))continue;
  node.dataset.xoxSurface=role;
 }
 for(const panel of root.querySelectorAll('.panel')){
  if(panel.dataset.xoxSurface||panel.matches(xoxAuthoredSurface)||panel.matches('.guild-mission-drawer,.guild-empty-state')||panel.querySelector(':scope>.guild-scenic-cover,:scope>.j-cover,:scope>.cover')||/hero|banner|scene|cover|preview|identity|spotlight|battle|pass|world|universe/i.test(panel.className))continue;
  panel.dataset.xoxSurface='material';
 }
}
const xoxSurfaceRenderBase=render;render=function(){xoxSurfaceRenderBase();xoxSurfaceApply(app)};
const xoxSurfaceModalBase=modal;modal=function(html){xoxSurfaceModalBase(html);xoxSurfaceApply(document.getElementById('modal'))};
xoxSurfaceApply(app);
