/**
 * ABU AYOUB FX · Platform ⇄ MT5 bridge relay (Google Apps Script)
 * Version: v1.0.0  (2026-12-12)
 *
 * The web platform (GitHub Pages) and the MT5 EA cannot talk to each other directly.
 * This small web app sits between them:
 *   EA  --push(state)-->  relay  <--state--  platform
 *   EA  <--orders-------  relay  <--order--  platform
 *
 * Setup (once):
 *   1) script.google.com → New project → paste this file → Save.
 *   2) Deploy → New deployment → type "Web app" → Execute as: Me · Who has access: Anyone → Deploy → copy the /exec URL.
 *   3) Open  <exec URL>?setup=YOUR_SECRET_KEY  once in the browser (sets the shared key).
 *   4) Put the same URL + key in the EA inputs and in the platform (Settings → MT5 bridge).
 */
const P = PropertiesService.getScriptProperties();
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function doGet(e) { return handle(e.parameter || {}); }
function doPost(e) {
  let b = {};
  try { b = JSON.parse(e.postData.contents); } catch (x) {}
  return handle(Object.assign({}, e.parameter || {}, b));
}

function handle(r) {
  const key = P.getProperty('KEY');
  if (!key) {
    if (r.setup && String(r.setup).length >= 8) { P.setProperty('KEY', String(r.setup)); return out({ ok: 1, msg: 'key set · تم حفظ المفتاح' }); }
    return out({ ok: 0, err: 'no key yet: open ?setup=YOUR_KEY (8+ chars)' });
  }
  if (r.setup) return out({ ok: 0, err: 'key already set' });
  if (String(r.key || '') !== key) return out({ ok: 0, err: 'bad key' });
  const C = CacheService.getScriptCache();
  const lock = LockService.getScriptLock();
  const acct = String(r.acct || 'P1').slice(0, 20);           // portfolio label (P1, P2, Demo …) — never the account number
  switch (r.act) {
    case 'push': {                                              // from the EA: account state, positions, quotes, results
      const st = r.state || {};
      st.t = Date.now(); st.acct = acct;
      C.put('state_' + acct, JSON.stringify(st), 600);
      const list = JSON.parse(C.get('accts') || '[]'); if (list.indexOf(acct) < 0) { list.push(acct); C.put('accts', JSON.stringify(list), 21600); }
      if (r.results && r.results.length) {
        const R = JSON.parse(C.get('res_' + acct) || '[]').concat(r.results).slice(-40);
        C.put('res_' + acct, JSON.stringify(R), 3600);
      }
      lock.waitLock(5000);
      const q = JSON.parse(P.getProperty('Q_' + acct) || '[]');
      P.setProperty('Q_' + acct, '[]');
      lock.releaseLock();
      const fresh = q.filter(o => Date.now() - o.t < 60000);   // orders older than 60 s are dropped, never executed late
      return out({ ok: 1, orders: fresh });
    }
    case 'state': {                                             // from the platform
      const accts = JSON.parse(C.get('accts') || '[]');
      return out({ ok: 1, accts, state: JSON.parse(C.get('state_' + acct) || 'null'), results: JSON.parse(C.get('res_' + acct) || '[]'), now: Date.now() });
    }
    case 'order': {                                             // from the platform: open / close / closeall / modify
      const o = Object.assign({}, r.order || {});
      o.id = o.id || Utilities.getUuid(); o.t = Date.now();
      lock.waitLock(5000);
      const Q = JSON.parse(P.getProperty('Q_' + acct) || '[]'); Q.push(o);
      P.setProperty('Q_' + acct, JSON.stringify(Q.slice(-20)));
      lock.releaseLock();
      return out({ ok: 1, id: o.id });
    }
  }
  return out({ ok: 0, err: 'unknown act' });
}
