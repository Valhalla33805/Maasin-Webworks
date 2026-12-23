/* Back to top: a rocket picks you up at the footer, you climb in through its window, ride past the sections
   in the cockpit, and fly out of the window onto the landing page. Click, tap or Escape skips it. */
{
const link = document.getElementById('ride'), box = document.getElementById('lift'), cv = box.firstElementChild, g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mark = new Path2D(document.getElementById('mwpath').getAttribute('d')), part = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), ease = k => k * k * (3 - 2 * k), R = Math.random, TAU = 6.2832;
const STOPS = ['Contact', 'Questions', 'Process', 'Crew', 'Services', 'Work', 'Top'], SIGN = ['#ff5a1f', '#ffc247', '#1fd0c0', '#fff6ee', '#ff8a5c', '#c49bff'];
/* sky colours from the sea at dusk up to space: [height, top, middle, bottom] */
const SKY = [[0, [122, 34, 22], [255, 106, 38], [255, 190, 110]], [.3, [70, 24, 70], [214, 70, 60], [255, 150, 84]], [.6, [18, 10, 40], [70, 24, 74], [176, 58, 66]], [1, [4, 3, 12], [10, 6, 24], [40, 14, 30]]];
const sky = h => { let i = 0; while (i < SKY.length - 2 && h > SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], k = part(h, a[0], b[0]); return [1, 2, 3].map(n => `rgb(${a[n].map((v, j) => Math.round(v + (b[n][j] - v) * k))})`); };
const lin = (c, x0, y0, x1, y1, st) => { const l = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, v]) => l.addColorStop(o, v)); return l; }, rad = (c, x, y, r, st, fx = 0, fy = 0) => { const l = c.createRadialGradient(x + fx, y + fy, 0, x, y, r); st.forEach(([o, v]) => l.addColorStop(o, v)); return l; };
const logo = (c, x, y, w, col, sk = 0) => { c.save(); c.translate(x, y); c.transform(1, 0, sk, 1, 0, 0); c.scale(w / 948, w / 948); c.translate(-512, -676); c.fillStyle = col; c.fill(mark); c.restore(); };
let W = 0, H = 0, D = 1, room = null, on = false;
const view = () => ({ x: W / 2, y: H * .39, r: Math.min(W * .4, H * .305) }), M = 40; /* M: spare edge so the shake never shows a gap */

