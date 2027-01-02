/* ===================================================================
   feed.js · v2.31 · 2027-01-02 — v2.31: 🐞 «DJ» كان يطابق USDJPY فيُعرض كداو جونز · v2.30: 🔌 مصدر العرض = البروكر فقط ما دام متصلاً وإلا Binance/الآجلة — v2.29 · 2026-12-31 — v2.29: 🌐 بطاقة تحديث الصفقة وأسماء المدارس والأوقات بلغة واجهة المستخدم (en/de/fr/tr/es) — v2.28: حذف «حساب الديمو / حساب ديمو / حسابات ديمو» من سطر قائمة المراقبة والملاحظة أسفل الملخص — v2.27: حذف «حساب ديمو» من عنوان ملخص صفقات اليوم — v2.26: 📅 نتائج الأسبوع والشهر في إطار واضح بعرض كامل من بداية السطر مثل حصيلة اليوم (لكل أصل وللكل) — v2.25: 🎨 نقاط الحصيلة أخضر للربح وأحمر للخسارة · كل جزء (الرمز + العدد + النقاط) في سطر واحد لا ينقسم — v2.24: 📊 حصيلة اليوم = الصافي (الأرباح − الخسائر + الجارية) مع تفصيل: نقاط الجارية · نقاط المغلقة بربح · عدد ونقاط وقف اليوم — v2.23: 🧮 تصحيح حساب النقاط اللحظي: مستوى التأمين الفعلي (t1 · RSI V25 عند +70 Pips) ونسبة الجني الفعلية (90%/75%) بدل TP1 و75% — كان يضخّم الأرباح · الأهداف المحققة فعلاً (th) على البطاقة والقوائم · v2.22: 🎯 مصدر واحد لكل أصل في الملخص وحالة الصفقات (الوسيط ← OANDA ← الآجلة/Binance) — لا نسخ مكررة من الآجلة على الأصول المربوطة بالوسيط · v2.21: 🧊 الصفقات المفتوحة/المنتظرة التي توقف الماسح عن متابعتها (مصدر أسعار لم يعد يُفحص، mu أقدم من 30 دقيقة) لا تظهر ولا تُحسب · v2.20: ⏱ الرصد = دخول السعر منطقة التحليل (= التفعيل) ثم «تأكيد الإشارة» لاحقاً عند اكتمال الإعداد — لا رصد بعد التفعيل · v2.19: 📌 «الإجراء الآن» يذكر رقم وقف الخسارة الواجب وضعه الآن ومستوى تحريكه التالي · v2.18: 🛑 تمييز سعر الوقف (والوقف الحالي بعد التأمين) · 💰 نقاط الصفقة: الجني + الباقي = الإجمالي بعد الجني وبعد الإغلاق · 📅 نتائج الأسبوع والشهر لكل أصل ولكل الأصول (signals.json → hd) · v2.17: 🧾 ملخص صفقات اليوم يعرض فقط الصفقات الجارية + المغلقة اليوم بربح (الأهداف · بعد الجني على الدخول أو على الوقف المتحرك) — لا صفقات منتهية من أيام سابقة ولا إشارات بانتظار الدخول · الحصيلة = صفقات اليوم (يُحسب فيها وقف اليوم) · v2.16: لا ارتجاف عند مرور الماوس على الملخص · «بانتظار الدخول» من كل الإشارات · v2.15: ⚡ أسعار البروكر اللحظية من خادم Cloudflare (AAFX Relay) · v2.14: ⏱ تسميات كل فريمات الرادار (M1…M45 · H1…H4) · v2.13: ⏱ عرض إشارات الفريمات الصغيرة M1 · M5 · v2.12: 🔐 طلب التحليل لمشتركي «بوت التحليل الآلي AI» (رابط الاشتراك عند الرفض) · v2.11: رسالة «تم استلام طلبك» (الطلب يُنفَّذ في الخلفية) · v2.10: حذف كلمة «الرابحة» من نصوص بطاقات الصفقات · v2.9: 🎁 قائمة أصول طلب التحليل موسّعة (معادن · طاقة · مؤشرات · أسهم · فوركس · كريبتو) · v2.8: 🔒 قسم «حالة الصفقات» بنفس شروط «ملخص صفقات اليوم» (زائر 3 أيام · مسجّل 14 يوماً · عدد محدود لغير المشتركين) · 👑 المالك والمشترك بلا حدود · v2.7: 🟢 أسعار الكريبتو (BTC · ETH) الحية من البروكر المتصل عبر بوت التداول أولاً، وBinance احتياطاً فقط · v2.6: التحديث اللحظي لا يغيّر الأقسام المفتوحة ولا موضع التمرير ولا يعيد الرسم والماوس فوق اللوحة · v2.5: v2.5: 📋 لوحة حالة الصفقات (انتظار · جارية · مؤمّنة · مغلقة) · v2.4: v2.4: الأسعار الحية لكل الأصول من البروكر المتصل (الأولوية XS) · v2.3: v2.3: وسم OANDA · v2.2: v2.2: وسم XS لإشارات أسعار الوسيط الحقيقي · v2.1: v2.1: 📅 تاريخ ووقت تفعيل الصفقة وإغلاقها في السطر وبطاقة التحديث
   (v1.0 · 2026-12-13)
   Live cards from the ABU AYOUB FX management bot (?site=feed) and the
   economic calendar (?cal=week): news update · news impact · daily
   multi-timeframe analysis (rotating) · winning trade updates · day summary
   =================================================================== */
