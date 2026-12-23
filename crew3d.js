/* 3D astronauts, modelled in code from simple shapes. Needs three.js (global THREE). */
try {
const T = THREE, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = (x, y, z) => new T.Vector3(x, y, z);

/* the MW monogram as an extruded solid, read from the page's own logo path */
const logoShape = (() => {
  const tk = document.getElementById('mwpath').getAttribute('d').match(/[a-z]|-?\d*\.?\d+/gi);
  const s = new T.Shape(), X = v => (v - 512) / 474, Y = v => -(v - 676.2) / 474;
  let i = 0, c = '', x = 0, y = 0; const n = () => +tk[i++];
  while (i < tk.length) {
    if (/[a-z]/i.test(tk[i])) c = tk[i++];
    if (c === 'M') { x = n(); y = n(); s.moveTo(X(x), Y(y)); }
    else if (c === 'c') { const a = x + n(), b = y + n(), d = x + n(), e = y + n(); x += n(); y += n(); s.bezierCurveTo(X(a), Y(b), X(d), Y(e), X(x), Y(y)); }
    else if (c === 'l') { x += n(); y += n(); s.lineTo(X(x), Y(y)); }
    else if (c === 'h') { x += n(); s.lineTo(X(x), Y(y)); }
    else break;
  }
  return s;
})();
const logoGeo = window.MWGEO = new T.ExtrudeGeometry(logoShape, { depth: .12, bevelSize: .012, bevelThickness: .015, bevelSegments: 2, curveSegments: 5 });

const slab = (w, h, d, r) => {
  const s = new T.Shape(), a = w / 2, b = h / 2;
  s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  const g = new T.ExtrudeGeometry(s, { depth: d, bevelSize: .035, bevelThickness: .035, bevelSegments: 4, curveSegments: 8 });
  g.translate(0, 0, -d / 2); return g;
};

/* what the visor reflects: sunset over the strait, with two studio lights */
const sky = renderer => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  let l = g.createLinearGradient(0, 0, 0, 262); l.addColorStop(0, '#2a1a22'); l.addColorStop(.5, '#a83a18'); l.addColorStop(.82, '#ff7a35'); l.addColorStop(1, '#ffd9a0');
  g.fillStyle = l; g.fillRect(0, 0, 1024, 262);
  l = g.createLinearGradient(0, 258, 0, 512); l.addColorStop(0, '#b8401a'); l.addColorStop(.35, '#4a1710'); l.addColorStop(1, '#180b0a');
  g.fillStyle = l; g.fillRect(0, 258, 1024, 254);
  g.fillStyle = '#fff3d6'; for (const x of [256, 768]) { g.beginPath(); g.arc(x, 236, 34, 0, 7); g.fill(); for (let i = 0; i < 9; i++) g.fillRect(x - 34 + i * 3, 268 + i * 13, 68 - i * 6, 5); }
  g.fillStyle = '#5c1a0c'; g.beginPath(); g.moveTo(0, 262); for (let x = 0; x <= 1024; x += 8) g.lineTo(x, 250 - 22 * Math.abs(Math.sin(x / 74)) - 12 * Math.sin(x / 31)); g.lineTo(1024, 262); g.fill();
  g.fillStyle = '#ffffff'; g.fillRect(300, 60, 130, 74); g.fillRect(830, 50, 120, 90); g.fillRect(90, 90, 46, 70);
  const t = new T.CanvasTexture(c); t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.SRGBColorSpace;
  const p = new T.PMREMGenerator(renderer), e = p.fromEquirectangular(t).texture; p.dispose(); return e;
};

const setup = canvas => {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  const s = new T.Scene(); s.environment = sky(r);
  const key = new T.DirectionalLight('#fff4ea', 3.1); key.position.set(-4, 6, 7); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -.0008; key.shadow.normalBias = .03;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, far: 20 });
  const rim = new T.DirectionalLight('#ff8a4a', 3); rim.position.set(6, 1, -4);
  s.add(key, rim, new T.HemisphereLight('#ffffff', '#ff9a6a', .9));
  return { r, s };
};

const mat = (color, rough = .5, metal = 0, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: rough, metalness: metal, envMapIntensity: .75, ...o });
const add = (p, geo, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
const ball = new T.SphereGeometry(1, 52, 34);
const limb = (p, a, b, r, m) => { const d = b.clone().sub(a), o = add(p, new T.CapsuleGeometry(r, d.length(), 8, 20), m); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return o; };
const logo = (p, m, x, y, z, s) => { const o = add(p, logoGeo, m, x, y, z, s); o.receiveShadow = false; return o; };

/* props */
const dark = mat('#141110', .35), white = mat('#f6f2ef', .4), orange = mat('#ff4a10', .38, 0, { clearcoat: .6 });
const glow = new T.MeshBasicMaterial({ color: '#ff7a3d' });
const props = {
  laptop(g) { const k = new T.Group(); add(k, slab(1.5, .95, .05, .08), dark, 0, .42, .28).rotation.x = .22; logo(k, orange, 0, .43, .34, .36).rotation.x = .22; add(k, slab(1.5, .8, .05, .08), dark, 0, -.1, -.12).rotation.x = -Math.PI / 2; k.position.set(0, -.52, 1.28); g.add(k); return k; },
  controller(g) {
    const k = new T.Group(); add(k, slab(1.02, .5, .2, .2), dark); add(k, ball, dark, -.5, -.18, 0, .27, .36, .2).rotation.z = -.35; add(k, ball, dark, .5, -.18, 0, .27, .36, .2).rotation.z = .35;
    add(k, slab(.26, .07, .03, .02), white, -.36, .06, .17); add(k, slab(.07, .26, .03, .02), white, -.36, .06, .17);
    [[.36, .16], [.36, -.04], [.26, .06], [.46, .06]].forEach(([x, y]) => add(k, ball, orange, x, y, .17, .055));
    add(k, ball, white, -.15, -.12, .17, .09, .09, .06); add(k, ball, white, .15, -.12, .17, .09, .09, .06);
    k.position.set(0, -.36, 1.3); k.rotation.x = -.35; g.add(k); return k;
  },
  mug(g) { const k = new T.Group(); add(k, new T.CylinderGeometry(.24, .22, .5, 40), orange); add(k, new T.CylinderGeometry(.2, .2, .02, 40), dark, 0, .25); add(k, new T.TorusGeometry(.15, .045, 12, 30), orange, .26, 0, 0); logo(k, white, 0, 0, .16, .15); k.position.set(1.02, .36, .98); k.rotation.z = -.05; g.add(k); return k; },
  rocket(g) { const k = new T.Group(), b = add(k, ball, white, 0, .1, 0, .2, .52, .2); add(k, new T.ConeGeometry(.125, .26, 28), orange, 0, .56); add(k, ball, dark, 0, .2, .16, .085, .085, .06); add(k, new T.TorusGeometry(.18, .025, 10, 32), orange, 0, -.12).rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) { const f = new T.Group(); f.rotation.y = i * 2.094 + .5; add(f, slab(.2, .3, .04, .03), orange, .22, -.3).rotation.z = .5; k.add(f); } add(k, new T.ConeGeometry(.1, .3, 20), glow, 0, -.55).rotation.x = Math.PI; k.position.set(1.02, .62, .98); k.rotation.z = -.16; g.add(k); return k; },
  flag(g) { const k = new T.Group(); add(k, new T.CylinderGeometry(.035, .035, 3.4, 16), white, 0, .55); const f = add(k, slab(1.02, .62, .02, .05), dark, -.56, 1.92); logo(f, orange, 0, 0, .03, .36); k.position.set(1.22, .3, .62); g.add(k); return k; },
};

const DOWN = s => [V(s * .3, -.6, .06), V(s * .28, -1.12, .32)], FRONT = s => [V(s * .3, -.66, .32), V(-s * .24, -.62, 1.02)];
const UP = s => [V(s * .5, -.12, .1), V(s * .5, .66, .34)], HOLD = s => [V(s * .36, -.52, .3), V(s * .26, -.3, .82)];
const POSES = { laptop: [FRONT, FRONT], controller: [FRONT, FRONT], wave: [DOWN, UP], flag: [DOWN, HOLD], mug: [DOWN, HOLD], rocket: [DOWN, HOLD] };

const fine = ball, coarse = new T.SphereGeometry(1, 20, 14);
/* a real face behind the glass: the portrait is wrapped over a head-shaped relief, so it turns with the body.
   HEADS (faces.js) says where each head sits in its photo: [centre x, eye line, size] as shares of the photo width */
