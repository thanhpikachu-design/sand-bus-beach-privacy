// Everything around the 3D scene in the browser: the same screens as the Android app (HomeScreen.kt, PlayScreen.kt, Sheets.kt), built from its pictures, words and signs.
// data.js (made by tools/build_web.py) brings KEYS, LANGS, ICONS, STORE, ADS and VERSION. The game itself answers through window.bdj (web Main.kt).
// Saving, language, sound, videos, sharing: whatever differs between our site and the game portals is asked of window.PORTAL (web/nen_tang), never decided here.
(() => { 'use strict';
const $ = (s, r = document) => r.querySelector(s), el = id => document.getElementById(id), ui = el('ui'), veil = el('veil');
const MODES = ['lot', 'loop', 'drop'], ART = {LIFT: 'lift', CALL: 'call', SHUFFLE: 'shuffle', HINT: 'bulb'};
const P = window.PORTAL, {query, box, own, touch} = P, {apple, installed: standalone} = own ? A2HS : {apple: false, installed: true}, android = own && /Android/i.test(navigator.userAgent), page = document.documentElement;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
let words = {}, lang = 'en', h = null, S = null, screen = '', sheet = '', mode = 'lot', levels = 'lot', intro = null, day = null, offered = false, install = null, last = '', saved = 0, busy = false; page.classList.toggle('touch', touch);

// ---- words ----------------------------------------------------------------------------------------------------------------
const T = (k, ...a) => (words[k] ?? k).replace(/%(\d)\$[sd]/g, (_, i) => a[i - 1] ?? '');
/** The best language for the browser, or for the portal: exact, then the same tongue; Chinese by its script. */
function guess() {
  const have = LANGS.map(l => l[0]); for (const raw of P.language ? [P.language] : navigator.languages || [navigator.language || 'en']) {
    const t = raw.replace('_', '-'), b = t.split('-')[0].toLowerCase(), as = {tl: 'fil', iw: 'he', in: 'id'}[b] || b; const hit = have.find(x => x.toLowerCase() === t.toLowerCase()); if (hit) return hit;
    if (b === 'zh') return /hant|tw|hk|mo/i.test(t) ? 'zh-TW' : 'zh-CN'; if (b === 'sr' && /latn/i.test(t)) return 'sr-Latn'; if (have.includes(as)) return as;
  } return 'en'; }
async function speak(tag) {
  lang = tag && LANGS.some(l => l[0] === tag) ? tag : guess(); let list; try { list = await (await fetch(`words/${lang}.json`)).json(); } catch { lang = 'en'; list = await (await fetch('words/en.json')).json(); }
  words = Object.fromEntries(KEYS.map((k, i) => [k, list[i]])); document.documentElement.lang = lang; document.documentElement.dir = /^(ar|ur|he)$/.test(lang) ? 'rtl' : 'ltr'; $('#load b').textContent = T('app_name'); document.title = `${T('app_name')} – ${T('mode_lot')}`; }

// ---- pieces ---------------------------------------------------------------------------------------------------------------
const icon = n => { const [line, fill, pen] = ICONS[n]; const e = `<g class="e" stroke-linecap="round" stroke-linejoin="round">${fill ? `<path d="${fill}" stroke-width="3.4"/>` : ''}${line ? `<path d="${line}" stroke-width="${pen + 3.2}"/>` : ''}</g>`; return `<svg class="i${n === 'BACK' ? ' turn' : ''}" viewBox="0 0 24 24" aria-hidden="true">${e}<g stroke-linecap="round" stroke-linejoin="round">${fill ? `<path d="${fill}" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width=".8"/>` : ''}${line ? `<path d="${line}" fill="none" stroke="currentColor" stroke-width="${pen}"/>` : ''}</g></svg>`; };
const art = (n, c = '') => `<img src="art/${n}.webp" alt=""${c ? ` class="${c}"` : ''}>`, title = (t, tag = 'span', c = '') => `<${tag} class="t ${c}" data-fit>${esc(t)}</${tag}>`;
const button = (act, inside, c, name, v) => `<button class="b ${c}" data-a="${act}"${v != null ? ` data-v="${esc(v)}"` : ''}${name ? ` aria-label="${esc(name)}" title="${esc(name)}"` : ''}><span>${inside}</span></button>`;
// Marks a button that starts a video: our own play sign with the letters AD. What the player gets always stands beside it.
const AD = '<span class="adb" dir="ltr"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M1 1L9 6L1 11Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>AD</span>';
const wide = (act, text, c = '', {i, a, tail, v} = {}) => button(act, (i === 'VIDEO' ? AD : i ? icon(i).replace('viewBox', 'style="color:#fff" viewBox') : '') + (a ? art(a) : '') + title(text) + (tail != null ? `<span class="t" dir="ltr">${tail}</span>` : ''), 'w ' + c, '', v);
/** Google Play: always there on Android phones, pale until the game is in the store; elsewhere only once it is. */
const market = c => STORE || android ? wide('open', T('web_store'), 'blue ' + c + (STORE ? '' : ' off'), {i: 'PLAY', v: STORE}).replace('<button', STORE ? '<button' : '<button disabled') : '';
/** Painted round buttons; what has no picture of its own stands on the plain one. */
const ROUND = {GEAR: 'gear', HOME: 'home', BACK: 'back', CLOSE: 'close', RETRY: 'retry', SHARE: 'share', SOUND: 'sound', MUSIC: 'music', PAUSE: 'pause', PLAY: 'play', PLUS: 'plus', CHECK: 'check', GLOBE: 'globe'};
const sign = (act, i, name, c = 'blue', v) => ROUND[i] ? `<button class="s kit${c === 'lock' ? ' mute' : ''}" data-a="${act}"${v != null ? ` data-v="${esc(v)}"` : ''} aria-label="${esc(name)}" title="${esc(name)}">${art('kit_' + (c === 'lock' && i === 'SOUND' ? 'mute' : ROUND[i]), i === 'BACK' ? 'turn' : '')}</button>` : button(act, icon(i).replace('viewBox', 'style="color:#fff" viewBox'), 's ' + c, name, v);
const purse = n => `<div class="purse">${art('art_coin')}<span>${n.toLocaleString('en-US')}</span></div>`, prize = p => `<span class="prize">${art('art_coin')}+${p.coins}${p.tool ? ` ${art('art_' + ART[p.tool])}×${p.count}` : ''}</span>`;
/** A painted square button of the home screen, with a red sign: a number, or empty for a dot. */
const square = (act, n, name, v, c = '', mark = null) => `<button class="q ${c}" data-a="${act}"${v ? ` data-v="${v}"` : ''} aria-label="${esc(name)}" title="${esc(name)}">${art('kit_' + n)}${mark == null ? '' : `<em class="${mark === '' ? 'dot' : ''}">${mark}</em>`}</button>`;
/** The painted seaside of the season in the light of the hour, see Daylight in the engine; [fest] adds the decorations of a festival. */
let sea = ''; const flakes = Array.from({length: 24}, (_, i) => `<i style="left:${(i * 38.1) % 100}%;--s:${(3 + i * 7 % 5).toFixed(0)}px;animation-duration:${(13 + i * 5 % 11)}s;animation-delay:-${(i * 6.18 % 20).toFixed(1)}s"></i>`).join('');
// Đồ lễ: màn ngang đứng trên tranh nền, màn dọc đứng ngay trên hàng nút (bản thứ hai nằm trong .side). Pháo hoa luôn ở trên trời.
const FEST = [['xm', 'fest_tree', 'fest_presents'], ['ny', 'fest_balloons', 'fest_balloons'], ['ea', 'fest_basket', 'fest_tulips']];
const deco = (n, sky) => FEST[n] ? `<div class="deco ${FEST[n][0]}">${sky && n === 1 ? art('fest_fireworks').repeat(3) : ''}${art(FEST[n][1], 'l')}${art(FEST[n][2], 'r')}</div>` : '';
const seaside = fest => { const a = bdj.air(), n = [a.season, a.fest, a.light].join(); if (fest) sea = n; const k = '#' + a.light.toString(16).padStart(6, '0'); return `<div class="sea" style="--wide:url(art/home_wide_${a.season}.webp);background-image:url(art/home_${a.season}.webp);background-color:${k}"></div>${a.season === 1 ? '' : `<div class="fall f${a.season}" aria-hidden="true">${flakes}</div>`}${fest ? deco(a.fest, true) : ''}`; };
setInterval(() => { if (screen === 'home' && !sheet && !document.hidden && window.bdj) { const a = bdj.air(); if ([a.season, a.fest, a.light].join() !== sea) paint(); } }, 20000);
const dots = (n, c = '') => { const on = n ? (n - 1) % 7 + 1 : 0; return `<div class="dots ${c}">${[1, 2, 3, 4, 5, 6, 7].map(i => `<i${i <= on ? ' class="on"' : ''}></i>`).join('')}${art('art_ticket')}</div>`; };
const card = (head, body, {c = '', close = 'close', k = ''} = {}) => `<section class="card ${k}" role="dialog" aria-modal="true" aria-label="${esc(head)}">${title(head, 'h2', c)}${close ? sign(close, 'CLOSE', T('close'), 'red') : ''}<div>${body}</div></section>`;
/** Lettering that is too wide for its place gets smaller. */
function fit(root) { for (const e of root.querySelectorAll('[data-fit]')) { e.style.fontSize = ''; let s = parseFloat(getComputedStyle(e).fontSize); const least = s * .55; const head = e.tagName === 'H2', p = head || e.tagName === 'SMALL' ? e : e.parentElement, line = document.createRange(); line.selectNodeContents(e);
  const wide = () => line.getBoundingClientRect().width / e.getBoundingClientRect().width * e.offsetWidth > e.clientWidth - 32;   // chữ canh giữa tràn đều hai bên nên scrollWidth không thấy
  const two = e.closest('.two'), room = two && two.closest('button').clientHeight * .8;   // hai dòng chữ trong nút quảng cáo không chạm viền nút
  while (s > least && (head && wide() || two && two.offsetHeight > room || e.scrollWidth > e.clientWidth + 1 && e.clientWidth || p.scrollWidth > p.clientWidth + 1)) { s -= 1; e.style.fontSize = s + 'px'; } } }
let toastAt = 0; function say(k, v) { const t = el('toast'); t.textContent = T(k, v); t.classList.toggle('up', screen === 'play'); t.classList.add('on'); clearTimeout(toastAt); toastAt = setTimeout(() => t.classList.remove('on'), 2300); }
const flag = (k, d) => bdj.flag(k, d);

// ---- sound ----------------------------------------------------------------------------------------------------------------
const NAMES = 'tap start bump dock board hop full leave nospot ice thaw reveal roll lift drop call shuffle unlock coin star win stuck'.split(' '), SCALE = [0, 2, 4, 7, 9, 12, 14, 16], buffers = {};
let ctx = null, stale = false, tune = null, wanted = 0, tuned = -1, run = 0, boarded = 0; const heard = {};
/** A sound that did not come is asked for again: on a weak network the whole visit would miss it. */
const fetched = (n, i = 0) => fetch(`snd/${n}.mp3`).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)).then(b => { buffers[n] = b; }).catch(() => { if (i < 3) setTimeout(fetched, [1000, 4000, 15000][i], n, i + 1); });
/** iPhone cuts an AudioContext off while the player is in another app, in a call or in an ad. Afterwards it may say "running" and accept resume(), and stay silent for good; the music is an <audio> and comes back by itself. So after every break the first finished touch gets a new one. The decoded sounds are used again. */
function renew() {
  const C = window.AudioContext || window.webkitAudioContext, old = ctx; if (!C) return; stale = false; ctx = new C(); const me = ctx; me.onstatechange = () => { if (me === ctx && me.state === 'interrupted') stale = true; };
  if (old) { old.onstatechange = null; try { old.close().catch(() => {}); } catch { /* Closed already. */ } } else for (const n of NAMES) fetched(n); }
