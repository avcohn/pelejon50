/* =====================================================================
   הפלז'ון חוגג 50 בברלין · לוגיקת האתר
   הנתונים נמצאים ב-itinerary.js. כאן רק התצוגה וההתנהגות.
   ===================================================================== */
(() => {
  'use strict';
  const T = window.TRIP;
  const view = document.getElementById('view');
  if (!T) { view.innerHTML = '<p class="boot">קובץ הנתונים itinerary.js לא נטען. ודאו שהוא נמצא באותה תיקייה.</p>'; return; }

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
  const LATIN_RUN = /[A-Za-zÀ-ÖØ-öø-žß0-9][A-Za-zÀ-ÖØ-öø-žß0-9'’.,\-+&/ ]*[A-Za-zÀ-ÖØ-öø-žß0-9]|[A-Za-zÀ-ÖØ-öø-žß]/g;
  const HAS_LATIN = /[A-Za-zÀ-ÖØ-öø-žß]/;
  /** Escape text and isolate Latin runs (place names, flight numbers) so they read correctly inside Hebrew. */
  function rich(s) {
    s = String(s ?? '');
    let out = '';
    let last = 0;
    s.replace(LATIN_RUN, (m, idx) => {
      out += esc(s.slice(last, idx));
      out += HAS_LATIN.test(m) ? `<bdi>${esc(m)}</bdi>` : esc(m);
      last = idx + m.length;
      return m;
    });
    return out + esc(s.slice(last));
  }
  const ic = (n, c = '') => `<svg class="i ${c}" aria-hidden="true" focusable="false"><use href="#i-${n}"></use></svg>`;
  const pad = (n) => String(n).padStart(2, '0');
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ext = 'target="_blank" rel="noopener"';

  /* ---------- storage (per device) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('b50:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('b50:' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  const done = new Set(store.get('done', []));
  const todos = new Set(store.get('todos', []));
  const favs = new Set(store.get('favs', []));

  /* ---------- time ---------- */
  const TZ_BER = 'Europe/Berlin';
  const TZ_IL = 'Asia/Jerusalem';
  const fmtCache = {};
  function partsIn(tz, d = new Date()) {
    const f = fmtCache[tz] || (fmtCache[tz] = new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }));
    const o = {};
    f.formatToParts(d).forEach((p) => { if (p.type !== 'literal') o[p.type] = p.value; });
    return { h: (+o.hour) % 24, mi: +o.minute, s: +o.second, date: `${o.year}-${o.month}-${o.day}` };
  }
  const heDate = (tz) => new Intl.DateTimeFormat('he-IL', { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const ymd = (s) => s.split('-').map(Number);
  const daysBetween = (a, b) => { const [y1, m1, d1] = ymd(a); const [y2, m2, d2] = ymd(b); return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 864e5); };
  const addDays = (s, n) => { const [y, m, d] = ymd(s); const t = new Date(Date.UTC(y, m - 1, d + n)); return `${t.getUTCDate()}.${t.getUTCMonth() + 1}`; };
  const TARGET = Date.parse(T.meta.countdownTarget);
  const TRIP_END = Date.parse('2027-01-18T02:25:00+02:00');

  /* ---------- data lookups ---------- */
  const dayById = (id) => T.days.find((d) => d.id === id);
  const allActs = () => T.days.flatMap((d) => d.activities.map((a) => ({ a, d })));
  const actById = (id) => allActs().find((x) => x.a.id === id);
  const DAY_COLORS = { thu: '#2E6FB0', fri: '#801C16', sat: '#EC792D', sun: '#2F7D4F', hotel: '#D5A13B' };
  const u2Index = (name) => T.u2.stations.findIndex((s) => s[0] === name);
  function u2Info(a, b) {
    const ia = u2Index(a), ib = u2Index(b);
    return { stops: Math.abs(ib - ia), mins: Math.abs(T.u2.stations[ia][1] - T.u2.stations[ib][1]), dir: ib > ia ? T.u2.east : T.u2.west };
  }
  function walkMin(p1, p2) {
    const R = 6371000, toR = Math.PI / 180;
    const dLat = (p2.lat - p1.lat) * toR, dLng = (p2.lng - p1.lng) * toR;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(p1.lat * toR) * Math.cos(p2.lat * toR) * Math.sin(dLng / 2) ** 2;
    const meters = 2 * R * Math.asin(Math.sqrt(h)) * 1.3;
    return Math.max(2, Math.round(meters / 80));
  }
  function todayDayId() {
    const p = partsIn(TZ_BER);
    const d = T.days.find((x) => x.date === p.date);
    if (d) return d.id;
    if (p.date === '2027-01-18' && p.h < 2) return 'sun';
    return null;
  }

  /* ---------- links ---------- */
  const gNav = (dest, mode) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}${mode ? '&travelmode=' + mode : ''}`;
  const gDir = (from, to, mode, via) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}${via && via.length ? '&waypoints=' + encodeURIComponent(via.join('|')) : ''}&travelmode=${mode || 'walking'}`;
  const gSearch = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  function baseUrl() {
    const host = location.hostname;
    const preview = !/^https?:$/.test(location.protocol) || /claude|anthropic|usercontent|localhost|127\.0\.0\.1/.test(host);
    return preview && T.meta.siteUrl ? T.meta.siteUrl : location.origin + location.pathname;
  }
  const shareLink = (hash) => baseUrl() + (hash ? '#' + hash : '');
  const waHref = (text, hash) => 'https://wa.me/?text=' + encodeURIComponent(`${text}\n${shareLink(hash)}`);
  const waBtn = (text, hash, label) => `<a class="btn ${label ? 'btn-wa btn-sm' : 'btn-soft btn-sm btn-icon'}" href="${waHref(text, hash)}" ${ext} aria-label="שיתוף בוואטסאפ">${ic('message-circle')}${label || ''}</a>`;

  /* ---------- brand images: Avi's originals, always shown whole (never cropped or altered) ----------
     The logo is white line-art on black, so it sits inside a black tile of the same colour, with
     padding so that the tile's rounded corners never touch the picture. A file that fails to load
     switches to the illustrated fallback (see the image error listener). */
  const brand = { hero: !!T.brand.hero, logo: !!T.brand.logo };
  function logoHTML(size = 96) {
    if (!brand.logo) return `<svg viewBox="0 0 200 200" role="img" aria-label="סמל הטיול: 50"><use href="#logo-fallback"></use></svg>`;
    const B = T.brand;
    const set = B.logoSmall ? ` srcset="${esc(B.logoSmall)} 400w, ${esc(B.logo)} 1312w" sizes="${Math.round(size)}px"` : '';
    return `<span class="logo-tile"><img src="${esc(B.logo)}"${set} width="1312" height="1199" alt="הלוגו הרשמי של הטיול: Pelejon's 50th · 50 YEARS - PERFECTLY ROASTED" decoding="async" data-brand="logo"></span>`;
  }
  const fillLogo = (el) => { el.innerHTML = logoHTML(+el.dataset.logo || 96); };
  function applyBrand() {
    $$('[data-logo]').forEach(fillLogo);
    const f = $('#heroFrame');
    if (f) f.innerHTML = heroInner();
  }
  function heroInner() {
    if (!brand.hero) return skylineSVG();
    const B = T.brand;
    const set = B.heroSmall ? ` srcset="${esc(B.heroSmall)} 960w, ${esc(B.hero)} 1536w" sizes="(max-width: 900px) 100vw, 60vw"` : '';
    return `<img class="brand-img" src="${esc(B.hero)}"${set} width="1536" height="1024" fetchpriority="high" decoding="async" data-brand="hero" alt="תמונת המיתוג: צחי מרים כוסית בבית קפה בברלין, מאחוריו שער ברנדנבורג ומגדל הטלוויזיה, והכיתוב הפלז'ון חוגג 50 בברלין">`;
  }
  function skylineSVG() {
    const conf = [[120, 90, '#D5A13B', 18], [250, 60, '#EC792D', -24], [330, 140, '#801C16', 40], [430, 70, '#D5A13B', -12], [740, 110, '#EC792D', 30], [70, 200, '#801C16', -30], [395, 210, '#D5A13B', 22], [760, 40, '#801C16', 8]]
      .map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="12" height="7" rx="2" fill="${c}" transform="rotate(${r} ${x + 6} ${y + 3})" opacity=".8"/>`).join('');
    const cols = Array.from({ length: 6 }, (_, i) => `<rect x="${110 + i * 40}" y="380" width="15" height="58"/>`).join('');
    const refl = Array.from({ length: 9 }, (_, i) => `<line x1="${60 + i * 85}" y1="${480 + (i % 3) * 30}" x2="${110 + i * 85}" y2="${480 + (i % 3) * 30}"/>`).join('');
    return `<svg class="skyline" viewBox="0 0 800 600" role="img" aria-label="איור: שמש בצורת 50 זורחת מעל קו הרקיע של ברלין">
      <defs>
        <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF7E6"/><stop offset=".6" stop-color="#F9E0B4"/><stop offset="1" stop-color="#F2C98E"/></linearGradient>
        <radialGradient id="sunG" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#F6D98C"/><stop offset="1" stop-color="#D5A13B"/></radialGradient>
        <linearGradient id="rivG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9C68F"/><stop offset="1" stop-color="#F8EAD0"/></linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#skyG)"/>
      <g fill="none" stroke="#D5A13B" opacity=".45"><circle cx="545" cy="245" r="132"/><circle cx="545" cy="245" r="166" stroke-dasharray="2 10"/></g>
      <circle cx="545" cy="245" r="104" fill="url(#sunG)"/>
      <circle cx="545" cy="245" r="92" fill="none" stroke="#FFF3D6" stroke-width="2" opacity=".7"/>
      <text x="545" y="281" text-anchor="middle" style="font-family:Heebo,Arial,sans-serif;font-weight:900;font-size:108px" fill="#801C16">50</text>
      ${conf}
      <path fill="#E7BE8D" d="M0 440V392h46v-22h34v30h40v-46h30v52h52v-20h40v26h60v-34h26v40h44v-56h30v30h48v-18h40v40h36v-30h48v22h44v-38h36v48h62v-26h32v34h52V440Z"/>
      <g fill="#5E140F">
        <rect x="100" y="438" width="240" height="10"/>${cols}
        <rect x="98" y="352" width="244" height="28"/>
        <path d="M106 352h228l-14-18H120z"/>
        <path d="M198 334h44l-6-18h-32z"/>
        <path d="M206 316c6-22 22-22 28 0z"/>
      </g>
      <g fill="#8F2A22">
        <rect x="392" y="372" width="160" height="70"/>
        <path d="M420 372a52 60 0 0 1 104 0z"/>
        <rect x="467" y="296" width="10" height="20" rx="2"/><circle cx="472" cy="292" r="6"/>
        <path d="M392 372a15 18 0 0 1 30 0z"/><path d="M522 372a15 18 0 0 1 30 0z"/>
      </g>
      <g fill="#801C16">
        <rect x="689" y="58" width="5" height="86"/>
        <path d="M684 144h15l7 298h-29z"/>
        <circle cx="691" cy="196" r="30"/>
        <rect x="671" y="222" width="40" height="7" rx="3.5"/>
      </g>
      <rect y="440" width="800" height="160" fill="url(#rivG)"/>
      <g stroke="#D5A13B" stroke-width="4" stroke-linecap="round" opacity=".55">${refl}</g>
      <g fill="#801C16" opacity=".12"><rect x="392" y="450" width="160" height="22"/><rect x="684" y="450" width="15" height="120"/><rect x="100" y="450" width="240" height="18"/></g>
    </svg>`;
  }

  /* ---------- small components ---------- */
  function ph(key, o = {}) {
    const im = T.images[key];
    const label = o.label ? `<span class="ph-label">${ic(o.icon || 'camera')}<span>${rich(o.label)}</span></span>` : '';
    const img = im ? `<img src="${esc(im.m)}" alt="${esc(o.alt ?? im.cap)}" loading="${o.eager ? 'eager' : 'lazy'}" decoding="async">` : '';
    return `<span class="ph ${o.cls || ''} ${im ? '' : 'ph-failed'}" style="--c:${o.color || 'var(--gold)'}"><span class="ph-art" aria-hidden="true">${ic(o.icon || 'camera')}</span>${label}${img}</span>`;
  }
  function thumbBtn(key, list, i, color, icon, cls = '') {
    const im = T.images[key];
    if (!im) return '';
    return `<button type="button" class="thumb ${cls}" data-action="lb" data-keys="${list.join(',')}" data-idx="${i}" aria-label="הגדלת התמונה: ${esc(im.cap)}">${ph(key, { color, icon, label: im.cap, cls: key === 'sign' ? 'contain' : '' })}<span class="zoom">${ic('maximize-2')}</span></button>`;
  }
  function thumbs(keys, color, icon, extra = '') {
    if (!keys || !keys.length) return '';
    const n = Math.min(3, keys.length);
    return `<div class="thumbs n${n} ${extra}">${keys.slice(0, 3).map((k, i) => thumbBtn(k, keys, i, color, icon)).join('')}</div>`;
  }
  function ring(pct, color, label) {
    const r = 20, C = 2 * Math.PI * r;
    return `<svg class="ring" viewBox="0 0 50 50" style="--c:${color}" role="img" aria-label="${esc(label)}"><circle class="bg" cx="25" cy="25" r="${r}"/><circle class="fg" cx="25" cy="25" r="${r}" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${(C * (1 - pct / 100)).toFixed(2)}"/><text x="25" y="29" text-anchor="middle">${pct}%</text></svg>`;
  }
  const pending = '<b class="pending">תעודכן בהמשך</b>';
  const tbdGrid = (rows) => `<div class="tbd-grid">${rows.map(([l, v]) => `<div class="tbd"><small>${esc(l)}</small>${v ? `<b>${rich(v)}</b>` : pending}</div>`).join('')}</div>`;
  function u2pill([a, b]) {
    const r = u2Info(a, b);
    return `<div class="u2-pill"><span class="u2-badge">U2</span><span>לכיוון <b>${rich(r.dir)}</b></span><span>מ-${rich(a)} עד ${rich(b)}</span><span class="chip">${r.stops} תחנות · כ-${r.mins} דק׳</span></div>`;
  }
  function updateBlock(key) {
    const u = T.updates[key] || {};
    if (key === 'transferIn' || key === 'transferOut') return tbdGrid([['חברת ההסעה', u.company], ['שעת איסוף', u.pickup], ['טלפון', u.phone]]);
    return tbdGrid([['מסעדה', u.restaurant], ['שעה', u.time]].concat(u.address ? [['כתובת', u.address]] : []));
  }

  /* ---------- progress ---------- */
  const checkable = (a) => !!a.id;
  function dayProgress(d) {
    const acts = d.activities.filter(checkable);
    const n = acts.filter((a) => done.has(a.id)).length;
    return { n, total: acts.length, pct: acts.length ? Math.round((n / acts.length) * 100) : 0 };
  }
  function totalProgress() {
    let n = 0, total = 0;
    T.days.forEach((d) => { const p = dayProgress(d); n += p.n; total += p.total; });
    return { n, total, pct: total ? Math.round((n / total) * 100) : 0 };
  }
  function refreshProgress() {
    const all = totalProgress();
    const get = (id) => (id === 'all' ? all : dayProgress(dayById(id)));
    $$('[data-prog-bar]').forEach((el) => { const p = get(el.dataset.progBar); const i = el.querySelector('i'); if (i) i.style.width = p.pct + '%'; });
    $$('[data-prog-text]').forEach((el) => { const id = el.dataset.progText; const p = get(id); el.textContent = `${p.n} מתוך ${p.total}${id === 'all' ? ' פעילויות' : ''}`; });
    $$('[data-prog-ring]').forEach((el) => { const d = dayById(el.dataset.progRing); const p = dayProgress(d); el.innerHTML = ring(p.pct, d.color, `${p.n} מתוך ${p.total} פעילויות בוצעו`); });
  }
  function setDone(id, val) {
    if (val) done.add(id); else done.delete(id);
    store.set('done', [...done]);
    const card = document.getElementById('act-' + id);
    if (card) card.classList.toggle('is-done', val);
    const li = document.getElementById('tl-' + id);
    if (li) li.classList.toggle('is-done', val);
    $$(`[data-action="done"][data-id="${id}"]`).forEach((b) => b.setAttribute('aria-pressed', String(val)));
    const okIcon = document.querySelector(`[data-ov="${id}"]`);
    if (okIcon) okIcon.innerHTML = val ? ic('circle-check', 'ok') : '';
    refreshProgress();
    const x = actById(id);
    if (val && x) {
      const p = dayProgress(x.d);
      if (p.n === p.total) { toast(`כל הפעילויות של יום ${x.d.dow} בוצעו!`); confetti(0.7); }
    }
  }

  /* ---------- clocks, countdown, weather ---------- */
  function clockHTML(which) {
    const ticks = Array.from({ length: 60 }, (_, i) => {
      const a = (i * 6 * Math.PI) / 180, major = i % 5 === 0, r1 = major ? 43 : 47, r2 = 51;
      const f = (v) => v.toFixed(2);
      return `<line class="cf-tick ${major ? '' : 'minor'}" x1="${f(60 + r1 * Math.sin(a))}" y1="${f(60 - r1 * Math.cos(a))}" x2="${f(60 + r2 * Math.sin(a))}" y2="${f(60 - r2 * Math.cos(a))}"/>`;
    }).join('');
    const city = which === 'ber' ? 'ברלין' : 'ישראל';
    return `<div class="clock" data-clock="${which}"><svg viewBox="0 0 120 120" role="img" aria-label="השעה ב${city}"><circle class="cf-ring" cx="60" cy="60" r="56"/><circle class="cf-ring2" cx="60" cy="60" r="38"/>${ticks}<line class="cf-h" x1="60" y1="60" x2="60" y2="34"/><line class="cf-m" x1="60" y1="60" x2="60" y2="21"/><line class="cf-s" x1="60" y1="68" x2="60" y2="15"/><circle class="cf-pin" cx="60" cy="60" r="4"/></svg><span class="c-city">${city}</span><span class="c-time" data-ctime>--:--:--</span><span class="c-date" data-cdate></span></div>`;
  }
  function updateClocks() {
    $$('[data-clock]').forEach((el) => {
      const tz = el.dataset.clock === 'ber' ? TZ_BER : TZ_IL;
      const p = partsIn(tz);
      el.querySelector('.cf-h').setAttribute('transform', `rotate(${(p.h % 12) * 30 + p.mi * 0.5} 60 60)`);
      el.querySelector('.cf-m').setAttribute('transform', `rotate(${p.mi * 6 + p.s * 0.1} 60 60)`);
      el.querySelector('.cf-s').setAttribute('transform', `rotate(${p.s * 6} 60 60)`);
      el.querySelector('[data-ctime]').textContent = `${pad(p.h)}:${pad(p.mi)}:${pad(p.s)}`;
      const dEl = el.querySelector('[data-cdate]');
      if (!dEl.textContent || p.s === 0) dEl.textContent = heDate(tz);
    });
  }
  function countdownInner() {
    const diff = TARGET - Date.now();
    if (diff <= 0) {
      const live = Date.now() < TRIP_END;
      return `<div class="cd-done" role="status"><b>הפלז'ון כבש את ברלין!</b><p>${live ? 'הטיול בעיצומו. תיהנו מכל רגע.' : 'איזה טיול היה. תודה שהייתם חלק מהחגיגה.'}</p>${live ? `<button class="btn btn-gold" type="button" data-action="today">${ic('sparkles')}מה בתוכנית היום?</button>` : ''}</div>`;
    }
    const cells = [['d', 'ימים'], ['h', 'שעות'], ['m', 'דקות'], ['s', 'שניות']].map(([k, l]) => `<div class="cd-cell"><span class="cd-num" id="cd-${k}">--</span><span class="cd-lbl">${l}</span></div>`).join('');
    return `<h2 class="cd-title" id="cdTitle">כמה זמן נשאר עד שהפלז'ון כובש את ברלין?</h2><p class="cd-sub">עד היציאה מהקיבוץ: יום חמישי, 14.1.2027, 12:00 שעון ישראל</p><div class="cd-grid" role="timer" aria-live="off" aria-labelledby="cdTitle">${cells}</div>`;
  }
  function updateCountdown() {
    const el = $('#countdown');
    if (!el) return;
    const diff = TARGET - Date.now();
    if (diff <= 0) {
      if (!el.dataset.done) {
        el.dataset.done = '1';
        el.innerHTML = countdownInner();
        if (!sessionStorageGet('b50:conquered')) { sessionStorageSet('b50:conquered', '1'); confetti(1); }
      }
      return;
    }
    const v = { d: Math.floor(diff / 864e5), h: pad(Math.floor((diff % 864e5) / 36e5)), m: pad(Math.floor((diff % 36e5) / 6e4)), s: pad(Math.floor((diff % 6e4) / 1e3)) };
    Object.entries(v).forEach(([k, val]) => {
      const n = document.getElementById('cd-' + k);
      if (n && n.textContent !== String(val)) {
        n.textContent = val;
        if (!reduceMotion()) { n.classList.remove('tick'); void n.offsetWidth; n.classList.add('tick'); }
      }
    });
  }
  function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  const WX = {
    0: ['בהיר', 'sun'], 1: ['בהיר בעיקר', 'sun'], 2: ['מעונן חלקית', 'cloud-sun'], 3: ['מעונן', 'cloud'],
    45: ['ערפל', 'cloud-fog'], 48: ['ערפל קופא', 'cloud-fog'],
    51: ['טפטוף קל', 'cloud-drizzle'], 53: ['טפטוף', 'cloud-drizzle'], 55: ['טפטוף חזק', 'cloud-drizzle'], 56: ['טפטוף קופא', 'cloud-drizzle'], 57: ['טפטוף קופא', 'cloud-drizzle'],
    61: ['גשם קל', 'cloud-rain'], 63: ['גשם', 'cloud-rain'], 65: ['גשם חזק', 'cloud-rain'], 66: ['גשם קופא', 'cloud-rain'], 67: ['גשם קופא', 'cloud-rain'],
    71: ['שלג קל', 'cloud-snow'], 73: ['שלג', 'cloud-snow'], 75: ['שלג כבד', 'cloud-snow'], 77: ['גרגרי שלג', 'cloud-snow'],
    80: ['ממטרים קלים', 'cloud-rain'], 81: ['ממטרים', 'cloud-rain'], 82: ['ממטרים עזים', 'cloud-rain'], 85: ['ממטרי שלג', 'cloud-snow'], 86: ['ממטרי שלג', 'cloud-snow'],
    95: ['סופת רעמים', 'cloud-lightning'], 96: ['סופת רעמים וברד', 'cloud-lightning'], 99: ['סופת רעמים וברד', 'cloud-lightning']
  };
  const WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.405&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day&hourly=precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FBerlin&forecast_days=16';
  const wx = { data: null, at: 0, err: false, busy: false };
  async function loadWeather() {
    if (!$('#weather')) return;
    if (!wx.data) { const c = store.get('wx', null); if (c && c.d) { wx.data = c.d; wx.at = c.t; } }
    renderWeather();
    const fresh = wx.data && Date.now() - wx.at < 30 * 60 * 1000;
    if (wx.busy || fresh) return;
    wx.busy = true;
    try {
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const to = setTimeout(() => ctrl && ctrl.abort(), 9000);
      const r = await fetch(WX_URL, ctrl ? { signal: ctrl.signal } : {});
      clearTimeout(to);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      if (!j.current) throw new Error('bad data');
      wx.data = j; wx.at = Date.now(); wx.err = false;
      store.set('wx', { d: j, t: wx.at });
    } catch (e) { wx.err = true; }
    wx.busy = false;
    renderWeather();
  }
  function renderWeather() {
    const el = $('#weather');
    if (!el) return;
    const head = `<div class="sec-head" style="margin:0"><h3 style="font-size:20px;font-weight:800">${ic('cloud-sun')} מזג האוויר בברלין</h3></div>`;
    if (!wx.data) {
      el.innerHTML = head + (wx.err
        ? `<p class="w-msg">${ic('wifi-off')} לא הצלחנו לטעון כרגע את מזג האוויר. ננסה שוב בטעינה הבאה, כשיהיה חיבור לאינטרנט.</p>`
        : `<p class="w-loading">טוען את מזג האוויר בברלין…</p>`);
      return;
    }
    const c = wx.data.current;
    const w = WX[c.weather_code] || ['—', 'cloud'];
    const icon = (c.weather_code <= 1 && c.is_day === 0) ? 'moon' : w[1];
    const hk = String(c.time).slice(0, 13) + ':00';
    const hi = wx.data.hourly ? wx.data.hourly.time.indexOf(hk) : -1;
    const pp = hi >= 0 ? wx.data.hourly.precipitation_probability[hi] : null;
    const dl = wx.data.daily || { time: [] };
    const trip = T.days.map((d) => ({ d, i: dl.time.indexOf(d.date) }));
    const any = trip.some((x) => x.i >= 0);
    const days = any
      ? `<div class="w-days">${trip.map(({ d, i }) => {
          if (i < 0) return `<div class="w-day"><b>${d.dow}</b><span class="muted small">עוד לא זמין</span></div>`;
          const ww = WX[dl.weather_code[i]] || ['', 'cloud'];
          return `<div class="w-day">${ic(ww[1])}<b>${d.dow}</b><span class="num">${Math.round(dl.temperature_2m_max[i])}° / ${Math.round(dl.temperature_2m_min[i])}°</span><span class="small">${ic('droplets')} <span class="num">${dl.precipitation_probability_max[i] ?? '—'}%</span></span></div>`;
        }).join('')}</div>`
      : `<p class="w-msg">${ic('calendar-days')} תחזית לימי הטיול תופיע כשנתקרב. Open-Meteo מפרסם תחזית ל-16 יום קדימה, כך שהתחזית ל-14.1 תופיע החל מ-${addDays(T.days[0].date, -15)} בערך.</p>`;
    const mins = Math.round((Date.now() - wx.at) / 60000);
    const ago = mins < 1 ? 'עכשיו' : mins < 60 ? `לפני ${mins} דק׳` : `לפני ${Math.round(mins / 60)} שע׳`;
    el.innerHTML = `${head}<div class="w-now"><span class="w-icon">${ic(icon)}</span><div><span class="w-temp">${Math.round(c.temperature_2m)}°</span><p class="w-desc">${w[0]}</p></div></div>
      <div class="w-stats"><span class="chip">${ic('thermometer')} מרגיש כמו <span class="num">${Math.round(c.apparent_temperature)}°</span></span><span class="chip">${ic('droplets')} סיכוי למשקעים <span class="num">${pp ?? '—'}%</span></span><span class="chip">${ic('wind')} רוח <span class="num">${Math.round(c.wind_speed_10m)}</span> קמ״ש</span></div>
      ${days}<p class="w-msg small">עודכן ${ago} · מקור: Open-Meteo${wx.err ? ' · אין חיבור, מוצג מידע שמור' : ''}</p>`;
  }

  /* ---------- views ---------- */
  function vHome() {
    const tp = totalProgress();
    const today = todayDayId();
    const open = T.todos.filter((t) => !todos.has(t.id)).length;
    const quick = [
      ['flights', 'plane', 'הטיסות שלנו', 'LY2373 · LY2374'],
      ['hotel', 'hotel', 'המלון שלנו', '3 לילות ליד Ku\'damm'],
      ['transport', 'train-front', 'תחבורה והתמצאות', 'הקו האדום U2'],
      ['map', 'map', 'מפת הטיול', `${Object.keys(T.places).length} מקומות על המפה`],
      ['todo', 'list-checks', 'מה עוד נשאר לסגור?', open ? `${open} משימות פתוחות` : 'הכול סגור!']
    ].map(([h, i, t, s]) => `<a class="q" href="#${h}"><span class="q-ic">${ic(i)}</span><b>${t}</b><small>${rich(s)}</small></a>`).join('');
    return `
    <section class="hero">
      <div class="hero-copy">
        <span class="hero-logo" data-logo="92">${logoHTML(92)}</span>
        <h1>${esc(T.meta.title)}</h1>
        <span class="hero-dates">${ic('calendar-days')}${esc(T.meta.dates)}</span>
        <p class="hero-tag">${esc(T.meta.tagline)}</p>
        <span class="slogan">${esc(T.meta.slogan)}</span>
        <div class="btn-row"><button class="btn btn-gold" type="button" data-action="today">${ic('sparkles')}מה בתוכנית היום?</button><a class="btn btn-ghost" href="#itinerary">${ic('route')}למסלול הטיול</a></div>
      </div>
      <div class="hero-media"><figure class="frame" id="heroFrame" style="margin:0">${heroInner()}</figure></div>
    </section>
    <section class="countdown" id="countdown" aria-label="ספירה לאחור">${countdownInner()}</section>
    <section class="section" aria-labelledby="daysTitle">
      <div class="sec-head"><h2 id="daysTitle">ארבעה ימים בברלין</h2><p>לחצו על יום כדי לפתוח את המסלול שלו</p></div>
      <div class="days-grid">${T.days.map((d) => dayCard(d, today)).join('')}</div>
    </section>
    <section class="section" aria-labelledby="nowTitle">
      <div class="sec-head"><h2 id="nowTitle">עכשיו בברלין</h2><p>שעונים חיים ומזג אוויר עדכני</p></div>
      <div class="now-grid">
        <div class="card pad"><div class="clocks">${clockHTML('ber')}${clockHTML('il')}</div><p class="tz-note">בינואר ישראל מקדימה את ברלין בשעה אחת.</p></div>
        <div class="card pad weather" id="weather"></div>
      </div>
    </section>
    <section class="section"><div class="card pad progress-card"><div class="progress-top"><span>${ic('list-checks')} ההתקדמות בטיול</span><span data-prog-text="all">${tp.n} מתוך ${tp.total} פעילויות</span></div><div class="bar" data-prog-bar="all"><i style="width:${tp.pct}%"></i></div><p class="small muted">מסמנים פעילויות שבוצעו בתוך המסלול של כל יום. הסימונים נשמרים במכשיר הזה.</p></div></section>
    <section class="section"><div class="quick">${quick}</div></section>`;
  }
  function dayCard(d, today) {
    const p = dayProgress(d);
    return `<a class="card day-card" href="#day-${d.id}" style="--c:${d.color}">
      ${ph(d.cover, { color: d.color, icon: 'camera', label: T.images[d.cover] && T.images[d.cover].cap })}
      <span class="chip dc-date">${ic('calendar-days')}${d.dow} · ${d.dateLabel}</span>${today === d.id ? '<span class="chip dc-today">היום!</span>' : ''}
      <div class="dc-body"><h3>${rich(d.card)}</h3><p>${rich(d.summary)}</p>
      <div class="dc-foot"><span class="dc-go">למסלול היום ${ic('arrow-left')}</span><span data-prog-ring="${d.id}">${ring(p.pct, d.color, `${p.n} מתוך ${p.total} פעילויות בוצעו`)}</span></div></div></a>`;
  }

  function vItinerary() {
    const tp = totalProgress();
    return `
    <header class="page-head"><h1>מסלול הטיול</h1><p class="lead">ארבעה ימים, מהיציאה מהקיבוץ ועד הנחיתה בחזרה. לחצו על יום כדי לראות את כל הפרטים, הניווט והתמונות.</p>
      <div class="btn-row"><button class="btn btn-primary" type="button" data-action="print">${ic('printer')}הורדת המסלול (PDF)</button>${waBtn(`${T.meta.title} · ${T.meta.dates}`, 'itinerary', 'שיתוף המסלול')}<a class="btn btn-ghost" href="#todo">${ic('list-checks')}מה עוד נשאר לסגור?</a></div></header>
    <div class="card pad progress-card"><div class="progress-top"><span>התקדמות כללית</span><span data-prog-text="all">${tp.n} מתוך ${tp.total} פעילויות</span></div><div class="bar" data-prog-bar="all"><i style="width:${tp.pct}%"></i></div></div>
    <div class="ov-grid section">${T.days.map((d) => {
      const p = dayProgress(d);
      return `<article class="card ov-day" style="--c:${d.color}">${ph(d.cover, { color: d.color, icon: 'camera', label: T.images[d.cover] && T.images[d.cover].cap })}
        <div class="ov-body"><span class="chip chip-day">${ic('calendar-days')} יום ${d.dow} | ${d.dateLabel}</span><h2>${rich(d.title)}</h2><p class="muted">${rich(d.summary)}</p>
        <ul class="ov-list">${d.activities.map((a) => `<li><span class="ov-time">${esc((a.time || '').replace('עד ', ''))}</span><span>${rich(a.title)}</span><span data-ov="${a.id}">${done.has(a.id) ? ic('circle-check', 'ok') : ''}</span></li>`).join('')}</ul>
        <div class="dc-foot"><a class="btn btn-primary btn-sm" href="#day-${d.id}">לעמוד של יום ${d.dow} ${ic('arrow-left')}</a><span class="small muted" data-prog-text="${d.id}">${p.n} מתוך ${p.total}</span></div></div></article>`;
    }).join('')}</div>`;
  }

  function tlItem(a, d) {
    const isUntil = (a.time || '').startsWith('עד');
    const t = a.time ? `<span class="t">${esc(a.time.replace('עד ', ''))}</span>${isUntil ? '<small>עד השעה</small>' : ''}${a.nextDay ? '<small>יום שני</small>' : ''}` : '';
    return `<li class="tl-item ${done.has(a.id) ? 'is-done' : ''}" id="tl-${a.id}" style="--c:${d.color}"><div class="tl-time">${t}</div>${actCard(a, d)}</li>`;
  }
  function actCard(a, d) {
    switch (a.kind) {
      case 'mission': return missionCard(a, d);
      case 'birthday': return birthdayCard(a, d);
      case 'tour': return tourCard(a, d);
      case 'suggestions': return suggCard(a, d);
      case 'walk': return walkCard(a, d);
      default: return stdCard(a, d);
    }
  }
  const doneBtn = (a) => `<button type="button" class="done-btn" data-action="done" data-id="${a.id}" aria-pressed="${done.has(a.id)}" aria-label="סימון ${esc(a.title)} כבוצע">${ic('check')}</button>`;
  function actHead(a, o = {}) {
    return `<div class="act-head"><span class="act-ic">${ic(a.icon || 'map-pin')}</span><div><h3>${rich(a.title)}</h3>${a.subtitle ? `<p class="sub">${rich(a.subtitle)}</p>` : ''}<div class="badges" data-badges="${a.id}"></div></div>${o.noDone ? '' : doneBtn(a)}</div>`;
  }
  const actShare = (a, d) => waBtn(`${a.title} · יום ${d.dow} ${d.dateLabel} · ${T.meta.title}`, 'a-' + a.id);
  function actActions(a, d) {
    const p = a.place ? T.places[a.place] : null;
    const b = [];
    if (p) b.push(`<a class="btn btn-primary btn-sm" href="${gNav(p.nav)}" ${ext}>${ic('navigation')}ניווט בגוגל מפות</a>`);
    if (a.walkFrom && p) {
      const f = T.places[a.walkFrom];
      b.push(`<a class="btn btn-ghost btn-sm" href="${gDir(f.nav, p.nav, 'walking')}" ${ext}>${ic('footprints')}הליכה מ${rich(f.he)}, כ-${walkMin(f, p)} דק׳</a>`);
    }
    if (a.search) b.push(`<a class="btn btn-ghost btn-sm" href="${gSearch(a.search.q)}" ${ext}>${ic('utensils')}${esc(a.search.label)}</a>`);
    if (p && p.url) b.push(`<a class="btn btn-ghost btn-sm" href="${esc(p.url)}" ${ext}>${ic('external-link')}לאתר הרשמי</a>`);
    (a.links || []).forEach((l) => b.push(`<a class="btn btn-soft btn-sm" href="#${l.hash}">${ic(l.icon || 'arrow-left')}${esc(l.label)}</a>`));
    if (p) b.push(`<a class="btn btn-soft btn-sm" href="#map" data-focus-place="${a.place}">${ic('map-pin')}במפה</a>`);
    b.push(actShare(a, d));
    return `<div class="act-actions">${b.join('')}</div>`;
  }
  function stdCard(a, d) {
    const memo = a.kind === 'memorial';
    const facts = a.facts && a.facts.length ? `<ul class="facts">${a.facts.map((f) => `<li>${ic('info')}<span>${rich(f)}</span></li>`).join('')}</ul>` : '';
    const steps = a.steps ? `<ol class="steps">${a.steps.map((s) => `<li>${rich(s)}</li>`).join('')}</ol>` : '';
    const quote = a.quoteDe ? `<p class="quote"><span class="de" lang="de">„${esc(a.quoteDe)}“</span><span class="he">${esc(a.quoteHe)}</span></p>` : '';
    return `<article class="card act ${memo ? 'memorial' : ''} ${done.has(a.id) ? 'is-done' : ''}" id="act-${a.id}" style="--c:${d.color}">
      ${actHead(a)}
      ${a.text ? `<p class="act-text">${rich(a.text)}</p>` : ''}${quote}${a.text2 ? `<p class="act-text">${rich(a.text2)}</p>` : ''}
      ${a.u2 ? u2pill(a.u2) : ''}${steps}${facts}
      ${a.update ? updateBlock(a.update) : ''}
      ${thumbs(a.imgs, d.color, a.icon, memo ? 'memo' : '')}
      ${a.note ? `<div class="note">${ic('heart')}<span>${rich(a.note)}</span></div>` : ''}
      ${actActions(a, d)}
    </article>`;
  }
  function missionCard(a, d) {
    const ok = done.has(a.id);
    return `<article class="card act mission ${ok ? 'is-done' : ''}" id="act-${a.id}" style="--c:${d.color}">
      ${actHead(a, { noDone: true })}
      <p class="big">${rich(a.text)}</p>
      <div class="mission-cta"><button class="btn btn-gold" type="button" data-action="marzipan">${ic('gift')}המרציפן נרכש!</button></div>
      <div class="mission-ok" role="status">${ic('circle-check')}<span>אבי מרוצה. אפשר להמשיך בטיול!</span></div>
      ${ok ? '<button class="linkish" type="button" data-action="marzipan-undo">רגע, עוד לא קנינו</button>' : ''}
    </article>`;
  }
  function birthdayCard(a, d) {
    const u = T.updates.fridayDinner || {};
    const extra = [];
    if (u.address) extra.push(`<a class="btn btn-ghost btn-sm" href="${gNav(u.address)}" ${ext}>${ic('navigation')}ניווט למסעדה</a>`);
    if (u.link) extra.push(`<a class="btn btn-ghost btn-sm" href="${esc(u.link)}" ${ext}>${ic('external-link')}אתר המסעדה</a>`);
    return `<article class="card act bday ${done.has(a.id) ? 'is-done' : ''}" id="act-${a.id}" style="--c:${d.color}">
      <div class="bday-inner">
        <div class="bday-logo" data-logo="240">${logoHTML(240)}</div>
        <div class="bday-copy">
          <span class="bday-kicker">${ic('party-popper')} ארוחת ערב חגיגית · יום הולדת 50!</span>
          <h3>הפלז'ון חוגג 50!</h3>
          <span class="slogan">${esc(T.meta.slogan)}</span>
          <div class="lines"><p>50 שנה של איכות, ניסיון וצלייה מושלמת.</p><p><b>הערב כולנו מרימים כוסית לכבוד הפלז'ון!</b></p></div>
          ${tbdGrid([['מסעדה', u.restaurant], ['שעה', u.time]].concat(u.address ? [['כתובת', u.address]] : []))}
          <span class="bday-note">${ic('calendar-check')} חשוב: ארוחת יום ההולדת מתקיימת ביום שישי ולא בשבת.</span>
          <div class="act-actions"><button class="btn btn-primary" type="button" data-action="cheers">${ic('wine')}מרימים כוסית</button>${extra.join('')}<button type="button" class="btn btn-ghost btn-sm" data-action="done" data-id="${a.id}" aria-pressed="${done.has(a.id)}">${ic('check')}חגגנו!</button>${actShare(a, d)}</div>
        </div>
      </div>
    </article>`;
  }
  function tourCard(a, d) {
    const t = T.tour, u = T.updates.tour || {};
    return `<article class="card act tour ${done.has(a.id) ? 'is-done' : ''}" id="act-${a.id}" style="--c:${d.color}">
      <div class="tour-media">${a.imgs.map((k, i) => thumbBtn(k, a.imgs, i, d.color, 'utensils')).join('')}</div>
      <div class="tour-body">
        <span class="tour-kicker">${ic('star')} גולת הכותרת של השבת</span>
        ${actHead(a)}
        <p class="act-text">היום נכיר את ברלין דרך האוכל שלה. סיור קולינרי מודרך עם טעימות, סיפורים מקומיים והיכרות עם התרבות והחיים בעיר מזווית קצת אחרת.</p>
        <ul class="facts">${t.facts.map((f) => `<li>${ic(f.icon)}<span>${rich(f.text)}</span></li>`).join('')}</ul>
        <div class="note">${ic('info')}<span>${rich(t.schedule)}</span></div>
        ${tbdGrid([['שעת התחלה', u.startTime], ['נקודת מפגש', u.meetingPoint]])}
        <div class="act-actions"><a class="btn btn-primary" href="${esc(t.url)}" ${ext}>${ic('external-link')}למידע נוסף על הסיור הקולינרי</a><a class="btn btn-ghost btn-sm" href="${esc(t.meetingMap)}" ${ext}>${ic('map-pin')}נקודת המפגש לפי האתר</a>${actShare(a, d)}</div>
        <p class="atm">התמונות הן תמונות אווירה מוויקישיתוף, לא של תחנות הסיור. פרטי הטעימות עצמם יתגלו רק בסיור.</p>
      </div>
    </article>`;
  }
  function suggCard(a, d) {
    const route = ['reichstag', 'brandenburg', 'holocaust'].map((k) => T.places[k].nav);
    return `<article class="card act ${done.has(a.id) ? 'is-done' : ''}" id="act-${a.id}" style="--c:${d.color}">
      ${actHead(a)}<p class="act-text">${rich(a.text)}</p>
      <span class="only-reco">${ic('info')} המלצות בלבד, לא מסלול מחייב</span>
      <div class="sugg-grid">${a.suggestions.map((k) => suggItem(k, d)).join('')}</div>
      <div class="act-actions"><a class="btn btn-ghost btn-sm" href="${gDir(route[0], route[2], 'walking', [route[1]])}" ${ext}>${ic('footprints')}הליכה: הרייכסטאג, השער והאנדרטה</a>${actShare(a, d)}</div>
    </article>`;
  }
  function suggItem(k, d) {
    const s = T.suggestions[k];
    const p = s.place ? T.places[s.place] : null;
    const fid = 'fav-' + k;
    const nav = p
      ? `<a class="btn btn-primary btn-sm" href="${gNav(p.nav)}" ${ext}>${ic('navigation')}ניווט</a>${p.url ? `<a class="btn btn-ghost btn-sm" href="${esc(p.url)}" ${ext}>${ic('external-link')}אתר</a>` : ''}<a class="btn btn-soft btn-sm" href="#map" data-focus-place="${s.place}">${ic('map-pin')}במפה</a>`
      : `<a class="btn btn-primary btn-sm" href="${gSearch(s.search)}" ${ext}>${ic('coffee')}בתי קפה בסביבה</a>`;
    return `<div class="card sugg">${thumbBtn(s.img, [s.img], 0, d.color, p ? p.icon : 'coffee')}<div class="sugg-body"><h4><span>${rich(s.title)}</span><button class="fav-btn" type="button" data-action="fav" data-id="${fid}" aria-pressed="${favs.has(fid)}" aria-label="מעניין אותי: ${esc(s.title)}">${ic('heart')}</button></h4><p>${rich(s.text)}</p><div class="btn-row">${nav}</div></div></div>`;
  }
  function walkCard(a, d) {
    const st = a.stops.map((k) => T.places[k]);
    const full = gDir(st[0].nav, st[st.length - 1].nav, 'walking', st.slice(1, -1).map((p) => p.nav));
    return `<article class="card act ${done.has(a.id) ? 'is-done' : ''}" id="act-${a.id}" style="--c:${d.color}">
      ${actHead(a)}<p class="act-text">${rich(a.text)}</p>
      <div class="walk-grid">
        <div class="walk-map" id="walkMap" role="region" aria-label="מפת מסלול ההליכה באי המוזיאונים"></div>
        <ol class="stops">${a.stops.map((k, i) => {
          const p = T.places[k];
          return `<li class="stop">${thumbBtn(p.img, [p.img], 0, d.color, p.icon)}<div><h4><span class="n">${i + 1}</span><span>${rich(a.stopTitle[k])}</span></h4><p>${rich(a.stopText[k])}</p><div class="btn-row"><button class="btn btn-soft btn-sm" type="button" data-action="walk-focus" data-place="${k}">${ic('map-pin')}הצג במפה</button><a class="btn btn-ghost btn-sm" href="${gNav(p.nav, 'walking')}" ${ext}>${ic('navigation')}ניווט</a></div></div></li>`;
        }).join('')}</ol>
      </div>
      <div class="act-actions"><a class="btn btn-primary" href="${full}" ${ext}>${ic('footprints')}מסלול ההליכה המלא בגוגל מפות</a><a class="btn btn-ghost btn-sm" href="${gDir('Arkonaplatz 1, 10435 Berlin', 'Bode-Museum, Am Kupfergraben, Berlin', 'transit')}" ${ext}>${ic('train-front')}איך מגיעים מ-Arkonaplatz</a>${actShare(a, d)}</div>
    </article>`;
  }

  function vDay(id) {
    const d = dayById(id);
    const i = T.days.indexOf(d);
    const prev = T.days[i - 1], next = T.days[i + 1];
    const p = dayProgress(d);
    const isToday = todayDayId() === d.id;
    const gal = d.gallery ? `<section class="section"><div class="sec-head"><h2>${d.id === 'thu' ? 'ברלין בלילה ושדה התעופה' : 'תמונות מהיום'}</h2>${d.id === 'thu' ? '<p>תמונות של המלון עצמו נמצאות באתר הרשמי שלו.</p>' : ''}</div>${thumbs(d.gallery, d.color, 'camera', 'n3')}</section>` : '';
    return `
    <nav class="daytabs" aria-label="ימי הטיול">${T.days.map((x) => `<a href="#day-${x.id}" class="${x.id === d.id ? 'on' : ''}" style="--c:${x.color}"><span class="dot"></span>${x.dow} ${x.dateLabel.replace('.2027', '')}</a>`).join('')}<a href="#itinerary">${ic('route')} כל המסלול</a></nav>
    <section class="day-hero" style="--c:${d.color}">${ph(d.cover, { color: d.color, icon: 'camera', eager: true })}
      <div class="dh-copy"><span class="chip">${ic('calendar-days')} יום ${d.dow} | ${d.dateLabel}</span><h1>${rich(d.title)}</h1><p>${rich(d.intro || d.summary)}</p>
      <div class="dh-actions">${waBtn(`${d.card} · ${T.meta.title}`, 'day-' + d.id, 'שיתוף היום בוואטסאפ')}<a class="btn btn-ghost btn-sm" href="#map" data-filter-day="${d.id}">${ic('map')}היום הזה במפה</a>${isToday ? `<span class="chip chip-gold">${ic('sparkles')} זה היום!</span>` : ''}</div></div>
    </section>
    <div class="card day-bar" style="--c:${d.color}">
      <div class="progress-card"><div class="progress-top"><span>ההתקדמות היום</span><span data-prog-text="${d.id}">${p.n} מתוך ${p.total}</span></div><div class="bar" data-prog-bar="${d.id}"><i style="width:${p.pct}%"></i></div></div>
      <div class="day-switch">${prev ? `<a class="btn btn-ghost btn-sm" href="#day-${prev.id}">${ic('chevron-right')}יום ${prev.dow}</a>` : ''}${next ? `<a class="btn btn-ghost btn-sm" href="#day-${next.id}">יום ${next.dow}${ic('chevron-left')}</a>` : ''}</div>
    </div>
    ${d.note ? `<div class="note section" style="margin-top:16px">${ic('moon')}<span>${rich(d.note)}</span></div>` : ''}
    <ol class="timeline" style="--c:${d.color}">${d.activities.map((a) => tlItem(a, d)).join('')}</ol>
    ${d.notes ? `<div class="day-notes">${d.notes.map((n) => `<div class="note warn">${ic('triangle-alert')}<span>${rich(n)}</span></div>`).join('')}</div>` : ''}
    ${gal}
    <div class="next-day">${prev ? `<a class="btn btn-ghost" href="#day-${prev.id}">${ic('chevron-right')}ליום ${prev.dow}</a>` : '<span></span>'}${next ? `<a class="btn btn-primary" href="#day-${next.id}">ליום ${next.dow}: ${rich(next.title)}${ic('chevron-left')}</a>` : `<a class="btn btn-primary" href="#itinerary">לסיכום המסלול${ic('chevron-left')}</a>`}</div>`;
  }

  function vFlights() {
    const plane = reduceMotion()
      ? `<g transform="translate(400 46) rotate(-135)"><g transform="translate(-14 -14) scale(1.15)" class="fr-plane"><use href="#i-plane" width="24" height="24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></g>`
      : `<g class="fr-plane"><g transform="rotate(45) translate(-14 -14) scale(1.15)"><use href="#i-plane" width="24" height="24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><animateMotion dur="7s" repeatCount="indefinite" rotate="auto"><mpath href="#frPath"/></animateMotion></g>`;
    const pass = (f) => `<article class="pass" aria-label="${f.label}">
      <div class="pass-main">
        <div class="pass-top"><span class="airline"><span class="tail">${ic('plane')}</span><span>${f.airline} · <bdi>EL AL</bdi></span></span><span class="pass-kind">${f.label} · ${f.date}</span></div>
        <div class="pass-route">
          <div class="pass-pt from"><span class="pass-code">${f.from.code}</span><span class="pass-city">${f.from.city}</span><span class="pass-time">${f.from.time}<small>המראה</small></span></div>
          <div class="pass-mid"><span>${f.duration}</span><span class="line"></span>${ic('plane')}<span>טיסה ישירה</span></div>
          <div class="pass-pt to"><span class="pass-code">${f.to.code}</span><span class="pass-city">${f.to.city}</span><span class="pass-time">${f.to.time}<small>נחיתה${f.to.note ? ' · ' + f.to.note : ''}</small></span></div>
        </div>
        <div class="pass-meta"><div class="pm"><small>מספר טיסה</small><b class="num">${f.number}</b></div><div class="pm"><small>תאריך</small><b>${f.date.split(', ')[1]}</b></div><div class="pm"><small>משך הטיסה</small><b>${f.duration}</b></div></div>
      </div>
      <div class="pass-stub"><span class="stub-no">${f.number}</span><span class="stub-route">${f.from.code} – ${f.to.code}</span><span class="barcode" aria-hidden="true"></span></div>
    </article>`;
    return `
    <header class="page-head"><h1>הטיסות שלנו</h1><p class="lead">אל על, טיסות ישירות הלוך וחזור. כל השעות לפי שעון מקומי.</p></header>
    <div class="card pad flight-route"><svg viewBox="0 0 800 210" role="img" aria-label="מסלול הטיסה מתל אביב לברלין">
      <path id="frPath" class="fr-path" d="M690 160 C 560 0, 260 0, 110 112"/>
      <circle class="fr-dot" cx="690" cy="160" r="10"/><circle class="fr-dot" cx="110" cy="112" r="10"/>
      <text x="690" y="204" text-anchor="middle" class="fr-label">TLV</text><text x="742" y="150" text-anchor="middle" class="fr-sub">תל אביב</text>
      <text x="110" y="156" text-anchor="middle" class="fr-label">BER</text><text x="110" y="196" text-anchor="middle" class="fr-sub">ברלין</text>
      ${plane}
    </svg></div>
    <div class="passes section">${T.flights.map(pass).join('')}</div>
    <div class="section" style="display:grid;gap:10px">
      <div class="note warn">${ic('triangle-alert')}<span>שעות הטיסות כפופות לאימות מול כרטיסי הטיסה.</span></div>
      <div class="note">${ic('clock')}<span>צ׳ק אין אונליין נפתח 24 שעות לפני ההמראה ונסגר 3 שעות לפניה (לפי אתר אל על). כרגע אל על מציינת שצ׳ק אין אונליין זמין רק לטיסות שיוצאות מתל אביב, כך שבחזור מברלין כנראה נעשה צ׳ק אין בשדה.</span></div>
      <div class="note">${ic('globe')}<span>בינואר ישראל מקדימה את ברלין בשעה אחת. ההמראה ב-16:45 שעון ישראל, הנחיתה ב-20:15 שעון ברלין.</span></div>
      <div class="btn-row"><a class="btn btn-primary" href="${esc(T.airlineLinks.checkin)}" ${ext}>${ic('ticket')}לצ׳ק אין באתר אל על</a><a class="btn btn-ghost" href="${esc(T.airlineLinks.site)}" ${ext}>${ic('external-link')}לאתר אל על</a>${waBtn('הטיסות שלנו לברלין · ' + T.meta.title, 'flights', 'שיתוף')}</div>
    </div>`;
  }

  function vHotel() {
    const h = T.hotel, hp = T.places.hotel;
    const st = h.stations.map((s) => {
      const p = s.place ? T.places[s.place] : null;
      return `<li class="station"><span class="st-ic act-ic" style="--c:var(--bord)">${ic('train-front')}</span><div><b dir="ltr" style="display:block;text-align:right">${esc(s.name)}</b><small class="muted">${rich(s.note)}</small></div><div style="display:grid;gap:4px;justify-items:end"><span class="lines">${s.lines.map((l) => `<span class="ln ${l}">${l}</span>`).join('')}</span>${p ? `<span class="walkt">${ic('footprints')} כ-${walkMin(hp, p)} דק׳ הליכה</span>` : ''}</div></li>`;
    }).join('');
    const near = ['kadewe', 'kudamm', 'zoo'].map((k) => `<span class="chip">${ic(T.places[k].icon)} ${rich(T.places[k].he)} · כ-${walkMin(hp, T.places[k])} דק׳</span>`).join('');
    return `
    <header class="page-head"><h1>המלון שלנו</h1><p class="lead">${rich(h.text)}</p></header>
    <div class="hotel-top">
      <div class="card pad hotel-card">
        <span class="chip chip-gold">${ic('hotel')} ${h.nights} לילות · 4 מבוגרים</span>
        <h2 class="hotel-name">${esc(h.name)}</h2>
        <div class="addr">${ic('map-pin')}<b>${esc(h.address)}</b><button class="btn btn-soft btn-sm" type="button" data-action="copy" data-text="${esc(h.name + ', ' + h.address)}">${ic('copy')}העתקת הכתובת</button></div>
        <div class="facts-grid"><div class="pm"><small>כניסה</small><b>${h.checkin.date}</b><small>${esc(h.checkin.note)}</small></div><div class="pm"><small>עזיבה</small><b>${h.checkout.date}</b><small>${esc(h.checkout.note)}</small></div><div class="pm"><small>טלפון המלון</small><b class="num">${esc(h.phone)}</b><small><a href="tel:${h.phone.replace(/\s/g, '')}">חיוג</a></small></div></div>
        <div class="btn-row"><a class="btn btn-primary" href="${gNav(hp.nav)}" ${ext}>${ic('navigation')}נווט חזרה למלון</a><a class="btn btn-ghost" href="${esc(h.url)}" ${ext}>${ic('external-link')}לאתר הרשמי של המלון</a>${waBtn('המלון שלנו בברלין: ' + h.name + ', ' + h.address, 'hotel')}</div>
        <div class="badges">${near}</div>
      </div>
      <div class="mini-map" id="hotelMap" role="region" aria-label="מפת סביבת המלון"></div>
    </div>
    <section class="section"><div class="sec-head"><h2>תחנות רכבת סמוכות</h2><p>זמני ההליכה הם הערכה לפי המרחק</p></div><ul class="stations">${st}</ul></section>
    <section class="section"><div class="sec-head"><h2>מה יש מסביב</h2><p>תמונות של המלון עצמו, החדרים והבריכה נמצאות <a href="${esc(h.url)}" ${ext}>באתר הרשמי של המלון</a>.</p></div>
      <div class="gallery">${['tauentzien', 'kadewe', 'kudamm', 'wittenberg'].map((k, i, arr) => thumbBtn(k, arr, i, 'var(--gold)', 'camera')).join('')}</div></section>`;
  }

  function vTransport() {
    const S = T.u2.stations;
    const keyNames = Object.keys(T.u2.key);
    const line = S.map(([name]) => {
      const k = T.u2.key[name];
      if (!k) return `<li><span class="dot"></span><span class="nm">${esc(name)}</span></li>`;
      return `<li class="key"><button type="button" class="u2-key ${name === 'Wittenbergplatz' ? 'on' : ''}" data-action="u2-station" data-name="${esc(name)}"><span class="dot"></span><span class="kt"><b>${esc(name)}</b><span>${esc(k.label)}</span></span><span class="kic">${ic(k.icon)}</span></button></li>`;
    }).join('');
    const opts = (sel) => keyNames.map((n) => `<option value="${esc(n)}" ${n === sel ? 'selected' : ''}>${esc(n)} · ${esc(T.u2.key[n].label)}</option>`).join('');
    return `
    <header class="page-head"><h1>תחבורה והתמצאות</h1><p class="lead">הקו האדום U2 הוא הקו שלנו. הוא עובר בתחנה שליד המלון ומגיע כמעט לכל המקומות של יום שישי וראשון.</p></header>
    <div class="tips">
      <div class="card tip">${ic('signpost')}<b>איך יודעים לאיזה כיוון לעלות?</b><span class="muted">על השלט ברציף כתוב שם התחנה האחרונה של הקו: <bdi>Pankow</bdi> למזרח, <bdi>Ruhleben</bdi> למערב.</span></div>
      <div class="card tip">${ic('info')}<b>תחנה עם שם חדש</b><span class="muted">התחנה של Mall of Berlin נקראת <bdi>Anton-Wilhelm-Amo-Straße</bdi>. עד אוגוסט 2025 קראו לה <bdi>Mohrenstraße</bdi>, ובשלטים ישנים עוד אפשר לראות את השם הקודם.</span></div>
      <div class="card tip">${ic('triangle-alert')}<b>לפני שיוצאים</b><span class="muted">כדאי להציץ בעמוד השיבושים של BVG. עבודות על הקווים מתפרסמות שם מראש.</span></div>
    </div>
    <div class="tr-grid section">
      <div class="card u2-card">
        <div class="u2-head"><span class="u2-badge">U2</span><div><b style="font-size:19px">הקו האדום U2</b><p class="small muted">לחצו על תחנה מודגשת כדי לראות מה יש לידה</p></div></div>
        <div class="u2-dir">${ic('arrow-up')} ממשיך מערבה, לכיוון <bdi>Ruhleben</bdi></div>
        <ol class="u2-line" aria-label="תחנות קו U2 מ-Zoologischer Garten עד Pankow">${line}</ol>
        <div class="u2-dir">${ic('flag')} תחנה סופית במזרח: <bdi>Pankow</bdi></div>
        <p class="small muted" style="margin-top:8px">סדר התחנות וזמני הנסיעה לפי אתר BVG.</p>
      </div>
      <div class="tr-side">
        <div class="card u2-panel" id="u2Panel" aria-live="polite">${u2Panel('Wittenbergplatz')}</div>
        <div class="card pad planner"><b style="font-size:18px">${ic('route')} מתכנן נסיעה ב-U2</b>
          <div class="planner-row"><div class="field"><label for="u2From">מתחנה</label><select id="u2From">${opts('Wittenbergplatz')}</select></div><button class="btn btn-soft btn-icon swap" type="button" data-action="u2-swap" aria-label="החלפת כיוון">${ic('arrow-left')}</button><div class="field"><label for="u2To">לתחנה</label><select id="u2To">${opts('Anton-Wilhelm-Amo-Straße')}</select></div></div>
          <div class="plan-out" id="u2Out">${planHTML('Wittenbergplatz', 'Anton-Wilhelm-Amo-Straße')}</div>
        </div>
      </div>
    </div>
    <section class="section"><div class="sec-head"><h2>קישורים רשמיים של BVG</h2><p>מפות, תכנון נסיעות ושיבושים</p></div>
      <div class="links">${T.u2.links.map((l) => `<a class="link-card" href="${esc(l.url)}" ${ext}>${ic(l.icon)}<span>${esc(l.label)}</span>${ic('external-link', 'ext')}</a>`).join('')}</div></section>`;
  }
  function u2Panel(name) {
    const k = T.u2.key[name];
    const r = u2Info('Wittenbergplatz', name);
    const from = name === 'Wittenbergplatz'
      ? `<span class="chip chip-gold">${ic('hotel')} תחנת הבית שלנו</span>`
      : `<span class="chip">${ic('signpost')} מ-<bdi>Wittenbergplatz</bdi>: ${r.stops} תחנות · כ-${r.mins} דק׳ · לכיוון <bdi>${esc(r.dir)}</bdi></span>`;
    return `<span class="chip chip-day" style="--c:var(--u2)">${ic(k.icon)} ${esc(k.label)}</span><h3>${esc(name)}</h3>${from}<p>${rich(k.text)}</p>
      <div class="btn-row">${k.places.map((p) => `<a class="btn btn-soft btn-sm" href="#map" data-focus-place="${p}">${ic('map-pin')}${rich(T.places[p].he)}</a>`).join('')}</div>
      <div class="btn-row"><a class="btn btn-ghost btn-sm" href="${gNav('U-Bahnhof ' + name + ', Berlin')}" ${ext}>${ic('navigation')}ניווט לתחנה</a></div>`;
  }
  function planHTML(a, b) {
    if (a === b) return 'בחרו שתי תחנות שונות.';
    const r = u2Info(a, b);
    return `<span class="u2-badge">U2</span> עולים ב-<b>${rich(a)}</b> לכיוון <b>${rich(r.dir)}</b>, ויורדים אחרי <b>${r.stops} תחנות</b> ב-<b>${rich(b)}</b>. כ-${r.mins} דקות נסיעה (זמן ממוצע לפי BVG).`;
  }

  function vMap() {
    const chips = [['all', 'הכל', 'var(--ink)'], ...T.days.map((d) => [d.id, `${d.dow} ${d.dateLabel.replace('.2027', '')}`, DAY_COLORS[d.id]]), ['hotel', 'המלון', DAY_COLORS.hotel]]
      .map(([k, l, c]) => `<button type="button" data-action="map-filter" data-day="${k}" aria-pressed="${k === 'all'}" style="--c:${c}">${k === 'all' ? ic('layers') : '<span class="dot"></span>'}${l}</button>`).join('');
    const groups = [...T.days.map((d) => [d.id, `יום ${d.dow}`, DAY_COLORS[d.id]]), ['hotel', 'המלון', DAY_COLORS.hotel]].map(([k, l, c]) => {
      const items = Object.entries(T.places).filter(([, p]) => p.day === k);
      return `<div class="pl-group" style="--c:${c}"><h3><span class="sw"></span>${l}</h3>${items.map(([key, p]) => `<div class="pl-item"><div><b>${esc(p.name)}</b><small>${rich(p.he)}</small></div><div class="btn-row"><button class="btn btn-soft btn-sm" type="button" data-action="map-focus" data-place="${key}">${ic('map-pin')}הצג</button><a class="btn btn-ghost btn-sm btn-icon" href="${gNav(p.nav)}" ${ext} aria-label="ניווט אל ${esc(p.name)}">${ic('navigation')}</a></div></div>`).join('')}</div>`;
    }).join('');
    return `
    <header class="page-head"><h1>מפת הטיול</h1><p class="lead">כל המקומות של הטיול והמלון. אפשר לסנן לפי יום וללחוץ על סימון כדי לראות פרטים ולנווט.</p></header>
    <div class="filters" role="group" aria-label="סינון לפי יום">${chips}</div>
    <div class="map-box"><div class="map-el" id="mapEl" role="region" aria-label="מפה אינטראקטיבית של מוקדי הטיול"></div>
      <div class="map-tools"><button class="btn btn-ghost btn-sm" type="button" data-action="locate">${ic('locate-fixed')}המיקום שלי</button></div></div>
    <div class="legend">${[...T.days.map((d) => [`יום ${d.dow}`, DAY_COLORS[d.id]]), ['המלון', DAY_COLORS.hotel]].map(([l, c]) => `<span style="--c:${c}"><span class="sw"></span>${l}</span>`).join('')}<span><span class="ln-walk"></span>קו הליכה משוער (לניווט מדויק: גוגל מפות)</span><span><span class="ln-drive"></span>הסעה</span></div>
    <section class="section"><div class="sec-head"><h2>כל המקומות</h2></div><div class="places-list">${groups}</div></section>
    <p class="small muted section">נתוני המפה: © תורמי OpenStreetMap. המיקומים אומתו מול ויקיפדיה, ויקישיתוף ואתרי המקומות.</p>`;
  }

  function vTodo() {
    const n = T.todos.filter((t) => todos.has(t.id)).length;
    return `
    <header class="page-head"><h1>מה עוד נשאר לסגור?</h1><p class="lead">רשימת המשימות הפתוחות לפני הטיול. מסמנים כאן כשמשהו נסגר. הסימון נשמר במכשיר הזה בלבד.</p></header>
    <div class="card pad progress-card"><div class="progress-top"><span>${ic('list-checks')} נסגרו</span><span id="todoCount">${n} מתוך ${T.todos.length}</span></div><div class="bar" id="todoBar"><i style="width:${Math.round((n / T.todos.length) * 100)}%"></i></div></div>
    <ul class="todo-list section">${T.todos.map((t) => {
      const d = dayById(t.day);
      return `<li><label class="todo"><input type="checkbox" data-todo="${t.id}" ${todos.has(t.id) ? 'checked' : ''}><span class="box">${ic('check')}</span><span class="tx">${esc(t.text)}</span><span class="chip chip-day" style="--c:${d.color}">יום ${d.dow}</span></label></li>`;
    }).join('')}</ul>
    <div class="note section">${ic('info')}<span>שום הזמנה לא מוצגת באתר כמאושרת עד שמעדכנים אותה. פרטי מסעדות, שעות והסעות מעדכנים בקובץ <bdi>itinerary.js</bdi>, בחלק "עדכונים שוטפים".</span></div>`;
  }

  function vCredits() {
    const imgs = Object.values(T.images).map((im) => `<li><b>${rich(im.cap)}</b>צילום: ${esc(im.author || 'צלם/ת ויקישיתוף')}${im.license ? ' · ' + esc(im.license) : ' · רישיון חופשי'} · <a href="${esc(im.page)}" ${ext}>דף הקובץ והרישיון המלא</a></li>`).join('');
    const src = [
      ['מפות', 'OpenStreetMap ותורמיו (ODbL), ספריית Leaflet', 'https://www.openstreetmap.org/copyright'],
      ['מזג אוויר', 'Open-Meteo (CC BY 4.0)', 'https://open-meteo.com'],
      ['קו U2', 'BVG, סדר תחנות וזמני נסיעה', 'https://www.bvg.de/de/verbindungen/linienuebersicht/u2'],
      ['שווקים, KaDeWe, Mall of Berlin', 'berlin.de', 'https://www.berlin.de'],
      ['הסיור הקולינרי', 'Amir in Berlin', T.tour.url],
      ['שלט הזיכרון', 'הסוכנות הפדרלית לחינוך אזרחי (bpb)', 'https://www.bpb.de/themen/holocaust/erinnerungsorte/503397/mahntafeln-kaiser-wilhelm-platz-und-wittenbergplatz/'],
      ['גופן', 'Heebo (SIL Open Font License)', 'https://fonts.google.com/specimen/Heebo'],
      ['אייקונים', 'Lucide (ISC)', 'https://lucide.dev']
    ].map(([t, s, u]) => `<li><b>${esc(t)}</b>${rich(s)} · <a href="${esc(u)}" ${ext}>קישור</a></li>`).join('');
    return `
    <header class="page-head"><h1>קרדיטים ומקורות</h1><p class="lead">כל תמונות ברלין באתר מגיעות מוויקישיתוף (Wikimedia Commons) ברישיונות חופשיים. התמונות מוקטנות לתצוגה, ולכל אחת יש קישור לדף הקובץ עם שם הצלם והרישיון המלא.</p></header>
    <section><div class="sec-head"><h2>תמונות</h2></div><ul class="credits">${imgs}</ul></section>
    <section class="section"><div class="sec-head"><h2>מקורות מידע וכלים</h2></div><ul class="credits">${src}</ul></section>`;
  }

  /* ---------- maps (Leaflet + OpenStreetMap) ---------- */
  const maps = [];
  let mapState = null;
  let walkState = null;
  let pendingFocus = null;
  let pendingFilter = null;
  function cleanupMaps() {
    while (maps.length) { try { maps.pop().remove(); } catch (e) { /* ignore */ } }
    mapState = null; walkState = null;
  }
  function baseMap(el, opts = {}) {
    if (!el) return null;
    if (!window.L) { el.innerHTML = `<div class="note" style="margin:12px">${ic('triangle-alert')}<span>רכיב המפה לא נטען. נסו לרענן את הדף.</span></div>`; return null; }
    el.setAttribute('dir', 'ltr');
    const map = window.L.map(el, Object.assign({ scrollWheelZoom: false, zoomControl: true }, opts));
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
    const tiles = window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
    const note = document.createElement('div');
    note.className = 'map-note';
    note.setAttribute('dir', 'rtl');
    note.textContent = 'מפת הרקע לא נטענה (אין חיבור לאינטרנט, או שזו תצוגה מקדימה). הסימונים והמסלולים מוצגים בכל זאת.';
    el.appendChild(note);
    let ok = 0, bad = 0;
    tiles.on('tileload', () => { ok++; el.classList.remove('tiles-failed'); });
    tiles.on('tileerror', () => { bad++; if (!ok && bad >= 2) el.classList.add('tiles-failed'); });
    maps.push(map);
    return map;
  }
  function pinIcon(color, icon, num, big) {
    const s = big ? 40 : 34;
    return window.L.divIcon({ className: 'pin-wrap', html: `<span class="pin ${big ? 'hotel' : ''}" style="--c:${color}">${num ? `<b>${num}</b>` : ic(icon)}</span>`, iconSize: [s, s], iconAnchor: [s / 2, Math.round(s * 1.2)], popupAnchor: [0, -Math.round(s * 1.1)] });
  }
  function popupHTML(k) {
    const p = T.places[k];
    const d = dayById(p.day);
    const label = p.day === 'hotel' ? 'המלון שלנו' : `יום ${d.dow} · ${d.dateLabel}`;
    return `<div class="pop">${p.img ? ph(p.img, { color: DAY_COLORS[p.day], icon: p.icon, label: p.he }) : ''}<h4>${esc(p.name)}</h4><div class="he">${rich(p.he)}</div><p>${rich(p.text)}</p><span class="chip chip-day" style="--c:${DAY_COLORS[p.day]}">${ic('calendar-days')} ${label}</span><div class="btn-row" style="margin-top:8px"><a class="btn btn-primary" href="${gNav(p.nav)}" ${ext}>${ic('navigation')}ניווט</a>${p.url ? `<a class="btn btn-ghost" href="${esc(p.url)}" ${ext}>${ic('external-link')}אתר רשמי</a>` : ''}</div></div>`;
  }
  function initMainMap() {
    const el = $('#mapEl');
    const map = baseMap(el);
    if (!map) return;
    const L = window.L;
    const groups = {}, markers = {};
    Object.entries(T.places).forEach(([k, p]) => {
      const g = groups[p.day] || (groups[p.day] = L.layerGroup().addTo(map));
      const m = L.marker([p.lat, p.lng], { icon: pinIcon(DAY_COLORS[p.day], p.icon, null, p.day === 'hotel'), title: p.name, alt: p.he, riseOnHover: true, zIndexOffset: p.day === 'hotel' ? 500 : 0 });
      m.bindPopup(popupHTML(k), { maxWidth: 260, minWidth: 230, autoPanPadding: [30, 30] });
      m.addTo(g);
      markers[k] = m;
    });
    T.routes.forEach((r) => {
      const g = groups[r.day] || (groups[r.day] = L.layerGroup().addTo(map));
      L.polyline(r.stops.map((s) => [T.places[s].lat, T.places[s].lng]), { color: DAY_COLORS[r.day], weight: r.kind === 'drive' ? 3 : 4, opacity: 0.85, dashArray: r.kind === 'drive' ? '2 8' : '9 9', lineCap: 'round' }).bindTooltip(r.label, { sticky: true, direction: 'top' }).addTo(g);
    });
    mapState = { map, groups, markers, filter: 'all' };
    if (pendingFocus) { const k = pendingFocus; pendingFocus = null; applyFilter('all', false); focusPlace(k); }
    else if (pendingFilter) { const f = pendingFilter; pendingFilter = null; applyFilter(f, false); }
    else applyFilter('all', false);
  }
  function applyFilter(day, animate = true) {
    if (!mapState) return;
    const { map, groups } = mapState;
    mapState.filter = day;
    Object.entries(groups).forEach(([k, g]) => {
      const show = day === 'all' || k === day || k === 'hotel';
      if (show) g.addTo(map); else g.remove();
    });
    $$('[data-action="map-filter"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.day === day)));
    if (day === 'hotel') { const h = T.places.hotel; map.setView([h.lat, h.lng], 16, { animate }); return; }
    const keys = Object.keys(T.places).filter((k) => {
      const p = T.places[k];
      if (day === 'all') return k !== 'ber';
      return p.day === day || (day === 'thu' && k === 'hotel');
    });
    const b = window.L.latLngBounds(keys.map((k) => [T.places[k].lat, T.places[k].lng]));
    map.fitBounds(b, { padding: [46, 46], animate, maxZoom: 16 });
  }
  function focusPlace(k) {
    if (!mapState || !T.places[k]) return;
    const p = T.places[k];
    if (mapState.filter !== 'all' && mapState.filter !== p.day && p.day !== 'hotel') applyFilter('all', false);
    mapState.map.setView([p.lat, p.lng], 16, { animate: !reduceMotion() });
    setTimeout(() => mapState && mapState.markers[k] && mapState.markers[k].openPopup(), 250);
    const box = $('.map-box');
    if (box) box.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
  }
  function locateMe() {
    if (!mapState) return;
    const map = mapState.map;
    map.once('locationfound', (e) => {
      if (mapState.me) mapState.me.remove();
      mapState.me = window.L.marker(e.latlng, { icon: window.L.divIcon({ className: 'pin-wrap', html: '<span class="me-dot"></span>', iconSize: [16, 16], iconAnchor: [8, 8] }) }).addTo(map).bindTooltip('אתם כאן');
    });
    map.once('locationerror', () => toast('לא הצלחנו לאתר את המיקום. בדקו שהרשאת המיקום פעילה בדפדפן.'));
    map.locate({ setView: true, maxZoom: 16, timeout: 10000 });
  }
  function initHotelMap() {
    const map = baseMap($('#hotelMap'));
    if (!map) return;
    const L = window.L;
    const keys = ['hotel', 'kadewe', 'wittenberg', 'kudamm', 'zoo'];
    keys.forEach((k) => {
      const p = T.places[k];
      L.marker([p.lat, p.lng], { icon: pinIcon(k === 'hotel' ? DAY_COLORS.hotel : DAY_COLORS.fri, p.icon, null, k === 'hotel'), title: p.name, zIndexOffset: k === 'hotel' ? 500 : 0 }).bindPopup(popupHTML(k), { maxWidth: 260, minWidth: 230 }).addTo(map);
    });
    map.fitBounds(L.latLngBounds(keys.map((k) => [T.places[k].lat, T.places[k].lng])), { padding: [36, 36] });
  }
  function initWalkMap() {
    const el = $('#walkMap');
    if (!el) return;
    const a = dayById('sun').activities.find((x) => x.kind === 'walk');
    const map = baseMap(el);
    if (!map) return;
    const L = window.L;
    const pts = a.stops.map((k) => [T.places[k].lat, T.places[k].lng]);
    const markers = {};
    a.stops.forEach((k, i) => { markers[k] = L.marker(pts[i], { icon: pinIcon(DAY_COLORS.sun, null, i + 1), title: T.places[k].name }).bindPopup(popupHTML(k), { maxWidth: 260, minWidth: 230 }).addTo(map); });
    L.polyline(pts, { color: DAY_COLORS.sun, weight: 4, dashArray: '9 9', lineCap: 'round' }).bindTooltip('מסלול הליכה משוער', { sticky: true }).addTo(map);
    map.fitBounds(L.latLngBounds(pts), { padding: [34, 34] });
    walkState = { map, markers };
  }

  /* ---------- router ---------- */
  const TITLES = { home: 'דף הבית', itinerary: 'מסלול הטיול', flights: 'הטיסות שלנו', hotel: 'המלון שלנו', transport: 'תחבורה והתמצאות', map: 'מפת הטיול', todo: 'מה עוד נשאר לסגור?', credits: 'קרדיטים ומקורות' };
  const VIEWS = { home: vHome, itinerary: vItinerary, flights: vFlights, hotel: vHotel, transport: vTransport, map: vMap, todo: vTodo, credits: vCredits };
  let current = { view: 'home', arg: null };
  let firstRender = true;
  function parseHash() {
    const h = decodeURIComponent(location.hash.replace(/^#/, '')) || 'home';
    if (VIEWS[h]) return { view: h };
    if (h.startsWith('day-') && dayById(h.slice(4))) return { view: 'day', arg: h.slice(4) };
    if (h.startsWith('a-')) { const x = actById(h.slice(2)); if (x) return { view: 'day', arg: x.d.id, focus: x.a.id }; }
    return { view: 'home' };
  }
  function render() {
    cleanupMaps();
    const r = parseHash();
    current = r;
    view.innerHTML = r.view === 'day' ? vDay(r.arg) : VIEWS[r.view]();
    view.classList.remove('enter');
    if (!reduceMotion()) { void view.offsetWidth; view.classList.add('enter'); }
    const navKey = r.view === 'day' ? 'itinerary' : r.view;
    $$('[data-nav]').forEach((a) => { const on = a.dataset.nav === navKey; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const d = r.view === 'day' ? dayById(r.arg) : null;
    document.title = `${d ? `יום ${d.dow} · ${d.title}` : TITLES[r.view]} · ${T.meta.title}`;
    const share = $('[data-share-view]');
    if (share) share.href = d ? waHref(`${d.card} · ${T.meta.title}`, 'day-' + d.id) : waHref(`${T.meta.title} · ${T.meta.dates}`, r.view === 'home' ? '' : r.view);
    afterRender(r);
    if (r.focus) {
      const el = document.getElementById('act-' + r.focus);
      if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); }
    } else if (!firstRender) {
      window.scrollTo(0, 0);
      const main = document.getElementById('main');
      if (main) main.focus({ preventScroll: true });
    }
    firstRender = false;
  }
  function go(hash) { if (location.hash === '#' + hash) render(); else location.hash = hash; }
  function afterRender(r) {
    if (r.view === 'home') { updateClocks(); updateCountdown(); loadWeather(); }
    if (r.view === 'day') {
      markNow(dayById(r.arg));
      if (r.arg === 'sun') initWalkMap();
      const tab = $('.daytabs a.on');
      if (tab && tab.scrollIntoView) tab.scrollIntoView({ inline: 'center', block: 'nearest' });
    }
    if (r.view === 'hotel') initHotelMap();
    if (r.view === 'map') initMainMap();
    if (r.view === 'transport') {
      const f = $('#u2From'), t = $('#u2To');
      const upd = () => { $('#u2Out').innerHTML = planHTML(f.value, t.value); };
      f.addEventListener('change', upd); t.addEventListener('change', upd);
    }
  }
  function markNow(d) {
    const p = partsIn(TZ_BER);
    if (p.date !== d.date) return;
    const now = p.h * 60 + p.mi;
    const timed = d.activities.filter((a) => /^\d\d:\d\d$/.test(a.time || '') && !a.nextDay).map((a) => ({ a, m: +a.time.slice(0, 2) * 60 + +a.time.slice(3) })).sort((x, y) => x.m - y.m);
    let cur = null, next = null;
    timed.forEach((t) => { if (t.m <= now) cur = t; else if (!next) next = t; });
    const put = (t, label, cls) => { const el = document.querySelector(`[data-badges="${t.a.id}"]`); if (el) el.insertAdjacentHTML('beforeend', `<span class="chip ${cls}">${label}</span>`); };
    if (cur) put(cur, 'עכשיו', 'b-now');
    if (next) put(next, 'הבא בתור', 'b-next');
  }

  /* ---------- actions ---------- */
  function goToday() {
    toggleFab(false);
    const id = todayDayId();
    if (id) { go('day-' + id); toast(`היום יום ${dayById(id).dow}. הנה התוכנית!`); return; }
    const p = partsIn(TZ_BER);
    if (p.date < T.days[0].date) {
      const n = daysBetween(partsIn(TZ_IL).date, T.days[0].date);
      go('day-' + T.days[0].id);
      toast(n <= 1 ? 'הטיול מתחיל מחר! הנה היום הראשון.' : `הטיול מתחיל בעוד ${n} ימים. בינתיים, הנה היום הראשון.`);
    } else { go('itinerary'); toast('הטיול הסתיים. איזה כיף היה!'); }
  }
  function toggleFab(open) {
    const b = $('.fab'), m = $('#fabMenu');
    if (!b || !m) return;
    const o = typeof open === 'boolean' ? open : b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(o));
    m.hidden = !o;
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); toast('הכתובת הועתקה'); }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove();
      toast(ok ? 'הכתובת הועתקה' : `לא הצלחנו להעתיק. הכתובת: ${text}`, 5000);
    }
  }
  function rerenderAct(id) {
    const x = actById(id);
    const el = document.getElementById('act-' + id);
    if (x && el) el.outerHTML = actCard(x.a, x.d);
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action], [data-focus-place], [data-filter-day]');
    if (!e.target.closest('#fab') || e.target.closest('#fabMenu a')) toggleFab(false);
    if (!t) return;
    if (t.dataset.focusPlace) {
      if (current.view === 'map') { e.preventDefault(); focusPlace(t.dataset.focusPlace); return; }
      pendingFocus = t.dataset.focusPlace;
      return;
    }
    if (t.dataset.filterDay) { pendingFilter = t.dataset.filterDay; return; }
    const a = t.dataset.action;
    switch (a) {
      case 'today': e.preventDefault(); goToday(); break;
      case 'fab': toggleFab(); break;
      case 'done': setDone(t.dataset.id, !done.has(t.dataset.id)); break;
      case 'marzipan': setDone('fri-marzipan', true); rerenderAct('fri-marzipan'); confetti(1); toast('אבי מרוצה. אפשר להמשיך בטיול!'); break;
      case 'marzipan-undo': setDone('fri-marzipan', false); rerenderAct('fri-marzipan'); break;
      case 'cheers': confetti(1.2); toast('לחיים! מזל טוב לפלז׳ון!'); break;
      case 'fav': {
        const id = t.dataset.id, on = !favs.has(id);
        if (on) favs.add(id); else favs.delete(id);
        store.set('favs', [...favs]);
        t.setAttribute('aria-pressed', String(on));
        toast(on ? 'נשמר ברשימת "מעניין אותי"' : 'הוסר מהרשימה');
        break;
      }
      case 'lb': openLB(t.dataset.keys.split(','), +t.dataset.idx || 0); break;
      case 'lb-close': closeLB(); break;
      case 'lb-prev': goLB(LB.idx - 1); break;
      case 'lb-next': goLB(LB.idx + 1); break;
      case 'copy': copyText(t.dataset.text); break;
      case 'map-filter': applyFilter(t.dataset.day); break;
      case 'map-focus': focusPlace(t.dataset.place); break;
      case 'locate': locateMe(); break;
      case 'walk-focus': {
        const k = t.dataset.place;
        if (walkState) {
          const p = T.places[k];
          walkState.map.setView([p.lat, p.lng], 17, { animate: !reduceMotion() });
          walkState.markers[k].openPopup();
          const m = $('#walkMap');
          if (m && window.innerWidth < 900) m.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
        }
        break;
      }
      case 'u2-station': {
        $$('.u2-key').forEach((b) => b.classList.toggle('on', b === t));
        $('#u2Panel').innerHTML = u2Panel(t.dataset.name);
        const to = $('#u2To');
        if (to && t.dataset.name !== $('#u2From').value) { to.value = t.dataset.name; $('#u2Out').innerHTML = planHTML($('#u2From').value, to.value); }
        if (window.innerWidth < 900) $('#u2Panel').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
        break;
      }
      case 'u2-swap': {
        const f = $('#u2From'), to = $('#u2To');
        const v = f.value; f.value = to.value; to.value = v;
        $('#u2Out').innerHTML = planHTML(f.value, to.value);
        break;
      }
      case 'print': toggleFab(false); doPrint(); break;
      case 'install': install(); break;
      case 'offline-save': saveOffline(); break;
      default: break;
    }
  });
  document.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-todo]');
    if (!cb) return;
    if (cb.checked) todos.add(cb.dataset.todo); else todos.delete(cb.dataset.todo);
    store.set('todos', [...todos]);
    const n = T.todos.filter((t) => todos.has(t.id)).length;
    const c = $('#todoCount'), b = $('#todoBar i');
    if (c) c.textContent = `${n} מתוך ${T.todos.length}`;
    if (b) b.style.width = Math.round((n / T.todos.length) * 100) + '%';
    if (n === T.todos.length) { toast('הכול סגור! אפשר לארוז.'); confetti(0.8); }
  });
  document.addEventListener('keydown', (e) => {
    if (!$('#lightbox').hidden) {
      if (e.key === 'Escape') closeLB();
      else if (e.key === 'ArrowLeft') goLB(LB.idx + 1);
      else if (e.key === 'ArrowRight') goLB(LB.idx - 1);
      else if (e.key === 'Tab') { const f = $$('#lightbox button, #lightbox a'); if (f.length) { const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } }
      return;
    }
    if (e.key === 'Escape') toggleFab(false);
  });
  /* broken / blocked images fall back to the illustrated placeholder */
  document.addEventListener('error', (e) => {
    const t = e.target;
    if (!t || t.tagName !== 'IMG') return;
    if (t.dataset.brand) { brand[t.dataset.brand] = false; applyBrand(); return; }
    if (t.dataset.fallback && t.getAttribute('src') !== t.dataset.fallback) { t.src = t.dataset.fallback; return; }
    const p = t.closest('.ph'); if (p) p.classList.add('ph-failed');
    const s = t.closest('.lb-slide'); if (s) s.classList.add('failed');
  }, true);

  /* ---------- lightbox ---------- */
  const LB = { idx: 0, n: 0, last: null };
  function openLB(keys, idx) {
    const track = $('#lbTrack');
    const list = keys.filter((k) => T.images[k]);
    track.innerHTML = list.map((k) => {
      const im = T.images[k];
      const credit = `צילום: ${esc(im.author || 'ויקישיתוף')}${im.license ? ' · ' + esc(im.license) : ''}`;
      return `<figure class="lb-slide"><div class="lb-img"><img src="${esc(im.l)}" data-fallback="${esc(im.m)}" alt="${esc(im.cap)}" decoding="async"><p class="lb-missing">${ic('wifi-off')}<br>התמונה לא נטענה כאן (אין חיבור או תצוגה מקדימה).</p></div><figcaption>${rich(im.cap)}<small>${credit} · <a href="${esc(im.page)}" ${ext}>מקור ורישיון</a></small></figcaption></figure>`;
    }).join('');
    LB.n = list.length;
    LB.last = document.activeElement;
    $('#lightbox').hidden = false;
    document.body.classList.add('lb-open');
    $('.lb-prev').hidden = LB.n < 2;
    $('.lb-next').hidden = LB.n < 2;
    requestAnimationFrame(() => { goLB(idx, false); $('.lb-close').focus(); });
  }
  function goLB(i, smooth = true) {
    if (!LB.n) return;
    LB.idx = Math.max(0, Math.min(LB.n - 1, i));
    const s = $('#lbTrack').children[LB.idx];
    if (s) s.scrollIntoView({ behavior: smooth && !reduceMotion() ? 'smooth' : 'auto', inline: 'center', block: 'nearest' });
    $('#lbCount').textContent = `${LB.idx + 1} / ${LB.n}`;
  }
  function closeLB() {
    $('#lightbox').hidden = true;
    document.body.classList.remove('lb-open');
    $('#lbTrack').innerHTML = '';
    if (LB.last && LB.last.focus) LB.last.focus();
  }
  let lbScrollT;
  $('#lbTrack').addEventListener('scroll', () => {
    clearTimeout(lbScrollT);
    lbScrollT = setTimeout(() => {
      const tr = $('#lbTrack');
      if (!tr.clientWidth) return;
      LB.idx = Math.round(Math.abs(tr.scrollLeft) / tr.clientWidth);
      $('#lbCount').textContent = `${LB.idx + 1} / ${LB.n}`;
    }, 80);
  });
  $('#lightbox').addEventListener('click', (e) => { if (e.target.classList.contains('lb-img') || e.target.classList.contains('lb-slide')) closeLB(); });

  /* ---------- toast & confetti ---------- */
  let toastT;
  function toast(msg, ms = 2800) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), ms);
  }
  let confettiRun = 0;
  function confetti(power = 1) {
    if (reduceMotion()) return;
    const cv = $('#confetti');
    const ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    const run = ++confettiRun;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ['#D5A13B', '#801C16', '#EC792D', '#F1C665', '#FFF3DA', '#B5442B'];
    const parts = Array.from({ length: Math.round(160 * power) }, () => ({
      x: W / 2 + (Math.random() - 0.5) * W * 0.4, y: H * 0.38 + (Math.random() - 0.5) * 60,
      vx: (Math.random() - 0.5) * 15, vy: -Math.random() * 15 - 4, w: 6 + Math.random() * 7, h: 5 + Math.random() * 7,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.32, c: colors[Math.floor(Math.random() * colors.length)], round: Math.random() < 0.3
    }));
    const start = performance.now();
    const frame = (now) => {
      if (run !== confettiRun) return;
      const el = now - start;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = Math.max(0, 1 - el / 3200);
      parts.forEach((p) => {
        p.vy += 0.33; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2); ctx.fill(); } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (el < 3300) requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
    };
    requestAnimationFrame(frame);
  }

  /* ---------- print / PDF ---------- */
  function buildPrint() {
    const u = T.updates;
    const v = (x) => (x ? esc(x) : 'תעודכן בהמשך');
    const extra = (a) => {
      if (a.kind === 'birthday') return `מסעדה: ${v(u.fridayDinner.restaurant)} · שעה: ${v(u.fridayDinner.time)}`;
      if (a.kind === 'tour') return `שעת התחלה: ${v(u.tour.startTime)} · נקודת מפגש: ${v(u.tour.meetingPoint)}`;
      if (a.update === 'saturdayDinner') return `מסעדה: ${v(u.saturdayDinner.restaurant)} · שעה: ${v(u.saturdayDinner.time)}`;
      if (a.u2) { const r = u2Info(a.u2[0], a.u2[1]); return `U2 לכיוון ${r.dir}: מ-${a.u2[0]} עד ${a.u2[1]}, ${r.stops} תחנות`; }
      if (a.kind === 'walk') return a.stops.map((k) => a.stopTitle[k]).join(' ← ');
      if (a.kind === 'mission') return a.text;
      return '';
    };
    const rows = (d) => d.activities.map((a) => { const x = extra(a); return `<tr><td class="t">${esc((a.time || '').replace('עד ', 'עד '))}</td><td><b>${rich(a.title)}</b>${x ? `<br><small>${rich(x)}</small>` : ''}</td></tr>`; }).join('');
    $('#print-root').innerHTML = `
      <div class="p-head"><span class="p-logo">${logoHTML(64)}</span><div><h1>${esc(T.meta.title)}</h1><p>${esc(T.meta.dates)} · <bdi>${esc(T.meta.slogan)}</bdi></p></div></div>
      <div class="p-info">
        <div><b>טיסת הלוך:</b> ${rich('אל על LY2373, יום חמישי 14.1. המראה מתל אביב ב-16:45, נחיתה בברלין ב-20:15.')}</div>
        <div><b>טיסת חזור:</b> ${rich('אל על LY2374, יום ראשון 17.1. המראה מברלין ב-21:25, נחיתה בתל אביב ב-02:25 (יום שני 18.1).')}</div>
        <div><b>מלון:</b> ${rich(T.hotel.name)} · ${rich(T.hotel.address)}</div>
        <div><b>טלפון המלון:</b> <span class="num">${esc(T.hotel.phone)}</span></div>
      </div>
      ${T.days.map((d) => `<section class="p-day"><h2>יום ${d.dow} | ${d.dateLabel} · ${rich(d.title)}</h2><table>${rows(d)}</table>${(d.notes || []).map((n) => `<p><small>${rich(n)}</small></p>`).join('')}</section>`).join('')}
      <div class="p-foot"><span>${esc(T.meta.title)} · ${esc(T.meta.dates)}</span><span>שעות הטיסות כפופות לאימות מול כרטיסי הטיסה</span></div>`;
  }
  function doPrint() {
    buildPrint();
    toast('בחלון ההדפסה בחרו "שמירה כ-PDF"', 3500);
    setTimeout(() => { try { window.print(); } catch (e) { toast('ההדפסה לא זמינה כאן. פתחו את האתר בדפדפן ונסו שוב.'); } }, 400);
  }

  /* ---------- PWA, install, offline ---------- */
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
  function install() {
    if (installEvt) { installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; }); return; }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    toast(ios ? 'באייפון: לחצו על כפתור השיתוף ובחרו "הוספה למסך הבית".' : 'בתפריט הדפדפן בחרו "התקנת האפליקציה" או "הוספה למסך הבית".', 5000);
  }
  function saveOffline() {
    let sw = null;
    try { sw = 'serviceWorker' in navigator ? navigator.serviceWorker.controller : null; } catch (e) { sw = null; }
    if (!sw) { toast('שמירה לשימוש בלי אינטרנט זמינה באתר עצמו, אחרי טעינה ראשונה עם חיבור.', 4500); return; }
    sw.postMessage({ type: 'cache-urls', urls: Object.values(T.images).map((im) => im.m) });
    toast('שומרים את התמונות במכשיר…');
  }
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    const okHost = location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    if (!okHost) return;
    try {
      navigator.serviceWorker.register('sw.js').catch(() => {});
      navigator.serviceWorker.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'cache-done') toast(`נשמרו ${e.data.ok} תמונות לשימוש בלי אינטרנט${e.data.fail ? ` (${e.data.fail} לא נשמרו)` : ''}`, 4000);
      });
    } catch (e) { /* not allowed here */ }
  }
  function netState() { $('#offline').hidden = navigator.onLine !== false; }
  window.addEventListener('online', () => { netState(); if (current.view === 'home') loadWeather(); });
  window.addEventListener('offline', netState);

  /* ---------- init ---------- */
  function init() {
    const hotelNav = gNav(T.places.hotel.nav);
    $$('[data-hotel-nav]').forEach((a) => { a.href = hotelNav; });
    $$('[data-share-site]').forEach((a) => { a.href = waHref(`${T.meta.title} · ${T.meta.dates}\n${T.meta.tagline}`, ''); });
    $$('[data-logo]').forEach(fillLogo);
    window.addEventListener('hashchange', render);
    render();
    netState();
    registerSW();
    setInterval(() => { updateCountdown(); updateClocks(); }, 1000);
  }
  init();
})();