const openGeo = new T.SphereGeometry(1, 64, 40, 0, Math.PI * 2, .9, Math.PI - .9).rotateX(Math.PI / 2), domeGeo = new T.SphereGeometry(1, 48, 20, 0, Math.PI * 2, 0, .9).rotateX(Math.PI / 2);
const headGeo = new T.PlaneGeometry(1.44, 1.764, 56, 68); { const P = headGeo.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), b = 1 - (x / .6) ** 2 - ((y - .02) / .98) ** 2; P.setZ(i, .52 * Math.sqrt(Math.max(0, b)) + .06 * Math.exp(-((x / .1) ** 2) - ((y + .1) / .16) ** 2)); } headGeo.computeVertexNormals(); }
const shutGlass = mat('#6a5650', .06, 1, { clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.7 }), rimGlass = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying float r; void main(){ r = length(position.xy) / .784; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float r; void main(){ gl_FragColor = vec4(1., .72, .5, pow(clamp(r, 0., 1.), 5.) * .42); }' });
let waiting = 0;
const faceIn = (h, i, shell, tr, grey) => {
  const inner = mat('#2a1a16', .85); inner.side = T.BackSide; add(h, openGeo, shell, 0, 0, 0, 1, .95, .96); add(h, openGeo, inner, 0, 0, 0, .965, .915, .925).castShadow = false;
  add(h, new T.TorusGeometry(.785, .085, 18, 72), tr, 0, 0, .6, 1, .95, 1); add(h, new T.TorusGeometry(.5, .15, 14, 48), grey, 0, -.78, .06, 1, .9, 1).rotation.x = Math.PI / 2;
  const cv = document.createElement('canvas'); cv.width = 800; cv.height = 980; const g = cv.getContext('2d'), map = new T.CanvasTexture(cv); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8;
  const f = new T.Mesh(headGeo, new T.MeshBasicMaterial({ map, transparent: true, alphaTest: .04, toneMapped: false, color: '#f6ece6' })); f.position.set(0, .06, -.02); f.scale.set(1.09, 1.06, 1.05); h.add(f);
  const im = new Image(), [hx, hy, hw] = window.HEADS[i]; waiting++;
  im.onload = () => {
    const w = 840 / hw; g.drawImage(im, 400 - hx * w, 500 - hy * w, w, w * im.height / im.width);
    /* keep the head and jaw, drop the collar and jacket */
    g.globalCompositeOperation = 'destination-in'; g.filter = 'blur(5px)'; g.beginPath(); g.moveTo(-50, -50); g.lineTo(850, -50); g.lineTo(850, 560); g.bezierCurveTo(720, 600, 700, 700, 610, 800); g.bezierCurveTo(540, 900, 470, 925, 400, 925); g.bezierCurveTo(330, 925, 260, 900, 190, 800); g.bezierCurveTo(100, 700, 80, 600, -50, 560); g.fill(); g.filter = 'none';
    map.needsUpdate = true; if (!--waiting) setTimeout(() => still(), 0);
  };
  im.src = window.FACES[i];
  /* the visor only adds light: a glow round its edge plus two soft streaks */
  const dome = add(h, domeGeo, rimGlass, 0, 0, 0, 1, .95, .96), streaks = []; dome.castShadow = dome.receiveShadow = false; dome.renderOrder = 3;
  for (const [a, w, o] of [[5.4, .34, .3], [5.86, .1, .2]]) { const m = new T.Mesh(new T.SphereGeometry(1.004, 24, 12, a, w, .5, .24).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.scale.set(1, .95, .96); m.renderOrder = 4; h.add(m); streaks.push(m); }
  /* closed mirror visor, for the helmets that lift off the team poster */
  h.userData.shut = on => { f.visible = !on; dome.material = on ? shutGlass : rimGlass; streaks.forEach(m => { m.visible = !on; }); };
};
function astronaut({ trim = '#ff5a1f', pose = 'wave', photo = '', lo = 0, face = -1 }) {
  const ball = lo ? coarse : fine;
  const g = new T.Group(), suit = mat('#f3efec', .62), shell = mat('#ffffff', .28, 0, { clearcoat: 1, clearcoatRoughness: .12 }), tr = mat(trim, .42), grey = mat('#3a3432', .6);
  /* torso, belt, pack */
  add(g, ball, suit, 0, -.34, 0, .84, .98, .66); add(g, new T.TorusGeometry(.6, .1, 16, 48), tr, 0, .47, 0, 1, .86, 1.1).rotation.x = Math.PI / 2;
  add(g, new T.TorusGeometry(.66, .075, 14, 48), grey, 0, -.98, 0, 1, .8, 1).rotation.x = Math.PI / 2;
  add(g, slab(1.5, 1.5, .5, .25), grey, 0, -.2, -.72);
  const pack = add(g, slab(.78, .46, .12, .1), white, 0, -.2, .66); pack.rotation.x = -.06; logo(pack, orange, 0, .03, .06, .29);
  add(g, slab(.2, .06, .1, .02), tr, -.22, -.58, .66); add(g, ball, orange, .1, -.58, .72, .055); add(g, ball, white, .26, -.58, .7, .055);
  /* legs */
  for (const s of [-1, 1]) { limb(g, V(s * .36, -1.12, 0), V(s * .46, -1.75, .3), .33, suit); limb(g, V(s * .46, -1.75, .3), V(s * .5, -2.35, .02), .29, suit); add(g, ball, tr, s * .47, -1.76, .42, .24, .26, .2); add(g, ball, grey, s * .51, -2.68, .14, .33, .25, .46); }
  /* helmet */
  const h = new T.Group(); h.position.y = 1.3; g.add(h);
  if (face >= 0 && (window.FACES || [])[face] && (window.HEADS || [])[face]) faceIn(h, face, shell, tr, grey); else {
  add(h, ball, shell, 0, 0, 0, 1, .95, .96);
  add(h, ball, tr, 0, -.03, .3, .85, .7, .75);
  const vg = ball.clone(), P = vg.attributes.position, U = vg.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) * .5 + .5, P.getY(i) * .5 + .5);
  const glass = mat('#6a5650', .06, 1, { clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.7 });
  add(h, vg, glass, 0, -.03, .38, .77, .62, .74).castShadow = false;
  if (photo) new T.TextureLoader().load(photo, t => { t.colorSpace = T.SRGBColorSpace; glass.map = t; glass.color.set('#fff'); glass.metalness = 0; glass.roughness = .5; glass.envMapIntensity = .5; glass.needsUpdate = true; });
  }
  for (const s of [-1, 1]) { add(h, new T.CylinderGeometry(.27, .3, .2, 40), tr, s * .98, -.02, 0).rotation.z = Math.PI / 2; add(h, new T.CylinderGeometry(.15, .15, .24, 32), white, s * 1, -.02, 0).rotation.z = Math.PI / 2; }
  add(h, new T.CylinderGeometry(.025, .025, .5, 10), grey, .98, .42, 0); add(h, ball, orange, .98, .7, 0, .075);
  /* arms */
  const arms = [-1, 1].map((s, i) => {
    const a = new T.Group(); a.position.set(s * .76, .18, 0); g.add(a);
    const [e, w] = POSES[pose][i](s); limb(a, V(0, 0, 0), e, .27, suit); limb(a, e, w, .235, suit); add(a, ball, tr, e.x, e.y, e.z, .285);
    const mid = e.clone().lerp(w, .72), ring = add(a, new T.TorusGeometry(.235, .05, 12, 32), tr, mid.x, mid.y, mid.z); ring.quaternion.setFromUnitVectors(V(0, 0, 1), w.clone().sub(e).normalize());
    const end = w.clone().add(w.clone().sub(e).normalize().multiplyScalar(.16)); add(a, ball, grey, end.x, end.y, end.z, .27);
    if (pose === 'wave' && i) for (let f = 0; f < 4; f++) limb(a, V(end.x - .15 + f * .1, end.y + .1, end.z), V(end.x - .21 + f * .14, end.y + .34 - Math.abs(f - 1.5) * .04, end.z), .065, grey);
    return a;
  });
  const prop = props[pose]?.(g);
  return { g, h, arms, prop, pose };
}