/** A phone without a free sound device answers no; the next touch asks again. */
const stir = () => { try { ctx.resume().catch(() => {}); } catch { /* The next touch. */ } };
function wake(e) { if (!ctx || stale && !still() && /^(pointerup|touchend|click|keydown)$/.test(e?.type)) renew(); if (!ctx) return; if (ctx.state !== 'running' && !still()) stir(); music(); }
/** Every reason to be silent but the player's own switches: page hidden, an ad on the screen, stopped or muted by the portal. */
const still = () => document.hidden || P.held || !P.sound;
function hush() { if (ctx) { if (still()) { stale = true; try { ctx.suspend().catch(() => {}); } catch { /* Closed already. */ } } else stir(); } music(); }
P.change = () => { document.documentElement.classList.toggle('held', P.held); hush(); window.bdj?.videos(P.videos); };
/** The saved game came late: the player goes on in the same place, with everything that was there before. */
P.restored = () => { if (!window.bdj || !S) return; load(); bdj.dress(S.fleet, S.scenery, S.hour); bdj.coins(0); hush(); speak(box.get('lang')).then(() => { if (screen === 'home' && !sheet) { mode = S.last; home(); } else paint(); }); };
function music() {
  if (!ctx || !window.bdj) return; if (!flag('music', true) || still()) { tune?.pause(); return; }
  if (tuned !== wanted) { tune?.pause(); tune = new Audio(`snd/music${wanted}.mp3`); tune.loop = true; tune.volume = .32; tuned = wanted; } tune.play().catch(() => {}); }
function play(n, volume = 1, rate = 1) { if (!ctx || !buffers[n] || still() || !flag('sound', true)) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buffers[n]; s.playbackRate.value = Math.min(2, Math.max(.5, rate)); g.gain.value = volume; s.connect(g).connect(ctx.destination); s.start(); }
const feel = ms => { if (touch && navigator.vibrate && flag('shake', true)) navigator.vibrate(ms); }, up = n => 2 ** (n / 12), starAt = s => 520 + s * 260;
function cue(k, value) {
  const now = performance.now(); if (now - (heard[k] || 0) < ({PUFF: 45, POUR: 55, ICE_STEP: 60}[k] || 20)) return; heard[k] = now;
  switch (k) {
    case 'START': play('start', .8, .94 + Math.random() * .12); feel(8); break; case 'BUMP': play('bump', .95); feel(28); break;
    case 'POUR': run = now - boarded < 700 ? Math.min(run + 1, SCALE.length - 1) : 0; boarded = now; play('board', .75, up(SCALE[run] - 5)); break;
    case 'FULL': play('full', .85); feel(16); break; case 'NO_SPOT': play('nospot', .9); feel([18, 40, 18]); break; case 'PUFF': case 'CARTED': break; case 'LIFT_OFF': play('hop', .7); feel(8); break; case 'BAND': play('full', .9, up(Math.min(7, Math.max(0, value - 1)) * 2)); feel(16); break; case 'DROP': play('drop', .9); feel(28); break; case 'STUCK': play('stuck', .7); feel(28); break;
    case 'WIN': play('win'); feel(28); for (let s = 0; s < value; s++) setTimeout(() => { play('star', .9, up(s * 3)); feel(14); }, starAt(s)); break;
    default: { const v = {DOCK: ['dock', .8], LEAVE: ['leave', .55], THAW: ['thaw', .8], ICE_STEP: ['ice', .5], REVEAL: ['reveal', .6], ROLL_OUT: ['roll', .7], LIFT: ['lift', .8], CALL: ['call', .8], SHUFFLE: ['shuffle', .85], UNLOCK: ['unlock', .9], TAP: ['tap', .5]}[k]; if (v) play(...v); } } }

