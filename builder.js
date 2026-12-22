/* ------------------------------------------------------------------
   SEE YOUR BUSINESS ONLINE
   The visitor types a name, the crew flies in a homepage, and holding
   the button launches it into the contact form.
   Edit the words for each kind of business in KINDS below.
------------------------------------------------------------------- */
{
const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const part = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a))), ease = x => x * x * (3 - 2 * x), out = x => 1 - (1 - x) ** 3;

const KINDS = [
  { id: 'Café', big: 'Beans from the hills, pastries from next door.', go: 'See the whole menu', nav: ['Menu', 'Our story', 'Visit'], h: 'Slow mornings, strong coffee.', p: 'n is open. Pull up a chair, or order ahead and skip the line.', cta: 'See the menu', cards: ['Order ahead', 'Today’s menu', 'Find us'] },
  { id: 'Resort', big: 'Seven steps from your door to the water.', go: 'Meet the island', nav: ['Rooms', 'The island', 'Book'], h: 'Wake up to the sea.', p: 'Stay at n. Pick your dates and your room, and we get the hammock ready.', cta: 'Check dates', cards: ['Rooms', 'Island trips', 'Getting here'] },
  { id: 'Shop', big: 'Order before lunch, unbox it after work.', go: 'Browse the shelves', nav: ['New in', 'Shop', 'Delivery'], h: 'Good finds, close to home.', p: 'Browse everything at n, add it to your cart and choose pickup or delivery.', cta: 'Shop now', cards: ['New arrivals', 'Fast checkout', 'Track an order'] },
  { id: 'Clinic', big: 'Less waiting room, more getting better.', go: 'Plan your visit', nav: ['Services', 'Doctors', 'Hours'], h: 'Care that knows your name.', p: 'Book a visit to n online and get a reminder before your appointment.', cta: 'Book a visit', cards: ['Services', 'Our doctors', 'Opening hours'] },
  { id: 'School', big: 'Small classes, loud laughter, real skills.', go: 'Tour the campus', nav: ['Programs', 'Campus', 'Enroll'], h: 'Big futures start here.', p: 'See the programs at n, meet the teachers and enroll from your phone.', cta: 'Start enrolling', cards: ['Programs', 'Campus life', 'School calendar'] },
  { id: 'Salon', big: 'Good hair days, booked in advance.', go: 'Pick your stylist', nav: ['Services', 'Stylists', 'Book'], h: 'Walk out feeling new.', p: 'Choose your stylist at n, pick a time and your chair is waiting.', cta: 'Book a chair', cards: ['Services', 'Our stylists', 'Gift cards'] },
];
/* name, main colour, text on that colour */
const TINTS = [['Sunset', '#ff5a1f', '#190700'], ['Sea', '#0b7fa8', '#fff'], ['Leaf', '#1c8046', '#fff'], ['Berry', '#c2255c', '#fff'], ['Mango', '#f5b50a', '#1c1300'], ['Violet', '#6a3fd0', '#fff']];
const LOOKS = ['Bold', 'Soft', 'Night'];
const st = { name: '', kind: 1, tint: 1, look: 0 }, shown = () => st.name.trim() || 'Your business';

