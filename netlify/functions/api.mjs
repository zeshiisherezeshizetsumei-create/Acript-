// ACRIPTS v3 untuk Netlify. DIBUAT OTOMATIS dari server2.src.js, jangan edit manual.
import crypto from 'node:crypto';
import { getStore } from '@netlify/blobs';
const ownerSalt = crypto.randomBytes(16);
const ownerDigest = value => crypto.scryptSync(value, ownerSalt, 32);
const ownerCredentials = [process.env.ACRIPTS_OWNER_EMAIL?.trim().toLowerCase(), process.env.ACRIPTS_OWNER_PASSWORD, process.env.ACRIPTS_OWNER_PIN?.trim()];
const ownerDigests = ownerCredentials.every(Boolean) ? ownerCredentials.map(ownerDigest) : null;
const store = getStore({ name: 'acripts', consistency: 'strong' });
const fstore = getStore({ name: 'acripts-files', consistency: 'strong' });
const MAXUP = 4194304, MAXAV = 4194304;
/* ---------- 59 pengaturan UI yang bisa diubah owner ---------- */
const G = (group, rows) => rows.map(r => Object.assign({ group, key: r[0], label: r[1], type: r[2], def: r[3] }, r[4] || {}));
const SCHEMA = [].concat(
  G('Warna', [
    ['accent', 'Warna utama', 'color', '#ff7a3d'], ['accent2', 'Warna kedua', 'color', '#4da3ff'],
    ['bg', 'Latar', 'color', '#141518'], ['bg2', 'Latar kedua', 'color', '#1b1c20'],
    ['panel', 'Panel', 'color', '#1b1c20'], ['text', 'Teks', 'color', '#e6e7ea'],
    ['muted', 'Teks redup', 'color', '#8b8e97'], ['good', 'Warna sukses', 'color', '#3ba55d'],
    ['danger', 'Warna bahaya', 'color', '#ed4245'], ['border', 'Garis', 'color', '#2b2d33']]),
  G('Huruf', [
    ['fontBody', 'Font isi', 'select', 'Inter', { options: ['DM Sans', 'Inter', 'Outfit', 'Sora', 'JetBrains Mono'] }],
    ['fontHead', 'Font judul', 'select', 'Inter', { options: ['Inter', 'Syne', 'Unbounded', 'Space Grotesk', 'Outfit', 'Sora'] }],
    ['fontSize', 'Ukuran huruf', 'range', 14, { min: 13, max: 19, step: 1 }],
    ['headWeight', 'Tebal judul', 'range', 600, { min: 500, max: 800, step: 100 }],
    ['letterSpacing', 'Jarak huruf', 'range', 0, { min: -1, max: 4, step: 0.1 }],
    ['lineHeight', 'Tinggi baris', 'range', 1.45, { min: 1.2, max: 2, step: 0.05 }]]),
  G('Bentuk', [
    ['radius', 'Lengkung sudut', 'range', 8, { min: 0, max: 28, step: 1 }],
    ['borderWidth', 'Tebal garis', 'range', 1, { min: 0, max: 3, step: 1 }],
    ['shadow', 'Bayangan', 'range', 20, { min: 0, max: 100, step: 1 }],
    ['blur', 'Blur kaca', 'range', 0, { min: 0, max: 32, step: 1 }],
    ['density', 'Jarak antar elemen', 'range', 10, { min: 6, max: 22, step: 1 }],
    ['maxWidth', 'Lebar maksimal', 'range', 1500, { min: 760, max: 1500, step: 10 }],
    ['avatarShape', 'Bentuk avatar', 'select', 'circle', { options: ['circle', 'squircle', 'square'] }],
    ['bubbleStyle', 'Gaya pesan', 'select', 'flat', { options: ['flat', 'glass', 'solid', 'outline'] }]]),
  G('Efek', [
    ['neon', 'Kekuatan neon', 'range', 15, { min: 0, max: 100, step: 1 }],
    ['particles', 'Partikel latar', 'toggle', false],
    ['particleCount', 'Jumlah partikel', 'range', 60, { min: 10, max: 160, step: 5 }],
    ['particleSpeed', 'Kecepatan partikel', 'range', 0.6, { min: 0.1, max: 3, step: 0.1 }],
    ['grain', 'Grain film', 'range', 0, { min: 0, max: 40, step: 1 }],
    ['scanlines', 'Garis scan', 'toggle', false],
    ['letterbox', 'Bar sinema', 'toggle', false],
    ['tilt3d', 'Efek miring 3D', 'toggle', false],
    ['tiltStrength', 'Kekuatan 3D', 'range', 6, { min: 1, max: 20, step: 1 }],
    ['aurora', 'Cahaya aurora', 'toggle', false],
    ['cursorGlow', 'Cahaya kursor', 'toggle', false],
    ['msgAnim', 'Animasi pesan', 'select', 'none', { options: ['none', 'slide', 'pop', 'flip'] }],
    ['introFilm', 'Intro film', 'toggle', false]]),
  G('Suara', [
    ['sound', 'Suara aktif', 'toggle', true],
    ['volume', 'Volume', 'range', 30, { min: 0, max: 100, step: 1 }],
    ['soundTheme', 'Tema suara', 'select', 'soft', { options: ['soft', 'arcade', 'chime'] }],
    ['keyClick', 'Suara ketik', 'toggle', false]]),
  G('Brand', [
    ['siteName', 'Nama web', 'text', 'ACRIPTS', { maxLen: 24 }],
    ['tagline', 'Tagline', 'text', 'Tempat script, mod, dan obrolan.', { maxLen: 80 }],
    ['logoText', 'Huruf logo', 'text', 'A', { maxLen: 2 }],
    ['welcome', 'Pesan sambutan', 'text', 'Mulai obrolan pertama.', { maxLen: 120 }],
    ['footer', 'Teks bawah', 'text', '', { maxLen: 80 }],
    ['ownerName', 'Nama owner', 'text', 'OWNER', { maxLen: 20 }]]),
  G('Aturan', [
    ['registrationOpen', 'Pendaftaran dibuka', 'toggle', true],
    ['inviteRequired', 'Wajib kode undangan', 'toggle', false],
    ['inviteCode', 'Kode undangan', 'text', '', { maxLen: 24 }],
    ['readOnly', 'Chat hanya baca', 'toggle', false],
    ['slowMode', 'Slow mode (detik)', 'range', 2, { min: 0, max: 60, step: 1 }],
    ['maxLen', 'Panjang pesan maksimal', 'range', 500, { min: 50, max: 2000, step: 10 }],
    ['filterWords', 'Kata disensor (pisah koma)', 'text', '', { maxLen: 400 }],
    ['showTime', 'Tampilkan jam', 'toggle', true],
    ['showFollowers', 'Tampilkan followers', 'toggle', true],
    ['showOnline', 'Tampilkan jumlah online', 'toggle', true]]),
  G('Tampilan', [
    ['showTicker', 'Teks berjalan pengumuman', 'toggle', true],
    ['compact', 'Mode ringkas', 'toggle', false]])
);
const SK = {}; SCHEMA.forEach(s => SK[s.key] = s);
function coerce(s, v) {
  if (s.type === 'toggle') return !!v;
  if (s.type === 'range') { v = +v; return isNaN(v) ? s.def : Math.min(s.max, Math.max(s.min, v)); }
  if (s.type === 'color') return /^#[0-9a-f]{6}$/i.test(v) ? v : s.def;
  if (s.type === 'select') return s.options.indexOf(v) >= 0 ? v : s.def;
  return String(v == null ? '' : v).slice(0, s.maxLen || 200);
}