(() => {
const BOT = 'https://script.google.com/macros/s/AKfycbzKmNdppq-e_VoHG47yG-zosu6m7g4_jSLLf4F1DcNI3QAYh0z00bs8GatwuMchN-a7/exec';
const AS = {
  XAUUSD: { ar: 'الذهب', ic: '🥇', pip: 0.1 }, XAGUSD: { ar: 'الفضة', ic: '🥈', pip: 0.01 }, BTCUSD: { ar: 'البيتكوين', ic: '₿', pip: 10 },
  ETHUSD: { ar: 'الإيثيريوم', ic: 'Ξ', pip: 1 }, US30: { ar: 'داو جونز', ic: '🏛', pip: 1 }, NAS100: { ar: 'ناسداك 100', ic: '💻', pip: 1 }, USOIL: { ar: 'النفط WTI', ic: '🛢', pip: 0.01 }
};
const ORDER = Object.keys(AS);
/* 🌐 v2.29 لغة واجهة الموقع (نفس إعداد المنصة aafx_lang) — بطاقة التحديث والنصوص المتغيرة بنفس لغة المستخدم */
const LG = (() => { try { return JSON.parse(localStorage.getItem('aafx_lang')) || 'both'; } catch (e) { return 'both'; } })(), ARU = LG === 'both' || LG === 'ar';
const W = (ar, en, de, fr, tr, es) => ARU ? ar : (({ en, de, fr, tr, es })[LG] ?? en);
const ASN = { XAUUSD: ['Gold', 'Gold', 'Or', 'Altın', 'Oro'], XAGUSD: ['Silver', 'Silber', 'Argent', 'Gümüş', 'Plata'], BTCUSD: ['Bitcoin', 'Bitcoin', 'Bitcoin', 'Bitcoin', 'Bitcoin'], ETHUSD: ['Ethereum', 'Ethereum', 'Ethereum', 'Ethereum', 'Ethereum'], US30: ['Dow Jones', 'Dow Jones', 'Dow Jones', 'Dow Jones', 'Dow Jones'], NAS100: ['Nasdaq 100', 'Nasdaq 100', 'Nasdaq 100', 'Nasdaq 100', 'Nasdaq 100'], USOIL: ['Oil WTI', 'Öl WTI', 'Pétrole WTI', 'Petrol WTI', 'Petróleo WTI'] };
const aN = k => ARU ? ((AS[k] && AS[k].ar) || k) : (ASN[k] ? W('', ...ASN[k]) : k);
const SNM = [['الكلاسيكي · Classic', 'Classic', 'Klassisch', 'Classique', 'Klasik', 'Clásica'], ['الرقمي · Numeric', 'Numeric', 'Numerisch', 'Numérique', 'Sayısal', 'Numérica'], ['الموجي المطور · Harmonic+', 'Harmonic+', 'Harmonisch+', 'Harmonique+', 'Harmonik+', 'Armónica+'],
  ['الموجي · Elliott', 'Elliott wave', 'Elliott-Welle', 'Vague d’Elliott', 'Elliott dalgası', 'Onda de Elliott'], ['التحليل الزمني · Time analysis', 'Time analysis', 'Zeitanalyse', 'Analyse temporelle', 'Zaman analizi', 'Análisis temporal'], ['ICT المطور · ICT+ (CRT)', 'ICT+ (CRT)', 'ICT+ (CRT)', 'ICT+ (CRT)', 'ICT+ (CRT)', 'ICT+ (CRT)'],
  ['SMC · الأموال الذكية', 'SMC', 'SMC', 'SMC', 'SMC', 'SMC'], ['دايفرجنس + كسر هيكل · Div + BOS', 'Divergence + BOS', 'Divergenz + BOS', 'Divergence + BOS', 'Uyumsuzluk + BOS', 'Divergencia + BOS'], ['RSI V25 · دايفرجنس RSI + ماكدي', 'RSI V25', 'RSI V25', 'RSI V25', 'RSI V25', 'RSI V25'],
  ['ABS LTF · دخول/وقف/أهداف', 'ABS LTF', 'ABS LTF', 'ABS LTF', 'ABS LTF', 'ABS LTF'], ['💎 دايفرجنس RSI×MA · لوت ×2', '💎 RSI×MA divergence', '💎 RSI×MA-Divergenz', '💎 Divergence RSI×MA', '💎 RSI×MA uyumsuzluğu', '💎 Divergencia RSI×MA'],
  ['div تاريخي مخفي', 'hidden hist. div', 'versteckte hist. Div', 'div. hist. cachée', 'gizli tarihsel div', 'div. hist. oculta'], ['div تاريخي', 'hist. div', 'hist. Div', 'div. hist.', 'tarihsel div', 'div. hist.'], ['هبوط قوي', 'strong down', 'stark fallend', 'forte baisse', 'güçlü düşüş', 'bajada fuerte'], ['هبوط', 'down', 'fallend', 'baisse', 'düşüş', 'bajada'], ['صعود', 'up', 'steigend', 'hausse', 'yükseliş', 'subida']];
const snS = v => { let x = String(v || ''); if (ARU) return x.split(' · ')[0]; for (const r of SNM) x = x.split(r[0]).join(W('', r[1], r[2], r[3], r[4], r[5])); return x.split(' · ')[0]; };
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const img = id => 'https://lh3.googleusercontent.com/d/' + id + '=w1400';
const imgAlt = id => 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1400';
const fmt = (v, ref) => { const n = Number(v); if (!isFinite(n)) return '—'; const d = Math.abs(ref || n) >= 1000 ? 2 : Math.abs(ref || n) >= 10 ? 2 : 4; return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); };

/* times: Berlin first, then Syria/Saudi (one cell while equal), UAE · 24h + period label */
function period(h, m) { const x = h * 60 + m; return x >= 1 && x <= 90 ? W('بعد منتصف الليل', 'after midnight', 'nach Mitternacht', 'après minuit', 'gece yarısından sonra', 'de madrugada') : x <= 719 ? W('صباحاً', 'morning', 'morgens', 'matin', 'sabah', 'mañana') : x <= 875 ? W('ظهراً', 'noon', 'mittags', 'midi', 'öğle', 'mediodía') : x <= 1080 ? W('عصراً', 'afternoon', 'nachmittags', 'après-midi', 'ikindi', 'tarde') : W('مساءً', 'evening', 'abends', 'soir', 'akşam', 'noche'); }
function tz(t, zone) { const p = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(t)); const h = +p.find(x => x.type === 'hour').value, m = +p.find(x => x.type === 'minute').value; return { s: String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'), p: period(h, m) }; }
function times(t) {
  const b = tz(t, 'Europe/Berlin'), sy = tz(t, 'Asia/Damascus'), sa = tz(t, 'Asia/Riyadh'), ae = tz(t, 'Asia/Dubai');
  const cell = (f, n, x) => `<span class="fc-time"><small>${f} ${n}</small><b>${x.s}</b><i>(${x.p})</i></span>`;
  return `<div class="fc-times">${cell('🇩🇪', W('برلين', 'Berlin', 'Berlin', 'Berlin', 'Berlin', 'Berlín'), b)}${sy.s === sa.s ? cell('🇸🇾🇸🇦', W('سوريا · السعودية', 'Syria · Saudi Arabia', 'Syrien · Saudi-Arabien', 'Syrie · Arabie saoudite', 'Suriye · Suudi Arabistan', 'Siria · Arabia Saudí'), sy) : cell('🇸🇾', W('سوريا', 'Syria', 'Syrien', 'Syrie', 'Suriye', 'Siria'), sy) + cell('🇸🇦', W('السعودية', 'Saudi Arabia', 'Saudi-Arabien', 'Arabie saoudite', 'Suudi Arabistan', 'Arabia Saudí'), sa)}${cell('🇦🇪', W('الإمارات', 'UAE', 'VAE', 'EAU', 'BAE', 'EAU'), ae)}</div>`;
}
const dayStr = t => new Intl.DateTimeFormat(ARU ? 'ar' : LG, { timeZone: 'Europe/Berlin', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(t));
const head = (title, sub) => `<div class="fc-head"><img src="assets/logo.png" alt=""><div><b>${title}</b><small>${sub}</small></div><span class="fc-brand">ABU AYOUB FX</span></div>`;
const foot = '<div class="fc-foot">' + W('تحليل تعليمي وليس توصية · التداول ينطوي على مخاطر عالية', 'Educational analysis, not a recommendation · Trading involves high risk', 'Bildungsanalyse, keine Empfehlung · Trading birgt hohe Risiken', 'Analyse éducative, pas une recommandation · Le trading comporte des risques élevés', 'Eğitim amaçlı analizdir, tavsiye değildir · İşlem yüksek risk içerir', 'Análisis educativo, no una recomendación · El trading conlleva un alto riesgo') + ' · t.me/Abu_Ayoub_Trading_Strategy_Tutor</div>';

let FEED = null, CAL = null;
async function getJSON(u, key, ttl) {
  try { const c = JSON.parse(sessionStorage.getItem(key) || 'null'); if (c && Date.now() - c.t < ttl) return c.d; } catch (e) {}
  const r = await fetch(u); if (!r.ok) throw new Error(r.status); const d = await r.json();
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
  return d;
}
const feed = () => getJSON(BOT + '?site=feed' + (ARU || LG === 'en' ? '' : '&lang=' + LG), 'aafx_feed_' + LG, 60000).then(d => FEED = d);
let SIGS = null;
/* 📅 v2.18 نتائج كل يوم لكل أصل من الماسح (signals.json → hd: {YYYY-MM-DD: {الأصل: [عدد, Pips, رابحة]}}) — الأسبوع من الاثنين · الشهر من يوم 1 */
const ymd = d => d.toISOString().slice(0, 10);
const wkStart = () => { const d = new Date(); d.setUTCHours(0, 0, 0, 0); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return ymd(d); };
const moStart = () => ymd(new Date()).slice(0, 8) + '01';
function perf(k) { const w = wkStart(), mo = moStart(), R = { w: { n: 0, pp: 0, win: 0 }, m: { n: 0, pp: 0, win: 0 } };
  Object.entries((SIGS && SIGS.hd) || {}).forEach(([dy, D]) => Object.entries(D || {}).forEach(([a, r]) => { if (k && a !== k) return;
    [[w, R.w], [mo, R.m]].forEach(([d0, o]) => { if (dy >= d0) { o.n += r[0]; o.pp += r[1]; o.win += r[2]; } }); })); return R; }
(() => { try { const st = document.createElement('style'); st.textContent = '.fc-slv{color:#ff6b6b;background:rgba(255,107,107,.12);border:1px solid rgba(255,107,107,.45);border-radius:6px;padding:0 5px;font-weight:800}.fc-slo{color:#ff9a9a;opacity:.7}.fc-slm{color:#46e0a8;background:rgba(70,224,168,.12);border:1px solid rgba(70,224,168,.45);border-radius:6px;padding:0 5px;font-weight:800}.fc-ppb{color:#f4dc96;font-weight:700}.fc-perf{display:block!important;margin-top:4px;font-size:12px!important;line-height:1.6;color:#cfc6a8;font-family:inherit}.fc-perf *{font-size:12px!important;display:inline!important;line-height:1.6!important;font-family:inherit!important;margin:0!important}.fc-perf .up{color:#46e0a8;font-weight:800}.fc-perf .dn{color:#ff6b6b;font-weight:800}'; document.head.appendChild(st); } catch (e) {} })();
const sigs = () => getJSON('https://raw.githubusercontent.com/Qutada/Qutada.github.io/data/signals.json?t=' + Math.floor(Date.now() / 6e4), 'aafx_sigs', 120000).then(d => SIGS = d).catch(() => null);
// 🔒 الإشارات للمسجّلين فقط: التسجيل المجاني في المنصة (نفس الموقع) يُحفظ في aafx_promo · signals for registered users only
const isReg = () => { try { const p = JSON.parse(localStorage.getItem('aafx_promo') || 'null'); return !!(p && p.reg); } catch (e) { return false; } };
// 👀 غير المسجّل: إشارة واحدة (الأحدث) لكل أصل لمدة 3 أيام من أول زيارة، ثم يُطلب التسجيل · guests: 1 signal per asset for 3 days, then sign-up
const GUEST_DAYS = 3;
const guestStart = () => { try { let t = +localStorage.getItem('aafx_site_first'); if (!t) { t = Date.now(); localStorage.setItem('aafx_site_first', String(t)); } return t; } catch (e) { return Date.now(); } };
const guestOk = () => Date.now() - guestStart() < GUEST_DAYS * 864e5;
const guestLeft = () => Math.max(1, Math.ceil((GUEST_DAYS * 864e5 - (Date.now() - guestStart())) / 864e5));
// 💎 الاشتراك: مفتاح الترخيص من المنصة (aafx_lic) موقّع بمفتاح المالك ← الإشارات كاملة · subscribers (verified license) get everything
const OWNER_PUB = {"kty":"EC","crv":"P-256","x":"NSfJcP49KFFsk0bPuLoeYTxJU9asfVqKLaTdaFDwvtU","y":"XUFrtqolhZdkjyOzn8GRi0Z4arqYKcq7FsGg0_m_SxA","ext":true,"key_ops":["verify"]};
const REG_DAYS = 14;
let LICV = false, OWNER = false;
async function licCheck() {
  try {
    let key = localStorage.getItem('aafx_lic'); if (!key) return false; try { key = JSON.parse(key); } catch (e) {}
    const [p, sg] = String(key).trim().split('.'); if (!p || !sg) return false;
    const d = x => Uint8Array.from(atob(x.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((x.length + 3) % 4)), c => c.charCodeAt(0));
    const k = await crypto.subtle.importKey('jwk', OWNER_PUB, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, d(sg), new TextEncoder().encode(p))) return false;
    const pl = JSON.parse(new TextDecoder().decode(d(p))); if (pl.p === 'o') { OWNER = true; return true; } return pl.e > Date.now();   // v2.8 👑 المالك بلا حدود
  } catch (e) { return false; }
}
const regT = () => { try { const p = JSON.parse(localStorage.getItem('aafx_promo') || 'null'); return p && p.reg ? (+p.reg.t || Date.now()) : 0; } catch (e) { return 0; } };
const regOk = () => LICV || (regT() && Date.now() - regT() < REG_DAYS * 864e5);
const regLeft = () => Math.max(1, Math.ceil((REG_DAYS * 864e5 - (Date.now() - regT())) / 864e5));
const TFL = { '1m': 'M1', '2m': 'M2', '3m': 'M3', '4m': 'M4', '5m': 'M5', '10m': 'M10', '15m': 'M15', '20m': 'M20', '30m': 'M30', '45m': 'M45', '1h': 'H1', '2h': 'H2', '3h': 'H3', '4h': 'H4', '1d': 'D1' }, TFR = { '1m': 1, '2m': 2, '3m': 3, '4m': 4, '5m': 5, '10m': 10, '15m': 15, '20m': 20, '30m': 30, '45m': 45, '1h': 60, '2h': 120, '3h': 180, '4h': 240, '1d': 1440 };
const DT = t => { if (!t) return '—'; const d = new Date(t), z = n => String(n).padStart(2, '0'); return `${z(d.getDate())}/${z(d.getMonth() + 1)} ${z(d.getHours())}:${z(d.getMinutes())}`; };   // v2.1 تاريخ ووقت بتوقيت جهاز الزائر
const ago = t => { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 60 ? 'منذ ' + m + ' د' : m < 1440 ? 'منذ ' + Math.floor(m / 60) + ' س' : 'منذ ' + Math.floor(m / 1440) + ' يوم'; };
const cal = () => getJSON(BOT + '?cal=week' + (ARU || LG === 'en' ? '' : '&lang=' + LG), 'aafx_cal_' + LG, 120000).then(d => CAL = (d && d.ev) || []);


/* ---------- 🃏 v1.1 بطاقة تحديث الصفقة (على غرار بطاقات بوت الإدارة) — تظهر عند الضغط على أي إشارة ---------- */
const SIGU = [], SPIP = { XAUUSD: 0.1, XAGUSD: 0.002, BTCUSD: 10, ETHUSD: 1, US30: 10, NAS100: 10, USOIL: 0.1 };
const VMIN = k => /BTC|ETH/.test(k) ? '0.01' : /US30|NAS/.test(k) ? '0.1' : '0.01';
function updCard(u) {
  const { L, k, px } = u, m = L.m || {}, buy = L.k === 'buy', d = buy ? 1 : -1, pip = SPIP[k] || 1, now = Date.now();
  const e = buy ? L.e1 : L.e2, pp = m.pp || 0, P = x => `${x > 0 ? '+' : ''}${(Math.round(x * 10) / 10).toFixed(1)}`;
  const st = m.st || 'wait', stg = m.stg || 0, done = ['sl', 'be', 'trail', 'tp'].includes(st), TF = TFL[L.tf] || L.tf, B = v => `<bdi dir="ltr">${v}</bdi>`;
  const thN = thOf(m), pt = Math.round((m.part || 0.75) * 100);
  const title = !m.st ? W('قيد المتابعة', 'Monitoring', 'Wird verfolgt', 'En suivi', 'Takipte', 'En seguimiento')
    : st === 'wait' ? W('بانتظار الوصول لمنطقة الدخول', 'Waiting for the entry zone', 'Warten auf die Einstiegszone', 'En attente de la zone d’entrée', 'Giriş bölgesi bekleniyor', 'Esperando la zona de entrada')
    : st === 'sl' ? W('ضرب وقف الخسارة بإغلاق شمعة الفريم', 'Stop loss hit on timeframe candle close', 'Stop-Loss bei Kerzenschluss ausgelöst', 'Stop loss touché à la clôture de bougie', 'Mum kapanışında zarar durdur tetiklendi', 'Stop loss alcanzado al cierre de vela')
    : st === 'be' ? W('إغلاق على الدخول + السبريد بعد جني 75%', 'Closed at entry + spread after taking 75%', 'Bei Einstieg + Spread geschlossen nach 75 % Gewinnmitnahme', 'Clôturée à l’entrée + spread après prise de 75 %', '%75 alındıktan sonra giriş + spread seviyesinde kapandı', 'Cerrada en entrada + spread tras tomar el 75%')
    : st === 'trail' ? W('إغلاق على الوقف المتحرك بعد جني 75%', 'Closed on the trailing stop after taking 75%', 'Am Trailing-Stop geschlossen nach 75 % Gewinnmitnahme', 'Clôturée au stop suiveur après prise de 75 %', '%75 alındıktan sonra iz süren stopta kapandı', 'Cerrada en el stop dinámico tras tomar el 75%')
    : st === 'tp' ? W('تحققت الأهداف — إغلاق الصفقة', 'Targets hit — trade closed', 'Ziele erreicht — Trade geschlossen', 'Objectifs atteints — trade clôturé', 'Hedefler gerçekleşti — işlem kapandı', 'Objetivos alcanzados — operación cerrada')
    : stg ? (thN ? W(`تحقق الهدف ${['', 'الأول', 'الثاني', 'الثالث'][thN] || thN}`, `Target ${thN} hit`, `Ziel ${thN} erreicht`, `Objectif ${thN} atteint`, `${thN}. hedef gerçekleşti`, `Objetivo ${thN} alcanzado`)
      : `🛡 ${W('تأمين', 'Secured', 'Abgesichert', 'Sécurisée', 'Güvenceye alındı', 'Asegurada')} ✅ ${secLbl(L, k)}`)
    : W('تم تفعيل منطقة الدخول', 'Entry zone activated', 'Einstiegszone aktiviert', 'Zone d’entrée activée', 'Giriş bölgesi etkinleşti', 'Zona de entrada activada');
  const left = t => Math.max(0, (t - (px || e)) * d / pip);
  const tp = (t, j) => { const hit = st === 'tp' || thN > j, lf = P(left(t)).replace('+', '');
    return `<div class="uc-box ${hit ? 'hit' : ''}"><small>TP${j + 1}</small><b>${fmt(t, t)}</b><i>${hit ? W('تحقق ✅', 'Hit ✅', 'Erreicht ✅', 'Atteint ✅', 'Gerçekleşti ✅', 'Alcanzado ✅') + (j === 0 ? ' · 75%' : '') : st === 'sl' || done ? '—' : W(`باقي ${lf} Pips`, `${lf} Pips left`, `noch ${lf} Pips`, `reste ${lf} Pips`, `kalan ${lf} Pips`, `faltan ${lf} Pips`)}</i></div>`; };
  const slNow = m.sl != null ? m.sl : null, moved = slNow != null && stg > 0;
  const sl = `<div class="uc-box sl ${moved ? 'old' : ''}"><small>SL ${moved ? W('السابق', 'previous', 'vorher', 'précédent', 'önceki', 'anterior') : ''}</small><b>${fmt(L.sl, L.sl)}</b><i>${moved ? W('سابق', 'old', 'alt', 'ancien', 'eski', 'antiguo') : W('إغلاق شمعة ' + TF, TF + ' candle close', TF + '-Kerzenschluss', 'clôture bougie ' + TF, TF + ' mum kapanışı', 'cierre de vela ' + TF)}</i></div>`
    + (moved ? `<div class="uc-box nsl"><small>🛡 ${Math.abs((slNow - e) * d / pip) > 15 ? W('وقف متحرك', 'Trailing stop', 'Trailing-Stop', 'Stop suiveur', 'İz süren stop', 'Stop dinámico') : W('الوقف الجديد', 'New stop', 'Neuer Stop', 'Nouveau stop', 'Yeni stop', 'Nuevo stop')}</small><b>${fmt(slNow, slNow)}</b><i>${W('مضمون', 'locked', 'gesichert', 'garanti', 'garanti', 'asegurado')} ${P((slNow - e) * d / pip)} Pips</i></div>` : '');
  const calc = W('النقاط محسوبة: 75% عند الهدف الأول + الباقي حتى الإغلاق', 'Pips counted: 75% at TP1 + the rest until close', 'Pips berechnet: 75 % bei TP1 + Rest bis zur Schließung', 'Pips calculés : 75 % à TP1 + le reste jusqu’à la clôture', 'Pips hesabı: TP1’de %75 + kapanışa kadar kalan', 'Pips calculados: 75% en TP1 + el resto hasta el cierre');
  let acts;
  if (!m.st || st === 'wait') acts = [W('انتظار وصول السعر إلى منطقة الدخول', 'Wait for the price to reach the entry zone', 'Warten, bis der Preis die Einstiegszone erreicht', 'Attendre que le prix atteigne la zone d’entrée', 'Fiyatın giriş bölgesine gelmesini bekleyin', 'Esperar a que el precio llegue a la zona de entrada'),
    W('الالتزام بالوقف المحدد بإغلاق شمعة الفريم', 'Respect the stop, triggered on a timeframe candle close', 'Den Stop einhalten — ausgelöst bei Kerzenschluss im Zeitrahmen', 'Respecter le stop, déclenché à la clôture de bougie', 'Zaman dilimi mum kapanışıyla tetiklenen stopa uyun', 'Respetar el stop, activado al cierre de vela')];
  else if (st === 'open' && !stg) { const sv = B(fmt(L.sl, L.sl)), t1v = B(fmt(L.tps[0], L.tps[0]));
    acts = [W('الصفقة مفعّلة — متابعة الهدف الأول', 'Trade active — following the first target', 'Trade aktiv — erstes Ziel wird verfolgt', 'Trade actif — suivi du premier objectif', 'İşlem aktif — ilk hedef takip ediliyor', 'Operación activa — siguiendo el primer objetivo'),
      `<b class="fc-slv">🛑 ${W('وقف الخسارة الآن', 'Stop loss now', 'Stop-Loss jetzt', 'Stop loss maintenant', 'Zarar durdur şimdi', 'Stop loss ahora')} ${sv}</b> — ${buy ? W(`يتفعّل بإغلاق شمعة ${TF} تحت المستوى`, `triggers on a ${TF} candle close below the level`, `wird bei einem ${TF}-Kerzenschluss unter dem Niveau ausgelöst`, `déclenché par une clôture de bougie ${TF} sous le niveau`, `${TF} mumu seviyenin altında kapanınca tetiklenir`, `se activa con un cierre de vela ${TF} por debajo del nivel`) : W(`يتفعّل بإغلاق شمعة ${TF} فوق المستوى`, `triggers on a ${TF} candle close above the level`, `wird bei einem ${TF}-Kerzenschluss über dem Niveau ausgelöst`, `déclenché par une clôture de bougie ${TF} au-dessus du niveau`, `${TF} mumu seviyenin üstünde kapanınca tetiklenir`, `se activa con un cierre de vela ${TF} por encima del nivel`)}`,
      W(`عند الهدف الأول ${t1v}: جني ${pt}% ونقل الوقف إلى الدخول + السبريد`, `At TP1 ${t1v}: take ${pt}% and move the stop to entry + spread`, `Bei TP1 ${t1v}: ${pt} % mitnehmen und den Stop auf Einstieg + Spread setzen`, `À TP1 ${t1v} : prendre ${pt} % et déplacer le stop à l’entrée + spread`, `TP1 ${t1v} seviyesinde: %${pt} kâr al ve stopu giriş + spread’e taşı`, `En TP1 ${t1v}: tomar el ${pt}% y mover el stop a entrada + spread`)]; }
  else if (st === 'open') { const stp = 50 * pip, cur = slNow != null ? slNow : e, n = Math.max(0, Math.floor((cur - e) * d / stp + 1e-9)), t1 = m.t1 != null ? m.t1 : L.tps[0], nx = t1 + d * (n + 1) * stp;
    const cv = B(fmt(cur, cur)), lk = B(P((cur - e) * d / pip)), nxv = B(fmt(nx, nx)), nsv = B(fmt(cur + d * stp, cur + d * stp));
    acts = [`<b class="fc-slm">🛡 ${W('ضع وقف الخسارة الآن على', 'Set the stop loss now at', 'Stop-Loss jetzt setzen auf', 'Placez le stop loss maintenant à', 'Zarar durduru şimdi buraya koyun:', 'Coloca el stop loss ahora en')} ${cv}</b> — ${W(`تُغلق الصفقة إذا لمسه السعر (مضمون ${lk} Pips)`, `the trade closes if price touches it (locked ${lk} Pips)`, `der Trade schließt, wenn der Preis ihn berührt (gesichert ${lk} Pips)`, `le trade se ferme si le prix le touche (garanti ${lk} Pips)`, `fiyat dokunursa işlem kapanır (garanti ${lk} Pips)`, `la operación se cierra si el precio lo toca (asegurado ${lk} Pips)`)}`,
      W(`عند وصول السعر إلى ${nxv} حرّك الوقف إلى ${nsv} (كل تقدّم 50 Pips يتحرك الوقف 50 Pips)`, `When price reaches ${nxv}, move the stop to ${nsv} (every 50 Pips of progress moves the stop 50 Pips)`, `Erreicht der Preis ${nxv}, den Stop auf ${nsv} nachziehen (je 50 Pips Fortschritt zieht der Stop 50 Pips nach)`, `Quand le prix atteint ${nxv}, déplacez le stop à ${nsv} (chaque avancée de 50 Pips déplace le stop de 50 Pips)`, `Fiyat ${nxv} seviyesine gelince stopu ${nsv} seviyesine taşıyın (her 50 Pips ilerlemede stop 50 Pips taşınır)`, `Cuando el precio llegue a ${nxv}, mueve el stop a ${nsv} (cada avance de 50 Pips mueve el stop 50 Pips)`),
      W(`تم ${secLbl(L, k)} من العقود`, `Done: ${secLbl(L, k)} of the position`, `Erledigt: ${secLbl(L, k)} der Position`, `Fait : ${secLbl(L, k)} de la position`, `Yapıldı: pozisyonun ${secLbl(L, k)}`, `Hecho: ${secLbl(L, k)} de la posición`)]; }
  else if (st === 'sl') acts = [W('إغلاق الصفقة بالوقف', 'Trade closed at the stop', 'Trade am Stop geschlossen', 'Trade clôturé au stop', 'İşlem stopta kapandı', 'Operación cerrada en el stop'), W('الالتزام بإدارة رأس المال', 'Stick to money management', 'Money-Management einhalten', 'Respecter la gestion du capital', 'Para yönetimine uyun', 'Respetar la gestión del capital')];
  else if (st === 'trail') acts = [W('🛡 جُني 75% عند الهدف الأول ثم تفعّل الوقف المتحرك', '🛡 75% taken at TP1, then the trailing stop was activated', '🛡 75 % bei TP1 mitgenommen, dann Trailing-Stop aktiviert', '🛡 75 % pris à TP1, puis le stop suiveur a été activé', '🛡 TP1’de %75 alındı, ardından iz süren stop devreye girdi', '🛡 75% tomado en TP1 y luego se activó el stop dinámico'),
    W('أُغلق الباقي على الوقف المتحرك بربح', 'The rest closed in profit on the trailing stop', 'Der Rest wurde am Trailing-Stop im Gewinn geschlossen', 'Le reste a été clôturé en gain au stop suiveur', 'Kalan kısım iz süren stopta kârla kapandı', 'El resto se cerró con beneficio en el stop dinámico'), calc];
  else if (st === 'be') acts = [W('🛡 جُني 75% عند الهدف الأول ثم نُقل الوقف إلى الدخول + السبريد', '🛡 75% taken at TP1, then the stop moved to entry + spread', '🛡 75 % bei TP1 mitgenommen, dann Stop auf Einstieg + Spread', '🛡 75 % pris à TP1, puis stop déplacé à l’entrée + spread', '🛡 TP1’de %75 alındı, ardından stop giriş + spread’e taşındı', '🛡 75% tomado en TP1 y luego el stop se movió a entrada + spread'),
    W('أُغلق الباقي على الدخول + السبريد', 'The rest closed at entry + spread', 'Der Rest wurde bei Einstieg + Spread geschlossen', 'Le reste a été clôturé à l’entrée + spread', 'Kalan kısım giriş + spread’de kapandı', 'El resto se cerró en entrada + spread'), calc];
  else acts = [W('تم إغلاق الصفقة', 'Trade closed', 'Trade geschlossen', 'Trade clôturé', 'İşlem kapandı', 'Operación cerrada'), calc];
  const side = buy ? W('شراء', 'buy', 'Kauf', 'achat', 'alış', 'compra') : W('بيع', 'sell', 'Verkauf', 'vente', 'satış', 'venta');
  const h4 = W(`تحديث تحليل لصفقة ${side} ${aN(k)}`, `Analysis update — ${side} trade · ${aN(k)}`, `Analyse-Update — ${side}-Trade · ${aN(k)}`, `Mise à jour d’analyse — trade ${side} · ${aN(k)}`, `Analiz güncellemesi — ${side} işlemi · ${aN(k)}`, `Actualización de análisis — operación de ${side} · ${aN(k)}`);
  const row = (a, b, c = '') => `<div class="fc-row"><span>${a}</span><b${c}>${b}</b></div>`;
  const x = ppSplit(L, k), f = v => `${v > 0 ? '+' : ''}${(+v).toFixed(1)}`;
  const brk = !x ? '' : row(`💰 ${secLbl(L, k)}`, `${f(x.p1)} Pips`, ' dir="ltr"')
    + row(done ? W('الباقي حتى الإغلاق', 'Rest until close', 'Rest bis zur Schließung', 'Reste jusqu’à la clôture', 'Kapanışa kadar kalan', 'Resto hasta el cierre') : W('الباقي الآن', 'Rest now', 'Rest jetzt', 'Reste maintenant', 'Şu an kalan', 'Resto ahora'), `${f(x.rest)} Pips`, ' dir="ltr"')
    + row(done ? W('🏁 إجمالي الصفقة بعد الإغلاق', '🏁 Trade total after close', '🏁 Trade-Gesamt nach Schließung', '🏁 Total du trade après clôture', '🏁 Kapanış sonrası işlem toplamı', '🏁 Total de la operación tras el cierre') : W('📈 إجمالي الصفقة الآن', '📈 Trade total now', '📈 Trade-Gesamt jetzt', '📈 Total du trade maintenant', '📈 Şu anki işlem toplamı', '📈 Total de la operación ahora'), `${f(x.tot)} Pips`, ` dir="ltr" class="${x.tot >= 0 ? 'up' : 'dn'}"`);
  return `<div class="fcard ucard ${buy ? 'b' : 's'}">${head(`${buy ? 'BUY' : 'SELL'} UPDATE`, `${k} · ${TF} · ${snS(L.sn)} · ${dayStr(now)}`)}
    <h4 class="uc-t">${buy ? '🟢' : '🔴'} ${h4}</h4>${times(now)}
    <div class="uc-pp ${pp > 0 ? 'up' : pp < 0 ? 'dn' : 'mid'}"><div><b>${title}</b><small>${st === 'open' ? W('الأرباح الجارية الآن', 'Current profit now', 'Aktueller Gewinn', 'Gain en cours', 'Şu anki kâr', 'Beneficio actual') : done ? W('النتيجة النهائية', 'Final result', 'Endergebnis', 'Résultat final', 'Nihai sonuç', 'Resultado final') : W('السعر الحالي', 'Current price', 'Aktueller Preis', 'Prix actuel', 'Güncel fiyat', 'Precio actual')} · ${px ? fmt(px, px) : '—'}</small></div><em><bdi dir="ltr">${m.st && st !== 'wait' ? P(pp) : '0.0'}</bdi> <span>Pips</span></em><small class="uc-usd"><bdi dir="ltr">≈ ${P(pp / 10)}$ · 0.01 lot</bdi></small></div>
    <div class="uc-grid">${L.tps.slice(0, 3).map(tp).join('')}${sl}</div>
    ${row(W('منطقة الدخول', 'Entry zone', 'Einstiegszone', 'Zone d’entrée', 'Giriş bölgesi', 'Zona de entrada'), `${fmt(L.e2, L.e2)} – ${fmt(L.e1, L.e1)}`)}${row('📡 ' + W('رصد الإشارة', 'Signal detected', 'Signal erkannt', 'Signal détecté', 'Sinyal tespit edildi', 'Señal detectada'), DT(m.et && m.et < L.t ? m.et : L.t), ' dir="ltr"')}${row('⚡ ' + W('تفعيل الصفقة', 'Trade activated', 'Trade aktiviert', 'Trade activé', 'İşlem etkinleşti', 'Operación activada'), m.et ? DT(m.et) : st === 'wait' || !m.st ? W('لم تُفعَّل بعد', 'Not activated yet', 'Noch nicht aktiviert', 'Pas encore activé', 'Henüz etkinleşmedi', 'Aún no activada') : '—', ' dir="ltr"')}${m.et && m.et < L.t ? row('✅ ' + W('تأكيد الإشارة (اكتمال الإعداد)', 'Signal confirmed (setup complete)', 'Signal bestätigt (Setup komplett)', 'Signal confirmé (configuration complète)', 'Sinyal onaylandı (kurulum tamam)', 'Señal confirmada (configuración completa)'), DT(L.t), ' dir="ltr"') : ''}${m.xt ? row('🏁 ' + W('إغلاق الصفقة', 'Trade closed', 'Trade geschlossen', 'Trade clôturé', 'İşlem kapandı', 'Operación cerrada'), DT(m.xt), ' dir="ltr"') : ''}${brk}${row(W('الإطار الزمني · المدرسة', 'Timeframe · School', 'Zeitrahmen · Schule', 'Unité de temps · École', 'Zaman dilimi · Ekol', 'Marco temporal · Escuela'), `${TF} · ${snS(L.sn)}`)}
    <div class="uc-act"><h5>📌 ${W('الإجراء الآن', 'Action now', 'Jetzt tun', 'Action maintenant', 'Şimdi yapılacak', 'Acción ahora')}</h5>${acts.map(a => `<p>• ${a}</p>`).join('')}</div>
    <div class="fc-mm">${W(`الإلتزام بإدارة رأس المال عقد ${VMIN(k)} لكل 500$`, `Stick to money management: lot ${VMIN(k)} per $500`, `Money-Management einhalten: Lot ${VMIN(k)} pro 500 $`, `Respectez la gestion du capital : lot ${VMIN(k)} par 500 $`, `Para yönetimine uyun: her 500$ için ${VMIN(k)} lot`, `Respeta la gestión del capital: lote ${VMIN(k)} por cada 500 $`)}</div>${foot}</div>`;
}
function updOpen(i) {
  const u = SIGU[i]; if (!u) return; let o = document.getElementById('ucModal');
  if (!o) { o = document.createElement('div'); o.id = 'ucModal'; o.className = 'uc-modal'; o.addEventListener('click', ev => { if (ev.target === o || ev.target.closest('.uc-x')) o.classList.remove('on'); }); document.body.appendChild(o); }
  o.innerHTML = `<div class="uc-wrap"><button class="uc-x" aria-label="${W('إغلاق', 'Close', 'Schließen', 'Fermer', 'Kapat', 'Cerrar')}">✕</button>${updCard(u)}</div>`; o.classList.add('on');
}
document.addEventListener('click', ev => { const x = ev.target.closest('.fc-click[data-u]'); if (x) updOpen(+x.dataset.u); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') { const o = document.getElementById('ucModal'); if (o) o.classList.remove('on'); } });
/* ---------- direction helpers ---------- */
function dir(v) { v = Number(v) || 0; return v >= 0.15 ? [W('صاعد · شراء مرجّح', 'Bullish · buy likely', 'Bullisch · Kauf wahrscheinlich', 'Haussier · achat probable', 'Yükseliş · alış olası', 'Alcista · compra probable'), 'up'] : v <= -0.15 ? [W('هابط · بيع مرجّح', 'Bearish · sell likely', 'Bärisch · Verkauf wahrscheinlich', 'Baissier · vente probable', 'Düşüş · satış olası', 'Bajista · venta probable'), 'dn'] : [W('محايد / تذبذب', 'Neutral / ranging', 'Neutral / Seitwärts', 'Neutre / range', 'Nötr / yatay', 'Neutral / lateral'), 'mid']; }
const pct = v => (v >= 0 ? '+' : '−') + Math.abs(Math.round(v * 100)) + '%';
const TFN = { MN: 'شهري', W1: 'أسبوعي', D1: 'يومي', H4: '4 ساعات', H1: 'ساعة', M30: '30 دقيقة', M45: '45 دقيقة', M20: '20 دقيقة', M15: '15 دقيقة', M10: '10 دقائق', M5: '5 دقائق', M4: '4 دقائق', M3: '3 دقائق', M2: 'دقيقتان', M1: 'دقيقة', H2: 'ساعتان', H3: '3 ساعات' };

/* ---------- 📊 analysis card (daily rotation) ---------- */
function anaCard(sym, a) {
  const A = AS[sym], d = dir(a.final), px = Number(a.price) || 0;
  const tfs = Object.keys(a.tf || {}).map(k => { const v = a.tf[k], w = Math.min(100, Math.abs(v) * 100); return `<div class="fc-tf"><span>${TFN[k] || k}<small>${k}</small></span><div class="fc-bar"><i class="${v >= 0 ? 'up' : 'dn'}" style="width:${Math.max(4, w)}%"></i></div><b class="${v >= 0.15 ? 'up' : v <= -0.15 ? 'dn' : 'mid'}">${pct(v)}</b></div>`; }).join('');
  const zs = a.zones || [];
  const near = side => zs.filter(z => z.side === side).sort((x, y) => Math.abs((x.lo + x.hi) / 2 - px) - Math.abs((y.lo + y.hi) / 2 - px))[0];
  const zb = near('b'), zsell = near('s');
  const zone = (z, side) => z ? `<div class="fc-zone ${side}"><h5>${side === 'b' ? '🟢 منطقة شراء' : '🔴 منطقة بيع'} <small>${TFN[z.tf] || z.tf}</small></h5>
     <div class="fc-row"><span>الدخول</span><b>${fmt(z.lo, px)} – ${fmt(z.hi, px)}</b></div>
     <div class="fc-row"><span>الهدف الأول</span><b>${fmt(z.tp1, px)}</b></div><div class="fc-row"><span>الهدف الثاني</span><b>${fmt(z.tp2, px)}</b></div>
     <div class="fc-row"><span>وقف الخسارة</span><b class="dn">${fmt(z.sl, px)}</b></div><p>يُفعّل الوقف بإغلاق شمعة ساعة ${side === 'b' ? 'أسفل' : 'أعلى'} المستوى</p></div>` : '';
  const vmin = /BTC|ETH/.test(sym) ? '0.01' : /US30|NAS/.test(sym) ? '0.1' : '0.01';
  return `<div class="fcard">${head(A.ic + ' خلاصة التحليل · ' + A.ar + ' <small>' + sym + '</small>', 'تحليل متعدد الفريمات من بوت الإدارة · ' + dayStr(a.t * 1000))}
    <div class="fc-big ${d[1]}"><span>الاتجاه المرجّح</span><b>${d[0]}</b><em>${pct(a.final)}</em><small>السعر عند التحليل ${fmt(px)}</small></div>
    <div class="fc-tfs">${tfs}</div>
    <div class="fc-zones">${zone(zb, 'b')}${zone(zsell, 's')}</div>
    <div class="fc-mm">الإلتزام بإدارة رأس المال عقد ${vmin} لكل 500$</div>
    ${times(a.t * 1000)}${foot}</div>`;
}
function renderAnalysis(el) {
  const ana = (FEED && FEED.ana) || {};
  let i = Math.floor(Date.now() / 86400000) % ORDER.length, sym = ORDER[i];
  for (let k = 0; k < ORDER.length && !ana[sym]; k++) sym = ORDER[(i + k) % ORDER.length];
  const draw = s => {
    el.innerHTML = (ana[s] ? anaCard(s, ana[s]) : '<div class="fcard fc-empty">لا يوجد تحليل محفوظ لهذا الأصل بعد</div>')
      + `<div class="fc-chips">${ORDER.filter(k => ana[k]).map(k => `<button data-s="${k}" class="${k === s ? 'on' : ''}">${AS[k].ic} ${AS[k].ar}${k === ORDER[i] ? ' · أصل اليوم' : ''}</button>`).join('')}</div>`;
    el.querySelectorAll('.fc-chips button').forEach(b => b.onclick = () => draw(b.dataset.s));
  };
  if (!Object.keys(ana).length) { el.innerHTML = '<div class="fcard fc-empty">تعذّر جلب التحليل الآن — حاول لاحقاً</div>'; return; }
  draw(sym);
}

/* ---------- 📰 news update + impact ---------- */
const DICT = () => (window.DICT || {});
const tr = (t, x) => ARU ? (DICT()[t] || t) : ((x && x.tr) || t);   // 🌐 v2.29 عنوان الخبر بلغة الواجهة (ترجمة بوت الأخبار)
const num = v => { const m = String(v || '').replace(/,/g, '').match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) * (/K$/i.test(v) ? 1e3 : /M$/i.test(v) ? 1e6 : /B$/i.test(v) ? 1e9 : 1) : null; };
function verdict(e) {
  const a = num(e.ac), f = num(e.fc != null && e.fc !== '' ? e.fc : e.pv);
  if (a == null || f == null || a === f) return a == null ? ['⏳ بانتظار صدور القيمة الفعلية', 'mid'] : ['= مطابق للتوقعات — أثر محدود متوقّع', 'mid'];
  let good = a > f; if (/unemploy|claims|jobless/i.test(e.title)) good = !good;
  const cur = e.cur || e.country;
  if (cur === 'USD') return good ? ['💵 إيجابي للدولار ← ضغط هبوطي معتاد على الذهب', 'dn'] : ['💵 سلبي للدولار ← دعم صعودي معتاد للذهب', 'up'];
  return good ? ['إيجابي لعملة ' + cur, 'up'] : ['سلبي لعملة ' + cur, 'dn'];
}
function newsCard(e, released) {
  const v = verdict(e);
  return `<div class="fcard">${head('📰 ' + (released ? 'صدر الآن' : 'الخبر القادم') + ' · ' + esc(e.cur || e.country), 'تحديث الأخبار الاقتصادية · بوت الأخبار')}
   <h4 class="fc-title">${esc(tr(e.title, e))}<small>${esc(e.title)}</small></h4>
   <div class="fc-vals"><div><span>الحالي</span><b class="${v[1]}">${esc(e.ac || '—')}</b></div><div><span>المتوقع</span><b>${esc(e.fc || '—')}</b></div><div><span>السابق</span><b>${esc(e.pv || '—')}</b></div></div>
   <div class="fc-verdict ${v[1]}">${released ? v[0] : '⏰ ' + countdown(e.t)}</div>
   ${times(e.t)}${foot}</div>`;
}
function countdown(t) { const m = Math.round((t - Date.now()) / 60000); return m <= 0 ? 'يصدر الآن' : m < 60 ? 'بعد ' + m + ' دقيقة' : 'بعد ' + Math.floor(m / 60) + ' س ' + (m % 60) + ' د'; }
function impactCard(n, gold) {
  const now = gold ? (gold.bid + gold.ask) / 2 : null, pip = x => x == null ? null : Math.round((x - n.g0) * 100) / 10;
  const row = (lbl, x) => { const p = pip(x); return `<div class="fc-imp"><span>${lbl}</span><b>${x == null ? '—' : fmt(x)}</b><em class="${p == null ? 'mid' : p >= 0 ? 'up' : 'dn'}">${p == null ? 'بانتظار الوقت' : (p >= 0 ? '▲ +' : '▼ ') + p + ' Pips'}</em></div>`; };
  return `<div class="fcard">${head('📈 متابعة أثر الخبر على الذهب', esc(tr(n.title, n)) + ' · ' + esc(n.cur))}
   <div class="fc-imps"><div class="fc-imp"><span>لحظة الصدور</span><b>${fmt(n.g0)}</b><em class="mid">نقطة المرجع</em></div>${row('بعد 15 دقيقة', n.g15)}${row('بعد ساعة', n.g60)}${row('الآن', now)}</div>
   <div class="fc-verdict ${verdict(n)[1]}">${verdict(n)[0]}</div>
   <p class="fc-note">الأسعار من ${'XS Fintech'} · كل 1.00 على الذهب = 10 Pips</p>${times(n.t)}${foot}</div>`;
}
function renderNews(el, impEl) {
  const N = ((FEED && FEED.news) || []).slice().sort((a, b) => b.t - a.t);
  const now = Date.now(), ev = (CAL || []).filter(e => e.imp === 'High');
  const lastRel = ev.filter(e => e.t <= now).sort((a, b) => b.t - a.t)[0], next = ev.filter(e => e.t > now).sort((a, b) => a.t - b.t)[0];
  const rel = N[0] && (!lastRel || N[0].t >= lastRel.t) ? Object.assign({}, lastRel && lastRel.t === N[0].t ? lastRel : {}, N[0]) : lastRel;
  let h = '';
  if (rel) h += newsCard(rel, true);
  if (next) h += newsCard(next, false);
  el.innerHTML = h || '<div class="fcard fc-empty">لا توجد أخبار قوية هذا الأسبوع حتى الآن</div>';
  if (impEl) impEl.innerHTML = N.length ? N.slice(0, 3).map(n => impactCard(n, FEED.gold)).join('') : '<div class="fcard fc-empty">📈 تظهر هنا متابعة أثر كل خبر قوي على الذهب (لحظة الصدور · بعد 15 دقيقة · بعد ساعة) فور صدوره</div>';
}

/* ---------- 🏆 winning trades + day summary ---------- */
const ST = { tp1: 'تحقق الهدف الأول', tp2: 'تحقق الهدف الثاني', tp3: 'تحققت الأهداف الثلاثة', tp3h: 'تحقق الهدف الثالث', part: 'جني جزء من الأرباح', sec: 'تأمين الصفقة', close_win: 'إغلاق بربح' };
const symKey = s => { s = String(s || '').toUpperCase(); return /XAU|GOLD/.test(s) ? 'XAUUSD' : /XAG/.test(s) ? 'XAGUSD' : /BTC/.test(s) ? 'BTCUSD' : /ETH/.test(s) ? 'ETHUSD' : /US30|^DJ|DJ30|DJI|WS30/.test(s) ? 'US30' : /NAS|US100|USTEC/.test(s) ? 'NAS100' : /OIL|WTI/.test(s) ? 'USOIL' : s; };
function renderTrades(el) {
  const T = (FEED && FEED.trades) || [];
  if (!T.length) { el.innerHTML = '<div class="fcard fc-empty">🏆 تظهر هنا بطاقات تحديث الصفقات فور تحققها (الأهداف · جني الأرباح · التأمين)</div>'; return; }
  const seen = {}, first = [], rest = [];                       // أصول مختلفة أولاً
  T.forEach(x => { const k = symKey(x.sym); (seen[k] ? rest : first).push(x); seen[k] = 1; });
  el.innerHTML = first.concat(rest).slice(0, 9).map(x => { const k = symKey(x.sym), A = AS[k] || { ar: x.sym, ic: '📈' };
    return `<a class="tcard" href="${img(x.img)}" target="_blank" rel="noopener"><img loading="lazy" src="${img(x.img)}" onerror="this.onerror=null;this.src='${imgAlt(x.img)}'" alt="${esc(A.ar)}">
     <div class="tc-meta"><span class="tc-badge">+${x.pips} Pips · ${esc(ST[x.st] || x.lbl || '')}</span><b>${A.ic} ${esc(A.ar)} · ${x.dir === 'SELL' ? 'بيع' : 'شراء'} · ${esc(x.tf || '')}</b><small>${dayStr(x.t)} · ${tz(x.t, 'Europe/Berlin').s} برلين</small></div></a>`; }).join('');
}
/* 📋 v2.5 لوحة حالة الصفقات (كل الأصول): قيد الانتظار ← جارية (الأحدث فالأقدم) ← مؤمّنة بعد جني 75% ← مغلقة (أهداف · تأمين · وقف) */
const SBST = {};   // v2.6 حالة الأقسام المفتوحة وموضع التمرير داخل كل قسم — لا تتغير مع التحديث اللحظي
function renderBoard(el) {
  if (!el || !SIGS || !SIGS.assets) return;
  if (SBST._done && el.matches(':hover')) return;   // الماوس فوق اللوحة ← لا إعادة رسم (يتحدث فور خروج الماوس)
  el.querySelectorAll('details[data-k]').forEach(d => { const l = d.querySelector(':scope>.sb-list'); SBST[d.dataset.k] = { o: d.open, s: l ? l.scrollTop : 0 }; });
  const all = [];
  for (const [k, SA] of Object.entries(SIGS.assets)) for (const [q, L] of Object.entries(SA.tfs || {})) {
    if (L.tf === '1d' || !fresh(L) || Date.now() - (L.t || 0) > 2 * 864e5 || !(dsrc(SA.tfs, SA.bsrc) ? dshow(SA.tfs, q, SA.bsrc) : !/\|(xs|oa)$/.test(q) && (q.endsWith('|bn') ? true : !(SA.tfs[q + '|bn'] && fresh(SA.tfs[q + '|bn']))))) continue;
    all.push({ L, k, px: SA.px, m: L.m || {} });
  }
  const G = { W: [], R: [], S: [], T: [], B: [], X: [] };
  all.forEach(x => { const st = x.m.st; (st === 'open' ? (x.m.stg ? G.S : G.R) : st === 'tp' ? G.T : (st === 'be' || st === 'trail') ? G.B : st === 'sl' ? G.X : G.W).push(x); });
  G.W.sort((a, b) => b.L.t - a.L.t); [G.R, G.S].forEach(A => A.sort((a, b) => (b.m.et || b.L.t) - (a.m.et || a.L.t))); [G.T, G.B, G.X].forEach(A => A.sort((a, b) => (b.m.xt || 0) - (a.m.xt || 0)));
  // 🔒 v2.8 نفس شروط «ملخص صفقات اليوم»: زائر 3 أيام (عدد محدود) · مسجّل 14 يوماً · المشترك/المالك بلا حدود
  const lk = (txt, href, cta) => `<a class="fc-sig fc-lock" href="${href || 'platform/?join=1'}"${href ? '' : ' target="_blank" rel="noopener"'}>🔒 ${txt} — <b>${cta || 'سجّل مجاناً ↗'}</b></a>`;
  if (!LICV && !isReg() && !guestOk()) { el.innerHTML = `<div class="fcard sb">${head('📋 حالة الصفقات · Trades status', 'كل الأصول والفريمات · آخر 48 ساعة')}<div class="fc-sigs">${lk('انتهت فترة المعاينة المجانية (3 أيام) — حالة الصفقات وبطاقاتها للمسجّلين فقط')}</div></div>`; SBST._done = 1; return; }
  if (!LICV && isReg() && !regOk()) { el.innerHTML = `<div class="fcard sb">${head('📋 حالة الصفقات · Trades status', 'كل الأصول والفريمات · آخر 48 ساعة')}<div class="fc-sigs">${lk('انتهت فترة الإشارات المجانية (14 يوماً بعد التسجيل) — اشترك في إحدى الباقات لترى كل الصفقات وبطاقاتها', 'pricing.html', 'اختر باقتك ↗')}</div></div>`; SBST._done = 1; return; }
  const CAP = LICV ? 1e9 : regOk() ? 10 : 2, more = n => LICV ? '' : regOk() ? lk(n + ' صفقة أخرى — كل الصفقات للمشتركين في الباقات', 'pricing.html', 'اختر باقتك ↗') : lk(n + ' صفقة أخرى'), guestTag = !isReg() && !LICV ? `<div class="fc-trial">👀 معاينة مجانية · متبقٍّ ${({ 1: 'يوم واحد', 2: 'يومان' })[guestLeft()] || guestLeft() + ' أيام'} — سجّل مجاناً لترى المزيد</div>` : '';
  const reg = regOk(), pp = m => m.pp != null ? `<b class="${m.pp >= 0 ? 'up' : 'dn'}"><bdi dir="ltr">${m.pp > 0 ? '+' : ''}${(+m.pp).toFixed(1)} Pips</bdi></b>` : '';
  const row = x => { const L = x.L, m = x.m; return `<span data-u="${SIGU.push({ L, k: x.k, px: x.px }) - 1}" class="fc-sig fc-click ${L.k === 'buy' ? 'b' : 's'}" title="اضغط لعرض بطاقة التحديث"><b>${L.k === 'buy' ? '🟢 شراء' : '🔴 بيع'}</b> · <b>${esc((AS[x.k] && AS[x.k].ar) || x.k)}</b> <small>${x.k}</small> · ${TFL[L.tf] || L.tf} · ${esc(snS(L.sn || L.sid))}${m.st && m.st !== 'wait' ? ' · ' + pp(m) : ''}<small class="fc-dt"> · 📅 ${m.xt ? 'إغلاق <bdi dir="ltr">' + DT(m.xt) + '</bdi>' : m.et ? 'تفعيل <bdi dir="ltr">' + DT(m.et) + '</bdi>' : 'رُصدت <bdi dir="ltr">' + DT(L.t) + '</bdi>'}</small></span>`; };
  const sec = (ic, t, A, open, note, key) => `<details class="sb-sec" data-k="${key}"${(SBST[key] ? SBST[key].o : open) ? ' open' : ''}><summary>${ic} <b>${t}</b> <i>${A.length}</i>${note ? ' <small>' + note + '</small>' : ''}</summary><div class="sb-list">${A.length ? A.slice(0, CAP).map(row).join('') + (A.length > CAP ? more(A.length - CAP) : '') : '<span class="fc-sig mid">لا يوجد · None</span>'}</div></details>`;
  const cl = G.T.length + G.B.length + G.X.length, sum = A => A.reduce((a, x) => a + (+x.m.pp || 0), 0), sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v * 10) / 10);
  el.innerHTML = `<div class="fcard sb${LICV ? ' sb-all' : ''}">${head('📋 حالة الصفقات · Trades status', 'كل الأصول والفريمات · آخر 48 ساعة · اضغط أي صفقة لعرض بطاقتها')}${guestTag}
   ${sec('⏳', 'قيد الانتظار للتفعيل · Pending', G.W, true, 'رُصدت ولم يدخل السعر منطقة الدخول بعد', 'W')}
   ${sec('⚡', 'الجارية · Running', G.R, true, 'الأحدث فالأقدم', 'R')}
   ${sec('🛡', 'جُني 75% وتم التأمين · Secured', G.S, true, 'TP1 ✅ · الوقف على الدخول + السبريد أو متحرك', 'S')}
   <details class="sb-sec" data-k="C"${SBST.C && SBST.C.o ? ' open' : ''}><summary>🏁 <b>المغلقة · Closed</b> <i>${cl}</i> <small dir="ltr">${sg(sum(G.T) + sum(G.B) + sum(G.X))} Pips</small></summary><div class="sb-sub">
    ${sec('🏆', 'حققت الهدف / الأهداف', G.T, false, '<bdi dir="ltr">' + sg(sum(G.T)) + ' Pips</bdi>', 'T')}
    ${sec('🛡', 'خروج على التأمين', G.B, false, 'بعد جني 75% · <bdi dir="ltr">' + sg(sum(G.B)) + ' Pips</bdi>', 'B')}
    ${sec('❌', 'خروج على وقف الخسارة قبل أي هدف', G.X, false, '<bdi dir="ltr">' + sg(sum(G.X)) + ' Pips</bdi>', 'X')}</div></details></div>`;
  el.querySelectorAll('details[data-k]').forEach(d => { const k = d.dataset.k, l = d.querySelector(':scope>.sb-list'); if (l && SBST[k]) l.scrollTop = SBST[k].s;
    d.addEventListener('toggle', () => { SBST[k] = { o: d.open, s: l ? l.scrollTop : 0 }; }); });
  SBST._done = 1;
}
const dsrc = (T, b) => b === 'xs' ? '|xs' : b === 'oa' ? '|oa' : '';   // 🔌 v2.30 مثل الماسح v6.5: البروكر فقط ما دام متصلاً (bsrc) وإلا Binance/الآجلة
const dshow = (T, q, b) => { const sx = dsrc(T, b); return sx ? q.endsWith(sx) : !/\|(xs|oa)$/.test(q) && (q.endsWith('|bn') || !T[q + '|bn']); };
const fresh = L => !L.m || !['open', 'wait'].includes(L.m.st) || Date.now() - (L.mu || 0) < 30 * 60e3;   // 🧊 v2.21
/* 🧾 v2.17 صفقات اليوم: الجارية (أياً كان يوم تفعيلها) · المغلقة اليوم بربح · (وقف اليوم يُحسب في الحصيلة فقط) */
const pv = v => `<span style="display:inline;font-size:inherit;font-weight:800;color:${v > 0 ? '#46e0a8' : v < 0 ? '#ff6b6b' : '#e7c26a'}"><bdi dir="ltr">${(v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v * 10) / 10)} Pips</bdi></span>`;   // 🎨 v2.25
const nw = t => `<span style="white-space:nowrap;display:inline;font-size:inherit">${t}</span>`;
const D0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const isRun = L => L.m && L.m.st === 'open';
const isWinToday = L => L.m && ['tp', 'be', 'trail'].includes(L.m.st) && (+L.m.pp || 0) > 0 && (L.m.xt || 0) >= D0();
const isLossToday = L => L.m && L.m.st && !['open', 'wait'].includes(L.m.st) && !isWinToday(L) && (L.m.xt || 0) >= D0();
/* 🎯 v2.23 الأهداف المحققة فعلاً · مستوى التأمين */
const thOf = m => m.th != null ? m.th : (m.st === 'tp' ? 9 : m.stg || 0);
const secLbl = (L, k) => { const m = L.m || {}, buy = L.k === 'buy', e = buy ? L.e1 : L.e2, t1 = m.t1 != null ? m.t1 : L.tps[0], pt = Math.round((m.part || 0.75) * 100);
  const at = Math.abs(t1 - L.tps[0]) > 1e-9 ? `+${Math.round(Math.abs(t1 - e) / (SPIP[k] || 1))} Pips (${fmt(t1, t1)})` : 'TP1';
  return W(`جني ${pt}% عند ${at}`, `take ${pt}% at ${at}`, `${pt} % Gewinnmitnahme bei ${at}`, `prise de ${pt} % à ${at}`, `${at} seviyesinde %${pt} kâr al`, `toma del ${pt}% en ${at}`); };
/* 💰 v2.18 نقاط الصفقة: الجني عند TP1 + الباقي = الإجمالي (بعد الجني وبعد الإغلاق) */
function ppSplit(L, k) { const m = L.m || {}; if (!m.stg && !['be', 'trail', 'tp'].includes(m.st)) return null;
  const buy = L.k === 'buy', e = buy ? L.e1 : L.e2, part = m.part || 0.75;
  const p1 = m.p1 != null && m.p1 !== 0 ? +m.p1 : (L.tps && L.tps[0] != null ? Math.round(part * ((m.t1 != null ? m.t1 : L.tps[0]) - e) * (buy ? 1 : -1) / (SPIP[k] || 1) * 10) / 10 : 0);
  const tot = +m.pp || 0; return { part, p1, rest: Math.round((tot - p1) * 10) / 10, tot }; }
function ppBrk(L, k) { const x = ppSplit(L, k); if (!x) return ''; const f = v => `<bdi dir="ltr">${v > 0 ? '+' : ''}${(+v).toFixed(1)}</bdi>`, done = (L.m || {}).st !== 'open';
  return ` · <span class="fc-ppb">💰 جني ${Math.round(x.part * 100)}%: ${f(x.p1)} + ${done ? 'الباقي عند الإغلاق' : 'الباقي الآن'}: ${f(x.rest)} = ${done ? 'الإجمالي بعد الإغلاق' : 'الإجمالي الآن'} ${f(x.tot)} Pips</span>`; }
function perfTxt(k) { if (!(SIGS && SIGS.hd)) return ''; const R = perf(k), f = (ic, t, o) => nw(`${ic} ${t}: ${pv(o.pp)} (${o.n} صفقة${o.n ? ' · ' + Math.round(o.win / o.n * 100) + '% رابحة' : ''})`);   // 📅 v2.26 إطار مثل حصيلة اليوم
  return `<span class="fc-sig fc-tot">${f('📅', 'الأسبوع', R.w)} · ${f('🗓', 'الشهر', R.m)}</span>`; }
function renderSummary(el) {
  SIGU.length = 0;
  const ana = (FEED && FEED.ana) || {}, day = (FEED && FEED.day) || {};
  const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v * 10) / 10);
  const avg = o => o && o.n ? o.pp / o.n : 0;
  let N = 0, P = 0; ORDER.forEach(k => { const d = day[k]; if (!d) return; ['wl', 'ea'].forEach(x => { N += d[x].n; P += d[x].pp; }); });
  const tot = N ? P / N : 0;
  /* 📊 v1.3 حصيلة إشارات اليوم لكل الأصول (من رادار الصفقات + ABS) — تتحدث مع كل فحص */
  const sigOf = k => { const SA = SIGS && SIGS.assets && SIGS.assets[k]; if (!SA || SA.closed || !SA.tfs) return []; const T = Object.fromEntries(Object.entries(SA.tfs).filter(([q, L]) => L.tf !== '1d' && fresh(L))); return Object.keys(T).filter(q => dshow(T, q, SA.bsrc)).map(q => T[q]).filter(L => isRun(L) || isWinToday(L) || isLossToday(L)); };
  const SG = {}; let gN = 0, gP = 0, gO = 0, gOP = 0, gW = 0, gWP = 0, gL = 0, gLP = 0; ORDER.forEach(k => { const L = sigOf(k); const pp = L.reduce((a, x) => a + (x.m.pp || 0), 0), o = L.filter(x => x.m.st === 'open').length; SG[k] = { n: L.length, pp, o }; gN += L.length; gP += pp; gO += o;
    L.forEach(x => { const v = +x.m.pp || 0; if (isRun(x)) gOP += v; else if (isWinToday(x)) { gW++; gWP += v; } else if (isLossToday(x)) { gL++; gLP += v; } }); });
  el.innerHTML = `<div class="fcard">${head('🧾 ملخص صفقات اليوم', dayStr(Date.now()) + ' · خلاصة التحليل على فريمات متعددة')}
   ${isReg() && !LICV && regOk() ? `<div class="fc-trial">🎁 الإشارات مجانية لك لمدة 14 يوماً بعد التسجيل · متبقٍّ ${({ 1: 'يوم واحد', 2: 'يومان' })[regLeft()] || regLeft() + ' أيام'} — <a href="pricing.html">الباقات ↗</a></div>` : ''}
   <div class="fc-total"><b class="${gP > 0 ? 'up' : gP < 0 ? 'dn' : 'mid'}" dir="ltr">${sg(gP)} <small>Pips</small></b><span>📡 حصيلة إشارات اليوم الحالية (الصافي) · ${gN} صفقة: ${nw(`⚡ ${gO} جارية (${pv(gOP)})`)} · ${nw(`✅ ${gW} أُغلقت بربح (${pv(gWP)})`)} · ${nw(`❌ ${gL} وقف خسارة (${pv(gLP)})`)}${gN ? ' · متوسط ' + sg(gP / gN) + ' Pips لكل صفقة' : ''} · <i class="fc-live">● تحديث لحظي</i></span>
   ${SIGS && SIGS.hd ? `<div class="fc-sigs" style="margin:8px 0;text-align:start">${perfTxt(null)}</div>` : ''}<small class="fc-demo">🧪 قائمة المراقبة + بوت التداول: ${N ? '<bdi dir="ltr">' + sg(tot) + ' Pips</bdi> متوسط · ' + N + ' صفقة' : 'لا صفقات اليوم'}</small></div>
   <div class="fc-sum">${ORDER.map(k => { const a = ana[k], A = AS[k], d = a ? dir(a.final) : ['—', 'mid'], D = day[k] || { wl: { n: 0, pp: 0 }, ea: { n: 0, pp: 0 } };
      const chips = a ? Object.keys(a.tf || {}).map(t => `<i class="${a.tf[t] >= 0.15 ? 'up' : a.tf[t] <= -0.15 ? 'dn' : 'mid'}">${t}</i>`).join('') : '';
      const n = D.wl.n + D.ea.n, av = n ? (D.wl.pp + D.ea.pp) / n : 0;
      const src = (lbl, o) => `<em class="${avg(o) > 0 ? 'up' : avg(o) < 0 ? 'dn' : 'mid'}">${lbl}: <bdi dir="ltr">${o.n ? sg(avg(o)) : '—'}</bdi>${o.n ? ' (' + o.n + ')' : ''}</em>`;
      const pri = L => { const m = L.m || {}; return m.st === 'open' ? (m.stg ? 5 : 4) : ['be', 'trail', 'tp'].includes(m.st) ? 3 : m.st === 'sl' ? 2 : 1; };
      const SA = SIGS && SIGS.assets && SIGS.assets[k];
      const TT = SA && SA.tfs ? Object.fromEntries(Object.entries(SA.tfs).filter(([q, L]) => L.tf !== '1d' && fresh(L))) : {}, LL0 = SA ? (SA.tfs ? Object.keys(TT).filter(q => dshow(TT, q, SA && SA.bsrc)).map(q => TT[q]) : (SA.last ? [SA.last] : [])).sort((x, y) => pri(y) - pri(x) || y.t - x.t || (TFR[y.tf] || 0) - (TFR[x.tf] || 0)) : [], LFULL = LL0.filter(L => isRun(L) || isWinToday(L) || isLossToday(L)), LL = LL0.filter(L => isRun(L) || isWinToday(L)).slice(0, 14);   // 🧾 v2.17 الجارية + المغلقة اليوم بربح فقط   // v2.16 «بانتظار الدخول» من كل الإشارات لا من أول 14 فقط   // الصفقات الجارية أولاً · 🟡 نفس الإشارة من Binance تُفضَّل (كما على شارت المنصة)
      const reg = regOk(), LS2 = reg ? LL : LL.slice(0, 1);
      const sigLine = (L, i) => `<span data-u="${SIGU.push({ L, k, px: SA.px }) - 1}" title="اضغط لعرض بطاقة التحديث" class="fc-sig fc-click ${L.k === 'buy' ? 'b' : 's'}${L.sid === 'abs' ? ' abs' : ''}">${L.sid === 'abs' ? '🎯' : '📡'} ${isRun(L) ? '⚡ جارية: ' : '✅ أُغلقت اليوم بربح: '}<b>${L.k === 'buy' ? '🟢 شراء' : '🔴 بيع'}</b> · <b>${TFL[L.tf] || L.tf}</b> · ${snS(L.sn)}${L.src === 'bn' ? ' <small class="fc-bn">Binance</small>' : L.src === 'xs' ? ' <small class="fc-bn" title="أسعار الوسيط الحقيقي">' + esc(String((SIGS && SIGS.brk) || 'XS').split(' ')[0]) + '</small>' : L.src === 'oa' ? ' <small class="fc-bn" title="أسعار OANDA الفورية">OANDA</small>' : ''} · <bdi dir="ltr">${fmt(L.e2)} – ${fmt(L.e1)}</bdi> · ${L.m && L.m.stg && L.m.sl != null ? `<s class="fc-slo">🛑 <bdi dir="ltr">${fmt(L.sl)}</bdi></s> <b class="fc-slm">🛡 الوقف الآن <bdi dir="ltr">${fmt(L.m.sl)}</bdi></b>` : `<b class="fc-slv">🛑 الوقف <bdi dir="ltr">${fmt(L.sl)}</bdi></b>`} · 🎯 <bdi dir="ltr">${L.tps.slice(0, 3).map(t => fmt(t)).join(' · ')}</bdi> ${mgTxt(L.m, L)}${ppBrk(L, k)} · <small class="fc-dt">📅 ${L.m && L.m.et ? 'تفعيل <bdi dir="ltr">' + DT(L.m.et) + '</bdi>' + (L.m.xt ? ' · إغلاق <bdi dir="ltr">' + DT(L.m.xt) + '</bdi>' : '') : 'رُصدت <bdi dir="ltr">' + DT(L.t) + '</bdi>'} · ${ago(L.m && L.m.et || L.t)}</small></span>`;
      function mgTxt(m, L) { if (!m) return ' · <b class="fc-mg mid">⏳ قيد المتابعة</b>'; if (m.st === 'wait') return ' · <b class="fc-mg mid">⏳ بانتظار الوصول لمنطقة الدخول</b>'; const P = `<bdi dir="ltr">${m.pp > 0 ? '+' : ''}${(m.pp || 0).toFixed(1)} Pips</bdi>`;
        return ' · <b class="fc-mg ' + (m.st === 'sl' || (m.pp || 0) < 0 ? 'dn' : 'up') + '">' + (m.st === 'sl' ? '❌ وقف بإغلاق شمعة الفريم ' : m.st === 'be' ? `🛡 ${secLbl(L, k)} ثم خروج على الدخول + السبريد ` : m.st === 'trail' ? `🛡 ${secLbl(L, k)} ثم خروج على الوقف المتحرك ` : m.st === 'tp' ? '🏆 تحققت الأهداف ' : m.stg ? `${thOf(m) ? 'TP' + thOf(m) + ' ✅ · ' : ''}🛡 ${secLbl(L, k)} · الوقف ${m.sl != null ? '<bdi dir="ltr">' + fmt(m.sl) + '</bdi>' : 'على الدخول + السبريد'} ` : '⏳ مفعّلة ') + P + '</b>'; }
      const lock = (txt, href, cta) => `<a class="fc-sig fc-lock" href="${href || 'platform/?join=1'}"${href ? '' : ' target="_blank" rel="noopener"'}>🔒 ${txt} — <b>${cta || 'سجّل مجاناً ↗'}</b></a>`;
      const sumLine = A => { const on = A.filter(isRun), wn = A.filter(isWinToday), ls = A.filter(isLossToday), tot = A.reduce((a, L) => a + (L.m.pp || 0), 0), cl = wn.reduce((a, L) => a + (L.m.pp || 0), 0);
        const ps = X => X.reduce((a, L) => a + (L.m.pp || 0), 0), op = ps(on), lp = ps(ls);
        return `<span class="fc-sig fc-tot">${nw('📊 حصيلة اليوم (الصافي): ' + pv(tot))} · ${nw(`⚡ جارية ${on.length} (${pv(op)})`)} · ${nw(`✅ أُغلقت اليوم بربح ${wn.length} (${pv(cl)})`)} · ${nw(`❌ وقف اليوم ${ls.length} (${pv(lp)})`)}</span>`; };
      const sub = () => lock('انتهت فترة الإشارات المجانية (14 يوماً بعد التسجيل) — اشترك في إحدى الباقات الأساسية لتحصل على باقتك والإشارات مجاناً وأغلب أدوات المنصة', 'pricing.html', 'اختر باقتك ↗');
      const sgl = SA && SA.closed ? `<div class="fc-sigs"><span class="fc-sig">🔒 السوق مغلق — عطلة نهاية الأسبوع · لا صفقات على المعادن والمؤشرات والنفط والفوركس · التحديثات على صفقات الكريبتو فقط</span></div>`
        : isReg() && !reg ? `<div class="fc-sigs">${sub()}</div>`
        : !isReg() && !guestOk() ? `<div class="fc-sigs">${lock('انتهت فترة المعاينة المجانية (3 أيام) — إشارات المدارس على كل الفريمات للمسجّلين فقط')}</div>`
        : LFULL.length ? `<div class="fc-sigs">${sumLine(LFULL)}${perfTxt(k)}${LS2.map(sigLine).join('')}${!reg && LL.length > 1 ? lock(`${LL.length - 1} إشارة أخرى على فريمات أخرى للمسجّلين · معاينة مجانية: متبقٍّ ${({ 1: 'يوم واحد', 2: 'يومان' })[guestLeft()] || guestLeft() + ' أيام'}`) : ''}</div>` : '';
      const op = D.open ? `<small class="fc-open">⏳ صفقة ${D.open.side === 'b' ? 'شراء' : 'بيع'} جارية <bdi dir="ltr">${sg(D.open.pp)} Pips</bdi></small>` : '';
      return `<div class="fc-srow" id="s-${k}"><span class="fc-sa">${A.ic} ${A.ar}<small>${k}</small></span><span class="fc-sd ${d[1]}">${d[0]}</span><span class="fc-stf">${chips}</span>
        <span class="fc-sw">${(() => { const v = n ? av : (SG[k] && SG[k].n ? SG[k].pp : null); return `<b class="${v > 0 ? 'up' : v < 0 ? 'dn' : 'mid'}"><bdi dir="ltr">${v != null ? sg(v) + ' Pips' : '—'}</bdi></b>`; })()}<span class="fc-src">${SG[k] && SG[k].n ? `<em class="${SG[k].pp > 0 ? 'up' : SG[k].pp < 0 ? 'dn' : 'mid'}">📡 الإشارات: <bdi dir="ltr">${sg(SG[k].pp)}</bdi> (${SG[k].n})</em>` : ''}${src('📋 المراقبة', D.wl)}${src('🤖 البوت', D.ea)}</span>${op}</span>${sgl}${!sgl && SIGS && SIGS.hd ? `<div class="fc-sigs">${perfTxt(k)}</div>` : ''}</div>`; }).join('')}</div>
   <p class="fc-note">📡 إشارات مدارس التحليل (الكلاسيكي · الأموال الذكية SMC · ICT · الرقمي · SK · الموجي · الزمني · التوافقي) و 🎯 مؤشر ABS LTF — فحص كل 5 دقائق على فريمات M15 وما فوق<br>متوسط النقاط لكل صفقة من الدخول حتى الإغلاق · قائمة المراقبة: تدخل تلقائياً على مناطق التحليل يجني 75% عند الهدف الأول وينقل الوقف للدخول + السبريد، والوقف قبلها بإغلاق شمعة الفريم · البوت: حسابات بوت التداول</p>
   ${foot}</div>`;
}


