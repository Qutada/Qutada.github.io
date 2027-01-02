/* scan.cjs · v6.6 · 2027-01-02 — v6.6: 🩹 Yahoo بلا شموع لمدة 5d → طلب 10d تلقائياً (5m/15m عند إغلاق بوت التداول) — v6.5 · 2027-01-02 — v6.5: 🔌 مصدر العرض = البروكر فقط ما دام متصلاً، وإلا Binance/الآجلة (لا تختفي الصفقات عند إغلاق بوت التداول) — v6.4 · 2026-12-31 — v6.4: 🛡 الجني والتأمين عند TP1 أو +100 Pips أيهما أقرب (نفس بوت التداول PB_SecureMove — إدارتك المعتادة) · إعادة حساب الصفقات (m.v 9) والنتائج — v6.3: 🧮 كل صفقة تُدار بشموع مصدرها فقط (أُلغي خلط المصادر في v6.1 الذي أعطى أرباحاً خاطئة) · أُلغي قفل «لا تراجع» (كان يثبّت نتائج خاطئة) · RSI V25: التأمين عند +70 Pips (t1) منفصل عن الأهداف (th = عدد الأهداف المحققة فعلاً) · إعادة حساب كل الصفقات (m.v 8) والنتائج — v6.2: 🔁 إعادة حساب كل الصفقات (m.v 7) · لا تراجع عن هدف تحقق بسبب اختلاف الشموع بين الفحوص · العرض والنتائج من مصدر واحد لكل أصل (الوسيط ← OANDA ← الآجلة/Binance) · إعادة بناء النتائج اليومية — v6.1: 🛑 لا صفقة «جارية» مجمّدة: إشارات مصدر لم تُجلب شموعه (الآجلة) تُدار بشموع الوسيط لنفس الفريم · شموع الآجلة القديمة مُزاحة للسعر الفوري دائماً — v6.0: 💰 نقاط الجني (p1) وسعر الخروج (xp) لكل صفقة · 📅 signals.json → hd: نتائج كل يوم (UTC) لكل أصل [عدد, Pips, رابحة] من الصفقات المغلقة — للنتائج الأسبوعية والشهرية (62 يوماً) — v5.9b: dvbos بوقف ≤ 2.5 ATR فقط — v5.9: 📉 إعداد «دايفرجنس + كسر هيكل» (dvbos): دايفرجنس RSI+MACD على فريم الإشارة نفسه + كسر القاع/القمة الهيكلية قبله + إعادة اختبار + ضعف الزخم ← دخول بوقف عند قمة/قاع الدايفرجنس وهدف أول عند قاع/قمة ما بعد الكسر · لوت ×5 · دايفرجنس الفريمات الصغيرة لم يعد يحتاج تأكيد 30m — v5.8: فلاتر الدايفرجنس المعاكس (💎/⚓ XAUXAG) و RSI/المتوسط واتجاه السوق لا تحذف الإشارة — تُرسل لبوت التداول بوسوم ويقرر هو (مع استثناء: دايفرجنس RSI+MACD موافق + دعم/مقاومة تاريخية + وقف قريب) · v5.7: الماسح يرسل كل الإشارات لكل الأصول والاتجاهات (الفلاتر في بوت التداول) + مدى الدخول في exec (الحقلان 16·17) · v5.6: أسطر «!» للإشارات الجارية · v5.5: ⚡ أسعار البروكر اللحظية من خادم Cloudflare (AAFX Relay) لتحديث الشمعة الحالية · v5.4: 🏔 دايفرجنس على القمم/القيعان التاريخية المهمة (حتى 300 شمعة · عادي ومخفي · RSI+MACD) وسم + وقف خلف النقطة · v5.3: 🪙🧭 اتجاه العملات الأخرى من البيتكوين + BTC.D + USDT.D · 📌 وقف صفقات اتجاه الدايفرجنس خلف قاعه/قمته · v5.2: 📊 دايفرجنس RSI و MACD كلٌّ من مرجعه الخاص + تقاطع RSI×المتوسط بعد القمة/القاع · v5.1: 📊 دايفرجنس مزدوج RSI+MACD (عادي ومخفي) شرط قوي · MACD يحكم «div.»: قمة MACD أدنى = دايفرجنس سلبي مؤكَّد (بيع) · لا يؤكد + RSI فوق المتوسط = استمرار إيجابي · v5.0: 💚 «div.» العلوي مع RSI فوق متوسطه = دايفرجنس إيجابي يدعم الشراء ويمنع البيع (والعكس) · v4.9: 💎📈 صفقة RSI×MA بعد إعادة الفحص: شمعة تأكيد + وقف 0.5ATR + جني 50% عند 0.7R مع التأمين · v4.8: 💎📈 صفقة مستقلة من دايفرجنس RSI×المتوسط بلوت ×2 (TP1 تأمين · TP2 · TP3) · v4.7: ₮💎 دايفرجنس USDT.D يؤكد العكس على البيتكوين · 🔗💎 BTCETH يؤكد البيتكوين حسب الارتباط المكتشف · v4.6: ⚓💎 دايفرجنس XAUXAG يؤكد الذهب: حركة متعاكسة ← دايفرجنس معاكس على الذهب · حركة متوافقة ← دايفرجنس متوافق (منع العكس + وسم قوي) · v4.5: 💎 دايفرجنس RSI×المتوسط شرط قوي لكل الأصول: قاع 2 أعلى من قاع 1 + تقاطع RSI إيجابي عند قاع 1 + قاع RSI عند 2 يساويه أو أدنى ← شراء قوي ومنع البيع (والعكس للقمم) · v4.4: 🚫 منع البيع منعاً باتاً عند RSI(14) فوق متوسطه SMA21 (تقاطع إيجابي — نفس RSI V25) ومنع الشراء عند RSI تحت المتوسط (تقاطع سلبي) على فريم الصفقة، في الرصد وعند الإرسال لبوت التداول + صفقات المدارس/ABS المؤكدة بـ RSI V25 لا تُرسل للتنفيذ إلا إذا كان الدايفرجنس المؤكِّد ما زال قائماً الآن · v4.3: 🧭 تأكيد RSI V25 يتطلب دايفرجنس حديثاً (آخر 6 شموع بدل 30) + فلتر اتجاه السوق (EMA50/EMA200 وميلها): لا صفقة بيع في اتجاه صاعد ولا شراء في هابط — للمدارس وABS وRSI V25، وعند الإرسال لبوت التداول · v4.2: 🌐 النفط والداو والناسداك في قرار صفقات الذهب (وسم + منع التنفيذ عند معاكسة 2 أو أكثر بلا تأييد) · v4.1: 🐞 إصلاح توقف الماسح (zs غير معرّف في ABS LTF منذ v3.9) · v4.0: ⚓ مرساة XAUXAG لإشارات الذهب (نسبة الذهب/الفضة تتحرك عكس حركة الذهب القادمة بنحو 40 دقيقة) · v3.9: ✅ تأكيد إشارات ABS LTF أيضاً بـ RSI V25 · v3.8: ✅ تأكيد إشارات المدارس بـ RSI V25 (خيار c في إعدادات الرادار) · v3.7: RSI V25 الدخول الثاني من نفس المنطقة: جني 90% وتأمين عند 40 نقطة · v3.6: RSI V25 قوة الإشارة ★ · التأمين عند TP1 أو +70 نقطة · v3.5: RSI V25 جني 90% عند الهدف الأول + التأمين · v3.4: 📈 RSI • Abu-Ayoub-V25 (دايفرجنس RSI + ماكدي) مدرسة جديدة rsi25 في الرادار · v3.3: 🕯 شموع الوسيط لكل الفريمات المفعّلة (لا الأربعة فقط) · v3.2: ⏱ فريمات اختيارية 1 · 2 · 3 · 4 · 5 · 10 · 20 · 45 دقيقة · 2 · 3 ساعات (مجمّعة من فريم أصغر عند الحاجة) · v3.1: ⏱ فريمات صغيرة اختيارية 1m · 5m (تُفحص وتُرسل لبوت التداول فقط إذا اختارها المستخدم · «الكل» يبقى M15 · M30 · H1 · H4) · v3.0: 🤝 توافق مدرستين أو أكثر (نفس الأصل/الفريم/الاتجاه/المنطقة/الوقت) ← صفقة واحدة باسم المدارس، وتُلغى الصفقة المعاكسة للتوافق · v2.9: 🟢 الكريبتو من أسعار البروكر المتصل فقط عند توفرها (بلا Binance) · v2.8: 🎯 خيارات رادار الصفقات السحابي (الأصول · الفريمات · المدارس) من بوت الإدارة (/scan_cfg) — غير المختار لا تُرصد له إشارات جديدة ولا يُرسل لبوت التداول (exec.txt) · v2.7: 📋 board.txt (كل الصفقات بحالاتها) لداشبورد بوت التداول · v2.6: شموع أي بروكر متصل (الأولوية XS) + اسم البروكر في res.brk · v2.5: 🟡 بدون أسعار الوسيط: الذهب والفضة تُزاح للسعر الفوري (Swissquote) بدل العقود الآجلة · v2.4: رمز المدرسة في exec.txt · v2.3: 🟠 OANDA مصدر أسعار فوريكس فورية (قبل العقود الآجلة) · v2.2: 🕯 شموع الوسيط الحقيقي (XS) من بوت التداول بدل العقود الآجلة عند توفرها · v2.1: 🤖 exec.txt لبوت التداول MT5 (تنفيذ مباشر بلا بوت الإدارة) · v2.0: 📅 وقت تفعيل الصفقة (دخول المنطقة) ووقت إغلاقها في m.et / m.xt
   v1.7 · 2026-12-13 — v1.7: 🟡 Binance مصدر إضافي للبيتكوين والإيثيريوم (نفس شموع المنصة) · v1.6 عطلة نهاية الأسبوع · v1.5 وقف متحرك · v1.4 كل مدرسة على حدة
   v1.2 · 2026-12-13
   v1.2: ➕ إشارات مؤشر ABS LTF (دخول 1/2 · وقف · أهداف) على فريمات 15m · 1h · 4h — يُفك تشفير المؤشر من حزمة المنصة بمفتاح
         سري في GitHub Secrets (AAFX_PACK_KEY) فلا يظهر كود المؤشر في المستودع · بدون المفتاح تُتخطّى ABS وتبقى المدارس
   v1.1: آخر إشارة لكل فريم أيضاً (tfs) ← إذا وُجدت إشارات على أكثر من فريم للأصل نفسه تُعرض كلها تحته
   📡 رادار إشارات المدارس لموقع ABU AYOUB FX — يعمل على GitHub Actions كل 15 دقيقة
   لكل أصل من أصول الموقع وكل فريم من 15 دقيقة وما فوق (15m · 30m · 1h · 4h · 1d) يشغّل مدارس التحليل نفسها التي في المنصة
   ويحفظ آخر إشارة مكتشفة لكل أصل (المدرسة · الاتجاه · الفريم · الدخول · الوقف · الأهداف · الوقت) في signals.json
   نفس قاعدة المنصة: الإشارة «جديدة» إذا لم تظهر من قبل، أو بعد 6 ساعات، أو إذا تحركت منطقة الدخول أكثر من 2 ATR */
const fs = require('fs'), path = require('path'), vm = require('vm'), { webcrypto: WC } = require('crypto');
const E = require('./engine.cjs');

const ASSETS = {
  XAUUSD: ['GC=F', 'الذهب'], XAGUSD: ['SI=F', 'الفضة'], BTCUSD: ['BTC-USD', 'البيتكوين'], ETHUSD: ['ETH-USD', 'الإيثيريوم'],
  US30: ['YM=F', 'داو جونز'], NAS100: ['NQ=F', 'ناسداك 100'], USOIL: ['CL=F', 'النفط WTI']
};
const SEC = { '1m': 60, '2m': 120, '3m': 180, '4m': 240, '5m': 300, '10m': 600, '15m': 900, '20m': 1200, '30m': 1800, '45m': 2700, '1h': 3600, '2h': 7200, '3h': 10800, '4h': 14400, '1d': 86400 };
const TFS = [['1m', '1m', '2d', 1], ['2m', '2m', '5d', 1], ['3m', '1m', '5d', 3], ['4m', '1m', '5d', 4], ['5m', '5m', '5d', 1], ['10m', '5m', '10d', 2], ['15m', '15m', '5d', 1], ['20m', '5m', '10d', 4], ['45m', '15m', '20d', 3], ['30m', '30m', '10d', 1], ['1h', '60m', '30d', 1], ['2h', '60m', '60d', 2], ['3h', '60m', '90d', 3], ['4h', '60m', '120d', 4]].sort((x, y) => SEC[x[0]] - SEC[y[0]]);   // v1.9: بدون الفريم اليومي
const TF_RANK = Object.fromEntries(Object.entries(SEC).map(([k, v]) => [k, v]));
/* ⏱ v3.2 الفريم المخصّص يُجمَّع من فريم أصغر عند الوسيط/OANDA/Binance */
const TF_BASE = { '2m': '1m', '3m': '1m', '4m': '1m', '10m': '5m', '20m': '5m', '45m': '15m', '2h': '1h', '3h': '1h' };
const OUT = process.argv[2] || 'signals.json';