// ---- videos for help --------------------------------------------------------------------------------------------------------
// Only what the player asks for: one tap, one video, one prize. Where they come from is up to the portal.
/** A card that comes by itself takes no taps for a moment: they were meant for the vehicles under it, and one of its buttons opens an ad. */
let calm = 0;
let film = null, wish = null, dry = 0; const videos = () => P.canVideo() && Date.now() > dry;
/** The prize comes only after the whole video. Nothing to show, a blocked script or a closed video: the game goes on as before. */
function watch(name, prize) {
  if (film) return; if (P.consent?.needed()) { wish = [name, prize, sheet]; show('ads'); return; }
  // A video that opened late may end when the player is somewhere else: then it is paid with coins.
  const here = () => [last, h?.mode, h?.number].join(), at = here(); let seen = false; const me = film = {}, end = won => { if (film !== me) return; film = null; clearTimeout(late); el('film').hidden = true; hush(); if (won) { if (here() !== at || prize() === false) { bdj.coins(50); say('gift_done'); } } else if (!seen) { dry = Date.now() + 60000; say('no_video'); if (screen === 'play' || sheet) cards(true); } };
  $('#film p').textContent = T('loading'); el('film').hidden = false; const late = setTimeout(() => { if (!seen) end(false); }, own ? 9000 : 20000);
  P.video(name, {sound: flag('sound', true), live: () => film === me, open: () => { film ??= me; seen = true; clearTimeout(late); }, end}); }
/** On the portals the button says in words that a video comes; on our site the picture does. */
const free = (act, text, c = '', o = {}) => !videos() ? '' : own ? wide(act, text, c, {i: 'VIDEO', ...o}) : wide(act, text, c + ' ad', {i: 'VIDEO', ...o}).replace(/(<span class="t " data-fit>.*?<\/span>)/, `<span class="two">$1<small data-fit>${esc(T('ad_watch'))}</small></span>`);
/** Between two rounds the portal may show an ad. The first wins stay without, and our own site never has one. */
async function rest(name, go) { if (!P.breaks || S.wins < 3) return go(); if (busy) return; busy = true; const slow = setTimeout(() => { $('#film p').textContent = ''; el('film').hidden = false; }, 500); try { await P.rest(name); } catch { /* No ad then. */ } clearTimeout(slow); el('film').hidden = true; busy = false; go(); }
/** News for the portal and for our own numbers: where players stop. */
const tell = (what, x) => { P.say('level_' + what, {world: x.mode, level: String(x.number)}); const n = {started: 'progression_started', completed: 'progression_completed', failed: 'progression_failed'}[what]; if (n) P.note(n, {level_id: x.mode + '_' + x.number, step_index: x.number, mode: x.mode, stars: what === 'completed' ? x.stars : undefined}); };

// ---- celebration ------------------------------------------------------------------------------------------------------------
const paper = el('party'), pen = paper.getContext('2d'); let scraps = [], coins = [], began = 0, going = false; 
function throwPaper(power) { scraps = Array.from({length: 34 + 26 * power}, (_, i) => { const l = i % 2 === 0, a = (52 + Math.random() * 32) * Math.PI / 180, v = 1.15 + Math.random() * 1.2; return {x: l ? -.03 : 1.03, vx: Math.cos(a) * v * (l ? .62 : -.62), vy: -Math.sin(a) * v, at: .25 + (i >> 1) % power * .42 + Math.random() * .12, s: .6 + Math.random() * .5, c: ['#ff4f63', '#3e8bff', '#46cc57', '#ffc72e', '#9258f5', '#ff8a2b', '#ff7ec4', '#2cc9de'][Math.random() * 8 | 0], spin: Math.random() * 14 - 7, turn: 5 + Math.random() * 8, round: Math.random() < .25}; }); began = performance.now(); draw(); }
const coin = new Image(); coin.src = 'art/art_coin.webp';
/** Pictures of the play styles, asked for early: the home screen waits for them, but never longer than a second and a half. */
const faces = Promise.race([Promise.all(MODES.map(x => { const i = new Image(); i.src = `art/mode_${x}.webp`; return i.decode().catch(() => {}); })), new Promise(ok => setTimeout(ok, 1500))]);
/** Coins on their way from the prize to the purse. */
function fly(from, to) { if (!from || !to) return; const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), t = performance.now(); coins = Array.from({length: 9}, (_, i) => ({i, t, x: a.left + a.height / 2, y: a.top + a.height / 2, u: b.left + b.height / 2, v: b.top + b.height / 2})); draw(); }
function draw() { if (going) return; going = true; requestAnimationFrame(frame); }
function frame() {
  const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, H = innerHeight, now = performance.now(); if (paper.width !== Math.round(w * d) || paper.height !== Math.round(H * d)) { paper.width = Math.round(w * d); paper.height = Math.round(H * d); } pen.setTransform(d, 0, 0, d, 0, 0); pen.clearRect(0, 0, w, H); let alive = false; const s = (now - began) / 1000;
  if (s < 4.4) for (const p of scraps) { const t = s - p.at; alive = true; if (t <= 0) continue; const e = (1 - Math.exp(-1.7 * t)) / 1.7, x = p.x * w + p.vx * e * H * .62 + Math.sin(t * 3 + p.turn) * 8, y = (.8 + p.vy * e + .62 * (t - e)) * H; if (y > H + 12) continue; const f = Math.cos(t * p.turn), k = 12 * p.s; pen.save(); pen.translate(x, y); pen.rotate(p.spin * t); pen.scale(1, Math.max(.12, Math.abs(f))); pen.fillStyle = p.c; pen.globalAlpha = f < 0 ? .84 : 1; pen.beginPath(); p.round ? pen.arc(0, 0, k * .42, 0, 7) : pen.rect(-k / 2, -k * .34, k, k * .68); pen.fill(); pen.restore(); }
  for (const c of coins) { const k = ((now - c.t) / 750 - c.i * .055) / .8; if (k < 1) alive = true; if (k <= 0 || k >= 1) continue; const e = k * k * (3 - 2 * k), a = c.i * 2.4, o = 46 * Math.sin(Math.min(1, k * 1.6) * Math.PI), z = 30 * (1.15 - .4 * k), q = Math.max(.2, Math.abs(Math.cos(k * 9 + c.i))); pen.drawImage(coin, c.x + (c.u - c.x) * e + Math.cos(a) * o - z * q / 2, c.y + (c.v - c.y) * e + Math.sin(a) * o - 30 * Math.sin(k * Math.PI) - z / 2, z * q, z); }
  if (alive) requestAnimationFrame(frame); else { going = false; scraps = []; coins = []; pen.clearRect(0, 0, w, H); } }