/* ---------- 🎁 v1.2 طلب تحليل مجاني ← بوت الإدارة يرسل البطاقات إلى تيليغرام المستخدم (للمسجّلين) ---------- */
const REQ_A = [['🥇 المعادن · Metals',[['XAUUSD','الذهب · Gold'],['XAGUSD','الفضة · Silver'],['XPTUSD','البلاتين · Platinum'],['XPDUSD','البلاديوم · Palladium'],['XCUUSD','النحاس · Copper']]],
 ['🛢 الطاقة · Energy',[['USOIL','النفط WTI · Oil'],['UKOIL','نفط برنت · Brent'],['NGAS','الغاز الطبيعي · Natural gas']]],
 ['📈 المؤشرات · Indices',[['US30','داو جونز · Dow'],['NAS100','ناسداك 100 · Nasdaq'],['SPX500','S&P 500'],['GER40','داكس · DAX'],['FRA40','فرنسا 40 · CAC'],['ESP35','إسبانيا 35 · IBEX'],['AUS200','أستراليا 200 · ASX'],['DXY','مؤشر الدولار · DXY']]],
 ['🏢 الأسهم · Stocks',[['NVDA','إنفيديا · Nvidia'],['MSFT','مايكروسوفت · Microsoft'],['AMZN','أمازون · Amazon']]],
 ['💱 الفوركس · Forex',[['EURUSD','اليورو دولار · EURUSD'],['GBPUSD','الباوند دولار · GBPUSD'],['USDJPY','الدولار ين · USDJPY'],['GBPJPY','الباوند ين · GBPJPY'],['USDCHF','الدولار فرنك · USDCHF'],['AUDUSD','الأسترالي دولار · AUDUSD'],['USDCAD','الدولار كندي · USDCAD'],['NZDUSD','النيوزلندي دولار · NZDUSD']]],
 ['🪙 العملات المشفرة (كريبتو) · Crypto',[['BTCUSD','بيتكوين · Bitcoin'],['ETHUSD','إيثيريوم · Ethereum'],['SOLUSD','سولانا · Solana'],['XRPUSD','ريبل · XRP'],['BNBUSD','بينانس كوين · BNB']]]];   // v2.9 كل أصول التحليل المعمول بها
