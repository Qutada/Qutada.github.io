/* ticker.js · v1.6 (🌐 عناوين الأخبار بلغة الواجهة المختارة في ⚙️ لا لغة المتصفح) · v1.5 (↦ الشريط يتحرك من اليسار إلى اليمين) · v1.4 (⏰ تنبيه قبل الخبر بساعة وبربع ساعة ببطاقة تبقى حتى تُغلق) · v1.3 (🎁 رسالة عائمة «اطلب تحليلاً لأصلك المفضل» في كل الصفحات) · v1.2 (الأخبار بلغة متصفح الزائر) · v1.1 (يتحرك من اليمين لليسار · الضغط على عاجل يطوي/يفتح الشريط) · v1.0 · 2026-12-13
   📰 شريط الأخبار الاقتصادية والعاجلة — في كل صفحات الموقع تحت الشريط العلوي الثابت
   البيانات من بوت الإدارة/الأخبار: ?site=feed (العواجل · نبض الأخبار · نتائج الأخبار وأثرها على الذهب) و ?cal=week (التقويم الاقتصادي)
   يتحدث كل 60 ثانية · العدّ التنازلي للخبر القادم كل ثانية · يتوقف عند مرور الماوس */
(function () {
  const BOT = 'https://script.google.com/macros/s/AKfycbzKmNdppq-e_VoHG47yG-zosu6m7g4_jSLLf4F1DcNI3QAYh0z00bs8GatwuMchN-a7/exec';
  const FLAG = Object.fromEntries(['USD', 'EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'NZD', 'CNY'].map(c => [c, `<span class="tk-cc">${c}</span>`]));   // رمز العملة بدل علم الإيموجي (ويندوز لا يعرض الأعلام)
  const TAG = { fed: 'الفيدرالي', geo: 'جيوسياسة', tariff: 'الرسوم', gold: 'الذهب', yields: 'العوائد', usd: 'الدولار', infl: 'التضخم', oil: 'النفط', crypto: 'الكريبتو' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const hm = t => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(t));
  const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'الآن' : m < 60 ? 'منذ ' + m + ' د' : m < 1440 ? 'منذ ' + Math.round(m / 60) + ' س' : 'منذ ' + Math.round(m / 1440) + ' يوم'; };
  const cd = t => { let s = Math.max(0, Math.round((t - Date.now()) / 1000)); const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); };
  async function get(u, key, ttl) {
    try { const c = JSON.parse(sessionStorage.getItem(key) || 'null'); if (c && Date.now() - c.t < ttl) return c.d; } catch (e) {}
    const r = await fetch(u); if (!r.ok) throw new Error(r.status); const d = await r.json();
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
    return d;
  }
  const css = `
.tk{position:fixed;inset-inline:0;z-index:99;height:40px;display:flex;align-items:stretch;direction:rtl;background:linear-gradient(90deg,#0b0c10,#141209 40%,#0b0c10);border-bottom:1px solid rgba(220,185,97,.35);box-shadow:0 6px 18px rgba(0,0,0,.45);font-size:13px;color:#efe9da;overflow:hidden}
.tk-lbl{flex-shrink:0;display:flex;align-items:center;gap:7px;padding:0 14px;background:linear-gradient(135deg,#b3122b,#e5484d);color:#fff;font-weight:900;letter-spacing:.3px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,10px 50%);padding-inline-start:20px;text-decoration:none}
.tk-lbl i{width:8px;height:8px;border-radius:50%;background:#fff;animation:tkP 1.2s infinite}
@keyframes tkP{0%{box-shadow:0 0 0 0 rgba(255,255,255,.8)}70%{box-shadow:0 0 0 8px rgba(255,255,255,0)}100%{box-shadow:0 0 0 0 rgba(255,255,255,0)}}
.tk-next{flex-shrink:0;display:flex;align-items:center;gap:8px;padding:0 14px;border-inline-start:1px solid rgba(220,185,97,.25);background:rgba(220,185,97,.07);white-space:nowrap;text-decoration:none;color:inherit}
.tk-next b{color:#f4dc96} .tk-next em{font-style:normal;font-family:ui-monospace,monospace;color:#fff;background:#b3122b;border-radius:6px;padding:1px 7px;font-weight:800}
.tk-vp{flex:1;overflow:hidden;position:relative;mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}
.tk-rail{position:absolute;top:0;bottom:0;left:0;direction:ltr;display:flex;align-items:center;white-space:nowrap;will-change:transform;animation:tkRun var(--d,80s) linear infinite}
.tk:hover .tk-rail{animation-play-state:paused}
@keyframes tkRun{from{transform:translateX(-50%)}to{transform:translateX(0)}}
.tk-it{direction:rtl;display:inline-flex;align-items:center;gap:7px;padding:0 18px;border-inline-end:1px solid rgba(220,185,97,.18)}
.tk-it .b{font-size:10.5px;font-weight:900;border-radius:5px;padding:1px 6px;letter-spacing:.3px}
.tk-it .b.brk{background:#e5484d;color:#fff} .tk-it .b.hi{background:#ff8a3d;color:#1a0c04} .tk-it .b.md{background:#e7c26a;color:#1a1408} .tk-it .b.ok{background:#46e0a8;color:#06140e} .tk-it .b.pl{background:#2b6cb0;color:#fff}
.tk-it small{color:#b3a98f;font-size:11px} .tk-it .up{color:#46e0a8;font-weight:800} .tk-it .dn{color:#ff6b6b;font-weight:800} .tk-it bdi{font-family:ui-monospace,monospace}
.tk-cc{display:inline-block;font-size:10px;font-weight:900;border-radius:4px;padding:0 4px;background:#2b6cb0;color:#fff;line-height:15px}
.tk-lbl{cursor:pointer;border:0;font:inherit;font-weight:900} .tk-lbl small{font-size:10px;opacity:.8;font-weight:600}
.tk.col{left:auto;right:0;width:auto;border-bottom-left-radius:10px;border-inline-start:1px solid rgba(220,185,97,.35)} .tk.col .tk-vp{display:none}
body.tk-on{padding-top:40px} body.tk-on .hero,body.tk-on .page-header{scroll-margin-top:150px}
@media(max-width:700px){.tk{height:34px;font-size:12px}.tk-next{display:none}.tk-lbl{padding:0 10px 0 8px}body.tk-on{padding-top:34px}}
`;
  let FEED = null, CAL = [], el = null;
  const LANG = (() => { let u = 'both'; try { u = JSON.parse(localStorage.getItem('aafx_lang')) || 'both'; } catch (e) {} return u === 'ar' ? 'ar' : u !== 'both' ? u : ((navigator.languages && navigator.languages[0]) || navigator.language || 'ar').toLowerCase(); })();   // 🌐 v1.6 لغة واجهة الموقع المختارة (⚙️ نفس إعداد المنصة) ثم لغة المتصفح
  function items() {
    const out = [], now = Date.now();
    ((FEED && FEED.brk) || []).slice(0, 10).forEach(x => {
      const g = x.g != null ? (x.g > 0 ? `<span class="up">🥇 الذهب ⬆</span>` : x.g < 0 ? `<span class="dn">🥇 الذهب ⬇</span>` : '') : '';
      out.push(`<span class="tk-it"><span class="b brk">⚡ عاجل</span>${x.tag ? `<small>${esc(TAG[x.tag] || x.tag)}</small>` : ''}<span dir="auto" title="${esc(x.t)}">${esc(x.tr || x.t)}</span>${g}<small>${ago(x.at)}</small></span>`);
    });
    if (FEED && FEED.pulse != null) { const p = FEED.pulse; out.push(`<span class="tk-it"><span class="b pl">📡 نبض الأخبار</span><span class="${p >= 0.3 ? 'up' : p <= -0.3 ? 'dn' : ''}"><bdi dir="ltr">${p > 0 ? '+' : ''}${p.toFixed(2)}</bdi> ${p >= 0.3 ? 'إيجابي للذهب' : p <= -0.3 ? 'سلبي للذهب' : 'محايد'}</span></span>`); }
    ((FEED && FEED.news) || []).slice().sort((a, b) => b.t - a.t).slice(0, 6).forEach(x => {
      const mv = x.g15 && x.g0 ? x.g15 - x.g0 : null;
      out.push(`<span class="tk-it"><span class="b ok">✅ صدر</span>${FLAG[x.cur] || ''} <b dir="auto" title="${esc(x.title)}">${esc(x.tr || x.title)}</b><small>الفعلي</small><bdi dir="ltr">${esc(x.ac || '—')}</bdi><small>المتوقع</small><bdi dir="ltr">${esc(x.fc || '—')}</bdi>${mv != null ? `<span class="${mv >= 0 ? 'up' : 'dn'}">🥇 <bdi dir="ltr">${mv >= 0 ? '+' : ''}${(mv * 10).toFixed(1)} Pips</bdi></span>` : ''}<small>${ago(x.t)}</small></span>`);
    });
    CAL.filter(e => e.t > now - 6e4 && e.t < now + 36 * 36e5 && /High|Medium/.test(e.imp)).slice(0, 10).forEach(e => {
      out.push(`<span class="tk-it"><span class="b ${e.imp === 'High' ? 'hi' : 'md'}">${e.imp === 'High' ? '🔴 قوي' : '🟠 متوسط'}</span>${FLAG[e.cur] || ''} <b dir="auto" title="${esc(e.title)}">${esc(e.tr || e.title)}</b><small>${hm(e.t)} برلين</small>${e.fc ? `<small>المتوقع</small><bdi dir="ltr">${esc(e.fc)}</bdi>` : ''}${e.pv ? `<small>السابق</small><bdi dir="ltr">${esc(e.pv)}</bdi>` : ''}</span>`);
    });
    if (!out.length) out.push('<span class="tk-it"><span class="b md">📰</span>لا أخبار عاجلة الآن — تابع التقويم الاقتصادي وأثر الأخبار على الذهب في صفحة الأخبار</span>');
    return out;
  }
  function nextEv() { const now = Date.now(); return CAL.filter(e => e.t > now && /High/.test(e.imp)).sort((a, b) => a.t - b.t)[0] || CAL.filter(e => e.t > now && /Medium/.test(e.imp)).sort((a, b) => a.t - b.t)[0]; }
  function draw() {
    const I = items().join(''), rail = el.querySelector('.tk-rail');
    rail.innerHTML = I + I;                                                   // نسختان ← حلقة بلا فراغ
    requestAnimationFrame(() => { const w = rail.scrollWidth / 2; rail.style.setProperty('--d', Math.max(40, Math.round(w / 55)) + 's'); });
    tickNext();
  }
  function tickNext() { const n = el.querySelector('.tk-next'), e = nextEv(); if (!e) { n.style.display = 'none'; return; }
    n.style.display = ''; n.innerHTML = `⏱ القادم: ${FLAG[e.cur] || ''} <b dir="auto">${(t => esc(t.length > 30 ? t.slice(0, 30) + '…' : t))(e.tr || e.title)}</b><em>${cd(e.t)}</em>`; }
  /* ⏰ v1.4 تنبيه قبل الأخبار القوية/المتوسطة بساعة وبربع ساعة: بطاقة باسم الخبر ووقته والمتوقع والسابق، تبقى حتى تُغلق */
  let NAL = {}; try { NAL = JSON.parse(localStorage.getItem('aafx_nal') || '{}'); } catch (e) {}
  function alCard(e, m) {
    let box = document.getElementById('tkAl');
    if (!box) { box = document.createElement('div'); box.id = 'tkAl'; document.body.appendChild(box);
      const st = document.createElement('style'); st.textContent = `#tkAl{position:fixed;z-index:70;bottom:18px;left:18px;display:flex;flex-direction:column;gap:8px;max-width:330px;direction:rtl}
      .tka{position:relative;padding:10px 12px;border-radius:12px;background:linear-gradient(135deg,#1a1208,#0b0e13);border:1px solid #dcb961;color:#f1e7cf;font:600 12.5px/1.55 Tajawal,Inter,sans-serif;box-shadow:0 10px 30px #000b;animation:tkaP 1.6s ease-in-out infinite}
      .tka.h{border-color:#ef4444}.tka b{display:block;font-size:14.5px;margin:3px 0}.tka .t{color:#f4dc96;font-size:12px}.tka .v{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px}.tka a{color:#f4dc96}
      .tka .x{position:absolute;top:4px;left:6px;background:none;border:0;color:#bba77a;cursor:pointer;font-size:14px}
      @keyframes tkaP{0%,100%{box-shadow:0 10px 30px #000b,0 0 0 0 #ef444466}50%{box-shadow:0 10px 30px #000b,0 0 0 6px #ef444400}}`; document.head.appendChild(st); }
    const c = document.createElement('div'); c.className = 'tka' + (e.imp === 'High' ? ' h' : '');
    c.innerHTML = `<button class="x" aria-label="close">✕</button><div class="t">⏰ ${m >= 60 ? 'خبر بعد ساعة' : 'خبر بعد ربع ساعة'} — ${FLAG[e.cur] || esc(e.cur || '')} ${e.imp === 'High' ? '🔴 قوي' : '🟠 متوسط'}</div>
      <b dir="auto">${esc(e.tr || e.title)}</b><div class="v"><span>🕒 ${hm(e.t)} برلين</span><span>المتوقع <bdi dir="ltr">${esc(e.fc || '—')}</bdi></span><span>السابق <bdi dir="ltr">${esc(e.pv || '—')}</bdi></span></div><a href="news.html">📰 التفاصيل وأثره على الذهب ←</a>`;
    c.querySelector('.x').onclick = () => c.remove(); box.prepend(c); while (box.children.length > 3) box.lastChild.remove();
  }
  function alTick() { const now = Date.now(); let ch = 0;
    CAL.forEach(e => { if (!/High|Medium/.test(e.imp || '')) return; const left = (e.t - now) / 6e4;
      [[60, 50], [15, 8]].forEach(([m, lo]) => { const k = e.cur + '|' + e.t + '|' + e.title + '|' + m; if (left <= m && left > lo && !NAL[k]) { NAL[k] = now; ch = 1; alCard(e, m); } }); });
    if (ch) { for (const k in NAL) if (now - NAL[k] > 3 * 864e5) delete NAL[k]; try { localStorage.setItem('aafx_nal', JSON.stringify(NAL)); } catch (e) {} } }
  function place() { const nav = document.querySelector('.nav'); el.style.top = (nav ? nav.getBoundingClientRect().height : 0) + 'px'; }
  async function load() {
    try { FEED = await get(BOT + '?site=feed&lang=' + encodeURIComponent(LANG), 'aafx_tkf_' + LANG, 60000); } catch (e) {}
    try { const c = await get(BOT + '?cal=week&lang=' + encodeURIComponent(LANG), 'aafx_tkc_' + LANG, 120000); CAL = (c && c.ev) || []; } catch (e) {}
    draw();
  }
  function boot() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    el = document.createElement('div'); el.className = 'tk'; el.setAttribute('role', 'marquee');
    el.innerHTML = `<button class="tk-lbl" type="button" title="إخفاء/إظهار شريط الأخبار · Toggle"><i></i>عاجل · LIVE <small>▾</small></button><a class="tk-next" href="news.html"></a><div class="tk-vp"><div class="tk-rail"></div></div>`;
    document.body.appendChild(el); document.body.classList.add('tk-on'); place();
    addEventListener('resize', place); setTimeout(place, 600);
    const lbl = el.querySelector('.tk-lbl'), setCol = c => { el.classList.toggle('col', c); lbl.querySelector('small').textContent = c ? '▸' : '▾'; try { localStorage.setItem('aafx_tk_col', c ? '1' : ''); } catch (e) {} };
    try { if (localStorage.getItem('aafx_tk_col') === '1') setCol(true); } catch (e) {}
    lbl.addEventListener('click', () => setCol(!el.classList.contains('col')));   // الضغط على «عاجل · LIVE» يطوي الشريط ويُبقي «القادم» والوقت · ضغطة أخرى تعيده
    el.querySelector('.tk-rail').innerHTML = '<span class="tk-it">⏳ جاري جلب الأخبار من بوت الأخبار...</span>';
    load(); setInterval(() => { try { sessionStorage.removeItem('aafx_tkf_' + LANG); } catch (e) {} load(); }, 60000); setInterval(tickNext, 1000); setInterval(alTick, 20000); setTimeout(alTick, 5000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* 🎁 v1.3 رسالة عائمة في كل صفحات الموقع: اطلب تحليلاً لأصلك المفضل ← غير المسجّل يُحوَّل للتسجيل أولاً، والمسجّل إلى قسم الطلب في صفحة الصفقات */
(function () {
  try { if (Date.now() - (+localStorage.getItem('aafx_anapop_x') || 0) < 864e5) return; } catch (e) {}
  const reg = () => { try { const p = JSON.parse(localStorage.getItem('aafx_promo') || 'null'); return !!(p && p.reg); } catch (e) { return false; } };
  const onTrades = /trades\.html/.test(location.pathname);
  const css = document.createElement('style');
  css.textContent = `.ana-pop{position:fixed;z-index:60;bottom:18px;right:18px;max-width:330px;display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:14px;
    background:linear-gradient(135deg,#17130a,#0b0e13);border:1px solid #dcb961;box-shadow:0 0 0 1px #dcb96133,0 10px 34px #000a,0 0 22px #dcb96144;color:#f4dc96;font:600 13px/1.5 Tajawal,Inter,sans-serif;direction:rtl;
    animation:anaIn .6s ease both,anaGlow 2.4s ease-in-out infinite}
   .ana-pop b{display:block;font-size:14px;color:#f4dc96}.ana-pop small{display:block;color:#bba77a;font-weight:500}
   .ana-pop a.go{flex:none;padding:8px 12px;border-radius:10px;background:linear-gradient(135deg,#f4dc96,#dcb961 60%,#8c722e);color:#120e05;text-decoration:none;font-weight:800;white-space:nowrap}
   .ana-pop .x{position:absolute;top:4px;left:8px;background:none;border:0;color:#bba77a;font-size:15px;cursor:pointer}
   @keyframes anaIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}@keyframes anaGlow{50%{box-shadow:0 0 0 1px #dcb96166,0 10px 34px #000a,0 0 34px #dcb96188}}
   @media (max-width:600px){.ana-pop{left:10px;right:10px;bottom:10px;max-width:none}}`;
  document.head.appendChild(css);
  const go = () => reg() ? (onTrades ? '#anaReq' : 'trades.html#anaReq') : 'platform/?join=1';
  setTimeout(() => {
    const el = document.createElement('div'); el.className = 'ana-pop';
    el.innerHTML = `<button class="x" aria-label="إغلاق">✕</button><span style="font-size:26px">🎁</span><span><b>اطلب تحليلاً لأصلك المفضل</b><small>${reg() ? 'بطاقات تحليل 4K متعددة الفريمات تصلك على تيليغرام' : 'سجّل مجاناً أولاً ثم اطلب تحليلك — بطاقات 4K على تيليغرام'}</small></span><a class="go" href="${go()}">${reg() ? 'اطلب الآن' : 'سجّل مجاناً ↗'}</a>`;
    el.querySelector('.x').onclick = () => { el.remove(); try { localStorage.setItem('aafx_anapop_x', String(Date.now())); } catch (e) {} };
    el.querySelector('a.go').addEventListener('click', ev => { if (onTrades && reg()) { ev.preventDefault(); const t = document.getElementById('anaReq'); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.add('fc-flash'); setTimeout(() => t.classList.remove('fc-flash'), 2500); } } });
    document.body.appendChild(el);
  }, 2500);
})();