// ---- screens --------------------------------------------------------------------------------------------------------------
const load = () => S = bdj.read(today());
/** Behind a card that the player opened the level stands still, its clock too. In the settings the vehicles are shown, only the clock stands. */
const halt = () => bdj.still((screen !== 'play' || !!sheet || !!intro) && sheet !== 'settings');
/** Tells the engine which part of the window is free for the board. */
function place() { const s = $('.stage', ui); if (!s || !window.bdj) return; const r = s.getBoundingClientRect(); bdj.area(r.left, r.top, r.right, r.bottom); }
const modeCard = (x, small) => { const on = (small ? levels : mode) === x; return `<button class="mode${on ? ' on' : ''}" role="tab" aria-selected="${on}" data-a="${small ? 'tab' : 'mode'}" data-v="${x}">${art('mode_' + x)}<p>${title(T('mode_' + x))}${small ? '' : `<em>${S.open[MODES.indexOf(x)]}</em>`}</p></button>`; };
function paint() {
  load(); const fest = bdj.festReady(); halt();
  if (sheet === 'settings') ui.innerHTML = settings();
  else if (screen === 'home') {
    const n = S.run && S.run.mode === mode ? S.run.number : S.open[MODES.indexOf(mode)], logo = T('logo').split('|');
    const go = T(S.run && S.run.mode === mode ? 'resume' : 'play');
    ui.innerHTML = `<main class="home">${seaside(true)}<div class="in"><div class="bar">${purse(S.coins)}<div class="x"></div>${sign('sheet', 'GEAR', T('settings'), 'blue', 'settings')}</div><h1 class="logo" aria-label="${esc(T('app_name'))}">${logo.map(l => title(l)).join('')}</h1><div class="side">${deco(bdj.air().fest)}<div>${square('sheet', 'gift', T('gift_title'), fest ? 'fest' : 'gift', fest || S.giftReady ? 'shake' : '', fest || S.giftReady ? '' : null)}${S.wins ? square('sheet', 'flame', T('streak') + ', ' + S.streak, 'streak', S.done ? '' : 'dim', S.streak || null) : ''}</div><div>${P.sharing ? sign('invite', 'SHARE', T('invite'), 'green') : ''}${standalone || apple ? '' : sign('sheet', 'PLUS', T('web_install'), 'gold', 'install')}</div></div><div class="menu">${MODES.length > 1 ? `<div class="modes" role="tablist">${MODES.map(x => modeCard(x)).join('')}</div>` : ''}<div class="go">${square('sheet', 'bus', T('vehicles'), 'settings', 'big')}<button class="b w play2 main" data-a="play"><span>${title(go)}${title(T('level_n', n))}</span></button>${square('map', 'map', T('levels'), '', 'big')}</div>${android ? market('get') : apple && !standalone ? wide('sheet', T('web_ios'), 'blue get', {i: 'PLUS', v: 'install'}) : ''}</div></div></main>`;
  } else if (screen === 'levels') {
    const k = MODES.indexOf(levels), open = S.open[k], hard = bdj.hard(levels); let g = '';
    for (let i = 1; i <= Math.max(hard.length, open); i++) { const lock = i > open, now = i === open, x = hard[i - 1] || 0, s = lock || now ? 0 : bdj.stars(levels, i); g += `<button class="b lv ${lock ? 'lock' : now ? 'gold' : x === 2 ? 'violet' : x === 1 ? 'red' : ''}" ${lock ? 'tabindex="-1" aria-disabled="true"' : 'data-a="level"'} data-v="${i}"><span><b class="t">${i}</b>${lock ? icon('LOCK') : now ? icon('PLAY') : `<span class="st">${[1, 2, 3].map(q => art(q <= s ? 'art_star' : 'art_star_off')).join('')}</span>`}</span>${x ? art('art_flame', 'h') : ''}</button>`; }
    ui.innerHTML = `<main class="levels">${seaside(false)}<div class="dusk"></div><div class="bar">${sign('back', 'BACK', T('back'))}${title(T('mode_' + levels), 'h1')}<div class="purse">${art('art_star')}<span>${S.sums[k]}</span></div></div>${MODES.length > 1 ? `<div class="tabs" role="tablist">${MODES.map(x => modeCard(x, true)).join('')}</div>` : ''}<p>${esc(T('about_' + levels))}</p><div class="grid">${g}</div></main>`;
    const now = $('.lv.gold', ui), box = $('.grid', ui); if (now) box.scrollTop = now.offsetTop - box.offsetTop - box.clientHeight / 2;
  } else if (screen === 'play' && h) {
    ui.innerHTML = `<main class="play"><div class="bar"><div>${sign('sheet', 'PAUSE', T('pause'), 'blue', 'pause')}</div><div class="badge h${h.hard}"><u><i style="width:6%"></i></u><div>${h.hard ? art('art_flame', 'fire') : ''}${title(T('level_n', h.number))}<b class="clock" hidden>${icon('CLOCK')}<span></span></b></div></div>${purse(h.coins)}</div><div class="stage"></div><div class="tools">${h.tools.map((t, i) => `<div class="tl" data-t="${t.id}">${button('tool', art('kit_' + t.id.toLowerCase()), 'tool', T('tool_' + (t.id === 'HINT' ? 'hint' : t.id.toLowerCase())) + (touch ? '' : ` (${i + 1})`), t.id)}<kbd>${i + 1}</kbd><em></em></div>`).join('')}</div><div class="coach" hidden></div></main>`; status();
    if (h.hard && !h.done) { const w = document.createElement('div'); w.className = 'warn ' + (h.hard === 2 ? 'violet' : 'red'); w.innerHTML = `<div>${art('art_flame', 'fire').repeat(h.hard + 1)}</div>${title(T(h.hard === 2 ? 'very_hard' : 'hard'))}`; ui.firstChild.append(w); setTimeout(() => w.remove(), 1950); }
  }
  fit(ui); place(); }
/** A long word for "level", a number with three digits, the clock and a full purse share one line: the text gets smaller before it leaves its frame. Measured only when one of them changes its length. */
let snugged = '';
function snug() {
  const b = $('.badge>div', ui); if (!b) return; const k = [lang, h.number, h.clock >= 0, h.coins.toLocaleString('en-US').length, innerWidth, innerHeight, b.dataset.ok].join(); if (k === snugged) return;
  b.style.transform = ''; const s = getComputedStyle(b.parentNode), room = b.parentNode.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), r = document.createRange(); r.selectNodeContents(b); const need = r.getBoundingClientRect().width;
  if (need > room + 1) b.style.transform = `scale(${Math.max(.6, room / need)})`; b.dataset.ok = 1; snugged = [lang, h.number, h.clock >= 0, h.coins.toLocaleString('en-US').length, innerWidth, innerHeight, 1].join(); }
