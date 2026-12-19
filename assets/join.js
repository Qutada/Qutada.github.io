/* join.js · v1.2 · 2026-12-19 — v1.2: 👑 المالك (مفتاح المالك الموقّع في هذا المتصفح) يرى «مالك الموقع» مع اسمه بدل عبارات الحساب المجاني
   join.js · v1.1 · 2026-12-13
   🎁 التسجيل المجاني داخل الموقع نفسه (بدون الانتقال للمنصة):
   أي رابط «سجّل مجاناً» (platform/?join=1) يفتح نافذة تسجيل هنا. يُحفظ التسجيل بنفس مفتاح المنصة (aafx_promo.reg)
   فيصبح الزائر مسجّلاً في الموقع والمنصة معاً. ثم تُنسخ رسالة التسجيل ويُفتح الخاص @Abu_Ayoub_QF كما في المنصة. */
(function () {
  const KEY = 'aafx_promo', DM = 'https://t.me/Abu_Ayoub_QF';
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } };
  const isReg = () => !!get().reg;
  const css = `
.jn-ov{position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:10000;display:grid;place-items:center;padding:16px;direction:rtl;animation:jnF .25s ease}
@keyframes jnF{from{opacity:0}}
.jn-box{position:relative;width:min(460px,100%);background:linear-gradient(165deg,#1b170c,#0b0c10 60%);border:1px solid rgba(220,185,97,.55);border-radius:20px;padding:24px 22px 18px;color:#fff;box-shadow:0 24px 60px rgba(0,0,0,.7);text-align:center;animation:jnUp .35s cubic-bezier(.2,.9,.3,1.2)}
@keyframes jnUp{from{transform:translateY(24px) scale(.97);opacity:0}}
.jn-x{position:absolute;top:10px;left:12px;background:none;border:0;color:#b3a98f;font-size:18px;cursor:pointer}
.jn-box img{width:74px;height:74px;border-radius:50%;border:2px solid #dcb961;margin-bottom:6px}
.jn-box h3{margin:4px 0 4px;font-size:21px;font-weight:900;color:#f4dc96}
.jn-box p{margin:0 0 12px;color:#d9d2bf;font-size:13.5px;line-height:1.6}
.jn-ul{list-style:none;padding:0;margin:0 0 14px;display:grid;gap:6px;text-align:right}
.jn-ul li{background:rgba(255,255,255,.03);border:1px solid rgba(220,185,97,.18);border-radius:10px;padding:7px 10px;font-size:13px}
.jn-box input{width:100%;box-sizing:border-box;background:#0b0c10;color:#fff;border:1px solid rgba(220,185,97,.4);border-radius:10px;padding:11px 12px;font:inherit;margin-bottom:8px}
.jn-btn{display:block;width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#f4dc96,#dcb961);color:#1a1408!important;font:inherit;font-weight:900;font-size:15px;border-radius:12px;padding:12px;text-decoration:none;margin-top:4px}
.jn-btn.sec{background:transparent;color:#f4dc96!important;border:1px solid rgba(220,185,97,.5)}
.jn-err{color:#ff6b6b;font-size:12.5px;min-height:16px;margin:2px 0}
.jn-risk{color:#b3a98f;font-size:11px;margin-top:10px}
.jn-ok{font-size:40px;margin:6px 0}
`;
  function open(mode) {
    const login = mode === 'login';
    if (!document.getElementById('jnCss')) { const s = document.createElement('style'); s.id = 'jnCss'; s.textContent = css; document.head.appendChild(s); }
    const ov = document.createElement('div'); ov.className = 'jn-ov';
    let done = false; const close = () => { ov.remove(); if (done) location.reload(); };
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('.jn-x')) close(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
    if (isReg()) {
      ov.innerHTML = `<div class="jn-box"><button class="jn-x">✕</button><div class="jn-ok">✅</div><h3>أنت مسجّل مسبقاً</h3><p>حسابك المجاني مفعّل في الموقع والمنصة.</p>
        <a class="jn-btn" href="platform/" target="_blank" rel="noopener">🚀 افتح المنصة ↗</a></div>`;
      document.body.appendChild(ov); return;
    }
    ov.innerHTML = `<div class="jn-box"><button class="jn-x">✕</button><img src="assets/logo.png" alt="ABU AYOUB FX">
      <h3>${login ? 'تسجيل الدخول · Log in' : 'انضم إلى ABU AYOUB FX مجاناً'}</h3><p>${login ? 'ادخل بنفس الاسم ومعرّف تيليغرام أو البريد الذي سجّلت به — يفعّل حسابك على هذا الجهاز في الموقع والمنصة' : 'سجّل حسابك الجديد خلال دقيقة — يعمل في الموقع والمنصة معاً · Free account'}</p>
      <ul class="jn-ul" ${login ? 'hidden' : ''}><li>📡 إشارات المدارس و ABS LTF على كل الفريمات — مجاناً 14 يوماً</li><li>📊 قائمة المراقبة والفحص مجاناً 3 أيام</li><li>🎁 تحليل مجاني يصلك على تيليغرام</li><li>💼 تداول تجريبي برصيد افتراضي 10,000$</li></ul>
      <form><input name="n" placeholder="الاسم · Name" autocomplete="name" required>
      <input name="c" placeholder="معرّف تيليغرام @username أو البريد · Telegram or e-mail" dir="ltr" required>
      <div class="jn-err"></div><button class="jn-btn">${login ? '🔑 دخول · Log in' : '🎁 سجّل مجاناً · Sign up free'}</button></form>
      <button type="button" class="jn-btn sec jn-sw">${login ? '🎁 ليس لديك حساب؟ سجّل مجاناً' : '🔑 لديّ حساب — تسجيل الدخول'}</button>
      <div class="jn-risk">⚠️ التداول ينطوي على مخاطر عالية — التحليلات تعليمية وليست توصيات</div></div>`;
    document.body.appendChild(ov);
    const f = ov.querySelector('form'), er = ov.querySelector('.jn-err');
    ov.querySelector('.jn-sw').addEventListener('click', () => { ov.remove(); open(login ? '' : 'login'); });
    f.n.focus();
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const n = f.n.value.trim(), c = f.c.value.trim();
      if (n.length < 2) { er.textContent = '✍️ اكتب اسمك'; return f.n.focus(); }
      if (c.length < 3) { er.textContent = '✍️ اكتب معرّف تيليغرام أو بريدك'; return f.c.focus(); }
      const P = get(); P.reg = { n, c, t: login && P.reg ? P.reg.t : Date.now() }; P.shown = P.shown || 0; P.snooze = P.snooze || 0;
      try { localStorage.setItem(KEY, JSON.stringify(P)); if (/^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(c)) localStorage.setItem('aafx_tg_user', c.replace(/^@/, '')); } catch (x) {}
      const msg = `السلام عليكم، أرغب بالتسجيل المجاني في منصة ABU AYOUB FX\nالاسم: ${n}\nالتواصل: ${c}`;
      done = true; try { await navigator.clipboard.writeText(msg); } catch (x) {}
      ov.querySelector('.jn-box').innerHTML = `<button class="jn-x">✕</button><div class="jn-ok">🎉</div><h3>تم التسجيل بنجاح</h3>
        <p>حسابك المجاني مفعّل الآن في الموقع والمنصة.<br>نسخنا رسالة التسجيل — أرسلها للإدارة على تيليغرام لتصلك العروض والتحديثات.</p>
        <a class="jn-btn" href="${DM}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">📨 أرسل رسالة التسجيل للإدارة ↗</a>
        <a class="jn-btn sec" href="platform/" target="_blank" rel="noopener">🚀 افتح المنصة ↗</a>
        <button class="jn-btn sec jn-stay">↩ أكمل التصفّح هنا</button>`;
      ov.querySelector('.jn-stay').addEventListener('click', () => location.reload());
    });
  }
  /* 👤 أزرار التسجيل / الدخول في الشريط العلوي لكل الصفحات */
  function navBtns() {
    const box = document.querySelector('.nav-ctas'); if (!box || box.querySelector('.jn-nav')) return;
    const w = document.createElement('span'); w.className = 'jn-nav';
    const R = get().reg;
    w.innerHTML = R ? `<a class="nav-cta jn-user" href="#" data-jn="me" title="${String(R.c).replace(/[<>&"]/g, '')}">👤 ${String(R.n).replace(/[<>&"]/g, '').slice(0, 14)}</a>`
      : `<a class="nav-cta jn-in" href="#" data-jn="login">🔑 دخول<span class="en"> · Log in</span></a><a class="nav-cta jn-up" href="#" data-jn="up">🎁 سجّل مجاناً<span class="en"> · Sign up</span></a>`;
    box.appendChild(w);
    w.addEventListener('click', e => { const a = e.target.closest('[data-jn]'); if (!a) return; e.preventDefault(); open(a.dataset.jn === 'login' ? 'login' : ''); });
    const st = document.createElement('style'); st.textContent = `.jn-nav{display:flex;gap:8px}.nav-cta.jn-in{background:transparent;color:#f4dc96;border:1px solid rgba(220,185,97,.6)}.nav-cta.jn-up{background:linear-gradient(135deg,#46e0a8,#1f9d70);color:#06140e}.nav-cta.jn-user{background:rgba(70,224,168,.12);color:#46e0a8;border:1px solid rgba(70,224,168,.5)}@media(max-width:900px){.jn-nav .nav-cta.jn-in{display:none}}`;
    document.head.appendChild(st);
  }
  /* 🏠 بطاقة الانضمام في الرئيسية: للمسجّل تُظهر اسمه بدل زر التسجيل */
  function heroCard() {
    const R = get().reg, c = document.querySelector('.join-card'); if (!c || !R) return;
    const b = c.querySelector('.jc-btn'), l = c.querySelector('.jc-login'), n = String(R.n).replace(/[<>&"]/g, '');
    if (b) b.outerHTML = `<div class="jc-me">👤 أهلاً <b>${n}</b> — حسابك المجاني مفعّل ✅</div><a class="button primary jc-btn" href="platform/" target="_blank" rel="noopener">🚀 افتح المنصة · Open platform ↗</a>`;
    if (l) l.outerHTML = `<a class="jc-login" href="trades.html">📈 شاهد الإشارات والصفقات الجارية ↗</a>`;
    const st = document.createElement('style'); st.textContent = `.jc-me{text-align:center;background:rgba(70,224,168,.1);border:1px solid rgba(70,224,168,.45);color:#e9fff6;border-radius:12px;padding:10px;margin:8px 0 10px;font-size:14.5px}.jc-me b{color:#46e0a8}`;
    document.head.appendChild(st);
  }
  /* 👑 v1.2 مالك الموقع: مفتاح المالك (aafx_lic · p=o) موقّع بمفتاح المالك العام */
  const OWNER_PUB = {"kty":"EC","crv":"P-256","x":"NSfJcP49KFFsk0bPuLoeYTxJU9asfVqKLaTdaFDwvtU","y":"XUFrtqolhZdkjyOzn8GRi0Z4arqYKcq7FsGg0_m_SxA","ext":true,"key_ops":["verify"]};
  async function ownerCheck() {
    try { let key = localStorage.getItem('aafx_lic'); if (!key) return false; try { key = JSON.parse(key); } catch (e) {}
      const [p, sg] = String(key).trim().split('.'); if (!p || !sg) return false;
      const d = x => Uint8Array.from(atob(x.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((x.length + 3) % 4)), c => c.charCodeAt(0));
      const k = await crypto.subtle.importKey('jwk', OWNER_PUB, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, d(sg), new TextEncoder().encode(p))) return false;
      return JSON.parse(new TextDecoder().decode(d(p))).p === 'o'; } catch (e) { return false; }
  }
  async function ownerUi() {
    if (!await ownerCheck()) return;
    const R = get().reg, nm = R ? String(R.n).replace(/[<>&"]/g, '').slice(0, 20) : '', lbl = '👑 مالك الموقع' + (nm ? ' · ' + nm : '');
    const st = document.createElement('style'); st.textContent = `.nav-cta.jn-owner{background:linear-gradient(135deg,#f4dc96,#dcb961 60%,#8c722e);color:#120e05;border:0;font-weight:800}.jc-owner{text-align:center;background:linear-gradient(135deg,#2a2210,#120e05);border:1px solid #dcb961;color:#f4dc96;border-radius:12px;padding:10px;margin:8px 0 10px;font-size:15px;font-weight:700}`;
    document.head.appendChild(st);
    const u = document.querySelector('.jn-nav'); if (u) u.innerHTML = `<a class="nav-cta jn-owner" href="platform/" target="_blank" rel="noopener" title="Site owner">${lbl}</a>`;
    document.querySelectorAll('.jc-me').forEach(e => { e.className = 'jc-owner'; e.innerHTML = lbl; });
    document.querySelectorAll('a[data-jnd]').forEach(a => { a.innerHTML = lbl; });
    window.AAFX_OWNER = true;
  }
  const boot = () => { navBtns(); heroCard(); nameUi(); ownerUi(); setTimeout(ownerUi, 3600); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.AAFXJoin = { open, isReg };
  document.addEventListener('click', e => {
    const l = e.target.closest('[data-jnlogin]'); if (l) { e.preventDefault(); open(isReg() ? '' : 'login'); return; }
    const a = e.target.closest('a[href*="?join=1"]'); if (!a) return;
    e.preventDefault(); open();
  }, true);
  /* 👤 اسم المستخدم المسجّل بدل «سجّل مجاناً» في أزرار الصفحة */
  function nameUi() {
    const R = get().reg; if (!R) return; const nm = String(R.n).replace(/[<>&"]/g, '').slice(0, 20);
    document.querySelectorAll('a[href*="?join=1"]:not([data-jnd])').forEach(a => { a.dataset.jnd = 1; a.innerHTML = `👤 أهلاً ${nm} — حسابك مفعّل ✅`; });
    document.querySelectorAll('[data-jnlogin]').forEach(a => { a.innerHTML = '🚀 افتح المنصة ↗'; a.removeAttribute('data-jnlogin'); a.href = 'platform/'; a.target = '_blank'; a.rel = 'noopener'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', nameUi); else nameUi();
  setTimeout(nameUi, 3500);
})();
