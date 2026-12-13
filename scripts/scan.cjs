/* scan.cjs · v1.1 · 2026-12-13
   v1.1: آخر إشارة لكل فريم أيضاً (tfs) ← إذا وُجدت إشارات على أكثر من فريم للأصل نفسه تُعرض كلها تحته
   📡 ماسح إشارات المدارس لموقع ABU AYOUB FX — يعمل على GitHub Actions كل 15 دقيقة
   لكل أصل من أصول الموقع وكل فريم من 15 دقيقة وما فوق (15m · 30m · 1h · 4h · 1d) يشغّل مدارس التحليل نفسها التي في المنصة
   ويحفظ آخر إشارة مكتشفة لكل أصل (المدرسة · الاتجاه · الفريم · الدخول · الوقف · الأهداف · الوقت) في signals.json
   نفس قاعدة المنصة: الإشارة «جديدة» إذا لم تظهر من قبل، أو بعد 6 ساعات، أو إذا تحركت منطقة الدخول أكثر من 2 ATR */
const fs = require('fs');
const E = require('./engine.cjs');

const ASSETS = {
  XAUUSD: ['GC=F', 'الذهب'], XAGUSD: ['SI=F', 'الفضة'], BTCUSD: ['BTC-USD', 'البيتكوين'], ETHUSD: ['ETH-USD', 'الإيثيريوم'],
  US30: ['YM=F', 'داو جونز'], NAS100: ['NQ=F', 'ناسداك 100'], USOIL: ['CL=F', 'النفط WTI']
};
const TFS = [['15m', '15m', '5d', 1], ['30m', '30m', '10d', 1], ['1h', '60m', '30d', 1], ['4h', '60m', '120d', 4], ['1d', '1d', '2y', 1]];
const TF_RANK = { '15m': 1, '30m': 2, '1h': 3, '4h': 4, '1d': 5 };
const OUT = process.argv[2] || 'signals.json';

async function yahoo(sym, interval, range) {
  const u = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=${interval}&range=${range}`;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = (await r.json()).chart.result[0], q = j.indicators.quote[0], out = [];
      j.timestamp.forEach((t, k) => { if ([q.open[k], q.high[k], q.low[k], q.close[k]].every(x => x != null)) out.push({ time: t, open: q.open[k], high: q.high[k], low: q.low[k], close: q.close[k], volume: q.volume[k] || 0 }); });
      return out;
    } catch (e) { if (i === 2) throw e; await new Promise(r => setTimeout(r, 1500 * (i + 1))); }
  }
}
function agg(bars, n, sec) {                                              // 1h → 4h (UTC-aligned)
  if (n === 1) return bars; const out = [];
  bars.forEach(b => { const k = Math.floor(b.time / sec) * sec, l = out[out.length - 1];
    if (l && l.time === k) { l.high = Math.max(l.high, b.high); l.low = Math.min(l.low, b.low); l.close = b.close; l.volume += b.volume; }
    else out.push({ ...b, time: k }); });
  return out;
}
function scanBars(v, tf) {
  if (!v || v.length < 60) return [];
  E.S.tf = tf;
  const H = v.map(b => b.high), L = v.map(b => b.low), C = v.map(b => b.close), V = v.map(b => b.volume), ta = E.mkTA(H, L, C, V), a = ta.atr(14).at(-1) || C.at(-1) * .01, out = [];
  for (const s of E.SCHOOLS) {
    let st = {}; try { st = E.useMA(s.id) ? E.maAdjust(E.SETUPF[s.id](v, ta, a) || {}, v, ta, a) : (E.SETUPF[s.id](v, ta, a) || {}); } catch (e) {}
    for (const k of ['buy', 'sell']) { const q = st[k]; if (q) out.push({ tf, sid: s.id, sn: s.n, k, q, a, mid: (q.e1 + q.e2) / 2 }); }
  }
  return out;
}
const r6 = x => Math.round(x * 1e6) / 1e6;

(async () => {
  let prev = {}; try { prev = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch (e) {}
  const now = Date.now(), res = { v: '1.1', t: now, assets: {} };
  for (const [A, [ysym, ar]] of Object.entries(ASSETS)) {
    const P = (prev.assets && prev.assets[A]) || {}, seen = Object.assign({}, P.seen || {});
    for (const k in seen) if (now - seen[k].t > 24 * 36e5) delete seen[k];
    let last = P.last || null, px = null, cnt = 0, errs = [];
    const tfs = Object.assign({}, P.tfs || {});
    for (const k in tfs) if (now - tfs[k].t > 48 * 36e5) delete tfs[k];           // إشارات أقدم من 48 ساعة تُحذف
    for (const [tf, iv, rg, n] of TFS) {
      let bars; try { bars = agg(await yahoo(ysym, iv, rg), n, 14400); } catch (e) { errs.push(tf + ': ' + e.message); continue; }
      if (bars.length) px = bars.at(-1).close;
      const found = scanBars(bars.slice(-400), tf);
      cnt += found.length;
      for (const f of found) {
        const key = `${tf}|${f.sid}|${f.k}`, r = seen[key];
        if (r && now - r.t <= 6 * 36e5 && Math.abs(f.mid - r.m) <= 2 * f.a) continue;   // ليست جديدة
        seen[key] = { t: now, m: r6(f.mid) };
        const sig = { t: now, tf, sid: f.sid, sn: f.sn, k: f.k, e1: r6(f.q.e1), e2: r6(f.q.e2), sl: r6(f.q.sl), tps: f.q.tps.map(r6), rr: Math.round(f.q.rr * 100) / 100, ma: f.q.ma || null };
        if (!tfs[tf] || sig.t > tfs[tf].t || (sig.t === tfs[tf].t && sig.rr > tfs[tf].rr)) tfs[tf] = sig;
        if (!last || sig.t > last.t || (sig.t === last.t && TF_RANK[sig.tf] > TF_RANK[last.tf])) last = sig;
      }
    }
    res.assets[A] = { ar, px: px != null ? r6(px) : (P.px || null), last, tfs, active: cnt, seen, err: errs.length ? errs : undefined };
    console.log(A, 'active', cnt, 'last', last ? `${last.tf} ${last.sid} ${last.k}` : '-', errs.join(' | '));
  }
  fs.writeFileSync(OUT, JSON.stringify(res));
})();