/** Numbers of the running level, without building the screen anew. */
function status() {
  if (screen !== 'play' || sheet === 'settings' || !$('.play', ui)) return; $('.badge i', ui).style.width = Math.max(6, 100 * h.done / Math.max(1, h.total)) + '%'; const p = $('.purse', ui), n = p.lastChild, c = h.coins.toLocaleString('en-US'); if (n.textContent !== c) { const more = h.coins > +n.textContent.replace(/,/g, ''); n.textContent = c; if (more) { p.classList.remove('up'); void p.offsetWidth; p.classList.add('up'); } }
  for (const t of h.tools) { const e = $(`[data-t=${t.id}]`, ui); if (!e) continue; const m = e.lastChild; m.textContent = t.n || ''; m.className = t.n ? '' : 'no'; e.classList.toggle('busy', t.id === 'HINT' && h.thinking); e.classList.toggle('on', t.id === 'LIFT' && h.choosing); }
  const w = $('.clock', ui); w.hidden = h.clock < 0; $('.bar', ui).classList.toggle('timed', h.clock >= 0); if (h.clock >= 0) { const t = Math.floor(h.clock / 60) + ':' + String(h.clock % 60).padStart(2, '0'), e = w.lastChild; if (e.textContent !== t) { e.textContent = t; w.setAttribute('aria-label', T('clock') + ' ' + t); const low = h.clock <= 20; w.classList.toggle('low', low); if (low && h.clock) { w.style.animation = 'none'; void w.offsetWidth; w.style.animation = ''; } } }
  snug();
  const k = $('.coach', ui), text = h.phase !== 'PLAY' ? '' : h.choosing ? T('note_pick') : h.coach > 0 ? T(['coach_' + h.mode, 'new_key', 'new_pair', 'new_ice', 'new_hidden'][h.coach - 1]) : ''; const was = k.hidden; k.hidden = !text; if (text) k.textContent = text; if (was !== k.hidden) place(); }