/* the cabin is painted once, with a real hole where the window is */
const build = () => {
  const c = document.createElement('canvas'); c.width = (W + M * 2) * D; c.height = (H + M * 2) * D; const x = c.getContext('2d'); x.setTransform(D, 0, 0, D, M * D, M * D); const o = view(), r = o.r, u = r / 100;
  x.fillStyle = rad(x, o.x, o.y, Math.hypot(W, H) * .62, [[0, '#a84b2a'], [.45, '#6b2a18'], [1, '#1d0c0a']]); x.fillRect(-M, -M, W + M * 2, H + M * 2);
  /* padded wall */
  const q = 46 * u; x.lineWidth = 3 * u; for (let i = -40; i < 40; i++) for (const d of [1, -1]) { x.strokeStyle = '#2a0f0a'; x.beginPath(); x.moveTo(o.x + i * q - H * d, o.y - H); x.lineTo(o.x + i * q + H * d, o.y + H); x.stroke(); x.strokeStyle = '#ffb27a1c'; x.beginPath(); x.moveTo(o.x + i * q - H * d + 3 * u, o.y - H); x.lineTo(o.x + i * q + H * d + 3 * u, o.y + H); x.stroke(); }
  for (let i = -20; i < 20; i++) for (let j = -20; j < 20; j++) { const bx = o.x + i * q, by = o.y + j * q; if ((i + j) % 2 || bx < -M || bx > W + M || by < -M || by > H + M) continue; x.fillStyle = '#ff8a4c'; x.beginPath(); x.arc(bx, by, 3 * u, 0, TAU); x.fill(); x.fillStyle = '#fff6'; x.beginPath(); x.arc(bx - u, by - u, 1.1 * u, 0, TAU); x.fill(); }
  /* ribs that arch over the cabin */
  for (const [k, w] of [[2.05, 30], [2.95, 38]]) { x.lineWidth = w * u; x.strokeStyle = rad(x, o.x, o.y, r * 3.3, [[0, '#ffe9d6'], [.62, '#e9cdb8'], [1, '#8a5a48']]); x.beginPath(); x.ellipse(o.x, o.y + r * .5, r * k, r * k * .82, 0, 0, TAU); x.stroke(); x.lineWidth = 5 * u; x.strokeStyle = '#ff5a1f'; x.stroke(); }
  /* window frame */
  const disc = (k, f) => { x.fillStyle = f; x.beginPath(); x.arc(o.x, o.y, r * k, 0, TAU); x.fill(); }; x.save(); x.shadowColor = '#000b'; x.shadowBlur = 50 * D * u; x.shadowOffsetY = 14 * D * u; disc(1.3, '#1a0c0a'); x.restore();
  disc(1.3, lin(x, o.x - r, o.y - r, o.x + r, o.y + r, [[0, '#fffaf4'], [.5, '#ecd8c8'], [1, '#a88372']])); disc(1.18, '#2a1410'); disc(1.16, lin(x, o.x, o.y - r, o.x, o.y + r, [[0, '#c93400'], [.5, '#ff5a1f'], [1, '#ff9a5c']])); disc(1.07, '#160a08');
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .26, bx = o.x + Math.cos(a) * r * 1.24, by = o.y + Math.sin(a) * r * 1.24; x.fillStyle = '#7a5a4e'; x.beginPath(); x.arc(bx, by + u, 4.6 * u, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(bx, by, 4 * u, 0, TAU); x.fill(); x.strokeStyle = '#8a6a5c'; x.lineWidth = 1.4 * u; x.beginPath(); x.moveTo(bx - 2.4 * u, by - u); x.lineTo(bx + 2.4 * u, by + u); x.stroke(); }
  /* dashboard */
  const top = o.y + r * 1.24; x.save(); x.shadowColor = '#000c'; x.shadowBlur = 40 * D * u; x.fillStyle = lin(x, 0, top, 0, H, [[0, '#4a3a3c'], [.12, '#2a2024'], [1, '#0f0a0c']]); x.beginPath(); x.moveTo(-M, H + M); x.lineTo(-M, top + r * .42); x.quadraticCurveTo(o.x, top - r * .22, W + M, top + r * .42); x.lineTo(W + M, H + M); x.fill(); x.restore(); x.strokeStyle = '#ff5a1f'; x.lineWidth = 5 * u; x.beginPath(); x.moveTo(-M, top + r * .42); x.quadraticCurveTo(o.x, top - r * .22, W + M, top + r * .42); x.stroke();
  x.globalCompositeOperation = 'destination-out'; disc(1, '#000'); x.globalCompositeOperation = 'source-over';
  /* glass shine */
  x.save(); x.beginPath(); x.arc(o.x, o.y, r, 0, TAU); x.clip(); x.fillStyle = '#ffffff1f'; for (const [a, b] of [[-.95, -.55], [-.45, -.36]]) { x.beginPath(); x.moveTo(o.x + a * r, o.y + r); x.lineTo(o.x + b * r, o.y + r); x.lineTo(o.x + (b + .9) * r, o.y - r); x.lineTo(o.x + (a + .9) * r, o.y - r); x.fill(); } x.restore(); x.strokeStyle = '#0009'; x.lineWidth = 9 * u; x.beginPath(); x.arc(o.x, o.y, r - 3 * u, 0, TAU); x.stroke();
  room = c;
};

