/* 도쿄 헌터 시뮬레이터 — 화면과 기능 */
(() => {
  'use strict';
  const D = window.TH, U = D.ui, W = D.world, F = D.factions, FK = Object.keys(F);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const body = document.body, root = document.documentElement;
  const LANGS = { ko: '한국어', en: 'English', ja: '日本語', zh: '繁體中文' }, LANG = window.TH_LANG || 'ko', CJK = LANG === 'ja' || LANG === 'zh', [ql, qr] = U.q;
  const say = s => ql + (LANG === 'ja' ? s.replace(/。$/, '') : s) + qr; /* 일본어는 닫는 괄호 앞에 마침표를 쓰지 않는다 */
  const tagL = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hant' };
  const langs = c => `<div class="${c}" role="group" aria-label="${U.lang}">${Object.entries(LANGS).map(([k, n]) => `<button type="button" data-lang="${k}" lang="${tagL[k]}" aria-pressed="${k === LANG}">${n}</button>`).join('')}</div>`;
  const setLang = l => { if (l === LANG) return; store.set('lang', l); try { sessionStorage.setItem('th.y', scrollY); } catch {} history.replaceState(null, '', location.pathname + location.hash); location.reload(); };
  const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), sleep = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);
  const store = { get(k, d) { try { const v = localStorage.getItem('th.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('th.' + k, JSON.stringify(v)); } catch {} } };

  const C = D.chars.map(a => { const [id, n, en, f, role, rank, type, age, height, look, persona, speech, tic, quote, mut, secret] = a; return { id, n, en, f, role, rank, type, age, height, look, persona, speech, tic, quote, mut, secret, k: !!type }; });
  const by = Object.fromEntries(C.map(c => [c.id, c]));
  const HASX = new Set(['shizuku', 'renge', 'yukari', 'hana', 'tsuyu', 'kuze', 'minase', 'shiranui', 'kinjo', 'loko', 'moko', 'kasumi', 'sayo', 'shigure', 'miyabi', 'kei', 'hibari']);
  const img = (id, x) => `assets/char/${id}${x ? '-x' : ''}.jpg`;
  let open = store.get('open', false);
  const locked = c => c.id === 'canaria' && !open;

  /* ── 문양 · 아이콘 ── */
  const CRACK = 'M9 0L3 12l6 6-8 11 5 5-4 14 11-16-5-5 7-11-6-6z';
  const crack = (c = '') => `<svg class="${c}" viewBox="0 0 16 48" aria-hidden="true"><path d="${CRACK}" fill="currentColor"/></svg>`;
  /* 진영 로고: em(세력) 은 작은 문양, em(세력, 'em') 은 자리에 따라 크게 */
  const em = (f, c = 'em', big) => `<img class="${c || 'mk'}" src="assets/logo/${f}${big ? '' : '-m'}.png" alt="">`;
  const IC = { x: '<path d="M5 5l14 14M19 5L5 19"/>', l: '<path d="M15 4l-8 8 8 8"/>', r: '<path d="M9 4l8 8-8 8"/>', re: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>', m: '<path d="M3 7h18M3 12h18M3 17h18"/>', g: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.6 6 3.6 9s-.6 6-3.6 9c-3-3-3.6-6-3.6-9s.6-6 3.6-9z"/>' };
  const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
  const fc = f => `--fc:${f && F[f] ? F[f].c : '255,255,255'}`;
  const rank = c => { if (!c.rank) return ''; const g = D.grade[c.rank]; if (!g) return `<span class="rk n" style="--gc:255,255,255">${c.rank}</span>`; const k = c.rank.replace(/^w(?=purple|red)/, ''); return `<span class="rk ${c.rank === 'black' ? 'black' : ''}" style="--gc:var(--${k})">${g}</span>`; };
  const av = c => `<button class="av" type="button" data-char="${c.id}" style="${fc(c.f)}" aria-label="${esc(c.n)}" title="${esc(c.n)}"><img src="${img(c.id)}" alt="" loading="lazy"></button>`;

  /* ── 틈: 들쭉날쭉한 갈라짐을 만드는 함수 (모든 연출이 이걸 쓴다) ── */
  const N = 12, J = Array.from({ length: N + 1 }, (_, i) => [Math.sin(i * 12.9) * .9, Math.sin(i * 7.7 + 2) * .9]);
  function rift(c, w, H = 100, amp = .3, wob = 0) {
    const L = [], R = [];
    for (let i = 0; i <= N; i++) { const k = i / N, q = w * (.3 + .7 * Math.sin(Math.PI * (k * .9 + .05))), s = wob ? Math.sin(wob + i) * w * .04 : 0; L.push([c - q + J[i][0] * q * amp + s, k * H]); R.push([c + q + J[i][1] * q * amp - s, k * H]); }
    return { L, R };
  }
  const poly = ({ L, R }, u = '%', v = '%') => 'polygon(' + [...L, ...R.slice().reverse()].map(p => p[0].toFixed(2) + u + ' ' + p[1].toFixed(2) + v).join(',') + ')';
  const path = a => 'M' + a.map(p => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L');
  root.style.setProperty('--slit0', poly(rift(50, 0))); root.style.setProperty('--slitH', poly(rift(54, 17, 100, .55))); root.style.setProperty('--slit1', poly(rift(50, 400, 100, .1)));
  const GLOW = [[16, .1], [6, .3], [1.8, 1]];
  const glow = () => GLOW.map(([w, o]) => `<path stroke-width="${w}" opacity="${o}"/><path stroke-width="${w}" opacity="${o}"/>`).join('');
  const setGlow = (svg, r) => $$('path', svg).forEach((p, i) => p.setAttribute('d', path(i % 2 ? r.R : r.L)));
  function tear(el, ms = 1000, c = 50) {
    return new Promise(done => {
      if (STILL) { done(); return; }
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none'); svg.innerHTML = glow(); el.after(svg);
      const t0 = performance.now(); let end = false; const fin = () => { if (end) return; end = true; el.style.clipPath = ''; svg.remove(); done(); };
      const f = t => { const k = clamp((t - t0) / ms, 0, 1), e = k < .35 ? k * .12 : .042 + Math.pow((k - .35) / .65, 2.6) * 1.9; const r = rift(c, e * 100, 100, .42); el.style.clipPath = poly(r); setGlow(svg, r); if (k < 1) requestAnimationFrame(f); else fin(); };
      f(t0); requestAnimationFrame(f); setTimeout(fin, ms + 400);
    });
  }

  /* ── 배경 무대 · 비 ── */
  const stage = $('#stage'); let bgNow = '';
  function setBg(name) {
    if (bgNow === name) return; bgNow = name;
    const i = document.createElement('i'); i.style.backgroundImage = `url(assets/place/${name}.jpg)`; stage.append(i);
    const old = $$('i', stage).slice(0, -1); if (!old.length) return;
    tear(i, 1100, 50).then(() => old.forEach(o => o.remove()));
  }
  if (FINE) addEventListener('pointermove', e => { root.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); root.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, { passive: true });
  const onScroll = () => { root.style.setProperty('--dim', clamp(scrollY / (innerHeight * .8), 0, 1).toFixed(3)); body.classList.toggle('is-down', scrollY > 40); };
  addEventListener('scroll', onScroll, { passive: true });
  (() => {
    const cv = $('#rain'), g = cv.getContext('2d'); let w, h, ds = [];
    const size = () => { const r = Math.min(devicePixelRatio || 1, 1.5); w = innerWidth; h = innerHeight; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); ds = Array.from({ length: STILL ? 0 : Math.round(clamp(w / 9, 50, 170)) }, () => ({ x: Math.random() * w * 1.2, y: Math.random() * h, z: .3 + Math.random() * .7 })); };
    size(); addEventListener('resize', size);
    let last = 0; const f = t => { const dt = Math.min(.05, (t - last) / 1000); last = t; if (!document.hidden && ds.length) { g.clearRect(0, 0, w, h); for (const d of ds) { const v = 900 * d.z; d.y += v * dt; d.x -= v * .16 * dt; if (d.y > h + 30) { d.y = -40; d.x = Math.random() * w * 1.2; } g.strokeStyle = `rgba(200,225,255,${.05 + d.z * .19})`; g.lineWidth = d.z * 1.3; g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x + 5 * d.z, d.y - 32 * d.z); g.stroke(); } } requestAnimationFrame(f); }; requestAnimationFrame(f);
  })();

  let tt; const toast = s => { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3400); };
  const hold = (el, fn) => { let t; const stop = () => { clearTimeout(t); el.classList.remove('is-hold'); }; el.addEventListener('pointerdown', e => { if (e.button) return; el.classList.add('is-hold'); t = setTimeout(() => { stop(); fn(); }, 980); }); for (const n of ['pointerup', 'pointerleave', 'pointercancel']) el.addEventListener(n, stop); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); el.addEventListener('contextmenu', e => e.preventDefault()); };

  /* ════════ 화면들 ════════ */
  const VIEWS = ['world', 'factions', 'characters', 'forms', 'city', 'relations', 'entry', 'secret'];
  const BG = { world: 'tower', factions: 'hq', characters: 'kabukicho', forms: 'babel', city: 'hq', relations: 'yanaka', entry: 'ginza', secret: 'lab' };
  const V = {};
  const foot = () => `<footer class="foot"><span>${U.title}</span><button type="button" data-replay>${U.replay}</button></footer>`;

  /* ── 세계관 ── */
  const LINE = ['shiranui', 'miyabi', 'sayo', 'kasumi', 'shigure'];
  V.world = {
    html: () => `
    <section class="hero"><div class="wound" id="wound" aria-hidden="true"><i></i><svg>${glow()}</svg></div>
      <h1 class="rv">${W.h1}</h1><p class="lead rv" style="--i:1">${W.lead}</p><div class="btns rv" style="--i:2"><a class="btn" href="#characters">${W.go}</a><a class="btn gh" href="#entry">${W.go2}</a></div></section>
    <section class="line" id="line"><div class="ly hu">${LINE.map((c, k) => `<i style="--k:${k};background-image:url(${img(c)})"></i>`).join('')}</div><div class="ly xx">${LINE.map((c, k) => `<i style="--k:${k};background-image:url(${img(c, 1)})"></i>`).join('')}</div><svg aria-hidden="true">${glow()}</svg><div class="cap"><h2>${W.line.h}</h2><p>${W.line.p}<small>${W.line.hint}</small></p></div></section>
    <section class="sec wrap"><div class="hunger" id="hunger"><div class="pic rv"><i></i><i></i></div><div><h2 class="rv">${W.rule.h}</h2><p class="lead rv">${W.rule.p}</p><div class="stt" aria-live="polite"><b></b><p></p></div><label class="gauge">${W.rule.label}<input class="rng" type="range" min="0" max="100" value="0" id="hr"></label><div class="btns"><button class="btn gh" type="button" id="feed">${W.rule.feed}</button></div></div></div>
      <div class="tri">${W.rule.facts.map((f, i) => `<div class="rv" style="--i:${i}"><h3>${f[0]}</h3><p>${f[1]}</p></div>`).join('')}</div></section>
    <section class="sec wrap"><div class="head"><h2 class="rv">${W.karma.h}</h2><p class="lead rv">${W.karma.p}</p></div>
      <div class="types rv" id="types">${W.karma.types.map((t, i) => `<button type="button" class="${i ? '' : 'on'}"><i style="background-image:url(assets/${t[2]}.jpg);--fx:${t[3] || 50}"></i><span><b>${t[0]}</b><small>${t[1]}</small></span></button>`).join('')}</div>
      <h3 class="sub rv">${W.karma.gradeH}</h3><ol class="grades">${W.karma.grades.map((g, i) => `<li class="rv ${g[0] === 'black' ? 'blk' : ''}" style="--gc:var(--${g[0]});--w:${20 + i * 20}%;--i:${i}"><b>${g[1]}</b><p>${g[2]}</p><div class="avs">${C.filter(c => c.rank === g[0] || c.rank === 'w' + g[0]).map(av).join('')}</div></li>`).join('')}</ol>
      <h3 class="sub rv">${W.karma.foodH}</h3><div class="tri" style="margin-top:0">${W.karma.food.map((f, i) => `<div class="rv" style="--i:${i}"><h3>${f[0]}</h3><p>${f[1]}</p></div>`).join('')}</div></section>
    <section class="sec wrap white"><div><h2 class="rv">${W.white.h}</h2><p class="lead rv">${W.white.p}</p><div class="btns rv"><button class="btn hold" type="button" id="strip"><span>${W.white.hold}</span></button></div><blockquote id="wq"><p>${say(W.white.q)}</p><footer>${W.white.by}<br>${W.white.after}</footer></blockquote></div>
      <div class="pass" id="pass"><div class="ph"><img src="${img('renge')}" alt=""><img src="${img('renge', 1)}" alt=""></div><dl><dd class="nm">${W.white.name}</dd><dt>${U.rank}</dt><dd data-a="ok" data-b="no">${W.white.ok}</dd><dt>${U.type}</dt><dd>${by.renge.type}</dd><dt>${W.white.teamL}</dt><dd data-a="team" data-b="noTeam">${W.white.team}</dd></dl><em data-a="okS" data-b="noS">${W.white.okS}</em></div></section>
    <section class="sec wrap"><div class="head"><h2 class="rv">${W.hunter.h}</h2><p class="lead rv">${W.hunter.p}</p></div><ol class="ranks">${W.hunter.ranks.map((r, k) => `<li class="rv" style="--k:${k};--i:${k}"><b>${r}</b><div class="avs">${C.filter(c => c.rank === r).map(av).join('')}</div></li>`).join('')}</ol>
      <div class="arms">${W.hunter.arms.map((a, i) => `<article class="rv" style="--i:${i}"><figure><img src="assets/${a[2]}.jpg" alt="${a[0]}" loading="lazy" draggable="false"></figure><h3>${a[0]}</h3><p>${a[1]}</p></article>`).join('')}</div></section>
    <section class="last"><div><h2 class="rv">${W.gate.h}</h2><p class="lead rv">${W.gate.p}</p><p class="lead rv">${W.gate.b}</p><div class="btns rv"><a class="btn" href="#factions">${D.facH}</a></div></div></section>`,
    init(v) {
      /* 밤하늘에 벌어진 틈. 그 안에서 무언가가 내다본다 */
      const Wn = $('#wound', v), wi = $('i', Wn), ws = $('svg', Wn); let ww = 0;
      /* 틈 한가운데에 카르마의 얼굴이 오도록 맞춘다: 그림(832x1216) 속 얼굴 중심 (423, 440), 얼굴 폭 205 */
      const aim = () => { const a = Wn.clientWidth, h = Wn.clientHeight, k = Math.max(a * .37 / 205, h * .45 / 440, h * .55 / 776); wi.style.setProperty('--ws', 832 * k + 'px'); wi.style.setProperty('--wx', a / 2 - 423 * k + 'px'); wi.style.setProperty('--wy', h * .45 - 440 * k + 'px'); }; aim(); new ResizeObserver(aim).observe(Wn);
      const wf = t => { if (!Wn.isConnected) return; if (scrollY < innerHeight) { const a = Wn.clientWidth, h = Wn.clientHeight; ww += (.27 - ww) * .04; const r = rift(a / 2, a * (ww + (STILL ? 0 : Math.sin(t / 1700) * .018)), h, .28, STILL ? 0 : t / 900); r.L[0][0] = r.R[0][0] = a * .54; r.L[N][0] = r.R[N][0] = a * .46; wi.style.clipPath = poly(r, 'px', 'px'); setGlow(ws, r); } requestAnimationFrame(wf); }; requestAnimationFrame(wf);
      /* 얼굴 뒤의 모습: 마우스 자리에 틈이 벌어진다 */
      const L = $('#line', v), X = $('.xx', L), S = $('svg', L); let to = .5, cur = .5, w = .02, last = -1e9, vis = false;
      L.addEventListener('pointermove', e => { const r = L.getBoundingClientRect(); to = (e.clientX - r.left) / r.width; last = performance.now(); });
      const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) requestAnimationFrame(f); }); io.observe(L);
      function f(t) { if (!vis || !L.isConnected) return; const Wd = L.clientWidth, H = L.clientHeight; if (t - last > 2200 && !STILL) to = .5 + Math.sin(t / 3600) * .33; cur += (to - cur) * .07; w += ((Wd < 820 ? .27 : .165) - w) * .035; const r = rift(cur * Wd, w * Wd, H, .42, STILL ? 0 : t / 800); X.style.clipPath = poly(r, 'px', 'px'); setGlow(S, r); requestAnimationFrame(f); }
      /* 공복 */
      const H = $('#hunger', v), R = $('#hr', v), sb = $('.stt b', H), sp = $('.stt p', H); let st = -1;
      const paint = () => { const p = +R.value, s = p < 30 ? 0 : p < 62 ? 1 : p < 90 ? 2 : 3; H.style.setProperty('--h', p / 100); R.style.setProperty('--p', p + '%'); if (s !== st) { st = s; H.classList.toggle('st3', s === 3); sb.textContent = W.rule.st[s][0]; sp.textContent = W.rule.st[s][1]; R.setAttribute('aria-valuetext', W.rule.st[s][0]); if (s === 3 && navigator.userActivation?.hasBeenActive) navigator.vibrate?.([60, 40, 120]); } };
      R.addEventListener('input', paint); paint();
      $('#feed', v).onclick = () => { const a = +R.value, t0 = performance.now(); const g = t => { const k = clamp((t - t0) / 900, 0, 1); R.value = a * (1 - k); paint(); if (k < 1) requestAnimationFrame(g); }; g(t0); };
      const ty = $('#types', v); const pick = b => $$('button', ty).forEach(x => x.classList.toggle('on', x === b)); $$('button', ty).forEach(b => { b.onclick = () => pick(b); if (FINE) b.onpointerenter = () => pick(b); });
      const P = $('#pass', v), sbt = $('#strip', v); hold(sbt, () => { const x = P.classList.toggle('x'); $$('[data-a]', P).forEach(e => e.textContent = W.white[x ? e.dataset.b : e.dataset.a]); $('span', sbt).textContent = x ? W.white.undo : W.white.hold; $('#wq', v).classList.toggle('on', x); });
    }
  };

  /* ── 세력 ── */
  V.factions = {
    html: () => `<section class="facs" id="facs">${FK.map((k, i) => { const f = F[k]; return `<article class="fac ${i ? '' : 'on'}" style="${fc(k)}" data-f="${k}" tabindex="0"><i style="background-image:url(assets/place/${f.img}.jpg)"></i>${em(k, 'em', 1)}<div class="ti"><b>${f.n}</b></div><div class="bd">${f.k ? `<div class="kn">${f.k}</div>` : ''}<h2>${f.n}</h2><p class="one">${f.one}</p><p>${f.d}</p><p class="bs">${f.base}${U.sep}${f.sub}</p><div class="avs">${C.filter(c => c.f === k && !locked(c)).map(av).join('')}</div></div></article>`; }).join('')}</section>
      <section class="sec wrap"><div class="head"><h2 class="rv">${D.facRelH}</h2><p class="lead rv">${D.facP}</p></div><ul class="frel">${D.facRel.map(r => `<li class="rv"><span style="${fc(r[0])}" title="${F[r[0]].n}">${em(r[0], '')}</span><b>${r[2]}</b><span style="${fc(r[1])}" title="${F[r[1]].n}">${em(r[1], '')}</span><p><strong>${F[r[0]].n}${U.sep}${F[r[1]].n}</strong><br>${r[3]}</p></li>`).join('')}</ul></section>`,
    init(v) { const a = $$('.fac', v), go = f => a.forEach(x => x.classList.toggle('on', x === f)); a.forEach(f => { f.onclick = e => { if (!e.target.closest('.av')) go(f); }; f.onkeydown = e => { if (e.key === 'Enter' && e.target === f) go(f); }; }); }
  };

  /* ── 인물 ── */
  let fil = 'all', q = '';
  const listC = () => C.filter(c => (fil === 'all' || c.f === fil) && (!q || (!locked(c) && [c.n, c.en, c.role, c.type, c.persona.join(' '), F[c.f].n].join(' ').toLowerCase().includes(q))));
  const card = (c, i) => { const L = locked(c), x = HASX.has(c.id); return `<button class="card ${L ? 'lock' : ''}" type="button" data-char="${c.id}" style="${fc(c.f)};--i:${i % 12}"><span class="in0"><img src="${img(c.id)}" alt="" loading="lazy">${x ? `<img class="x" src="${img(c.id, 1)}" alt="" loading="lazy">` : ''}</span><span class="sh"></span>${em(c.f)}${L ? crack('seal') : rank(c)}<span class="tx"><b>${L ? U.sealed : c.n}</b><small>${L ? U.sealedNote : c.role}</small></span></button>`; };
  V.characters = {
    html: () => `<section class="page wrap"><div class="head"><h2 class="rv">${D.charH}</h2><p class="lead rv">${FINE ? D.charP : D.charPt}</p></div><div class="bar"><div class="tabs avs">${['all', ...FK].map(k => `<button class="tab ${fil === k ? 'on' : ''}" type="button" data-t="${k}" style="${fc(k)}">${k === 'all' ? '' : em(k, '')}${k === 'all' ? U.all : F[k].n}</button>`).join('')}</div><input class="find" id="find" type="search" placeholder="${U.search}" aria-label="${U.search}" value="${esc(q)}">${found().length >= HID ? `<button class="tab" type="button" id="true">${crack()}<span></span></button>` : ''}</div><div class="cards" id="cards"></div></section>`,
    init(v) {
      const box = $('#cards', v), paint = () => { const l = listC(); box.innerHTML = l.length ? l.map(card).join('') : `<p class="empty">${U.none}</p>`; };
      paint(); $$('.tab[data-t]', v).forEach(b => b.onclick = () => { fil = b.dataset.t; $$('.tab[data-t]', v).forEach(x => x.classList.toggle('on', x === b)); paint(); });
      $('#find', v).oninput = e => { q = e.target.value.trim().toLowerCase(); paint(); };
      const tb = $('#true', v); if (tb) { const s = () => $('span', tb).textContent = body.classList.contains('is-true') ? U.humanForm : U.trueForm; s(); tb.onclick = () => { body.classList.toggle('is-true'); s(); }; }
      if (FINE && !STILL) { box.addEventListener('pointermove', e => { const c = e.target.closest('.card'); if (!c) return; const r = c.getBoundingClientRect(), x = clamp((e.clientX - r.left) / r.width, 0, 1), y = clamp((e.clientY - r.top) / r.height, 0, 1); c.classList.add('tilt'); c.style.setProperty('--ry', ((x - .5) * 17).toFixed(1) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 13).toFixed(1) + 'deg'); c.style.setProperty('--gx', x * 100 + '%'); c.style.setProperty('--gy', y * 100 + '%'); }); box.addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) { c.classList.remove('tilt'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); } }); }
    }
  };

  /* ── 도시 ── */
  V.city = {
    html: () => `<section class="city" id="city"><div class="shots"></div><div class="cx" aria-live="polite"></div><div class="st">${D.places.map((p, i) => `<button type="button" data-i="${i}" style="background-image:url(assets/place/${p[0]}.jpg)"><span>${p[1]}</span></button>`).join('')}</div></section>`,
    init(v) {
      const S = $('.shots', v), X = $('.cx', v), B = $$('.st button', v); let at = -1;
      const go = i => { i = (i + B.length) % B.length; if (i === at) return; const p = D.places[i], c = at < 0 ? 50 : i > at ? 66 : 34; at = i; const e = document.createElement('i'); e.style.backgroundImage = `url(assets/place/${p[0]}.jpg)`; S.append(e); const old = $$('i', S).slice(0, -1); if (old.length) tear(e, 900, c).then(() => old.forEach(o => o.remove())); X.innerHTML = `<h3 style="${fc(p[3])}">${p[2]}</h3><h2>${p[1]}</h2><p>${p[4]}</p>`; B.forEach((b, k) => b.classList.toggle('on', k === i)); const st = $('.st', v); st.scrollTo({ left: B[i].offsetLeft - st.clientWidth / 2 + B[i].clientWidth / 2, behavior: STILL ? 'auto' : 'smooth' }); };
      B.forEach((b, i) => b.onclick = () => go(i)); go(0); V.city.key = d => go(at + d);
    }
  };

  /* ── 완전체 기록 ── */
  const FM = D.forms, form = id => FM.find(x => x[0] === id); let fmId = FM[0][0];
  V.forms = {
    html: () => `<section class="fm" id="fm"><div class="fm__bg"></div><div class="fm__tx" aria-live="polite"></div><div class="fm__pic"></div><div class="fm__ls">${FM.map(x => `<button type="button" data-f="${x[0]}" style="--fc:${x[1]}"><span class="th"><img src="assets/form/${x[0]}.jpg" alt="" loading="lazy"></span>${by[x[0]].n}</button>`).join('')}</div></section>`,
    init(v) {
      const S = $('#fm', v), P = $('.fm__pic', v), G = $('.fm__bg', v), X = $('.fm__tx', v), Ls = $('.fm__ls', v), B = $$('button', Ls); let at = -1, hum = false;
      const put = (src, alt, c) => { const i = new Image(); i.src = src; i.alt = alt; i.draggable = false; P.append(i); const old = $$('img', P).slice(0, -1); if (!old.length) return; $$('svg', P).forEach(s => s.remove()); (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => tear(i, 900, c)).then(() => old.forEach(o => o.remove())); };
      const go = i => {
        i = (i + FM.length) % FM.length; if (i === at) return; const x = FM[i], c = by[x[0]], side = at < 0 ? 50 : i > at ? 60 : 40; at = i; hum = false; fmId = x[0]; S.style.setProperty('--fc', x[1]);
        const src = `assets/form/${x[0]}.jpg`; put(src, `${c.n}, ${U.full}`, side);
        const b = document.createElement('i'); b.style.backgroundImage = `url(${src})`; G.append(b); $$('i', G).slice(0, -1).forEach(o => setTimeout(() => o.remove(), 900));
        X.innerHTML = `<p class="no">${T(U.formAt, { n: i + 1, t: FM.length })}</p><h2>${c.n}</h2><div class="chips">${rank(c)}<span>${c.type}</span><span>${F[c.f].n}</span></div><p class="ds">${x[3]}</p><p class="pl">${x[2]}</p><div class="btns"><button class="btn" type="button" data-hum>${U.human1}</button><button class="btn gh" type="button" data-char="${x[0]}">${U.person}</button></div>`;
        $('[data-hum]', X).onclick = e => { hum = !hum; e.currentTarget.textContent = hum ? U.form1 : U.human1; put(hum ? img(x[0]) : src, c.n, 50); };
        B.forEach((q, k) => { q.classList.toggle('on', k === i); q.setAttribute('aria-pressed', k === i); }); const q = B[i]; Ls.scrollTo({ left: q.offsetLeft - Ls.clientWidth / 2 + q.clientWidth / 2, top: q.offsetTop - Ls.clientHeight / 2 + q.clientHeight / 2, behavior: STILL ? 'auto' : 'smooth' });
        new Image().src = `assets/form/${FM[(i + 1) % FM.length][0]}.jpg`;
      };
      B.forEach((b, i) => b.onclick = () => go(i)); go(FM.findIndex(x => x[0] === fmId)); V.forms.key = d => go(at + d);
      let x0 = null, y0 = 0; P.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; }); addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (P.isConnected && Math.abs(d) > 46 && Math.abs(d) > Math.abs(e.clientY - y0)) go(at + (d < 0 ? 1 : -1)); });
    }
  };
  /* ── 관계도 ── */
  const nodeN = id => F[id] ? F[id].n : by[id].n, nodeF = id => F[id] ? id : by[id].f;
  const REL = () => D.rels.filter(r => open || r[4]).filter(r => open || (r[0] !== 'canaria' && r[1] !== 'canaria')).map(r => ({ a: r[0], b: r[1], d: r[2], s: r[3], t: r[4], x: open ? r[5] : '', k: !r[4] }));
  const relTx = r => `${r.t ? `<p>${r.t}</p>` : ''}${r.x ? `<p class="sx1">${r.x}</p>` : ''}`;
  const face = id => F[id] ? `<span style="${fc(id)}">${em(id, '')}</span>` : av(by[id]);
  V.relations = {
    html: () => `<section class="page wrap"><div class="head"><h2 class="rv">${D.relH}</h2><p class="lead rv">${D.relP}</p></div><div class="graph" id="graph"></div>
      <h3 class="sub">${D.relSumH}</h3><div class="bar"><div class="tabs avs"><button class="tab on" type="button" data-t="all">${U.all}</button><button class="tab" type="button" data-t="star" style="--fc:var(--ac)">${U.star}</button>${FK.map(k => `<button class="tab" type="button" data-t="${k}" style="${fc(k)}">${em(k, '')}${F[k].n}</button>`).join('')}</div><input class="find" id="rf" type="search" placeholder="${U.search}" aria-label="${U.search}"></div><ul class="rels" id="rels"></ul></section>`,
    init(v) {
      const G = $('#graph', v), tall = innerWidth < 820, VW = tall ? 900 : 1500, VH = tall ? 1660 : 1020, E = REL(), P = {};
      const ctr = tall ? { assoc: [450, 270, 205], amano: [225, 715, 130], hozuki: [670, 760, 150], byakuya: [270, 1130, 160], babel: [640, 1420, 160] } : { assoc: [470, 280, 205], amano: [190, 745, 134], hozuki: [600, 780, 150], byakuya: [980, 700, 158], babel: [1010, 230, 152] };
      const deg = { assoc: -90, amano: 200, hozuki: -110, byakuya: -60, babel: -140 };
      FK.forEach(f => { const [x, y, r] = ctr[f], l = C.filter(c => c.f === f && !locked(c)); P[f] = [x, y, 40]; l.forEach((c, i) => { const a = (deg[f] + i * 360 / l.length) * Math.PI / 180; P[c.id] = [x + Math.cos(a) * r, y + Math.sin(a) * r, 40]; }); });
      const curve = (a, b) => { const [x1, y1, r1] = P[a], [x2, y2, r2] = P[b], dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), k = d > 330 ? .13 : .06, mx = (x1 + x2) / 2 - dy * k, my = (y1 + y2) / 2 + dx * k; const s = (px, py, r) => { const l = Math.hypot(mx - px, my - py); return [px + (mx - px) / l * (r + 5), py + (my - py) / l * (r + 5)]; }; const p = s(x1, y1, r1), q2 = s(x2, y2, r2); return `M${p}Q${mx} ${my} ${q2}`; };
      G.innerHTML = `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${D.relH}"><defs><clipPath id="cp"><circle r="38"/></clipPath><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker>${FK.map(f => `<radialGradient id="g-${f}"><stop offset="0" stop-color="rgb(${F[f].c})" stop-opacity=".2"/><stop offset="1" stop-color="rgb(${F[f].c})" stop-opacity="0"/></radialGradient>`).join('')}</defs>
        ${FK.map(f => `<circle cx="${ctr[f][0]}" cy="${ctr[f][1]}" r="${ctr[f][2] + 130}" fill="url(#g-${f})"/>`).join('')}
        ${E.map((e, i) => `<path class="ge ${e.s ? 's' : ''} ${e.k ? 'k' : ''}" data-e="${i}" d="${curve(e.a, e.b)}" marker-end="url(#ar)" ${e.d === '=' ? 'marker-start="url(#ar)"' : ''}/>`).join('')}
        ${Object.entries(P).map(([id, [x, y]]) => F[id] ? `<g class="gn f" data-n="${id}" transform="translate(${x} ${y})" style="${fc(id)}" color="rgb(${F[id].c})"><circle class="r" r="38"/><image href="assets/logo/${id}-m.png" x="-29" y="-29" width="58" height="58"/><text y="64">${F[id].n}</text></g>` : `<g class="gn" data-n="${id}" transform="translate(${x} ${y})" style="${fc(by[id].f)}"><circle class="r" r="40"/><image href="${img(id)}" x="-46" y="-42" width="92" height="135" clip-path="url(#cp)" preserveAspectRatio="xMidYMin slice"/><text y="64">${by[id].n.split(' ').pop()}</text></g>`).join('')}</svg><div class="gp"></div>`;
      const gp = $('.gp', G); let sel = '';
      const pick = id => { sel = sel === id ? '' : id; G.classList.toggle('pick', !!sel); const lit = new Set([sel]); $$('.ge', G).forEach(p => { const e = E[p.dataset.e], on = e.a === sel || e.b === sel; p.classList.toggle('lit', on); if (on) lit.add(e.a).add(e.b); }); $$('.gn', G).forEach(n => { n.classList.toggle('lit', lit.has(n.dataset.n)); n.classList.toggle('on', n.dataset.n === sel); }); gp.innerHTML = sel ? `<h3>${nodeN(sel)}</h3><ul style="margin-top:12px">${E.filter(e => e.a === sel || e.b === sel).map(e => `<li><b>${nodeN(e.a === sel ? e.b : e.a)}</b>${relTx(e)}</li>`).join('') || `<li>${U.none}</li>`}</ul>${by[sel] ? `<button class="btn" type="button" data-char="${sel}">${U.more}</button>` : ''}` : ''; };
      G.addEventListener('click', e => { const n = e.target.closest('.gn'); if (n) pick(n.dataset.n); else if (sel && !e.target.closest('.gp')) pick(sel); });
      let f = 'all', s = ''; const ul = $('#rels', v); const list = () => { const l = E.filter(e => (f === 'all' || (f === 'star' ? e.s : nodeF(e.a) === f || nodeF(e.b) === f)) && (!s || [nodeN(e.a), nodeN(e.b), e.t, e.x].join(' ').toLowerCase().includes(s))); ul.innerHTML = l.map(e => `<li class="${e.s ? 's' : ''}"><div class="pr">${face(e.a)}${face(e.b)}</div><div><b>${nodeN(e.a)} ${e.d === '=' ? '↔' : '→'} ${nodeN(e.b)}</b>${relTx(e)}</div></li>`).join('') || `<li class="empty">${U.none}</li>`; };
      list(); $$('.tab', v).forEach(b => b.onclick = () => { f = b.dataset.t; $$('.tab', v).forEach(x => x.classList.toggle('on', x === b)); list(); }); $('#rf', v).oninput = e => { s = e.target.value.trim().toLowerCase(); list(); };
    }
  };

  /* ── 입장 기록 ── */
  V.entry = {
    html: () => `<section class="wrap entry"><div class="qa" id="qa"></div><div id="idc"></div></section>`,
    init(v) {
      const Q = D.entry, qa = $('#qa', v), box = $('#idc', v); let nm = store.get('name', ''), ans = [], race = 0, res = store.get('entry', null);
      const wait = () => box.innerHTML = `<div class="idc wait">${crack('q')}</div>`;
      const head = i => `<div class="pg"><i style="width:${i / 7 * 100}%"></i></div>`;
      const ask = (i, t, ops, cb) => { qa.innerHTML = `${head(i)}<h3>${t}</h3><div class="op">${ops.map((o, k) => `<button type="button" style="--i:${k}" data-k="${k}">${o}</button>`).join('')}</div>`; $$('.op button', qa).forEach(b => b.onclick = () => cb(+b.dataset.k)); };
      const start = () => { wait(); qa.innerHTML = `<h2>${Q.h}</h2><p class="lead">${Q.p}</p><form style="margin-top:40px"><label for="nm">${Q.nameL}</label><input id="nm" maxlength="14" autocomplete="off" placeholder="${Q.namePh}" value="${esc(nm)}"><button class="btn">${Q.start}</button></form>`; $('form', qa).onsubmit = e => { e.preventDefault(); nm = $('#nm', qa).value.trim(); store.set('name', nm); ans = []; ask(1, Q.race[0], Q.race[1], k => { race = k; step(0); }); }; };
      const step = i => i < Q.q.length ? ask(i + 2, Q.q[i][0], Q.q[i][1], k => { ans.push(k); step(i + 1); }) : race ? ask(7, Q.power[0], Q.power[1], k => done(k)) : done(-1);
      const done = pw => { const n = Q.order.map((f, k) => ({ f, s: ans.filter(a => a === k).length + ans.lastIndexOf(k) / 100 })).filter(o => Q.res[o.f][race]).sort((a, b) => b.s - a.s)[0].f; res = { f: n, race, pw, no: Math.floor(Math.random() * 9000 + 1000) }; store.set('entry', res); show(); };
      const rows = () => { const r = Q.res[res.f]; return [[Q.a, F[res.f].n], [Q.r, r[res.race]], [Q.g, res.race ? D.grade.green : Q.f], res.race ? [Q.t, W.karma.types[res.pw][0]] : [Q.w, Q.gear], [Q.met, by[r[2]].n]]; };
      const show = () => { const f = F[res.f], r = Q.res[res.f]; box.innerHTML = `<div class="idc" style="${fc(res.f)}"><i style="background-image:url(assets/place/${f.img}.jpg)"></i>${em(res.f, 'em', 1)}<h3>${esc(nm || Q.noname)}</h3><p>${r[3]}</p><dl>${rows().map(([k, x], i) => `<div><dt>${k}</dt><dd>${i === 4 ? `<span class="av" style="${fc(by[r[2]].f)}"><img src="${img(r[2])}" alt=""></span>` : ''}${x}</dd></div>`).join('')}</dl></div>`; qa.innerHTML = `<h2>${f.n}</h2><p class="lead">${f.one}${U.dot}${f.d}</p><div class="btns"><button class="btn" type="button" id="sv">${Q.save}</button><button class="btn gh" type="button" id="ag">${Q.again}</button></div>`; $('#ag', qa).onclick = start; $('#sv', qa).onclick = save; };
      const load = s => new Promise((a, b) => { const i = new Image(); i.onload = () => a(i); i.onerror = b; i.src = s; });
      async function save() {
        const f = F[res.f], r = Q.res[res.f], c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1000; c.height = 1400; const col = `rgb(${f.c})`, cover = (i, x, y, w, h, top = .5) => { const k = Math.max(w / i.width, h / i.height), sw = w / k, sh = h / k; g.drawImage(i, (i.width - sw) / 2, (i.height - sh) * top, sw, sh, x, y, w, h); };
        const css = getComputedStyle(root), SF = css.getPropertyValue('--serif'), SN = css.getPropertyValue('--sans'), all = [nm || Q.noname, r[3], U.title, ...rows().flat()].join('');
        try { await Promise.all([`800 40px ${SF}`, `600 40px ${SF}`, `400 40px ${SN}`, `700 40px ${SN}`].map(x => document.fonts.load(x, all))).catch(() => {}); cover(await load(`assets/place/${f.img}.jpg`), 0, 0, 1000, 1400);
          const gr = g.createLinearGradient(0, 200, 0, 1400); gr.addColorStop(0, 'rgba(7,7,11,.1)'); gr.addColorStop(.62, 'rgba(7,7,11,.92)'); gr.addColorStop(1, 'rgba(7,7,11,1)'); g.fillStyle = gr; g.fillRect(0, 0, 1000, 1400);
          const e = await load(`assets/logo/${res.f}.png`); g.shadowColor = col; g.shadowBlur = 40; g.drawImage(e, 56, 56, 260, 260); g.shadowBlur = 0;
          g.strokeStyle = col; g.lineWidth = 6; g.strokeRect(24, 24, 952, 1352); g.fillStyle = '#fff'; g.font = '800 104px ' + SF; g.fillText(nm || Q.noname, 70, 840, 860);
          g.font = '400 33px ' + SN; g.fillStyle = 'rgba(244,241,238,.82)'; let ln = '', y = 912; for (const w of CJK ? r[3].match(/[「（]?[^「（][、。，．！？：」）]*/gu) : r[3].split(' ').map(x => x + ' ')) { if (g.measureText(ln + w.trim()).width > 850) { g.fillText(ln, 72, y); ln = ''; y += 50; } ln += w; } g.fillText(ln, 72, y);
          rows().forEach(([k, x], i) => { const X = 72 + (i % 2) * 440, Y = 1090 + Math.floor(i / 2) * 104; g.fillStyle = 'rgba(244,241,238,.55)'; g.font = '400 27px ' + SN; g.fillText(k, X, Y); g.fillStyle = '#fff'; g.font = '700 38px ' + SN; g.fillText(x, X, Y + 46, 400); }); g.textAlign = 'right'; g.fillStyle = col; g.font = '600 30px ' + SF; g.fillText(U.title, 930, 1346);
          c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'tokyo-hunter.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }); } catch (e) { toast(U.none); }
      }
      V.entry.preview = save; if (res && Q.res[res.f]) show(); else start();
    }
  };

  /* ── 기밀 ── */
  const X = D.secret;
  V.secret = {
    html: () => !open ? `<section class="lockd"><div>${crack()}<h2>${X.h}</h2><p class="lead">${X.warn}</p><button class="btn hold" type="button" id="un"><span>${X.hold}</span></button></div></section>` : `
      <section class="page wrap"><h2>${X.h}</h2><div class="btns"><button class="btn gh" type="button" id="re">${X.reseal}</button></div></section>
      <section class="sec wrap"><div class="head"><h2 class="rv">${X.s1.h}</h2><p class="lead rv">${X.s1.p}</p></div><ol class="steps" id="steps">${X.s1.steps.map((s, i) => `<li class="rv" style="--i:${i}"><div class="no">${i + 1}</div><h3>${s[0]}</h3><p><span>${s[1]}</span></p><button class="btn" type="button">${X.s1.open}</button></li>`).join('')}</ol><h3 class="sub">${X.s1.trigH}</h3><ul class="trig">${X.s1.trig.map(t => `<li>${t}</li>`).join('')}</ul></section>
      <section class="sec wrap"><h2 class="rv" style="margin-bottom:.6em">${X.s2.h}</h2><div class="truth">${X.s2.ids.map((id, i) => `<button class="rv" type="button" data-char="${id}" style="${fc(by[id].f)};--i:${i}"><img src="${img(id)}" alt="" loading="lazy"><b>${by[id].n}</b><p>${by[id].secret}</p></button>`).join('')}</div></section>
      <section class="sec wrap"><div class="clock" id="clock" style="--s:0"><i></i><i></i><svg class="dial" viewBox="0 0 300 300"><circle cx="150" cy="150" r="142" fill="rgba(7,7,11,.62)" stroke="#fff" stroke-width="2.5"/>${Array.from({ length: 60 }, (_, i) => `<path d="M150 ${i % 15 ? 18 : 14}v${i % 5 ? 6 : 13}" stroke="#fff" stroke-width="${i % 5 ? 1 : 3}" opacity="${i % 5 ? .5 : 1}" transform="rotate(${i * 6} 150 150)"/>`).join('')}${[[212, 75], [238, 236], [62, 236], [88, 75]].map((p, i) => `<text class="nb" data-s="${i}" x="${p[0]}" y="${p[1]}" tabindex="0">${i + 1}</text>`).join('')}<g class="hd"><path d="M154 46l-7 34 8 14-9 30 7 12-3 14 8-20-7-12 9-28-8-14 6-30z" fill="rgb(${getComputedStyle(root).getPropertyValue('--ac')})" stroke="rgb(${getComputedStyle(root).getPropertyValue('--ac')})" stroke-width="4"/></g><circle cx="150" cy="150" r="9" fill="#fff"/></svg><div class="tx" aria-live="polite"></div></div></section>`,
    init(v) {
      if (!open) { hold($('#un', v), () => { open = true; store.set('open', true); show('secret', true); }); return; }
      $('#re', v).onclick = () => { open = false; store.set('open', false); body.classList.remove('is-open'); show('secret', true); scrollTo(0, 0); };
      const li = $$('#steps li', v); let n = store.get('step', 0); const paint = () => li.forEach((l, i) => { l.classList.toggle('op', i < n); l.classList.toggle('nx', i === n); $('.btn', l).hidden = i < n; }); paint(); li.forEach((l, i) => $('.btn', l).onclick = () => { n = i + 1; store.set('step', n); paint(); });
      const K = $('#clock', v), tx = $('.tx', K), hd = $('.hd', K); const go = s => { const t = X.s3.st[s]; K.style.setProperty('--s', s); $$('i', K)[1].style.clipPath = s ? poly(rift(50, s * s * 3.2, 100, .5)) : ''; hd.style.transform = `rotate(${[39, 134, 226, 321][s]}deg)`; $$('.nb', K).forEach((x, i) => x.classList.toggle('on', i === s)); tx.innerHTML = `<p>${X.s3.h}${U.dot}${X.s3.p}</p><h3 style="margin-top:22px">${t[0]}${U.sep}${t[1]}</h3><p>${t[2]}</p>`; }; $$('.nb', K).forEach((x, i) => { x.onclick = () => go(i); x.onkeydown = e => { if (e.key === 'Enter') go(i); }; }); go(0);
    }
  };

  /* ════════ 인물 상세 ════════ */
  const M = $('#modal'); let mList = [], mId = '', back = null;
  function modal(id, list) {
    const c = by[id]; if (!c) return; if (locked(c)) { toast(U.sealedNote); return; }
    if (M.hidden) back = document.activeElement; mId = id; mList = (list || C.filter(x => x.f === c.f).map(x => x.id)).filter(i => !locked(by[i]));
    const x = HASX.has(id), rs = REL().filter(r => r.a === id || r.b === id);
    M.innerHTML = `<div class="bgx" style="${fc(c.f)}"></div><div class="sheet" style="${fc(c.f)}"><div class="port"><img src="${img(id)}" alt="${esc(c.n)}">${x ? `<img class="x" src="${img(id, 1)}" alt="${esc(c.n)}, ${U.full}"><svg class="ed" viewBox="0 0 100 100" preserveAspectRatio="none">${GLOW.map(([w, o]) => `<path stroke-width="${w}" opacity="${o}"/>`).join('')}</svg><input type="range" min="0" max="100" step=".5" value="100" aria-label="${U.full}"><span class="hn">${U.drag}</span>` : ''}<span class="lb">${em(c.f, '')}${F[c.f].n}</span></div>
      <div class="info">${c.en === c.n ? '' : `<p class="en">${c.en}</p>`}<h2>${c.n}</h2><p class="ro">${c.role}</p><div class="chips">${rank(c)}<span>${c.k ? c.type : U.human}</span><span>${c.age}</span><span>${c.height}</span></div><p class="qt">${say(c.quote)}</p>${x ? `<button class="btn" type="button" id="mut" style="--ac:${F[c.f].c};margin-bottom:28px">${U.full}</button>` : ''}<dl><dt>${U.look}</dt><dd>${c.look}</dd>${c.mut ? `<dt>${U.mut}</dt><dd>${c.mut}</dd>` : ''}<dt>${U.persona}</dt><dd class="chips">${c.persona.map(p => `<span>${p}</span>`).join('')}</dd><dt>${U.speech}</dt><dd>${c.speech}</dd><dt>${U.tic}</dt><dd>${say(c.tic)}</dd></dl>${D.arms[id] ? `<div class="wp" style="--fc:${D.arms[id][3]}"><h3>${U.arm}</h3><figure><img src="assets/${D.arms[id][2]}.jpg" alt="${D.arms[id][0]}" draggable="false"></figure><p><b>${D.arms[id][0]}</b>${D.arms[id][1]}</p></div>` : ''}${form(id) ? `<button class="fl" type="button" data-form="${id}" style="--fc:${form(id)[1]}"><img src="assets/form/${id}.jpg" alt=""><span><b>${U.form}</b>${form(id)[2]}</span>${ic('r')}</button>` : ''}${open && c.secret ? `<div class="sx"><b>${U.secret}</b><p>${c.secret}</p></div>` : ''}${rs.length ? `<div class="rl"><h3 style="margin-bottom:14px">${U.rel}</h3><ul>${rs.map(r => { const o = r.a === id ? r.b : r.a; return `<li style="${fc(nodeF(o))}"><button type="button" ${by[o] ? `data-char="${o}"` : ''}>${F[o] ? em(o, '') : `<span class="av" style="${fc(by[o].f)}"><img src="${img(o)}" alt=""></span>`}<span><b>${nodeN(o)}</b>${relTx(r)}</span></button></li>`; }).join('')}</ul></div>` : ''}</div></div>
      <button class="mx c" type="button" aria-label="${U.close}">${ic('x')}</button><button class="mx p" type="button" aria-label="${U.prev}">${ic('l')}</button><button class="mx n" type="button" aria-label="${U.next}">${ic('r')}</button>`;
    M.hidden = false; M.scrollTop = 0; body.classList.add('is-lock'); $('.mx.c', M).focus({ preventScroll: true });
    if (!x) return; const R = $('.port input', M), Xi = $('.port .x', M), Ed = $$('.ed path', M), B = $('#mut', M), hn = $('.hn', M);
    const at = p => { const e = J.map((j, i) => [clamp(p + j[0] * 5 * Math.sin(Math.PI * clamp(p / 100, 0, 1)), -2, 102), i / N * 100]); Xi.style.clipPath = 'polygon(' + e.map(q => q[0].toFixed(1) + '% ' + q[1].toFixed(1) + '%').join(',') + ',102% 100%,102% 0)'; Ed.forEach(q => { q.setAttribute('d', path(e)); q.style.display = p < 1 || p > 99 ? 'none' : ''; }); B.textContent = p < 50 ? U.back : U.full; hn.style.opacity = p > 97 ? 1 : 0; };
    R.oninput = () => at(+R.value); at(100); B.onclick = () => { const a = +R.value, b = a < 50 ? 100 : 0, t0 = performance.now(); const f = t => { const k = STILL ? 1 : clamp((t - t0) / 950, 0, 1), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; R.value = a + (b - a) * e; at(+R.value); if (k < 1) requestAnimationFrame(f); }; f(t0); if (innerWidth < 820) M.scrollTo({ top: 0, behavior: 'smooth' }); };
  }
  const mClose = () => { if (M.hidden) return; M.hidden = true; M.innerHTML = ''; body.classList.remove('is-lock'); back?.focus?.({ preventScroll: true }); };
  const mStep = d => modal(mList[(mList.indexOf(mId) + d + mList.length) % mList.length], mList);
  M.addEventListener('click', e => { if (e.target.closest('.mx.c') || e.target === M || e.target.classList.contains('bgx')) mClose(); else if (e.target.closest('.mx.p')) mStep(-1); else if (e.target.closest('.mx.n')) mStep(1); });

  /* ════════ 숨은 틈 찾기 ════════ */
  const SPOT = { world: ['left:88%', 'top:3300px'], factions: ['left:91%', 'bottom:330px'], characters: ['left:1.2%', 'top:1150px'], city: ['left:71%', 'top:34%'], relations: ['left:97%', 'bottom:420px'], entry: ['left:49%', 'top:17%'] }, HID = Object.keys(SPOT).length;
  function found() { return store.get('gates', []); }
  const count = () => { const e = $('.cnt b'); if (e) e.textContent = `${found().length}/${HID}`; };
  function plant(v, name) { const s = SPOT[name]; if (!s || found().includes(name)) return; const b = document.createElement('button'); b.className = 'hid'; b.type = 'button'; b.setAttribute('aria-label', U.gateFound.split(/[.。]/)[0]); b.style.cssText = s.join(';'); b.innerHTML = crack(); v.style.position = 'relative'; v.append(b); b.onclick = () => { const l = [...new Set([...found(), name])]; store.set('gates', l); b.classList.add('got'); count(); toast(l.length >= HID ? U.gateAll : T(U.gateFound, { n: l.length, t: HID })); }; }

  /* ════════ 이동 ════════ */
  const app = $('#app'), hud = $('#hud'); let now = '';
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  function show(name, force) {
    if (!VIEWS.includes(name)) name = 'world'; if (now === name && !force) return; now = name;
    const v = document.createElement('div'); v.className = 'view'; v.id = 'v-' + name; v.innerHTML = V[name].html() + (name === 'factions' || name === 'world' || name === 'characters' || name === 'relations' || (name === 'secret' && open) ? foot() : '');
    app.replaceChildren(v); V[name].init(v); plant(v, name); setBg(BG[name]); scrollTo(0, 0); onScroll(); hud.classList.remove('is-menu');
    $$('nav a', hud).forEach(a => a.classList.toggle('on', a.hash === '#' + name)); $$('.rv', v).forEach(e => io.observe(e)); document.title = name === 'world' ? U.title : `${U.nav[name]}, ${U.title}`;
  }
  hud.innerHTML = `<a class="logo" href="#world" aria-label="${U.title}">${crack().replace('<svg ', '<svg style="color:rgb(var(--ac));filter:drop-shadow(0 0 9px rgb(var(--ac)))" ')}<b>TOKYO HUNTER</b></a><nav>${VIEWS.map(k => `<a href="#${k}">${U.nav[k]}</a>`).join('')}</nav><div class="tools"><button class="cnt" type="button" title="${U.gate}" aria-label="${U.gate}">${crack()}<b></b></button><button type="button" data-replay title="${U.replay}" aria-label="${U.replay}">${ic('re')}</button><div class="lg"><button type="button" class="lg__b" aria-haspopup="true" aria-expanded="false" aria-label="${U.lang}" title="${U.lang}">${ic('g')}<b>${{ ko: 'KO', en: 'EN', ja: 'JA', zh: 'ZH' }[LANG]}</b></button>${langs('lg__m')}</div><button class="burger" type="button" aria-label="${U.menu}">${ic('m')}</button></div>`;
  count(); $('.burger', hud).onclick = () => hud.classList.toggle('is-menu'); $('.cnt', hud).onclick = () => toast(`${U.gate} ${found().length} / ${HID}`);
  addEventListener('hashchange', () => { mClose(); $('.lg', hud).classList.remove('on'); show(location.hash.slice(1)); });
  const lg = $('.lg', hud), lb = $('.lg__b', hud), lgSet = on => { lg.classList.toggle('on', on); lb.setAttribute('aria-expanded', on); }; lb.onclick = () => lgSet(!lg.classList.contains('on'));
  addEventListener('keydown', e => { if (e.key === 'Escape') lgSet(false); });
  document.addEventListener('click', e => { const l = e.target.closest('[data-lang]'); if (l) { setLang(l.dataset.lang); lgSet(false); return; } if (!e.target.closest('.lg')) lgSet(false); const c = e.target.closest('[data-char]'); if (c) { const inC = c.closest('#cards'); modal(c.dataset.char, inC ? listC().map(x => x.id) : null); } const fo = e.target.closest('[data-form]'); if (fo) { fmId = fo.dataset.form; mClose(); if (now === 'forms') show('forms', true); else location.hash = '#forms'; } if (e.target.closest('[data-replay]')) intro(true); });
  addEventListener('keydown', e => { if (!M.hidden) { if (e.key === 'Escape') mClose(); if (e.target.type !== 'range') { if (e.key === 'ArrowLeft') mStep(-1); if (e.key === 'ArrowRight') mStep(1); } if (e.key === 'Tab') { const f = $$('button,input', M), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } return; } if (V[now].key && !body.classList.contains('is-intro')) { if (e.key === 'ArrowLeft') V[now].key(-1); if (e.key === 'ArrowRight') V[now].key(1); } if (e.key === 'Escape') hud.classList.remove('is-menu'); });

  /* ════════ 인트로 ════════ */
  const I = $('#intro'), SL = $('#slides'), TX = $('#introText'), EN = $('#introEnd'), BR = $('#introBar'), SK = $('#introSkip'); let run = 0, skipWait = null;
  SK.textContent = U.skip; I.insertAdjacentHTML('beforeend', langs('intro__lg')); $('.intro__lg', I).onclick = e => { e.stopPropagation(); const l = e.target.closest('[data-lang]'); if (l) setLang(l.dataset.lang); }; EN.innerHTML = `<h1>${U.title.replace(/ (?=\S+$)/, '<br>')}</h1><button class="btn" type="button">${U.enter}</button>`;
  const wait = ms => new Promise(r => { const t = setTimeout(r, ms); skipWait = () => { clearTimeout(t); r(); }; });
  /* 인물 장면: 화면 폭에 따라 1~3명을 틈으로 갈라 세운다. 첫 번째가 주인공(셋이면 가운데) */
  function slide(s) {
    const d = document.createElement('div'); if (!s.p) { d.innerHTML = `<i style="background-image:url(assets/${s.img}.jpg)"></i>`; SL.append(d); return d; }
    const ar = innerWidth / innerHeight, n = Math.min(s.p.length, ar < 1 ? 1 : ar < 1.45 ? 2 : 3), l = n === 3 ? [s.p[1], s.p[0], s.p[2]] : s.p.slice(0, n);
    const edge = k => J.map((j, i) => [k === 0 ? -1 : k === n ? 101 : 100 * k / n + (.5 - i / N) * 7 + j[k % 2] * 1.1, i / N * 100]);
    d.className = 'pt'; d.innerHTML = l.map((g, k) => `<span style="--k:${k};clip-path:${n > 1 ? poly({ L: edge(k), R: edge(k + 1) }) : 'none'}"><i style="left:${n > 1 ? 100 * k / n - 4.5 : 0}%;right:${n > 1 ? 100 - 100 * (k + 1) / n - 4.5 : 0}%;background-image:url(assets/${g}.jpg)"></i></span>`).join('') + (n > 1 ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${Array.from({ length: n - 1 }, (_, k) => GLOW.map(([w, o]) => `<path stroke-width="${w}" opacity="${o}" d="${path(edge(k + 1))}"/>`).join('')).join('')}</svg>` : '');
    SL.append(d); return d;
  }
  async function intro(again) {
    const me = ++run; mClose(); SL.innerHTML = ''; TX.innerHTML = ''; EN.hidden = true; SK.hidden = false; BR.style.transform = ''; I.hidden = false; I.classList.remove('out'); body.classList.add('is-intro');
    D.intro.flatMap(s => s.p || [s.img]).forEach(g => { new Image().src = `assets/${g}.jpg`; }); await wait(500);
    for (let i = 0; i < D.intro.length; i++) { if (me !== run) return; const s = D.intro[i], d = slide(s); TX.innerHTML = ''; tear(d, 1150, 50); BR.style.transform = `scaleX(${(i + 1) / (D.intro.length + 1)})`; await sleep(420); if (me !== run) return; TX.innerHTML = s.t.split(CJK ? '|' : ' ').map((w, k) => `<span style="--i:${k}">${w}</span>`).join(CJK ? '' : ' '); await wait(2300 + s.t.length * (CJK ? 80 : LANG === 'en' ? 36 : 62)); if (me !== run) return; $$('div', SL).slice(0, -1).forEach(o => o.remove()); }
    if (me === run) ending();
  }
  function ending() { TX.innerHTML = ''; SK.hidden = true; BR.style.transform = 'scaleX(1)'; const d = slide({ img: 'place/tower' }); tear(d, 1300, 50).then(() => $$('div', SL).slice(0, -1).forEach(o => o.remove())); EN.hidden = false; $('.btn', EN).focus({ preventScroll: true }); }
  const leave = () => { run++; I.classList.add('out'); body.classList.remove('is-intro'); try { sessionStorage.setItem('th.seen', '1'); } catch {} setTimeout(() => { if (I.classList.contains('out')) { I.hidden = true; SL.innerHTML = ''; } }, 1100); };
  SK.onclick = e => { e.stopPropagation(); run++; ending(); }; $('.btn', EN).onclick = e => { e.stopPropagation(); leave(); }; I.onclick = () => { if (EN.hidden && skipWait) skipWait(); };

  show(location.hash.slice(1) || 'world'); let seen = false; try { seen = sessionStorage.getItem('th.seen'); } catch {}
  if (seen || location.hash.length > 1) { I.hidden = true; body.classList.remove('is-intro'); } else intro();
  try { const y = +sessionStorage.getItem('th.y'); sessionStorage.removeItem('th.y'); if (y && seen) setTimeout(() => scrollTo(0, y), 60); } catch {}
})();