/* ---------- penyimpanan + event (pengganti SSE) ---------- */
let db = null, EV = { seq: 0, events: [] }, dirty = false, evDirty = false, PUT = [], DEL = [];
function now() { return Date.now(); }
function rid() { return crypto.randomBytes(6).toString('hex'); }
function blank() { return { settings: {}, users: {}, messages: [], sessions: {}, announce: null, files: {} }; }
async function loadAll() {
  const rawDb = await store.get('db', { type: 'json' });
  EV = (await store.get('ev', { type: 'json' })) || { seq: 0, events: [] };
  if (!rawDb && EV.seq > 0) throw new Error('db tidak terbaca (dilindungi agar tidak terhapus)');
  db = rawDb || blank(); PUT = []; DEL = [];
  dirty = false; evDirty = false;
  if (!db.files) db.files = {};
  SCHEMA.forEach(s => { if (!(s.key in db.settings)) db.settings[s.key] = s.def; });
  if (!db.users.owner) { db.users.owner = { id: 'owner', username: 'owner', name: db.settings.ownerName, bio: 'Pemilik ACRIPTS.', avatar: '', verified: true, role: 'owner', followers: [], following: [], fOverride: null, banned: false, created: now() }; dirty = true; }
  const t = now(); Object.keys(db.sessions).forEach(k => { if (db.sessions[k].exp < t) { delete db.sessions[k]; dirty = true; } });
  fails = db.fails || (db.fails = {}); lastMsg = db.last || (db.last = {});
}
function save() { dirty = true; }
async function flushAll() {
  for (const p of PUT) await fstore.set(p[0], p[1]);
  if (dirty || PUT.length || DEL.length) await store.setJSON('db', db);
  if (evDirty) { await store.setJSON('ev', EV); await store.setJSON('seq', EV.seq); }
  for (const id of DEL) { try { await fstore.delete(id); } catch (e) { } }
  PUT = []; DEL = [];
}
function emit(ev, data, to) { EV.seq++; EV.events.push({ seq: EV.seq, ev, data, to: to || null }); if (EV.events.length > 250) EV.events.splice(0, EV.events.length - 250); evDirty = true; }
const broadcast = (ev, d) => emit(ev, d);
const broadcastStaff = (ev, d) => emit(ev, d, '__staff');
const sendTo = (uid, ev, d) => emit(ev, d, uid);
let PRES = {};
function online() { const t = now(), ids = []; let total = 0; Object.keys(PRES).forEach(k => { const p = PRES[k]; if (t - p.t < 30000) { total++; if (p.uid && ids.indexOf(p.uid) < 0) ids.push(p.uid); } }); return { users: ids.length, total, ids }; }
const pushOnline = () => {};
let chain = Promise.resolve();
const lock = fn => { const r = chain.then(fn, fn); chain = r.catch(() => { }); return r; };
const jres = (code, obj) => new Response(JSON.stringify(obj), { status: code, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const isStaff = u => !!u && (u.id === 'owner' || (u.role === 'admin' && !!u.adminOk));
function isBanned(u) { if (!u.banned) return false; if (u.banUntil && u.banUntil < now()) { u.banned = false; u.banUntil = 0; save(); return false; } return true; }
function isMuted(u) { if (!u.muteUntil) return false; if (u.muteUntil > 0 && u.muteUntil < now()) { u.muteUntil = 0; save(); return false; } return true; }
const fCount = u => u.fOverride != null ? u.fOverride : u.followers.length;
const pub = u => ({
  id: u.id, username: u.username, name: u.id === 'owner' ? (db.settings.ownerName || u.name) : u.name, bio: u.bio, avatar: u.avatar,
  adminOk: !!u.adminOk, adminReq: !!u.adminReq, avatarVideo: u.avatarVideo || '', avatarCrop: u.avatarCrop || null,
  verified: !!u.verified, role: u.role || 'user', banned: isBanned(u), muted: isMuted(u), mutedUntil: u.muteUntil || 0, banUntil: u.banUntil || 0,
  followers: fCount(u), following: u.following.length, created: u.created
});
const mine = u => Object.assign(pub(u), { followingIds: u.following.slice(), followerIds: u.followers.slice() });

/* ---------- util ---------- */
function json(res, code, obj) { res.out = [code, obj]; }
const sha = t => crypto.createHash('sha256').update(t).digest('hex');
function newSession(uid, hours) { const t = crypto.randomBytes(24).toString('hex'); db.sessions[sha(t)] = { uid, exp: now() + hours * 3600e3 }; save(); return t; }
function auth(req, q) {
  const h = req.headers.authorization || ''; const t = h.startsWith('Bearer ') ? h.slice(7) : (q.get('token') || '');
  if (!t) return null; const s = db.sessions[sha(t)]; if (!s || s.exp < now()) return null;
  const u = db.users[s.uid]; if (!u) return null; return { user: u, owner: u.id === 'owner', staff: isStaff(u), token: t };
}
function hashPw(pw, salt) { return crypto.scryptSync(pw, salt, 32).toString('hex'); }
function clientIp(req) { return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || '?'; }
let fails = {};
function censor(text) {
  const w = String(db.settings.filterWords || '').split(',').map(x => x.trim()).filter(Boolean);
  w.forEach(x => { text = text.replace(new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => '*'.repeat(m.length)); });
  return text;
}
const hasBad = t => censor(t) !== t;
const RESERVED = ['owner', 'admin', 'acripts', 'system', 'root', 'mod'];
let lastMsg = {};
const CHANNELS = [
  { id: 'update', sec: 'owner', post: 'owner' }, { id: 'modscript', sec: 'owner', post: 'owner' },
  { id: 'bans', sec: 'owner', post: 'owner', read: 'staff' }, { id: 'congrats', sec: 'owner', post: 'owner' },
  { id: 'sponsor', sec: 'owner', post: 'owner' }, { id: 'chat', sec: 'comm', post: 'user' },
  { id: 'share', sec: 'comm', post: 'user' }, { id: 'kkps', sec: 'comm', post: 'user' }];
const CHM = {}; CHANNELS.forEach(c => CHM[c.id] = c);
const chOf = c => { c = String(c || '').toLowerCase(); return CHM[c] ? c : 'chat'; };
const canRead = (ch, u) => { const c = CHM[ch]; return !!c && (c.read === 'staff' ? isStaff(u) : true); };
function postErr(u, ch) {
  const c = CHM[chOf(ch)];
  if (c.post === 'owner' && u.id !== 'owner') return 'Channel ini hanya untuk owner.';
  if (db.settings.readOnly && u.id !== 'owner') return 'Chat sedang dikunci.';
  if (isMuted(u)) return 'Kamu sedang di-mute.';
  return null;
}
function dropFile(m) { if (m && m.file && db.files[m.file.id]) { DEL.push(m.file.id); delete db.files[m.file.id]; } }
function sysLog(k, d) { return addMessage(Object.assign({ uid: 'owner', ch: 'bans', type: 'sys', text: k + ' @' + (d.u || '') }, { sys: Object.assign({ k }, d) })); }
function cong(k, u) { return addMessage({ uid: 'owner', ch: 'congrats', type: 'sys', text: k + ' @' + u.username, sys: { k, u: u.username, n: u.name } }); }
function check1k(u) { if (!u.cong1k && fCount(u) >= 1000) { u.cong1k = true; save(); cong('1k', u); } }
const fmtDur = m => m <= 0 ? 'permanen' : m < 60 ? m + ' menit' : m < 1440 ? Math.round(m / 60) + ' jam' : Math.round(m / 1440) + ' hari';
function addMessage(m) {
  m.ch = chOf(m.ch); m.id = rid(); m.ts = now(); m.pinned = false; db.messages.push(m);
  if (db.messages.length > 3000) db.messages.splice(0, db.messages.length - 3000).forEach(dropFile);
  save(); (CHM[m.ch].read === 'staff' ? broadcastStaff : broadcast)('msg', m); return m;
}
function findUser(ref) {
  ref = String(ref || '').replace(/^@/, '').toLowerCase();
  return Object.values(db.users).find(u => u.username === ref || u.id === ref);
}
function drop(uid, why) {
  Object.keys(db.sessions).forEach(k => { if (db.sessions[k].uid === uid) delete db.sessions[k]; });
  sendTo(uid, 'kick', { why }); save();
}
function follow(a, b, on) {
  if (a.id === b.id || isBanned(b)) return false;
  const has = b.followers.indexOf(a.id) >= 0;
  if (on && !has) { b.followers.push(a.id); a.following.push(b.id); }
  else if (!on && has) { b.followers = b.followers.filter(x => x !== a.id); a.following = a.following.filter(x => x !== b.id); }
  else return false;
  save(); broadcast('user', pub(a)); broadcast('user', pub(b)); sendTo(a.id, 'me', mine(a)); check1k(b); return true;
}

/* ---------- command ---------- */
function runCmd(u, text, ch) {
  const parts = text.trim().split(/\s+/); const c = parts[0].slice(1).toLowerCase(); const rest = text.trim().slice(parts[0].length).trim();
  const lst = ids => ids.map(i => db.users[i]).filter(Boolean).map(x => '@' + x.username).join(', ') || '-';
  if ((c === 'me' || c === 'dice') && postErr(u, ch)) return { out: postErr(u, ch) };
  switch (c) {
    case 'help': return { out: 'Command: /help /me <aksi> /follow @user /unfollow @user /following /followers /profile @user /bio <teks> /name <nama> /users /time /dice [sisi] /share /clear' };
    case 'me': { if (!rest) return { out: 'Contoh: /me sedang ngopi' }; return { msg: addMessage({ uid: u.id, ch, type: 'me', text: censor(rest.slice(0, db.settings.maxLen)) }) }; }
    case 'follow': case 'unfollow': {
      const t = findUser(parts[1]); if (!t) return { out: 'User tidak ditemukan.' };
      if (t.id === u.id) return { out: 'Tidak bisa ke diri sendiri.' };
      const ok = follow(u, t, c === 'follow'); return { out: ok ? (c === 'follow' ? 'Kamu mengikuti @' : 'Berhenti mengikuti @') + t.username : 'Tidak ada perubahan.' };
    }
    case 'following': return { out: 'Following: ' + lst(u.following) };
    case 'followers': return { out: 'Followers: ' + lst(u.followers) };
    case 'profile': { const t = findUser(parts[1] || u.username); if (!t) return { out: 'User tidak ditemukan.' }; const p = pub(t); return { out: p.name + ' (@' + p.username + ') | ' + p.followers + ' followers | ' + p.following + ' following | ' + (p.bio || 'tanpa bio') }; }
    case 'bio': { if (u.id === 'owner' && false) return {}; u.bio = censor(rest).slice(0, 160); save(); broadcast('user', pub(u)); return { out: 'Bio diperbarui.' }; }
    case 'name': case 'nick': { if (Array.from(rest).length < 2 || Array.from(rest).length > 24) return { out: 'Nama 2-24 huruf.' }; if (hasBad(rest)) return { out: 'Nama tidak diizinkan.' }; if (u.id === 'owner') return { out: 'Nama owner diatur dari panel.' }; u.name = rest; save(); broadcast('user', pub(u)); return { out: 'Nama diganti jadi ' + rest }; }
    case 'users': { const o = online(); return { out: 'Online (' + o.users + '): ' + (o.ids.map(i => db.users[i] && '@' + db.users[i].username).filter(Boolean).join(', ') || '-') }; }
    case 'time': return { out: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }) + ' WIB' };
    case 'dice': { const n = Math.max(2, Math.min(1000, parseInt(parts[1]) || 6)); return { msg: addMessage({ uid: u.id, ch, type: 'me', text: 'melempar dadu d' + n + ' dan dapat ' + (1 + crypto.randomInt(n)) }) }; }
    case 'share': return { out: 'Bagikan tombol Share di pesan atau link web ini.' };
    default: return { out: 'Command tidak dikenal. Ketik /help' };
  }
}