async function yahoo(sym, interval, range) {
  const u = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?interval=${interval}&range=${range}`;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = (await r.json()).chart.result[0], q = j.indicators.quote[0], out = [];
      if (!Array.isArray(j.timestamp) || !j.timestamp.length) {   // 🩹 v6.6 Yahoo يرجع أحياناً بلا شموع لمدة 5d (5m/15m) → نطلب 10d بدلها
        if (range === '5d') return yahoo(sym, interval, '10d');
        throw new Error('Yahoo: no bars ' + interval + '/' + range);
      }
      j.timestamp.forEach((t, k) => { if ([q.open[k], q.high[k], q.low[k], q.close[k]].every(x => x != null)) out.push({ time: t, open: q.open[k], high: q.high[k], low: q.low[k], close: q.close[k], volume: q.volume[k] || 0 }); });
      return out;
    } catch (e) { if (i === 2) throw e; await new Promise(r => setTimeout(r, 1500 * (i + 1))); }
  }
}
/* 🟡 Binance (data-api.binance.vision — بيانات السوق العامة، نفس مصدر المنصة) */
const BN = { BTCUSD: 'BTCUSDT', ETHUSD: 'ETHUSDT' }, BN_TF = { '1m': '1m', '3m': '3m', '5m': '5m', '2h': '2h', '15m': '15m', '30m': '30m', '1h': '1h', '4h': '4h', '1d': '1d' };
async function binance(sym, iv) {
  for (const host of ['https://data-api.binance.vision', 'https://api.binance.com']) {
    try { const r = await fetch(`${host}/api/v3/klines?symbol=${sym}&interval=${iv}&limit=1000`); if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json(); return j.map(k => ({ time: Math.floor(k[0] / 1000), open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +k[5] })); }
    catch (e) { if (host.includes('api.binance.com')) throw e; }
  }
}
/* 🕯 v2.2 شموع الوسيط الحقيقي (XS عبر بوت التداول ← بوت الإدارة) — المصدر الأساسي عند توفرها (أحدث من 20 دقيقة) */
const BOT = 'https://script.google.com/macros/s/AKfycbzKmNdppq-e_VoHG47yG-zosu6m7g4_jSLLf4F1DcNI3QAYh0z00bs8GatwuMchN-a7/exec';
/* 🟡 v2.5 Swissquote: السعر الفوري للذهب والفضة — يُزاح به سعر العقود الآجلة عند غياب أسعار الوسيط */
/* ⚡ v5.5 أسعار البروكر اللحظية من خادم Cloudflare (بث بوت التداول) — تُحدّث الشمعة الحالية لكل الأصول والفريمات قبل التحليل */
const RELAY = 'https://aafx-prices.qutada.workers.dev';
async function relaySpot() { try { const c = new AbortController(), to = setTimeout(() => c.abort(), 8000); const r = await fetch(RELAY + '/spot', { signal: c.signal }); clearTimeout(to);
  const j = await r.json(); if (!j || !j.ok || !j.q || !(j.age < 90000)) return {}; const o = {}; for (const k in j.q) { const v = j.q[k]; if (v.b > 0 && v.a > 0) o[k] = (v.b + v.a) / 2; } return o; } catch (e) { return {}; } }
function relayFix(BRK, RS) { if (!BRK) return 0; let n = 0; for (const A in BRK) { const m = RS[A]; if (!(m > 0)) continue; for (const tf in BRK[A]) { const L = BRK[A][tf].at(-1); if (!L) continue; L.close = m; if (m > L.high) L.high = m; if (m < L.low) L.low = m; n++; } } return n; }
async function sqSpot() { const o = {};
  for (const [A, m] of [['XAUUSD', 'XAU'], ['XAGUSD', 'XAG']]) { try { const j = await (await fetch(`https://forex-data-feed.swissquote.com/public-quotes/bboquotes/instrument/${m}/USD`)).json();
    const p = j[0].spreadProfilePrices.find(x => x.spreadProfile === 'prime') || j[0].spreadProfilePrices[0]; o[A] = (p.bid + p.ask) / 2; } catch (e) {} }
  return o; }
const spotFix = (bars, m) => { if (!m || !bars.length) return bars; const off = m - bars.at(-1).close; return bars.map(b => ({ ...b, open: b.open + off, high: b.high + off, low: b.low + off, close: b.close + off })); };
/* 🎯 v2.8 خيارات الرادار: {a:[أصول]|'all', t:[فريمات]|'all', s:[مدارس]|'all'} من بوت الإدارة */
let CFG = { a: 'all', t: 'all', s: 'all' };
async function cfgLoad() { try { const r = await fetch(BOT + '?site=scancfg'); if (r.ok) { const j = await r.json(); if (j && j.ok) CFG = Object.assign(CFG, j.cfg || {}); } } catch (e) { console.log('scan cfg: ' + e.message); } }
const inCfg = (k, v) => CFG[k] === 'all' || !Array.isArray(CFG[k]) || CFG[k].map(x => String(x).toLowerCase()).includes(String(v).toLowerCase());
/* ⏱ v3.1 الفريمات الصغيرة (1m · 5m) اختيارية: تُفحص وتُرسل فقط إذا اختارها المستخدم صراحة — «الكل» = M15 · M30 · H1 · H4 */
const SMALL_TF = ['1m', '2m', '3m', '4m', '5m', '10m', '20m', '45m', '2h', '3h'],   /* اختيارية · الافتراضي 15m · 30m · 1h · 4h */
  tfOn = tf => SMALL_TF.includes(tf) ? Array.isArray(CFG.t) && CFG.t.map(String).includes(tf) : inCfg('t', tf);
const allow = (A, tf, sid) => inCfg('a', A) && tfOn(tf) && (!sid || inCfg('s', sid));
let BRKN = '';
/* ⚓ v4.0 مرساة XAUXAG: نسبة الذهب/الفضة من شموع الوسيط — تغيّرها في آخر ~40 دقيقة · هبوطها = صعود متوقع للذهب وصعودها = هبوط متوقع */
const XR_TH = 0.05;   // % أقل تغيّر يُعتبر اتجاهاً
function xauxagAnchor(B) {
  const pick = tf => B && B.XAUUSD && B.XAGUSD && B.XAUUSD[tf] && B.XAGUSD[tf] ? [B.XAUUSD[tf], B.XAGUSD[tf], SEC[tf]] : null;
  const p = pick('5m') || pick('15m') || pick('30m'); if (!p) return null;
  const [a, g, sec] = p, gm = new Map(g.map(b => [b.time, b.close])), r = a.filter(b => gm.get(b.time) > 0).map(b => ({ t: b.time, v: b.close / gm.get(b.time) }));
  const n = Math.max(1, Math.round(2400 / sec)); if (r.length < n + 2) return null;
  const x = r.at(-1), y = r.at(-1 - n), chg = (x.v / y.v - 1) * 100;
  return { v: Math.round(x.v * 1e4) / 1e4, chg: Math.round(chg * 1e3) / 1e3, dir: chg <= -XR_TH ? 1 : chg >= XR_TH ? -1 : 0, t: x.t * 1000, win: n * sec / 60 };
}
const xrTag = (A, o, XR) => { if (A !== 'XAUUSD' || !XR || !o) return o; o.xr = XR.chg; if (XR.dir) o.sn = (o.sn || o.sid || '') + (XR.dir === (o.k === 'buy' ? 1 : -1) ? ' ⚓✅ XAUXAG' : ' ⚓⚠️ XAUXAG'); return o; };
// 🌐 v4.2 الأسواق المرتبطة بالذهب: النفط · الداو جونز · الناسداك — الارتباط الفعلي (40 شمعة 5m) يحدّد التوافق أو التعاكس، وحركة آخر 40 دقيقة تعطي صوتاً لاتجاه الذهب
const IM_A = [['USOIL', '🛢'], ['US30', 'DJ'], ['NAS100', 'NQ']];
function interMarket(B) {
  const G = B && B.XAUUSD && (B.XAUUSD['5m'] ? ['5m', B.XAUUSD['5m']] : B.XAUUSD['15m'] ? ['15m', B.XAUUSD['15m']] : null); if (!G) return null;
  const [tf, gb] = G, sec = SEC[tf], k = Math.max(1, Math.round(2400 / sec)), N = 40, out = [];
  for (const [A, ic] of IM_A) {
    const ob = B[A] && B[A][tf]; if (!ob) continue; const om = new Map(ob.map(b => [b.time, b.close]));
    const P = gb.filter(b => om.get(b.time) > 0).map(b => [b.close, om.get(b.time)]); if (P.length < N + k + 2) continue;
    const L = P.length - 1, rg = [], ro = []; for (let i = L - N + 1; i <= L; i++) { rg.push(Math.log(P[i][0] / P[i - 1][0])); ro.push(Math.log(P[i][1] / P[i - 1][1])); }
    const mu = a => a.reduce((x, y) => x + y, 0) / a.length, mg = mu(rg), mo = mu(ro); let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < N; i++) { sxy += (rg[i] - mg) * (ro[i] - mo); sxx += (rg[i] - mg) ** 2; syy += (ro[i] - mo) ** 2; }
    const rho = sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : 0, sdo = Math.sqrt(syy / (N - 1)) || 1e-9, z = Math.log(P[L][1] / P[L - k][1]) / (sdo * Math.sqrt(k));
    const vote = Math.abs(rho) >= 0.3 && Math.abs(z) >= 0.5 ? Math.sign(rho) * Math.sign(z) : 0;
    out.push({ a: A, ic, rho: Math.round(rho * 100) / 100, z: Math.round(z * 10) / 10, vote });
  }
  return out.length ? { tf, list: out } : null;
}
const imTag = (A, o, IM) => { if (A !== 'XAUUSD' || !IM || !o) return o; const d = o.k === 'buy' ? 1 : -1, f = IM.list.filter(x => x.vote === d).length, a = IM.list.filter(x => x.vote === -d).length;
  o.im = { f, a, n: IM.list.length }; if (f || a) o.sn = (o.sn || o.sid || '') + (a >= 2 && !f ? ` 🌐⛔ ${a}/${IM.list.length}` : f > a ? ` 🌐✅ ${f}/${IM.list.length}` : a > f ? ` 🌐⚠️ ${a}/${IM.list.length}` : ''); return o; };