/* drifting confetti shaped like the logo's slant */
const debris = (parent, n, box) => {
  const geo = slab(.2, .11, .03, .03); geo.applyMatrix4(new T.Matrix4().makeShear(0, 0, .36, 0, 0, 0));
  const m = new T.InstancedMesh(geo, mat('#fff', .4), n), o = new T.Object3D(), d = Array.from({ length: n }, (_, i) => [Math.random(), Math.random(), Math.random(), .4 + Math.random() * 1.2, Math.random() * 6]);
  const pal = ['#ffffff', '#141110', '#ff4a10', '#ffd9c7'].map(c => new T.Color(c)); d.forEach((_, i) => m.setColorAt(i, pal[i % 4])); m.frustumCulled = false; parent.add(m);
  return (t, push = 1) => { d.forEach((q, i) => { o.position.set((q[0] - .5) * box[0] * push, ((q[1] + t * .012 * q[3]) % 1 - .5) * box[1] * push, (q[2] - .6) * box[2]); o.rotation.set(t * .5 * q[3] + q[4], t * .4 + q[4], q[4]); o.scale.setScalar(q[3]); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
};

const idle = (a, u, k) => { a.h.rotation.set(Math.sin(u * .8) * .05, Math.sin(u * .5) * .14 + ptr.x * .2, Math.sin(u * .7) * .05); if (a.pose === 'wave') a.arms[1].rotation.z = Math.sin(u * 4) * .15 - .03; if (a.prop) a.prop.rotation.y = Math.sin(u) * .07;
  const P = a.pose, b = a.prop && (a.prop.userData.b ??= a.prop.position.clone()); if (!b) return; const every = (n, w) => { const q = (u % n) / w; return q < 1 ? Math.sin(q * Math.PI) : 0; };
  if (P === 'laptop') { const on = u % 5 < 3.4 ? 1 : 0; a.arms[0].rotation.x = Math.sin(u * 19) * .035 * on; a.arms[1].rotation.x = Math.cos(u * 23) * .035 * on; a.h.rotation.x += .1 * on; }
  if (P === 'mug') { const k = every(7, 2.4); a.arms[1].rotation.x = -k * .42; a.prop.position.set(b.x - k * .25, b.y + k * .4, b.z + k * .02); a.prop.rotation.x = -k * .5; a.h.rotation.x += k * .16; }
  if (P === 'controller') { const k = Math.sin(u * 2.3) * every(6, 3); a.prop.rotation.z = k * .22; a.h.rotation.z += k * .14; a.arms[0].rotation.x = k * .1; a.arms[1].rotation.x = -k * .1; }
  if (P === 'rocket') { const k = every(6, 2.6); a.prop.position.set(b.x, b.y + k * .5, b.z); a.prop.rotation.y = u * 1.4; a.h.rotation.x -= k * .22; }
  if (P === 'flag') { const k = Math.sin(u * 2.6) * .12; a.arms[1].rotation.z = k * .5; a.prop.rotation.z = k; } };

/* ---------- the world: one dusk sea that carries the hero and the project screens ---------- */
const ptr = { x: 0, y: 0 }; addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
const near = new Set(), io = new IntersectionObserver(es => es.forEach(e => near[e.isIntersecting ? 'add' : 'delete'](e.target)), { rootMargin: '120px' });
const ease = x => x * x * (3 - 2 * x), part = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
let q = 1; /* render quality: drops by itself on slow devices */

const wc = document.getElementById('world'), hero = document.getElementById('hero'), work = document.getElementById('work'), stick = hero.querySelector('.stick'), wstick = work.querySelector('.stick');
const foot = document.querySelector('footer'), fcopy = foot.querySelector('.foot'), copy = hero.querySelector('.copy'), cue = hero.querySelector('.cue'), inside = document.getElementById('inside'), words = [...inside.querySelectorAll('span')];
const WR = new T.WebGLRenderer({ canvas: wc, antialias: true, powerPreference: 'high-performance' }); WR.toneMapping = T.ACESFilmicToneMapping; WR.toneMappingExposure = 1.05;
const S = new T.Scene(), eye = new T.PerspectiveCamera(32, 1, .05, 200), mirror = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType });

/* studio lights the copper reflects: real HDR panels, warm in front, sun behind */
{
  const e = new T.Scene(), pan = (c, k, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  e.add(new T.Mesh(new T.SphereGeometry(30, 32, 16), new T.MeshBasicMaterial({ color: '#34150b', side: T.BackSide })));
  pan('#ffffff', 9, 16, 3.2, 0, 13, 6); pan('#ffe2cc', 7, 2.4, 14, -12, 3, 8); pan('#ffffff', 5, 1.3, 12, 7, 2, 14); pan('#ff7a2e', 14, 26, 3, 0, .5, -16); pan('#ff3d0a', 5, 3, 12, 14, 0, -3); pan('#ff9a5a', 2.2, 22, 2.4, 0, -7, 12); pan('#ffb27a', 3, 4, 9, 4, -6, 13); pan('#ffd2b0', 2.6, 9, 2, -7, 7, 12); pan('#ff8a4a', 1.5, 8, 8, 12, 8, 9); pan('#5a78ff', 1.6, 3, 8, -15, 0, -5);
  const p = new T.PMREMGenerator(WR); S.environment = p.fromScene(e, .015).texture; p.dispose();
}
const sun = new T.DirectionalLight('#ff8a3a', 5); sun.position.set(1.5, 2.2, -8); const fill = new T.DirectionalLight('#ffe6d6', 1.1); fill.position.set(-4, 5, 8); S.add(sun, fill);

const NOISE = `float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.)*.25+ns(p*4.1+3.)*.125+ns(p*8.3)*.0625;}`;
const uni = { t: { value: 0 }, flip: { value: 1 }, night: { value: 0 }, shade: { value: 1 }, sunR: { value: .12 }, sunY: { value: .1 }, ecl: { value: 0 }, moon: { value: 0 }, open: { value: 0 }, dim: { value: 1 }, tint: { value: new T.Color('#ff5a1f') }, refl: { value: mirror.texture }, res: { value: new T.Vector2(1, 1) } };
const dome = new T.Mesh(new T.SphereGeometry(90, 48, 32), new T.ShaderMaterial({ uniforms: uni, side: T.BackSide, depthWrite: false,
  vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;uniform float t,flip,night,sunR,sunY,ecl,open,dim,moon;uniform vec3 tint;${NOISE}
  void main(){vec3 v=normalize(d);v.y*=flip;float y=max(v.y,0.);float az=atan(v.x,-v.z);
  vec3 c=mix(vec3(1.5,.42,.09),vec3(.62,.075,.028),smoothstep(0.,.13,y));c=mix(c,vec3(.12,.018,.026),smoothstep(.1,.3,y));c=mix(c,vec3(.012,.008,.014),smoothstep(.24,.62,y));
  float cl=fb(vec2(az*2.6+t*.006,y*17.));cl=smoothstep(.42,.72,cl)*smoothstep(0.,.06,y)*smoothstep(.5,.14,y);
  float r=length(vec2(az,(v.y-sunY)*1.02));float disc=smoothstep(sunR,sunR-.006,r);
  c+=vec3(1.6,.45,.1)*exp(-r*5.2)*.75+vec3(1.3,.5,.2)*exp(-max(r-sunR,0.)*22.)*.6;
  c=mix(c,vec3(4.6,2.1,.75)*(.72+.4*smoothstep(-sunR,sunR,v.y-sunY)),disc);
  c=mix(c,mix(vec3(.2,.025,.02),vec3(1.7,.5,.13),exp(-r*4.)),cl*.62);
  vec3 n=mix(tint*.42,tint*.07,smoothstep(0.,.16,y));n=mix(n,vec3(.004,.004,.007),smoothstep(.08,.45,y));n+=tint*.5*exp(-abs(v.y)*30.)*exp(-az*az*1.6);
  vec2 g=vec2(az*110.,v.y*110.);n+=step(.982,hs(floor(g)))*smoothstep(.13,.0,length(fract(g)-.5))*smoothstep(.06,.3,y)*(.4+.4*sin(t*1.4+hs(floor(g)+3.)*40.));
  c=mix(c,n,night);
  if(ecl>0.){vec2 p=vec2(az,v.y-sunY);float r2=length(p)+1e-5,o=max(r2-sunR,0.)/sunR;vec2 u=p/r2;
    float ry=.25+2.1*pow(fb(u*2.6+vec2(o*.5-t*.05,t*.03)),1.6);
    vec3 co=vec3(1.7,.34,.05)*exp(-o*4.4)*ry*1.75+vec3(.8,.09,.012)*exp(-o*1.3)*.2+vec3(6.,2.7,1.)*exp(-o*30.)*(.35+.9*ns(u*1.6+vec2(t*.05,4.)));
    vec2 md=normalize(vec2(1.,-.42));float lit=smoothstep(0.,.02,length(p-md*moon*sunR)/sunR-1.);
    vec2 fl=(p+md*sunR)/sunR;float fd=length(fl);co+=(vec3(3.2,1.2,.36)*exp(-fd*6.)+vec3(.9,.17,.025)*exp(-fd*1.7))*smoothstep(0.,.12,moon);
    c=mix(c+co,mix(mix(vec3(.005,.002,.003),vec3(2.4,.6,.1),open),vec3(6.5,3.6,1.7),lit*step(.0001,moon)),smoothstep(sunR,sunR-.003,r2));}
  float hill=.006+.034*pow(ns(vec2(az*3.1+4.,1.)),1.5)+.012*ns(vec2(az*14.,3.))*smoothstep(.12,.5,abs(az))+.05*exp(-pow((az+.62)*4.2,2.))+.035*exp(-pow((az-.78)*3.6,2.));hill*=smoothstep(.02,.3,abs(az))*.85+.15;
  c=mix(c,mix(vec3(.05,.01,.012),vec3(.004,.003,.005)+tint*.012,night),step(v.y,hill));
  gl_FragColor=vec4(c*dim,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` }));
dome.renderOrder = -2; S.add(dome);
const sea = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShaderMaterial({ uniforms: uni,
  vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader: `varying vec3 w;uniform float t,night,shade,dim;uniform vec3 tint;uniform vec2 res;uniform sampler2D refl;${NOISE}
  float ht(vec2 p){return ns(p*vec2(.55,1.5)+vec2(t*.22,t*.34))+.5*ns(p*vec2(1.5,3.7)-vec2(t*.3,t*.42))+.25*ns(p*vec2(4.,8.5)+vec2(-t*.6,t*.5));}
  void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;vec2 e=vec2(.03,0.);float h=ht(w.xz);vec2 n=vec2(ht(w.xz+e.xy)-h,ht(w.xz+e.yx)-h)/.03;n*=mix(.8,.34,night);
  float k=1./(1.+D*.09+D*D*.004);vec2 uv=gl_FragCoord.xy/res+vec2(n.x*.012,n.y*.03-abs(n.y)*.012)*k*2.1;vec3 r=vec3(0.);for(int i=-1;i<2;i++)r+=texture2D(refl,clamp(uv+vec2(0.,float(i)*.008*k),.002,.998)).rgb*.3333;
  float f=mix(.3,1.,pow(1.-clamp(V.y,0.,1.),3.5));vec3 c=mix(vec3(.02,.005,.004)*(1.-night)+tint*.006*night,r,f*mix(.92,.7,night));
  c+=r*r*.18*smoothstep(.35,.9,n.y);
  c*=mix(vec3(1.),vec3(.24,.062,.03),(1.-night)*shade*smoothstep(.5,res.x<res.y?.4:.24,gl_FragCoord.y/res.y));
  gl_FragColor=vec4(c*dim,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` }));
sea.rotation.x = -Math.PI / 2; S.add(sea);

/* the logo, cut into blocks along its own 30 degree slant. Every block is a real piece of the mark, so it always lands as the exact logo */
const world = new T.Group(); S.add(world);
const LS = 2.5, TOP = .589 * LS + .389 /* where the little crew stands */, U = { as: { value: 0 }, ex: { value: 0 }, ig: { value: -9 }, pt: { value: new T.Vector2(9, 9) }, heat: { value: .3 } };
const blockGeo = (() => {
  const src = logoShape.getPoints(7), K = .5095, cut = (P, f) => { const o = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], x = f(a), y = f(b); if (x >= 0) o.push(a); if (x >= 0 !== y >= 0) o.push(a.clone().lerp(b, x / (x - y))); }); return o; };
  const tidy = P => P.filter((a, i) => a.distanceTo(P[(i + 1) % P.length]) > .002), cols = [], stops = [-.96, -.63, -.283, .064, .412, .74]; /* the logo's gaps fall exactly on these lines */
  stops.slice(1).forEach((b, i) => { const a = stops[i], n = b - a > .25 ? 3 : 2; for (let k = 0; k < n; k++) cols.push([a + (b - a) * k / n, a + (b - a) * (k + 1) / n]); });
  const pos = [], nor = [], ac = [], ar = [], V7 = 8; let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (const [a, b] of cols) for (let r = 0; r < V7; r++) {
    const lo = -.6 + 1.2 * r / V7, hi = lo + 1.2 / V7;
    let P = cut(src, p => p.x - K * p.y - a); P = cut(P, p => b - p.x + K * p.y); P = cut(P, p => p.y - lo); P = cut(P, p => hi - p.y); P = tidy(P);
    if (P.length < 3 || Math.abs(T.ShapeUtils.area(P)) < .0012) continue;
    const g = new T.ExtrudeGeometry(new T.Shape(P), { depth: .17, bevelSize: .006, bevelOffset: -.0072, bevelThickness: .009, bevelSegments: 2, curveSegments: 1 }); g.translate(0, 0, -.085); g.computeBoundingBox();
    const c = g.boundingBox.getCenter(V(0, 0, 0)), R4 = [rnd(), rnd(), rnd(), Math.min(1, Math.max(0, (c.x + 1) / 2 * .72 + rnd() * .28))], n = g.attributes.position.count;
    pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); for (let i = 0; i < n; i++) { ac.push(c.x, c.y, c.z); ar.push(...R4); }
  }
  const g = new T.BufferGeometry(); [['position', pos, 3], ['normal', nor, 3], ['ac', ac, 3], ['ar', ar, 4]].forEach(([n, a, k]) => g.setAttribute(n, new T.BufferAttribute(new Float32Array(a), k))); return g;
})();
const copper = new T.MeshPhysicalMaterial({ color: '#ff8a4c', metalness: 1, roughness: .2, clearcoat: .7, clearcoatRoughness: .1, envMapIntensity: 1.35 });
copper.onBeforeCompile = s => {
  Object.assign(s.uniforms, U, { t: uni.t });
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
  attribute vec3 ac;attribute vec4 ar;uniform float t,as,ex;uniform vec2 pt;varying vec3 lp,ln;varying vec4 vr;varying float push;
  mat3 turn(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c);}`)
  .replace('#include <beginnormal_vertex>', `float k=clamp((as*1.5-ar.w)/.5,0.,1.),e=1.-pow(1.-k,4.);vec2 q=ac.xy-pt;push=exp(-dot(q,q)*13.)*(1.-ex);
  mat3 M=turn(normalize(ar.xyz-.5+vec3(.001,.2,0.)),(1.-e)*(2.2+ar.x*2.6)+ex*(ar.y+.3)*4.5);vec3 objectNormal=M*(turn(vec3(q.y,-q.x,0.)/(length(q)+.001),push*.32)*normal);ln=normal;lp=position;vr=ar;`)
  .replace('#include <begin_vertex>', `vec3 transformed=ac+M*(position-ac)*smoothstep(0.,.22,k);
  transformed+=(1.-e)*vec3((ar.x-.5)*1.5,(ar.y-.5)*1.7,1.1+ar.z*1.5);
  transformed.z+=push*.17+.012*sin(ac.x*5.+ac.y*4.+t*1.1)*e;
  transformed+=ex*vec3(normalize(ac.xy+vec2(.0001))*(.55+ar.x*.75),(ar.z-.35)*1.6);`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 lp,ln;varying vec4 vr;varying float push;uniform float t,ig,heat,ex;')
  .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  {vec3 a=lp*vec3(4.2,6.,5.)+vec3(t*.22,-t*.17,t*.1);normal=normalize(normal+vec3(sin(a.y+sin(a.x*1.3)*1.4)*.28+(vr.x-.5)*.09,cos(a.x+sin(a.y*1.2)*1.3)*.28+(vr.y-.5)*.09,0.));}`)
  .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  {float side=1.-smoothstep(.15,.75,abs(ln.z));float wave=exp(-pow((lp.x-.51*lp.y-ig)*5.5,2.));
  totalEmissiveRadiance+=vec3(2.6,.52,.06)*side*(heat+push*1.4+ex*.6)+vec3(3.4,1.15,.28)*wave*(.35+side);}`);
};
const big = new T.Group(), metal = new T.Mesh(blockGeo, copper); metal.frustumCulled = false; metal.scale.setScalar(LS); big.add(metal); world.add(big);
const tinyAt = [-.44, -.23, -.02, .19, .54, .88], tiny = tinyAt.map((x, i) => { const a = astronaut({ ...CREW[i], photo: '', lo: 1 }); a.g.scale.setScalar(.112); a.g.position.set(x * LS, TOP, 0); big.add(a.g); return a; });
const sparkGeo = new T.BufferGeometry(), SN = 260; sparkGeo.setAttribute('position', new T.BufferAttribute(new Float32Array(SN * 3).map((_, i) => i % 3 === 1 ? Math.random() * 6 : (Math.random() - .5) * 18), 3));
const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.25, '#ffffff88'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
const sparkMat = new T.PointsMaterial({ map: dot, color: '#ff9a4d', size: .055, transparent: true, depthWrite: false, blending: T.AdditiveBlending }), sparks = new T.Points(sparkGeo, sparkMat); sparks.frustumCulled = false; S.add(sparks);

/* project screens: glass slabs standing on the water */
const show = new T.Group(); world.add(show); const SW = 5.4, frame = new T.MeshPhysicalMaterial({ color: '#15100f', metalness: .9, roughness: .22, clearcoat: 1 });
const rounded = (w, h, r) => { const s = new T.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); const g = new T.ShapeGeometry(s, 10), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / w + .5, P.getY(i) / h + .5); return g; };
const slabs = WORKS.map(o => {
  const g = new T.Group(), h = SW * o.ratio, m = new T.MeshBasicMaterial({ color: '#000', map: dot, toneMapped: false }); add(g, slab(SW + .1, h + .1, .16, .16), frame);
  const f = new T.Mesh(rounded(SW, h, .12), m); f.position.z = .125; g.add(f);
  const halo = new T.Mesh(new T.PlaneGeometry(SW * 2.3, SW * 1.9), new T.MeshBasicMaterial({ map: dot, color: o.glow, transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending })); halo.position.z = -.6; halo.renderOrder = -1; g.add(halo);
  new T.TextureLoader().load(SHOTS[o.shot], x => { x.colorSpace = T.SRGBColorSpace; x.anisotropy = WR.capabilities.getMaxAnisotropy(); m.map = x; m.color.set('#fff'); m.needsUpdate = true; WR.initTexture(x); });
  g.userData = { h, glow: new T.Color(o.glow) }; show.add(g); return g;
});

const MW = window.MW, LY = 2.08, EY = 1.12, fine2 = matchMedia('(hover: hover)').matches;
const wtabs = [...document.querySelectorAll('#wtabs button')], warts = [...document.querySelectorAll('#wlist article')];
const goTo = (sec, st, f) => scrollTo({ top: scrollY + sec.getBoundingClientRect().top + (sec.offsetHeight - st.offsetHeight) * Math.min(.998, f), behavior: calm ? 'auto' : 'smooth' });
wtabs.forEach((b, i) => b.addEventListener('click', () => goTo(work, wstick, i / 4)));
let vw = 1, vh = 1, asp = 1, narrow = false, far = 12, d0 = 14, base = .035, hp = 0, wp = 0, wcur = -1;
hero.addEventListener('click', e => { if (!e.target.closest('a')) burst = uni.t.value; });
const size = () => {
  vw = wc.clientWidth; vh = wc.clientHeight; if (!vw || !vh) return; asp = vw / vh; narrow = asp < .9;
  WR.setPixelRatio(Math.min(devicePixelRatio, narrow ? 1.6 : 1.2) * q); WR.setSize(vw, vh, false); WR.getDrawingBufferSize(uni.res.value); mirror.setSize(Math.ceil(uni.res.value.x * .42), Math.ceil(uni.res.value.y * .42));
  eye.aspect = asp; { /* fit the logo and the crew between the header and the horizon at any window shape */
    const f = vh / (2 * Math.tan(16 * Math.PI / 180)), top = copy.offsetTop + copy.querySelector('h1').offsetTop, hz = Math.max(.36, Math.min(narrow ? .5 : .57, (top - 16) / vh)); /* the horizon stays above the headline */ base = (hz - .5) * .5735;
    far = Math.max(2.8 / (Math.tan(16 * Math.PI / 180) * asp), f * (LY + TOP + .59 - EY) / (hz * vh - 88)); d0 = f * 2 * LS / Math.min(vw * .62, 560, vh * .52) + .28; }
};
const prog = (sec, st) => part(-sec.getBoundingClientRect().top, 0, sec.offsetHeight - st.offsetHeight);
const paint = () => {
  eye.updateProjectionMatrix(); sea.visible = false; world.scale.y = -1; uni.flip.value = -1; WR.setRenderTarget(mirror); WR.render(S, eye);
  sea.visible = true; world.scale.y = 1; uni.flip.value = 1; WR.setRenderTarget(null); WR.render(S, eye);
};
const drift = t => { const P = sparkGeo.attributes.position; for (let i = 0; i < SN; i++) { let y = P.getY(i) + .004 + (i % 7) * .0012; if (y > 6) y = 0; P.setY(i, y); P.setX(i, P.getX(i) + Math.sin(t * .6 + i) * .0016); } P.needsUpdate = true; };
/* loading and landing are one shot: MW.n (0 to 100) builds the logo, MW.go is the moment the lights come on */
const aim = V(0, 0, 0), ray = V(0, 0, 0); let burst = -9;
const touch = on => { /* where the pointer meets the logo */
  eye.updateMatrixWorld(); ray.set(ptr.x, -ptr.y, .5).unproject(eye).sub(eye.position); const m = (big.position.z + .25 - eye.position.z) / ray.z, w = U.pt.value;
  if (fine2 && on) { w.x += ((eye.position.x + ray.x * m) / LS - w.x) * Math.min(1, follow * 1.2); w.y += ((eye.position.y + ray.y * m - big.position.y) / LS - w.y) * Math.min(1, follow * 1.2); }
  else w.set(on ? Math.sin(uni.t.value * .5) * 1.1 : 9, Math.sin(uni.t.value * .83) * .25);
};
const drawHero = (t, snap) => {
  const p = calm ? 0 : prog(hero, stick); hp += (p - hp) * (snap ? 1 : follow);
  const z = ease(part(hp, 0, .68)), out = part(hp, .42, .55), since = calm ? 99 : MW.go ? Math.max(0, (performance.now() - MW.go) / 1000) : 0;
  const I = ease(part(since, 0, 2.2)), lights = ease(part(since, .1, 1.5));
  copy.style.transform = `translate3d(0,${-ease(part(hp, .02, .26)) * 90}px,0)`; copy.style.opacity = 1 - part(hp, .06, .22); copy.style.visibility = hp > .23 ? 'hidden' : ''; cue.style.opacity = 1 - part(hp, 0, .06);
  inside.style.opacity = out; inside.style.visibility = out ? 'visible' : 'hidden'; words.forEach((w, i) => { const k = ease(part(hp, .54 + i * .06, .64 + i * .06)); w.style.opacity = .16 + .84 * k; w.style.transform = `translateY(${(1 - k) * 26}px)`; });
  if (out === 1) return;
  show.visible = false; big.visible = true; sparks.visible = lights > 0; sparkMat.opacity = lights;
  uni.t.value = t; uni.night.value = 1; uni.ecl.value = 1; uni.moon.value = 0; uni.dim.value = lights; uni.open.value = ease(part(z, .52, .97)); uni.tint.value.set('#ff4a0c').multiplyScalar(.42);
  uni.sunR.value = 2.3 / far * (.72 + .28 * lights) * (1 + z ** 5 * 9 + z * .35); uni.sunY.value = (LY + .18 - EY) / far * (1 - z);
  const jolt = Math.sin(Math.PI * part(t - burst, 0, 1.3)); U.as.value = calm ? 1 : MW.go ? 1 : part(MW.n, 36, 100); U.ex.value = part(z, .06, .85) + jolt * .3;
  U.heat.value = .3 - .2 * lights + .03 * Math.sin(t * 1.7); U.ig.value = since < 1.3 ? -1.5 + since * 2.4 : -1.5 + ((since - 1.3) % 8) * 1.1;
  big.position.set(0, LY + Math.sin(t * .7) * .06 * I, 0); big.rotation.set((Math.sin(t * .5) * .02 - ptr.y * .06) * I * (1 - z), (Math.sin(t * .35) * .13 + ptr.x * .2) * I * (1 - z), 0);
  tiny.forEach((a, i) => { const u = t + i * 1.7, k = part(since, 1.15 + i * .14, 2.05 + i * .14), x = tinyAt[i] * LS; a.g.visible = k > 0; idle(a, u, i); a.g.position.set(x * (1 + z * z * 3), TOP + (1 - k) ** 2 * 4 + Math.abs(Math.sin(k * 9.42)) * (1 - k) * .3 + z * z * 7 + jolt * .7, 0); a.g.rotation.set(z * 3, -big.rotation.y * .7 + Math.sin(u * .4) * .2 + (1 - k) * 5, z * (i - 2.5)); });
  drift(t);
  const d = far + (-1.4 - far) * z, px = ptr.x * .25 * (1 - z), hy = EY + (LY - EY) * ease(part(z, .1, .8));
  eye.clearViewOffset(); eye.position.set(px * I, LY + (hy - LY) * I, d0 + (d - d0) * I); aim.set(ptr.x * .1 * I, LY + (hy + (d + 60) * base * (1 - z) - LY) * I, -60); eye.lookAt(aim);
  touch(I > .9); paint();
};
/* footer: the logo stands in the sea, builds itself when you arrive, then the moon moves off the sun */
let fs = 0;
foot.addEventListener('click', e => { if (!e.target.closest('a')) burst = uni.t.value; });
const drawFoot = (t, top, dt) => {
  fs = Math.max(0, Math.min(5, fs + (top < vh * .5 ? dt : -dt * 1.6)));
  const built = part(fs, 0, 2.1), rise = ease(part(fs, 0, 2.6)), dawn = ease(part(fs, 1.9, 4.6)), jolt = Math.sin(Math.PI * part(t - burst, 0, 1.3)), Y = .72;
  const tan = Math.tan(16 * Math.PI / 180), f = vh / (2 * tan), shore = Math.max(vh * .36, vh - foot.offsetHeight + fcopy.offsetTop - 14); /* the waterline sits just above the words */
  const d = Math.max(2.8 / (tan * asp), f * (Y + TOP + .69) / (shore - 92)) * (1.14 - .14 * rise), hz = (shore - f * EY / d) / vh;
  show.visible = false; big.visible = sparks.visible = true; sparkMat.opacity = rise;
  uni.t.value = t; uni.night.value = 1; uni.ecl.value = 1; uni.open.value = 0; uni.dim.value = .45 + .55 * rise; uni.moon.value = dawn * .2; uni.tint.value.set('#ff4a0c').multiplyScalar(.42 + .3 * dawn);
  uni.sunR.value = 2.25 / d; uni.sunY.value = (1.75 - EY) / d;
  U.as.value = built; U.ex.value = jolt * .3; U.heat.value = .26 - .14 * dawn + .03 * Math.sin(t * 1.7); U.ig.value = fs < 2 ? -9 : -1.5 + ((fs < 5 ? fs - 2 : t % 8) % 8) * 1.1;
  big.position.set(0, Y - (1 - rise) * .7, 0); big.rotation.set(0, Math.sin(t * .35) * .1 + ptr.x * .16, 0);
  tiny.forEach((a, i) => { const u = t + i * 1.7, k = part(fs, 2 + i * .16, 2.9 + i * .16); a.g.visible = k > 0; idle(a, u, i); a.g.position.set(tinyAt[i] * LS, TOP + (1 - k) ** 2 * 4 + Math.abs(Math.sin(k * 9.42)) * (1 - k) * .3 + jolt * .7, 0); a.g.rotation.set(0, -big.rotation.y * .7 + Math.sin(u * .4) * .2 + (1 - k) * 5, 0); });
  drift(t); eye.clearViewOffset(); eye.position.set(ptr.x * .25, EY, d); aim.set(ptr.x * .1, EY + (d + 60) * (hz - .5) * .5735, -60); eye.lookAt(aim);
  touch(built === 1); paint();
};
const tintA = new T.Color();
const drawWork = (t, snap) => {
  const p = prog(work, wstick) * 4; wp += (p - wp) * (snap ? 1 : follow);
  const n = Math.min(3, Math.floor(wp)), f = n + ease(part(wp - n, .2, .8)), now = Math.round(f);
  warts.forEach((a, i) => a.classList.toggle('on', i === now && Math.abs(f - now) < .2));
  if (now !== wcur) { wcur = now; wtabs.forEach((b, i) => b.setAttribute('aria-pressed', i === now)); wstick.style.setProperty('--glow', WORKS[now].glow); }
  wtabs.forEach((b, i) => b.style.setProperty('--f', part(p, i - .5, i + .5)));
  uni.ecl.value = 0; uni.moon.value = 0; uni.dim.value = 1; show.visible = true; big.visible = false; sparks.visible = false; uni.t.value = t; uni.night.value = 1; uni.sunR.value = 0;
  uni.tint.value.copy(tintA.copy(slabs[n].userData.glow).lerp(slabs[n + 1].userData.glow, f - n));
  slabs.forEach((g, i) => { const d = i - f, a = Math.abs(d); g.visible = a < 1.9; g.position.set(d < 0 ? d * 13 : d * 7.4, g.userData.h / 2 + .32 + Math.sin(t * .8 + i) * .035, -a * 4.2); g.rotation.set(0, -.2 * (narrow ? .5 : 1) - d * .85 + ptr.x * .09 + Math.sin(t * .4 + i) * .025, d * .05); g.children[2].material.opacity = .42 * Math.max(0, 1 - a * .6); });
  const tan = Math.tan(16 * Math.PI / 180), dist = narrow ? (SW * .56) / (tan * asp) : Math.max(8.6, (SW * .5) / (tan * asp * .53)); eye.position.set(0, 1.55, dist); eye.lookAt(0, 1.5, 0);
  if (narrow) eye.setViewOffset(vw, vh, 0, Math.max(0, vh * .5 - 134 - vw * .31), vw, vh); else eye.setViewOffset(vw, vh, -vw * .195, vh * .0, vw, vh);
  paint();
};
let follow = 1, before = 0; /* how far to glide this frame, the same at any frame rate */
const drawWorld = (t, snap) => {
  const dt = Math.min(.05, t - before); follow = 1 - Math.exp(-Math.min(.5, t - before) * 7.5); before = t;
  const h = hero.getBoundingClientRect().bottom > 0, w = work.getBoundingClientRect(), ft = foot.getBoundingClientRect().top, fv = !calm && ft < innerHeight; if (!fv) fs = 0; wc.style.visibility = h || fv || w.bottom > 0 && w.top < innerHeight ? 'visible' : 'hidden';
  if (h) drawHero(t, snap); if (!calm && w.bottom > 0 && w.top < innerHeight * 1.05 && (!h || hp > .55)) drawWork(t, snap);
  if (fv) drawFoot(t, ft, dt);
};

/* ---------- crew: carousel and group photo share one renderer ---------- */
const rc = document.getElementById('ring3d'), run = document.getElementById('run'), rpin = document.getElementById('rpin'), C = setup(rc), R = 4.6;
Object.assign(C.s.children.find(l => l.castShadow).shadow.camera, { left: -7, right: 7, top: 5, bottom: -5, far: 26 });
const ccam = new T.PerspectiveCamera(26, 1, .1, 60), pcam = new T.PerspectiveCamera(24, 16 / 9, .1, 60);
pcam.position.set(0, .9, 17.8); pcam.lookAt(0, -.05, 0);
const people = CREW.map((c, i) => { const a = astronaut({ ...c, face: i }); C.s.add(a.g); return a; }), dust = new T.Group(); C.s.add(dust); const dustMove = debris(dust, 70, [17, 10, 12]);
const hoop = new T.Mesh(new T.TorusGeometry(R, .035, 12, 160), new T.MeshBasicMaterial({ color: '#fff' })); hoop.rotation.x = Math.PI / 2; hoop.position.y = -2.98; C.s.add(hoop);
const bigs = [...document.querySelectorAll('#bigs b')], whos = [...document.querySelectorAll('#who article')], tabs = [...document.querySelectorAll('#tabs button')];
const bgs = CREW.map(c => new T.Color(c.bg)), mix = new T.Color();
tabs.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: scrollY + run.getBoundingClientRect().top + (run.offsetHeight - rpin.offsetHeight) * Math.min(.998, i / (CREW.length - 1)), behavior: calm ? 'auto' : 'smooth' })));
const pc = document.getElementById('group3d'), px = pc.getContext('2d');
[rc, pc].forEach(c => io.observe(c));

