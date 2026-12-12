/**
 * ABU AYOUB FX · Market-data proxy (Google Apps Script)
 * Version: v1.0.0  (2026-12-12)
 *
 * Browsers block direct requests to CoinMarketCap and Yahoo Finance (no CORS).
 * This tiny web app fetches ONLY these fixed sources for the platform and returns compact JSON:
 *   src=cmcg  → crypto global metrics (BTC.D, ETH.D, total market cap → TOTAL / TOTAL2 / TOTAL3)
 *   src=cmcc  → one coin's market cap history (USDT, USDC … for USDT.D / USDC.D)
 *   src=yh    → Yahoo Finance candles (forex, gold, silver, DXY, oil, indices)
 *   src=yq    → Yahoo Finance last price + previous close for a list of symbols (watchlist)
 * It cannot be used to fetch any other website, and it needs no key (public market data only).
 *
 * Setup (once, ~2 minutes):
 *   1) script.google.com → New project → paste this file → Save (name: AAFX Data Proxy).
 *   2) Deploy → New deployment → type "Web app" → Execute as: Me · Who has access: Anyone → Deploy.
 *   3) Copy the /exec URL → platform → Settings → "بروكسي البيانات · Data proxy URL" → Save.
 *   Test in the browser:  <exec URL>?src=cmcg&i=1d&s=1765000000&e=1765600000
 */
const out = o => ContentService.createTextOutput(typeof o === 'string' ? o : JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const int = v => Math.max(0, Math.floor(Number(v) || 0));
const pick = (v, list, d) => list.indexOf(String(v)) >= 0 ? String(v) : d;
const CMC = 'https://api.coinmarketcap.com/data-api/v3/';
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36', 'Accept': 'application/json' };
const ysym = s => String(s || '').replace(/[^A-Za-z0-9=^.\-]/g, '').slice(0, 20);

function doGet(e) {
  const p = (e && e.parameter) || {};
  const C = CacheService.getScriptCache();
  let url, ttl, shape;
  switch (p.src) {
    case 'cmcg': url = CMC + 'global-metrics/quotes/historical?convertId=2781&interval=' + pick(p.i, ['5m', '15m', '1h', '1d'], '1h') + '&timeStart=' + int(p.s) + '&timeEnd=' + int(p.e); ttl = 240; shape = cmcg; break;
    case 'cmcc': url = CMC + 'cryptocurrency/historical?id=' + int(p.id) + '&convertId=2781&interval=' + pick(p.i, ['15m', '1h', '1d'], '1h') + '&timeStart=' + int(p.s) + '&timeEnd=' + int(p.e); ttl = 240; shape = cmcc; break;
    case 'yh': url = 'https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(ysym(p.s)) + '?interval=' + pick(p.i, ['1m', '5m', '15m', '30m', '60m', '1d', '1wk', '1mo'], '60m') + '&range=' + pick(p.r, ['1d', '5d', '1mo', '3mo', '6mo', '1y', '2y', '5y', '10y', 'max'], '1mo'); ttl = 20; shape = yh; break;
    case 'yq': return out(yq(String(p.s || '').split(',').map(ysym).filter(String).slice(0, 40), C));
    default: return out({ ok: 0, err: 'bad src' });
  }
  const key = 'k' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, url));
  const hit = C.get(key); if (hit) return out(hit);
  try {
    const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true, headers: UA });
    if (r.getResponseCode() !== 200) return out({ ok: 0, err: 'upstream ' + r.getResponseCode() });
    const body = JSON.stringify(Object.assign({ ok: 1 }, shape(JSON.parse(r.getContentText()))));
    if (body.length < 95000) C.put(key, body, ttl);
    return out(body);
  } catch (x) { return out({ ok: 0, err: String(x).slice(0, 200) }); }
}
// [time(s), btcDominance %, ethDominance %, totalMarketCap $]
function cmcg(j) { return { d: ((j.data || {}).quotes || []).map(q => [Math.floor(Date.parse(q.timestamp) / 1000), +q.btcDominance, +q.ethDominance, +((q.quote || [])[0] || {}).totalMarketCap]) }; }
// [time(s), marketCap $]
function cmcc(j) { return { d: ((j.data || {}).quotes || []).map(q => [Math.floor(Date.parse((q.quote || {}).timestamp || q.timeClose) / 1000), +(q.quote || {}).marketCap]) }; }
function yh(j) {
  const r = ((j.chart || {}).result || [])[0]; if (!r) return { t: [] };
  const q = ((r.indicators || {}).quote || [])[0] || {};
  return { t: r.timestamp || [], o: q.open || [], h: q.high || [], l: q.low || [], c: q.close || [], v: q.volume || [] };
}
function yq(list, C) {
  const res = {}, need = [];
  list.forEach(s => { const h = C.get('q_' + s); if (h) res[s] = JSON.parse(h); else need.push(s); });
  if (need.length) {
    const rs = UrlFetchApp.fetchAll(need.map(s => ({ url: 'https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(s) + '?interval=1d&range=1d', muteHttpExceptions: true, headers: UA })));
    rs.forEach((r, k) => {
      try { const m = JSON.parse(r.getContentText()).chart.result[0].meta; const v = { c: +m.regularMarketPrice, o: +(m.chartPreviousClose || m.previousClose) }; res[need[k]] = v; C.put('q_' + need[k], JSON.stringify(v), 30); } catch (x) {}
    });
  }
  return { ok: 1, q: res };
}
