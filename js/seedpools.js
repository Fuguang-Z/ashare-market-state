/** 读取种子之后的历史补数，只复用通过三项收盘计数校验的数据。 */
export function readBackfill(saved) {
  const checked = saved?.limitSchema === 2;
  return { boards: saved?.boards ?? {}, pools: checked ? saved.pools ?? {} : {}, limits: checked ? saved.limits ?? {} : {}, limitSchema: 2 };
}
export function completeLimitCounts(counts) {
  return ['up', 'down', 'broken'].every(key => Number.isSafeInteger(counts?.[key]) && counts[key] >= 0);
}
/** 种子里压缩存放的涨停池 / 周期日 K 解码（网页与一致性测试共用） */
export function decodePools(lp) {
  const out = {};
  if (!lp) return out;
  for (const [d, list] of Object.entries(lp.days)) {
    const day = {};
    for (const [c, tis] of list) day[c] = [lp.names[c] ?? c, tis.map(t => lp.themes[t])];
    out[d] = day;
  }
  return out;
}
export function decodeKline(ck, dates) {
  const out = {};
  for (const [c, rows] of Object.entries(ck ?? {})) {
    const m = {}; for (const [i, close, high, low] of rows) m[dates[i]] = { close, high, low }; out[c] = m;
  }
  return out;
}
/** 指数线逐日结果 → 情绪周期所需特征 */
export function featFromRows(rows) {
  const f = {};
  for (const r of rows) f[r.date] = { state: r.state, hExpand: r.hExpand === true, down: r.dn ?? null, lad3: r.lad3 ?? null, event: r.event ?? null, lead: r.leadShown };
  return f;
}