/* ---------- routes ---------- */
const R = {};
const route = (m, p, o, fn, raw) => { R[m + ' ' + p] = { o, fn, raw }; };

route('GET', '/api/state', 0, c => {
  const me = c.a ? c.a.user : null, users = {}; Object.values(db.users).forEach(u => users[u.id] = pub(u));
  const msgs = []; for (let i = db.messages.length - 1; i >= 0 && msgs.length < 400; i--) { const m = db.messages[i]; if (canRead(chOf(m.ch), me)) msgs.push(viewMsg(m, me)); }
  json(c.res, 200, {
    settings: db.settings, schema: SCHEMA, users, messages: msgs.reverse(), announce: db.announce, channels: CHANNELS.filter(h => canRead(h.id, me)),
    online: online(), seq: EV.seq, me: me ? mine(me) : null, owner: !!(c.a && c.a.owner), staff: isStaff(me), now: now()
  });
});
function viewMsg(m, me) {
  if (!m.file || !m.once) return m;
  const f = db.files[m.file.id], o = Object.assign({}, m); let st = 'new';
  if (me && m.uid === me.id) st = f && Object.keys(f.viewed || {}).length ? 'opened' : 'sent';
  else if (!me) st = 'guest'; else if (f && f.viewed && f.viewed[me.id]) st = 'opened';
  if (!f) st = 'gone';
  o.st = st; return o;
}
route('GET', '/api/user', 0, c => {
  const u = findUser(c.q.get('id')); if (!u) return json(c.res, 404, { error: 'Tidak ada' });
  const m = ids => ids.map(i => db.users[i]).filter(Boolean).map(pub);
  json(c.res, 200, { user: pub(u), followers: m(u.followers), following: m(u.following) });
});
route('POST', '/api/register', 0, c => {
  const s = db.settings, b = c.body;
  if (!s.registrationOpen) return json(c.res, 403, { error: 'Pendaftaran ditutup.' });
  if (s.inviteRequired && String(b.invite || '') !== s.inviteCode) return json(c.res, 403, { error: 'Kode undangan salah.' });
  const un = String(b.username || '').toLowerCase().trim(), pw = String(b.password || '');
  if (!/^[a-z0-9_]{3,20}$/.test(un)) return json(c.res, 400, { error: 'Username 3-20 karakter: huruf kecil, angka, _' });
  if (RESERVED.indexOf(un) >= 0 || findUser(un)) return json(c.res, 400, { error: 'Username sudah dipakai.' });
  if (pw.length < 6) return json(c.res, 400, { error: 'Password minimal 6 karakter.' });
  const name = Array.from(String(b.name || un).trim()).slice(0, 24).join('') || un; if (hasBad(name) || hasBad(un)) return json(c.res, 400, { error: 'Nama tidak diizinkan.' });
  const salt = crypto.randomBytes(8).toString('hex');
  const u = { id: rid(), username: un, name, bio: '', avatar: '', verified: false, role: 'user', followers: [], following: [], fOverride: null, banned: false, created: now(), salt, pw: hashPw(pw, salt) };
  db.users[u.id] = u; save(); broadcast('user', pub(u));
  json(c.res, 200, { token: newSession(u.id, 24 * 30), me: mine(u) });
});
route('POST', '/api/login', 0, c => {
  const ip = clientIp(c.req), f = fails[ip] || { n: 0, t: 0 };
  if (f.n >= 8 && now() - f.t < 600e3) return json(c.res, 429, { error: 'Terlalu banyak percobaan. Coba lagi nanti.' });
  const u = findUser(c.body.username);
  if (!u || !u.pw || hashPw(String(c.body.password || ''), u.salt) !== u.pw) { fails[ip] = { n: f.n + 1, t: now() }; return json(c.res, 401, { error: 'Username atau password salah.' }); }
  if (isBanned(u)) return json(c.res, 403, { error: 'Akun dibanned, ' + (u.banUntil ? 'sisa ' + fmtDur(Math.ceil((u.banUntil - now()) / 60000)) : 'permanen') + '.' });
  delete fails[ip]; json(c.res, 200, { token: newSession(u.id, 24 * 30), me: mine(u) });
});
route('POST', '/api/logout', 1, c => { delete db.sessions[sha(c.a.token)]; save(); json(c.res, 200, { ok: 1 }); });

