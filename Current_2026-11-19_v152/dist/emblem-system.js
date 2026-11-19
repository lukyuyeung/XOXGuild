/* Frame and motif are separate layers with calibrated alpha-bound centers. */
Object.assign(translations,{coPlatinumMat:['Armored platinum · ice channel','鉑金重框 · 冰青內槽','重装プラチナ・氷青の溝','중장 플래티넘 · 아이스 채널'],coDiamondMat:['Layered silver · diamond shoulders','層疊銀甲 · 鑽石肩翼','銀の装甲層・ダイヤの肩翼','실버 장갑층 · 다이아 숄더'],coLegendMat:['Black titanium · crown & wings','黑鈦 · 冠飾與翼框','黒チタン・冠と翼','블랙 티타늄 · 왕관과 날개']});
emblems.splice(6);if(Number(draft.emblem)>5){draft.emblem=0;saveDraft(true)}if(created&&Number(created.emblem)>5){created={...created,emblem:0};localStorage.setItem('xox-created',JSON.stringify(created))}
function emblemSymbol(symbol){if(symbol==='bunny')symbol=0;const n=Math.max(0,Math.min(5,Math.floor(Number(symbol)||0)));return `<span class="emblem-symbol preset-symbol symbol-${n}" style="background-position:${n%3*50}% ${Math.floor(n/3)*100}%" aria-hidden="true"></span>`}
function framedPresetEmblem(n,extra=''){const id=Math.max(0,Math.min(5,Math.floor(Number(n)||0)));return rankEmblem('bronze',id,`emblem preset-assembled e${id} ${extra}`)}
function framedUploadedEmblem(url){return `<span class="emblem rank-emblem preset-assembled customsymbol" data-rank="bronze" role="img" aria-label="${t('requeststate')}"><span class="rank-frame-art" style="background-position:0% 0%"></span><span class="rank-mark uploaded-mark"><img src="${esc(url)}" alt=""></span></span>`}
xoxInitialRender();