async function brokerLoad() {
  const need = [...new Set(TFS.map(x => x[0]).filter(tfOn).flatMap(t => [t, TF_BASE[t]]).filter(Boolean))];   // ⏱ v3.3 شموع الوسيط للفريمات المفعّلة وأساسها
  try { const r = await fetch(BOT + '?site=bars&tfs=' + need.join(',')); if (!r.ok) return null; const j = await r.json();
    if (!j.ok || !j.bars || Date.now() - j.t > 20 * 60000) return null; BRKN = String(j.brk || j.src || 'MT5').slice(0, 30);
    const out = {}; for (const A in j.bars) for (const tf in j.bars[A]) {
      const v = String(j.bars[A][tf]).split(';').map(x => { const f = x.split(',').map(Number); return { time: f[0], open: f[1], high: f[2], low: f[3], close: f[4], volume: f[5] || 0 }; })
        .filter(b => b.time > 0 && isFinite(b.close));
      if (v.length >= 100) (out[A] = out[A] || {})[tf] = v; }
    return out; } catch (e) { console.log('broker bars: ' + e.message); return null; }
}
/* 🟠 v2.3 OANDA (v20 REST · أسعار فوريكس فورية حقيقية) — يحتاج سر OANDA_TOKEN في GitHub (حساب تجريبي مجاني) */
const OA_TOK = process.env.OANDA_TOKEN || '', OA_HOST = process.env.OANDA_ENV === 'live' ? 'https://api-fxtrade.oanda.com' : 'https://api-fxpractice.oanda.com';
const OA_SYM = { XAUUSD: 'XAU_USD', XAGUSD: 'XAG_USD', US30: 'US30_USD', NAS100: 'NAS100_USD', USOIL: 'WTICO_USD', BTCUSD: 'BTC_USD', ETHUSD: 'ETH_USD' };
const OA_TF = { '1m': 'M1', '2m': 'M2', '4m': 'M4', '5m': 'M5', '10m': 'M10', '2h': 'H2', '3h': 'H3', '15m': 'M15', '30m': 'M30', '1h': 'H1', '4h': 'H4' };
async function oanda(ins, tf) {
  const r = await fetch(`${OA_HOST}/v3/instruments/${ins}/candles?granularity=${OA_TF[tf]}&count=400&price=M&alignmentTimezone=UTC&dailyAlignment=0`, { headers: { Authorization: 'Bearer ' + OA_TOK } });
  if (!r.ok) throw new Error('OANDA HTTP ' + r.status);
  return (await r.json()).candles.map(c => ({ time: Math.floor(Date.parse(c.time) / 1000), open: +c.mid.o, high: +c.mid.h, low: +c.mid.l, close: +c.mid.c, volume: c.volume || 0 }));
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

/* ---------- 🎯 ABS LTF (Pine) ---------- */
const PINE_TF = { '1m': '1', '2m': '2', '3m': '3', '4m': '4', '5m': '5', '10m': '10', '20m': '20', '45m': '45', '2h': '120', '3h': '180', '15m': '15', '30m': '30', '1h': '60', '4h': '240', '1d': 'D' };
const ABS_TFS = ['1m', '2m', '3m', '4m', '5m', '10m', '15m', '20m', '45m', '1h', '2h', '3h', '4h'];   // v3.1 الصغيرة فقط إذا فعّلها المستخدم
async function absLoad(id = 'p_abs') {
  const key = process.env.AAFX_PACK_KEY; if (!key) { console.log('ABS: no AAFX_PACK_KEY secret → skipped'); return null; }
  const html = fs.readFileSync(__dirname + '/../platform/index.html', 'utf8');
  const grab = name => { const line = html.split('\n').find(l => l.startsWith('const ' + name + '=')); if (!line) throw new Error(name + ' not found'); return JSON.parse(line.slice(name.length + 7).replace(/;\s*$/, '')); };
  const pack = grab('PREM_PACK').find(x => x.id === id), src = grab('PINE_SRC');
  const b64 = s => Buffer.from(String(s).replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  const K = await WC.subtle.importKey('raw', b64(key), 'AES-GCM', false, ['decrypt']);
  const code = new TextDecoder().decode(await WC.subtle.decrypt({ name: 'AES-GCM', iv: b64(pack.iv) }, K, b64(pack.ct)));
  const ctx = { console: { log() {}, warn() {}, error() {} }, Math, Date, JSON, Array, Object, Number, String, isFinite, isNaN, parseFloat, parseInt, Map, Set, Symbol, Infinity, NaN, Error };
  vm.createContext(ctx); vm.runInContext(src + '\nthis.pineRun = pineRun;', ctx);
  return { code, run: (bars, sym, tf, all) => ctx.pineRun(code, bars, { tf: PINE_TF[tf], mintick: 0.01, sym, prefix: 'OANDA', params: {}, allAl: !!all }).out };
}
const num = t => { const m = String(t).replace(/,/g, '').match(/-?\d+(?:\.\d+)?(?![\s\S]*\d)/); return m ? +m[0] : null; };
/* 📈 v3.4 RSI V25: تنبيه المؤشر AAFX|buy/sell|دخول|وقف|هدف1|هدف2|هدف3 عند تأكيد القمة/القاع (خلال آخر 3 شموع) */
function rsiRun(RS, bars, sym, tf) { try { return (RS.run(bars.map(b => ({ ...b, t: b.time * 1000 })), sym, tf, 1).alerts || []).filter(a => /^AAFX\|/.test(a.msg)); } catch (e) { return null; } }
/* ✅ v3.8 حالة RSI V25 لتأكيد إشارات المدارس: آخر إشارة خلال 30 شمعة لم تضرب وقفها */
const RSI_FRESH = 6;   // 🧭 v4.3 الدايفرجنس المؤكِّد يجب أن يكون حديثاً (آخر 6 شموع) — كان 30 شمعة (5 أيام على H4) فكانت إشارة قديمة تؤكد صفقات معاكسة للسوق
function rsiState(L, bars) { if (!L) return null; const n = bars.length, al = L.filter(a => a.bar >= n - RSI_FRESH).at(-1); if (!al) return null;
  const p = al.msg.split('|'), d = p[1] === 'buy' ? 1 : -1, sl = +p[3];
  for (let j = al.bar + 1; j < n; j++) if (d > 0 ? bars[j].close < sl : bars[j].close > sl) return null;
  return { k: d > 0 ? 'buy' : 'sell' }; }
/* 🧭 v4.3 اتجاه السوق على نفس الفريم: صاعد = الإغلاق فوق EMA50 فوق EMA200 وEMA50 صاعدة (10 شموع) · هابط = العكس · غير ذلك محايد */
function emaArr(c, p) { const k = 2 / (p + 1), o = []; let e = c[0]; for (const x of c) { e = x * k + e * (1 - k); o.push(e); } return o; }
function trendDir(bars) { if (!bars || bars.length < 220) return 0; const c = bars.map(b => b.close), e50 = emaArr(c, 50), e200 = emaArr(c, 200), n = c.length - 1;
  if (c[n] > e50[n] && e50[n] > e200[n] && e50[n] > e50[n - 10]) return 1;
  if (c[n] < e50[n] && e50[n] < e200[n] && e50[n] < e50[n - 10]) return -1; return 0; }
/* 🚫 v4.4 RSI(14, RMA) ومتوسطه SMA21 كما في RSI • Abu-Ayoub-V25 — يُفحص الشمعة المغلقة الأخيرة والجارية */
function rsiMaUp(bars) { if (!bars || bars.length < 60) return null; const c = bars.map(b => b.close), L = 14, M = 21, r = [];
  let up = 0, dn = 0; for (let i = 1; i < c.length; i++) { const d = c[i] - c[i - 1], u = Math.max(d, 0), w = Math.max(-d, 0);
    if (i <= L) { up += u / L; dn += w / L; } else { up = (up * (L - 1) + u) / L; dn = (dn * (L - 1) + w) / L; }
    r.push(i < L ? null : dn === 0 ? 100 : up === 0 ? 0 : 100 - 100 / (1 + up / dn)); }
  const ma = j => { let s = 0; for (let k = j - M + 1; k <= j; k++) { if (r[k] == null) return null; s += r[k]; } return s / M; };
  const n = r.length - 1, st = [n, n - 1].map(j => { const m = ma(j); return m == null ? 0 : r[j] > m ? 1 : r[j] < m ? -1 : 0; });
  return { up: st.includes(1), dn: st.includes(-1) }; }   /* up = RSI فوق المتوسط ← لا بيع · dn = تحته ← لا شراء */
const rmBlock = (R, k) => !!R && (k === 'sell' ? R.up : R.dn);
/* 💎 v4.5 دايفرجنس RSI×المتوسط (شرط قوي — كل الأصول):
   إيجابي: قاع 2 على السعر أعلى من قاع 1 + تقاطع RSI إيجابي فوق متوسطه SMA21 عند قاع 1 + قاع RSI عند قاع 2 يساويه أو أدنى منه ← شراء قوي ويُمنع البيع
   سلبي: قمة 2 أدنى من قمة 1 + تقاطع RSI سلبي تحت متوسطه عند قمة 1 + قمة RSI عند قمة 2 تساويها أو أعلى ← بيع قوي ويُمنع الشراء
   القمم/القيعان: محور 3 شموع يميناً ويساراً · القاع/القمة 2 ضمن آخر 40 شمعة ويبقى النمط قائماً ما لم يُكسر · يُلغى النمط إذا أغلق السعر دون قاع 2 (أو فوق قمة 2) */
function rsiCrossDiv(bars) { const x = rsiCrossDivX(bars); return x ? x.d : 0; }
function rsiCrossDivX(bars) { if (!bars || bars.length < 80) return null; const c = bars.map(b => b.close), n = c.length, L = 14, M = 21, P = 3, EQ = 1, r = new Array(n).fill(null), ma = new Array(n).fill(null);
  let up = 0, dn = 0; for (let i = 1; i < n; i++) { const d = c[i] - c[i - 1], u = Math.max(d, 0), w = Math.max(-d, 0);
    if (i <= L) { up += u / L; dn += w / L; } else { up = (up * (L - 1) + u) / L; dn = (dn * (L - 1) + w) / L; }
    if (i >= L) r[i] = dn === 0 ? 100 : up === 0 ? 0 : 100 - 100 / (1 + up / dn); }
  for (let i = 0; i < n; i++) { let s = 0, ok = i >= M - 1; for (let k = i - M + 1; ok && k <= i; k++) { if (r[k] == null) ok = false; else s += r[k]; } if (ok) ma[i] = s / M; }
  const ok = i => r[i] != null && ma[i] != null && r[i - 1] != null && ma[i - 1] != null;
  const crossAt = (i, d) => { for (let j = Math.max(1, i - P); j <= Math.min(n - 1, i + P); j++) if (ok(j) && (d > 0 ? r[j - 1] <= ma[j - 1] && r[j] > ma[j] : r[j - 1] >= ma[j - 1] && r[j] < ma[j])) return true; return false; };
  const ext = (i, d) => { let v = null; for (let j = i - P; j <= i + P; j++) if (j >= 0 && j < n && r[j] != null) v = v == null ? r[j] : d > 0 ? Math.min(v, r[j]) : Math.max(v, r[j]); return v; };
  for (const d of [1, -1]) {
    const pv = []; for (let i = Math.max(P, n - 90); i <= n - 1 - P; i++) { const v = d > 0 ? bars[i].low : bars[i].high; let isP = true;
      for (let k = 1; k <= P && isP; k++) { const a = d > 0 ? bars[i - k].low : bars[i - k].high, b = d > 0 ? bars[i + k].low : bars[i + k].high; if (d > 0 ? !(v < a && v <= b) : !(v > a && v >= b)) isP = false; }
      if (isP) pv.push(i); }
    if (pv.length < 2) continue; const i2 = pv.at(-1); if (i2 < n - 1 - P - 40) continue;
    let i1 = null; for (let q = pv.length - 2; q >= 0; q--) if (i2 - pv[q] >= 5) { i1 = pv[q]; break; } if (i1 == null) continue;
    const p1 = d > 0 ? bars[i1].low : bars[i1].high, p2 = d > 0 ? bars[i2].low : bars[i2].high;
    if (d > 0 ? !(p2 > p1) : !(p2 < p1)) continue;                       // قاع أعلى · قمة أدنى
    if (!crossAt(i1, d)) continue;                                       // تقاطع RSI مع المتوسط عند 1
    const r1 = ext(i1, d), r2 = ext(i2, d); if (r1 == null || r2 == null || (d > 0 ? r2 > r1 + EQ : r2 < r1 - EQ)) continue;   // RSI عند 2 يساوي (±1 نقطة) أو أدنى (أعلى)
    let bad = false; for (let j = i2 + 1; j < n; j++) if (d > 0 ? c[j] < p2 : c[j] > p2) { bad = true; break; } if (bad) continue;
    let ex = null; for (let j = i1 + 1; j < i2; j++) { const v = d > 0 ? bars[j].high : bars[j].low; if (ex == null || (d > 0 ? v > ex : v < ex)) ex = v; }   // القمة (القاع) بين النقطتين ← الهدف الأول
    return { d, i1, i2, p1, p2, mid: ex }; }
  return null; }
const RHD = {};
const DPV = {};   // 📌 v5.3 قمم/قيعان الدايفرجنس لكل أصل: [{sec, d, p, buf}] ← وقف صفقات اتجاهها خلفها (نفس الفريم والأصغر)
function dpvAdd(A, tf, d, p, bars) { if (!d || !(p > 0)) return; let atr = 0; const V = bars.slice(-15); for (let j = 1; j < V.length; j++) atr += V[j].high - V[j].low; atr /= Math.max(1, V.length - 1); (DPV[A] = DPV[A] || []).push({ sec: SEC[tf], d, p, buf: 0.1 * atr }); }
function dpvSL(A, L) { const sd = L.k === 'buy' ? 1 : -1; let sl = L.sl; for (const x of DPV[A] || []) if (x.sec >= SEC[L.tf] && x.d === sd) { const lv = x.p - sd * x.buf; if ((lv - sl) * sd < 0 && (L.e1 - lv) * sd > 0) sl = lv; } return r6(sl); }   // الوقف خلف القاع (القمة) إن كان أقرب منه
/* 🏔 v5.4 دايفرجنس على القمم/القيعان التاريخية المهمة (حتى 300 شمعة للخلف):
   قمة/قاع مهم = محور 10 شموع على كل جانب · آخر قمة/قاع (محور 5 شموع، خلال 20 شمعة، ما لم يُكسر بالإغلاق)
   عادي: يُقارن بأبعد قمة (أدنى قاع) تاريخية — السعر أبعد و RSI و MACD معاً أضعف · مخفي: يُقارن بأقرب قمة/قاع مهم — السعر أقرب و RSI و MACD أبعد
   + تقاطع RSI×المتوسط بعد النقطة وما زال باتجاهها · الفحص على شموع XS (15m–1h): ≈50% وحده ← وسم تأكيد + وقف خلف النقطة، بلا منع ولا صفقات مستقلة */
function divHist(bars, opt = {}) { const S = opt.S || 10, LB = opt.LB || 300, P = opt.P || 5, cross = opt.cross !== false;
  if (!bars || bars.length < 150) return null; const c = bars.map(b => b.close), n = c.length, L = 14, M = 21, r = new Array(n).fill(null), ma = new Array(n).fill(null);
  let up = 0, dn = 0; for (let i = 1; i < n; i++) { const d = c[i] - c[i - 1], u = Math.max(d, 0), w = Math.max(-d, 0);
    if (i <= L) { up += u / L; dn += w / L; } else { up = (up * (L - 1) + u) / L; dn = (dn * (L - 1) + w) / L; } if (i >= L) r[i] = dn === 0 ? 100 : 100 - 100 / (1 + up / dn); }
  for (let i = L + M; i < n; i++) { let t = 0; for (let k = i - M + 1; k <= i; k++) t += r[k]; ma[i] = t / M; }
  const e12 = emaArr(c, 12), e26 = emaArr(c, 26), mc = c.map((_, i) => e12[i] - e26[i]);
  const ext = (a, i, hi) => { let v = null; for (let j = i - 2; j <= i + 2; j++) if (j >= 0 && j < n && a[j] != null) v = v == null ? a[j] : hi ? Math.max(v, a[j]) : Math.min(v, a[j]); return v; };
  const pvt = (i, hi, k) => { const v = hi ? bars[i].high : bars[i].low; for (let q = 1; q <= k; q++) { if (i - q < 0 || i + q >= n) return false; const a = hi ? bars[i - q].high : bars[i - q].low, b = hi ? bars[i + q].high : bars[i + q].low; if (hi ? !(v > a && v >= b) : !(v < a && v <= b)) return false; } return true; };
  let best = null;
  for (const hi of [true, false]) { const pr = i => hi ? bars[i].high : bars[i].low, s = hi ? 1 : -1;
    let i2 = null; for (let i = n - 1 - P; i >= Math.max(P, n - 1 - P - 15); i--) if (pvt(i, hi, P)) { i2 = i; break; } if (i2 == null) continue;
    let bad = false; for (let j = i2 + 1; j < n; j++) if (hi ? c[j] > pr(i2) : c[j] < pr(i2)) { bad = true; break; } if (bad) continue;
    const r2 = ext(r, i2, hi), m2 = ext(mc, i2, hi); if (r2 == null) continue; let hit = null;
    const maj = []; for (let k = i2 - S; k >= Math.max(L + M, i2 - LB); k--) if (pvt(k, hi, S)) maj.push(k);   // من الأحدث للأقدم
    if (!maj.length) continue; const P2 = pr(i2);
    let ex = maj[0]; for (const k of maj) if ((pr(k) - pr(ex)) * s > 0) ex = k;                     // القمة (القاع) التاريخية الأهم = الأبعد سعراً
    const chk = (k, reg) => { const r1 = ext(r, k, hi), m1 = ext(mc, k, hi); if (r1 == null) return false; return reg ? (P2 - pr(k)) * s > 0 && (r1 - r2) * s > 0 && (m1 - m2) * s > 0 : (P2 - pr(k)) * s < 0 && (r1 - r2) * s < 0 && (m1 - m2) * s < 0; };
    if (chk(ex, true)) hit = { k: ex, t: 'reg' }; else if (opt.hid !== false && chk(maj[0], false)) hit = { k: maj[0], t: 'hid' };
    if (!hit) continue;
    if (cross) { let cr = false; for (let j = Math.max(1, i2 - 3); j < n; j++) if (ma[j] != null && ma[j - 1] != null && (hi ? r[j - 1] >= ma[j - 1] && r[j] < ma[j] : r[j - 1] <= ma[j - 1] && r[j] > ma[j])) cr = true; if (!cr || (hi ? r[n - 1] >= ma[n - 1] : r[n - 1] <= ma[n - 1])) continue; }
    const d = hi ? (hit.t === 'reg' ? -1 : -1) : 1;   // قمم ← سلبي (عادي أو مخفي) · قيعان ← إيجابي
    if (!best || i2 > best.i2) best = { d, i2, p: pr(i2), k: hit.k, t: hit.t }; }
  return best; }
/* 💚 v5.0 دايفرجنس RSI V25 «div.» مع تقاطع RSI×المتوسط: القمة العلوية (RSI قمة أدنى والسعر قمة أعلى) و RSI فوق متوسطه SMA21 ← استمرار صاعد = دايفرجنس إيجابي يدعم الشراء ويمنع البيع
   والعكس: القاع السفلي و RSI تحت متوسطه ← سلبي يدعم البيع · نفس حساب المؤشر: محور RSI ومحور الإغلاق بـ 21 شمعة يساراً · حديث (آخر 6 شموع) */
/* 📊 v5.2 دايفرجنس مزدوج RSI + MACD (من مكانين مختلفين) + تقاطع RSI×المتوسط — كما في الرسم:
   القمة 2 = آخر قمة سعرية (محور 3 شموع، خلال 40 شمعة، ما لم يُغلق السعر فوقها)
   RSI: توجد قمة RSI سابقة (خلال 120 شمعة) سعرها أدنى من القمة 2 و RSI عندها ≥ RSI عند القمة 2 (مساوٍ ±1 أو أعلى) ← دايفرجنس سلبي على RSI
   MACD: توجد قمة MACD سابقة (قد تكون نقطة أخرى) سعرها أدنى و MACD عندها أعلى ← دايفرجنس سلبي على MACD
   + تقاطع سلبي: RSI قطع متوسطه SMA21 نزولاً بعد القمة 2 وما زال تحته ← بيع (يُمنع الشراء) · والعكس للقيعان مع تقاطع إيجابي ← شراء */
function divRsiMacd(bars) { if (!bars || bars.length < 150) return 0; const c = bars.map(b => b.close), n = c.length, L = 14, M = 21, P = 3, EQ = 1, r = new Array(n).fill(null), ma = new Array(n).fill(null);
  let up = 0, dn = 0; for (let i = 1; i < n; i++) { const d = c[i] - c[i - 1], u = Math.max(d, 0), w = Math.max(-d, 0);
    if (i <= L) { up += u / L; dn += w / L; } else { up = (up * (L - 1) + u) / L; dn = (dn * (L - 1) + w) / L; } if (i >= L) r[i] = dn === 0 ? 100 : 100 - 100 / (1 + up / dn); }
  for (let i = L + M; i < n; i++) { let t = 0; for (let k = i - M + 1; k <= i; k++) t += r[k]; ma[i] = t / M; }
  const e12 = emaArr(c, 12), e26 = emaArr(c, 26), mc = c.map((_, i) => e12[i] - e26[i]);
  const isPv = (get, i, hi) => { const v = get(i); if (v == null) return false; for (let k = 1; k <= P; k++) { const a = get(i - k), b = get(i + k); if (a == null || b == null || (hi ? !(v > a && v >= b) : !(v < a && v <= b))) return false; } return true; };
  const ext = (a, i, hi) => { let v = null; for (let j = i - 2; j <= i + 2; j++) if (j >= 0 && j < n && a[j] != null) v = v == null ? a[j] : hi ? Math.max(v, a[j]) : Math.min(v, a[j]); return v; };
  let best = null;
  for (const hi of [true, false]) { const pr = i => hi ? bars[i].high : bars[i].low, s = hi ? 1 : -1;
    let i2 = null; for (let i = n - 1 - P; i >= Math.max(P, n - 1 - P - 40); i--) if (isPv(pr, i, hi)) { i2 = i; break; } if (i2 == null) continue;
    let bad = false; for (let j = i2 + 1; j < n; j++) if (hi ? c[j] > pr(i2) : c[j] < pr(i2)) { bad = true; break; } if (bad) continue;
    const r2 = ext(r, i2, hi), m2 = ext(mc, i2, hi); if (r2 == null) continue; let rOk = false, mOk = false;
    for (let k = Math.max(L + P, i2 - 120); k <= i2 - 5; k++) {
      if (!rOk && isPv(j => r[j], k, hi) && (pr(i2) - pr(k)) * s > 0 && (r[k] - r2) * s >= -EQ) rOk = true;    // RSI: سعر أعلى (أدنى) و RSI مساوٍ أو أدنى (أعلى)
      if (!mOk && isPv(j => mc[j], k, hi) && (pr(i2) - pr(k)) * s > 0 && (mc[k] - m2) * s > 0) mOk = true; }   // MACD من نقطة قد تختلف
    if (!rOk || !mOk) continue;
    let cr = false; for (let j = i2 + 1; j < n; j++) if (ma[j] != null && ma[j - 1] != null && (hi ? r[j - 1] >= ma[j - 1] && r[j] < ma[j] : r[j - 1] <= ma[j - 1] && r[j] > ma[j])) cr = true;
    if (!cr || ma[n - 1] == null || (hi ? r[n - 1] >= ma[n - 1] : r[n - 1] <= ma[n - 1])) continue;   // التقاطع حصل وما زال قائماً
    if (!best || i2 > best.i2) best = { d: hi ? -1 : 1, i2, p: pr(i2) }; }
  divRsiMacd.lp = best ? best.p : null; divRsiMacd.li = best ? best.i2 : null; return best ? best.d : 0; }
/* 📉 v5.9 دايفرجنس + كسر هيكل: بيع ← قمة دايفرجنس H · كسر القاع الهيكلي قبلها S0 بإغلاق · قاع ما بعد الكسر Lb · السعر أعاد اختبار S0 (منطقة التصحيح) ولم يصنع قاعاً جديداً الآن · ضعف الزخم (تقاطع RSI مع متوسطه قائم — من divRsiMacd) */
function dvBos(bars, d, i2, tf) { if (!bars || i2 == null || !d) return null; const n = bars.length, hi = d < 0, s = hi ? -1 : 1;
  let a = 0; for (let i = n - 14; i < n; i++) a += bars[i].high - bars[i].low; a /= 14; if (!(a > 0)) return null;
  const H = hi ? bars[i2].high : bars[i2].low;   // قمة (بيع) / قاع (شراء) الدايفرجنس
  let S0 = null; for (let i = i2 - 2; i >= Math.max(2, i2 - 40); i--) { const v = hi ? bars[i].low : bars[i].high, pv = [1, 2].every(k => hi ? v <= bars[i - k].low && v <= bars[i + k].low : v >= bars[i - k].high && v >= bars[i + k].high); if (pv) { S0 = v; break; } }
  if (S0 == null || (H - S0) * s >= 0) return null;   // القاع الهيكلي تحت القمة (بيع)
  let jb = -1; for (let j = i2 + 1; j < n; j++) if (hi ? bars[j].close < S0 : bars[j].close > S0) { jb = j; break; }
  if (jb < 0 || jb < n - 40 || jb >= n - 1) return null;   // كسر حديث بإغلاق
  let Lb = hi ? Infinity : -Infinity, jl = jb; for (let j = jb; j < n - 1; j++) { const v = hi ? bars[j].low : bars[j].high; if (hi ? v < Lb : v > Lb) { Lb = v; jl = j; } }
  if (jl >= n - 2) return null;   // ما زال يصنع قاعاً جديداً
  let rt = false; for (let j = jl + 1; j < n; j++) if (hi ? bars[j].high >= S0 - 0.25 * a : bars[j].low <= S0 + 0.25 * a) { rt = true; break; }
  const e = bars[n - 1].close; if (!rt || (hi ? e <= Lb || e >= H : e >= Lb || e <= H)) return null;   // إعادة اختبار ولم يتجاوز قمة الدايفرجنس
  const sl = H + (hi ? 1 : -1) * 0.1 * a, R = Math.abs(sl - e); if (!(R > 0) || R > 2.5 * a) return null;   // وقف قريب (≤ 2.5 ATR)
  const t1 = Lb, rr1 = Math.abs(e - t1) / R; if (rr1 < 1) return null;   // مخاطرة قليلة مقابل الربح
  const t2 = e + s * Math.max(2 * R, Math.abs(e - t1) * 1.5), t3 = e + s * Math.max(3 * R, Math.abs(e - t1) * 2);
  return { t: bars[n - 1].time * 1000, tf, sid: 'dvbos', sn: 'دايفرجنس + كسر هيكل · Div + BOS', k: hi ? 'sell' : 'buy', e1: r6(e), e2: r6(e), sl: r6(sl), tps: [r6(t1), r6(t2), r6(t3)], rr: Math.round(Math.abs(t3 - e) / R * 100) / 100, ma: null, lm: 5, dv: 1 }; }
function v25DivCont(bars) { if (!bars || bars.length < 120) return 0; const c = bars.map(b => b.close), n = c.length, L = 14, M = 21, W = 21, r = new Array(n).fill(null), ma = new Array(n).fill(null);
  let up = 0, dn = 0; for (let i = 1; i < n; i++) { const d = c[i] - c[i - 1], u = Math.max(d, 0), w = Math.max(-d, 0);
    if (i <= L) { up += u / L; dn += w / L; } else { up = (up * (L - 1) + u) / L; dn = (dn * (L - 1) + w) / L; } if (i >= L) r[i] = dn === 0 ? 100 : 100 - 100 / (1 + up / dn); }
  for (let i = L + M; i < n; i++) { let t = 0; for (let k = i - M + 1; k <= i; k++) t += r[k]; ma[i] = t / M; }
  const e12 = emaArr(c, 12), e26 = emaArr(c, 26), mc = c.map((_, i) => e12[i] - e26[i]);   // v5.1 خط MACD (12·26) حَكَم الدايفرجنس العلوي/السفلي
  const pv = (a, i, hi) => { if (i < W || a[i] == null) return false; for (let k = i - W; k < i; k++) if (a[k] == null || (hi ? a[k] >= a[i] : a[k] <= a[i])) return false; return true; };
  const RH = [], RL = [], CH = [], CL = [];
  for (let i = L + W; i < n; i++) {
    if (pv(r, i, true)) RH.push(i); if (pv(r, i, false)) RL.push(i); const ch = pv(c, i, true), cl = pv(c, i, false);
    if (i >= n - 6 && ch && RH.length >= 2 && CH.length >= 1) { const a1 = RH.at(-2), a2 = RH.at(-1), h1 = CH.at(-1);
      if (r[a2] < r[a1] && c[i] > c[h1] && c[i] > bars[h1].high) return (v25DivCont.lp = bars[i].high, mc[i] < mc[h1] ? -1 : ma[i] != null && r[i] > ma[i] ? 1 : 0); }   // «div.» علوي: MACD قمة أدنى أيضاً ← سلبي مؤكَّد (div 2) · MACD لا يؤكد و RSI فوق المتوسط ← استمرار إيجابي
    if (i >= n - 6 && cl && RL.length >= 2 && CL.length >= 1) { const b1 = RL.at(-2), b2 = RL.at(-1), l1 = CL.at(-1);
      if (r[b2] > r[b1] && c[i] < c[l1] && c[i] < bars[l1].low) return (v25DivCont.lp = bars[i].low, mc[i] > mc[l1] ? 1 : ma[i] != null && r[i] < ma[i] ? -1 : 0); }   // «div.» سفلي: MACD قاع أعلى ← إيجابي مؤكَّد · وإلا مع RSI تحت المتوسط ← استمرار سلبي
    if (ch) CH.push(i); if (cl) CL.push(i); }
  return 0; }

/* ⚓💎 v4.6 دايفرجنس XAUXAG ← الذهب: نفس شرط RSI×المتوسط على نسبة الذهب/الفضة (من شموع الوسيط بنفس الفريم)
   حركة الشارتين متعاكسة (ارتباط سالب) ← دايفرجنس XAUXAG الإيجابي يؤكد دايفرجنساً سلبياً على الذهب (والعكس)
   حركة الشارتين متوافقة (ارتباط موجب) ← دايفرجنس متوافق بنفس الاتجاه · الارتباط: عوائد آخر 40 شمعة، |ρ| ≥ 0.2 وإلا لا حكم */
const RXD = {};
/* ₮💎 v4.7 استحواذ التيثر USDT.D ← البيتكوين: حركته عكسية تماماً على البيتكوين ← دايفرجنس RSI×المتوسط الإيجابي على USDT.D يؤكد دايفرجنساً سلبياً على البيتكوين (يُمنع الشراء) والسلبي يؤكد إيجابياً (يُمنع البيع)
   USDT.D = القيمة السوقية للتيثر ÷ القيمة السوقية الكلية × 100 (CoinMarketCap) · فريمات ≤45د من لقطات 5د لآخر 3 أيام · الأكبر من لقطات ساعة لآخر 40 يوماً */
const CMC = 'https://api.coinmarketcap.com/data-api/v3/', DOMC = {};
async function usdtDomBars(tf, fld) { const sec = SEC[tf], fine = sec <= 2700, key = fine ? '5m' : '1h';
  if (!(key in DOMC)) DOMC[key] = (async () => { const e = Math.floor(Date.now() / 1000), st = e - (fine ? 3 : 40) * 86400, H = { headers: { 'User-Agent': 'Mozilla/5.0' } };
    const [g, c] = await Promise.all([fetch(`${CMC}global-metrics/quotes/historical?convertId=2781&interval=${key}&timeStart=${st}&timeEnd=${e}`, H).then(r => r.json()),
      fetch(`${CMC}cryptocurrency/historical?id=825&convertId=2781&interval=${fine ? '15m' : '1h'}&timeStart=${st}&timeEnd=${e}`, H).then(r => r.json())]);
    const cq = ((c.data || {}).quotes || []).map(q => [Math.floor(Date.parse((q.quote || {}).timestamp || q.timeClose) / 1000), +(q.quote || {}).marketCap]).filter(x => x[1] > 0).sort((a, b) => a[0] - b[0]);
    let k = 0; return ((g.data || {}).quotes || []).map(q => [Math.floor(Date.parse(q.timestamp) / 1000), +(((q.quote || [])[0] || {}).totalMarketCap), +q.btcDominance]).filter(x => x[1] > 0).sort((a, b) => a[0] - b[0])
      .map(([t, cap, bd]) => { while (k + 1 < cq.length && cq[k + 1][0] <= t) k++; return cq.length ? { time: t, close: cq[k][1] / cap * 100, bd } : null; }).filter(Boolean);
  })().catch(e => { console.log('₮ USDT.D error', e.message); return null; });
  const P = await DOMC[key]; if (!P || !P.length) return null; const m = new Map();
  for (const p0 of P) { const p = fld === 'bd' ? { time: p0.time, close: p0.bd } : p0; if (!(p.close > 0)) continue; const b = Math.floor(p.time / sec) * sec, x = m.get(b); if (!x) m.set(b, { time: b, open: p.close, high: p.close, low: p.close, close: p.close }); else { x.high = Math.max(x.high, p.close); x.low = Math.min(x.low, p.close); x.close = p.close; } }   // fld 'bd' = استحواذ البيتكوين BTC.D
  return [...m.values()].sort((a, b) => a.time - b.time); }
/* 🪙🧭 v5.3 اتجاه العملات الأخرى (غير البيتكوين) من: البيتكوين + استحواذ البيتكوين BTC.D + استحواذ التيثر USDT.D — بفحص 40 يوماً على الإيثيريوم (960 ساعة):
   BTC↑ و BTC.D↓ (و USDT.D↓) ← صعود قوي (+3.4% ثم +0.6%، 71% صعود) · BTC→ و BTC.D↓ و USDT.D↓/→ ← صعود · BTC↑ و BTC.D→ و USDT.D↓ ← صعود
   BTC↑ و BTC.D↑ ← ثبات (البيتكوين يسحب السيولة) · BTC↓ و BTC.D↓ ← ثبات/ارتداد · BTC→ و BTC.D→ ← ثبات
   BTC→ و BTC.D↑ ← هبوط (−0.3…−1%) · BTC↓ و BTC.D→ ← هبوط · BTC→ و USDT.D↑ ← هبوط · BTC↓ و BTC.D↑ ← هبوط قوي (−1.7% ثم −1.2%)
   الاتجاه: تغيّر آخر 6 شموع مقارنةً بالتذبذب المعتاد لنفس الفريم (نصف الانحراف المعياري) */
function dir6(B) { if (!B || B.length < 60) return 0; const c = B.map(b => b.close), n = c.length, ch = []; for (let i = Math.max(6, n - 200); i < n; i++) ch.push(c[i] - c[i - 6]);
  const sd = Math.sqrt(ch.reduce((a, v) => a + v * v, 0) / ch.length) || 0, d = c[n - 1] - c[n - 7]; return !sd ? 0 : d > 0.5 * sd ? 1 : d < -0.5 * sd ? -1 : 0; }
function altRegime(b, bd, ud) {   // ← {s: -2..2, t: نص}
  let s = 0;
  if (b > 0 && bd < 0) s = 2; else if (b === 0 && bd < 0 && ud <= 0) s = 1; else if (b > 0 && bd === 0 && ud < 0) s = 1;
  else if (b < 0 && bd > 0) s = -2; else if (b === 0 && bd > 0) s = -1; else if (b < 0 && bd === 0) s = -1; else if (b === 0 && bd === 0 && ud > 0) s = -1; else if (b === 0 && bd < 0 && ud > 0) s = -1;
  const T = { 2: 'صعود قوي', 1: 'صعود', 0: 'ثبات', '-1': 'هبوط', '-2': 'هبوط قوي' }; return { s, t: T[s] }; }
/* 🔗💎 v4.7 BTCETH ← البيتكوين: نسبة البيتكوين/الإيثيريوم من نفس مصدر الشموع وبنفس الفريم · العلاقة تُكتشف بالارتباط (كما XAUXAG):
   متعاكسة ← دايفرجنس BTCETH يؤكد العكس على البيتكوين · متوافقة ← بنفس الاتجاه · |ρ| < 0.2 لا حكم */

function xauxagDiv(G, S) { if (!G || !S || G.length < 80 || S.length < 80) return null;
  const sm = new Map(S.map(b => [b.time, b])), R = [], GA = [];
  for (const b of G) { const s = sm.get(b.time); if (!s || !(s.close > 0) || !(s.open > 0) || !(s.high > 0) || !(s.low > 0)) continue;
    const o = b.open / s.open, c = b.close / s.close, h = Math.max(o, c, b.high / s.high, b.low / s.low), l = Math.min(o, c, b.high / s.high, b.low / s.low);
    R.push({ time: b.time, open: o, high: h, low: l, close: c }); GA.push(b.close); }
  if (R.length < 80) return null; const d = rsiCrossDiv(R);
  const N = 40, x = [], y = []; for (let i = R.length - N; i < R.length; i++) { x.push(Math.log(GA[i] / GA[i - 1])); y.push(Math.log(R[i].close / R[i - 1].close)); }
  const mx = x.reduce((a, v) => a + v, 0) / N, my = y.reduce((a, v) => a + v, 0) / N; let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < N; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; }
  const rho = sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0, g = d && Math.abs(rho) >= 0.2 ? d * Math.sign(rho) : 0;
  return { d, rho: Math.round(rho * 100) / 100, g }; }   // g = الاتجاه المؤكَّد على الذهب
   // 💎 v4.5 حالة دايفرجنس RSI×المتوسط لكل أصل|فريم|مصدر
const DMV = {};   // 🏷 v5.8 اتجاه دايفرجنس RSI+MACD لكل أصل|فريم|مصدر (لاستثناء الفلاتر في بوت التداول)
const RMU = {}, RST = {};   // 🚫 v4.4 RSI فوق المتوسط · حالة تأكيد RSI V25 الحالية — لكل أصل|فريم|مصدر
const XAT = {};   // 🛡 v5.6 ATR14 + EMA20 لكل أصل|فريم|مصدر
const TRD = {};   // آخر اتجاه لكل أصل|فريم|مصدر — يُستخدم أيضاً عند كتابة exec.txt
function rsiSignal(RS, bars, sym, tf, L0) {
  const L = L0 || rsiRun(RS, bars, sym, tf); if (!L) return null;
  const al = L.filter(a => a.bar >= bars.length - 3).at(-1); if (!al) return null;
  const p = al.msg.split('|'), k = p[1], e = +p[2], sl = +p[3], tps = p.slice(4).filter(x => !/^[★Z]/.test(x)).map(Number).filter(isFinite), st = +(p.find(x => /^★/.test(x)) || '★1').slice(1) || 1, zs = +(p.find(x => /^Z/.test(x)) || 'Z0').slice(1) || 0;
  if (!(k === 'buy' || k === 'sell') || !isFinite(e) || !isFinite(sl)) return null;
  const risk = Math.abs(e - sl);
  return { t: bars[Math.min(al.bar, bars.length - 1)].time * 1000, tf, sid: 'rsi25', sn: 'RSI V25 · دايفرجنس RSI + ماكدي ' + '★'.repeat(Math.min(3, st)), k, e1: r6(e), e2: r6(e), sl: r6(sl), tps: tps.map(r6),
    zs: zs || undefined, rr: risk > 0 && tps.length ? Math.round(Math.abs(tps.at(-1) - e) / risk * 100) / 100 : 0, ma: null };
}
function absSignal(ABS, bars, sym, tf) {
  let out; try { out = ABS.run(bars, sym, tf); } catch (e) { return null; }
  const L = (out.labels || []).filter(l => l.i >= bars.length - 1), get = re => { const l = L.filter(x => re.test(x.text)).at(-1); return l ? num(l.text.split('\n')[0].replace(/\)\s*$/, '')) : null; };
  const e1 = get(/^Entry 1/), e2 = get(/^Entry 2/), sl = get(/^SL/);
  const tps = [1, 2, 3].map(n => get(new RegExp('TP\\s*\\(?\\s*' + n + '\\b'))).filter(x => x != null);
  if (e1 == null || sl == null) return null;
  const k = sl < e1 ? 'buy' : 'sell', al = (out.alerts || []).filter(a => /,(buy|sell),/.test(a.msg));
  let bar = bars.length - 1;                                              // أول شمعة في سلسلة التنبيهات الحالية بنفس الاتجاه
  for (let i = al.length - 1; i >= 0; i--) { if (al[i].msg.indexOf(',' + k + ',') === -1) break; bar = al[i].bar; }
  const hi = Math.max(e1, e2 ?? e1), lo = Math.min(e1, e2 ?? e1), risk = Math.abs((hi + lo) / 2 - sl);
  return { t: (bars[Math.min(bar, bars.length - 1)].time) * 1000, tf, sid: 'abs', sn: 'ABS LTF · دخول/وقف/أهداف', k, e1: r6(hi), e2: r6(lo), sl: r6(sl), tps: tps.map(r6),
    rr: risk > 0 && tps.length ? Math.round(Math.abs(tps.at(-1) - (hi + lo) / 2) / risk * 100) / 100 : 0, ma: null };
}