/* login owner: jawaban selalu sama saat gagal, tidak membocorkan field mana yang salah */
route('POST', '/api/owner/login', 0, c => {
  const ip = 'o:' + clientIp(c.req), f = fails[ip] || { n: 0, t: 0 };
  if (f.n >= 5 && now() - f.t < 900e3) return json(c.res, 429, { error: 'Akses ditolak.' });
  const b = c.body;
  const inputs = [String(b.email || '').trim().toLowerCase(), String(b.password || ''), String(b.pin || '').trim()];
  const valid = ownerDigests && inputs.map((value, index) => crypto.timingSafeEqual(ownerDigest(value), ownerDigests[index])).every(Boolean);
  if (!valid) { fails[ip] = { n: f.n + 1, t: now() }; return new Promise(r => setTimeout(() => { json(c.res, 401, { error: 'Akses ditolak.' }); r(); }, 600)); }
  delete fails[ip]; const u = db.users.owner;
  json(c.res, 200, { token: newSession('owner', 12), me: mine(u), owner: true });
});

route('POST', '/api/msg', 1, c => {
  const u = c.a.user, s = db.settings; let t = String(c.body.text || '').trim();
  if (!t) return json(c.res, 400, { error: 'Kosong.' });
  const ch = chOf(c.body.ch);
  if (t[0] === '/') { const r = runCmd(u, t, ch); return json(c.res, 200, { out: r.out || null }); }
  const pe = postErr(u, ch); if (pe) return json(c.res, 403, { error: pe });
  const gap = s.slowMode * 1000, l = lastMsg[u.id] || 0;
  if (!c.a.owner && now() - l < gap) return json(c.res, 429, { error: 'Pelan-pelan, slow mode ' + s.slowMode + ' detik.' });
  lastMsg[u.id] = now();
  const m = { uid: u.id, ch, type: 'msg', text: censor(t.slice(0, s.maxLen)) };
  const rep = db.messages.find(x => x.id === c.body.reply && canRead(chOf(x.ch), u)); if (rep) m.reply = rep.id;
  json(c.res, 200, { msg: addMessage(m) });
});
route('POST', '/api/delmsg', 1, c => {
  const i = db.messages.findIndex(x => x.id === c.body.id); if (i < 0) return json(c.res, 404, { error: 'Tidak ada' });
  if (!c.a.owner && db.messages[i].uid !== c.a.user.id) return json(c.res, 403, { error: 'Bukan pesanmu.' });
  if (db.messages[i].sys && !c.a.owner) return json(c.res, 403, { error: 'Tidak bisa.' });
  const dm = db.messages.splice(i, 1)[0]; dropFile(dm); save(); broadcast('msgdel', { id: c.body.id }); json(c.res, 200, { ok: 1 });
});
route('POST', '/api/follow', 1, c => { const t = db.users[c.body.id]; if (!t) return json(c.res, 404, { error: 'Tidak ada' }); follow(c.a.user, t, !!c.body.on); json(c.res, 200, { me: mine(c.a.user) }); });
route('POST', '/api/profile', 1, c => {
  const u = c.a.user, b = c.body;
  if (b.name != null) { const n = String(b.name).trim(), len = Array.from(n).length; if (len < 2 || len > 24) return json(c.res, 400, { error: 'Nama 2-24 karakter.' }); if (hasBad(n)) return json(c.res, 400, { error: 'Nama tidak diizinkan.' }); if (!c.a.owner) u.name = n; }
  if (b.bio != null) u.bio = censor(String(b.bio)).slice(0, 160);
  if (b.avatar != null) { const a = String(b.avatar); if (a && (!/^data:image\/(jpeg|png|webp);base64,/.test(a) || a.length > 90000)) return json(c.res, 400, { error: 'Gambar tidak valid / terlalu besar.' }); u.avatar = a; if (a) b.avatarVideo = ''; }
  if (b.avatarVideo != null) {
    const id = String(b.avatarVideo);
    if (u.avatarVideo && u.avatarVideo !== id && db.files[u.avatarVideo]) dropFile({ file: { id: u.avatarVideo } });
    if (id) { const f = db.files[id]; if (!f || f.uid !== u.id || f.kind !== 'avatar') return json(c.res, 400, { error: 'Video tidak valid.' }); u.avatarVideo = id; u.avatar = ''; } else u.avatarVideo = '';
  }
  if (b.avatarCrop != null) { const k = b.avatarCrop || {}; u.avatarCrop = { x: Math.max(-1, Math.min(1, +k.x || 0)), y: Math.max(-1, Math.min(1, +k.y || 0)), z: Math.max(1, Math.min(3, +k.z || 1)) }; }
  save(); broadcast('user', pub(u)); json(c.res, 200, { me: mine(u) });
});