const clouds = [], stars = []; let puff = null;
const seed = () => {
  clouds.length = stars.length = 0; for (let i = 0; i < 26; i++) clouds.push([R() * 2.4 - 1.2, i / 26, .5 + R() * .9, R() < .5 ? -1 : 1]); for (let i = 0; i < 120; i++) stars.push([R() * 2 - 1, R() * 2 - 1, .3 + R()]);
  puff = document.createElement('canvas'); puff.width = 420; puff.height = 220; const c = puff.getContext('2d'); for (const [x, y, r] of [[90, 140, 62], [160, 105, 84], [245, 95, 90], [325, 132, 70], [210, 150, 66]]) { c.fillStyle = rad(c, x, y, r, [[0, '#fff'], [.55, '#fff3eaee'], [1, '#ffd9c000']], -r * .2, -r * .3); c.fillRect(0, 0, 420, 220); }
};

/* what you see through the window: h is height, 0 at the sea and 1 in space */
const outside = (h, t, v) => {
  const o = view(), r = o.r, [a, b, c] = sky(h); g.save(); g.beginPath(); g.arc(o.x, o.y, r * 1.03, 0, TAU); g.clip(); g.translate(o.x, o.y); g.scale(r, r); g.fillStyle = lin(g, 0, -1, 0, 1, [[0, a], [.6, b], [1, c]]); g.fillRect(-1.1, -1.1, 2.2, 2.2);
  const sp = part(h, .45, .8); if (sp) { g.fillStyle = '#fff'; for (const s of stars) { const y = ((s[1] + 1 + h * 7 * s[2]) % 2.2) - 1.1; g.globalAlpha = sp * Math.min(1, s[2]); g.fillRect(s[0], y, .007 * s[2] + .002, .008 + v * .16 * s[2]); } g.globalAlpha = 1; }
  /* the sun over the sea, then hills and palms sinking away */
  const d = h * 6; if (d < 2.6) { g.fillStyle = rad(g, 0, .1 + d, 1.1, [[0, '#fff0d0'], [.32, '#ffd08a'], [.36, '#ffb0605c'], [1, '#ffb06000']]); g.fillRect(-1.1, -1.1 + 0, 2.2, 2.2); g.fillStyle = '#7a2410'; g.beginPath(); g.moveTo(-1.1, .5 + d); g.quadraticCurveTo(-.75, .1 + d, -.35, .42 + d); g.quadraticCurveTo(.1, .5 + d, .45, .3 + d); g.quadraticCurveTo(.8, .05 + d, 1.1, .4 + d); g.lineTo(1.1, 1.2 + d); g.lineTo(-1.1, 1.2 + d); g.fill(); g.fillStyle = lin(g, 0, .45 + d, 0, 1.1 + d, [[0, '#ff9a4c'], [1, '#6a1a08']]); g.fillRect(-1.1, .5 + d, 2.2, 1);
    g.fillStyle = '#ffd9a0'; for (let i = 0; i < 9; i++) g.fillRect(-.16 + Math.sin(t * 2 + i) * .06 - i * .01, .54 + i * .055 + d, .32 + i * .02, .012); g.strokeStyle = g.fillStyle = '#2a0c08'; for (const [px, k, l] of [[-.72, 1, .1], [-.5, .75, .06], [.78, .9, -.1]]) { const X = px + l, Y = .62 - .62 * k + d; g.lineWidth = .035 * k; g.beginPath(); g.moveTo(px, 1 + d); g.quadraticCurveTo(px, .7 + d, X, Y); g.stroke(); for (let i = 0; i < 6; i++) { const q = i / 5 * 3.6 + 2.9; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(q) * .16 * k, Y + Math.sin(q) * .2 * k - .06, X + Math.cos(q) * .34 * k, Y + Math.sin(q) * .16 * k + .1); g.quadraticCurveTo(X + Math.cos(q) * .14 * k, Y + Math.sin(q) * .12 * k, X, Y); g.fill(); } } }
  /* a ringed planet and a moon go by */
  if (h > .5) { const y = -1.7 + part(h, .52, .96) * 3.6; g.save(); g.translate(.5, y); g.rotate(-.35); g.fillStyle = rad(g, 0, 0, .3, [[0, '#ffd9a8'], [.5, '#ff6a26'], [1, '#6a1404']], -.1, -.12); g.beginPath(); g.arc(0, 0, .3, 0, TAU); g.fill(); g.strokeStyle = '#ffe2c4'; g.lineWidth = .028; g.beginPath(); g.ellipse(0, 0, .52, .11, 0, -.15, 3.3); g.stroke(); g.restore(); g.fillStyle = rad(g, -.6, y * .7 - .3, .12, [[0, '#fff'], [1, '#a08a98']], -.03, -.03); g.beginPath(); g.arc(-.6, y * .7 - .3, .12, 0, TAU); g.fill(); }
  /* the eclipse waiting at the top */
  const ec = ease(part(h, .84, 1)); if (ec) { const q = .2 + ec * .34, y = -.5 * (1 - ec) - .02; g.globalAlpha = ec; g.fillStyle = rad(g, 0, y, q * 2.6, [[0, '#ffd9a0'], [.38, '#ff8a3c'], [.6, '#c9340080'], [1, '#c9340000']]); g.fillRect(-1.1, -1.1, 2.2, 2.2); g.fillStyle = '#080304'; g.beginPath(); g.arc(0, y, q, 0, TAU); g.fill(); g.strokeStyle = '#fff0d0'; g.lineWidth = .014; g.stroke(); logo(g, 0, y, q * 1.25, '#ff7a2e'); g.globalAlpha = 1; }
  for (const k of clouds) { const y = -1.6 + (h * 5.4 - .5 - k[1] * 1.7) * (1.3 + k[2]); if (y < -1.5 || y > 1.6) continue; g.globalAlpha = .9; const w = k[2] * (1.05 + v * .1), z = w * .52 * (1 + v * .3); g.drawImage(puff, k[0] - w / 2, y - z / 2, w, z); } g.globalAlpha = 1;
  /* the sections of the page, as signs under little balloons */
  STOPS.slice(0, 6).forEach((n, i) => { const k = h * 7.2 - .35 - i; if (k < -.65 || k > .75) return; const y = k * 2.1, x = i % 2 ? .3 : -.3, col = SIGN[i]; g.save(); g.translate(x + Math.sin(t * 1.6 + i) * .03, y); g.rotate(Math.sin(t * 2 + i) * .05); g.strokeStyle = '#fff'; g.lineWidth = .01; g.beginPath(); g.moveTo(-.2, -.08); g.lineTo(-.05, -.34); g.moveTo(.2, -.08); g.lineTo(.05, -.34); g.stroke(); g.fillStyle = rad(g, 0, -.5, .19, [[0, '#fff'], [.3, col], [1, col]], -.07, -.08); g.beginPath(); g.ellipse(0, -.5, .16, .19, 0, 0, TAU); g.fill(); g.font = '780 .17px Archivo,Arial'; g.save(); g.scale(.01, .01); g.font = '780 17px Archivo,Arial'; const w = g.measureText(n).width + 22; g.transform(1, 0, -.3, 1, 0, 0); g.fillStyle = '#0b0a0a'; g.beginPath(); g.roundRect(-w / 2 + 1.5, -10, w, 29, 5); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -13, w, 29, 5); g.fill(); g.transform(1, 0, .3, 1, 0, 0); g.fillStyle = '#0b0a0a'; g.textAlign = 'center'; g.fillText(n, 0, 8); g.restore(); g.restore(); });
  if (v > .3) { g.strokeStyle = '#fff'; g.lineWidth = .006; for (let i = 0; i < 12; i++) { const x = (i * .37 % 2) - 1, y = ((t * (3 + i % 4) + i * .31) % 2.6) - 1.3; g.globalAlpha = .28 * v; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + .3 * v); g.stroke(); } g.globalAlpha = 1; }
  g.restore();
};

