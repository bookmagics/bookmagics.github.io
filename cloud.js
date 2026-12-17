/* Kitob Sehri — results sent to Supabase; a private Admin page (#admin) that only the owner can open.
   The publishable key is meant for browsers: the database only lets visitors ADD results;
   reading and deleting are allowed only for the owner's account. */
const SB_URL = 'https://vfzahgdymupulhqrrdbd.supabase.co';
const SB_KEY = 'sb_publishable_j95vxUyx4Rdb3Mfu8belng_vyIH9Kw5';

const visitorId = () => {
  let v = '';
  try { v = localStorage.getItem('ks_vid') || ''; if (!v) { v = Math.random().toString(36).slice(2, 10) + Date.now().toString(36); localStorage.setItem('ks_vid', v); } } catch (e) {}
  return v;
};

/* fire-and-forget: never blocks or breaks the quiz */
function sendResult(r) {
  try {
    const body = {
      visitor: visitorId().slice(0, 40), name: (r.name || '').slice(0, 60) || null,
      book: String(r.title || '').slice(0, 200) || '—', author: (r.author || '').slice(0, 120) || null,
      level: ['oson', 'orta', 'qiyin'].includes(r.level) ? r.level : null,
      correct: Math.max(0, Math.min(100, r.right | 0)), total: Math.max(1, Math.min(100, r.total | 0)),
      score: Math.max(0, Math.min(1000, r.score | 0)), seconds: Math.max(0, Math.min(36000, r.seconds | 0)),
    };
    fetch(`${SB_URL}/rest/v1/results`, { method: 'POST', keepalive: true,
      headers: { apikey: SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) }).catch(() => {});
  } catch (e) {}
}

