/* 3D astronauts, modelled in code from simple shapes. Needs three.js (global THREE). */
try {
const T = THREE, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = (x, y, z) => new T.Vector3(x, y, z);

/* the MW monogram as an extruded solid, read from the page's own logo path */
const logoShape = (() => {
  const tk = document.getElementById('mwpath').getAttribute('d').match(/[a-z]|-?\d*\.?\d+/gi);
  const s = new T.Shape(), X = v => (v - 512) / 474, Y = v => -(v - 561) / 474;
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
const logoGeo = new T.ExtrudeGeometry(logoShape, { depth: .12, bevelSize: .012, bevelThickness: .015, bevelSegments: 2, curveSegments: 5 });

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
  flag(g) { const k = new T.Group(); add(k, new T.CylinderGeometry(.035, .035, 3.4, 16), white, 0, .55); const f = add(k, slab(1.02, .62, .02, .05), dark, -.56, 1.92); logo(f, orange, 0, 0, .03, .36); k.position.set(1.22, .3, .62); g.add(k); return k; },
};

const DOWN = s => [V(s * .3, -.6, .06), V(s * .28, -1.12, .32)], FRONT = s => [V(s * .3, -.66, .32), V(-s * .24, -.62, 1.02)];
const UP = s => [V(s * .5, -.12, .1), V(s * .5, .66, .34)], HOLD = s => [V(s * .36, -.52, .3), V(s * .26, -.3, .82)];
const POSES = { laptop: [FRONT, FRONT], controller: [FRONT, FRONT], wave: [DOWN, UP], flag: [DOWN, HOLD], mug: [DOWN, HOLD] };

const fine = ball, coarse = new T.SphereGeometry(1, 20, 14);
function astronaut({ trim = '#ff5a1f', pose = 'wave', photo = '', lo = 0 }) {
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
  add(h, ball, shell, 0, 0, 0, 1, .95, .96);
  add(h, ball, tr, 0, -.03, .3, .85, .7, .75);
  const vg = ball.clone(), P = vg.attributes.position, U = vg.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) * .5 + .5, P.getY(i) * .5 + .5);
  const glass = mat('#6a5650', .06, 1, { clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.7 });
  add(h, vg, glass, 0, -.03, .38, .77, .62, .74).castShadow = false;
  if (photo) new T.TextureLoader().load(photo, t => { t.colorSpace = T.SRGBColorSpace; glass.map = t; glass.color.set('#fff'); glass.metalness = 0; glass.roughness = .5; glass.envMapIntensity = .5; glass.needsUpdate = true; });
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

const idle = (a, u, k) => { a.h.rotation.set(Math.sin(u * .8) * .05, Math.sin(u * .5) * .14 + ptr.x * .2, Math.sin(u * .7) * .05); if (a.pose === 'wave') a.arms[1].rotation.z = Math.sin(u * 4) * .15 - .03; if (a.prop) a.prop.rotation.y = Math.sin(u) * .07; };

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
const LS = 3, U = { as: { value: 0 }, ex: { value: 0 }, ig: { value: -9 }, pt: { value: new T.Vector2(9, 9) }, heat: { value: .3 } };
const blockGeo = (() => {
  const src = logoShape.getPoints(7), K = .58, cut = (P, f) => { const o = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], x = f(a), y = f(b); if (x >= 0) o.push(a); if (x >= 0 !== y >= 0) o.push(a.clone().lerp(b, x / (x - y))); }); return o; };
  const tidy = P => P.filter((a, i) => a.distanceTo(P[(i + 1) % P.length]) > .002), cols = [], stops = [-.98, -.67, -.33, -.025, .17, .51, .83]; /* the logo's gaps fall exactly on these lines */
  stops.slice(1).forEach((b, i) => { const a = stops[i], n = b - a > .25 ? 3 : 2; for (let k = 0; k < n; k++) cols.push([a + (b - a) * k / n, a + (b - a) * (k + 1) / n]); });
  const pos = [], nor = [], ac = [], ar = [], V7 = 5; let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (const [a, b] of cols) for (let r = 0; r < V7; r++) {
    const lo = -.347 + .694 * r / V7, hi = lo + .694 / V7;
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
  {float side=1.-smoothstep(.15,.75,abs(ln.z));float wave=exp(-pow((lp.x-.58*lp.y-ig)*5.5,2.));
  totalEmissiveRadiance+=vec3(2.6,.52,.06)*side*(heat+push*1.4+ex*.6)+vec3(3.4,1.15,.28)*wave*(.35+side);}`);
};
const big = new T.Group(), metal = new T.Mesh(blockGeo, copper); metal.frustumCulled = false; metal.scale.setScalar(LS); big.add(metal); world.add(big);
const tinyAt = [-.66, -.4, -.1, .5, .86], tiny = tinyAt.map((x, i) => { const a = astronaut({ ...CREW[i], photo: '', lo: 1 }); a.g.scale.setScalar(.112); a.g.position.set(x * LS, .368 * LS + .325, 0); big.add(a.g); return a; });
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
    far = Math.max(3.3 / (Math.tan(16 * Math.PI / 180) * asp), f * (LY + 2.02 - EY) / (hz * vh - 88)); d0 = f * 6 / Math.min(vw * .66, 640, vh * 1.1) + .28; }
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
  tiny.forEach((a, i) => { const u = t + i * 1.7, k = part(since, 1.15 + i * .14, 2.05 + i * .14), x = tinyAt[i] * LS; a.g.visible = k > 0; idle(a, u, i); a.g.position.set(x * (1 + z * z * 3), 1.429 + (1 - k) ** 2 * 4 + Math.abs(Math.sin(k * 9.42)) * (1 - k) * .3 + z * z * 7 + jolt * .7, 0); a.g.rotation.set(z * 3, -big.rotation.y * .7 + Math.sin(u * .4) * .2 + (1 - k) * 5, z * (i - 2)); });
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
  const d = Math.max(3.3 / (tan * asp), f * (Y + 2.12) / (shore - 92)) * (1.14 - .14 * rise), hz = (shore - f * EY / d) / vh;
  show.visible = false; big.visible = sparks.visible = true; sparkMat.opacity = rise;
  uni.t.value = t; uni.night.value = 1; uni.ecl.value = 1; uni.open.value = 0; uni.dim.value = .45 + .55 * rise; uni.moon.value = dawn * .2; uni.tint.value.set('#ff4a0c').multiplyScalar(.42 + .3 * dawn);
  uni.sunR.value = 2.25 / d; uni.sunY.value = (1.75 - EY) / d;
  U.as.value = built; U.ex.value = jolt * .3; U.heat.value = .26 - .14 * dawn + .03 * Math.sin(t * 1.7); U.ig.value = fs < 2 ? -9 : -1.5 + ((fs < 5 ? fs - 2 : t % 8) % 8) * 1.1;
  big.position.set(0, Y - (1 - rise) * .7, 0); big.rotation.set(0, Math.sin(t * .35) * .1 + ptr.x * .16, 0);
  tiny.forEach((a, i) => { const u = t + i * 1.7, k = part(fs, 2 + i * .16, 2.9 + i * .16); a.g.visible = k > 0; idle(a, u, i); a.g.position.set(tinyAt[i] * LS, 1.429 + (1 - k) ** 2 * 4 + Math.abs(Math.sin(k * 9.42)) * (1 - k) * .3 + jolt * .7, 0); a.g.rotation.set(0, -big.rotation.y * .7 + Math.sin(u * .4) * .2 + (1 - k) * 5, 0); });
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

/* pieces reused by the service icons */
const sats = [
  g => { add(g, slab(1.3, .9, .08, .09), white); add(g, slab(1.28, .16, .04, .06), dark, 0, .38, .07); [-.52, -.4, -.28].forEach(x => add(g, ball, orange, x, .38, .13, .035)); add(g, slab(.5, .42, .03, .04), orange, -.3, -.08, .08); add(g, slab(.46, .06, .02, .02), dark, .32, .06, .08); add(g, slab(.46, .06, .02, .02), dark, .32, -.08, .08); add(g, slab(.3, .08, .02, .02), orange, .24, -.24, .08); },
  g => { for (let i = 0; i < 3; i++) { add(g, new T.CylinderGeometry(.42, .42, .24, 48), dark, 0, i * .31 - .31); add(g, new T.CylinderGeometry(.425, .425, .04, 48), white, 0, i * .31 - .24); add(g, ball, orange, .2, i * .31 - .35, .37, .04); } },
  g => { add(g, slab(1.15, .85, .06, .09), dark); [.2, .34, .28, .54].forEach((h, i) => add(g, slab(.14, h, .1, .03), i === 3 ? orange : white, -.36 + i * .24, -.3 + h / 2, .1)); },
].map(f => { const g = new T.Group(); f(g); return { g }; });

/* ---------- crew: carousel, group photo and service icons share one renderer ---------- */
const rc = document.getElementById('ring3d'), run = document.getElementById('run'), rpin = document.getElementById('rpin'), C = setup(rc), R = 4.6;
Object.assign(C.s.children.find(l => l.castShadow).shadow.camera, { left: -7, right: 7, top: 5, bottom: -5, far: 26 });
const ccam = new T.PerspectiveCamera(26, 1, .1, 60), pcam = new T.PerspectiveCamera(24, 16 / 9, .1, 60), icam = new T.PerspectiveCamera(26, 1, .1, 20);
pcam.position.set(0, .9, 17.8); pcam.lookAt(0, -.05, 0); icam.position.set(0, .3, 6.4); icam.lookAt(0, 0, 0);
const people = CREW.map(c => { const a = astronaut(c); C.s.add(a.g); return a; }), dust = new T.Group(); C.s.add(dust); const dustMove = debris(dust, 70, [17, 10, 12]);
const hoop = new T.Mesh(new T.TorusGeometry(R, .035, 12, 160), new T.MeshBasicMaterial({ color: '#fff' })); hoop.rotation.x = Math.PI / 2; hoop.position.y = -2.98; C.s.add(hoop);
const icons = [
  g => { sats[0].g.children.forEach(m => g.add(m.clone())); g.scale.setScalar(1.45); },
  g => { add(g, slab(1.35, 1.35, .55, .16), orange, 0, -.2); const h = add(g, new T.TorusGeometry(.36, .06, 14, 40, Math.PI), white, 0, .5); h.scale.y = 1.25; logo(g, white, 0, -.2, .31, .5); },
  g => { sats[2].g.children.forEach(m => g.add(m.clone())); const d = new T.Group(); sats[1].g.children.forEach(m => d.add(m.clone())); d.position.set(.62, -.5, .5); d.scale.setScalar(.72); g.add(d); g.scale.setScalar(1.25); },
  g => { const k = props.controller(g); k.position.set(0, 0, 0); k.rotation.x = .1; g.scale.setScalar(1.55); },
  g => { const s = new T.Shape(); s.moveTo(0, 1); s.quadraticCurveTo(.5, .72, .85, .7); s.quadraticCurveTo(.95, -.5, 0, -1.05); s.quadraticCurveTo(-.95, -.5, -.85, .7); s.quadraticCurveTo(-.5, .72, 0, 1); const e = new T.ExtrudeGeometry(s, { depth: .22, bevelSize: .06, bevelThickness: .07, bevelSegments: 5, curveSegments: 20 }); e.translate(0, 0, -.11); add(g, e, orange); logo(g, white, 0, .05, .17, .58); },
].map(f => { const g = new T.Group(); f(g); g.visible = false; C.s.add(g); return g; });

const bigs = [...document.querySelectorAll('#bigs b')], whos = [...document.querySelectorAll('#who article')], tabs = [...document.querySelectorAll('#tabs button')];
const bgs = CREW.map(c => new T.Color(c.bg)), mix = new T.Color();
tabs.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: scrollY + run.getBoundingClientRect().top + (run.offsetHeight - rpin.offsetHeight) * Math.min(.998, i / 4), behavior: calm ? 'auto' : 'smooth' })));
const pc = document.getElementById('group3d'), ic = document.getElementById('icon3d'), px = pc.getContext('2d'), ix = ic.getContext('2d');
[rc, pc, ic].forEach(c => io.observe(c));

const only = (who, extra) => { people.forEach(a => { a.g.visible = who; a.g.scale.setScalar(extra === 'ring' ? a.g.scale.x : 1); }); hoop.visible = dust.visible = extra === 'ring'; icons.forEach((g, i) => { g.visible = extra === i; }); };
const solo = i => { only(true); people.forEach((a, k) => { a.g.visible = k === i; }); };
/* one member up close, for the profile and the questions */
const mc = document.getElementById('me3d'), ac3 = document.getElementById('ask3d'), mx = mc.getContext('2d'), ax = ac3.getContext('2d'), scam = new T.PerspectiveCamera(26, 1, .1, 60); io.observe(ac3);
const fitTo = c => { const d = Math.min(devicePixelRatio, 1.5) * q, k = Math.min(d, W / (c.clientWidth || 1), HH / (c.clientHeight || 1)), w = Math.round(c.clientWidth * k), h = Math.round(c.clientHeight * k); if (w && h && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; } scam.aspect = (w || 1) / (h || 1); scam.updateProjectionMatrix(); };
let spin = 0, spinV = 0, came = 0, side = 1, hop = -9, grab = null, asked = -9;
addEventListener('mate', e => { came = performance.now() / 1000; side = e.detail; spin = 0; spinV = 0; if (calm) setTimeout(() => drawMe(came + 9), 60); });
addEventListener('asked', () => { asked = performance.now() / 1000; });
mc.addEventListener('pointerdown', e => { grab = [e.clientX, 0]; mc.setPointerCapture(e.pointerId); });
mc.addEventListener('pointermove', e => { if (!grab) return; const d = e.clientX - grab[0]; grab[0] = e.clientX; grab[1] += Math.abs(d); spinV = d * .012; spin += spinV; });
mc.addEventListener('pointerup', () => { if (grab && grab[1] < 6) hop = performance.now() / 1000; grab = null; });
const drawMe = t => {
  if (!W || window.MATE < 0 || !window.SUIT) return; fitTo(mc); const i = window.MATE, a = people[i], k = calm ? 1 : part(t - came, .15, 1), e = 1 - (1 - k) ** 3, j = part(t - hop, 0, .8); solo(i); hoop.visible = dust.visible = true; hoop.scale.setScalar(.42); hoop.material.color.set('#fff'); dust.position.z = -2; dustMove(t);
  if (!grab) { spin += spinV; spinV *= .95; spin *= Math.abs(spinV) < .004 ? .97 : 1; }
  a.g.position.set((1 - e) * side * 7, Math.sin(t * 1.1) * .06 + Math.sin(j * Math.PI) * 1.1, 0); a.g.rotation.set(0, spin + (1 - e) * side * 7 + Math.sin(t * .5) * .16 + j * 6.283, 0); idle(a, t, i);
  const dist = 3.5 / Math.tan(13 * Math.PI / 180) / Math.min(1, scam.aspect * 1.25); scam.position.set(0, .7, dist); scam.lookAt(0, -.25, 0); copyTo(mc, mx, scam); hoop.scale.setScalar(1);
};
const drawAsk = t => { if (!W) return; fitTo(ac3); const a = people[4], j = part(t - asked, 0, .7); solo(4); a.g.position.set(0, Math.sin(t * 1.2) * .05 + Math.sin(j * Math.PI) * .7, 0); a.g.rotation.set(0, .3 + ptr.x * .25, Math.sin(j * 9) * .08 * (1 - j)); idle(a, t, 4); a.h.rotation.z += .16 * Math.sin(t * .6); const dist = 3.3 / Math.tan(13 * Math.PI / 180) / Math.min(1, scam.aspect * 1.25); scam.position.set(0, .5, dist); scam.lookAt(0, -.2, 0); copyTo(ac3, ax, scam); };
/* helmets for the team poster, plus the fifth member who keeps theirs on */
const fc = document.getElementById('five3d'), fx = fc.getContext('2d'), lids = [...document.querySelectorAll('.helm')]; io.observe(fc);
const drawLids = () => { if (!W) return; lids.forEach((c, i) => { const a = people[i], was = a.g.children.map(m => m.visible); solo(i); a.g.position.set(0, 0, 0); a.g.rotation.set(0, 0, 0); a.h.rotation.set(0, 0, 0); a.g.children.forEach(m => { m.visible = m === a.h; }); fitTo(c); scam.position.set(0, 1.45, 1.5 / Math.tan(13 * Math.PI / 180) + .5); scam.lookAt(0, 1.33, 0); copyTo(c, c.getContext('2d'), scam); a.g.children.forEach((m, k) => { m.visible = was[k]; }); }); };
const drawFive = t => { if (!W) return; fitTo(fc); const a = people[4]; solo(4); a.g.position.set(0, Math.sin(t * 1.1) * .03, 0); a.g.rotation.set(0, -.16, 0); idle(a, t, 4); scam.position.set(0, .7, 2 / Math.tan(13 * Math.PI / 180)); scam.lookAt(0, .38, 0); copyTo(fc, fx, scam); };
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
  for (const [c, r] of [[pc, 9 / 16], [ic, 1]]) { const w = Math.min(Math.round(c.clientWidth * d), W, Math.floor(HH / r)); c.width = w; c.height = Math.round(w * r); }
};
const copyTo = (c, x, cam) => { const w = c.width, h = c.height; C.r.setScissorTest(true); C.r.setViewport(0, 0, w, h); C.r.setScissor(0, 0, w, h); C.r.render(C.s, cam); x.clearRect(0, 0, w, h); x.drawImage(rc, 0, HH - h, w, h, 0, 0, w, h); C.r.setScissorTest(false); };
let turn = 0; addEventListener('kind', () => { turn = 6.28; if (calm) still(); });
const drawIcon = t => { turn *= .93; const g = icons[window.KIND || 0]; only(false, window.KIND || 0); g.rotation.set(.12 + Math.sin(t * .9) * .1, Math.sin(t * .7) * .5 - .3 + turn, Math.sin(t * .6) * .06); g.position.y = Math.sin(t * 1.2) * .06; copyTo(ic, ix, icam); };
let jump = 0;
const drawPhoto = t => { jump *= .955; only(true); people.forEach((a, i) => { const u = t + i * 1.7; a.g.position.set((i - 2) * 2.42, Math.abs(Math.sin(u * 1.4)) * .05 + Math.abs(Math.sin(jump * 5 + i)) * jump * .9, i % 2 ? -.8 : .2); a.g.rotation.set(0, (2 - i) * .1, 0); idle(a, u, i); }); copyTo(pc, px, pcam); };
let cur = -1;
const drawRing = t => {
  const p = part(-run.getBoundingClientRect().top, 0, run.offsetHeight - rpin.offsetHeight) * 4, n = Math.min(3, Math.floor(p)), f = n + ease(part(p - n, .24, .76)), now = Math.round(f);
  mix.copy(bgs[n]).lerp(bgs[n + 1], f - n); rpin.style.setProperty('--c', '#' + mix.getHexString());
  bigs.forEach((b, i) => { b.style.transform = `translate3d(${(i - f) * 112}vw,0,0)`; b.style.visibility = Math.abs(i - f) < 1 ? '' : 'hidden'; });
  if (now !== cur) { cur = now; rpin.style.color = CREW[now].fg; whos.forEach((w, i) => w.classList.toggle('on', i === now)); tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === now)); hoop.material.color.set(CREW[now].fg); }
  tabs.forEach((b, i) => b.style.setProperty('--f', part(p, i - .5, i + .5)));
  only(true, 'ring'); dust.position.z = R - 3; dustMove(t);
  people.forEach((a, i) => { const q = (i - f) * 1.2566, u = t + i * 1.7, front = Math.max(0, Math.cos(q)); a.g.position.set(Math.sin(q) * R, Math.sin(u * 1.1) * .1 + (1 - front) * .35, Math.cos(q) * R); a.g.rotation.set(0, q + Math.sin(u * .6) * .12 + ptr.x * .22 * front - .08, Math.sin(u * .5) * .04); const g = i === over ? 1.06 : 1; a.g.scale.setScalar(a.g.scale.x + (g - a.g.scale.x) * .18); idle(a, u, i); });
  C.r.setViewport(0, 0, W, HH); C.r.render(C.s, ccam);
};
const fig = pc.parentNode; let shots = 0;
document.getElementById('snap').addEventListener('click', () => { jump = 1.2; fig.classList.remove('go'); void fig.offsetWidth; fig.classList.add('go'); setTimeout(() => fig.classList.remove('go'), 1400); document.getElementById('shot').textContent = ['Nobody blinked. We checked.', 'One more, somebody moved.', 'That one goes on the fridge.', 'Best team photo in Maasin.'][shots++ % 4]; if (calm) still(); setTimeout(() => { const w = document.createElement('canvas'); w.width = 320; w.height = 180; w.getContext('2d').drawImage(pc, 0, 0, 320, 180); const box = document.getElementById('prints'); if (box.children.length > 3) box.firstChild.remove(); w.style.setProperty('--r', (Math.random() * 16 - 8).toFixed(1) + 'deg'); box.append(w); }, 260); });

const still = () => { size(); drawWorld(performance.now() / 1000, true); sizeRing(); if (!W) return; drawLids(); drawFive(1); drawIcon(1); drawPhoto(1); if (calm) drawAsk(1); drawRing(1); };
show.visible = big.visible = true; WR.compile(S, eye); still(); /* everything is prepared while the loader is up */ MW.built = true; document.fonts?.ready.then(size);
let wait; const again = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(still, 80); }); again.observe(wc); again.observe(rc);
if (calm) { addEventListener('scroll', () => near.has(rc) && drawRing(1), { passive: true }); CREW.some(c => c.photo) && setTimeout(still, 1500); }
else { let prev = 0, slow = 0; const loop = ms => { requestAnimationFrame(loop); const t = ms / 1000, gap = ms - prev; prev = ms; if (gap < 250) { slow = Math.max(0, slow + (gap > 23 ? 1 : -1)); if (slow > 45 && q > .55) { q *= .8; slow = 0; still(); } } if (window.MATE >= 0) return window.SUIT && drawMe(t); drawWorld(t); if (near.has(ac3)) drawAsk(t); if (near.has(fc)) drawFive(t); if (near.has(ic)) drawIcon(t); if (near.has(pc)) drawPhoto(t); if (near.has(rc)) drawRing(t); }; requestAnimationFrame(loop); }
} catch (e) { console.warn('3D unavailable, showing the flat logo instead', e); document.documentElement.classList.add('no3d'); if (window.MW) window.MW.built = true; }