/* moving things in the cabin: lights, screen, dials, throttle, the hanging mark and the two pilots */
const gear = (t, h, v, bump) => {
  const o = view(), r = o.r, u = r / 100, wide = W > 760, top = o.y + r * 1.24, my = top + (H - top) * (wide ? .5 : .36), sw = Math.min(W * .56, r * 1.7), sh = Math.min((H - top) * .62, r * .58);
  /* screen: how far up the page you are */
  g.save(); g.translate(o.x, my); g.fillStyle = '#0b0608'; g.beginPath(); g.roundRect(-sw / 2 - 6 * u, -sh / 2 - 6 * u, sw + 12 * u, sh + 12 * u, 12 * u); g.fill(); g.fillStyle = lin(g, 0, -sh / 2, 0, sh / 2, [[0, '#3a1408'], [1, '#1c0905']]); g.beginPath(); g.roundRect(-sw / 2, -sh / 2, sw, sh, 8 * u); g.fill();
  const now = h > .93 ? 'Top' : STOPS[Math.min(5, Math.max(0, Math.round(h * 7.2 - .35)))], fs = Math.min(sh * .32, sw * .1); g.fillStyle = '#ffd9b8'; g.textAlign = 'left'; g.font = `780 ${fs}px Archivo,Arial`; g.fillText(t < 0 ? `Liftoff in ${Math.max(1, Math.ceil(-t / .32))}` : now, -sw * .44, -sh * .1); const x0 = -sw * .44, x1 = sw * .44, y0 = sh * .26; g.lineCap = 'round'; g.lineWidth = 5 * u; g.strokeStyle = '#7a3018'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.stroke(); g.strokeStyle = '#ff7a2e'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (x1 - x0) * h, y0); g.stroke(); for (let i = 0; i < 7; i++) { g.fillStyle = h >= i / 6 - .01 ? '#ffc247' : '#7a3018'; g.beginPath(); g.arc(x0 + (x1 - x0) * i / 6, y0, 4 * u, 0, TAU); g.fill(); } if (window.drawRocket) window.drawRocket(g, x0 + (x1 - x0) * h, y0 - 2 * u, .115 * u, 1.571, v > .1 ? .6 : 0, '#ff5a1f'); g.restore();
  /* dials, buttons and throttle */
  if (wide) for (const s of [-1, 1]) { const x = o.x + s * (sw / 2 + r * .42), y = my + r * .05, q = r * .24; g.fillStyle = '#e9d6c8'; g.beginPath(); g.arc(x, y, q * 1.14, 0, TAU); g.fill(); g.fillStyle = '#160c0c'; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); g.lineWidth = q * .14; g.strokeStyle = '#ffffff30'; g.beginPath(); g.arc(x, y, q * .74, 2.3, 7.1); g.stroke(); const f = s < 0 ? v : h; g.strokeStyle = s < 0 ? '#ff5a1f' : '#1fd0c0'; if (f > .01) { g.beginPath(); g.arc(x, y, q * .74, 2.3, 2.3 + 4.8 * f); g.stroke(); } const a = 2.3 + 4.8 * f + Math.sin(t * 40) * .03 * v; g.strokeStyle = '#fff'; g.lineWidth = 3 * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * q * .62, y + Math.sin(a) * q * .62); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 5 * u, 0, TAU); g.fill();
    for (let i = 0; i < 8; i++) { const lit = Math.sin(t * (2 + i % 3) + i * 1.9 + s) > .1, bx = x + s * (q * 1.7 + (i % 4) * 17 * u), by = y - 10 * u + (i > 3 ? 20 * u : 0), col = ['#ff5a1f', '#ffc247', '#1fd0c0', '#fff6ee'][(i + (s > 0 ? 1 : 0)) % 4]; g.globalAlpha = lit ? 1 : .28; if (lit) { g.shadowColor = col; g.shadowBlur = 14 * u; } g.fillStyle = col; g.beginPath(); g.roundRect(bx - 6 * u, by - 6 * u, 12 * u, 12 * u, 3 * u); g.fill(); g.shadowBlur = 0; g.globalAlpha = 1; } }
  /* the mark swinging from the ceiling */
  { const x = o.x + (wide ? r * 1.62 : r * .72), l = wide ? r * .8 : o.y - r * 1.02, a = Math.sin(t * 3.1) * .1 + bump * .5; g.save(); g.translate(x, -10); g.rotate(a); g.strokeStyle = '#ffe2c4'; g.lineWidth = 2.5 * u; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, l); g.stroke(); logo(g, 4 * u, l + 20 * u, 74 * u, '#7a1c00'); logo(g, 0, l + 17 * u, 74 * u, '#ff7a2e'); g.restore(); }
  /* two pilots, seen from behind */
  for (const s of [-1, 1]) { const q = r * (wide ? .52 : .4), x = o.x + s * (wide ? Math.min(W * .42, r * 2.75) : W * .36), y = H - q * .28 + Math.sin(t * 2.3 + s) * 3 * u + Math.sin(t * 31 + s) * 2 * v * u; g.save(); g.translate(x, y); g.rotate(s * -.07 + Math.sin(t * 1.3 + s) * .035); g.fillStyle = '#efe5de'; g.beginPath(); g.ellipse(0, q * 1.4, q * 1.3, q * .7, 0, 0, TAU); g.fill(); g.fillStyle = '#ff5a1f'; g.fillRect(-q * .62, q * .78, q * 1.24, q * .2); g.strokeStyle = '#3a3432'; g.lineWidth = q * .045; g.beginPath(); g.moveTo(s * q * .74, -q * .5); g.lineTo(s * q * .9, -q * 1.15); g.stroke(); g.fillStyle = '#ff5a1f'; g.beginPath(); g.arc(s * q * .9, -q * 1.18, q * .09, 0, TAU); g.fill();
    g.fillStyle = rad(g, 0, 0, q * 1.12, [[0, '#ffffff'], [.6, '#f3e9e2'], [.86, '#cdb5a8'], [1, '#8a6a60']], q * -.2 * s, -q * .42); g.beginPath(); g.ellipse(0, 0, q, q * .95, 0, 0, TAU); g.fill(); for (const e of [-1, 1]) { g.fillStyle = '#d23a06'; g.beginPath(); g.ellipse(e * q * .97, q * .05, q * .15, q * .29, 0, 0, TAU); g.fill(); g.fillStyle = '#ff7a3c'; g.beginPath(); g.ellipse(e * q * 1.02, q * .03, q * .09, q * .2, 0, 0, TAU); g.fill(); } logo(g, 0, q * .04, q * .74, '#ff5a1f'); g.restore(); }
};