function reqBox(el) {
  if (!el) return;
  if (!isReg()) { el.innerHTML = `<div class="fcard rq"><h4>📩 اطلب تحليلاً لأصلك يصلك على تيليغرام</h4><p>بطاقات التحليل الفني متعدد الفريمات من بوت الإدارة — لمشتركي «بوت التحليل الآلي AI» أو «الباقة الشاملة»</p><a class="rq-btn" href="platform/?join=1" target="_blank" rel="noopener">سجّل مجاناً أولاً ↗</a></div>`; return; }
  let u0 = ''; try { u0 = localStorage.getItem('aafx_tg_user') || ''; } catch (e) {}
  el.innerHTML = `<div class="fcard rq"><h4>📩 اطلب تحليلاً لأصلك يصلك على تيليغرام</h4><p>لمشتركي باقة «بوت التحليل الآلي AI» أو «الباقة الشاملة» — اكتب اسم المستخدم في تيليغرام المسجّل في اشتراكك واختر الأصل، فيرسل لك بوت الإدارة بطاقات التحليل الفني متعدد الفريمات بدقة 4K · <a href="pricing.html" style="color:#f4dc96">الاشتراكات ↗</a></p>
    <form class="rq-f"><input name="u" placeholder="@username" value="${u0 ? '@' + u0.replace(/[^\w]/g, '') : ''}" autocomplete="off" dir="ltr" required>
    <select name="a">${REQ_A.map(([g, L]) => `<optgroup label="${g}">${L.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</optgroup>`).join('')}</select><button class="rq-btn">📩 أرسل لي التحليل</button></form><div class="rq-out"></div>
    <small>طلب واحد لكل أصل كل 12 ساعة · حتى 4 تحليلات يومياً · تحليل تعليمي وليس توصية</small></div>`;
  const f = el.querySelector('form'), out = el.querySelector('.rq-out');
  f.addEventListener('submit', async ev => {
    ev.preventDefault(); const u = f.u.value.trim().replace(/^@/, ''), b = f.querySelector('button');
    if (!/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(u)) { out.innerHTML = '<p class="dn">⚠️ اسم المستخدم غير صحيح — مثال: @username</p>'; return; }
    try { localStorage.setItem('aafx_tg_user', u); } catch (e) {}
    b.disabled = true; out.innerHTML = '<p>⏳ جاري إرسال الطلب لبوت الإدارة...</p>';
    try {
      const r = await fetch(BOT + '?site=req&u=' + encodeURIComponent(u) + '&a=' + f.a.value + '&r=' + Date.now()); const j = await r.json();
      out.innerHTML = !j.ok ? `<p class="dn">⚠️ ${j.err || 'تعذّر الطلب'}</p>${j.plan ? '<a class="rq-btn" href="pricing.html">💎 اشترك في بوت التحليل الآلي AI ↗</a>' : ''}`
        : j.sent ? '<p class="up">✅ تم استلام طلبك — تصلك بطاقات التحليل على تيليغرام @' + u + ' خلال دقائق، افتح محادثة البوت</p>'
        : `<p>خطوة أخيرة: افتح البوت واضغط <b>Start</b> من حساب <b dir="ltr">@${u}</b> لتصلك البطاقات فوراً</p><a class="rq-btn" href="${j.link}" target="_blank" rel="noopener">📲 افتح البوت واضغط Start ↗</a>`;
    } catch (e) { out.innerHTML = '<p class="dn">⚠️ تعذّر الاتصال ببوت الإدارة — حاول بعد قليل</p>'; }
    b.disabled = false;
  });
}
window.AAFXFeed = { reqBox, feed, cal, renderAnalysis, renderNews, renderTrades, renderSummary,
  async boot(o) {
    try { LICV = await licCheck(); await Promise.all([feed(), o.news ? cal().catch(() => {}) : null, o.summary ? sigs() : null]); } catch (e) { Object.values(o).forEach(id => { const el = $(id); if (el) el.innerHTML = '<div class="fcard fc-empty">تعذّر الاتصال ببوت الإدارة الآن — حاول بعد قليل</div>'; }); return; }
    if (o.analysis && $(o.analysis)) renderAnalysis($(o.analysis));
    if (o.news && $(o.news)) renderNews($(o.news), o.impact && $(o.impact));
    if (o.trades && $(o.trades)) renderTrades($(o.trades));
    if (o.summary && $(o.summary)) { renderSummary($(o.summary)); renderBoard($('#stBoard')); liveSum($(o.summary)); const h = location.hash && document.getElementById(location.hash.slice(1)); if (h) setTimeout(() => { h.scrollIntoView({ behavior: 'smooth', block: 'start' }); h.classList.add('fc-flash'); }, 300); }
  } };
/* ⚡ v1.3 تحديث لحظي: أسعار الكريبتو من Binance كل 5 ثوانٍ ← نقاط الصفقات الجارية تُحسب فوراً بنفس قواعد الإدارة،
   وملف الإشارات يُعاد جلبه كل 60 ثانية (الرادار يعمل كل 5 دقائق) */
const LIVE_BN = { BTCUSD: 'BTCUSDT', ETHUSD: 'ETHUSDT' };
function liveApply(k, px) {
  const SA = SIGS && SIGS.assets && SIGS.assets[k]; if (!SA || !SA.tfs || !(px > 0)) return;
  SA.px = px; const pip = SPIP[k] || 1;
  Object.values(SA.tfs).forEach(L => { const m = L.m; if (!m || m.st !== 'open' || !L.tps || !L.tps.length) return;
    const d = L.k === 'buy' ? 1 : -1, e = d > 0 ? L.e1 : L.e2, t1 = m.t1 != null ? m.t1 : L.tps[0], pt = m.part || 0.75;   // 🧮 v2.23 مستوى التأمين ونسبة الجني الفعليان
    const v = m.stg ? pt * (t1 - e) * d + (1 - pt) * (px - e) * d : (px - e) * d; m.pp = Math.round(v / pip * 10) / 10; });
}
const SPOT_U = 'https://script.google.com/macros/s/AKfycbzKmNdppq-e_VoHG47yG-zosu6m7g4_jSLLf4F1DcNI3QAYh0z00bs8GatwuMchN-a7/exec?site=spot';
/* ⚡ v2.15 أسعار البروكر اللحظية من خادم Cloudflare (بث بوت التداول) ← وإلا بوت الإدارة ← وإلا Binance */
const RELAY_WS = 'wss://aafx-prices.qutada.workers.dev/ws'; let RLQ = {}, RLT = 0, RLW = null;
function rlOpen() { if (RLW && RLW.readyState < 2) return; try { RLW = new WebSocket(RELAY_WS); } catch (e) { return; }
  RLW.onmessage = e => { try { const j = JSON.parse(e.data); if (!j.q) return; for (const k in j.q) { const v = j.q[k]; if (v && v[0] > 0) RLQ[k] = (+v[0] + +v[1]) / 2; } RLT = Date.now(); } catch (x) {} };
  RLW.onclose = () => { RLW = null; setTimeout(rlOpen, 5000); }; RLW.onerror = () => { try { RLW.close(); } catch (x) {} }; }
function liveSum(el) {
  if (liveSum.on) return; liveSum.on = 1;
  const redraw = () => { if (document.getElementById('ucModal')?.classList.contains('on')) return; const y = scrollY; if (!el.matches(':hover')) renderSummary(el);   /* v2.16 الماوس فوق الملخص ← لا إعادة رسم (كان يرتجف كل ثانيتين) */ renderBoard($('#stBoard')); scrollTo(0, y); };
  const tick = async () => {
    if (document.hidden || !SIGS) return;
    const got = {};
    if (Date.now() - RLT < 15000) for (const k in RLQ) if (SIGS.assets && SIGS.assets[k]) { liveApply(k, RLQ[k]); got[k] = 1; }   // ⚡ v2.15
    if (!Object.keys(got).length) try { const r = await fetch(SPOT_U), j = await r.json();   // v2.7 كل الأصول (والكريبتو أيضاً) من البروكر المتصل أولاً (الأولوية XS)
      if (j && j.ok && j.brk && j.q && Date.now() - (j.t || 0) < 120000) for (const k in j.q) if (SIGS.assets && SIGS.assets[k]) { liveApply(k, (j.q[k].b + j.q[k].a) / 2); got[k] = 1; } } catch (e) {}
    const bn = Object.keys(LIVE_BN).filter(k => !got[k]);                  // Binance احتياطاً فقط للكريبتو غير المتوفر عند البروكر
    if (bn.length) try { const syms = bn.map(k => LIVE_BN[k]), r = await fetch('https://data-api.binance.vision/api/v3/ticker/price?symbols=' + encodeURIComponent(JSON.stringify(syms)));
      if (r.ok) { const j = await r.json(), P = {}; j.forEach(x => P[x.symbol] = +x.price); bn.forEach(k => liveApply(k, P[LIVE_BN[k]])); } } catch (e) {}
    redraw();
  };
  rlOpen(); setInterval(tick, 2000); setTimeout(tick, 800);   // ⚡ v2.15 كل ثانيتين (الأسعار من البث اللحظي)
  setInterval(async () => { try { sessionStorage.removeItem('aafx_sigs'); await sigs(); redraw(); tick(); } catch (e) {} }, 60000);
}
})();