/* pictures: C is the chosen colour, D a darker one, L a light one */
const art = [
  `<circle cx="160" cy="130" r="118" class="L"/><g class="steam" fill="none" stroke-width="9" stroke-linecap="round"><path d="M125 74q-14-18 0-34t0-32"/><path d="M160 70q-14-18 0-34t0-32"/><path d="M195 74q-14-18 0-34t0-32"/></g><path d="M224 122h22a34 34 0 0 1 0 68h-26" fill="none" class="Cs" stroke-width="16"/><path d="M82 96h156l-14 104a32 32 0 0 1-32 28h-64a32 32 0 0 1-32-28z" class="C"/><ellipse cx="160" cy="97" rx="78" ry="17" class="D"/><path d="M160 180c-34-20-30-46-14-46 9 0 14 10 14 10s5-10 14-10c16 0 20 26-14 46z" fill="#fff"/><ellipse cx="160" cy="240" rx="108" ry="12" class="D"/>`,
  `<circle cx="214" cy="92" r="58" class="C bobs"/><path d="M0 146q40-18 80 0t80 0 80 0 80 0v120H0z" class="D"/><path class="wave" d="M-40 172q40-16 80 0t80 0 80 0 80 0 80 0v94H-40z" fill="#fff" opacity=".28"/><path d="M0 236q90-54 200-18 70 22 120 10v32H0z" fill="#ffe2ad"/><g class="palm"><path d="M84 238c-4-60 4-104 26-146l12 6c-18 42-22 84-18 140z" fill="#6b3d1f"/><path d="M114 94C76 62 40 74 26 100c34-12 60-10 88-6zM114 94C90 44 56 38 34 48c36 8 58 24 80 46zM114 94c10-50 44-64 70-56-34 14-52 32-70 56zM114 94c38-26 74-12 86 16-32-16-58-20-86-16zM114 94c26 0 44 24 42 50-14-26-26-40-42-50z" class="Pm"/></g><path d="M188 224l44-30 44 30z" class="C"/><rect x="200" y="222" width="64" height="26" fill="#fff"/>`,
  `<rect x="30" y="30" width="260" height="206" rx="22" class="L"/><g class="bobs"><path d="M96 92h128l16 128a16 16 0 0 1-16 18H96a16 16 0 0 1-16-18z" class="C"/><path d="M124 114V84a36 36 0 0 1 72 0v30" fill="none" class="Ds" stroke-width="10" stroke-linecap="round"/><path d="M160 200l-32-30a19 19 0 0 1 32-19 19 19 0 0 1 32 19z" fill="#fff"/></g><path d="M40 62l34-22 34 22v26H40z" class="D"/><circle cx="74" cy="56" r="5" fill="#fff"/><rect x="214" y="40" width="58" height="42" rx="8" class="D"/><path d="M214 56h58" stroke="#fff" stroke-width="7"/>`,
  `<circle cx="160" cy="130" r="118" class="L"/><path d="M160 226C70 172 66 118 84 92c20-28 58-22 76 8 18-30 56-36 76-8 18 26 14 80-76 134z" class="C"/><path class="pulse" pathLength="1" d="M52 146h66l16-34 24 66 20-46 10 14h80" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><rect x="222" y="26" width="58" height="58" rx="16" class="D"/><path d="M251 38v34M234 55h34" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`,
  `<path d="M0 214q160-30 320 0v46H0z" class="L"/><path d="M52 130h216v104H52z" class="C"/><path d="M34 134l126-74 126 74z" class="D"/><rect x="140" y="172" width="40" height="62" rx="20" fill="#fff"/><g fill="#fff"><rect x="74" y="154" width="26" height="30" rx="4"/><rect x="220" y="154" width="26" height="30" rx="4"/></g><circle cx="160" cy="108" r="17" fill="#fff"/><path d="M160 98v11l8 5" fill="none" class="Ds" stroke-width="4" stroke-linecap="round"/><path d="M160 62V14" class="Ds" stroke-width="6"/><path class="flag" d="M162 14h52l-12 14 12 14h-52z" fill="#ffb534"/>`,
  `<rect x="74" y="12" width="172" height="222" rx="86" class="D"/><rect x="88" y="26" width="144" height="194" rx="72" class="L"/><path d="M112 176L186 66" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".8"/><g class="snip" fill="none" stroke-linecap="round"><path d="M120 196L214 92M200 196L106 92" class="Cs" stroke-width="15"/><circle cx="106" cy="214" r="21" class="Cs" stroke-width="12"/><circle cx="214" cy="214" r="21" class="Cs" stroke-width="12"/></g><circle cx="160" cy="143" r="8" fill="#fff"/>`,
];
const icons = ['<path d="M4 12h16M12 4v16"/>', '<path d="M5 7h14M5 12h14M5 17h9"/>', '<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>'];
const site = () => { const k = KINDS[st.kind]; return `<div class="s look${st.look}">
  <div class="s-nav pc"><b><i class="mono"></i><span class="nm-all"></span></b><u>${k.nav.map(x => `<span>${x}</span>`).join('')}</u></div>
  <div class="s-hero"><div class="s-txt pc"><strong>${k.h}</strong><p>${k.p.replace(/\bn\b/, '<span class="nm-all"></span>')}</p><em>${k.cta}</em></div><div class="s-art pc"><svg viewBox="0 0 320 260">${art[st.kind]}</svg></div></div>
  <div class="s-cards">${k.cards.map((c, i) => `<div class="pc"><svg viewBox="0 0 24 24">${icons[i]}</svg><span>${c}</span></div>`).join('')}</div>
  <div class="s-more"><div class="s-band"><strong>${k.big}</strong><em>${k.go}</em></div><div class="s-tiles">${[0, 1, 2].map(i => `<div class="t${i}"><svg viewBox="0 0 320 260">${art[st.kind]}</svg></div>`).join('')}</div><div class="s-foot"><b class="nm-all"></b><span>${k.nav.join(' &nbsp; ')}</span></div></div></div>`; };

const stage = $('#b-stage'), win = $('#b-win'), tel = $('#b-tel'), big = $('#b-site'), small = $('#b-site2');
const names = () => { const n = shown(); stage.querySelectorAll('.nm-all').forEach(e => { e.textContent = n; }); stage.querySelectorAll('.mono').forEach(e => { e.textContent = n[0].toUpperCase(); }); $('#b-url').textContent = (n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '') || 'yourbusiness').slice(0, 26) + '.com'; stage.setAttribute('aria-label', `Preview of a ${KINDS[st.kind].id.toLowerCase()} homepage for ${n}`); };
const tint = () => { const [, c, on] = TINTS[st.tint]; for (const e of [$('#build')]) { e.style.setProperty('--sc', c); e.style.setProperty('--on', on); } };