const cabin = (t, h, v, z) => { const o = view(), sx = (R() - .5) * 9 * v, sy = (R() - .5) * 9 * v; g.save(); g.translate(sx, sy); if (z !== 1) { g.translate(o.x, o.y); g.scale(z, z); g.translate(-o.x, -o.y); } g.drawImage(room, -M, -M, W + M * 2, H + M * 2); gear(t, h, v, Math.sin(t * 5) * .1 * v); g.restore(); };

const ride = () => {
  if (on) return; on = true; W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio, W > 1500 ? 1 : 1.5); cv.width = W * D; cv.height = H * D; build(); seed(); box.hidden = false;
  let t0 = 0, moved = false, over = false; const rs = Math.min(2.5, H / 330), cover = Math.hypot(W / 2, H / 2) + 30, o = view(), out = Math.hypot(Math.max(o.x, W - o.x), Math.max(o.y, H - o.y)) / o.r * 1.12;
  const top = () => { if (moved) return; moved = true; scrollTo({ top: 0, behavior: 'instant' }); if (location.hash) history.replaceState(null, '', location.pathname + location.search); };
  const end = () => { if (over) return; over = true; top(); window.RIDE = false; box.hidden = true; on = false; room = null; removeEventListener('keydown', key); const b = document.querySelector('.brand'); b.focus({ preventScroll: true }); }, key = e => { if (e.key === 'Escape') { e.preventDefault(); end(); } else if (e.key === 'Tab' || e.key === ' ') e.preventDefault(); }; addEventListener('keydown', key); box.onclick = end;
  const tick = now => {
    if (over) return; if (!t0) t0 = now; const t = (now - t0) / 1000; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    const IN = 1.95, GO = 2.75, UP = 6.6, h = ease(part(t, GO, UP)) * .55 + part(t, GO, UP) * .45, v = ease(part(t, GO, GO + .7)) * (1 - ease(part(t, UP - .5, UP + .2)));
    if (t < IN) { /* outside: the rocket rises beside you and the camera goes in through its window */
      const rise = part(t, 0, .85), k = 1 - (1 - rise) ** 3, zoom = ease(part(t, .95, IN)), s = rs * Math.pow(cover / (10.5 * rs), zoom), bob = Math.sin(t * 5) * 5 * (1 - zoom), wy = H * .46 + (1 - k) * H * 1.05 + bob + (H / 2 - H * .46) * zoom, x = W / 2, a = (1 - k) * -.22;
      g.fillStyle = `rgba(20,5,2,${.72 * part(t, 0, .8)})`; g.fillRect(0, 0, W, H); if (zoom < .5) for (let i = 0; i < 14; i++) { const q = (t * .9 + i / 14) % 1; window.softPuff?.(g, i % 3 ? '#ffd9c0' : '#ff8a3c', x + (i % 2 ? 1 : -1) * q * W * .3, H + 20 - Math.sin(q * 3) * 40, (60 + q * 170) * k, (1 - q) * .75 * k); }
      window.drawRocket?.(g, x, wy + 14 * s, s, a, zoom > .35 ? 0 : .55 * (1 - zoom * 2) + .1, '#ff5a1f');
      if (zoom > .02) { const q = 10.5 * s, m = Math.min(1, q / (Math.min(W, H) / 2 - 4)); g.save(); g.beginPath(); g.arc(x, wy, q, 0, TAU); g.clip(); g.globalAlpha = part(zoom, .02, .3); g.translate(x, wy); g.scale(m, m); g.translate(-W / 2, -H / 2); outside(0, t, 0); cabin(t - GO, 0, 0, 1); g.restore(); }
      return requestAnimationFrame(tick);
    }
    window.RIDE = t < UP - .35; if (t > IN + .1) top();
    const leave = ease(part(t, UP, UP + .95)), fade = 1 - ease(part(t, UP - .1, UP + .5)); if (leave >= 1) return end();
    if (fade > 0) { g.globalAlpha = 1; if (fade < 1) { g.save(); g.globalAlpha = fade; } if (fade === 1) { g.save(); g.translate(o.x, o.y); g.translate(-o.x, -o.y); outside(h, t, v); g.restore(); } else { const [a, b, c] = sky(1); g.beginPath(); g.arc(o.x, o.y, o.r * 1.02 * Math.pow(out, leave), 0, TAU); g.fillStyle = lin(g, 0, 0, 0, H, [[0, a], [.6, b], [1, c]]); g.fill(); g.restore(); } }
    cabin(t - GO, h, v, Math.pow(out, leave));
    const flash = part(t, GO, GO + .08) * (1 - part(t, GO + .08, GO + .5)); if (flash) { g.fillStyle = `rgba(255,190,120,${flash * .45})`; g.fillRect(0, 0, W, H); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
link.addEventListener('click', e => { if (calm || e.metaKey || e.ctrlKey) return; e.preventDefault(); ride(); });
}