// ---- cards ----------------------------------------------------------------------------------------------------------------
const shop = (head, picture, text, price, buy) => card(head, `<div class="disc">${art(picture)}</div><p>${esc(text)}</p>${free('free', own ? T('free') : head, 'main', {v: buy})}${wide(buy, String(price), 'gold' + (videos() ? '' : ' main'), {a: 'art_coin'})}`, {close: 'dismiss', k: 'duo'});
/** Challenge a friend: our own card with a link, or the portal's own window. */
const dare = c => P.sharing ? wide(P.sharing === 'link' ? 'sheet' : 'dare', T('share_title'), c + 'violet', {i: 'SHARE', v: 'share'}) : '';
/** What a helper does in this way of playing, and the flag that the player has been told. */
const help = t => T(h.mode === 'drop' && t !== 'HINT' ? t.toLowerCase() + '_drop' : 'about_' + t.toLowerCase()), told = t => (h.mode === 'drop' ? 'seen_DROP_' : 'seen_') + t;
const CARDS = {
  win() { const a = h.stars; return card(T(['', 'win_ok', 'win_good', 'win_title'][a]), `<div class="stars">${[0, 1, 2].map(i => `<span>${art('art_star_off', 'off')}${i < a ? art('art_star', 'got').replace('<img', `<img style="animation-delay:${starAt(i) - 170}ms"`) : ''}</span>`).join('')}</div><div class="sum">${art('art_coin')}<span class="t">+${h.reward * (h.doubled ? 2 : 1)}</span></div>${h.bonus ? `<small class="bonus">${icon('CLOCK')}+${h.bonus}</small>` : ''}${day ? `<button class="lit${day.prize ? ' big' : ''}" data-a="sheet" data-v="streak">${art('art_flame', 'fire')}<div>${esc(T('streak'))}${day.prize ? prize(day.prize) : dots(day.days)}</div><span class="t">${day.days}</span></button>` : ''}${h.doubled ? '' : free('double', T('win_double'), 'gold', {tail: '×2'})}${wide('next', T('next'), 'big main', {i: 'PLAY'})}<div class="row">${sign('home', 'HOME', T('home'))}${sign('retry', 'RETRY', T('restart'))}${dare('low ')}</div>`, {c: 'green', close: '', k: 'win duo'}).replace('<div>', art('fleet_' + S.fleet, 'fans') + '<div>'); },
  stuck() {
    const tool = h.canSpot ? null : h.rescue || 'LIFT', can = true, t = tool && h.tools.find(x => x.id === tool), price = t ? t.price : h.spotPrice;
    return card(T('stuck_title'), `${art(h.canSpot ? 'fleet_' + S.fleet : 'art_' + ART[tool]).replace('<img', '<img style="height:112px;max-width:150px;object-fit:contain"')}${can ? `<p>${esc(h.canSpot ? T('stuck_lot') : help(tool))}</p>` : ''}${can ? (t && t.n ? wide('use', T('use'), 'main', {tail: t.n, v: tool}) : (saved < P.revives ? free('freeon', T('go_on'), 'main', {v: tool || ''}) : '') + wide('goon', T('go_on'), 'gold' + (videos() && saved < P.revives ? '' : ' main'), {a: 'art_coin', tail: price, v: tool || ''})) : ''}<div class="row">${wide('retry', T('restart'), 'low blue', {i: 'RETRY'})}${sign('home', 'HOME', T('home'))}</div>`, {c: 'red', close: '', k: 'duo'}); },
  /** The time is up: the board stays, more time for a video or coins. */
  late: () => card(T('time_up'), `<div class="disc red">${icon('CLOCK')}</div><p>${esc(T('time_more'))}</p>${saved < P.revives ? free('freetime', T('go_on'), 'main') : ''}${wide('moretime', T('go_on'), 'gold' + (videos() && saved < P.revives ? '' : ' main'), {a: 'art_coin', tail: h.timePrice})}<div class="row">${wide('retry', T('restart'), 'low blue', {i: 'RETRY'})}${sign('home', 'HOME', T('home'))}</div>`, {c: 'red', close: '', k: 'duo'}),
  offer: () => shop(T('tool_' + h.offer.toLowerCase()), 'art_' + ART[h.offer], help(h.offer), h.offerPrice, 'buy'), spot: () => shop(T('spot_title'), 'fleet_' + S.fleet, T('spot_text'), h.spotPrice, 'spot'),
  intro: () => card(T('tool_' + intro.toLowerCase()), `<div class="disc">${art('art_' + ART[intro])}</div><p>${esc(help(intro))}</p>${wide('first', T('use'), 'main')}`, {k: 'duo'}),
  pause: () => card(T('pause'), `${wide('close', T('resume'), 'main', {i: 'PLAY'})}${wide('retry', T('restart'), 'blue', {i: 'RETRY'})}${dare('')}<div class="row">${sign('home', 'HOME', T('home'))}${sign('flip', 'SOUND', T('sound'), flag('sound', true) ? 'blue' : 'lock', 'sound')}${sign('flip', 'MUSIC', T('music'), flag('music', true) ? 'blue' : 'lock', 'music')}${sign('sheet', 'GEAR', T('settings'), 'blue', 'settings')}</div>`),
  gift: () => card(T('gift_title'), `<div class="days">${S.gifts.map((g, i) => { const d = i + 1, past = d < S.giftDay || d === S.giftDay && !S.giftReady; return `<div class="${past ? 'past' : d === S.giftDay ? 'now' : ''}">${esc(T('day_n', d))}<span>${art(d === 7 ? 'art_coins' : 'art_coin')}${g.tool ? art('art_' + ART[g.tool]) : ''}</span><b>+${g.coins}${past ? ' ✓' : ''}</b></div>`; }).join('')}</div>${S.giftReady ? free('take', T('gift_take'), 'gold', {tail: '×2', v: 2}) + wide('take', T('gift_take'), 'main', {i: 'CHECK', v: 1}) : `<p class="sm">${esc(T('gift_wait'))}</p>`}`, {c: 'violet', k: 'duo'}),
  fest() { const f = bdj.air().fest, g = bdj.festGift(); return card(T(own || f === 1 ? 'fest_' + f : 'gift_title'), `${art(['fest_presents', 'fest_balloons', 'fest_basket'][f], 'treat')}<p>${esc(T('fest_text'))}</p><div class="sum">${art('art_coin')}<span class="t">+${g.coins}</span>${art('kit_' + g.tool.toLowerCase())}<span class="t">+${g.count}</span></div>${free('fested', T('gift_take'), 'gold', {tail: '×2', v: 2})}${wide('fested', T('gift_take'), 'main', {i: 'CHECK', v: 1})}`, {c: ['red', 'orange', 'green'][f], k: 'duo'}); },
  streak: () => card(T('streak'), `<div class="big-fire${S.streak ? '' : ' off'}">${art('art_flame', S.done ? 'fire' : '')}<span class="t">${S.streak}</span></div>${dots(S.streak, 'l')}<p><b>${esc(T(S.done ? 'streak_done' : 'streak_today'))}</b></p>${S.lost && videos() ? `<div class="lost"><b>${esc(T('streak_lost', S.lost))}</b>${free('mend', T('streak_mend'), 'gold')}</div>` : ''}<div class="line"><span>${esc(T('streak_goal', S.goal))}</span>${prize(S.goalPrize)}</div><div class="line">${art('art_ticket').replace('<img', '<img style="height:40px"')}<span>${esc(T('streak_ticket'))} <span dir="ltr">${S.tickets}/2</span><small>${esc(T('streak_ticket_text'))}</small></span></div>`),
  ads: () => card(T('ask_ads_title'), `<p>${esc(T('ask_ads_brief'))}</p>${wide('agree', T('yes'), 'main', {i: 'VIDEO'})}`, {close: 'refuse'}),
  share() { const [t, u] = challenge(), e = encodeURIComponent; return card(T('share_title'), `<div class="pic">${art('mode_' + h.mode)}${title(T('share_head'), 'span')}</div><p>${esc(t)}</p>${navigator.share ? wide('send', T('share_link'), 'main', {i: 'SHARE'}) : `<div class="to">${[['WhatsApp', `https://wa.me/?text=${e(t + '\n' + u)}`], ['Telegram', `https://t.me/share/url?url=${e(u)}&text=${e(t)}`], ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${e(u)}`], ['X', `https://x.com/intent/post?text=${e(t)}&url=${e(u)}`]].map(([n, l]) => wide('open', n, 'low blue', {v: l})).join('')}</div>`}<input class="url" readonly value="${esc(u)}" aria-label="${esc(T('share_link'))}">`, {c: 'violet'}); },
  install: () => card(T(apple ? 'web_ios' : 'web_install'), `<img src="icon/192.png" class="face" alt="">${apple ? `<ol class="steps scroll">${A2HS.steps(lang).map(s => `<li><span class="ap">${s.svg}</span><span>${esc(s.text)}${s.more ? `<small>${esc(s.more)}</small>` : ''}</span></li>`).join('')}</ol>` : install ? wide('install', T('web_install'), 'main', {i: 'PLUS'}) : `<p>${esc(T('web_menu'))}</p>`}${apple ? '' : market('')}`),
  language: () => card(T('language'), `<div class="langs" role="radiogroup">${[...(own ? [['', T('language_auto')]] : []), ...LANGS].map(([t, n]) => { const on = (box.get('lang') || (own ? '' : lang)) === t; return `<button role="radio" aria-checked="${on}" class="${on ? 'on' : ''}" data-a="lang" data-v="${t}"><b lang="${t || lang}">${esc(n)}</b>${on ? '✓' : ''}</button>`; }).join('')}</div>`),
};
const pick = (kind, list, now, w) => `<div class="picks" role="radiogroup">${list.map(([k, a, v]) => `<button class="pk${w ? ' wide' : ''}${v === now ? ' on' : ''}" role="radio" aria-checked="${v === now}" data-a="dress" data-v="${kind}:${v}">${art(a)}<span data-fit>${esc(T(k))}</span></button>`).join('')}</div>`;
const line = (i, k, on, text) => `<button class="line" role="switch" aria-checked="${on}" data-a="flip" data-v="${k}">${icon(i)}<span>${esc(T(k === 'shake' ? 'vibration' : k))}${text ? `<small>${esc(T(text))}</small>` : ''}</span><i class="tg"></i></button>`, go = (i, k, act, v) => `<button class="line" data-a="${act}"${v ? ` data-v="${v}"` : ''}>${icon(i)}<span>${esc(T(k))}</span></button>`;
const settings = () => `<main class="set"><div class="stage"></div>${card(T('settings'), `<div class="scroll"><h3>${esc(T('vehicles'))}</h3>${pick('fleet', [0, 1, 2, 3, 4, 5].map(n => ['vehicle_' + n, 'fleet_' + n, n]), S.fleet)}<h3>${esc(T('scenery'))}</h3>${pick('scenery', ['look_auto', 'spring', 'summer', 'autumn', 'winter'].map((k, i) => [k, 'look_' + (i ? i - 1 : 'auto'), i - 1]), S.scenery, true)}<h3>${esc(T('hour'))}</h3>${pick('hour', ['look_auto', 'dawn', 'noon', 'dusk', 'night'].map((k, i) => [k, 'hour_' + (i ? i - 1 : 'auto'), i - 1]), S.hour, true)}<h3>${esc(T('play_with'))}</h3>${line('SOUND', 'sound', flag('sound', true))}${line('MUSIC', 'music', flag('music', true))}${touch && navigator.vibrate ? line('SHAKE', 'shake', flag('shake', true)) : ''}${line('CLOCK', 'clock', flag('clock', true), 'clock_text')}${line('SHAPES', 'shapes', flag('shapes', false), 'shapes_text')}<h3>${esc(T('more'))}</h3>${go('GLOBE', 'language', 'sheet', 'language')}${standalone ? '' : go('PLUS', 'web_install', 'sheet', 'install')}${STORE ? go('PLAY', 'web_store', 'open', STORE) : ''}${P.sharing ? go('SHARE', 'invite', 'invite') : ''}${own ? go('SHIELD', 'privacy', 'open', '../privacy/') : ''}${P.consent?.open() ? go('VIDEO', 'ad_choices', 'choices') : ''}${STUDIO ? go('GRID', 'LBUtilities Games', 'open', STUDIO) : ''}${own ? go('MAIL', 'contact', 'open', 'mailto:thanhnm0001@gmail.com?subject=Sand%20Bus%20Beach%20Web') : ''}<p class="ver" dir="ltr">Sand Bus Beach ${VERSION} · ${BUILT}</p></div>`)}</main>`;
/** Shows the card that belongs to the state of the game, or none. */
function cards(fresh) {
  halt();
  const k = sheet && sheet !== 'settings' ? sheet : screen !== 'play' || !h || sheet ? '' : intro ? 'intro' : h.phase === 'WON' ? 'win' : h.offer ? 'offer' : h.offerSpot ? 'spot' : h.phase === 'STUCK' ? h.late ? 'late' : 'stuck' : ''; P.playing = screen === 'play' && h?.phase === 'PLAY' && !k && !sheet; if (k === last && !fresh) return; const new_ = k !== last; last = k; if (new_ && /^(stuck|late|win)$/.test(k)) calm = performance.now() + 450; veil.classList.toggle('on', !!k); veil.classList.toggle('still', !new_); veil.innerHTML = k ? CARDS[k]() : ''; if (!k) return; if (new_) el('toast').classList.remove('on'); fit(veil); if (!new_) veil.firstChild.style.animation = 'none';
  if (k === 'win' && new_) { throwPaper(h.stars); const t = starAt(h.stars - 1); setTimeout(() => { if (last === 'win') { play('coin', 1, 1.1); fly($('.sum', veil), $('.purse', ui)); } }, t + 480); if (day) setTimeout(() => play(day?.prize ? 'unlock' : 'full', 1, 1.15), t + 760); } }
function show(k) { const was = sheet; sheet = k; if (screen === 'play' && h?.phase === 'PLAY' && !was !== !k) tell(k ? 'paused' : 'resumed', h); if ((was === 'settings') !== (k === 'settings') || k === 'settings') { bdj.near(k === 'settings'); paint(); } if (k && k !== 'settings') load(); cards(true); }

// ---- what the player does ---------------------------------------------------------------------------------------------------
const challenge = () => [T('share_try', h.number, T('app_name')), `${location.origin}${location.pathname}?m=${h.mode}&l=${h.number}`];
const send = (text, url) => navigator.share ? navigator.share({text, url}).catch(() => {}) : navigator.clipboard?.writeText(text + '\n' + url).then(() => say('share_link'), () => {});
/** Rescues by video stay with the board: leaving it and coming back does not bring new ones. */
const rescued = n => { saved = n; box.set('rescued', n ? [h.mode, h.number, n].join(':') : null); }, before = (m, n) => { const [a, b, c] = (box.get('rescued') || '').split(':'), r = bdj.read(today()).run; return r && r.mode === m && r.number === n && a === m && +b === n ? +c : 0; };
const start = (m, n) => { screen = 'play'; sheet = ''; shown = ''; /* the same level as before still needs its screen built */ saved = before(m, n); if (!saved && (box.get('rescued') || '').startsWith(m + ':' + n + ':')) box.set('rescued', null); intro = null; mode = m; day = null; wanted = MODES.indexOf(m) % 2; music(); bdj.play(m, n); };
/** After a level that a friend sent the player goes back to the own row. */
const next = () => { load(); rest('next', () => start(h.mode, Math.min(h.number + 1, S.open[MODES.indexOf(h.mode)]))); };
/** Leaving or repeating a level that is over is a pause; in the middle of a level it is not. */
const over = (name, go) => { load(); h && (h.phase === 'WON' || h.phase === 'STUCK') && screen === 'play' ? rest(name, go) : go(); };
function home() { screen = 'home'; sheet = ''; intro = null; bdj.home(mode); paint(); cards(true); if (!offered && (S.giftReady || bdj.festReady()) && S.wins > 0) { offered = true; setTimeout(() => { if (screen === 'home' && !sheet) show(bdj.festReady() ? 'fest' : 'gift'); }, 700); } }
function back() {
  if (film || busy) return true; if (sheet === 'ads') ACTS.refuse(); else if (sheet === 'language') show('settings'); else if ((sheet === 'settings' || sheet === 'share') && screen === 'play' && h.phase === 'PLAY') { show('pause'); } else if (sheet) show(''); else if (intro) { intro = null; cards(); } else if (screen === 'levels') { screen = 'home'; if (mode !== levels) { mode = levels; bdj.home(mode); } paint(); }
  else if (screen === 'play' && (h.offer || h.offerSpot)) bdj.dismiss(); else if (screen === 'play' && h.choosing) bdj.tool('LIFT'); else if (screen === 'play' && h.phase === 'PLAY') show('pause'); else if (screen === 'play') home(); else return false; return true; }
const ACTS = {
  back, close: () => { if (intro) { intro = null; cards(); } else back0(); }, dismiss: () => bdj.dismiss(), sheet: show, home: () => over('home', home), retry: () => over('retry', () => { sheet = ''; day = null; rescued(0); bdj.retry(); }), next, dare: () => P.share('challenge'),
  mode: x => { if (x === mode) ACTS.map(); else { mode = x; bdj.home(x); paint(); } }, map: () => { levels = mode; screen = 'levels'; paint(); }, tab: x => { levels = x; paint(); }, play: () => start(mode, S.run && S.run.mode === mode ? S.run.number : S.open[MODES.indexOf(mode)]), level: n => start(levels, +n),
  tool: t => { const n = h.tools.find(x => x.id === t).n; if (n > 0 && !flag(told(t), false)) { intro = t; cards(); } else bdj.tool(t); }, first: () => { const t = intro; bdj.setFlag(told(t), true); intro = null; cards(); bdj.tool(t); }, use: t => bdj.tool(t),
  buy: () => { const t = h.offer; bdj.setFlag(told(t), true); if (!bdj.buy(t)) say('need_coins'); }, spot: () => { if (!bdj.buySpot()) say('need_coins'); }, goon: t => { if (!(t ? bdj.buy(t) : bdj.buySpot())) say('need_coins'); },
  free: b => watch('help', () => b === 'spot' ? bdj.spot() : (bdj.setFlag(told(h.offer), true), bdj.give(h.offer))), freeon: t => watch('go_on', () => { rescued(saved + 1); t ? bdj.give(t) : bdj.spot(); }), freetime: () => watch('go_on', () => { rescued(saved + 1); bdj.time(); }), moretime: () => bdj.buyTime() || say('need_coins'), double: () => watch('double', () => { bdj.double(); cards(true); play('coin', 1, 1.1); fly($('.sum', veil), $('.purse', ui)); }),
  mend: () => watch('streak', () => { bdj.mend(today()); play('unlock'); load(); cards(true); }), agree: () => { P.consent.yes(); const [n, p, s] = wish; wish = null; sheet = s; cards(true); watch(n, p); }, refuse: () => { const s = wish?.[2] || ''; wish = null; show(s); }, choices: () => P.consent.change(),
  take: n => { if (+n === 2) return watch('gift', () => ACTS.took(2)); ACTS.took(1); }, fested: n => { const go = k => { if (!bdj.festReady()) return false; bdj.takeFest(k); play('coin'); fly($('.sum', veil), $('.purse', ui)); say('gift_done'); load(); paint(); show(S.giftReady ? 'gift' : ''); }; +n === 2 ? watch('gift', () => go(2)) : go(1); }, took: n => { load(); if (!S.giftReady) return false; bdj.takeGift(today(), n); play('coin'); fly($('.now', veil), $('.purse', ui)); say('gift_done'); load(); const p = $('.purse', ui); if (p) p.lastChild.textContent = S.coins.toLocaleString('en-US'); paint(); cards(true); },
  flip: k => { const v = !flag(k, k !== 'shapes'); bdj.setFlag(k, v); if (k === 'clock') bdj.clocks(); music(); if (sheet === 'settings') { const e = $(`[data-v=${k}]`, ui); e.setAttribute('aria-checked', v); } else cards(true); },
  dress: v => { const [k, n] = v.split(':'); S[k] = +n; bdj.dress(S.fleet, S.scenery, S.hour); for (const e of ui.querySelectorAll(`[data-v^="${k}:"]`)) { const on = e.dataset.v === v; e.classList.toggle('on', on); e.setAttribute('aria-checked', on); } },
  lang: async t => { box.set('lang', t || null); await speak(t); paint(); cards(true); }, invite: () => P.sharing === 'portal' ? P.share('invite') : send(T('share_game', T('app_name')), new URL('..', location.href.split('?')[0]).href), send: () => send(...challenge()), open: u => window.open(u, /^mailto/.test(u) ? '_self' : '_blank', 'noopener'), install: async () => { if (!install) return; install.prompt(); await install.userChoice; install = null; show(''); },
};
const back0 = () => { if (sheet === 'pause') show(''); else back(); };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (busy || P.held || b && performance.now() < calm && veil.contains(b)) return; if (!b) { if (e.target.classList?.contains('url')) { e.target.select(); navigator.clipboard?.writeText(e.target.value).catch(() => {}); } return; } play('tap', .7); feel(6); ACTS[b.dataset.a](b.dataset.v); });
// The browser took the graphics away (a phone short of memory): nothing can be drawn any more, so the page starts again as soon as it is seen. The level goes on from the saved board.
el('stage').addEventListener('webglcontextlost', e => { e.preventDefault(); window.bdj?.store(); if (performance.now() < 8000) return; /* a broken driver must not reload for ever */ const again = () => { if (!document.hidden && !P.held && !film) location.reload(); }; /* never under an ad: the prize would be lost */ Promise.race([P.flush(), new Promise(go => setTimeout(go, 1500))]).then(() => { again(); setInterval(again, 700); }); });
// Sound may only start inside something the player does, and for a finger the browser counts lifting it (pointerup, touchend, click), not putting it down: without these the first tap is silent, and an iPhone can stay silent.
for (const e of ['pointerdown', 'pointerup', 'touchend', 'click']) document.addEventListener(e, wake, {capture: true, passive: true}); el('stage').addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && window.bdj && screen === 'play') e.target.style.cursor = bdj.over(e.clientX, e.clientY) ? 'pointer' : ''; }); document.addEventListener('contextmenu', e => { if (!e.target.closest?.('input')) e.preventDefault(); });
// Keyboard: Esc back (our site only: the portals leave it to the browser), Enter the main button, 1 to 4 the helpers, H hint, P pause.
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !window.bdj || !screen || busy || film || P.held) return; wake(e); const k = e.key;
  if (k === 'Escape') { if (own) { back(); e.preventDefault(); } } else if ((k === 'Enter' || k === ' ') && !document.activeElement?.closest?.('button,input')) { ($('.main', veil.classList.contains('on') ? veil : ui) || {click() {}}).click(); e.preventDefault(); }
  else if (screen === 'play' && h?.phase === 'PLAY' && !last && !sheet && !e.repeat) { const t = /^[1-4]$/.test(k) ? h.tools[k - 1] : k === 'h' || k === 'H' ? h.tools.find(x => x.id === 'HINT') : null; if (t) ACTS.tool(t.id); else if (k === 'p' || k === 'P') show('pause'); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { window.bdj?.store(); P.flush(); } hush(); }); addEventListener('pagehide', () => { window.bdj?.store(); P.flush(); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); install = e; }); addEventListener('resize', () => { strip(); fit(ui); fit(veil); });
