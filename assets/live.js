/* live.js · v1.3 (⏱ تسميات كل فريمات الرادار) · v1.2 (⏱ تسمية M1 · M5 للفريمات الصغيرة) · 2026-12-20 · v1.1 (بطاقة النتائج قابلة للضغط ← صفقات الأصل) · 2026-12-13
   🔥 بطاقتان عائمتان متحركتان في كل صفحات الموقع (عدا الصفقات) — قابلتان للإخفاء:
   1) «ساخن الآن» نبض + عبارات متغيرة تجذب الزائر للصفقات والإشارات الجارية
   2) نتائج مصغّرة متحركة لكل أصل (Pips · جارية · منتهية)
   البيانات من signals.json (رادار الصفقات + ABS LTF) — لا بيانات شخصية */
(function () {
  if (/trades\.html/.test(location.pathname)) return;
  const KEY = 'aafx_live_hide', HIDE_MS = 6 * 36e5;
  try { const h = +localStorage.getItem(KEY) || 0; if (Date.now() - h < HIDE_MS) return; } catch (e) {}
  const AS = { XAUUSD: ['الذهب', '🥇'], XAGUSD: ['الفضة', '🥈'], BTCUSD: ['البيتكوين', '₿'], ETHUSD: ['الإيثيريوم', 'Ξ'], US30: ['داو جونز', '🏛'], NAS100: ['ناسداك 100', '💻'], USOIL: ['النفط', '🛢'] };
  const TFL = { '1m': 'M1', '2m': 'M2', '3m': 'M3', '4m': 'M4', '5m': 'M5', '10m': 'M10', '20m': 'M20', '45m': 'M45', '2h': 'H2', '3h': 'H3', '15m': 'M15', '30m': 'M30', '1h': 'H1', '4h': 'H4', '1d': 'D1' };
  const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v * 10) / 10).toFixed(1);
  const css = `
.lv-wrap{position:fixed;left:16px;bottom:16px;z-index:9000;display:flex;flex-direction:column;gap:10px;width:290px;max-width:calc(100vw - 32px);font-family:inherit;direction:rtl}
.lv-card{position:relative;background:linear-gradient(160deg,#1b170c,#0b0c10 70%);border:1px solid rgba(220,185,97,.5);border-radius:16px;padding:12px 14px;color:#fff;box-shadow:0 14px 36px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.4);animation:lvIn .6s cubic-bezier(.2,.9,.3,1.3) both}
.lv-card+.lv-card{animation-delay:.25s}
@keyframes lvIn{from{opacity:0;transform:translateY(30px) scale(.95)}to{opacity:1;transform:none}}
.lv-x{position:absolute;top:6px;left:8px;background:none;border:0;color:#b3a98f;font-size:15px;cursor:pointer;line-height:1;padding:4px}
.lv-x:hover{color:#fff}
.lv-hot{padding-left:20px;display:flex;align-items:center;gap:8px;font-weight:900;font-size:13px;color:#ff6b3d;letter-spacing:.3px}
.lv-dot{width:10px;height:10px;border-radius:50%;background:#ff3b3b;box-shadow:0 0 0 0 rgba(255,59,59,.7);animation:lvPulse 1.4s infinite}
@keyframes lvPulse{0%{box-shadow:0 0 0 0 rgba(255,59,59,.7)}70%{box-shadow:0 0 0 12px rgba(255,59,59,0)}100%{box-shadow:0 0 0 0 rgba(255,59,59,0)}}
.lv-hot b{background:linear-gradient(90deg,#ff3b3b,#ffb03b);-webkit-background-clip:text;background-clip:text;color:transparent}
.lv-hot i{font-style:normal;margin-inline-start:auto;font-size:10.5px;color:#46e0a8;border:1px solid rgba(70,224,168,.5);border-radius:999px;padding:1px 7px;animation:lvBlink 2s infinite}
@keyframes lvBlink{50%{opacity:.45}}
.lv-msg{min-height:42px;margin:8px 0 10px;font-size:13.5px;line-height:1.55;color:#efe9da}
.lv-msg span{display:block;animation:lvMsg .5s ease both}
@keyframes lvMsg{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.lv-msg em{font-style:normal;color:#46e0a8;font-weight:900} .lv-msg em.dn{color:#ff6b6b} .lv-msg bdi{font-family:ui-monospace,monospace}
.lv-cta{display:block;text-align:center;background:linear-gradient(135deg,#f4dc96,#dcb961);color:#1a1408!important;font-weight:900;font-size:13px;border-radius:10px;padding:8px;text-decoration:none;animation:lvGlow 2.4s infinite}
@keyframes lvGlow{50%{box-shadow:0 0 18px rgba(220,185,97,.55)}}
.lv-res h5{padding-left:20px;margin:0 0 6px;font-size:12.5px;color:#f4dc96;font-weight:900;display:flex;align-items:center;gap:6px}
.lv-res h5 small{margin-inline-start:auto;color:#b3a98f;font-weight:600;font-size:10.5px}
.lv-res:hover .lv-row{border-color:#dcb961;background:rgba(220,185,97,.08)}.lv-row{transition:.2s;display:grid;grid-template-columns:1fr auto;gap:4px 8px;align-items:center;background:rgba(255,255,255,.03);border:1px solid rgba(220,185,97,.18);border-radius:10px;padding:7px 10px;animation:lvMsg .45s ease both}
.lv-row b{font-size:13px} .lv-row small{grid-column:1/-1;color:#b3a98f;font-size:11px}
.lv-row strong{font-family:ui-monospace,monospace;font-size:16px;color:#46e0a8;direction:ltr} .lv-row strong.dn{color:#ff6b6b}
.lv-bar{height:3px;background:rgba(255,255,255,.08);border-radius:3px;margin-top:6px;overflow:hidden}
.lv-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#dcb961,#46e0a8);animation:lvBar 4s linear infinite}
@keyframes lvBar{to{width:100%}}
.lv-min .lv-msg,.lv-min .lv-cta,.lv-min .lv-res{display:none}
@media(max-width:600px){.lv-res{display:none}.lv-wrap{left:10px;bottom:10px;width:260px}.lv-card{padding:10px 12px}.lv-msg{font-size:12.5px;min-height:38px}.lv-res .lv-row strong{font-size:14px}}
`;
  function stats(j) {
    const A = [], hot = [];
    let run = 0, done = 0;
    for (const k in (j && j.assets) || {}) {
      const x = j.assets[k]; if (!AS[k] || x.closed) continue;
      const T = Object.fromEntries(Object.entries(x.tfs || {}).filter(([q, L]) => L.tf !== '1d')), L = Object.keys(T).filter(q => q.endsWith('|bn') || !T[q + '|bn']).map(q => T[q]).filter(L => L.m && L.m.st !== 'wait');
      if (!L.length) continue;
      const r = L.filter(L => L.m.st === 'open'), d = L.filter(L => L.m.st !== 'open'), pp = L.reduce((a, L) => a + (L.m.pp || 0), 0);
      run += r.length; done += d.length;
      A.push({ k, pp, r: r.length, d: d.length });
      L.forEach(L => { if ((L.m.stg || 0) >= 1 || ['tp', 'be', 'trail'].includes(L.m.st)) hot.push({ k, L }); });
    }
    hot.sort((a, b) => (b.L.m.pp || 0) - (a.L.m.pp || 0));
    return { A, hot, run, done };
  }
  function msgs(S) {
    const M = [];
    if (S.run) M.push(`⚡ <em>${S.run}</em> صفقة جارية الآن من إشارات المدارس و ABS LTF — تابعها لحظة بلحظة`);
    S.hot.slice(0, 4).forEach(({ k, L }) => {
      const a = AS[k], m = L.m, P = `<bdi dir="ltr">${sg(m.pp || 0)} Pips</bdi>`;
      M.push(`${a[1]} ${L.k === 'buy' ? '🟢 شراء' : '🔴 بيع'} ${a[0]} · ${TFL[L.tf] || L.tf} — ${m.st === 'tp' ? '🏆 تحققت الأهداف' : 'TP1 ✅ تحقق الهدف الأول'} <em>${P}</em>`);
    });
    M.push('📡 إشارات جديدة كل 5 دقائق على 9 مدارس تحليل — لا تفوّت الدخول القادم');
    M.push('🛡 إدارة صفقات احترافية: جني 75% عند الهدف الأول ونقل الوقف للدخول + السبريد');
    M.push('🎁 سجّل مجاناً وشاهد كل الإشارات الجارية على كل الفريمات');
    return M;
  }
  function build(S) {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const w = document.createElement('div'); w.className = 'lv-wrap'; w.setAttribute('aria-live', 'polite');
    w.innerHTML = `<div class="lv-card lv-hotc"><button class="lv-x" title="إخفاء · Hide" aria-label="إخفاء">✕</button>
      <div class="lv-hot"><span class="lv-dot"></span><b>🔥 ساخن الآن · LIVE</b><i>● مباشر</i></div>
      <div class="lv-msg"><span></span></div><a class="lv-cta" href="trades.html">📈 شاهد الصفقات الجارية الآن ↗</a></div>
      ${S.A.length ? `<div class="lv-card lv-res"><button class="lv-x" title="إخفاء · Hide" aria-label="إخفاء">✕</button>
      <h5>📊 نتائج إشارات اليوم <small>${S.run} جارية · ${S.done} منتهية</small></h5><div class="lv-slot"></div><div class="lv-bar"><i></i></div></div>` : ''}`;
    document.body.appendChild(w);
    w.querySelectorAll('.lv-x').forEach(b => b.addEventListener('click', ev => {
      ev.preventDefault(); const c = b.closest('.lv-card'); c.remove();
      if (!w.querySelector('.lv-card')) { w.remove(); try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
    }));
    const M = msgs(S), msgEl = w.querySelector('.lv-msg'); let i = 0;
    const rot = () => { const n = document.createElement('span'); n.innerHTML = M[i % M.length]; i++; msgEl.innerHTML = ''; msgEl.appendChild(n); };
    rot(); setInterval(rot, 4500);
    const slot = w.querySelector('.lv-slot');
    if (slot) { let j = 0; const A = S.A.sort((a, b) => b.pp - a.pp);
      const r2 = () => { const a = A[j % A.length], n = AS[a.k]; j++;
        slot.dataset.k = a.k; slot.innerHTML = `<div class="lv-row"><b>${n[1]} ${n[0]}</b><strong class="${a.pp < 0 ? 'dn' : ''}">${sg(a.pp)} Pips</strong><small>⚡ ${a.r} جارية · ✅ ${a.d} منتهية · <u>اعرض الصفقات ↗</u></small></div>`;
        const bar = w.querySelector('.lv-bar i'); if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; } };
      r2(); setInterval(r2, 4000);
      const rc = w.querySelector('.lv-res'); rc.style.cursor = 'pointer'; rc.title = 'اضغط لعرض صفقات هذا الأصل';
      rc.addEventListener('click', e => { if (e.target.closest('.lv-x')) return; location.href = 'trades.html#s-' + (slot.dataset.k || ''); }); }
    const hc = w.querySelector('.lv-hotc .lv-msg'); hc.style.cursor = 'pointer'; hc.addEventListener('click', () => { location.href = 'trades.html'; });
  }
  function go() {
    fetch('https://raw.githubusercontent.com/Qutada/Qutada.github.io/data/signals.json?t=' + Math.floor(Date.now() / 6e4))
      .then(r => r.ok ? r.json() : null).then(j => { const S = stats(j); setTimeout(() => build(S), 2500); })
      .catch(() => setTimeout(() => build({ A: [], hot: [], run: 0, done: 0 }), 2500));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
