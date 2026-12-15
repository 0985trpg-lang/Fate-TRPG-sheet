/* 効果本文は rules.js に一元管理。既存 index.html との互換レイヤー。 */
(() => {
  const R = window.FTN_RULES || { skills: [], np: [] };
  window.FTN_EFFECTS = {
    skills: R.skills.map(x => x.eff || ''),
    np: R.np.map(x => x.eff || '')
  };
})();