/* the crew carries every piece in, drops it and flies off */
let live = [], round = 0; const stat = $('#b-stat'), ghost = $('#b-ghost');
const burst = (x, y) => { const e = document.createElement('i'); e.className = 'burst'; e.style.left = x + 'px'; e.style.top = y + 'px'; stage.append(e); setTimeout(() => e.remove(), 620); };
const build = () => {
  live.forEach(a => a.cancel()); live = []; stage.querySelectorAll('.carry').forEach(e => e.remove()); const mine = ++round;
  big.innerHTML = small.innerHTML = site(); names(); ghost.textContent = KINDS[st.kind].id; if (calm) { stat.textContent = 'Ready to launch'; return; }
  ghost.animate([{ transform: 'translateX(12%) skewX(-10deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1100, easing: 'cubic-bezier(.16,1,.3,1)' }); const began = performance.now(); let laid = 0; stat.className = 'b-stat';
  const box = stage.getBoundingClientRect(), pcs = [...big.querySelectorAll('.pc'), tel]; win.classList.add('making'); stat.textContent = `Building, 0 of ${pcs.length}`;
  pcs.forEach((p, i) => {
    const r = p.getBoundingClientRect(), s = i % 2 ? 1 : -1, dx = p === tel ? box.width * .5 : s * box.width * (.55 + (i % 3) * .14), dy = -90 - (i * 67) % 170, wait = i * 150, T = 900, rot = s * 9;
    const path = [{ transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)`, opacity: 0 }, { opacity: 1, offset: .12 }, { transform: `translate(${dx * .06}px,-22px) rotate(${rot * -.25}deg)`, offset: .74 }, { transform: 'translate(0,3px) scale(1.035,.95)', offset: .87 }, { transform: 'none' }];
    live.push(p.animate(path, { duration: T, delay: wait, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' }));
    const c = document.createElement('div'); c.className = 'carry'; c.innerHTML = `<svg viewBox="-24 -58 48 66" style="scale:${s} 1"><use href="#man"/></svg>`; c.style.left = r.x - box.x + r.width / 2 + 'px'; c.style.top = r.y - box.y + Math.min(8, r.height * .2) + 'px'; stage.append(c);
    const a = c.animate([...path.slice(0, 3), { transform: 'translate(0,3px)', offset: .87 }, { transform: 'none' }], { duration: T, delay: wait, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'both' }); live.push(a);
    a.onfinish = () => { if (mine !== round) return; laid++; stat.textContent = laid < pcs.length ? `Building, ${laid} of ${pcs.length}` : `Built in ${((performance.now() - began) / 1000).toFixed(1)} seconds`; if (laid === pcs.length) stat.classList.add('ok'); burst(r.x - box.x + r.width / 2, r.y - box.y + r.height / 2); const b = c.animate([{ transform: 'none' }, { transform: `translate(${-s * 20}px,12px) rotate(${-s * 12}deg)`, offset: .2 }, { transform: `translate(${s * 160}px,${-box.height}px) rotate(${s * 40}deg)`, opacity: .9 }], { duration: 950, easing: 'cubic-bezier(.5,0,.7,.4)' }); live.push(b); b.onfinish = () => c.remove(); };
  });
  setTimeout(() => { if (mine === round) win.classList.remove('making'); }, pcs.length * 150 + 950);
};

const group = (id, list, key, inner) => { const g = $(id); g.innerHTML = list.map((x, i) => `<button type="button" role="radio" aria-checked="${i === st[key]}" tabindex="${i === st[key] ? 0 : -1}" data-i="${i}">${inner(x, i)}</button>`).join('');
  const set = (i, focus) => { if (st[key] === i) return; st[key] = i; [...g.children].forEach((b, j) => { b.setAttribute('aria-checked', j === i); b.tabIndex = j === i ? 0 : -1; if (j === i && focus) b.focus(); }); if (key === 'tint') tint(); else if (key === 'look') { stage.querySelectorAll('.s').forEach(s => { s.className = 's look' + i; }); if (!calm) win.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(-14deg) scale(.96)', offset: .4 }, { transform: 'none' }], { duration: 600, easing: 'ease-out' }); } else build(); };
  g.addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
  g.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); set((st[key] + d + list.length) % list.length, true); } }); };
group('#b-kind', KINDS, 'kind', (k, i) => `<svg viewBox="0 0 320 260" aria-hidden="true">${art[i]}</svg><span>${k.id}</span>`);
group('#b-tint', TINTS, 'tint', t => `<i style="background:${t[1]}"></i><span class="sr">${t[0]}</span>`);
group('#b-look', LOOKS, 'look', l => `<span>${l}</span>`);
$('#b-name').addEventListener('input', e => { st.name = e.target.value; names(); });
big.innerHTML = small.innerHTML = site(); tint(); names(); ghost.textContent = KINDS[st.kind].id;
if (!calm) stage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); stage.style.setProperty('--ry', ((e.clientX - r.x) / r.width - .5) * 9 + 'deg'); stage.style.setProperty('--rx', (.5 - (e.clientY - r.y) / r.height) * 7 + 'deg'); }); stage.addEventListener('pointerleave', () => { stage.style.setProperty('--ry', '0deg'); stage.style.setProperty('--rx', '0deg'); });
if (!calm) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); build(); } }, { threshold: .3 }).observe(stage);

/* ---------- what gets sent ---------- */
const brief = () => `I tried the homepage builder on your site and I want one like it.\nBusiness: ${st.name.trim() || "no name yet"}\nType: ${KINDS[st.kind].id}\nColour: ${TINTS[st.tint][0]}\nStyle: ${LOOKS[st.look]}`;
const said = $('#b-said');
$('#b-chat').addEventListener('click', e => {
  const done = ok => { said.textContent = ok ? 'Your picks are copied. Paste them into the chat and press send.' : 'Messenger is open. Tell us the name and type you picked.'; };
  try { navigator.clipboard.writeText('Hi Maasin WebWorks! ' + brief()).then(() => done(true), () => done(false)); } catch { done(false); }
  window.open($('#tochat').dataset.chat, '_blank', 'noopener'); e.preventDefault();
});
const fillForm = () => { const m = $('#f-msg'); if (!m.value.trim() || m.value.startsWith('I tried the homepage builder')) m.value = brief(); $('#f-type').value = 'Website'; m.dispatchEvent(new Event('input', { bubbles: true })); };

/* ---------- the launch pad: hold to fill the tank, let go to lift off ---------- */
const btn = $('#b-launch'), pad = $('#pad'), pc = $('#pad2d'), p2 = pc.getContext('2d'), fly = $('#fly'), cv = fly.querySelector('canvas'), word = fly.querySelector('p'), g = cv.getContext('2d'); let held = 0, down = false, last = 0, busy = false;
const land = () => { const c = $('#contact'), slow = document.documentElement.style.scrollBehavior; document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, scrollY + c.getBoundingClientRect().top); document.documentElement.style.scrollBehavior = slow; };
const arrive = () => { $('#said').textContent = 'Landed. Your picks are filled in, so just add your name.'; $('#f-name').focus({ preventScroll: true }); };
const hull = new Path2D('M0-92C30-62 38-22 32 34Q0 46-32 34C-38-22-30-62 0-92z'), nose = new Path2D('M0-92C16-76 25-58 30-38Q0-28-30-38C-25-58-16-76 0-92z'), fin = new Path2D('M30 4c26 12 32 34 28 60L28 38z'), finL = new Path2D('M-30 4c-26 12-32 34-28 60l30-26z'), band = new Path2D('M-34.500 22Q0 33 34.500 22L33 31Q0 42-33 31z'), mark = new Path2D(document.getElementById('mwpath').getAttribute('d'));
const grad = (g, x0, y0, x1, y1, s) => { const l = g.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, c]) => l.addColorStop(o, c)); return l; }, dim = (c, k) => `color-mix(in srgb,${c},#12060a ${k}%)`, tone = (c, k) => `color-mix(in srgb,${c},#fff ${k}%)`;
/* one soft puff, tinted once and stamped many times */
const puffs = {}, puff = c => puffs[c] ??= (() => { const e = document.createElement('canvas'); e.width = e.height = 128; const x = e.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, c + 'e0'); r.addColorStop(.45, c + '80'); r.addColorStop(1, c + '00'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); return e; })(), stamp = (g, c, x, y, r, a) => { g.globalAlpha = a; g.drawImage(puff(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
window.softPuff = stamp;
const rocket = window.drawRocket = (g, x, y, s, a, fire, col) => {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  if (fire) { g.globalCompositeOperation = 'lighter'; stamp(g, '#ff7a2e', 0, 70, 150 * fire, .55); for (const [w, h, c] of [[30, 170, '#ff3d0a'], [21, 124, '#ff9a3c'], [11, 76, '#fff1cf']]) { const L = h * fire * (.84 + Math.random() * .32); g.fillStyle = grad(g, 0, 38, 0, 40 + L, [[0, c], [.55, c], [1, c + '00']]); g.beginPath(); g.moveTo(-w * .8, 38); g.bezierCurveTo(-w * 1.3, 40 + L * .35, -w * .3, 40 + L * .7, 0, 40 + L); g.bezierCurveTo(w * .3, 40 + L * .7, w * 1.3, 40 + L * .35, w * .8, 38); g.fill(); } g.globalCompositeOperation = 'source-over'; }
  g.fillStyle = grad(g, -60, 0, -24, 0, [[0, dim(col, 30)], [1, col]]); g.fill(finL); g.fillStyle = grad(g, 24, 0, 60, 0, [[0, dim(col, 25)], [1, dim(col, 55)]]); g.fill(fin); g.fillStyle = grad(g, -18, 0, 18, 0, [[0, '#6a5a58'], [.4, '#2c2022'], [1, '#120a0c']]); g.beginPath(); g.moveTo(-16, 34); g.lineTo(16, 34); g.lineTo(21, 48); g.lineTo(-21, 48); g.fill();
  g.fillStyle = grad(g, -36, 0, 36, 0, [[0, '#cfc4d6'], [.22, '#ffffff'], [.5, '#f7f1ee'], [.8, '#bba9b6'], [1, '#7d6a80']]); g.fill(hull); g.fillStyle = grad(g, -32, 0, 32, 0, [[0, dim(col, 18)], [.25, tone(col, 35)], [.55, col], [1, dim(col, 50)]]); g.fill(nose); g.fill(band);
  g.strokeStyle = '#3a203030'; g.lineWidth = 1; g.beginPath(); g.moveTo(-34, 6); g.quadraticCurveTo(0, 16, 34, 6); g.stroke(); g.fillStyle = '#ffffff90'; g.beginPath(); g.ellipse(-20, -30, 3, 26, .1, 0, 7); g.fill();
  g.fillStyle = dim(col, 20); g.beginPath(); g.arc(0, -14, 15, 0, 7); g.fill(); g.fillStyle = grad(g, -9, -24, 9, -4, [[0, '#8fd8ff'], [.5, '#26407a'], [1, '#0e1430']]); g.beginPath(); g.arc(0, -14, 10.500, 0, 7); g.fill(); g.fillStyle = '#ffffffd0'; g.beginPath(); g.ellipse(-4, -18, 3.4, 2, -.7, 0, 7); g.fill();
  g.save(); g.fillStyle = col; g.translate(0, 12); g.scale(.038, .038); g.translate(-512, -676); g.fill(mark); g.restore(); g.restore();
};

/* the pad scene. site() gives the rocket's place so the liftoff can start exactly there */
let PW = 0, PH = 0, PD = 1, vent = [], pt = 0, seen = false; let textY = 380; const spot = () => PW < 860 ? { x: PW < 600 ? PW * .6 : PW * .5, y: textY - 60 - 72 * (PW < 600 ? 1.05 : 1.25), s: PW < 600 ? 1.05 : 1.25, g: textY - 60 } : { x: PW * .72, y: PH - 214, s: Math.min(1.95, PH / 330), g: PH - 74 };
const fitPad = () => { PD = Math.min(devicePixelRatio, 1.5); PW = pad.clientWidth; PH = pad.clientHeight; textY = pad.querySelector('.pad-in').getBoundingClientRect().top - pad.getBoundingClientRect().top; pc.width = PW * PD; pc.height = PH * PD; };
const drawPad = now => {
  const t = now / 1000, dt = Math.min(.05, t - pt); pt = t; const c = p2, col = TINTS[st.tint][1], o = spot(), k = held, sh = k * k * 5, X = o.x, GY = o.g, s = o.s; c.setTransform(PD, 0, 0, PD, 0, 0); c.clearRect(0, 0, PW, PH);
  /* countdown behind everything */
  if (k > .03 && down) { const n = 3 - Math.min(2, Math.floor(k * 3)), q = k * 3 % 1; c.save(); c.globalAlpha = .5 * (1 - q * .6); c.fillStyle = tone(col, 30); c.font = `800 ${330 * s * (.8 + q * .25)}px Archivo, Arial`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, X, GY - 150 * s); c.restore(); }
  /* searchlights */
  c.globalCompositeOperation = 'lighter'; for (const d of [-1, 1]) { const a = d * (.36 + Math.sin(t * .5 + d) * .1), bx = X + d * 230 * s; c.save(); c.translate(bx, GY); c.rotate(-a); c.fillStyle = grad(c, 0, 0, 0, -430 * s, [[0, tone(col, 60) ], [1, 'transparent']]); c.globalAlpha = .26 + k * .2; c.beginPath(); c.moveTo(-7, 0); c.lineTo(7, 0); c.lineTo(70 * s, -430 * s); c.lineTo(-70 * s, -430 * s); c.fill(); c.restore(); } c.globalCompositeOperation = 'source-over';
  /* ground and pad */
  c.fillStyle = grad(c, 0, GY - 8, 0, GY + 100, [[0, '#1a1220'], [1, '#0b0a0a']]); c.beginPath(); c.moveTo(0, GY + 26); c.quadraticCurveTo(PW / 2, GY - 20, PW, GY + 26); c.lineTo(PW, PW < 860 ? GY + 100 : PH); c.lineTo(0, PW < 860 ? GY + 100 : PH); c.fill(); if (PW < 860) { c.fillStyle = '#0b0a0a'; c.fillRect(0, GY + 99, PW, PH); }
  const slabY = GY + 6; c.fillStyle = '#0f0b12'; c.beginPath(); c.ellipse(X, slabY + 14 * s, 172 * s, 25 * s, 0, 0, 7); c.fill(); c.fillStyle = grad(c, X - 160 * s, 0, X + 160 * s, 0, [[0, '#574b60'], [.4, '#8d7f94'], [1, '#30283a']]); c.beginPath(); c.ellipse(X, slabY, 168 * s, 23 * s, 0, 0, 7); c.fill(); c.save(); c.beginPath(); c.ellipse(X, slabY, 150 * s, 19 * s, 0, 0, 7); c.ellipse(X, slabY, 122 * s, 15 * s, 0, 7, 0, true); c.clip(); for (let i = -14; i < 14; i++) { c.fillStyle = i % 2 ? '#0f0b12' : col; c.beginPath(); const x = X + i * 24 * s; c.moveTo(x, slabY + 22 * s); c.lineTo(x + 24 * s, slabY + 22 * s); c.lineTo(x + 40 * s, slabY - 22 * s); c.lineTo(x + 16 * s, slabY - 22 * s); c.fill(); } c.restore();
  /* gantry: tower, fuel gauge and arms that swing away */
  const TX = X + 108 * s, TT = GY - 268 * s, open = ease(part(k, .45, .95)) || (busy ? 1 : 0); c.strokeStyle = '#3b3046'; c.lineWidth = 7 * s; c.lineCap = 'round'; for (const x of [-20, 20]) { c.beginPath(); c.moveTo(TX + x * s, GY + 4); c.lineTo(TX + x * s, TT); c.stroke(); } c.lineWidth = 3.4 * s; c.strokeStyle = '#5a4b68'; for (let i = 0; i < 9; i++) { const y = GY - i * 30 * s, e = i % 2 ? 20 : -20; c.beginPath(); c.moveTo(TX + e * s, y); c.lineTo(TX - e * s, y - 28 * s); c.stroke(); }
  c.fillStyle = '#0b0a0a'; c.beginPath(); c.roundRect(TX - 8 * s, TT + 26 * s, 16 * s, 220 * s, 8 * s); c.fill(); c.fillStyle = grad(c, 0, GY, 0, TT, [[0, col], [1, tone(col, 60)]]); const fh = 212 * s * k; if (fh > 2) { c.beginPath(); c.roundRect(TX - 5 * s, TT + 242 * s - fh, 10 * s, fh, 5 * s); c.fill(); }
  for (const y of [-178, -92]) { c.save(); c.translate(TX - 20 * s, GY + y * s); c.rotate(-open * 1.15); c.fillStyle = '#5a4b68'; c.beginPath(); c.roundRect(-54 * s, -6 * s, 56 * s, 12 * s, 4 * s); c.fill(); c.fillStyle = tone(col, 20); c.beginPath(); c.roundRect(-60 * s, -9 * s, 12 * s, 18 * s, 4 * s); c.fill(); c.restore(); } c.fillStyle = Math.sin(t * 5) > 0 || k > .4 ? '#ff4a2e' : '#5a1f1a'; c.beginPath(); c.arc(TX, TT - 10 * s, 6 * s, 0, 7); c.fill(); if (Math.sin(t * 5) > 0) stamp(c, '#ff4a2e', TX, TT - 10 * s, 34 * s, .6);
  /* the visitor's own flag */
  { const n = shown(); const dir = 1; c.font = `750 ${20 * s}px Archivo, Arial`; const w = Math.min(190 * s, c.measureText(n).width + 34 * s), h = 40 * s, fx = X - 126 * s, fy = TT + 6 * s; c.strokeStyle = '#8d7f94'; c.lineWidth = 5 * s; c.beginPath(); c.moveTo(fx, GY); c.lineTo(fx, fy - 8 * s); c.stroke(); const wv = u => Math.sin(u * 5 - t * 4.5) * 5 * s * u; c.fillStyle = col; c.beginPath(); c.moveTo(fx, fy); for (let u = 0; u <= 1.01; u += .1) c.lineTo(fx + dir * u * w, fy + wv(u)); for (let u = 1; u >= -.01; u -= .1) c.lineTo(fx + dir * u * w, fy + h + wv(u)); c.fill(); c.fillStyle = TINTS[st.tint][2]; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, fx + dir * w / 2, fy + h / 2 + wv(.5), w - 22 * s); }
  if (!busy) { const j = () => (Math.random() - .5) * sh; if (k) { c.globalCompositeOperation = 'lighter'; stamp(c, '#ff7a2e', X, GY - 4, (60 + k * 170) * s, k * .9); c.globalCompositeOperation = 'source-over'; } rocket(c, X + j(), o.y + (calm ? 0 : j()), s, 0, k > .55 ? (k - .5) * .9 : 0, col); }
  if (!calm) { const rate = busy ? 0 : .22 + k * 4; for (let i = Math.floor(rate + Math.random()); i > 0; i--) { const d = Math.random() < .5 ? -1 : 1; vent.push({ x: X + d * 20 * s, y: GY - 4 * s, u: d * (24 + Math.random() * (40 + k * 420)) * s, v: -8 - Math.random() * 26, r: (12 + Math.random() * 12 + k * 14) * s, l: 1 }); } vent = vent.filter(v => { v.x += v.u * dt; v.y += v.v * dt; v.u *= .965; v.r += (26 + k * 30) * dt * s; v.l -= dt * .6; if (v.l > 0) stamp(c, k > .5 && v.l > .75 ? '#ffb27a' : '#f0e4ea', v.x, v.y, v.r, v.l * .42); return v.l > 0; }); }
};
const padLoop = now => { if (!seen) return; drawPad(now); requestAnimationFrame(padLoop); };
new ResizeObserver(() => { fitPad(); if (calm) drawPad(1); }).observe(pad); new IntersectionObserver(es => { const n = es[es.length - 1].isIntersecting; if (n && !seen) { seen = true; calm ? drawPad(1) : requestAnimationFrame(padLoop); } seen = n; }).observe(pad); if (calm) $('#build').addEventListener('click', () => drawPad(1));

const label = t => { const e = btn.querySelector('span'); if (e.textContent !== t) e.textContent = t; };
const charge = now => {
  const dt = Math.min(.25, (now - last) / 1000); last = now; held = Math.max(0, Math.min(1, held + (down ? dt / 1.7 : -dt * 2.4))); btn.style.setProperty('--k', held); label(held > .72 ? 'Let go!' : held > .06 && down ? 'Keep holding' : 'Hold to launch');
  if (!calm) { const s = held * held * 5, j = () => (Math.random() - .5) * s; $('.bld').style.transform = held ? `translate(${j()}px,${j()}px)` : ''; }
  if (held >= 1 || (!down && held > .72)) { const from = spot(), r = pad.getBoundingClientRect(); busy = true; held = 0; down = false; btn.style.setProperty('--k', 0); $('.bld').style.transform = ''; label('Hold to launch'); return launch(from.x + r.x, from.y + r.y, from.s, from.g + r.y); }
  if (down || held) requestAnimationFrame(charge); else said.textContent = 'Almost. Keep holding until the tank is full.';
};
const press = () => { if (down || busy) return; down = true; if (!held) { last = performance.now(); requestAnimationFrame(charge); } }, free = () => { down = false; };
btn.addEventListener('pointerdown', e => { if (e.button) return; btn.setPointerCapture(e.pointerId); press(); }); for (const x of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) btn.addEventListener(x, free);
btn.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) press(); } }); btn.addEventListener('keyup', free); btn.addEventListener('contextmenu', e => e.preventDefault());
btn.addEventListener('click', e => { if (!e.detail && !down && !held) { fillForm(); land(); arrive(); } }); /* screen readers click without holding */

/* liftoff from the pad, up through the clouds, past a planet, and down beside the form */
const launch = (x0, y0, s0, g0) => {
  fillForm(); if (calm) { land(); arrive(); busy = false; return; }
  const d = Math.min(devicePixelRatio, 1.5), W = innerWidth, H = innerHeight, col = TINTS[st.tint][1]; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); fly.hidden = false; word.textContent = `Launching ${shown()}`; word.className = ''; void word.offsetWidth; word.className = 'go';
  const S = Math.min(1.8, Math.max(1.1, H / 500)), R = Math.random, stars = Array.from({ length: 150 }, () => [R() * W, R() * H, .3 + R()]), clouds = Array.from({ length: 11 }, (_, i) => ({ x: R() * W, o: i / 11 + R() * .06, r: 90 + R() * 190, b: Array.from({ length: 6 }, () => [(R() - .5) * 2.4, (R() - .5) * .6, .5 + R() * .6]) })), smoke = [], bits = Array.from({ length: 110 }, () => ({ a: -1.571 + (R() - .5) * 1.5, v: 420 + R() * 760, r: R() * 6, w: R() * 9 - 4, c: [col, '#fff', '#ffb534', '#ff5a1f'][R() * 4 | 0] })); let t0 = 0, prev = 0, jumped = false, over = false;
  const skip = () => { t0 -= 9000; }; fly.onclick = skip; const esc = e => { if (e.key === 'Escape') skip(); }; addEventListener('keydown', esc);
  const end = () => { if (over) return; over = true; fly.hidden = true; removeEventListener('keydown', esc); if (!jumped) land(); busy = false; vent = []; arrive(); };
  const tick = now => {
    if (over) return; if (!t0) t0 = prev = now; const t = (now - t0) / 1000, dt = Math.min(.05, (now - prev) / 1000); prev = now;
    const sky = ease(part(t, .55, 1.25)) * (1 - ease(part(t, 3.55, 4.1))), space = ease(part(t, 1.5, 2.5)), fall = out(part(t, 3.45, 4.7)), speed = part(t, .7, 1.6) * (1 - part(t, 3, 3.5)), quake = (1 - part(t, .3, 1.7)) * 7;
    if (t > 1.7 && !jumped) { jumped = true; land(); }
    g.clearRect(0, 0, W, H); g.save(); g.translate((R() - .5) * quake, (R() - .5) * quake);
    if (sky) { g.globalAlpha = sky; const m = (a, b) => `color-mix(in srgb,${a},${b} ${space * 100}%)`; g.fillStyle = grad(g, 0, 0, 0, H, [[0, m(dim(col, 45), '#04030c')], [.55, m(col, dim(col, 82))], [1, m(tone(col, 55), dim(col, 62))]]); g.fillRect(-9, -9, W + 18, H + 18);
      g.fillStyle = '#fff'; for (const s of stars) { s[1] += speed * s[2] * 1500 * dt; if (s[1] > H + 60) { s[1] = -60; s[0] = R() * W; } g.globalAlpha = sky * space * Math.min(1, s[2]); g.fillRect(s[0], s[1], 1.7 * s[2], 2 + speed * 80 * s[2]); }
      /* planet and moon */
      const pr = Math.min(W, H) * .24, px = W * .8, py = -pr * 1.6 + part(t, 1.7, 3.9) * (H * .78); g.globalAlpha = sky * space; g.fillStyle = grad(g, px - pr, py - pr, px + pr, py + pr, [[0, tone(col, 45)], [.45, col], [1, dim(col, 80)]]); g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill(); g.save(); g.translate(px, py); g.rotate(-.35); for (const [e, c, a0, a1] of [[1.75, '#ffffffb0', 0, 3.142], [1.55, '#ffffff50', 0, 3.142]]) { g.strokeStyle = c; g.lineWidth = pr * .07; g.beginPath(); g.ellipse(0, 0, pr * e, pr * e * .22, 0, a0, a1); g.stroke(); } g.restore(); g.fillStyle = '#e9e2ee'; g.beginPath(); g.arc(W * .16, py * .6 + H * .32, pr * .2, 0, 7); g.fill();
      /* clouds rushing past */
      for (const c of clouds) { const y = (part(t, .5, 2.1) * 2.1 - c.o * 1.2) * H * 1.3 - 160; if (y > -300 && y < H + 300) for (const b of c.b) stamp(g, '#ffffff', c.x + b[0] * c.r, y + b[1] * c.r, c.r * b[2], sky * .55 * (1 - space * .7)); }
      if (t < 1) stamp(g, '#fff3d8', x0, y0, H * 1.2 * part(t, .4, 1), (1 - part(t, .55, 1)) * .8); }
    const rise = part(t, .25, 1.9), up = rise * rise * (1.9 - .9 * rise), lx = W * (W < 860 ? .5 : .74), ly = H - 62 * S; g.globalAlpha = 1;
    let x = x0 + (W / 2 - x0) * ease(part(t, .7, 2)) + Math.sin(t * 26) * 2.2 * speed, y = y0 + (H * .54 - y0) * Math.min(1, up) - Math.sin(part(t, .8, 2.4) * 3.142) * H * .07, a = Math.sin(t * 2.6) * .035 * speed, f = .45 + .75 * part(t, 0, .5), s = s0 + (S - s0) * ease(part(t, .5, 2));
    if (t > 2.75) { const k = ease(part(t, 2.75, 3.45)); a = k * 6.2832; x = W / 2 + (lx - W / 2) * fall; const u = H * .54 - k * H * .2; y = u + (ly - u) * fall; f = .5 + .5 * Math.sin(k * 3.14) - .28 * part(t, 4.4, 4.75); }
    const low = t > 3.9 && t < 4.7, blast = t < 1.2; if (blast || low || (t > 1.2 && t < 2.7)) for (let i = blast ? 6 : 3; i > 0; i--) { const e = R() < .5 ? -1 : 1, ground = blast && i > 2 || low; smoke.push({ x: ground ? (low ? lx : x0) + e * 20 : x + (R() - .5) * 26 * s, y: ground ? (low ? H - 4 : g0 - scrollY * 0) : y + 92 * s, u: ground ? e * (160 + R() * 760) : (R() - .5) * 90, v: ground ? -R() * 80 : 240, r: (ground ? 26 : 15) + R() * 26, l: 1, h: R() }); }
    for (let i = smoke.length; i--;) { const p = smoke[i]; p.x += p.u * dt; p.y += p.v * dt; p.u *= .958; p.r += 84 * dt; p.l -= dt * .8; if (p.l <= 0) { smoke.splice(i, 1); continue; } stamp(g, p.l > .8 ? '#ffb068' : p.h > .5 ? '#fff4ee' : '#e6d4dc', p.x, p.y, p.r * S, p.l * .6); }
    { const k = part(t, .3, 1.1); if (k && k < 1) { g.strokeStyle = '#ffffff'; g.globalAlpha = (1 - k) * .7; g.lineWidth = 16 * (1 - k); g.beginPath(); g.ellipse(x0, g0, k * W * .6, k * W * .1, 0, 0, 7); g.stroke(); g.globalAlpha = 1; } }
    g.globalAlpha = 1 - part(t, 5.7, 6.1); rocket(g, x, y, s, a, t < 4.75 ? f : 0, col); g.globalAlpha = 1;
    if (t > 4.7) { const u = t - 4.7; for (const b of bits) { const bx = lx + Math.cos(b.a) * b.v * u * (1 - u * .28), by = H - 90 * S + Math.sin(b.a) * b.v * u + 760 * u * u; g.save(); g.globalAlpha = 1 - part(u, .8, 1.4); g.translate(bx, by); g.rotate(b.r + b.w * u); g.transform(1, 0, -.36, Math.cos(u * 9 + b.r), 0, 0); g.fillStyle = b.c; g.fillRect(-8, -5, 16, 10); g.restore(); } }
    g.restore(); if (t > 6.1) return end(); requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
}