/* ---------- admin ---------- */
const adminTok = {
  get() { try { const t = JSON.parse(sessionStorage.getItem('ks_admin') || 'null'); return t && t.exp > Date.now() ? t : null; } catch (e) { return null; } },
  set(t) { try { sessionStorage.setItem('ks_admin', JSON.stringify(t)); } catch (e) {} },
  del() { try { sessionStorage.removeItem('ks_admin'); } catch (e) {} },
};
async function adminLogin(email, password) {
  const r = await fetch(`${SB_URL}/auth/v1/token?grant_type=password`, { method: 'POST',
    headers: { apikey: SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error('LOGIN');
  adminTok.set({ token: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 - 60000 });
}
async function adminFetch(path, opt = {}) {
  const t = adminTok.get(); if (!t) throw new Error('AUTH');
  const r = await fetch(`${SB_URL}/rest/v1/${path}`, { ...opt, headers: { apikey: SB_KEY, Authorization: 'Bearer ' + t.token, ...(opt.headers || {}) } });
  if (r.status === 401) { adminTok.del(); throw new Error('AUTH'); }
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.status === 204 ? null : r.json();
}

let ADMIN_ROWS = [];
const fmtDate = s => { const d = new Date(s); const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };
const fmtSec = s => s ? (s >= 60 ? `${Math.floor(s / 60)} daq ${s % 60} s` : `${s} s`) : '—';

function admin() {
  setTab('settings');
  if (!adminTok.get()) return adminLoginScreen();
  render(`<div class="top"><h1 class="title">Admin</h1><div style="display:flex;gap:8px"><button class="btn ghost" id="admRef" style="height:38px;padding:0 14px" onclick="adminRefresh()">↻ YANGILASH</button><button class="btn ghost" style="height:38px;padding:0 14px" onclick="adminTok.del();admin()">CHIQISH</button></div></div>
    <div id="adm" class="center" style="color:var(--muted)">Yuklanmoqda…</div>`);
  adminLoad();
}
function adminLoginScreen(err) {
  render(`<h1 class="title">Admin</h1>
    <form class="parch" id="admForm" style="display:flex;flex-direction:column;gap:10px">${corners}
      <div class="ribbon">FAQAT SAYT EGASI</div>
      <input class="field" name="email" type="email" autocomplete="username" placeholder="Email" style="letter-spacing:0" required>
      <input class="field" name="password" type="password" autocomplete="current-password" placeholder="Parol" style="letter-spacing:0" required>
      ${err ? `<div style="color:#8e2a22;font-size:14px">${esc(err)}</div>` : ''}
      <button class="btn wide">KIRISH</button>
    </form>`);
  document.getElementById('admForm').onsubmit = async e => {
    e.preventDefault(); const f = e.target; f.querySelector('button').disabled = true;
    try { await adminLogin(f.email.value.trim(), f.password.value); admin(); }
    catch (x) { adminLoginScreen('Email yoki parol noto‘g‘ri'); }
  };
}
async function adminLoad() {
  try { ADMIN_ROWS = await adminFetch('results?select=*&order=created_at.desc&limit=5000'); }
  catch (e) { if (e.message === 'AUTH') return adminLoginScreen('Sessiya tugadi, qayta kiring'); document.getElementById('adm').textContent = 'Xato: ' + e.message; return; }
  adminDraw(document.getElementById('admQ')?.value || '');
}
function adminDraw(q) {
  const el = document.getElementById('adm'); if (!el) return;
  const all = ADMIN_ROWS, now = new Date(), today = now.toDateString();
  const people = new Set(all.map(r => r.visitor || r.name)).size;
  const todayN = all.filter(r => new Date(r.created_at).toDateString() === today).length;
  const pct = all.length ? Math.round(100 * all.reduce((s, r) => s + (r.correct || 0) / (r.total || 1), 0) / all.length) : 0;
  const books = {}; all.forEach(r => { books[r.book] = (books[r.book] || 0) + 1; });
  const top = Object.entries(books).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const ql = q.toLowerCase();
  const rows = q ? all.filter(r => `${r.name} ${r.book} ${r.author}`.toLowerCase().includes(ql)) : all;
  el.className = ''; el.style.color = '';
  el.innerHTML = `
    <div class="adm-stats">
      <div><b>${all.length}</b><small>jami test</small></div><div><b>${people}</b><small>odam</small></div>
      <div><b>${todayN}</b><small>bugun</small></div><div><b>${pct}%</b><small>o‘rtacha</small></div>
    </div>
    ${top.length ? `<div class="label" style="margin-top:14px">ENG KO‘P TANLANGAN KITOBLAR</div>
      <div class="adm-top">${top.map(([b, n]) => `<div><span>${esc(b)}</span><b>${n}</b></div>`).join('')}</div>` : ''}
    <div class="label" style="margin-top:14px">NATIJALAR</div>
    <input class="field" id="admQ" placeholder="Ism yoki kitob bo‘yicha qidirish" value="${esc(q)}" style="letter-spacing:0;width:100%;margin-bottom:10px">
    <div class="adm-list">${rows.length ? rows.slice(0, 500).map(r => `
      <div class="adm-row">
        <div class="adm-main"><b>${esc(r.name || 'Ismsiz')}</b> · <i>«${esc(r.book)}»</i>${r.author ? ` <small>${esc(r.author)}</small>` : ''}</div>
        <div class="adm-sub">${fmtDate(r.created_at)} · ${LEVELS[r.level] || '—'} · <b>${r.correct}/${r.total}</b> to‘g‘ri · ${r.score} ball · ${fmtSec(r.seconds)}</div>
        <button class="adm-del" title="O‘chirish" onclick="adminDel(${r.id})">×</button>
      </div>`).join('') : '<div style="color:var(--muted);font-style:italic">Hozircha natija yo‘q</div>'}</div>`;
  const inp = document.getElementById('admQ');
  inp.oninput = () => { const v = inp.value, pos = inp.selectionStart; adminDraw(v); const n = document.getElementById('admQ'); n.focus(); n.setSelectionRange(pos, pos); };
}
async function adminRefresh() {
  const b = document.getElementById('admRef'); if (!b || b.disabled) return;
  b.disabled = true; b.textContent = '↻ …'; const n = ADMIN_ROWS.length;
  await adminLoad();
  const nb = document.getElementById('admRef'); if (nb) { nb.disabled = false; nb.textContent = '↻ YANGILASH'; }
  if (document.getElementById('adm')) toast(ADMIN_ROWS.length > n ? `${ADMIN_ROWS.length - n} ta yangi natija` : 'Yangilandi');
}
async function adminDel(id) {
  if (!confirm('Bu natijani o‘chirasizmi? Qaytarib bo‘lmaydi.')) return;
  try { await adminFetch(`results?id=eq.${id}`, { method: 'DELETE' }); ADMIN_ROWS = ADMIN_ROWS.filter(r => r.id !== id);
    adminDraw(document.getElementById('admQ')?.value || ''); toast('O‘chirildi'); }
  catch (e) { toast('O‘chmadi: ' + e.message); }
}