/* 🛡 v1.4 (المتابعة من بداية الإعداد لا من لحظة الاكتشاف) · v1.3 إدارة الصفقة (نفس قواعد المنصة v1.5.2): قبل TP1 الوقف بإغلاق شمعة الفريم خلفه ·
   عند TP1 ✅ جني 75% + الوقف إلى الدخول + السبريد · بعدها الخروج فور ملامسة الدخول ويُحسب الـ75% ربحاً */
const MG_P = 0.75;
const PIP = { XAUUSD: 0.1, XAGUSD: 0.002, BTCUSD: 10, ETHUSD: 1, US30: 10, NAS100: 10, USOIL: 0.1 };
const SPREAD = { XAUUSD: 0.35, XAGUSD: 0.035, BTCUSD: 54, ETHUSD: 3, US30: 3, NAS100: 2, USOIL: 0.04 };
/* v1.5: الدخول عند حافة المنطقة · بعد TP1 الوقف → الدخول + السبريد ثم يتحرك 50 Pips كلما تقدّم السعر 50 Pips */
function tradeMgmt(q, v, sp, step) {
  const MG_PART = q.sid === 'rsi25' ? 0.9 : MG_P;   // v3.5 RSI V25: جني 90% عند TP1 + التأمين
  const d = q.k === 'buy' ? 1 : -1, e = d > 0 ? q.e1 : q.e2, R = { st: 'wait' }, be = e + d * sp;
  let t1 = q.tps[0]; if (q.sid === 'rsi25' && t1 != null && Math.abs(t1 - e) > 70 * step / 50) t1 = e + d * 70 * step / 50;
  if (q.sid === 'rsi25' && q.zs > 0 && t1 != null && Math.abs(t1 - e) > q.zs) t1 = e + d * q.zs;   // v3.7 الدخول الثاني من نفس المنطقة: الجني والتأمين عند 40 نقطة   // v3.6 الجني والتأمين عند TP1 أو +70 نقطة إن كان أبعد
  { const sm = 2 * step; if (t1 != null && Math.abs(t1 - e) > sm) t1 = e + d * sm; }   // 🛡 v6.4 +100 Pips (step = 50 Pips) كما في بوت التداول
  let k = 0; for (; k < v.length; k++) { const b = v[k]; if (b.low <= q.e1 && b.high >= q.e2) break; }
  if (k >= v.length || t1 == null) return R;
  let stg = 0, sl = null, best = null, th = 0; R.st = 'open'; R.et = v[k].time * 1000; R.t1 = t1;   // v6.3 th = الأهداف المحققة فعلاً (TP1 قد يختلف عن مستوى التأمين t1 في RSI V25)   // v2.0 وقت التفعيل (دخول المنطقة)
  R.part = MG_PART; let jj = k; const fin = (st, xp) => { R.st = st; R.xt = v[jj].time * 1000; R.stg = stg; R.sl = sl; R.xp = xp; R.th = th; R.p1 = stg ? MG_PART * (t1 - e) * d : 0; R.pnl = stg ? MG_PART * (t1 - e) * d + (1 - MG_PART) * (xp - e) * d : (xp - e) * d; return R; };
  for (let j = k; j < v.length; j++) { const b = v[j]; jj = j;
    const hx = d > 0 ? b.high : b.low; if (j > k) while (th < q.tps.length && (hx - q.tps[th]) * d >= 0) th++;
    if (!stg) { if (j > k && (d > 0 ? b.high >= t1 : b.low <= t1)) { stg = 1; sl = be; best = d > 0 ? b.high : b.low; continue; }
      if (d > 0 ? b.close < q.sl : b.close > q.sl) return fin('sl', b.close); continue; }
    if (d > 0 ? b.low <= sl : b.high >= sl) return fin(sl === be ? 'be' : 'trail', sl);
    while (stg < q.tps.length && (d > 0 ? b.high >= q.tps[stg] : b.low <= q.tps[stg])) stg++;
    if (th >= q.tps.length && q.tps.length > 1) return fin('tp', q.tps.at(-1));   // v6.3 كل الأهداف تحققت فعلاً
    best = d > 0 ? Math.max(best, b.high) : Math.min(best, b.low);
    const n = Math.floor((best - t1) * d / step); if (n > 0 && (be + d * n * step - sl) * d > 0) sl = be + d * n * step;
  }
  R.stg = stg; R.sl = sl; const c = v.at(-1).close; R.xp = c; R.th = th; R.p1 = stg ? MG_PART * (t1 - e) * d : 0; R.pnl = stg ? MG_PART * (t1 - e) * d + (1 - MG_PART) * (c - e) * d : (c - e) * d; return R;
}
function mgSet(sig, bars, A) {
  sig.mu = Date.now();                                                    // v6.1 آخر متابعة
  const v = bars.filter(b => b.time * 1000 >= (sig.s || sig.t)); if (!v.length) return;
  const pp = PIP[A] || 1, done = sig.m && ['sl', 'be', 'trail', 'tp'].includes(sig.m.st) && sig.m.v === 9;
  if (done && sig.m.et) return;                                                                          // انتهت — تبقى كما هي
  const m = tradeMgmt(sig, v, SPREAD[A] || v.at(-1).close * 0.0002, 50 * pp);
  if (done) { if (m.st === sig.m.st && m.et) { sig.m.et = m.et; if (m.xt) sig.m.xt = m.xt; } else sig.m.et = sig.m.et || 0; return; }   // v2.0 إكمال الوقت فقط
  sig.m = { v: 9, st: m.st, th: m.th || 0, t1: m.t1 != null ? r6(m.t1) : null, stg: m.stg || 0, pp: m.pnl != null ? Math.round(m.pnl / pp * 10) / 10 : 0, p1: m.p1 ? Math.round(m.p1 / pp * 10) / 10 : 0, part: m.part || MG_P, xp: m.xp != null ? r6(m.xp) : null, sl: m.sl != null ? r6(m.sl) : null, et: m.et || null, xt: m.xt || null };
}