/** iOS 26 and 27: a page put on the home screen with a see-through status bar (icons made before 22/12/2026) ends that much above the edge, and nothing can be drawn below. The home indicator lies in that strip, so the buttons may go down to the end of the page. */
function strip() { page.classList.remove('strip'); page.classList.toggle('strip', apple && standalone && innerHeight > innerWidth && screenHeight() - innerHeight > 30 && parseFloat(getComputedStyle(ui).paddingTop) > 30); }
const screenHeight = () => window.screen.height; strip();
// The back button of a phone closes what is open before it leaves the page.
let held = !own; document.addEventListener('pointerup', () => { if (!held && screen) { held = true; history.pushState(1, ''); } }); if (own) addEventListener('popstate', () => { held = false; if (back()) { held = true; history.pushState(1, ''); } });

// ---- what the game says -----------------------------------------------------------------------------------------------------
let noted = 0, shown = '', counting = false;
/** Asks the browser not to clear the saved levels when the disk is full. Firefox would show a question, so it is left alone. */
const keep = () => { if (own && !/firefox/i.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {}); };
window.ui = {
  hud(x) {
    const was = h; h = x; if (screen !== 'play' || counting) return; if (x.phase === 'WON' && was?.phase !== 'WON') { counting = true; day = bdj.played(today()); counting = false; x = h; load(); keep(); tell('completed', x); } else if (x.phase === 'STUCK' && was?.phase !== 'STUCK') tell('failed', x);
    const k = `${x.mode}:${x.number}:${x.phase === 'HOME'}`; if (k !== shown || x.done < (was?.done ?? 0) && !x.done) { shown = k; if (x.phase !== 'HOME') { paint(); if (x.phase === 'PLAY') tell('started', x); } } else status();
    if (x.noteId !== noted) { noted = x.noteId; const n = {FULL: 'note_full', FROZEN: 'note_frozen', LOCKED: 'note_locked', PAIR: 'note_pair', WAIT: 'note_wait'}[x.note]; if (n) say(n, x.noteValue); } cards(); },
  cue, wake, place,
  progress(k) { $('#load i').style.width = 6 + 94 * k + '%'; P.progress(k); },
  async start() {
    await speaking; coin.decode?.().catch(() => {}); bdj.videos(P.videos); P.warm(flag('sound', true)); S = bdj.read(today()); mode = S.last; const m = query.get('m'), n = parseInt(query.get('l')); if (MODES.includes(m) && n > 0 && n <= bdj.total(m)) { history.replaceState(null, '', location.pathname); start(m, n); } else if (P.straight && !S.wins && S.open.every(n => n === 1)) start(mode, 1); else { await faces; home(); }
    if (query.get('sheet')) { show(query.get('sheet')); history.replaceState(null, '', location.pathname); } if (query.get('levels')) { ACTS.map(); } el('load').classList.add('off'); setTimeout(() => { el('load').hidden = true; P.say('game_ready'); }, own ? 500 : 60);
    if (own && 'serviceWorker' in navigator && (location.protocol === 'https:' || query.has('sw'))) { const sw = navigator.serviceWorker, old = sw.controller;
      // A newer version has arrived: open it at once on the home screen, otherwise the next visit has it. A level is never interrupted.
      sw.addEventListener('controllerchange', () => { if (old && screen === 'home' && !sheet) location.reload(); }); sw.register('sw.js').catch(() => {}); } },
};
const speaking = P.ready.then(() => { page.classList.remove('wait'); return speak(query.get('lang') || box.get('lang')); }); if (!document.createElement('canvas').getContext('webgl2')) speaking.then(() => { $('#load p').textContent = T('web_old'); $('#load div').hidden = true; });
})();