/* ---------- moderasi (owner + admin) ---------- */
const mod = (p, fn) => route('POST', '/api/mod/' + p, 3, fn);
function target(c) { const u = db.users[c.body.id]; if (!u || u.id === 'owner' || u.id === c.a.user.id) return null; if (!c.a.owner && u.role === 'admin') return null; return u; }
mod('ban', c => {
  const u = target(c); if (!u) return json(c.res, 400, { error: 'Tidak bisa.' });
  if (c.body.on) {
    const min = Math.max(0, Math.min(525600, Math.floor(+c.body.minutes || 0))), why = censor(String(c.body.reason || '').slice(0, 80));
    u.banned = true; u.banUntil = min ? now() + min * 60000 : 0; save(); broadcast('user', pub(u));
    drop(u.id, 'Kamu dibanned (' + fmtDur(min) + ').'); sysLog('ban', { u: u.username, n: u.name, min, why, by: c.a.user.username });
  } else { u.banned = false; u.banUntil = 0; save(); broadcast('user', pub(u)); sysLog('unban', { u: u.username, n: u.name, by: c.a.user.username }); }
  json(c.res, 200, { ok: 1 });
});
mod('mute', c => {
  const u = target(c); if (!u) return json(c.res, 400, { error: 'Tidak bisa.' });
  if (c.body.on) { const min = Math.max(0, Math.min(525600, Math.floor(+c.body.minutes || 0))); u.muteUntil = min ? now() + min * 60000 : -1; save(); broadcast('user', pub(u)); sysLog('mute', { u: u.username, n: u.name, min, by: c.a.user.username }); }
  else { u.muteUntil = 0; save(); broadcast('user', pub(u)); sysLog('unmute', { u: u.username, n: u.name, by: c.a.user.username }); }
  json(c.res, 200, { ok: 1 });
});
mod('rename', c => {
  const u = target(c), n = String(c.body.name || '').trim(), len = Array.from(n).length;
  if (!u || len < 2 || len > 24) return json(c.res, 400, { error: 'Nama tidak valid.' });
  const old = u.name; u.name = n; save(); broadcast('user', pub(u)); sysLog('rename', { u: u.username, from: old, to: n, by: c.a.user.username }); json(c.res, 200, { ok: 1 });
});
mod('pin', c => { const m = db.messages.find(x => x.id === c.body.id); if (!m || !canRead(chOf(m.ch), c.a.user)) return json(c.res, 404, { error: 'Tidak ada' }); m.pinned = !!c.body.on; save(); (CHM[chOf(m.ch)].read === 'staff' ? broadcastStaff : broadcast)('pin', { id: m.id, pinned: m.pinned }); json(c.res, 200, { ok: 1 }); });