/* each member's own scene: a stage, their podium, and their things floating round them */
const stageG = new T.Group(); C.s.add(stageG); const floorM = mat('#141018', .32, .2, { envMapIntensity: .5 }), floor = add(stageG, new T.CylinderGeometry(R + 2.6, R + 2.9, .3, 90), floorM, 0, -3.3, 0); floor.castShadow = false;
const pods = CREW.map(c => { const g = new T.Group(); add(g, new T.CylinderGeometry(1.45, 1.6, .26, 60), mat('#241c2a', .3, .3)); add(g, new T.TorusGeometry(1.5, .045, 10, 80), new T.MeshBasicMaterial({ color: c.trim || c.ring || '#ff5a1f' }), 0, .13, 0).rotation.x = Math.PI / 2; stageG.add(g); return g; });
const waves = [0, 1, 2].map(() => { const m = new T.Mesh(new T.RingGeometry(.97, 1, 90), new T.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; stageG.add(m); return m; });
const beige = mat('#ffd9b8', .5), brown = mat('#6b3517', .45), yellow = mat('#ffb534', .4), teal = mat('#37c2b0', .4);
const glyph = (s, bg, fg) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 128, 128); x.fillStyle = fg; x.font = `750 ${s.length > 2 ? 52 : 68}px Archivo, Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 64, 68); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return new T.MeshBasicMaterial({ map: t }); };
const feathers = new T.CylinderGeometry(.34, .13, .5, 16, 1, true), things = [
  i => { const g = new T.Group(), k = [['</>', '#17121c', '#ff9a5a'], ['{ }', '#ff4a10', '#fff'], [';', '#fff', '#17121c'], ['#', '#17121c', '#fff'], ['=>', '#fff', '#ff4a10'], ['if', '#ff4a10', '#fff']][i % 6]; add(g, slab(.62, .62, .26, .12), [dark, orange, white][['#17121c', '#ff4a10', '#fff'].indexOf(k[1])]); add(g, new T.PlaneGeometry(.46, .46), glyph(...k), 0, 0, .175).castShadow = false; return g; },
  i => { const g = new T.Group(), m = [orange, white, beige][i % 3], d = i % 3 ? orange : white; add(g, slab(.9, .56, .14, .22), m); const t = add(g, new T.ConeGeometry(.13, .3, 4), m, -.24, -.36, 0); t.rotation.z = Math.PI + .4; for (const x of [-.22, 0, .22]) add(g, ball, d, x, 0, .11, .065); return g; },
  i => { const g = new T.Group(); add(g, new T.CylinderGeometry(.03, .03, 1.3, 10), white); add(g, slab(.62, .4, .03, .04), [orange, dark, yellow][i % 3], .33, .42, 0); logo(g, i % 3 === 1 ? orange : white, .33, .42, .03, .2); return g; },
  i => { const g = new T.Group(), m = mat('#ffffff', .6); m.side = T.DoubleSide; add(g, feathers, m, 0, .3, 0); add(g, new T.TorusGeometry(.2, .025, 8, 24), orange, 0, .22, 0).rotation.x = Math.PI / 2; add(g, ball, i % 2 ? orange : white, 0, -.02, 0, .16, .15, .16); return g; },
  i => { const g = new T.Group(); if (i % 3 === 2) { add(g, slab(.3, .3, .3, .05), white); return g; } add(g, ball, brown, 0, 0, 0, .24, .33, .16); add(g, new T.TorusGeometry(.3, .018, 6, 24, 2.4), dark, .06, -.27, .13).rotation.z = 1.1; return g; },
  i => { const g = new T.Group(); if (i % 2) { add(g, new T.OctahedronGeometry(.24), yellow, 0, 0, 0, .7, 1.3, .7); return g; } add(g, ball, [orange, teal, beige][i / 2 % 3], 0, 0, 0, .32); add(g, new T.TorusGeometry(.5, .035, 8, 40), white).rotation.x = 1.25; return g; },
];
const auras = things.map((f, k) => { const g = new T.Group(); g.userData.d = Array.from({ length: 13 }, (_, i) => { const o = f(i), a = i / 13 * 6.283 + (i % 2) * .3, r = 2.3 + (i * 7 % 5) * .42; g.add(o); return { o, x: Math.cos(a) * r * 1.25, y: Math.sin(a) * r * .86 - .1, z: -1.4 + (i * 5 % 7) * .34, s: .75 + (i * 3 % 4) * .2, p: i * 1.9 }; }); g.position.z = R; stageG.add(g); return g; });
const setStage = (t, f) => { pods.forEach((g, i) => { const q = (i - f) * 6.2832 / CREW.length; g.position.set(Math.sin(q) * R, -3.08, Math.cos(q) * R); }); floorM.color.copy(mix).multiplyScalar(.22);
  waves.forEach((m, i) => { const k = (t * .28 + i / 3) % 1; m.position.set(0, -3.13, R); m.scale.setScalar(1.6 + k * 4.2); m.material.opacity = (1 - k) * .55; });
  auras.forEach((g, k) => { const w = Math.max(0, 1 - Math.abs(k - f) * 2.2); g.visible = w > .01; if (g.visible) { const e = 1 - (1 - w) ** 3; g.userData.d.forEach(({ o, x, y, z, s, p }) => { const far = 1 + (1 - e) * 1.6; o.position.set(x * far + Math.sin(t * .5 + p) * .16, y * far + Math.sin(t * .8 + p) * .22, z); o.rotation.set(Math.sin(t * .6 + p) * .4, Math.sin(t * .5 + p) * .7, Math.sin(t * .4 + p) * .5); o.scale.setScalar(s * e); }); } }); };
const only = (who, extra) => { people.forEach(a => { a.g.visible = who; a.g.scale.setScalar(extra === 'ring' ? a.g.scale.x : 1); }); hoop.visible = dust.visible = stageG.visible = extra === 'ring'; };
const solo = i => { only(true); people.forEach((a, k) => { a.g.visible = k === i; }); };
/* one member up close, for the profile and the questions */
const mc = document.getElementById('me3d'), ac3 = document.getElementById('ask3d'), mx = mc.getContext('2d'), ax = ac3.getContext('2d'), scam = new T.PerspectiveCamera(26, 1, .1, 60); io.observe(ac3);
const fitTo = c => { const d = Math.min(devicePixelRatio, 1.5) * q, k = Math.min(d, W / (c.clientWidth || 1), HH / (c.clientHeight || 1)), w = Math.round(c.clientWidth * k), h = Math.round(c.clientHeight * k); if (w && h && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; } scam.aspect = (w || 1) / (h || 1); scam.updateProjectionMatrix(); };
let spin = 0, spinV = 0, came = 0, side = 1, hop = -9, grab = null, asked = -9;
addEventListener('mate', e => { came = performance.now() / 1000; side = e.detail; spin = 0; spinV = 0; if (calm) setTimeout(() => drawMe(came + 9), 60); });
const kits = [
  g => { add(g, slab(1.15, .8, .1, .16), orange, 0, .1, 0).rotation.z = .2; add(g, ball, dark, -.44, .08, .07, .08); add(g, new T.PlaneGeometry(.56, .56), glyph('₱', '#ff4a10', '#fff'), .12, .13, .1).rotation.z = .2; for (let i = 0; i < 4; i++) add(g, new T.CylinderGeometry(.34, .34, .1, 40), i % 2 ? white : yellow, .05 + (i % 2) * .05, -.95 + i * .13, .1); },
  g => { const k = new T.Group(); add(k, new T.TorusGeometry(.4, .13, 18, 48), orange, 0, .62, 0); add(k, new T.CylinderGeometry(.1, .1, 1.35, 20), orange, 0, -.4, 0); add(k, slab(.34, .16, .16, .04), orange, .22, -.92, 0); add(k, slab(.26, .16, .16, .04), orange, .18, -.62, 0); logo(k, white, 0, .62, 0, .34); k.rotation.z = -.35; g.add(k); },
  g => { add(g, ball, teal, 0, 0, 0, .72); for (const [x, y, z, a, b] of [[.3, .3, .52, .3, .2], [-.36, .1, .56, .24, .3], [.1, -.4, .55, .28, .14], [-.1, .6, .3, .2, .12], [-.55, -.2, -.38, .3, .2], [.5, .1, -.45, .3, .3]]) { const m = add(g, ball, white, x, y, z, a, b, .1); m.lookAt(g.localToWorld(V(x * 3, y * 3, z * 3))); } add(g, new T.TorusGeometry(1, .035, 10, 80), dark).rotation.set(1.25, .25, 0); const p = add(g, new T.ConeGeometry(.13, .4, 20), orange, .42, .72, .42); p.rotation.z = Math.PI - .3; add(g, ball, orange, .5, .98, .45, .19); },
  g => { const o = new T.Shape(); o.moveTo(0, 1); o.quadraticCurveTo(.5, .72, .85, .7); o.quadraticCurveTo(.95, -.5, 0, -1.05); o.quadraticCurveTo(-.95, -.5, -.85, .7); o.quadraticCurveTo(-.5, .72, 0, 1); const e = new T.ExtrudeGeometry(o, { depth: .16, bevelSize: .06, bevelThickness: .06, bevelSegments: 5, curveSegments: 20 }); e.translate(0, 0, -.08); add(g, e, white, 0, 0, 0, .86); add(g, e, orange, 0, 0, .07, .7); logo(g, white, 0, .04, .2, .5); },
].map(f => { const g = new T.Group(); f(g); g.visible = false; C.s.add(g); return g; }); let kit = 0;
addEventListener('asked', e => { asked = performance.now() / 1000; kit = e.detail || 0; if (calm) drawAsk(1); });
mc.addEventListener('pointerdown', e => { grab = [e.clientX, 0]; mc.setPointerCapture(e.pointerId); });
mc.addEventListener('pointermove', e => { if (!grab) return; const d = e.clientX - grab[0]; grab[0] = e.clientX; grab[1] += Math.abs(d); spinV = d * .012; spin += spinV; });
mc.addEventListener('pointerup', () => { if (grab && grab[1] < 6) hop = performance.now() / 1000; grab = null; });
const drawMe = t => {
  if (!W || window.MATE < 0 || !window.SUIT) return; fitTo(mc); const i = window.MATE, a = people[i], k = calm ? 1 : part(t - came, .15, 1), e = 1 - (1 - k) ** 3, j = part(t - hop, 0, .8); solo(i); hoop.visible = dust.visible = true; hoop.scale.setScalar(.42); hoop.material.color.set('#fff'); dust.position.z = -2; dustMove(t);
  if (!grab) { spin += spinV; spinV *= .95; spin *= Math.abs(spinV) < .004 ? .97 : 1; }
  a.g.position.set((1 - e) * side * 7, Math.sin(t * 1.1) * .06 + Math.sin(j * Math.PI) * 1.1, 0); a.g.rotation.set(0, spin + (1 - e) * side * 7 + Math.sin(t * .5) * .16 + j * 6.283, 0); idle(a, t, i);
  const dist = 3.5 / Math.tan(13 * Math.PI / 180) / Math.min(1, scam.aspect * 1.25); scam.position.set(0, .7, dist); scam.lookAt(0, -.25, 0); copyTo(mc, mx, scam); hoop.scale.setScalar(1);
};
const drawAsk = t => { if (!W) return; fitTo(ac3); const a = people[4], since = calm ? 9 : t - asked, j = part(since, 0, .7), k = kits[kit], e = part(since, .55, 1.25), pop = e >= 1 ? 1 : 1 + 2.7 * (e - 1) ** 3 + 1.7 * (e - 1) ** 2, wide = scam.aspect > 1; solo(4); a.g.position.set(wide ? .75 : .5, Math.sin(t * 1.2) * .05 + Math.sin(j * Math.PI) * .55, 0); a.g.rotation.set(0, -.12 + ptr.x * .25, Math.sin(j * 9) * .08 * (1 - j)); idle(a, t, 4); a.h.rotation.y -= .3 * pop; a.h.rotation.z += .1 * Math.sin(t * .6); a.arms[0].rotation.z = -.95 * pop; k.visible = pop > .001; k.scale.setScalar(Math.max(.001, pop * (wide ? 1.05 : .78))); k.position.set(wide ? -1.95 : -1.35, .95 + Math.sin(t * 1.6) * .1 + (1 - Math.min(1, pop)) * -1.2, .9); k.rotation.set(Math.sin(t * .9) * .12, Math.sin(t * .8) * .5 + (1 - e) * 7, Math.sin(t * .7) * .06);
  const dist = 2.85 / Math.tan(13 * Math.PI / 180) / Math.min(1, scam.aspect * 1.1); scam.position.set(0, .5, dist); scam.lookAt(0, -.24, 0); copyTo(ac3, ax, scam); k.visible = false; a.arms[0].rotation.z = 0; };
/* helmets for the team poster, plus the members who keep theirs on until their portraits arrive */
const fcs = [...document.querySelectorAll('.five3d')], lids = [...document.querySelectorAll('.helm')]; fcs.forEach(c => io.observe(c));
const drawLids = () => { if (!W) return; lids.forEach((c, i) => { const a = people[i], was = a.g.children.map(m => m.visible); solo(i); a.h.userData.shut?.(true); a.g.position.set(0, 0, 0); a.g.rotation.set(0, 0, 0); a.h.rotation.set(0, 0, 0); a.g.children.forEach(m => { m.visible = m === a.h; }); fitTo(c); scam.position.set(0, 1.45, 1.5 / Math.tan(13 * Math.PI / 180) + .5); scam.lookAt(0, 1.33, 0); copyTo(c, c.getContext('2d'), scam); a.h.userData.shut?.(false); a.g.children.forEach((m, k) => { m.visible = was[k]; }); }); };
const drawFive = (t, fc) => { if (!W) return; if (!fc) return fcs.forEach(c => drawFive(t, c)); fitTo(fc); const i = +fc.dataset.i, a = people[i]; solo(i); a.g.position.set(0, Math.sin(t * 1.1 + i) * .03, 0); a.g.rotation.set(0, -.16, 0); idle(a, t + i, i); scam.position.set(0, .7, 2 / Math.tan(13 * Math.PI / 180)); scam.lookAt(0, .38, 0); copyTo(fc, fc.getContext('2d'), scam); };
/* which astronaut is under the pointer */
const tag = document.getElementById('tag'), spot = V(0, 0, 0);
const hitMate = (x, y) => { const r = rc.getBoundingClientRect(); return people.map((a, i) => { const f = (dx, dy) => { spot.copy(a.g.position).add(V(dx, dy, 0)).project(ccam); return [(spot.x + 1) / 2 * r.width + r.x, (1 - spot.y) / 2 * r.height + r.y]; }, [l, b] = f(-1.05, -2.8), [R2, tp] = f(1.05, 2.3); return x > l && x < R2 && y > tp && y < b ? [a.g.position.z, i] : null; }).filter(Boolean).sort((a, b) => b[0] - a[0])[0]?.[1] ?? -1; };
let over = -1;
rpin.addEventListener('pointermove', e => { over = e.pointerType === 'mouse' && !e.target.closest('button') ? hitMate(e.clientX, e.clientY) : -1; rpin.style.cursor = over < 0 ? '' : 'pointer'; tag.classList.toggle('on', over >= 0); if (over >= 0) { const r = rpin.getBoundingClientRect(); tag.textContent = CREW[over].big + ', open profile'; tag.style.translate = `${Math.min(e.clientX - r.x + 20, r.width - 260)}px ${e.clientY - r.y + 18}px`; } }, { passive: true });
rpin.addEventListener('pointerleave', () => { over = -1; tag.classList.remove('on'); });
rpin.addEventListener('click', e => { if (e.target.closest('button')) return; const i = hitMate(e.clientX, e.clientY); if (i >= 0) window.openMate(i, e.clientX, e.clientY); });
let W = 0, HH = 0;
const sizeRing = () => {
  const d = Math.min(devicePixelRatio, 1.25) * q; W = Math.round(rc.clientWidth * d); HH = Math.round(rc.clientHeight * d); if (!W) return;
  C.r.setPixelRatio(1); C.r.setSize(W, HH, false); ccam.aspect = W / HH; const need = Math.max(7.7, 4.3 / ccam.aspect), dist = need / (2 * Math.tan(13 * Math.PI / 180));
  if (ccam.aspect > 1.1) ccam.setViewOffset(W, HH, -.13 * W, 0, W, HH); else ccam.clearViewOffset();
  ccam.position.set(0, 1.5, R + dist); ccam.lookAt(0, ccam.aspect < .8 ? -1 : -.3, R); ccam.updateProjectionMatrix();
  for (const [c, r] of [[pc, 9 / 16]]) { const w = Math.min(Math.round(c.clientWidth * d), W, Math.floor(HH / r)); c.width = w; c.height = Math.round(w * r); }
};
const copyTo = (c, x, cam) => { const w = c.width, h = c.height; C.r.setScissorTest(true); C.r.setViewport(0, 0, w, h); C.r.setScissor(0, 0, w, h); C.r.render(C.s, cam); x.clearRect(0, 0, w, h); x.drawImage(rc, 0, HH - h, w, h, 0, 0, w, h); C.r.setScissorTest(false); };
let jump = 0;
const drawPhoto = t => { jump *= .955; only(true); people.forEach((a, i) => { const u = t + i * 1.7; a.g.position.set((i - 2.5) * 2.01, Math.abs(Math.sin(u * 1.4)) * .05 + Math.abs(Math.sin(jump * 5 + i)) * jump * .9, i % 2 ? -.8 : .2); a.g.rotation.set(0, (2.5 - i) * .09, 0); idle(a, u, i); }); copyTo(pc, px, pcam); };
/* ---------- tricks: a body move in 3D plus an effect on the glass ---------- */
const fxc = document.getElementById('fx'), X = fxc.getContext('2d'), TRICK = 2.6, logoP = new Path2D(document.getElementById('mwpath').getAttribute('d')); let act = null;
const racket = new T.Group(); { const k = new T.Group(); add(k, new T.CylinderGeometry(.05, .06, .62, 12), dark, 0, .3, 0); add(k, new T.CylinderGeometry(.028, .028, .8, 10), white, 0, .95, 0); add(k, new T.TorusGeometry(.46, .045, 10, 40), orange, 0, 1.9, 0, 1, 1.24, 1); for (let i = -3; i < 4; i++) { const r = Math.sqrt(1 - (i / 4) ** 2) * .92; add(k, new T.BoxGeometry(.012, r * 1.22, .012), white, i * .115, 1.9, 0); add(k, new T.BoxGeometry(r, .012, .012), white, 0, 1.9 + i * .143, 0); } const [e, w] = FRONT(1), d = w.clone().sub(e).normalize(); k.position.copy(w).addScaledVector(d, .1); k.quaternion.setFromUnitVectors(V(0, 1, 0), d); racket.add(k); }
const at = (a, x, y, z) => { a.g.updateMatrixWorld(true); const v = a.g.localToWorld(V(x, y, z)).project(ccam); return [(v.x + 1) / 2 * rc.clientWidth, (1 - v.y) / 2 * rc.clientHeight]; };
const BANG = [['Shipped!', .3], ['High five!', .58], ['Go team!', .3], ['Smash!', .47], ['Oops!', .34], ['Liftoff!', .14]];
const lines = (k, w, h, i) => { const at0 = BANG[i][1], v = part(k, at0 - .1, at0) * (1 - part(k, at0 + .1, at0 + .34)); if (!v) return; const cx = w * (w > h * 1.1 ? .63 : .5), cy = h * .46, L = Math.hypot(w, h); X.save(); X.translate(cx, cy); X.globalAlpha = v * .85; for (let j = 0; j < 70; j++) { const a = j / 70 * 6.283 + Math.random() * .05, r = L * (.3 + Math.random() * .16), q = .004 + Math.random() * .014; X.fillStyle = j % 6 ? '#fff' : '#ffb27a'; X.beginPath(); X.moveTo(Math.cos(a) * r, Math.sin(a) * r); X.lineTo(Math.cos(a - q) * L, Math.sin(a - q) * L); X.lineTo(Math.cos(a + q) * L, Math.sin(a + q) * L); X.fill(); } X.restore(); };
const shout = (k, w, h, i) => { const [txt, t0] = BANG[i], j = part(k, t0, t0 + .09), f = 1 - part(k, .84, .95); if (!j || !f) return; const wide = w > h * 1.1, s = 2.2 - 1.2 * (1 - (1 - j) ** 3) + Math.sin(j * 3.14) * .1, z = Math.min(wide ? w * .105 : w * .17, 170); X.save(); X.globalAlpha = f * Math.min(1, j * 2); X.translate(wide ? w * .3 : w * .5, h * (wide ? .36 : .2)); X.rotate(-.08); X.transform(1, 0, -.28, 1, 0, 0); X.scale(s, s); X.font = `800 ${z}px Archivo, Arial`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.fillStyle = '#0b0a0a'; X.strokeStyle = '#0b0a0a'; X.lineWidth = z * .26; X.strokeText(txt, z * .05, z * .07); X.strokeStyle = '#fff'; X.lineWidth = z * .11; X.strokeText(txt, 0, 0); const g = X.createLinearGradient(0, -z / 2, 0, z / 2); g.addColorStop(0, '#ffb534'); g.addColorStop(1, '#ff4a10'); X.fillStyle = g; X.fillText(txt, 0, 0); X.restore(); };
/* k runs 0 to 1 over the trick. Everything set here is put back after the frame is drawn. */
const move = (a, i, k) => {
  const up = j => Math.sin(part(k, ...j) * Math.PI), [l, r] = a.arms, crouch = up([0, .16]) * .22;
  if (i === 0) { a.g.rotation.y += ease(part(k, .08, .62)) * 12.566; a.g.position.y += up([.08, .62]) * .8 - crouch; a.g.position.z -= up([.08, .62]) * 4; }
  if (i === 1) { const f = ease(part(k, .1, .5)); a.g.rotation.x -= f * 6.2832; a.g.position.y += up([.08, .5]) * 1.5 - crouch; a.g.position.z -= up([.08, .5]) * 6; const s = up([.48, .72]); a.g.position.z += s * 1.5; r.rotation.x = -s * 1.1; r.rotation.z = 0; }
  if (i === 2) { const s = Math.sin(part(k, .05, .9) * 12.566) * up([.05, .9]); r.rotation.z = s * .55; a.prop.rotation.z += s * .75; a.prop.position.x += -s * .3; a.g.position.y += Math.abs(s) * .35; a.g.rotation.z -= s * .1; }
  if (i === 3) { a.prop.visible = false; const back = ease(part(k, .04, .3)), hit = ease(part(k, .36, .45)), rest = ease(part(k, .72, .95)); r.rotation.x = -(2.7 * back - 1.7 * hit) * (1 - rest); r.rotation.z = -.35 * back * (1 - rest); l.rotation.x = -1.5 * back * (1 - hit); a.g.rotation.y += (.55 * back - .85 * hit) * (1 - rest); a.g.rotation.x += (.28 * hit - .16 * back) * (1 - rest); a.g.position.y += up([.12, .62]) * 1.1 - crouch; a.g.position.z -= up([.06, .7]) * 7; r.add(racket); }
  if (i === 4) { const s = ease(part(k, .1, .3)) - ease(part(k, .36, .6)); a.prop.rotation.x += s * 1.5; a.prop.position.z += s * .4; r.rotation.x = -s * .5; a.g.rotation.x += s * .22; a.g.position.y += up([.2, .5]) * .3; }
  if (i === 5) { a.prop.visible = k < .12 || k > .93; a.g.position.y += up([.04, .3]) * .35; const look = part(k, .1, .9) * 6.2832; a.h.rotation.y = Math.sin(look) * .7 * up([.08, .93]); a.h.rotation.x = -Math.cos(look) * .3 * up([.08, .93]); r.rotation.x = -.6 * up([.06, .3]); }
};
const feather = (x, y, s, a) => { X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.fillStyle = '#fff'; X.strokeStyle = '#b9a69c'; X.lineWidth = 1.2; for (let i = -3; i < 4; i++) { X.save(); X.rotate(i * .13); X.beginPath(); X.moveTo(-2, -8); X.quadraticCurveTo(-9, -38, 0, -50); X.quadraticCurveTo(9, -38, 2, -8); X.fill(); X.stroke(); X.restore(); } X.fillStyle = '#ff5a1f'; X.fillRect(-10, -12, 20, 5); X.fillStyle = '#fff'; X.beginPath(); X.arc(0, -4, 10, 0, 7); X.fill(); X.stroke(); X.restore(); };
const FX = [
  (k, w, h, d, a) => { d.o ??= at(a, 0, -.6, 1.3); d.p ??= Array.from({ length: 54 }, (_, i) => ({ a: Math.random() * 6.283, v: .25 + Math.random() * .9, s: ['</>', '{ }', ';', '=>', '( )', '#', '&&', 'if', '++', '[ ]'][i % 10], d: .1 + Math.random() * .42, r: Math.random() - .5, c: ['#fff', '#ffd0a8', '#ff5a1f', '#0b0a0a'][i % 4] })); X.textAlign = X.textBaseline = 'center'; X.textBaseline = 'middle';
    for (const p of d.p) { const j = part(k, p.d, p.d + .45); if (!j || j === 1) continue; const e = j * j * .6 + j * .4, R = e * p.v * Math.max(w, h) * .8; X.save(); X.globalAlpha = Math.min(1, j * 8, (1 - j) * 3); X.translate(d.o[0] + Math.cos(p.a) * R, d.o[1] + Math.sin(p.a) * R * .8); X.rotate(p.r * j * 2); const z = 14 + e * 92 * p.v; X.font = `750 ${z}px Archivo, Arial`; const tw = X.measureText(p.s).width + z * .8, dk = p.c === '#0b0a0a'; X.fillStyle = '#0006'; X.beginPath(); X.roundRect(-tw / 2 + z * .1, -z * .72 + z * .16, tw, z * 1.44, z * .34); X.fill(); X.fillStyle = dk ? '#fff' : p.c === '#ff5a1f' ? '#ff5a1f' : '#17121c'; X.beginPath(); X.roundRect(-tw / 2, -z * .72, tw, z * 1.44, z * .34); X.fill(); X.fillStyle = dk ? '#0b0a0a' : p.c === '#ff5a1f' ? '#fff' : p.c; X.fillText(p.s, 0, z * .04); X.restore(); } },
  (k, w, h) => { const j = part(k, .57, .62), f = 1 - part(k, .78, 1); if (!j) return; const s = Math.min(w, h) / 330 * (1.7 - .7 * j); X.save(); X.globalAlpha = f * j; X.translate(w * (w > h * 1.1 ? .66 : .5), h * .46 + (1 - f) * 50); X.rotate(.12); X.scale(s, s); X.lineCap = 'round'; const FG = [[-31, 0, -46, -66], [-10, -10, -16, -98], [14, -10, 16, -96], [34, 4, 46, -70], [38, 48, 80, 14]], hand = (col, g) => { X.fillStyle = X.strokeStyle = col; X.beginPath(); X.ellipse(0, 34, 44 + g, 50 + g, 0, 0, 7); X.fill(); X.lineWidth = 25 + g * 2; for (const [x, y, x2, y2] of FG) { X.beginPath(); X.moveTo(x, y); X.lineTo(x2, y2); X.stroke(); } }; X.save(); X.translate(9, 12); hand('#0005', 4); X.restore(); hand('#f6f1ee', 6); X.fillStyle = '#ff5a1f'; X.beginPath(); X.roundRect(-46, 78, 92, 26, 10); X.fill(); X.fillStyle = '#f6f1ee'; X.beginPath(); X.roundRect(-40, 104, 80, 60, 12); X.fill(); hand('#3d3540', 0); X.strokeStyle = '#6a5d70'; X.lineWidth = 15; for (const [x, y, x2, y2] of FG) { X.beginPath(); X.moveTo(x + (x2 - x) * .72, y + (y2 - y) * .72); X.lineTo(x2, y2); X.stroke(); } X.fillStyle = '#6a5d70'; X.beginPath(); X.ellipse(0, 36, 32, 34, 0, 0, 7); X.fill(); X.fillStyle = '#ff7a3d'; X.translate(0, 38); X.scale(.05, .05); X.translate(-512, -676); X.fill(logoP); X.restore();
    const r = part(k, .57, .74); if (r < 1) { X.save(); X.globalAlpha = 1 - r; X.strokeStyle = '#fff'; X.lineWidth = 7 * (1 - r); X.translate(w * (w > h * 1.1 ? .66 : .5), h * .46); for (let i = 0; i < 18; i++) { X.rotate(6.283 / 18); X.beginPath(); X.moveTo(0, -h * (.3 + r * .2)); X.lineTo(0, -h * (.34 + r * .36)); X.stroke(); } X.restore(); } },
  (k, w, h, d) => { const j = part(k, .14, .88); if (!j || j === 1) return; const L = Math.max(w * 1.15, h * 1.3), x = w + 60 - ease(j) * (w + L + 120), H = h * 1.12, wave = u => Math.sin(u * 9 - k * 26) * h * .035 * (.3 + u); X.save(); X.beginPath(); X.moveTo(x, -h * .06 + wave(0)); for (let u = 0; u <= 1.001; u += .04) X.lineTo(x + u * L, -h * .06 + wave(u)); for (let u = 1; u >= -.001; u -= .04) X.lineTo(x + u * L + Math.sin(u * 3) * 12, -h * .06 + H + wave(u)); X.closePath(); const g = X.createLinearGradient(x, 0, x + L, 0); for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, (Math.cos(i / 10 * 9 - k * 26) > 0) ? '#ff6a2c' : '#e24309'); X.fillStyle = g; X.fill(); X.clip(); X.translate(x + L * .5, h * .5 + wave(.5)); const s = Math.min(h * .62, w * .7) / 700; X.rotate(Math.cos(4.5 - k * 26) * .05); X.scale(s, s); X.translate(-512, -676); X.fillStyle = '#0b0a0a'; X.fill(logoP); X.restore(); },
  (k, w, h, d, a) => { const hx = w * (w > h * 1.1 ? .5 : .42), hy = h * .4, S = Math.min(w, h) / 520;
    if (k < .4) { const j = part(k, .08, .4), o = at(a, .3, 3, 1.3); feather(o[0] + (1 - j) * w * .2, o[1] * j * j - 60 * (1 - j), .55 * S + .2, 3.1 + (1 - j)); d.o = o; }
    else if (k < .47) { const j = part(k, .4, .47); for (let i = 0; i < 6; i++) { const m = Math.max(0, j - i * .07); X.globalAlpha = 1 - i * .17; feather(d.o[0] + (hx - d.o[0]) * m, d.o[1] + (hy - d.o[1]) * m, S * (.6 + m * m * 5), 3.6 + m * 2); } X.globalAlpha = 1; }
    else { const f = 1 - part(k, .61, .74), z = part(k, .47, .5); d.r ??= Array.from({ length: 15 }, (_, i) => { const an = i / 15 * 6.283 + (Math.random() - .5) * .3, len = .35 + Math.random() * .75; return Array.from({ length: 6 }, (_, j) => { const R = (j + (j ? Math.random() * .5 : 0)) / 5 * len, q = an + (Math.random() - .5) * .28; return [Math.cos(q) * R, Math.sin(q) * R]; }); }); const R = Math.max(w, h) * .55 * z; X.save(); X.globalAlpha = f; X.translate(hx, hy); X.lineJoin = 'round'; for (const [c, o, lw] of [['#0b0a0a99', 2.5, 4], ['#fff', 0, 2]]) { X.strokeStyle = c; for (const p of d.r) { X.lineWidth = lw; X.beginPath(); p.forEach(([x, y], j) => X[j ? 'lineTo' : 'moveTo'](x * R + o, y * R + o)); X.stroke(); } X.lineWidth = lw * .7; for (const j of [1, 2, 3]) { X.beginPath(); d.r.forEach((p, i) => X[i ? 'lineTo' : 'moveTo'](p[j][0] * R + o, p[j][1] * R + o)); X.closePath(); X.stroke(); } } X.fillStyle = '#ffffff30'; X.beginPath(); d.r.forEach((p, i) => X[i ? 'lineTo' : 'moveTo'](p[1][0] * R, p[1][1] * R)); X.fill(); X.restore(); if (k > .6) { const u = (k - .6) * TRICK, R0 = Math.max(w, h) * .55; d.r.forEach((p, i) => { const n = d.r[(i + 1) % d.r.length]; for (const j of [0, 1, 2]) { const v = u - j * .1 - (i % 4) * .05; if (v < 0) continue; const P = [p[j], n[j], n[j + 1], p[j + 1]].map(([x, y]) => [x * R0, y * R0]), mx = (P[0][0] + P[2][0]) / 2, my = (P[0][1] + P[2][1]) / 2; X.save(); X.translate(hx + mx * (1 + v * .5), hy + my + 1500 * v * v); X.rotate(v * (i % 2 ? 2.4 : -2)); X.scale(1, Math.cos(v * 5)); X.beginPath(); P.forEach(([x, y], q) => X[q ? 'lineTo' : 'moveTo']((x - mx) * .94, (y - my) * .94)); X.closePath(); X.fillStyle = j % 2 ? '#ffffff4d' : '#ffe0cc66'; X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 1.6; X.stroke(); X.restore(); } }); }
      const j = part(k, .66, .95); X.globalAlpha = 1; feather(hx + Math.sin(j * 9) * 14, hy + j * j * h * 1.1, S * 3.2, 5.6 + j * 2); } },
  (k, w, h, d, a) => { d.o ??= at(a, 1, .5, 1.3); d.p ??= Array.from({ length: 46 }, () => ({ x: Math.random() * w, y: Math.random() * h * .72, r: (8 + Math.random() ** 3 * 74) * Math.min(1, w / 900 + .3), d: .24 + Math.random() * .16, v: .2 + Math.random() * .8 })); const f = 1 - part(k, .8, 1); X.save();
    for (const p of d.p) { const j = part(k, p.d, p.d + .12); if (!j) continue; if (j < 1) { X.fillStyle = '#6a3414'; X.beginPath(); X.arc(d.o[0] + (p.x - d.o[0]) * j, d.o[1] + (p.y - d.o[1]) * j - Math.sin(j * 3.14) * 90, 4 + p.r * j * .6, 0, 7); X.fill(); continue; } const run2 = part(k, p.d + .12, 1) * p.v * p.r * 6; X.globalAlpha = f; { const g = X.createRadialGradient(p.x - p.r * .3, p.y - p.r * .35, p.r * .1, p.x, p.y, p.r * 1.1); g.addColorStop(0, '#a8602c'); g.addColorStop(.45, '#6b3415'); g.addColorStop(1, '#3a1808'); X.fillStyle = g; } for (let i = 0; i < 4; i++) { X.beginPath(); X.arc(p.x + Math.cos(p.x + i * 1.7) * p.r * (1.1 + i * .16), p.y + Math.sin(p.x + i * 1.7) * p.r * (1.1 + i * .16), p.r * (.14 - i * .025), 0, 7); X.fill(); } X.beginPath(); for (let i = 0; i <= 48; i++) { const q = i / 48 * 6.283, R = p.r * (.8 + .09 * Math.sin(q * 3 + p.x) + .06 * Math.sin(q * 7 + p.y)); X[i ? 'lineTo' : 'moveTo'](p.x + Math.cos(q) * R, p.y + Math.sin(q) * R); } X.fill(); X.beginPath(); X.moveTo(p.x - p.r * .3, p.y); X.lineTo(p.x - p.r * .13, p.y + run2); X.arc(p.x, p.y + run2, p.r * .17, 3.14, 0, true); X.lineTo(p.x + p.r * .3, p.y); X.fill(); X.fillStyle = '#ffd9b050'; X.beginPath(); X.ellipse(p.x - p.r * .35, p.y - p.r * .4, p.r * .26, p.r * .13, -.6, 0, 7); X.fill(); } X.restore(); },
  (k, w, h, d, a) => { const j = part(k, .12, .93); if (!j || j === 1) return; d.o ??= at(a, 1.05, .7, 1); const e = ease(j), P = u => { const an = -1.571 + u * 12.566, R = Math.sin(u * Math.PI); return [d.o[0] + (w * .5 - d.o[0]) * R + Math.cos(an) * w * .43 * R, d.o[1] + (h * .46 - d.o[1]) * R + Math.sin(an) * h * .34 * R]; }, [x, y] = P(e), [x2, y2] = P(Math.min(1, e + .004)), s = Math.min(w, h) / 900 * (.45 + 1.1 * Math.sin(j * 3.14)); 
    for (let n = 44; n > 0; n--) { const pk = part(k - n * .006, .12, .93), l = 1 - n / 45, [px, py] = P(ease(pk)), ps = Math.min(w, h) / 900 * (.45 + 1.1 * Math.sin(pk * 3.14)); if (pk) { window.softPuff?.(X, l > .8 ? '#ffa04a' : '#ffe9dc', px, py, ps * (46 + (1 - l) * 120), l * .55); } } X.globalAlpha = 1; window.drawRocket?.(X, x, y, s, Math.atan2(y2 - y, x2 - x) + 1.571, 1, '#ff5a1f'); },
];
const perform = i => { if (act || calm) return; const d = Math.min(devicePixelRatio, 1.5); fxc.width = rc.clientWidth * d; fxc.height = rc.clientHeight * d; X.setTransform(d, 0, 0, d, 0, 0); act = { i, t: performance.now(), d: {} }; };
document.getElementById('who').addEventListener('click', e => { const b = e.target.closest('[data-trick]'); if (b) perform(+b.dataset.trick); });
let cur = -1;
const drawRing = t => {
  const p = part(-run.getBoundingClientRect().top, 0, run.offsetHeight - rpin.offsetHeight) * (CREW.length - 1), n = Math.min(CREW.length - 2, Math.floor(p)), f = n + ease(part(p - n, .24, .76)), now = Math.round(f);
  mix.copy(bgs[n]).lerp(bgs[n + 1], f - n); rpin.style.setProperty('--c', '#' + mix.getHexString());
  bigs.forEach((b, i) => { b.style.transform = `translate3d(${(i - f) * 112}vw,0,0)`; b.style.visibility = Math.abs(i - f) < 1 ? '' : 'hidden'; });
  if (now !== cur) { cur = now; rpin.style.color = CREW[now].fg; whos.forEach((w, i) => w.classList.toggle('on', i === now)); tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === now)); hoop.material.color.set(CREW[now].fg); }
  tabs.forEach((b, i) => b.style.setProperty('--f', part(p, i - .5, i + .5)));
  only(true, 'ring'); dust.position.z = R - 3; dustMove(t); setStage(t, f);
  people.forEach((a, i) => { const q = (i - f) * 6.2832 / CREW.length, u = t + i * 1.7, front = Math.max(0, Math.cos(q)); a.g.position.set(Math.sin(q) * R, Math.sin(u * 1.1) * .1 + (1 - front) * .35, Math.cos(q) * R); a.g.rotation.set(0, q + Math.sin(u * .6) * .12 + ptr.x * .22 * front - .08, Math.sin(u * .5) * .04); const g = i === over ? 1.06 : 1; a.g.scale.setScalar(a.g.scale.x + (g - a.g.scale.x) * .18); idle(a, u, i); });
  let k = act ? (performance.now() - act.t) / 1000 / TRICK : 0; if (act && (k >= 1 || now !== act.i)) { act = null; X.clearRect(0, 0, fxc.width, fxc.height); rc.style.transform = ''; }
  const a = act && people[act.i], keep = a && [...a.arms, a.prop].filter(Boolean).map(o => [o, o.position.clone(), o.rotation.clone()]); if (a) move(a, act.i, k); { const z = a ? 1 + .13 * Math.sin(part(k, 0, .9) * Math.PI) : 1; if (Math.abs(ccam.zoom - z) > .0005) { ccam.zoom = z; ccam.updateProjectionMatrix(); } }
  C.r.setViewport(0, 0, W, HH); C.r.render(C.s, ccam);
  if (a) { X.clearRect(0, 0, fxc.width, fxc.height); lines(k, rc.clientWidth, rc.clientHeight, act.i); FX[act.i](k, rc.clientWidth, rc.clientHeight, act.d, a); shout(k, rc.clientWidth, rc.clientHeight, act.i); const hit = { 1: .58, 3: .47 }[act.i], z = hit && k > hit ? Math.max(0, 1 - (k - hit) * 9) * 15 : 0; rc.style.transform = z ? `translate(${(Math.random() - .5) * z}px,${(Math.random() - .5) * z}px)` : ''; keep.forEach(([o, p, r]) => { o.position.copy(p); o.rotation.copy(r); }); if (a.prop) a.prop.visible = true; racket.removeFromParent(); }
};
const fig = pc.parentNode; let shots = 0;
document.getElementById('snap').addEventListener('click', () => { jump = 1.2; fig.classList.remove('go'); void fig.offsetWidth; fig.classList.add('go'); setTimeout(() => fig.classList.remove('go'), 1400); document.getElementById('shot').textContent = ['Nobody blinked. We checked.', 'One more, somebody moved.', 'That one goes on the fridge.', 'Best team photo in Maasin.'][shots++ % 4]; if (calm) still(); setTimeout(() => { const w = document.createElement('canvas'); w.width = 320; w.height = 180; w.getContext('2d').drawImage(pc, 0, 0, 320, 180); const box = document.getElementById('prints'); if (box.children.length > 3) box.firstChild.remove(); w.style.setProperty('--r', (Math.random() * 16 - 8).toFixed(1) + 'deg'); box.append(w); }, 260); });

const still = () => { size(); drawWorld(performance.now() / 1000, true); sizeRing(); if (!W) return; drawLids(); drawFive(1); drawPhoto(1); if (calm) drawAsk(1); drawRing(1); };
show.visible = big.visible = true; WR.compile(S, eye); still(); /* everything is prepared while the loader is up */ MW.built = true; document.fonts?.ready.then(size);
let wait; const again = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(still, 80); }); again.observe(wc); again.observe(rc);
if (calm) { addEventListener('scroll', () => near.has(rc) && drawRing(1), { passive: true }); CREW.some(c => c.photo) && setTimeout(still, 1500); }
else { let prev = 0, slow = 0; const playing = document.getElementById('play'), loop = ms => { requestAnimationFrame(loop); const t = ms / 1000, gap = ms - prev; prev = ms; if (gap < 250) { slow = Math.max(0, slow + (gap > 23 ? 1 : -1)); if (slow > 45 && q > .55) { q *= .8; slow = 0; still(); } } if (window.MATE >= 0 && !playing.open) return window.SUIT && drawMe(t); if (playing.open || window.RIDE) return; drawWorld(t); if (near.has(ac3)) drawAsk(t); if (fcs.some(c => near.has(c))) drawFive(t); if (near.has(pc)) drawPhoto(t); if (near.has(rc)) drawRing(t); }; requestAnimationFrame(loop); }
} catch (e) { console.warn('3D unavailable, showing the flat logo instead', e); document.documentElement.classList.add('no3d'); if (window.MW) window.MW.built = true; }