/* 🔒 v1.6 الأسواق التقليدية مغلقة من الجمعة 22:00 حتى الأحد 22:00 UTC — التحديث على الكريبتو فقط */
const CRYPTO = /^(BTC|ETH)/;
function mktClosed(t) { const d = new Date(t), w = d.getUTCDay(), h = d.getUTCHours(); return (w === 5 && h >= 22) || w === 6 || (w === 0 && h < 22); }

(async () => {
  let prev = {}; try { prev = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch (e) {}
  await cfgLoad(); console.log('scan cfg:', JSON.stringify(CFG));
  const SQ = await sqSpot(); console.log('swissquote spot:', JSON.stringify(SQ));
  const BRK = await brokerLoad(); console.log('broker bars:', BRK ? Object.keys(BRK).join(',') : 'none');
  const RS = await relaySpot(); console.log('⚡ relay spot:', Object.keys(RS).length, 'assets · bars updated:', relayFix(BRK, RS)); for (const k of ['XAUUSD', 'XAGUSD']) if (RS[k] > 0) SQ[k] = RS[k];   // ⚡ v5.5
  const XR = xauxagAnchor(BRK); if (XR) { console.log('⚓ XAUXAG', XR.v, XR.chg + '%', 'dir', XR.dir); }   // ⚓ v4.0
  const ABS = await absLoad().catch(e => { console.log('ABS load failed: ' + e.message); return null; });
  const RSI25 = await absLoad('p_rsi25').catch(e => { console.log('RSI V25 load failed: ' + e.message); return null; });   // 📈 v3.4
  const now = Date.now(), res = { v: '5.3', cfg: CFG, brk: BRK ? BRKN : undefined, src: BRK ? 'broker' : OA_TOK ? 'oanda' : 'futures', t: now, assets: {} };
  if (XR) res.xr = XR;
  const IM = interMarket(BRK); if (IM) { res.im = IM; console.log('🌐 inter-market', IM.list.map(x => `${x.a} ρ${x.rho} z${x.z} v${x.vote}`).join(' | ')); }   // ⚓ v4.0 مرساة XAUXAG للمنصة والبوت
  for (const [A, [ysym, ar]] of Object.entries(ASSETS)) {
    const P0 = (prev.assets && prev.assets[A]) || {};
    if (!CRYPTO.test(A) && mktClosed(now)) { res.assets[A] = Object.assign({}, P0, { ar, closed: 1 }); console.log(A, 'market closed'); continue; }   // 🔒 عطلة نهاية الأسبوع
    const P = P0, seen = Object.assign({}, P.seen || {});
    for (const k in seen) if (now - seen[k].t > 24 * 36e5) delete seen[k];
    let last = P.last || null, px = null, cnt = 0, errs = [], bsrc;
    const tfs = Object.assign({}, P.tfs || {});
    const MGD = new Set();
    for (const k in tfs) if (k.startsWith('1d|') || now - tfs[k].t > 48 * 36e5 || (/^[^|]+$/.test(k))) delete tfs[k];   // + مفاتيح v1.3 القديمة           // إشارات أقدم من 48 ساعة تُحذف
    for (const [tf, iv, rg, n] of TFS) {
      if (SMALL_TF.includes(tf) && !tfOn(tf)) continue;                    // ⏱ v3.1 غير مفعّل ← لا يُفحص
      // 🕯 ترتيب مصادر الأسعار: 1) الوسيط الحقيقي المربوط (XS عبر بوت التداول) 2) OANDA 3) العقود الآجلة (Yahoo) احتياطاً
      let prim = null, PB = null;
      const bt = TF_BASE[tf], up = (b, f) => f === tf ? b : agg(b, SEC[tf] / SEC[f], SEC[tf]);
      if (BRK && BRK[A] && BRK[A][tf]) prim = ['|xs', BRK[A][tf]];
      else if (BRK && BRK[A] && bt && BRK[A][bt] && up(BRK[A][bt], bt).length >= 100) prim = ['|xs', up(BRK[A][bt], bt)];   // ⏱ v3.2 مجمّع من شموع الوسيط
      else if (OA_TOK && OA_SYM[A]) { try { const of = OA_TF[tf] ? tf : bt, b = up(await oanda(OA_SYM[A], of), of); if (b.length >= 100) prim = ['|oa', b]; } catch (e) { errs.push(tf + '|oa: ' + e.message); } }
      if (prim) bsrc = bsrc || prim[0].slice(1);
      const SRC = prim ? [[prim[0], async () => prim[1]], ['', () => yahoo(ysym, iv, rg).then(x => spotFix(agg(x, n, SEC[tf]), SQ[A])), 1]]   // 1 = إدارة إشارات الآجلة القديمة فقط بلا جديد
                      : [['', () => yahoo(ysym, iv, rg).then(x => spotFix(agg(x, n, SEC[tf]), SQ[A]))]];   // v2.5 الآجلة مُزاحة إلى السعر الفوري
      if (BN[A] && !prim) SRC.push(['|bn', () => { const bf = BN_TF[tf] ? tf : bt; return binance(BN[A], BN_TF[bf]).then(b => up(b, bf)); }]);   // 🟡 v1.7 Binance للكريبتو · v2.9 فقط عند غياب أسعار البروكر المتصل       // 🟡 v1.7 Binance مصدر إضافي للكريبتو (نفس بيانات المنصة)
      for (const [sx, getB, noNew] of SRC) {
      let bars; try { bars = await getB(); } catch (e) { errs.push(tf + sx + ': ' + e.message); continue; }
      if (bars.length && sx === (prim ? prim[0] : '')) px = bars.at(-1).close;
      const VV = bars.slice(-400), found = (noNew || !allow(A, tf)) ? [] : scanBars(VV, tf).filter(f => allow(A, tf, f.sid)),   /* 🎯 v2.8 */ SRCT = { '|bn': 'bn', '|xs': 'xs', '|oa': 'oa' }[sx];
      const sOf = q => VV[Math.min(VV.length - 1, Math.max((q.i | 0) + 1, VV.length - 60))].time * 1000;   // بداية الإعداد كما في المنصة
      const R25L = RSI25 && !noNew && (CFG.c || (ABS_TFS.includes(tf) && allow(A, tf, 'rsi25'))) ? rsiRun(RSI25, bars.slice(-400), A, tf) : null;   // ✅ v3.8
      { const B = bars.slice(-120); let a = 0, n = 0; for (let j = Math.max(1, B.length - 14); j < B.length; j++) { const b = B[j], pc = B[j - 1].close; a += Math.max(b.high - b.low, Math.abs(b.high - pc), Math.abs(b.low - pc)); n++; } let e = B[0] ? B[0].close : 0; const k = 2 / 21; for (const b of B) e = b.close * k + e * (1 - k); XAT[A + '|' + tf + sx] = { atr: n ? a / n : 0, ema: e }; }   // 🛡 v5.6
      const TD = trendDir(bars.slice(-400)); TRD[A + '|' + tf + sx] = TD;   // 🧭 v4.3
      const RU = rsiMaUp(bars.slice(-400)); RMU[A + '|' + tf + sx] = RU;   // 🚫 v4.4
      const HDX = rsiCrossDivX(bars.slice(-400)), HD = HDX ? HDX.d : 0; RHD[A + '|' + tf + sx] = HD; if (HD) console.log(A, tf + sx, '💎 RSI×MA divergence', HD > 0 ? 'bull' : 'bear');   // 💎 v4.5
      let GX = 0; if (A === 'XAUUSD' && sx === '|xs' && BRK && BRK.XAGUSD) { const sv = BRK.XAGUSD[tf] || (bt && BRK.XAGUSD[bt] ? up(BRK.XAGUSD[bt], bt) : null), X = xauxagDiv(bars.slice(-400), sv && sv.slice(-400));
        if (X && X.d) { GX = X.g; console.log(A, tf + sx, '⚓💎 XAUXAG divergence', X.d > 0 ? 'bull' : 'bear', 'ρ', X.rho, '→ gold', GX > 0 ? 'buy' : GX < 0 ? 'sell' : '—'); } }   // ⚓💎 v4.6
      const EX = []; if (GX) EX.push([GX, ' ⚓💎 XAUXAG']);
      if (HD && HDX) dpvAdd(A, tf, HD, HDX.p2, bars);   // 📌 v5.3
      DMV[A + '|' + tf + sx] = 0; { let DM = divRsiMacd(bars.slice(-400));   // 📊 v5.2 على الفريمات الأصغر من 30د يلزم توافق فريم 30د (فحص: 15m ≈42% نجاح وحده · 30m/1h ≈65%)
        const DLI = divRsiMacd.li;   // 📉 v5.9 دايفرجنس الفريمات الصغيرة على فريمها نفسه (أُلغي شرط تأكيد 30m)
        DMV[A + '|' + tf + sx] = DM;
        if (DM && !noNew && SEC[tf] <= 3600 && allow(A, tf, 'dvbos')) { const a = dvBos(bars.slice(-400), DM, DLI, tf); if (a) { if (SRCT) a.src = SRCT; const key = `${tf}|dvbos|${a.k}|${a.sl}${sx}`, kt = tf + '|dvbos' + sx; console.log(A, tf + sx, '📉 div+BOS', a.k, 'e', a.e1, 'sl', a.sl, 'tp1', a.tps[0]); if (!seen[key]) { seen[key] = { t: now, m: a.sl }; tfs[kt] = a; if (!last || a.t > last.t) last = a; } else if (!tfs[kt]) tfs[kt] = a; cnt++; } } if (DM) { if (SEC[tf] >= 1800) dpvAdd(A, tf, DM, divRsiMacd.lp, bars); EX.push([DM, DM > 0 ? ' 📊 div RSI+MACD ↑' : ' 📊 div RSI+MACD ↓']); console.log(A, tf + sx, '📊 RSI+MACD divergence', DM > 0 ? 'bullish → buy' : 'bearish → sell'); } }   // 📊 v5.1
      { v25DivCont.lp = null; const V2 = v25DivCont(bars.slice(-400)); if (V2) { dpvAdd(A, tf, V2, v25DivCont.lp, bars); EX.push([V2, V2 > 0 ? ' 💚 div.+ RSI' : ' 🔻 div.− RSI']); console.log(A, tf + sx, '💚 V25 div + RSI/MA', V2 > 0 ? 'bullish → buy' : 'bearish → sell'); } }   // 💚 v5.0
      if (A === 'BTCUSD' && (sx === '|xs' || sx === '|bn')) {   // ₮💎 🔗💎 v4.7
        try { const UD = await usdtDomBars(tf), d = UD && UD.length >= 80 ? rsiCrossDiv(UD.slice(-400)) : 0; console.log(A, tf + sx, '₮ USDT.D bars', UD ? UD.length : 0, d ? (d > 0 ? 'bull div → BTC sell' : 'bear div → BTC buy') : '');
          if (d) EX.push([-d, ' ₮💎 USDT.D']); } catch (e) { errs.push(tf + ' USDT.D: ' + e.message); }
        try { let ev = null; if (sx === '|xs' && BRK && BRK.ETHUSD) ev = BRK.ETHUSD[tf] || (bt && BRK.ETHUSD[bt] ? up(BRK.ETHUSD[bt], bt) : null);
          else if (sx === '|bn') { const bf = BN_TF[tf] ? tf : bt; ev = up(await binance(BN.ETHUSD, BN_TF[bf]), bf); }
          const X = ev ? xauxagDiv(bars.slice(-400), ev.slice(-400)) : null; if (X && X.rho != null) console.log(A, tf + sx, '🔗 BTCETH', X.d ? (X.d > 0 ? 'bull div' : 'bear div') : 'no div', 'ρ', X.rho, X.g ? '→ BTC ' + (X.g > 0 ? 'buy' : 'sell') : '');
          if (X && X.g) EX.push([X.g, ' 🔗💎 BTCETH']); } catch (e) { errs.push(tf + ' BTCETH: ' + e.message); } }
      if (A !== 'BTCUSD' && (BN[A] || /^(ETH|LTC|XRP|ZEC|TRX|XMR|EOS|NEO|SOL|ADA|DOGE|BNB|DOT|LINK|BCH|XLM|AVAX)USD$/.test(A)) && (sx === '|xs' || sx === '|bn')) {   // 🪙🧭 v5.3
        try { let bv = null; if (sx === '|xs' && BRK && BRK.BTCUSD) bv = BRK.BTCUSD[tf] || (bt && BRK.BTCUSD[bt] ? up(BRK.BTCUSD[bt], bt) : null);
          else { const bf = BN_TF[tf] ? tf : bt; bv = up(await binance(BN.BTCUSD, BN_TF[bf]), bf); }
          const [UD, BD] = await Promise.all([usdtDomBars(tf), usdtDomBars(tf, 'bd')]), db = dir6(bv), dd = dir6(BD), du = dir6(UD), G = altRegime(db, dd, du);
          console.log(A, tf + sx, '🧭 alt regime: BTC', db, 'BTC.D', dd, 'USDT.D', du, '→', G.t);
          if (G.s) EX.push([Math.sign(G.s), ' 🧭 ' + G.t + ' (BTC·BTC.D·USDT.D)']); } catch (e) { errs.push(tf + ' alt regime: ' + e.message); } }
      const TX = []; { const DH = divHist(bars.slice(-400)); if (DH) { dpvAdd(A, tf, DH.d, DH.p, bars); TX.push([DH.d, DH.t === 'reg' ? ' 🏔 div تاريخي' : ' 🏔 div تاريخي مخفي']); console.log(A, tf + sx, '🏔 historical divergence', DH.t, DH.d > 0 ? 'bullish' : 'bearish'); } }   // 🏔 v5.4 وسم فقط
      RXD[A + '|' + tf + sx] = EX.map(x => x[0]);
      const hdK = k => { const w = k === 'buy' ? 1 : -1; return (HD && HD !== w) || EX.some(x => x[0] !== w); },
            hdTag = o => { const w = o.k === 'buy' ? 1 : -1; if (HD && HD === w) o.sn = (o.sn || o.sid) + ' 💎 RSI×MA'; for (const x of EX.concat(TX)) if (x[0] === w) o.sn = (o.sn || o.sid) + x[1]; };
      for (let i = found.length - 1; i >= 0; i--) if (hdK(found[i].k)) { console.log(A, tf + sx, '💎 div tag (→EA)', found[i].sid, found[i].k); found[i].bk = (found[i].bk || '') + 'D'; } else hdTag(found[i]);   // 🏷 v5.8 لا يُحذف: يُوسم ويقرر بوت التداول   // 💎 v4.5 يُمنع عكس الدايفرجنس · الموافق يُوسم قوياً
      /* 💎📈 v4.8 صفقة مستقلة من دايفرجنس RSI×المتوسط (ناجحة بالمراجعة) ← بلوت مضاعف ×2: دخول عند تأكيد القاع/القمة 2 · الوقف خلفها بـ 0.2 ATR · TP1 = القمة (القاع) بين النقطتين (التأمين) · TP2 = ضعف المسافة · TP3 = ثلاثة أضعاف */
      if (!noNew && allow(A, tf, 'rxm')) { const DX = rsiCrossDivX(bars.slice(-400)), VB = bars.slice(-400);
        if (DX && DX.i2 >= VB.length - 1 - 3 - 3) { const d = DX.d, k = d > 0 ? 'buy' : 'sell', px = VB.at(-1).close;
          let atr = 0; for (let j = VB.length - 14; j < VB.length; j++) atr += Math.max(VB[j].high - VB[j].low, Math.abs(VB[j].high - VB[j - 1].close), Math.abs(VB[j].low - VB[j - 1].close)); atr /= 14;
          /* v4.9 بعد إعادة الفحص (217 إشارة · 3 أصول × 15m/30m/1h): تأكيد شمعة + وقف 0.5 ATR + جني 50% عند 0.7R مع التأمين ← الوقف قبل الهدف 32% بدل 45% ومتوسط الربح 0.18R بدل 0.07R */
          const B1 = VB.at(-2), B2 = VB.at(-3), conf = B1 && B2 && (d > 0 ? B1.close > B2.high : B1.close < B2.low);   // شمعة تأكيد: إغلاق فوق قمة السابقة (شراء) · تحت قاعها (بيع)
          const sl = d > 0 ? DX.p2 - 0.5 * atr : DX.p2 + 0.5 * atr, risk = Math.abs(px - sl);
          const sw = DX.mid != null && (DX.mid - px) * d >= 0.8 * risk ? DX.mid : px + d * risk, st = Math.abs(sw - px);   // القمة/القاع بين النقطتين ← مقياس TP2/TP3
          const a = { t: VB[DX.i2].time * 1000, tf, sid: 'rxm', sn: '💎 دايفرجنس RSI×MA · لوت ×2', k, e1: r6(px), e2: r6(px), sl: r6(sl), tps: [px + d * 0.7 * risk, px + d * 2 * st, px + d * 3 * st].map(r6), rr: risk > 0 ? Math.round(3 * st / risk * 100) / 100 : 0, ma: null, lm: 2, pt: 0.5 };
          if (!conf) console.log(A, tf + sx, '💎📈 RSI×MA waiting confirmation candle', k);
          else if (risk > 0 && (px - sl) * d > 0 && !(TD && TD !== d) && RU && (d > 0 ? RU.up && !RU.dn : RU.dn && !RU.up) && !EX.some(x => x[0] !== d)) {   // تقاطع RSI مع المتوسط حاضر بقوة باتجاه الصفقة (الشمعة المغلقة والجارية)
            hdTag(a); if (SRCT) a.src = SRCT; const key = `${tf}|rxm|${k}|${a.t}${sx}`, kt = tf + '|rxm' + sx;
            if (!seen[key]) { seen[key] = { t: now, m: a.sl }; xrTag(A, a, XR); imTag(A, a, IM); tfs[kt] = a; if (!last || a.t > last.t) last = a; console.log(A, tf + sx, '💎📈 RSI×MA trade', k, 'e', a.e1, 'sl', a.sl, 'tp', a.tps.join('/')); } else if (!tfs[kt]) tfs[kt] = a; cnt++; }
          else console.log(A, tf + sx, '💎📈 RSI×MA trade blocked', k); } }
      for (let i = found.length - 1; i >= 0; i--) if (rmBlock(RU, found[i].k)) { console.log(A, tf + sx, 'RSI/MA tag (→EA)', found[i].sid, found[i].k); found[i].bk = (found[i].bk || '') + 'R'; }   // 🏷 v5.8   // 🚫 v4.4 لا بيع وRSI فوق المتوسط · لا شراء وRSI تحته
      for (let i = found.length - 1; i >= 0; i--) if (TD && TD !== (found[i].k === 'buy' ? 1 : -1)) { console.log(A, tf + sx, 'trend tag (→EA)', found[i].sid, found[i].k); found[i].bk = (found[i].bk || '') + 'T'; }   // 🏷 v5.8   // 🧭 v4.3 لا صفقة عكس اتجاه السوق
      if (CFG.c && RSI25 && R25L) { const s0 = rsiState(R25L, bars.slice(-400)); RST[A + '|' + tf + sx] = s0 ? s0.k : '-'; }   // 🚫 v4.4 حالة التأكيد الحالية
      if (CFG.c && RSI25) { const st = rsiState(R25L, bars.slice(-400)); for (let i = found.length - 1; i >= 0; i--) { if (!st || st.k !== found[i].k) found.splice(i, 1); else found[i].sn += ' ✅ RSI V25'; } }   // ✅ v3.8 تأكيد المدارس بـ RSI V25 (تحييد الضوضاء)
      if (ABS && ABS_TFS.includes(tf) && !noNew && allow(A, tf, 'abs')) {                                   // 🎯 ABS LTF
        const a = absSignal(ABS, bars.slice(-400), A, tf);
        if (a && CFG.c && RSI25) { const st = rsiState(R25L, bars.slice(-400)); if (!st || st.k !== a.k) a.no = 1; else a.sn = (a.sn || 'ABS LTF') + ' ✅ RSI V25'; }   // ✅ v3.9 تأكيد ABS LTF بـ RSI V25
        if (a && TD && TD !== (a.k === 'buy' ? 1 : -1)) a.bk = (a.bk || '') + 'T';   // 🏷 v5.8 (كان يُحذف)
        if (a && rmBlock(RU, a.k)) a.bk = (a.bk || '') + 'R';   // 🏷 v5.8 (كان يُحذف)
        if (a && hdK(a.k)) a.bk = (a.bk || '') + 'D'; else if (a) hdTag(a);   // 💎 v4.5
        if (a && !a.no) { if (SRCT) a.src = SRCT; const key = `${tf}|abs|${a.k}|${a.sl}${sx}`, kt = tf + '|abs' + sx; if (!seen[key]) { seen[key] = { t: now, m: a.sl };
          xrTag(A, a, XR); imTag(A, a, IM); tfs[kt] = a; if (!last || a.t > last.t) last = a; } else if (!tfs[kt]) tfs[kt] = a; cnt++; }
      }
      if (RSI25 && ABS_TFS.includes(tf) && !noNew && allow(A, tf, 'rsi25')) {                               // 📈 v3.4 RSI V25
        const a = rsiSignal(RSI25, bars.slice(-400), A, tf, R25L);
        if (a && (rmBlock(RU, a.k) || hdK(a.k) || (TD && TD !== (a.k === 'buy' ? 1 : -1)))) { a.bk = (rmBlock(RU, a.k) ? 'R' : '') + (hdK(a.k) ? 'D' : '') + (TD && TD !== (a.k === 'buy' ? 1 : -1) ? 'T' : ''); console.log(A, tf + sx, 'tag rsi25 (→EA)', a.bk, a.k); }   // 🏷 v5.8
        if (a) { hdTag(a); if (SRCT) a.src = SRCT; const key = `${tf}|rsi25|${a.k}|${a.sl}${sx}`, kt = tf + '|rsi25' + sx; if (!seen[key]) { seen[key] = { t: now, m: a.sl };
          xrTag(A, a, XR); imTag(A, a, IM); tfs[kt] = a; if (!last || a.t > last.t) last = a; } else if (!tfs[kt]) tfs[kt] = a; cnt++; }
      }
      cnt += found.length;
      for (const f of found) {
        const key = `${tf}|${f.sid}|${f.k}${sx}`, r = seen[key];
        if (r && now - r.t <= 6 * 36e5 && Math.abs(f.mid - r.m) <= 2 * f.a) { const o = tfs[key]; if (o && !o.s) { o.s = sOf(f.q); delete o.m; } continue; }   // ليست جديدة
        seen[key] = { t: now, m: r6(f.mid) };
        const sig = { t: now, s: sOf(f.q), tf, sid: f.sid, sn: f.sn, k: f.k, e1: r6(f.q.e1), e2: r6(f.q.e2), sl: r6(f.q.sl), tps: f.q.tps.map(r6), rr: Math.round(f.q.rr * 100) / 100, ma: f.q.ma || null, bk: f.bk || undefined };
        if (SRCT) sig.src = SRCT;
        xrTag(A, sig, XR); imTag(A, sig, IM);                                                 // ⚓ v4.0
        tfs[key] = sig;                                                    // v1.4: كل مدرسة/اتجاه/فريم/مصدر على حدة
        if (!last || sig.t > last.t || (sig.t === last.t && TF_RANK[sig.tf] > TF_RANK[last.tf])) last = sig;
      }
      const sfx = kk => (kk.match(/\|(bn|xs|oa)$/) || [''])[0];
      for (const kk in tfs) if (kk.split('|')[0] === tf && sfx(kk) === sx) { mgSet(tfs[kk], bars, A); MGD.add(kk); }
      if (sx === (prim ? prim[0] : '')) PB = bars;
      }
      // 🛑 v6.1 إشارات مصدر لم تُجلب شموعه هذه المرة (مثل الآجلة) ← تُدار بشموع المصدر الأساسي لنفس الفريم حتى لا تبقى «جارية» مجمّدة
      /* v6.3: أُلغي — إدارة إشارة بشموع مصدر آخر تعطي نتائج خاطئة (فرق الآجلة/الفوري) */
    }
    if (last) { const L = Object.values(tfs).find(x => x.t === last.t && x.tf === last.tf && x.sid === last.sid && x.k === last.k); if (L) last = L; }
    res.assets[A] = { bsrc, ar, px: px != null ? r6(px) : (P.px || null), last, tfs, active: cnt, seen, err: errs.length ? errs : undefined };
    console.log(A, 'active', cnt, 'last', last ? `${last.tf} ${last.sid} ${last.k}` : '-', errs.join(' | '));
  }
  // 🎯 v6.1 مصدر العرض الواحد لكل أصل: الوسيط (xs) ← OANDA (oa) ← الآجلة/Binance (كما في «ملخص صفقات اليوم»)
  // 🔌 v6.5 مصدر البروكر (xs/oa) يُعتمد فقط ما دام متصلاً فعلاً في هذه الدورة (bsrc) — إذا انقطع يُعرض المصدر الاحتياطي (Binance للكريبتو · الآجلة للباقي)
  //        بدل إخفاء إشاراته بسبب إشارات البروكر القديمة المحفوظة 48 ساعة
  const dsrc = (T, b) => b === 'xs' ? '|xs' : b === 'oa' ? '|oa' : '';
  const dshow = (T, q, b) => { const sx = dsrc(T, b); return sx ? q.endsWith(sx) : !/\|(xs|oa)$/.test(q) && (q.endsWith('|bn') || !T[q + '|bn']); };
  if (prev.hdv !== 9) { prev.hd = {}; console.log('📅 rebuild daily results (v9)'); }   // 🔁 v6.1 إعادة بناء النتائج بعد إعادة الحساب
  res.hdv = 9;
  // 📅 v6.0 النتائج اليومية لكل أصل: كل صفقة مغلقة تُحسب مرة واحدة (m.hc) — نفس اختيار «ملخص صفقات اليوم» (بلا اليومي · نسخة Binance إن وُجدت)
  res.hd = (prev && prev.hd) || {};
  for (const [A, S] of Object.entries(res.assets)) { const T = S && S.tfs || {};
    for (const [q, L] of Object.entries(T)) { const m = L.m || {}; if (m.hc || L.tf === '1d' || !dshow(T, q, S.bsrc)) continue;
      if (!['tp', 'be', 'trail', 'sl'].includes(m.st) || !m.xt) continue;
      const dy = new Date(m.xt).toISOString().slice(0, 10), D = res.hd[dy] = res.hd[dy] || {}, r = D[A] = D[A] || [0, 0, 0];
      r[0]++; r[1] = Math.round((r[1] + (+m.pp || 0)) * 10) / 10; if ((+m.pp || 0) > 0) r[2]++; m.hc = 1; } }
  for (const dy of Object.keys(res.hd)) if (now - Date.parse(dy) > 62 * 864e5) delete res.hd[dy];
  fs.writeFileSync(OUT, JSON.stringify(res));
  // v2.1 🤖 ملف مختصر لبوت التداول MT5 (exec.txt): الصفقات الجارية التي لم تحقق TP1 — يقرؤه البوت مباشرة من GitHub
  // السطر: id;asset;tf;side(1/-1);px;sl;tp1;tp2;tp3;et(ms);step;school;sid;lotMult;tp1Part;zoneLo;zoneHi;tags(D/R/-);divOK(1/0)
  const hid = x => { let h = 0; for (let i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const ex = ['#AAFX exec v1;' + now];
  for (const [A, S] of Object.entries(res.assets)) {
    if (!S || S.closed || !S.tfs || S.px == null) continue;
    const C = [];
    for (const [kk, L] of Object.entries(S.tfs)) {
      const m = L.m || {}; if (m.st !== 'open' || m.stg || !m.et || !L.tps || !L.tps.length || L.tf === '1d') continue;
      if (!allow(A, L.tf, L.sid)) continue;                                // 🎯 v2.8 غير المختار لا يُرسل لبوت التداول
      { const td = TRD[A + '|' + L.tf + (L.src && L.src !== '' && kk.endsWith('|' + L.src) ? '|' + L.src : '')]; const tdT = td && td !== (L.k === 'buy' ? 1 : -1) ? 'T' : '';  const ck = A + '|' + L.tf + (L.src && kk.endsWith('|' + L.src) ? '|' + L.src : '');
        L._bk = (L.bk || '') + (((RXD[ck] || []).some(g => g !== (L.k === 'buy' ? 1 : -1)) || (RHD[ck] && RHD[ck] !== (L.k === 'buy' ? 1 : -1))) ? 'D' : '') + (rmBlock(RMU[ck], L.k) ? 'R' : '') + tdT; L._dv = DMV[ck] === (L.k === 'buy' ? 1 : -1) ? 1 : 0;   // 🏷 v5.8 الفلتران يُرسلان كوسوم لبوت التداول (يقرر مع الاستثناء)   // 🚫 v4.4 لا بيع وRSI فوق المتوسط · لا شراء وRSI تحته
        if (/RSI V25/.test(L.sn || '') && L.sid !== 'rsi25' && RST[ck] && RST[ck] !== L.k) { console.log(A, 'no fresh divergence exec', L.tf, L.sid, L.k); continue; } }   // 🚫 v4.4 التأكيد يجب أن يكون قائماً الآن   // 🧭 v4.3 لا تُرسل صفقة عكس اتجاه السوق الحالي
      if (A === 'XAUUSD' && L.im && L.im.a >= 2 && !L.im.f) { console.log(A, 'inter-market block', L.tf, L.sid, L.k); continue; }   // 🌐 v4.2 النفط/الداو/الناسداك ضد الصفقة (2 أو أكثر ولا تأييد) ← لا تُنفَّذ
      if (S.bsrc ? L.src !== S.bsrc : (L.src === 'bn' && S.tfs[kk.replace(/\|bn$/, '')])) continue;   // v2.2 حساب مربوط ← إشارات أسعار الوسيط فقط
      C.push({ id: hid(A + '|' + kk + '|' + L.t), tf: L.tf, sd: L.k === 'buy' ? 1 : -1, et: m.et, lo: Math.min(L.e1, L.e2), hi: Math.max(L.e1, L.e2), sl: dpvSL(A, L), tps: L.tps, sn: String(L.sn || L.sid).split(' · ')[0].replace(/[;+]/g, ','), sid: L.sid || '', lm: L.lm || (L.sid === 'rxm' ? 2 : 1), pt: L.pt || (L.sid === 'rxm' ? 0.5 : 0), bk: L._bk || '', dv: L._dv || L.dv || 0 });
    }
    // 🤝 v3.0 توافق المدارس: نفس الأصل + الفريم + الاتجاه + المنطقة + الوقت ← صفقة واحدة باسم كل المدارس · وإذا عاكستها مدرسة واحدة بنفس الوقت والمنطقة تُلغى المعاكسة
    const TFS = { '1m': 60, '5m': 300, '15m': 900, '30m': 1800, '1h': 3600, '4h': 14400, '1d': 86400 };
    const near = (x, y) => x.tf === y.tf && Math.abs(x.et - y.et) <= 2 * (SEC[x.tf] || 900) * 1000 &&
      Math.max(x.lo, y.lo) <= Math.min(x.hi, y.hi) + Math.max(x.hi - x.lo, y.hi - y.lo, 0.001 * S.px);
    C.sort((x, y) => x.et - y.et || (x.sid < y.sid ? -1 : 1));
    const G = [];
    for (const c of C) { const g = G.find(g => g.sd === c.sd && g.m.some(o => near(o, c))); if (g) g.m.push(c); else G.push({ sd: c.sd, m: [c] }); }
    for (const g of G) {
      const opp = G.filter(o => o !== g && o.sd !== g.sd && o.m.some(x => g.m.some(y => near(x, y))));
      if (opp.some(o => o.m.length > g.m.length) || (g.m.length === 1 && opp.some(o => o.m.length >= 2))) { console.log(A, 'cancel opposite', g.m.map(x => x.sn).join('+')); continue; }   // الأقلية المعاكسة تُلغى
      const f = g.m[0], names = [...new Set(g.m.map(x => x.sn))].join('+');
      ex.push([f.id, A, f.tf, f.sd, S.px, f.sl, f.tps[0], f.tps[1] || 0, f.tps[2] || 0, f.et, r6(50 * (PIP[A] || 1)), names, [...new Set(g.m.map(x => x.sid).filter(Boolean))].join('+'), Math.max(1, ...g.m.map(x => x.lm || 1)), g.m.some(x => x.pt > 0) ? Math.max(...g.m.map(x => x.pt || 0)) : 0, r6(Math.min(...g.m.map(x => x.lo))), r6(Math.max(...g.m.map(x => x.hi))), [...new Set(g.m.map(x => x.bk || '').join(''))].sort().join('') || '-', g.m.some(x => x.dv) ? 1 : 0].join(';'));   // v5.8 + وسوم الفلاتر (18: D دايفرجنس معاكس/XAUXAG · R RSI تحت/فوق متوسطه · T عكس اتجاه السوق) + دايفرجنس RSI+MACD موافق (19)   // v5.7 + مدى الدخول (16 · 17)   // v4.9 + نسبة الجني عند TP1 (15) · 0 = الافتراضي 75%   // v4.8 + مضاعف اللوت (14)   // v2.4 + رمز المدرسة · v3.0 + أسماء المدارس المتوافقة
      if (g.m.length > 1) console.log(A, 'consensus', f.tf, f.sd > 0 ? 'buy' : 'sell', names);
    }
  }
  for (const [A, S] of Object.entries(res.assets)) { if (!S || S.closed || !S.tfs) continue; const seen = new Set();   // 🚪 v5.6 الإشارات الجارية: !;asset;tf;side;et(ms)
    for (const [kk, L] of Object.entries(S.tfs)) { const m = L.m || {}; if (m.st !== 'open' || L.tf === '1d') continue; if (S.bsrc ? L.src !== S.bsrc : (L.src === 'bn' && S.tfs[kk.replace(/\|bn$/, '')])) continue;
      const key = L.tf + '|' + L.k; if (seen.has(key)) continue; seen.add(key); ex.push(['!', A, L.tf, L.k === 'buy' ? 1 : -1, m.et || 0].join(';')); } }
  fs.writeFileSync(path.join(path.dirname(path.resolve(OUT)), 'exec.txt'), ex.join('\n') + '\n');
  // v2.7 📋 board.txt لداشبورد بوت التداول: كل الصفقات بحالاتها (قيد الانتظار · جارية · مؤمّنة 75% · مغلقة) — آخر 48 ساعة
  // السطر: grp;asset;tf;side;school;t;et;xt;pp;e;sl;tp1   grp: W انتظار · R جارية · S مؤمّنة · T أهداف · B تأمين · L وقف
  const bd = ['#AAFX board v1;' + now];
  for (const [A, S] of Object.entries(res.assets)) for (const [kk, L] of Object.entries(S.tfs || {})) {
    const m = L.m || {}; if (now - (L.t || 0) > 2 * 864e5 || L.tf === '1d') continue;
    if (!dshow(S.tfs, kk, S.bsrc)) continue;
    const g = m.st === 'open' ? (m.stg ? 'S' : 'R') : m.st === 'tp' ? 'T' : (m.st === 'be' || m.st === 'trail') ? 'B' : m.st === 'sl' ? 'L' : 'W';
    bd.push([g, A, L.tf, L.k === 'buy' ? 1 : -1, String(L.sn || L.sid).split(' · ')[0].replace(/;/g, ','), L.t || 0, m.et || 0, m.xt || 0, m.pp != null ? m.pp : '', L.k === 'buy' ? L.e1 : L.e2, L.sl, (L.tps || [])[0] || ''].join(';'));
  }
  fs.writeFileSync(path.join(path.dirname(path.resolve(OUT)), 'board.txt'), bd.join('\n') + '\n');
})();