route('POST', '/api/admin-request', 1, c => {
  const u = c.a.user; if (u.role !== 'admin' || u.adminOk) return json(c.res, 400, { error: 'Tidak perlu.' });
  u.adminReq = true; save(); broadcast('user', pub(u)); json(c.res, 200, { ok: 1 });
});

/* ---------- link semua ---------- */
route('GET', '/api/links', 0, c => {
  const me = c.a ? c.a.user : null, out = [], re = /https?:\/\/[^\s<>"']+/gi;
  for (let i = db.messages.length - 1; i >= 0 && out.length < 300; i--) {
    const m = db.messages[i]; if (!m.text || !canRead(chOf(m.ch), me)) continue;
    (m.text.match(re) || []).forEach(x => out.push({ url: x.replace(/[).,;!?]+$/, ''), uid: m.uid, ch: chOf(m.ch), ts: m.ts, mid: m.id }));
  }
  json(c.res, 200, { links: out.slice(0, 300) });
});

/* ---------- upload (foto, video, vn, file, avatar video) ---------- */
function sniff(b) {
  if (b.length < 12) return null;
  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'image/jpeg';
  if (b[0] === 0x89 && b.toString('latin1', 1, 4) === 'PNG') return 'image/png';
  const s4 = b.toString('latin1', 0, 4);
  if (s4 === 'GIF8') return 'image/gif';
  if (s4 === 'RIFF') { const t = b.toString('latin1', 8, 12); return t === 'WEBP' ? 'image/webp' : t === 'WAVE' ? 'audio/wav' : null; }
  if (b.toString('latin1', 4, 8) === 'ftyp') return 'iso';
  if (b[0] === 0x1A && b[1] === 0x45 && b[2] === 0xDF && b[3] === 0xA3) return 'ebml';
  if (s4 === 'OggS') return 'audio/ogg';
  if (b.toString('latin1', 0, 3) === 'ID3' || (b[0] === 0xFF && (b[1] & 0xE0) === 0xE0)) return 'audio/mpeg';
  return null;
}
function mimeFor(kind, sn) {
  if (kind === 'image') return /^image\//.test(sn || '') ? sn : null;
  const v = kind === 'video' || kind === 'avatar';
  if (v) return sn === 'iso' ? 'video/mp4' : sn === 'ebml' ? 'video/webm' : null;
  if (kind === 'audio') return sn === 'iso' ? 'audio/mp4' : sn === 'ebml' ? 'audio/webm' : /^audio\//.test(sn || '') ? sn : null;
  return null;
}
const lastUp = {};
route('POST', '/api/upload', 1, c => {
  const u = c.a.user, H = c.req.headers, buf = c.raw;
  const kind = String(H['x-kind'] || 'file'); if (['image', 'video', 'audio', 'file', 'avatar'].indexOf(kind) < 0) return json(c.res, 400, { error: 'Jenis tidak valid.' });
  const ch = chOf(H['x-ch']); let name = 'file', text = '';
  try { name = decodeURIComponent(String(H['x-name'] || 'file')); text = decodeURIComponent(String(H['x-text'] || '')); } catch (e) { }
  name = name.replace(/[\u0000-\u001f\\/:*?"<>|]/g, '_').slice(0, 80) || 'file';
  if (!buf.length) return json(c.res, 400, { error: 'File kosong.' });
  if (kind !== 'avatar') { const pe = postErr(u, ch); if (pe) return json(c.res, 403, { error: pe }); }
  if (now() - (lastUp[u.id] || 0) < 1500 && !c.a.owner) return json(c.res, 429, { error: 'Pelan-pelan.' });
  lastUp[u.id] = now();
  let total = 0; Object.values(db.files).forEach(f => total += f.size || 0); if (total + buf.length > 1024 * 1048576) return json(c.res, 507, { error: 'Penyimpanan penuh.' });
  let mime = 'application/octet-stream';
  if (kind !== 'file') { mime = mimeFor(kind, sniff(buf)); if (!mime) return json(c.res, 415, { error: kind === 'image' ? 'Foto harus JPEG, PNG, WebP atau GIF.' : 'Format tidak didukung.' }); }
  const once = H['x-once'] === '1' && (kind === 'image' || kind === 'video');
  const id = rid() + rid();
  PUT.push([id, buf]);
  db.files[id] = { id, uid: u.id, name, size: buf.length, mime, kind, ch, once, ts: now(), viewed: {} };
  const file = { id, name, size: buf.length, mime, kind };
  if (kind === 'avatar') { save(); return json(c.res, 200, { file }); }
  const m = addMessage({ uid: u.id, ch, type: 'file', text: censor(text.slice(0, 200)), file, once });
  json(c.res, 200, { msg: m });
}, true);

/* ---------- admin / owner ---------- */
const adm = (p, fn) => route('POST', '/api/admin/' + p, 2, fn);
adm('addmsg', c => { const as = db.users[c.body.as] || db.users.owner; const t = String(c.body.text || '').trim().slice(0, 2000); if (!t) return json(c.res, 400, { error: 'Kosong.' }); const m = addMessage({ uid: as.id, ch: c.body.ch, type: c.body.sys ? 'sys' : 'msg', text: t }); if (c.body.pin) { m.pinned = true; broadcast('pin', { id: m.id, pinned: true }); save(); } json(c.res, 200, { msg: m }); });
adm('adduser', c => {
  const b = c.body, un = String(b.username || '').toLowerCase().trim();
  if (!/^[a-z0-9_]{3,20}$/.test(un) || RESERVED.indexOf(un) >= 0 || findUser(un)) return json(c.res, 400, { error: 'Username tidak valid / sudah ada.' });
  const pw = String(b.password || '') || crypto.randomBytes(4).toString('hex'), salt = crypto.randomBytes(8).toString('hex');
  const u = { id: rid(), username: un, name: String(b.name || un).slice(0, 24), bio: '', avatar: '', verified: !!b.verified, role: 'user', followers: [], following: [], fOverride: null, banned: false, created: now(), salt, pw: hashPw(pw, salt) };
  db.users[u.id] = u; save(); broadcast('user', pub(u)); json(c.res, 200, { user: pub(u), password: pw });
});
adm('deluser', c => {
  const u = db.users[c.body.id]; if (!u || u.id === 'owner') return json(c.res, 400, { error: 'Tidak bisa.' });
  drop(u.id, 'Akunmu dihapus owner.'); delete db.users[u.id];
  Object.values(db.users).forEach(x => { x.followers = x.followers.filter(i => i !== u.id); x.following = x.following.filter(i => i !== u.id); });
  db.messages = db.messages.filter(m => { if (m.uid === u.id) { dropFile(m); return false; } return true; }); if (u.avatarVideo) dropFile({ file: { id: u.avatarVideo } }); save(); broadcast('userdel', { id: u.id }); json(c.res, 200, { ok: 1 });
});
adm('kick', c => { const u = db.users[c.body.id]; if (!u || u.id === 'owner') return json(c.res, 400, { error: 'Tidak bisa.' }); drop(u.id, 'Kamu dikeluarkan owner.'); json(c.res, 200, { ok: 1 }); });
adm('followers', c => { const u = db.users[c.body.id]; if (!u) return json(c.res, 404, { error: 'Tidak ada' }); const v = c.body.count; u.fOverride = (v === null || v === '' || v === undefined) ? null : Math.max(0, Math.min(1e12, Math.floor(+v) || 0)); save(); broadcast('user', pub(u)); check1k(u); json(c.res, 200, { ok: 1 }); });
adm('verify', c => { const u = db.users[c.body.id]; if (!u) return json(c.res, 404, { error: 'Tidak ada' }); const was = u.verified; u.verified = !!c.body.on; save(); broadcast('user', pub(u)); if (u.verified && !was) cong('verified', u); json(c.res, 200, { ok: 1 }); });
adm('role', c => {
  const u = findUser(c.body.id || c.body.username); if (!u || u.id === 'owner') return json(c.res, 404, { error: 'User tidak ditemukan.' });
  const r = c.body.role === 'admin' ? 'admin' : 'user'; if (u.role === r) return json(c.res, 200, { ok: 1, user: pub(u) });
  u.role = r; if (r === 'user') { u.adminOk = false; u.adminReq = false; } save(); broadcast('user', pub(u)); sendTo(u.id, 'me', mine(u)); json(c.res, 200, { ok: 1, user: pub(u) });
});
adm('approve', c => {
  const u = db.users[c.body.id]; if (!u || u.role !== 'admin') return json(c.res, 400, { error: 'Harus admin dulu.' });
  const on = !!c.body.on; u.adminOk = on; u.adminReq = false;
  if (on && !u.congAdmin) { u.congAdmin = true; cong('admin', u); }
  save(); broadcast('user', pub(u)); sendTo(u.id, 'me', mine(u)); json(c.res, 200, { ok: 1 });
});
adm('settings', c => {
  const p = c.body.patch || {}; Object.keys(p).forEach(k => { if (SK[k]) db.settings[k] = coerce(SK[k], p[k]); });
  if ('ownerName' in p) { db.users.owner.name = db.settings.ownerName; broadcast('user', pub(db.users.owner)); }
  save(); broadcast('settings', db.settings); json(c.res, 200, { settings: db.settings });
});
adm('reset', c => { SCHEMA.forEach(s => db.settings[s.key] = s.def); save(); broadcast('settings', db.settings); json(c.res, 200, { settings: db.settings }); });
adm('announce', c => {
  const t = String(c.body.text || '').trim().slice(0, 300);
  db.announce = t ? { id: rid(), text: t, ts: now() } : null; save(); broadcast('announce', db.announce); json(c.res, 200, { announce: db.announce });
});
adm('clearchat', c => { db.messages.forEach(dropFile); db.messages = []; save(); broadcast('clear', {}); json(c.res, 200, { ok: 1 }); });
adm('backup', c => { const copy = JSON.parse(JSON.stringify(db)); delete copy.sessions; json(c.res, 200, { exported: new Date().toISOString(), app: 'ACRIPTS', data: copy }); });
adm('stats', c => {
  const us = Object.values(db.users); const size = JSON.stringify(db).length;
  json(c.res, 200, { users: us.length - 1, banned: us.filter(u => isBanned(u)).length, admins: us.filter(u => u.role === 'admin').length, files: Object.keys(db.files).length, verified: us.filter(u => u.verified).length, messages: db.messages.length, pinned: db.messages.filter(m => m.pinned).length, online: online().users, dbBytes: size, uptime: 0 });
});
adm('invite', c => {
  const origin = (c.req.headers['x-forwarded-proto'] || 'https') + '://' + c.req.headers.host; const code = db.settings.inviteCode;
  json(c.res, 200, { link: origin + '/' + (code ? '?invite=' + encodeURIComponent(code) : ''), code });
});


const SWJS = `self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('/')}))});`;
function manifest() { return { name: db.settings.siteName, short_name: db.settings.siteName, description: db.settings.tagline, start_url: '/', scope: '/', display: 'standalone', background_color: '#0b0b0d', theme_color: '#0b0b0d', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }] }; }
async function serveFileN(req, H, url, a) {
  const id = url.pathname.slice(7), f = db.files[id]; if (!f) return jres(404, { error: 'Tidak ada' });
  const me = a ? a.user : null;
  if (me && isBanned(me)) return jres(403, { error: 'Akun ini dibanned.' });
  if (f.kind !== 'avatar') {
    if (!canRead(chOf(f.ch), me)) return jres(403, { error: 'Akses ditolak.' });
    if (f.once) {
      if (!me) return jres(401, { error: 'Masuk dulu.' });
      if (me.id === f.uid) return jres(403, { error: 'Pengirim tidak bisa membuka.' });
      const t = f.viewed[me.id];
      if (t && now() - t > 120000) return jres(410, { error: 'Sudah kedaluwarsa.' });
      if (!t) { f.viewed[me.id] = now(); save(); sendTo(f.uid, 'once', { id: f.id, by: me.id }); }
    }
  }
  const ab = await fstore.get(id, { type: 'arrayBuffer' }); if (!ab) return jres(404, { error: 'Hilang' });
  const buf = Buffer.from(ab), size = buf.length;
  const inline = f.kind !== 'file' && url.searchParams.get('dl') !== '1';
  const hd = { 'Content-Type': f.mime, 'Accept-Ranges': 'bytes', 'Cache-Control': f.once ? 'no-store' : 'private, max-age=86400', 'Content-Security-Policy': "sandbox; default-src 'none'", 'Content-Disposition': (inline ? 'inline' : 'attachment') + "; filename*=UTF-8''" + encodeURIComponent(f.name), 'X-Content-Type-Options': 'nosniff' };
  let start = 0, end = size - 1, code = 200; const rg = /^bytes=(\d*)-(\d*)$/.exec(H.range || '');
  if (rg && (rg[1] || rg[2])) {
    if (rg[1]) { start = +rg[1]; if (rg[2]) end = Math.min(end, +rg[2]); } else { start = Math.max(0, size - +rg[2]); }
    if (start > end || start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    code = 206; hd['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
  }
  return new Response(buf.subarray(start, end + 1), { status: code, headers: hd });
}
function onlineOf(pres) { const t = now(), ids = []; let total = 0; Object.keys(pres).forEach(k => { const q = pres[k]; if (t - q.t < 30000) { total++; if (q.uid && ids.indexOf(q.uid) < 0) ids.push(q.uid); } }); return { users: ids.length, total, ids }; }
async function events(req, url) {
  const since = +url.searchParams.get('since'), cid = String(url.searchParams.get('cid') || '').slice(0, 24), tok = url.searchParams.get('token') || '';
  let uid = null, staff = false;
  if (tok) { const d = (await store.get('db', { type: 'json' })) || blank(); const s = d.sessions && d.sessions[sha(tok)]; const u = s && d.users[s.uid]; if (s && s.exp > now() && u && !u.banned) { uid = s.uid; staff = isStaff(u); } else uid = '__bad'; }
  let pres = (await store.get('pres', { type: 'json' })) || {}; const t = now();
  const sigOf = pr => JSON.stringify(Object.keys(pr).filter(k => t - pr[k].t < 30000).map(k => pr[k].uid).sort());
  const was = sigOf(pres);
  if (cid) pres[cid] = { uid: uid === '__bad' ? null : uid, t };
  Object.keys(pres).forEach(k => { if (t - pres[k].t > 120000) delete pres[k]; });
  await store.setJSON('pres', pres);
  const sig = sigOf(pres), on = onlineOf(pres), bad = uid === '__bad';
  const vis = e => e.seq > since && (!e.to || e.to === uid || (e.to === '__staff' && staff));
  let ev = (await store.get('ev', { type: 'json' })) || { seq: 0, events: [] };
  if (since < 0 || isNaN(since)) return jres(200, { seq: ev.seq, events: [{ seq: ev.seq, ev: 'online', data: on }], bad });
  const first = ev.events.length ? ev.events[0].seq : ev.seq + 1;
  if (since < first - 1 && ev.seq > since) return jres(200, { seq: ev.seq, events: [], reset: true });
  const deadline = Date.now() + 6000;
  for (;;) {
    const list = ev.events.filter(vis);
    const sigNow = sig !== was;
    if (list.length || sigNow) { const out = list.slice(); if (sigNow && !out.some(e => e.ev === 'online')) out.push({ seq: ev.seq, ev: 'online', data: on }); return jres(200, { seq: ev.seq, events: out, bad }); }
    if (Date.now() > deadline) return jres(200, { seq: ev.seq, events: [], bad });
    await sleep(1500);
    const sq = await store.get('seq', { type: 'json' });
    if (sq != null && sq !== ev.seq) ev = (await store.get('ev', { type: 'json' })) || ev;
  }
}
export default async (req) => {
  const url = new URL(req.url), key = req.method + ' ' + url.pathname;
  if (key === 'GET /api/health') return jres(200, { ok: 1 });
  if (key === 'GET /api/events') { try { return await events(req, url); } catch (e) { console.error(e); return jres(500, { error: 'Server error: ' + String(e && e.message || e).slice(0, 140) }); } }
  const H = {}; req.headers.forEach((v, k) => { H[k.toLowerCase()] = v; });
  const isFile = req.method === 'GET' && url.pathname.startsWith('/files/');
  if (key === 'GET /sw.js') return new Response(SWJS, { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache', 'Service-Worker-Allowed': '/' } });
  const r = R[key];
  if (!r && key !== 'GET /manifest.webmanifest' && !isFile) return jres(404, { error: 'Tidak ditemukan' });
  let body = {}, raw = null;
  if (r && req.method === 'POST') {
    try {
      if (r.raw) { const kd = url.searchParams.get('k') || H['x-kind']; const lim = kd === 'avatar' ? MAXAV : MAXUP; const ab = Buffer.from(await req.arrayBuffer()); if (ab.length > lim) return jres(413, { error: 'File terlalu besar (maks 4 MB di Netlify)' }); raw = ab; }
      else { const tx = await req.text(); if (tx.length > (r.o === 1 ? 120000 : 200000)) return jres(413, { error: 'Terlalu besar' }); body = tx ? JSON.parse(tx) : {}; }
    } catch (e) { return jres(400, { error: 'Permintaan tidak valid' }); }
  }
  return lock(async () => {
    try {
      await loadAll();
      try { PRES = (await store.get('pres', { type: 'json' })) || {}; } catch (e) { PRES = {}; }
      const a = auth({ headers: H }, url.searchParams); const res = { out: null };
      if (key === 'GET /manifest.webmanifest') return new Response(JSON.stringify(manifest()), { headers: { 'Content-Type': 'application/manifest+json', 'Cache-Control': 'no-cache' } });
      if (isFile) { const rs = await serveFileN(req, H, url, a); await flushAll(); return rs; }
      if (r.o >= 1 && !a) return jres(401, { error: 'Masuk dulu.' });
      if (r.o === 2 && !a.owner) return jres(403, { error: 'Akses ditolak.' });
      if (r.o === 3 && !a.staff) return jres(403, { error: 'Akses ditolak.' });
      if (a && isBanned(a.user)) return jres(403, { error: 'Akun ini dibanned.' });
      await r.fn({ req: { headers: H }, res, a, q: url.searchParams, body, raw });
      await flushAll();
      return res.out ? jres(res.out[0], res.out[1]) : jres(500, { error: 'Tanpa jawaban' });
    } catch (e) { console.error(e); return jres(500, { error: 'Server error: ' + String(e && e.message || e).slice(0, 140) }); }
  });
};
export const config = { path: ['/api/*', '/files/*', '/sw.js', '/manifest.webmanifest'] };
