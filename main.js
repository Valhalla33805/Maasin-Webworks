/* ------------------------------------------------------------------
   THE CREW. Edit names and roles here.
   The portraits live in faces.js, in the same order as this list.

   PERSONAL PROJECTS show when someone clicks the member. Add as many as
   you like to projects: [...], each one written like this:
   { t: 'Project name', k: 'What it is', p: 'One or two sentences.',
     img: 'images/project.jpg', url: 'https://...', link: 'Visit the site' }
   (img, url and link are optional. A plain 'Thronefall' reuses THE WORK below.)
------------------------------------------------------------------- */
/* Aljomar's own projects. c is the colour the profile turns when the project is picked. */
const ALJOMAR = [
  { t: 'BOSS Lending', k: 'Lending and membership platform', p: 'Members join, save and follow their loans. A calculator shows the estimate before anyone applies, and the office reviews every request in its own admin area.', img: 'images/boss-lending.webp', c: '#0c7a58' },
  { t: 'CM QueueHub', k: 'Queueing for the College of Maasin', p: 'Students take a number for Finance or the Registrar from their phone. Staff call the next one, and a TV screen shows who is up.', img: 'images/cm-queuehub.webp', c: '#2f8f4a', url: 'https://valhalla33805.github.io/FinanceTest/', link: 'Open the demo' },
  { t: 'PENRO OJT Management', k: 'Intern hours for PENRO Southern Leyte', p: 'Interns clock in, file daily reports and see how many hours are left. The office approves, corrects and prints it all. Shown with sample data.', img: 'images/penro-ojt.webp', c: '#1c55b8' },
  { t: 'PMPC Website', k: 'Pinoy Multi-Purpose Cooperative', p: 'The home of a Maasin City cooperative: membership, loans, dairy farmers, careers and a member login, with an animated landscape behind it.', img: 'images/pmpc-website.webp', c: '#3d8a1e' },
  { t: 'PMPC E-Voting', k: 'Elections and member registration', p: 'Members sign in with a PIN, vote in secret and check their own receipt. Live turnout, assembly check-in and three languages: English, Tagalog and Bisaya.', img: 'images/pmpc-evoting.webp', c: '#8a9a12' },
  { t: 'Dairy Box', k: 'Storefront for the co-op\u2019s fresh milk', p: 'Browse the milk, ice candy and flavors, read what each one is good for, and send the order straight to the co-op.', img: 'images/dairy-box.webp', c: '#e0a010', url: 'https://pinoycoop.github.io/DairyBox/', link: 'Visit the store' },
  { t: 'The Arcane Archive', k: 'Aljomar\u2019s own portfolio', p: 'A portfolio you explore like a game: an enchanted pixel forest with floating islands, an owl guide, day and night, and quests for projects.', img: 'images/arcane-archive.webp', c: '#a8631a' },
  { t: 'Project Kaugmaon', k: 'Educational assistance program', p: 'A warm, illustrated site for a BOSS Lending community initiative. Families read the story, see who qualifies and apply online.', img: 'images/kaugmaon.webp', c: '#5f9a1a' },
  { t: 'KRAKEN Badminton', k: 'Tryout sign-ups, College of Maasin', p: 'A loud, fast tryout page with online registration, a counter for the spots left and a dashboard for the organizers.', img: 'images/kraken-badminton.webp', c: '#7a3ce0' },
  { t: 'SmashHub', k: 'Court manager for badminton nights', p: 'Players join the bench, the matchmaker fills the next free court, and everyone can see who is up.', img: 'images/smashhub.webp', c: '#0f6a4a', url: 'https://valhalla33805.github.io/Queueing/', link: 'Open the app' },
  { t: 'Ethelora', k: 'Healthy café web app', p: 'Pick a dish and learn what it does for you. A friendly menu that matches food to how you want to feel.', img: 'images/ethelora.webp', c: '#c8600a', url: 'https://valhalla33805.github.io/Ethelora-Web/', link: 'Visit the café' },
  { t: '3D Local Map', k: 'GIS class project', p: 'A Southern Leyte shoreline in 3D. Orbit around the streets and buildings right in the browser.', img: 'images/local-map-3d.webp', c: '#3a86a8', url: 'https://valhalla33805.github.io/PugalingFL/', link: 'Explore the map' },
];
window.CREW = [
  { name: 'John Andre S. Salubre', big: 'John Andre', role: 'Full-stack developer', photo: '', projects: [], pose: 'laptop', bg: '#ff5a1f', fg: '#ffffff', ring: '#ffffff', trim: '#0b0a0a' },
  { name: 'Aleph Jeush Nierras', big: 'Aleph', role: 'Full-stack developer', photo: '', projects: [], pose: 'wave', bg: '#ffa06a', fg: '#ffffff', ring: '#ffffff', trim: '#ff5a1f' },
  { name: 'Joseph Tan', big: 'Joseph', role: 'Full-stack developer', photo: '', projects: [], pose: 'flag', bg: '#d42c00', fg: '#ffffff', ring: '#ffffff', trim: '#ffb08a' },
  { name: 'Aljomar Gonzales', big: 'Aljomar', role: 'Developer, creator of Thronefall', photo: '', projects: ['Thronefall', ...ALJOMAR], pose: 'controller', bg: '#ffb534', fg: '#ffffff', ring: '#ffffff', trim: '#c93400' },
  { name: 'Dwen Lystee Ramos Rojas', big: 'Dwen', role: 'Developer', photo: '', projects: [], pose: 'mug', bg: '#8d6f66', fg: '#ffffff', ring: '#ffffff', trim: '#ff5a1f' },
  { name: 'John Andie Edejer', big: 'Andie', role: 'Developer', photo: '', projects: [], pose: 'rocket', bg: '#a8324a', fg: '#ffffff', ring: '#ffffff', trim: '#ffb534' },
];

/* THE WORK. Screens live in shots.js; glow is the light each screen throws on the water. */
window.WORKS = [
  { t: 'Thronefall', k: 'Roblox game, live now', p: 'Two empires, one throne. Rally your army, storm the walls and defend your gates in a 10 versus 10 siege. Developed by Aljomar Gonzales.', shot: 'thronefall', ratio: 652 / 1280, glow: '#ff9a2e', url: 'https://www.facebook.com/reel/1933457557640124/', link: 'Watch the trailer' },
  { t: 'Evershine Booking', k: 'Ferry booking, Padre Burgos to Limasawa', p: 'Search a trip, reserve a seat, and manage it later with a reference code. No account and no call to the office.', shot: 'evershine', ratio: .5625, glow: '#18a0ff', url: 'https://maasin-webworks.vercel.app/work/evershine-booking/', link: 'Read the case study' },
  { t: 'TubigTrack', k: 'Water billing for a community water service', p: 'Read the meters, bill every household in one pass, and see who has paid on a map of the whole barangay.', shot: 'tubigtrack', ratio: .5625, glow: '#12c2b4', url: 'https://maasin-webworks.vercel.app/work/tubigtrack/', link: 'Read the case study' },
  { t: 'TCM Parking', k: 'Smart parking for The College of Maasin', p: 'Students check in with a QR code and guards see all 23 slots live. A camera that detects which slot a vehicle took is in calibration.', shot: 'parking', ratio: .5625, glow: '#1fd17a', url: 'https://maasin-webworks.vercel.app/work/tcm-parking/', link: 'Read the case study' },
  { t: 'MLBB Tournament', k: 'Mobile Legends tournaments, sign-up to final', p: 'Brackets that build themselves, scores that move teams on, and stats for all 133 heroes and every player.', shot: 'mlbb', ratio: .5625, glow: '#9a2bff', url: 'https://maasin-webworks.vercel.app/work/mlbb-tournament/', link: 'Read the case study' },
];

{
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) document.documentElement.classList.add('flat');
const SITE = 'https://maasin-webworks.vercel.app/work/';
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

/* ---------- navigation ---------- */
const nav = $('#nav'), menu = $('#menu');
const page = [$('#main'), $('footer')], wide = matchMedia('(min-width:1101px)');
const setMenu = on => { nav.classList.toggle('on', on); menu.setAttribute('aria-expanded', on); menu.lastElementChild.textContent = on ? 'Close' : 'Menu'; page.forEach(e => { e.inert = on; }); };
wide.addEventListener('change', () => setMenu(false)); addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('on')) { setMenu(false); menu.focus(); } });
menu.addEventListener('click', () => setMenu(!nav.classList.contains('on')));
nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));

/* ---------- header: a picture for every link, a highlight that follows you, a rocket on the progress line ---------- */
{
  const top = $('header'), peek = $('#peek'), links = [...nav.querySelectorAll('a:not(.btn)')];
  const helm = (x, y, s, c, d) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="bob" style="--d:' + d + 's"><path d="M-46 74Q-46 30 0 30t46 44z" fill="#efe5de"/><path d="M-20 40h40v10h-40z" fill="' + c + '"/><circle r="38" fill="#fff"/><path d="M-41-9h9v24h-9zM32-9h9v24h-9z" fill="' + c + '"/><rect x="-27" y="-22" width="54" height="42" rx="20" fill="#1b1716"/><path d="M-19-2Q-17-15-4-16" fill="none" stroke="#ffb27a" stroke-width="5" stroke-linecap="round"/></g></g>';
  const SCENE = {
    work: ['Projects you can open and play', '<path fill="#c93400" d="M0 0h280v150H0z"/><circle cx="196" cy="62" r="78" fill="#ff5a1f"/><circle cx="196" cy="62" r="46" fill="#ffb45e"/><g class="bob" style="--d:-.8s"><g transform="skewX(-12)"><rect x="150" y="26" width="118" height="78" rx="7" fill="#0f3d3a"/><path d="M150 44h118" stroke="#1fd0c0" stroke-width="3"/><path d="M162 92V74h14v18zM184 92V60h14v32zM206 92V68h14v24zM228 92V52h14v40z" fill="#1fd0c0"/></g></g><g class="bob"><g transform="skewX(-12)"><rect x="58" y="44" width="136" height="88" rx="8" fill="#0b0a0a"/><rect x="58" y="44" width="136" height="17" rx="8" fill="#fff"/><circle cx="69" cy="52.500" r="3" fill="#ff5a1f"/><circle cx="79" cy="52.500" r="3" fill="#ffc247"/><path d="M66 124V92h8v7h8v-7h8v7h8v-7h8v32zM146 124V84h8v7h8v-7h8v7h8v-7h8v40z" fill="#ff8a4c"/><path class="hop" d="M96 88Q126 58 150 84" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 7"/></g></g>'],
    build: ['See your business as a website', '<path fill="#ffc247" d="M0 0h280v150H0z"/><path d="M0 104 280 40v110H0z" fill="#ff8a3c"/><g transform="skewX(-10)"><rect x="82" y="22" width="156" height="108" rx="9" fill="#0b0a0a"/><rect x="88" y="42" width="144" height="82" rx="4" fill="#fff6ee"/><circle cx="96" cy="32" r="3" fill="#ff5a1f"/><circle cx="106" cy="32" r="3" fill="#ffc247"/><rect class="grow" x="96" y="50" width="76" height="13" rx="3" fill="#ff5a1f"/><rect class="grow" style="--d:.25s" x="96" y="69" width="54" height="7" rx="3" fill="#cbb8ac"/><rect class="grow" style="--d:.4s" x="96" y="81" width="60" height="7" rx="3" fill="#cbb8ac"/><rect class="grow" style="--d:.55s" x="96" y="98" width="40" height="17" rx="4" fill="#0b0a0a"/><rect class="grow" style="--d:.7s" x="178" y="50" width="46" height="66" rx="4" fill="#1fd0c0"/></g><path class="hop" d="M150 92l5 36 9-11 14-1z" fill="#0b0a0a" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>'],
    services: ['What we build, layer by layer', '<path fill="#0f3d3a" d="M0 0h280v150H0z"/><circle cx="140" cy="76" r="92" fill="#14605a"/><g class="bob" style="--d:-1.600s"><path d="M140 82 222 110 140 138 58 110z" fill="#fff6ee"/></g><g class="bob" style="--d:-1.100s"><path d="M140 58 222 86 140 114 58 86z" fill="#ffc247"/></g><g class="bob" style="--d:-.6s"><path d="M140 34 222 62 140 90 58 62z" fill="#1fd0c0"/></g><g class="bob"><path d="M140 8 222 36 140 64 58 36z" fill="#ff5a1f"/><path d="M106 36l34-12 34 12-34 12z" fill="#fff"/></g>'],
    crew: ['Meet the six of us', '<path fill="#2a1024" d="M0 0h280v150H0z"/><circle cx="140" cy="86" r="92" fill="#ff5a1f"/><circle cx="140" cy="86" r="66" fill="#ffb45e"/><path fill="#fff" d="M22 26h4v4h-4zM250 20h5v5h-5zM44 68h3v3h-3zM238 62h3v3h-3zM84 14h3v3h-3z"/>' + helm(64, 98, .8, '#1fd0c0', -.7) + helm(216, 98, .8, '#ffc247', -1.3) + helm(140, 82, 1.08, '#c93400', 0)],
    process: ['From first chat to launch day', '<path fill="#5a1c3a" d="M0 0h280v150H0z"/><path d="M0 122Q70 84 140 112T280 88v62H0z" fill="#ff5a1f"/><path d="M0 138Q90 108 170 130t110-14v34H0z" fill="#c93400"/><path class="dash" d="M20 118C70 60 96 140 142 92S196 52 234 40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/><g fill="#ffc247" stroke="#0b0a0a" stroke-width="3"><circle cx="24" cy="114" r="9"/><circle cx="92" cy="102" r="9"/><circle cx="150" cy="86" r="9"/></g><g class="hop"><path d="M222 58Q218 26 240 10q22 16 18 48z" fill="#fff"/><path d="M228 24 240 10l12 14z" fill="#ff5a1f"/><circle cx="240" cy="38" r="7" fill="#1b1716"/><path d="M222 46l-10 18 12-4zM258 46l10 18-12-4z" fill="#ffc247"/><path d="M233 60h14l-7 20z" fill="#ffc247"/></g>'],
    faq: ['Straight answers, before you ask', '<path fill="#1fd0c0" d="M0 0h280v150H0z"/><path d="M140 75 0 20V0h40zM140 75 110 0h60zM140 75 240 0h40v20zM140 75 280 60v40zM140 75 280 140v10h-50zM140 75 170 150h-60zM140 75 50 150H0v-10zM140 75 0 100V60z" fill="#63e2d6"/><g class="bob"><path d="M52 28h92l-8 58H92l-22 24 4-24H44z" fill="#fff" stroke="#0b0a0a" stroke-width="5" stroke-linejoin="round"/><path d="M84 48q2-10 14-10 13 0 11 11-2 7-10 9l-1 6M96 73v1" fill="none" stroke="#ff5a1f" stroke-width="8" stroke-linecap="round"/></g><g class="bob" style="--d:-1.200s"><path d="M148 58h88l-8 50h-8l4 24-24-24h-60z" fill="#ff5a1f" stroke="#0b0a0a" stroke-width="5" stroke-linejoin="round"/><path d="M168 84l14 13 30-26" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>']
  };
  const draw = k => '<svg viewBox="0 0 280 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + SCENE[k][1] + '</svg>', ids = links.map(a => a.hash.slice(1));
  links.forEach((a, i) => { const t = a.textContent; a.innerHTML = '<i class="th">' + draw(ids[i]) + '</i><span class="roll"><span data-t="' + t + '">' + t + '</span></span>'; a.style.setProperty('--n', i); });
  peek.innerHTML = '<div class="film">' + ids.map(k => '<div>' + draw(k) + '<p>' + SCENE[k][0] + '</p></div>').join('') + '</div>';
  const film = peek.firstChild, pill = document.createElement('i'); pill.id = 'pill'; pill.setAttribute('aria-hidden', 'true'); nav.prepend(pill);
  const name = $('.brand b'); { let n = 0; name.innerHTML = name.textContent.split(' ').map(w => '<i>' + [...w].map(c => '<span style="--n:' + n++ + '">' + c + '</span>').join('') + '</i>').join(' '); }

  /* the highlight sits on the section you are reading and slides to the link you point at */
  let here = -1, over = -1, timer = 0;
  const place = () => {
    const i = over < 0 ? here : over, a = links[i]; links.forEach((l, j) => l.classList.toggle('lit', j === i)); pill.classList.toggle('on', !!a);
    if (a && wide.matches) { if (!pill.dataset.x) pill.style.transition = 'opacity .2s'; pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px) skewX(-20deg)'; if (!pill.dataset.x) { pill.offsetWidth; pill.style.transition = ''; pill.dataset.x = 1; } }
  };
  const show = i => {
    if (!wide.matches) return; const a = links[i].getBoundingClientRect(), w = peek.offsetWidth, x = Math.max(12, Math.min(innerWidth - w - 24, a.left + a.width / 2 - w / 2)), first = !peek.classList.contains('on');
    if (first) { peek.style.transition = film.style.transition = 'none'; } peek.style.setProperty('--x', x + 'px'); film.style.transform = 'translateX(' + -i * 100 / ids.length + '%)'; if (first) { peek.offsetWidth; peek.style.transition = film.style.transition = ''; }
    peek.classList.add('on'); [...film.children].forEach((f, j) => f.classList.toggle('live', j === i));
  };
  const hide = () => { clearTimeout(timer); over = -1; peek.classList.remove('on'); place(); };
  links.forEach((a, i) => {
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'touch') return; over = i; place(); clearTimeout(timer); timer = setTimeout(show, peek.classList.contains('on') ? 0 : 140, i); });
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { over = i; place(); show(i); } }); a.addEventListener('blur', hide); a.addEventListener('click', hide);
  });
  nav.addEventListener('pointerleave', hide); $('.cta').addEventListener('pointerenter', hide);
  const OWN = { bay: 'services', bugs: 'process', find: 'faq' }; /* sections without a link light the one before them */
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { here = ids.indexOf(OWN[e.target.id] || e.target.id); links.forEach((l, j) => j === here ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')); place(); } }), { rootMargin: '-45% 0px -54%' });
  document.querySelectorAll('main > section[id]').forEach(x => spy.observe(x));
  addEventListener('resize', place); document.fonts?.ready.then(place);

  /* progress line: a stop for every section, and the rocket turns round when you scroll back up */
  const bar = $('#bar'), fill = bar.querySelector('.fill'), ship = bar.querySelector(".craft"), dots = ids.concat('contact').map(k => { const d = document.createElement('i'); d.className = 'stop'; bar.insertBefore(d, ship); return [d, document.getElementById(k), 0]; });
  let max = 1, len = 1, last = scrollY, rest = 0, due = false;
  const size = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight); len = bar.clientWidth; dots.forEach(d => { d[2] = Math.min(1, (d[1].getBoundingClientRect().top + scrollY) / max); d[0].style.left = d[2] * 100 + '%'; }); go(); };
  const go = () => {
    due = false; const y = scrollY, p = Math.min(1, Math.max(0, y / max)), v = y - last; last = y; top.classList.toggle('dock', y > 40);
    fill.style.transform = 'scaleX(' + p + ')'; ship.style.transform = 'translateX(' + p * len + 'px)'; if (Math.abs(v) > 1) { ship.classList.toggle('back', v < 0); ship.classList.add('go'); clearTimeout(rest); rest = setTimeout(() => ship.classList.remove('go', 'back'), 260); }
    dots.forEach(d => d[0].classList.toggle('past', p >= d[2] - .002));
  };
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(go); } }, { passive: true }); new ResizeObserver(size).observe(document.body); addEventListener('resize', size); size();
}

/* ---------- headline: each word rises out of its own line ---------- */
if (!reduce) { const h = $('.hero h1'); h.setAttribute('aria-label', h.textContent); h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="m" aria-hidden="true"><i style="--i:${i}">${w}</i></span>`).join(' '); }

/* ---------- ticker ---------- */
const words = ['Websites', 'Online stores', 'Web apps', 'Dashboards', 'Booking systems', 'APIs', 'Roblox games'];
const run = words.map(w => `<span>${w}<svg><use href="#mw"/></svg></span>`).join('');
document.querySelectorAll('.tick').forEach(t => { t.innerHTML = run + run; });

/* ---------- drawings ---------- */
const palm = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><g class="sway" style="animation-delay:-${x % 5}s"><path d="M-3 0C-2-34 4-60 14-84l5 2C9-58 5-32 5 0z"/><path d="M16-84C-2-104-26-100-36-82-20-90-4-90 16-84zM16-84C4-112-14-120-32-114-14-108 2-100 16-84zM16-84C20-112 38-122 54-114 38-108 26-100 16-84zM16-84C34-102 58-98 66-78 50-88 34-88 16-84zM16-84C28-80 42-66 42-46 34-62 26-74 16-84z"/></g></g>`;
const boat = (x, y, s, hull, top, win) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-92 0H100L82 30H-74z" fill="${hull}"/><path d="M-66-26H56L68 0H-70z" fill="${top}"/><path d="M-40-46H30l8 20H-44z" fill="${top}"/><path d="M-58-18H50v9H-58z" fill="${win}"/><path d="M-2-46v-26h4v26zM2-72l24 7-24 7z" fill="${hull}"/><path d="M-110 34Q-60 26 0 34T110 34" fill="none" stroke="#fff" stroke-width="4" stroke-opacity=".7"/></g>`;

/* Thronefall: two castles, ten soldiers a side */
const castle = (tx, flip, a, b, flag) => `<g transform="translate(${tx} 0) scale(${flip} 1)">
<path d="M-40 250h60v-26h26v26h26v-26h26v26h26v-26h26v26h14v330H-40z" fill="${b}"/>
<path d="M150 330h22v-22h26v22h26v-22h26v22h26v-22h26v22h26v-22h26v22h20v250H150z" fill="${a}"/>
<path d="M330 260h16v-26h28v26h22v-26h28v26h16v320H330z" fill="${a}"/><path d="M410 260h14v-26h0h0v0h0h16v26h0v320h-30z" fill="${b}"/>
<path d="M30 190h110l-55-120z" fill="${flag}"/><path d="M44 190h82v90H44z" fill="${a}"/>
<path d="M212 580V470a42 42 0 0 1 84 0v110z" fill="#1a0a0c"/><g stroke="${b}" stroke-width="5">${times(4, i => `<path d="M${226 + i * 19} 440V580"/>`)}<path d="M212 490h84M212 530h84"/></g>
<path d="M76 210h14v34H76zM370 300h14v40h-14zM370 390h14v40h-14zM180 380h12v30h-12zM316 380h10v30h-10z" fill="#ffc27a"/>
<path d="M383 234v-92h5v92z" fill="#1a0a0c"/><path class="wave" d="M388 144h74l-20 21 20 21h-74z" fill="${flag}"/>
<path d="M83 70V20h4v50z" fill="#1a0a0c"/><path class="wave" d="M87 22h56l-15 15 15 15H87z" fill="${flag}"/></g>`;
const troop = (x, y, f, c, d) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><g class="step" style="animation-delay:-${d}s"><path d="M18-74L34 20h-4L14-74z" fill="#ffd9c7"/><path d="M12-72l4-22 6 21z" fill="#fff"/><path d="M-14 0h28l6 46H-18z" fill="#1a0a0c"/><circle cy="-14" r="15" fill="${c}"/><path d="M-4-16h20v7H-4z" fill="#1a0a0c"/><path d="M-3-28c-12-8-18-2-22 6 8-3 14-1 22 2z" fill="#fff"/><path d="M-6 4h24v18c0 10-12 16-12 16S-6 32-6 22z" fill="${c}"/></g></g>`;
$('#s-throne').innerHTML = `<svg viewBox="0 -170 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Two castles face each other at dusk while ten soldiers from each side march toward a throne on a hill">
<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#3a0d12"/><stop offset=".55" stop-color="#c23a14"/><stop offset="1" stop-color="#ff9a4d"/></linearGradient></defs>
<rect y="-170" width="1600" height="1000" fill="url(#dusk)"/><g class="beam" fill="#ffb765" opacity=".13">${times(14, i => `<path d="M800 330L760-900H840z" transform="rotate(${i * 25.7} 800 330)"/>`)}</g><g class="drift" fill="#7a2016" opacity=".6"><path d="M60-40h360c0-26-34-38-68-30-22-40-100-40-120 0-46-16-100 0-172 30zM980-80h420c-20-30-70-34-110-18-34-34-100-28-120 6-50-14-110-6-190 12z"/></g><circle cx="800" cy="330" r="235" fill="#ff8a3d"/><circle cx="800" cy="330" r="172" fill="#ffb765"/>
<g fill="#e0602a" opacity=".7"><path d="M120 120h330c0-22-30-34-60-26-20-34-90-34-108 0-40-14-90 0-162 26zM1130 90h300c-20-26-60-28-90-14-30-26-80-22-96 4-40-10-80-4-114 10z"/></g>
<path d="M0 470L170 330 300 420 470 300 640 450 800 380 960 450 1130 290 1290 420 1440 320 1600 460V700H0z" fill="#8f2512"/>
${castle(0, 1, '#d9cfc9', '#9c8d88', '#ff5a1f')}<g id="keep">${castle(1600, -1, '#5b4a50', '#3b2d33', '#ffffff')}</g>
<path d="M560 590C660 580 690 470 740 462H860C910 470 940 580 1040 590z" fill="#54150f"/><path d="M800 462h60c50 8 80 118 180 128H800z" fill="#3d0d0b"/>
<path d="M752 462V330l22 22 26-46 26 46 22-22v132z" fill="#ffd27a"/><path d="M770 462V372h60v90z" fill="#c93400"/><path d="M740 408h18v54h-18zM842 408h18v54h-18zM752 440h96v22h-96z" fill="#e59a35"/>
<g class="crown"><path d="M750 262l-12-74 34 32 28-52 28 52 34-32-12 74z" fill="#fff"/><path d="M750 262h100v14H750z" fill="#ffd27a"/><circle cx="800" cy="160" r="8" fill="#ffd27a"/><circle cx="736" cy="182" r="7" fill="#ffd27a"/><circle cx="864" cy="182" r="7" fill="#ffd27a"/></g>
<path d="M0 572C300 548 560 590 800 588S1300 548 1600 572V840H0z" fill="#26090a"/><path d="M0 720C260 690 520 742 800 716S1340 694 1600 726V840H0z" fill="#180506"/><g fill="#120304">${times(26, i => `<path d="M${i * 64 - 10} ${742 + i * 37 % 40}l9-34 6 30 12-24 2 30z"/>`)}</g>
<g class="march">${times(10, i => troop(250 + (i % 5) * 78 + (i > 4 ? 36 : 0), i > 4 ? 628 : 572, 1, '#ff5a1f', i * .13))}</g>
<g class="march r">${times(10, i => troop(1350 - (i % 5) * 78 - (i > 4 ? 36 : 0), i > 4 ? 628 : 572, -1, '#f2e9e4', i * .17))}</g><g fill="#ffc27a">${times(18, i => `<circle class="ember" style="animation-delay:-${i * .83 % 5}s" cx="${i * 211 % 1600}" cy="${600 + i * 23 % 70}" r="${2 + i % 3}"/>`)}</g><g id="shots"></g>
<g transform="translate(1000 60)" font-family="Archivo,Arial" font-weight="800" font-size="24" fill="#fff"><text id="hpt" x="110" y="-12" text-anchor="middle">Enemy keep</text><path d="M8 0H224L216 20H0z" fill="#1a0a0c"/><path id="hp" d="M8 0H224L216 20H0z" fill="#ff5a1f"/></g></svg>`;

/* Evershine: the crossing */
const ferry = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A ferry crossing from the pier at Padre Burgos to Limasawa Island">
<defs><linearGradient id="day" x2="0" y2="1"><stop stop-color="#36a7dd"/><stop offset="1" stop-color="#c8f0ef"/></linearGradient><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#1fa3ab"/><stop offset="1" stop-color="#075561"/></linearGradient></defs>
<rect width="800" height="500" fill="url(#day)"/><g class="beam" style="transform-origin:250px 110px" fill="#fff6d8" opacity=".22">${times(12, i => `<path d="M250 110L238-90H262z" transform="rotate(${i * 30} 250 110)"/>`)}</g><circle cx="250" cy="110" r="46" fill="#fff6d8"/>
<g fill="#fff" class="bob"><path d="M430 104h170c0-20-26-30-46-20-16-30-66-28-76 4-22-8-44 0-48 16zM60 176h120c-4-18-26-22-40-12-14-20-46-16-50 4-14-4-26 0-30 8z"/></g>
<path d="M0 262C90 226 180 230 260 262z" fill="#7cc3c4"/><rect y="260" width="800" height="240" fill="url(#sea)"/>
<path d="M470 266C510 214 560 172 620 168S720 130 800 122V266z" fill="#1d7c55"/><path d="M640 266C680 210 730 190 800 176V266z" fill="#125a3f"/><path d="M440 268C520 254 640 258 800 252v26C660 284 520 284 440 268z" fill="#f7e1ae"/>
${palm(560, 262, .82, '#0c4631')}${palm(610, 262, 1.1, '#0c4631')}${palm(730, 258, 1.3, '#0a3a29')}
<g fill="#bdf1ec" opacity=".55">${times(16, i => `<rect x="${(i * 137) % 760}" y="${300 + i * 12}" width="${36 + (i * 17) % 60}" height="3" rx="1.5"/>`)}</g>
${[[290, '#2fb6ba', 0], [372, '#138a95', 1]].map(([y, c, k]) => `<path class="swell${k ? ' two' : ''}" d="M-160 ${y}${'q40-16 80 0t80 0'.repeat(7)}V500H-160z" fill="${c}" opacity=".45"/>`).join('')}<g class="gulls" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M330 150q10-12 20 0q10-12 20 0"/><path d="M392 122q8-10 16 0q8-10 16 0"/><path d="M372 184q7-9 14 0q7-9 14 0"/></g><path d="M0 316h132v16H0z" fill="#7a4a2b"/><path d="M16 332h12v80H16zM66 332h12v70H66zM112 332h12v60h-12z" fill="#553019"/>
<g class="boat"><g class="bob">${boat(300, 350, 1.05, '#0b5d58', '#ffffff', '#1b98a0')}</g></g>
<g font-family="Archivo,Arial" font-weight="750" font-size="21"><rect x="24" y="436" width="172" height="42" rx="8" fill="#fff"/><text x="42" y="464" fill="#075561">Padre Burgos</text><rect x="642" y="436" width="134" height="42" rx="8" fill="#fff"/><text x="660" y="464" fill="#075561">Limasawa</text></g><path d="M212 457H620" stroke="#fff" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/></svg>`;

/* TubigTrack: a pin for every house */
const house = (x, y, r) => `<g transform="translate(${x} ${y})"><path d="M-26 8L10 26 40 10 40 30 12 46-26 28z" fill="#0b4a63" opacity=".16"/><path d="M-24-12L6 2V32L-24 17z" fill="#fff"/><path d="M6 2L34-12V17L6 32z" fill="#dbe7ea"/><path d="M-30-12L-4-36 12 2z" fill="${r}"/><path d="M-4-36L38-15 6 5z" fill="${r}"/><path d="M-4-36L38-15 6 5z" fill="#000" opacity=".16"/><path d="M-14 0l9 4v11l-9-4z" fill="#0b4a63"/></g>`;
const pin = (x, y, c, d) => `<g transform="translate(${x} ${y})"><path class="pin" style="animation-delay:${d}s" stroke="#fff" stroke-width="2" d="M0 0C-7-13-21-22-21-38a21 21 0 0 1 42 0C21-22 7-13 0 0zM0-46a8 8 0 1 0 .01 0z" fill="${c}" fill-rule="evenodd"/></g>`;
const lots = [[110, 120], [230, 84], [350, 130], [250, 200], [130, 252], [390, 262], [610, 96], [700, 170], [590, 220], [710, 300], [570, 350], [270, 334], [140, 400], [400, 410]];
const pay = ['#148a5b', '#d4351c', '#148a5b', '#148a5b', '#7b8b92', '#d4351c', '#148a5b', '#148a5b', '#d4351c', '#148a5b', '#7b8b92', '#148a5b', '#148a5b', '#d4351c'];
const water = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A map of houses with green pins for paid, red for unpaid and grey for not yet billed">
<rect width="800" height="500" fill="#e9f0dd"/><path d="M0 0h190C150 60 60 60 0 110zM800 380V500H610c20-60 100-100 190-120z" fill="#c9deb0"/>
<path d="M480-10C430 90 540 150 490 250S440 400 500 510" fill="none" stroke="#8fd3e8" stroke-width="58"/><path d="M480-10C430 90 540 150 490 250S440 400 500 510" fill="none" stroke="#c0e8f3" stroke-width="16" stroke-dasharray="50 34" stroke-linecap="round"/>
<path d="M-10 170C160 150 300 190 480 178S700 230 810 236M190 510C180 380 210 250 190 160S170 40 190-10M650-10C640 120 660 250 650 510M-10 350C160 320 300 370 440 350" fill="none" stroke="#fff" stroke-width="19"/><path d="M448 158h84v40h-84z" fill="#d9c3a0"/>
${lots.map(([x, y], i) => house(x, y, ['#e8734a', '#3f8fa8', '#c75b39'][i % 3])).join('')}${lots.map(([x, y], i) => `<g class="tap" role="button" tabindex="0" data-i="${i}" aria-label="House ${i + 1}: change billing status">${pin(x + 5, y - 36, pay[i], i * .21)}<rect x="${x - 34}" y="${y - 92}" width="76" height="126" fill="transparent" style="stroke:none"/></g>`).join('')}
<g font-family="Archivo,Arial" font-weight="750" font-size="20">${[['Paid', '#148a5b', 24, 78], ['Unpaid', '#d4351c', 112, 102], ['Not billed', '#5f7078', 224, 124]].map(([t, c, x, w]) => `<rect x="${x}" y="444" width="${w}" height="38" rx="8" fill="${c}"/><text x="${x + w / 2}" y="470" text-anchor="middle" fill="#fff">${t}</text>`).join('')}</g></svg>`;

/* TCM Parking: 23 slots */
const car = (x, y, c, moto) => moto ? `<g transform="translate(${x} ${y})"><rect x="-5" y="-30" width="10" height="60" rx="5" fill="#0b0a0a"/><rect x="-9" y="-12" width="18" height="30" rx="8" fill="${c}"/><rect x="-15" y="-19" width="30" height="5" rx="2.5" fill="#d8dedb"/></g>`
: `<g transform="translate(${x} ${y})"><rect x="-22" y="-39" width="48" height="82" rx="13" fill="#000" opacity=".25"/><rect x="-24" y="-42" width="48" height="82" rx="13" fill="${c}"/><path d="M-18-16Q0-26 18-16L15-3H-15zM-15 20H15L18 30Q0 36-18 30z" fill="#14231e"/><rect x="-15" y="-1" width="30" height="19" rx="4" fill="#fff" opacity=".22"/><rect x="-20" y="-41" width="10" height="5" rx="2" fill="#fff6c9"/><rect x="10" y="-41" width="10" height="5" rx="2" fill="#fff6c9"/></g>`;
const paint = ['#ff5a1f', '#f4f4f2', '#d4351c', '#3f8fa8', '#ffc247', '#8b9a94'];
const parking = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Campus parking lot from above with 11 car slots and 12 motorcycle slots; tap a slot to park or free it">
<rect width="800" height="500" fill="#0d4f3c"/><rect x="24" y="24" width="752" height="452" rx="18" fill="#3a4642"/>
<path d="M40 262H760" stroke="#ffc247" stroke-width="5" stroke-dasharray="30 22"/>
${times(11, i => { const x = 76 + i * 64.8, free = [2, 5, 7].includes(i); return `<g class="tap slot ${free ? 'free' : ''}" role="button" tabindex="0" aria-label="Car slot ${i + 1}"><rect x="${x - 30}" y="52" width="60" height="108" rx="5" fill="${free ? '#1f9468' : '#2d3734'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="184" font-family="Archivo,Arial" font-weight="700" font-size="17" text-anchor="middle" fill="#fff">${i < 8 ? 'A0' + (i + 1) : 'B0' + (i - 7)}</text><g class="veh">${car(x, 106, paint[i % 6])}</g></g>`; })}
${times(12, i => { const x = 70 + i * 60, free = [2, 5, 8, 10].includes(i); return `<g class="tap slot m ${free ? 'free' : ''}" role="button" tabindex="0" aria-label="Motorcycle slot ${i + 1}"><rect x="${x - 25}" y="350" width="50" height="84" rx="5" fill="${free ? '#1f9468' : '#2d3734'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="458" font-family="Archivo,Arial" font-weight="700" font-size="16" text-anchor="middle" fill="#fff">M${String(i + 1).padStart(2, '0')}</text><g class="veh">${car(x, 392, paint[(i + 2) % 6], 1)}</g></g>`; })}</svg>`;

/* MLBB: the bracket */
const bracket = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="group" aria-label="A playable tournament bracket">
<rect width="800" height="500" fill="#171211"/><path d="M560 0h240v500H400z" fill="#221a18"/>
<g class="bob"><g transform="translate(130 -78) scale(.8)"><path d="M566 158c-34 0-34 74 30 82l-4-16c-30-6-34-44-22-50zM734 158c34 0 34 74-30 82l4-16c30-6 34-44 22-50z" fill="#ff8a5c"/><path d="M572 132H728c2 90-26 144-78 152-52-8-80-62-78-152z" fill="#ff5a1f"/><path d="M650 132h78c2 90-26 144-78 152z" fill="#c93400"/><rect x="562" y="120" width="176" height="20" rx="6" fill="#ffd9c7"/><path d="M638 280h24l8 48h-40z" fill="#c93400"/><path d="M598 328h104l10 40H588z" fill="#ffd9c7"/><svg x="604" y="172" width="92" height="40" color="#fff"><use href="#mw"/></svg></g></g><g id="league"></g></svg>`;

$('#quad').innerHTML = [
  ['Evershine Booking', 'Ferry booking, Padre Burgos to Limasawa', 'Search a trip, reserve a seat, and manage it later with a reference code. No account and no call to the office.', 'evershine-booking', '#075561', '#fff', ferry],
  ['TubigTrack', 'Water billing for a community water service', 'Read the meters, bill every household in one pass, and see who has paid on a map of the whole barangay.', 'tubigtrack', '#ffffff', '#0b0a0a', water],
  ['TCM Parking System', 'Smart parking for The College of Maasin', 'Students check in with a QR code and guards see all 23 slots live. A camera that detects which slot a vehicle took is in calibration.', 'tcm-parking', '#ffc247', '#0b0a0a', parking],
  ['MLBB Tournament System', 'Mobile Legends tournaments, sign-up to final', 'Brackets that build themselves, scores that move teams on, and stats for all 133 heroes and every player.', 'mlbb-tournament', '#2a2321', '#fff', bracket],
].map(([t, k, p, u, bg, fg, art], i) => `<article style="background:${bg};color:${fg}"><div class="scene">${art}</div><div class="cap"><div><h3>${t}</h3><small>${k}</small></div><p>${p}</p><p class="try" id="try${i}" role="status"></p><a href="${SITE}${u}/" target="_blank" rel="noopener">Read the ${t} case study</a></div></article>`).join('');

/* ---------- project list, and the dialog that holds the playable demos ---------- */
$('#wlist').innerHTML = WORKS.map((o, i) => `<article class="${i ? '' : 'on'}"><img src="${SHOTS[o.shot]}" alt="${o.t} screenshot" loading="lazy"><h3>${o.t}</h3><small>${o.k}</small><p>${o.p}</p><div class="row"><a class="btn orange" href="${o.url}" target="_blank" rel="noopener"><span>${o.link}</span></a><button class="btn line" type="button" data-demo="${i}"><span>Play the demo</span></button></div></article>`).join('');
$('#wtabs').innerHTML = WORKS.map(o => `<button type="button" aria-label="${o.t}"><span>${o.t.split(' ')[0]}</span></button>`).join('');
/* ---------- the console: every demo is a cartridge ---------- */
const play = $('#play'), deck = $('#deck'), view = $('#view'), lead = play.querySelector('.lead'), quad = $('#quad');
$('#caps').append(...[lead, ...quad.children].map(a => a.querySelector('.cap'))); const caps = [...$('#caps').children];
play.querySelector('.p-bits').innerHTML = times(16, i => `<i style="--x:${i * 61 % 100}%;--y:${i * 37 % 100}%;--s:${14 + i * 13 % 26}px;--d:-${i * 1.7}s"></i>`);
const CART = [['#ff7a2e', 'Fire a volley'], ['#35b4ff', 'Set sail'], ['#1fd0c0', 'Collect a bill'], ['#ffc247', 'Park or go'], ['#c49bff', 'Flip a result']]; let cur = -1, swapping = 0;
const showDemo = i => { cur = i; parts = []; runFx.x = undefined; lead.hidden = i > 0; quad.hidden = !i; [...quad.children].forEach((a, k) => { a.hidden = k !== i - 1; }); caps.forEach((c, k) => { c.hidden = k !== i; }); play.style.setProperty('--pc', CART[i][0]); $('#cart').lastElementChild.textContent = WORKS[i].t; $('#d-act').lastElementChild.textContent = CART[i][1]; };
const boot = () => { if (reduce) return; $('#boot').animate([{ opacity: 1, clipPath: 'inset(49.5% 50% 49.5% 50%)' }, { opacity: 1, clipPath: 'inset(49.5% 0 49.5% 0)', offset: .16 }, { opacity: 1, clipPath: 'inset(0)', offset: .34 }, { opacity: 1, clipPath: 'inset(0)', offset: .72 }, { opacity: 0, clipPath: 'inset(0)' }], { duration: 1050, easing: 'ease-out' }); };
const plug = delay => { if (reduce) return; $('#cart').animate([{ transform: 'translateY(-46vh) rotate(-9deg)' }, { transform: 'translateY(-30px) rotate(2deg)', offset: .55, easing: 'cubic-bezier(.6,0,1,.6)' }, { transform: 'none', offset: .74 }, { transform: 'translateY(-7px)', offset: .86 }, { transform: 'none' }], { duration: 640, delay, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.4,1)' }); deck.animate([{ translate: '0 0' }, { translate: '0 9px' }, { translate: '0 0' }], { duration: 240, delay: delay + 470 }); };
const openDemo = i => { showDemo(i); play.showModal(); play.scrollTop = 0; sizeFx(); if (!reduce) deck.animate([{ transform: 'perspective(1500px) translateY(-100vh) rotateX(-45deg) rotateZ(7deg)' }, { transform: 'perspective(1500px)' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }); plug(420); boot(); }; window.openDemo = openDemo;
const swap = d => { if (swapping) return; const i = (cur + d + WORKS.length) % WORKS.length; if (reduce) return showDemo(i); swapping = 1; $('#cart').animate([{ transform: 'none' }, { transform: 'translateY(12px)', offset: .2 }, { transform: 'translateY(-50vh) rotate(14deg)' }], { duration: 380, easing: 'cubic-bezier(.5,0,.7,.4)' }).onfinish = () => { swapping = 0; showDemo(i); plug(0); boot(); caps[i].animate([{ opacity: 0, transform: `translateX(${d * 60}px)` }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' }); }; };
$('#wlist').addEventListener('click', e => { const b = e.target.closest('[data-demo]'); if (b) openDemo(+b.dataset.demo); });
play.addEventListener('click', e => { if (e.target === play || e.target.closest('.shut')) play.close(); });
$('#d-prev').addEventListener('click', () => swap(-1)); $('#d-next').addEventListener('click', () => swap(1));
play.addEventListener('keydown', e => { if (e.key === 'ArrowRight') swap(1); if (e.key === 'ArrowLeft') swap(-1); });
/* the big button plays a move for you, by tapping something on the screen */
$('#d-act').addEventListener('click', () => {
  const any = q => { const a = [...view.querySelectorAll(q)]; return a[Math.random() * a.length | 0]; }, houses = [...quad.children[1].querySelectorAll('.tap')], owed = houses.filter(t => t.querySelector('.pin').getAttribute('fill') !== '#148a5b');
  const t = [() => $('#keep'), () => quad.children[0].querySelector('svg'), () => owed[0] || houses[Math.random() * houses.length | 0], () => any('.slot'), () => { const a = [...$('#league').querySelectorAll('.tap')].filter(t => win[t.dataset.m] !== +t.dataset.k); return a[Math.random() * a.length | 0]; }][cur](), r = t.getBoundingClientRect();
  t.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.x + r.width / 2, clientY: r.y + r.height * (cur === 1 ? .72 : .5) }));
});
/* sparks, smoke, coins and shouts, drawn on glass over whichever demo is playing */
const pfx = $('#pfx'), G = pfx.getContext('2d'); let FW = 0, FH = 0, parts = [], fxOn = false, fxT = 0;
const sizeFx = () => { const d = Math.min(devicePixelRatio, 1.5); FW = pfx.clientWidth; FH = pfx.clientHeight; pfx.width = FW * d; pfx.height = FH * d; G.setTransform(d, 0, 0, d, 0, 0); if (!fxOn && !reduce) { fxOn = true; fxT = performance.now(); requestAnimationFrame(runFx); } }; new ResizeObserver(() => play.open && sizeFx()).observe(pfx);
const local = (x, y) => { const r = pfx.getBoundingClientRect(); return [(x - r.x) / r.width * FW, (y - r.y) / r.height * FH]; }, R = n => (Math.random() - .5) * n;
const pop = (x, y, n, cols, v = 300, o = {}) => { if (reduce) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, k = v * (.25 + Math.random() * .75); parts.push({ x, y, vx: Math.cos(a) * k, vy: Math.sin(a) * k - v * .35, g: 620, l: 1, d: 1.1 + Math.random() * .7, s: 4 + Math.random() * 6, r: R(6), w: R(14), c: cols[i % cols.length], k: 'bit', ...o }); } };
const ring = (x, y, c, s = 90) => reduce || parts.push({ x, y, l: 1, d: 2.2, s, c, k: 'ring' }), shout = (x, y, t, c) => reduce || parts.push({ x: Math.min(FW - 80, Math.max(80, x)), y: Math.max(60, y), vx: 0, vy: -70, g: 60, l: 1, d: .85, t, c, k: 'say' });
const puff = (x, y, c, s, vx = R(30), vy = -40 - Math.random() * 50) => reduce || parts.push({ x, y, vx, vy, g: 0, l: 1, d: .7, s, c, k: 'puff' }), party = () => { for (const x of [.08, .5, .92]) pop(FW * x, FH * .95, 34, ['#ff5a1f', '#ffc247', '#fff', '#35b4ff', '#1fd0c0'], 780, { d: .55 }); };
const quake = () => reduce || view.animate([0, 1, 2, 3, 4, 5].map(i => ({ transform: i === 5 ? 'none' : `translate(${R(16 - i * 2)}px,${R(14 - i * 2)}px) scale(1.02)` })), 340);
const runFx = now => {
  if (!play.open) { fxOn = false; parts = []; return; } const dt = Math.min(.04, (now - fxT) / 1000); fxT = now; G.clearRect(0, 0, FW, FH);
  if (cur === 0 && window.keepHp < 6 && Math.random() < dt * (6 - window.keepHp) * 7) { const r = $('#keep').getBoundingClientRect(), [x, y] = local(r.x + r.width * (.3 + Math.random() * .5), r.y + r.height * (.3 + Math.random() * .3)); puff(x, y, Math.random() < .3 ? '#ff7a2e' : '#2a1414', 12 + Math.random() * 14); }
  if (cur === 1) { const r = quad.children[0].querySelector('.boat').getBoundingClientRect(), v = (r.x - (runFx.x ?? r.x)) / (dt || 1); runFx.x = r.x; if (Math.abs(v) > 12 && Math.abs(v) < 900 && Math.random() < dt * 40) { const [x, y] = local(v > 0 ? r.x + r.width * .06 : r.right - r.width * .06, r.bottom - r.height * .06); puff(x, y, '#ffffff', 5 + Math.random() * 6, -v * .15 + R(16), -8 - Math.random() * 14); } }
  for (let i = parts.length; i--;) { const p = parts[i]; p.l -= dt * p.d; if (p.l <= 0) { parts.splice(i, 1); continue; } if (p.vx !== undefined) { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
    G.globalAlpha = Math.min(1, p.l * (p.k === 'puff' ? .75 : 2.5)); G.fillStyle = G.strokeStyle = p.c;
    if (p.k === 'puff' && p.s > 7 && window.softPuff) window.softPuff(G, p.c, p.x, p.y, p.s * (4 - p.l * 2), Math.min(.8, p.l * 1.4)); else if (p.k === 'puff') { G.beginPath(); G.arc(p.x, p.y, p.s * (1.9 - p.l), 0, 7); G.fill(); }
    if (p.k === 'ring') { const e = 1 - p.l ** 3; G.lineWidth = 12 * p.l; G.beginPath(); G.arc(p.x, p.y, p.s * e, 0, 7); G.stroke(); }
    if (p.k === 'bit') { G.save(); G.translate(p.x, p.y); G.rotate(p.r += p.w * dt); G.transform(1, 0, -.36, 1, 0, 0); G.fillRect(-p.s, -p.s * .5, p.s * 2, p.s); G.restore(); }
    if (p.k === 'coin') { G.save(); G.translate(p.x, p.y); p.r += dt * 11; G.scale(Math.abs(Math.cos(p.r)) * .9 + .1, 1); G.beginPath(); G.arc(0, 0, 11, 0, 7); G.fill(); G.strokeStyle = '#c67a00'; G.lineWidth = 2.5; G.stroke(); G.fillStyle = '#8a5200'; G.font = '800 14px Archivo,Arial'; G.textAlign = 'center'; G.textBaseline = 'middle'; G.fillText('₱', 0, 1); G.restore(); }
    if (p.k === 'say') { const z = Math.min(1, (1 - p.l) * 9), b = z * (1 + .35 * Math.sin(Math.min(1, (1 - p.l) * 5) * 3.14)); G.save(); G.translate(p.x, p.y); G.rotate(-.07); G.scale(b, b); G.font = `850 ${Math.max(26, FW * .045)}px Archivo,Arial`; G.textAlign = 'center'; G.lineJoin = 'round'; G.lineWidth = 12; G.strokeStyle = '#0b0a0a'; G.strokeText(p.t, 0, 0); G.fillText(p.t, 0, 0); G.restore(); } }
  G.globalAlpha = 1; requestAnimationFrame(runFx);
};
view.addEventListener('click', e => {
  const [x, y] = local(e.clientX, e.clientY), t = e.target.closest('.tap');
  if (cur === 1) { pop(x, y, 14, ['#ffffff', '#bdf1ec', '#7fe0e0'], 230); ring(x, y, '#ffffff', 80); }
  if (cur === 2 && t) { const paid = bills[+t.dataset.i] === 'paid'; if (paid) { pop(x, y, 9, ['#ffc93c'], 330, { k: 'coin', d: 1 }); shout(x, y - 30, 'Paid!', '#5dffb0'); } else { pop(x, y, 8, ['#d4351c', '#ff8a6a'], 200); shout(x, y - 30, 'Unpaid', '#ff9a86'); } if (bills.every(b => b === 'paid')) { party(); say(1, 'Every house has paid. Tap a house to change it.'); } }
  if (cur === 3 && t) { const f = t.classList.contains('free'); for (let i = 0; i < 9; i++) puff(x + R(40), y + R(50), '#dfe8e4', 8 + Math.random() * 9); shout(x, y - 20, f ? 'Slot free' : 'Parked!', f ? '#5dffb0' : '#ffc247'); }
  if (cur === 4 && t) { pop(x, y, 18, ['#ff5a1f', '#ffc247', '#fff'], 320); ring(x, y, '#ff5a1f', 110); if (+t.dataset.m === 6) { party(); shout(FW * .81, FH * .34, 'Champion!', '#ffc247'); } }
});

/* ---------- playable demos: they run on their own until someone taps ---------- */
const demo = (i, act, auto) => {
  const el = $('#quad').children[i].querySelector('.scene'); let touched = false, seen = false;
  const go = e => { const t = e.target.closest('.tap'); if (!t) return; touched = true; act(t); };
  el.addEventListener('click', go);
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(e); } });
  const eye = new IntersectionObserver(([x]) => { seen = x.isIntersecting; }, { threshold: .3 }); eye.observe(el);
  if (!reduce && auto) setInterval(() => { if (seen && !touched && !document.hidden) auto(el); }, 2600);
  return el;
};
/* Thronefall: tap to fire a volley at the enemy keep */
{
  const el = $('#s-throne'), shots = $('#shots'), keep = $('#keep'), NS = 'http://www.w3.org/2000/svg'; let hp = window.keepHp = 6, seen = false, busy = false;
  const mk = (d, fill) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', fill); shots.append(p); return p; };
  const fling = (x0, y0, x1, y1, top, ms, fire, done) => {
    if (reduce) return done?.();
    const s = mk(fire ? 'M-60-5L8-13C24-9 24 9 8 13L-60 5C-40 2-40-2-60-5z' : 'M-34-2H6V-7L22 0 6 7V2H-34z', fire ? '#ffd27a' : '#fff'), t0 = performance.now();
    const go = t => {
      const k = Math.min(1, (t - t0) / ms), x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - top * 4 * k * (1 - k), dy = (y1 - y0) - top * 4 * (1 - 2 * k);
      s.setAttribute('transform', `translate(${x} ${y}) rotate(${Math.atan2(dy, x1 - x0) * 57.3})`);
      if (k < 1) return requestAnimationFrame(go);
      s.remove(); for (let i = 0; i < 7; i++) { const c = mk('M-9-5H11L9 5H-11z', ['#ffd27a', '#ff5a1f', '#fff'][i % 3]), a = i * .9; c.animate([{ transform: `translate(${x1}px,${y1}px) scale(1.5)` }, { transform: `translate(${x1 + Math.cos(a) * 95}px,${y1 + Math.sin(a) * 80}px) scale(0) rotate(200deg)` }], { duration: 520, easing: 'ease-out' }).onfinish = () => c.remove(); }
      done?.();
    }; requestAnimationFrame(go);
  };
  const paintHp = () => { $('#hp').setAttribute('transform', `scale(${Math.max(hp / 6, .001)} 1)`); };
  const flags = [...keep.querySelectorAll('[fill="#ffffff"]')];
  const place = (x, y) => { const r = el.firstElementChild.getBoundingClientRect(); return local(r.x + x / 1600 * r.width, r.y + (y + 170) / 1000 * r.height); };
  el.addEventListener('click', e => {
    if (busy) return; const r = el.firstElementChild.getBoundingClientRect(), tx = Math.min(1520, Math.max(1190, (e.clientX - r.x) / r.width * 1600)), ty = Math.min(520, Math.max(230, (e.clientY - r.y) / r.height * 1000 - 170));
    if (hp <= 0) { hp = window.keepHp = 6; flags.forEach(f => f.setAttribute('fill', '#ffffff')); $('#hpt').textContent = 'Enemy keep'; paintHp(); $('#siege').textContent = 'The keep is rebuilt. Fire again.'; return; }
    busy = true;
    for (let i = 0; i < 6; i++) fling(300 + i * 62, 540, tx + (i - 2.5) * 30, ty + (i * 57 % 110) - 55, 240 + i * 22, 760 + i * 60, i % 2, i === 5 ? () => {
      hp--; window.keepHp = hp; busy = false; { const [x, y] = place(tx, ty); ring(x, y, '#ffd27a', FW * .2); ring(x, y, '#ff5a1f', FW * .13); pop(x, y, 30, ['#ff5a1f', '#ffd27a', '#d9cfc9', '#5b4a50'], 460); for (let q = 0; q < 12; q++) puff(x + R(60), y + R(60), q % 3 ? '#3a1a16' : '#ff9a3c', 16 + Math.random() * 18, R(160), R(120)); shout(x - FW * .16, y + 6, hp ? 'Direct hit!' : 'Victory!', hp ? '#ffd27a' : '#fff'); quake(); if (!hp) party(); } paintHp(); keep.classList.remove('hit'); void keep.getBoundingClientRect(); keep.classList.add('hit');
      if (hp) $('#siege').textContent = `Direct hit. ${hp} more ${hp === 1 ? 'volley' : 'volleys'} to take the keep.`;
      else { flags.forEach(f => f.setAttribute('fill', '#ff5a1f')); $('#hpt').textContent = 'Keep captured'; $('#siege').textContent = 'The throne is yours. Tap to play again.'; for (let j = 0; j < 14; j++) fling(1290, 420, 700 + j * 62, 640, 330 + j * 9, 1100 + j * 40, j % 2); }
    } : null);
  });
  const eye = new IntersectionObserver(([x]) => { seen = x.isIntersecting; }, { threshold: .3 }); eye.observe(el);
  if (!reduce) setInterval(() => { if (seen && !busy && !document.hidden) { const r = Math.random(); fling(420 + r * 200, 545, 960 + r * 200, 560, 190, 950, 0); fling(1180 - r * 200, 545, 640 - r * 200, 560, 190, 1050, 0); } }, 1500);
}
const say = (i, s) => { $('#try' + i).textContent = s; };

const sail = () => { const b = $('.boat'), on = b.classList.toggle('there'); say(0, on ? 'Sailing to Limasawa. Tap the sea to turn back.' : 'Sailing to Padre Burgos. Tap the sea to turn around.'); };
const sea = demo(0, sail); sea.querySelector('svg').classList.add('tap'); sea.querySelector('svg').setAttribute('tabindex', '0'); say(0, 'Tap the sea to send the ferry across.');
if (!reduce) new IntersectionObserver(([x], o) => { if (x.isIntersecting) { sail(); o.disconnect(); } }, { threshold: .5 }).observe(sea);

const tone = { paid: '#148a5b', unpaid: '#d4351c', none: '#7b8b92' }, bills = pay.map(c => Object.keys(tone).find(k => tone[k] === c));
const count = () => say(1, bills.filter(b => b === 'paid').length + ' of 14 houses paid. Tap a house to change it.');
demo(1, t => { const i = +t.dataset.i; bills[i] = { paid: 'unpaid', unpaid: 'paid', none: 'paid' }[bills[i]]; t.querySelector('.pin').setAttribute('fill', tone[bills[i]]); count(); }); count();

const slots = [...document.querySelectorAll('.slot')], free = () => say(2, slots.filter(s => s.classList.contains('free')).length + ' of 23 slots free. Tap one to park or drive off.');
const flip = s => { const f = s.classList.toggle('free'); s.firstElementChild.setAttribute('fill', f ? '#1f9468' : '#2d3734'); free(); };
demo(2, flip, () => flip(slots[Math.random() * 23 | 0])); free();

const teams = ['Leyte Titans', 'Bontoc Blaze', 'Krakens', 'Vipers', 'Phoenix', 'Mavericks', 'Ravens', 'Wolves'], win = [0, 0, 0, 0, 0, 0, 0];
const pairs = () => { const a = [0, 1, 2, 3].map(i => [teams[i * 2], teams[i * 2 + 1]]), g = i => a[i][win[i]]; a.push([g(0), g(1)], [g(2), g(3)]); a.push([g(4), g(5)]); return a; };
const at = [[30, 42], [30, 152], [30, 262], [30, 372], [274, 97], [274, 317], [562, 392]];
const ln = i => i < 4 ? `M206 ${at[i][1] + 17 + win[i] * 37}h34V${i % 2 ? at[i][1] - 20 + 37 : at[i][1] + 72}h34` : `M450 ${at[i][1] + 17 + win[i] * 37}h50V${i === 4 ? 409 : 446}h62`;
const league = () => {
  const p = pairs();
  $('#league').innerHTML = `<g fill="none" stroke="#ff5a1f" stroke-width="5" stroke-linejoin="round">${times(6, i => `<path class="adv" pathLength="1" d="${ln(i)}"/>`)}</g>` + p.map((m, i) => `<g transform="translate(${at[i]})" font-family="Archivo,Arial" font-size="18" font-weight="700">${m.map((t, k) => { const w = win[i] === k; return `<g class="tap" role="button" tabindex="0" data-m="${i}" data-k="${k}" aria-label="${t} wins this match"><rect y="${k * 37}" width="176" height="34" rx="6" fill="${w ? '#fff' : '#3b302d'}"/><text x="12" y="${23 + k * 37}" fill="${w ? '#0b0a0a' : '#cfc3be'}">${t}</text>${w ? `<rect x="142" y="${k * 37}" width="34" height="34" rx="6" fill="#ff5a1f"/><text x="159" y="${23 + k * 37}" text-anchor="middle">2</text>` : ''}</g>`; }).join('')}</g>`).join('') + `<text x="650" y="366" text-anchor="middle" font-family="Archivo,Arial" font-size="26" font-weight="850" fill="#fff">${p[6][win[6]]}</text>`;
  say(3, p[6][win[6]] + ' take the title. Tap any team to rewrite the bracket.');
};
demo(3, t => { win[t.dataset.m] = +t.dataset.k; league(); $('#league').querySelector(`[data-m="${t.dataset.m}"][data-k="${t.dataset.k}"]`)?.focus({ preventScroll: true }); }, () => { win[Math.random() * 7 | 0] ^= 1; league(); }); league();

/* ---------- planner ---------- */
const kinds = [
  { id: 'site', t: 'Website', big: '2 to 4 weeks', a: 2, b: 4, p: 'A marketing site that explains what you do and turns visitors into enquiries.', l: ['Custom design', 'Mobile-first and accessible', 'SEO foundations', 'Easy content editing'], i: '<rect x="3" y="5" width="28" height="24" rx="3"/><path d="M3 12h28M8 8.500h.1M12 8.500h.1"/>' },
  { id: 'store', t: 'Online store', big: '4 to 8 weeks', a: 4, b: 8, p: 'Checkout, payments and inventory your team can run without a developer.', l: ['Catalog and search', 'Secure checkout', 'Orders and stock', 'Email notifications'], i: '<path d="M6 11h22l2 18H4zM11 14V9a6 6 0 0 1 12 0v5"/>' },
  { id: 'app', t: 'Web app or system', big: '6 to 12 weeks', a: 6, b: 12, p: 'Software shaped around how you work, for teams outgrowing spreadsheets.', l: ['Requirements workshop', 'Clickable prototype', 'Frontend, API and database', 'Payments and email', 'Accounts and roles', 'Testing and documentation'], i: '<path d="M4 5h11v11H4zM19 5h11v7H19zM19 16h11v13H19zM4 20h11v9H4z"/>' },
  { id: 'game', t: 'Game', big: 'Set in your quote', a: 0, b: 0, p: 'Have a game idea? We just shipped Thronefall on Roblox. Tell us the idea and we will scope the timeline with you.', l: ['Discovery call first', 'Fixed quote and timeline'], i: '<path d="M10 10h14c5 0 8 8 7 14-1 4-5 3-7-1l-1-2H11l-1 2c-2 4-6 5-7 1-1-6 2-14 7-14zM11 13v5M8.500 15.500h5M22 15.500h.1M25 13.500h.1"/>' },
  { id: 'care', t: 'Performance and care', big: 'Month to month', a: 12, b: 12, p: 'Keep an existing site fast, secure and current, or rescue one that has fallen behind.', l: ['Speed and accessibility audits', 'Hosting and backups', 'Security updates', 'Monthly improvements'], i: '<path d="M17 3l12 5v8c0 8-6 13-12 15C11 29 5 24 5 16V8zM11 16l4.500 4.500L23 13"/>' },
];
$('#picks').innerHTML = kinds.map((k, i) => `<div class="pick"><h3><button type="button" id="k-${k.id}" data-i="${i}" aria-expanded="false" aria-controls="d-${k.id}"><svg viewBox="0 0 34 34" aria-hidden="true">${k.i}</svg><span>${k.t}</span><i aria-hidden="true"></i></button></h3><div class="more" id="d-${k.id}"><div><p>${k.p}</p><ul>${k.l.map((x, n) => `<li style="--n:${n}">${x}</li>`).join('')}</ul><a class="btn orange" href="#contact"><span>Ask for a quote</span></a></div></div></div>`).join('');
$('#f-type').innerHTML = kinds.map(k => `<option>${k.t}</option>`).join('') + '<option>Not sure yet</option>';
$('#cells').innerHTML = times(12, i => `<li style="--i:${i}">${i + 1}</li>`);
const show = k => {
  const at = kinds.indexOf(k), span = $('#span'), any = !k.a; [...$('#picks').children].forEach((e, i) => { e.classList.toggle('on', i === at); e.querySelector('button').setAttribute('aria-expanded', i === at); });
  $('#big').innerHTML = k.big.split(' ').map((w, i) => `<span><b style="--i:${i}">${w}</b></span>`).join(' ');
  span.style.setProperty('--a', any ? 0 : k.a === k.b ? 12 : k.a); span.style.setProperty('--b', any ? 12 : k.b); span.classList.toggle('any', any); span.classList.toggle('all', k.a === 12);
  span.querySelector('.tip').textContent = any ? 'We plan the weeks with you' : k.a === k.b ? 'Looked after all year' : 'Launch window'; [...$('#cells').children].forEach((e, i) => { e.className = any ? '' : i < k.a ? 'on' : i < k.b ? 'may' : ''; });
  $('#f-type').value = k.t; window.KIND = at; dispatchEvent(new Event('kind'));
};
$('#picks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(kinds[b.dataset.i]); });
show(kinds[0]);

/* ---------- crew carousel text (the 3D lives in crew3d.js) ---------- */
$('#bigs').innerHTML = CREW.map(c => `<b style="color:${c.ring};--n:${c.big.length}">${c.big}</b>`).join('');
$('#who').innerHTML = CREW.map((c, i) => `<article class="${i ? '' : 'on'}"><h3>${c.name}</h3><p>${c.role}</p><button class="btn orange" type="button" data-mate="${i}"><span>Open profile</span></button><button class="btn line trick" type="button" data-trick="${i}"><span>${['Throw some code', 'Get a high five', 'Wave the flag', 'Take a smash', 'Spill the coffee', 'Launch the rocket'][i]}</span></button></article>`).join('');
const avatar = i => { const h = (window.HEADS || [])[i]; if (!h) return '<s class="av"><svg viewBox="0 0 948 558"><use href="#mw"/></svg></s>'; const w = 34 / h[2]; return `<s class="av"><img src="${FACES[i]}" alt="" style="width:${w}px;left:${20 - h[0] * w}px;top:${21 - h[1] * w}px"></s>`; };
$('#tabs').innerHTML = CREW.map((c, i) => `<button type="button" aria-label="${c.name}"><span>${avatar(i)}<em>${c.big}</em></span></button>`).join('');

/* ---------- helmets off: the real crew, revealed as you scroll ---------- */
{
  /* x and lift in columns, size, layer; then the same for phones */
  const spots = [[0, .5, .92, 3, 0, .16, .92], [-2.02, 0, 1, 4, -1.02, 0, .96], [.84, .13, 1, 2, 1.0, 1.06, .9], [-.98, -.32, 1.03, 1, -1.0, .8, .9], [1.56, 0, .86, 4, 1.02, 0, .92], [2.26, .34, .8, 2, 0, 1.42, .84]], behind = [2, 3, 5];
  const top = (i, y, s) => (y + s * 2.05 / [.885, .8876, .8863, .766, .887, .887][i]).toFixed(3); /* where each head ends, in columns */
  const figs = $('#figs'), cast = $('#cast'), pin = $('#cpin');
  figs.innerHTML = CREW.map((c, i) => { const s = spots[i], h = (window.HEADS || [])[i];
    return `<button type="button" class="fig${behind.includes(i) ? ' back' : i ? '' : ' mid'}" data-i="${i}" aria-label="${c.name}, ${c.role}. Open profile" style="--c:${c.bg};--x1:${s[0]};--y1:${s[1]};--s1:${s[2]};--t1:${top(i, s[1], s[2])};--t2:${top(i, s[5], s[6])};--x2:${s[4]};--y2:${s[5]};--s2:${s[6]};z-index:${s[3]}"><span class="rise"><span class="bod">${h ? `<img src="${FACES[i]}" alt=""><canvas class="helm" style="--hx:${h[0]};--hy:${h[1]};--hh:${h[2]}"></canvas>` : `<canvas class="five3d" data-i="${i}"></canvas>`}</span></span></button>`; }).join('');
  $('#nms').innerHTML = CREW.map((c, i) => `<span class="nm${behind.includes(i) ? ' back' : ''}" style="--x1:${spots[i][0]};--x2:${spots[i][4]};--y2:${spots[i][5]};--t2:${top(i, spots[i][5], spots[i][6])}"><b>${c.big}</b><small>${c.role}</small></span>`).join('');
  const names = [...$('#nms').children]; figs.addEventListener('pointerover', e => { const b = e.target.closest('.fig'); names.forEach((n, i) => n.classList.toggle('hot', !!b && +b.dataset.i === i)); }); figs.addEventListener('pointerleave', () => names.forEach(n => n.classList.remove('hot')));
  const all = [...figs.children], helms = all.map(f => f.querySelector('.helm')), rises = all.map(f => f.querySelector('.rise')), order = [1, 3, 0, 2, 4, 5], sun = $('.csun');
  const cut = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));
  figs.addEventListener('click', e => { const b = e.target.closest('.fig'); if (b) openMate(+b.dataset.i, e.clientX || undefined, e.clientY || undefined); });
  if (reduce) { pin.classList.add('off'); names.forEach(f => f.classList.add('bare')); cast.classList.add('still'); }
  else {
    let on = false, at = null;
    const draw = () => {
      if (!on) return; requestAnimationFrame(draw);
      const r = cast.getBoundingClientRect(), goal = -r.top / innerHeight; at = at === null ? goal : at + (goal - at) * .16; /* 0 when the poster fills the screen */
      sun.style.transform = `translate(-50%,${(1 - cut(at, -.9, .7)) * 46}%) scale(${.7 + .3 * cut(at, -.9, .9)})`; pin.classList.toggle('off', at > .3);
      all.forEach((f, i) => {
        const n = order.indexOf(i), k = cut(at, .1 + n * .1, .55 + n * .1), up = 1 - (1 - cut(at, -.85 + n * .05, .02)) ** 2;
        rises[i].style.transform = `translate3d(0,${(1 - up) * 62}%,0)`; names[i].classList.toggle('bare', k > .22 || (!helms[i] && at > .55));
        if (helms[i]) { const s = i % 2 ? 1 : -1, w = k < .16 ? Math.sin(k * 120) * 5 : 0, z = cut(k, .14, 1); helms[i].style.transform = `translate(-50%,-50%) translate3d(${s * z * z * 60}%,${-z * z * 330}%,0) rotate(${w + s * z * 75}deg) scale(${1 + z * .35})`; helms[i].style.visibility = k < 1 ? '' : 'hidden'; }
      });
    };
    new IntersectionObserver(es => { const was = on; on = es[es.length - 1].isIntersecting; if (on && !was) { at = null; draw(); } }).observe(cast);
  }
}

/* ---------- member profiles: click an astronaut ---------- */
window.MATE = -1;
{
  const d = $('#mate'), body = $('#m-body'), port = $('#port'), helm = $('#m-helm');
  /* the portrait poster; the button swaps it for the 3D astronaut */
  const face = (suit, dir) => {
    const i = window.MATE, has = !!(window.FACES || [])[i]; window.SUIT = suit || !has; d.classList.toggle('suit', window.SUIT); helm.hidden = !has; helm.firstElementChild.textContent = suit ? 'Helmet off' : 'Helmet on';
    if (window.SUIT || reduce) return; const E = 'cubic-bezier(.16,1,.3,1)', go = (e, a, ms, delay = 0) => e && e.animate([a, {}], { duration: ms, delay, easing: E, fill: 'backwards' });
    go(port.querySelector('.p-sun'), { transform: 'translate(-50%,-50%) scale(.2)' }, 900); port.querySelectorAll('.p-bar').forEach((b, k) => go(b, { translate: `${k % 2 ? 130 : -130}% 0` }, 900, 80 + k * 70));
    port.querySelectorAll('.p-man').forEach((m, k) => go(m, { translate: `${dir * (30 + k * 26)}% 12%`, opacity: 0 }, 950, 300 - k * 90));
  };
  helm.addEventListener('click', () => { const s = !window.SUIT; face(s, 1); if (s) dispatchEvent(new CustomEvent('mate', { detail: 1 })); });
  d.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !reduce) { port.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3)); port.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3)); } }, { passive: true });
  const card = (o, own) => `<article class="proj${own ? '' : ' small'}">${o.shot || o.img ? `<div class="pic"><img src="${o.img || SHOTS[o.shot]}" alt="${o.t} screenshot"></div>` : ''}<div><h4>${o.t}</h4><small>${o.k || ''}</small>${own && o.p ? `<p>${o.p}</p>` : ''}<div class="row">${o.url ? `<a class="btn ${own ? 'orange' : 'line'}" href="${o.url}" target="_blank" rel="noopener"><span>${o.link || 'Visit'}</span></a>` : ''}${own && WORKS.includes(o) ? `<button class="btn line" type="button" data-demo="${WORKS.indexOf(o)}"><span>Play the demo</span></button>` : ''}</div></div></article>`;
  /* three or more projects: one big screen, with every project as a thumbnail under it */
  let mine = [], shown = 0; const pic = o => o.img || SHOTS[o.shot];
  const info = o => `<h4>${o.t}</h4><small>${o.k}</small><p>${o.p}</p><div class="row">${o.url ? `<a class="btn orange" href="${o.url}" target="_blank" rel="noopener"><span>${o.link || 'Visit'}</span></a>` : ''}${WORKS.includes(o) ? `<button class="btn line" type="button" data-demo="${WORKS.indexOf(o)}"><span>Play the demo</span></button>` : ''}</div>`;
  const reel = own => { mine = own; shown = 0; return `<section class="reel"><div class="rl-pic"><img src="${pic(own[0])}" alt="${own[0].t} screenshot"></div><div class="rl-txt" aria-live="polite">${info(own[0])}</div><div class="rl-thumbs" role="group" aria-label="Choose a project">${own.map((o, k) => `<button type="button" data-p="${k}" aria-pressed="${!k}" aria-label="${o.t}" style="--c2:${o.c || o.glow}"><img src="${pic(o)}" alt="" loading="lazy"><span>${o.t}</span></button>`).join('')}</div></section>`; };
  const pick = k => {
    if (k === shown || !mine[k]) return; const dir = k > shown ? 1 : -1, o = mine[k], box = body.querySelector('.rl-pic'), txt = body.querySelector('.rl-txt'), old = box.lastElementChild; shown = k;
    body.querySelectorAll('.rl-thumbs button').forEach((b, j) => b.setAttribute('aria-pressed', j === k)); d.style.setProperty('--c', o.c || CREW[window.MATE].bg); txt.innerHTML = info(o);
    const im = new Image(); im.alt = o.t + ' screenshot'; im.src = pic(o); const put = () => {
      if (shown !== k || !box.isConnected) return; box.append(im); const tidy = () => { while (box.children.length > 1 && box.firstElementChild !== im) box.firstElementChild.remove(); }; if (reduce) return tidy();
      const a = dir > 0 ? ['polygon(100% 0,140% 0,140% 100%,100% 100%)', 'polygon(-40% 0,140% 0,140% 100%,-60% 100%)'] : ['polygon(-60% 0,0 0,-20% 100%,-60% 100%)', 'polygon(-60% 0,140% 0,120% 100%,-60% 100%)'];
      im.animate([{ clipPath: a[0], transform: 'scale(1.14)' }, { clipPath: a[1], transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.65,0,.15,1)' }).onfinish = tidy; old.animate([{ transform: 'none' }, { transform: `translateX(${dir * -9}%)` }], { duration: 750, easing: 'cubic-bezier(.65,0,.15,1)' });
    }; im.decode().then(put, put);
    if (!reduce) [...txt.children].forEach((e, j) => e.animate([{ transform: `translate(${dir * 40}px,0)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: 120 + j * 55, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
  };
  const fill = (i, dir = 1) => {
    const c = CREW[i], own = (c.projects || []).map(p => typeof p === 'string' ? WORKS.find(w => w.t === p) : p).filter(Boolean), rest = WORKS.filter(w => !own.includes(w) && w.t !== 'Thronefall');
    window.MATE = i; d.style.setProperty('--c', c.bg); d.setAttribute('aria-label', c.name);
    $('#m-big').innerHTML = `<b style="--n:${c.big.length}">${c.big}</b>`;
    body.innerHTML = `<header><h2 class="plain">${c.name}</h2><p>${c.role}</p></header>
      <h3>${own.length > 2 ? own.length + ' projects by ' + c.big : 'Personal projects'}</h3>${own.length > 2 ? reel(own) : own.length ? own.map(o => card(o, true)).join('') : `<div class="empty"><svg viewBox="0 0 948 558" aria-hidden="true"><use href="#mw"/></svg><p>${c.big} has not shared a personal project here yet. This is where it lands.</p></div>`}
      <h3>Built by the team</h3><div class="team">${rest.map(o => card(o)).join('')}</div>`;
    port.innerHTML = FACES[i] ? `<i class="p-sun"></i><i class="p-bar"></i><i class="p-bar"></i><i class="p-bar"></i><i class="p-man echo"></i><i class="p-man echo two"></i><img class="p-man" src="${FACES[i]}" alt="Portrait of ${c.name}">` : ''; port.style.setProperty('--face', FACES[i] ? `url(${FACES[i]})` : 'none'); port.style.setProperty('--big', i ? 1 : .9); port.style.setProperty('--ar', [.885, .8876, .8863, .766][i] || 1); face(false, dir);
    $('#m-side').scrollTop = 0; d.scrollTop = 0; dispatchEvent(new CustomEvent('mate', { detail: dir }));
    if (!reduce) { [...body.children].forEach((e, k) => e.animate([{ transform: `translate(${dir * 70}px,0) skewX(${dir * -6}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: 140 + k * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })); $('#m-big').firstChild.animate([{ transform: `translateX(${dir * 60}vw)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }); }
  };
  let shutting = false;
  const iris = (on, x, y) => d.animate([{ clipPath: `circle(0% at ${x}px ${y}px)` }, { clipPath: `circle(150% at ${x}px ${y}px)` }], { duration: on ? 850 : 420, direction: on ? 'normal' : 'reverse', easing: 'cubic-bezier(.6,0,.2,1)' });
  let ox = innerWidth / 2, oy = innerHeight / 2;
  window.openMate = (i, x = innerWidth / 2, y = innerHeight / 2) => { if (d.open) return; ox = x; oy = y; d.showModal(); fill(i); if (!reduce) iris(true, x, y); };
  const close = () => { if (shutting) return; const end = () => { if (!d.open) return; shutting = false; window.MATE = -1; d.close(); }; if (reduce) return end(); shutting = true; iris(false, ox, oy).onfinish = end; setTimeout(end, 600); };
  const go = s => fill((window.MATE + s + CREW.length) % CREW.length, s);
  d.addEventListener('cancel', e => { e.preventDefault(); close(); }); d.addEventListener('close', () => { window.MATE = -1; });
  $('#m-shut').addEventListener('click', close); $('#m-prev').addEventListener('click', () => go(-1)); $('#m-next').addEventListener('click', () => go(1));
  d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  body.addEventListener('click', e => { const b = e.target.closest('[data-demo]'), p = e.target.closest('[data-p]'); if (b) openDemo(+b.dataset.demo); if (p) { pick(+p.dataset.p); const r = body.querySelector('.rl-pic').getBoundingClientRect(); if (r.top < 0) body.querySelector('.rl-pic').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); } });
  $('#who').addEventListener('click', e => { const b = e.target.closest('[data-mate]'); if (b) openMate(+b.dataset.mate, e.clientX || undefined, e.clientY || undefined); });
  $('#group3d').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); openMate(Math.min(5, Math.max(0, Math.round(((e.clientX - r.x) / r.width - .5) * 6.7 + 2.5))), e.clientX, e.clientY); });
}

/* ---------- process: the rocket climbs from the sea to space as you scroll ---------- */
const steps = [
  ['Discover', '1 to 3 days', 'A call about your goals, users and constraints. We agree on what gets built.', 'You get a written scope, a fixed quote and a timeline.'],
  ['Design', '1 to 2 weeks', 'Layouts and a clickable prototype to comment on before any code is written.', 'You get phone and desktop designs, revised until approved.'],
  ['Build', '2 to 8 weeks', 'Development on a private preview link, tested on real devices.', 'You get a live preview and weekly progress updates.'],
  ['Launch and support', 'Ongoing', 'We go live, hand everything over and stay available.', 'You get training, all your logins and 30 days of free fixes.'],
];
$('#steps').innerHTML = steps.map(([t, d, p, g], i) => `<li class="${i ? '' : 'on'}"><h3>${t}</h3><b>${d}</b><p>${p}</p><p>${g}</p></li>`).join('');
$('#ptabs').innerHTML = steps.map(([t]) => `<button type="button" aria-label="${t}"><span>${t}</span></button>`).join('');
if (!reduce) {
  const sec = $('#process'), pin = $('#ppin'), cv = $('#flight'), c = cv.getContext('2d'), lis = [...$('#steps').children], tabs = [...$('#ptabs').children];
  let W = 0, H = 0, seen = false, p = 0, last = 0, now = 0, puffs = [];
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), rgb = a => `rgb(${a.map(Math.round)})`, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), part = (x, a, b) => clamp((x - a) / (b - a));
  const TOP = [[74, 16, 12], [26, 7, 11], [5, 3, 5]], LOW = [[255, 126, 48], [150, 38, 12], [22, 8, 8]], shade = (K, k) => k < .5 ? mix(K[0], K[1], k * 2) : mix(K[1], K[2], k * 2 - 1);
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const stars = Array.from({ length: 170 }, () => [rnd(), rnd(), .3 + rnd() * .7, rnd() * 6]), clouds = Array.from({ length: 9 }, (_, i) => [rnd(), .25 + i * .3, .5 + rnd() * .8, rnd() < .5 ? -1 : 1]), chips = Array.from({ length: 26 }, () => [rnd(), rnd() * 2.4, .4 + rnd(), rnd() * 6]);
  const puff = (() => { const k = document.createElement('canvas'); k.width = k.height = 128; const x = k.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.4, '#ffffff70'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return k; })();
  const warm = (() => { const k = document.createElement('canvas'); k.width = k.height = 128; const x = k.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff1d0'); g.addColorStop(.25, '#ffae4ccc'); g.addColorStop(.6, '#ff4a1040'); g.addColorStop(1, '#ff4a1000'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return k; })();
  const fins = new Path2D('M-34-15l-20-17 38 7zM-34 15l-20 17 38-7z'), hull = new Path2D('M-46-16C-10-24 26-18 48 0 26 18-10 24-46 16z'), nose = new Path2D('M24-13C34-9 42-5 48 0 42 5 34 9 24 13c4-8 4-18 0-26z'), mark = new Path2D($('#mwpath').getAttribute('d'));
  const fit = () => { const d = Math.min(devicePixelRatio, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
  const hills = (y, amp, f, o, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H + 200); for (let x = 0; x <= W + 12; x += 12) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / W * f + o)) - amp * .3 * Math.sin(x / W * f * 2.7 + o * 2)); c.lineTo(W + 12, H + 200); c.fill(); };
  const round = (...k) => { const g = c.createLinearGradient(0, -20, 0, 20); k.forEach(([o, v]) => g.addColorStop(o, v)); return g; }; /* light falling across a cylinder */
  const steel = round([0, '#ffb27a'], [.12, '#fff3ea'], [.34, '#ffffff'], [.6, '#d8beb0'], [.84, '#6b3a28'], [1, '#ff7a35']), lava = round([.1, '#ffd2a8'], [.32, '#ff7a35'], [.6, '#d93c06'], [.86, '#5e1503'], [1, '#ff6a1f']), finL = c.createLinearGradient(0, -32, 0, 32); finL.addColorStop(0, '#ff8a4c'); finL.addColorStop(.45, '#c93400'); finL.addColorStop(1, '#5e1503');
  const draw = (t, dt) => {
    const slim = W / H < .9, k = p, up = k ** 1.35 * H * 3.2, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgb(shade(TOP, k))); g.addColorStop(1, rgb(shade(LOW, k))); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const [x, y, s, o] of stars) { c.globalAlpha = part(k, .12, .6) * (.5 + .5 * Math.sin(t * 1.5 + o)) * s; const l = 1.4 * s; c.fillStyle = '#ffe9da'; c.fillRect(x * W, ((y + up * .00012 * s) % 1) * H, l, l * (1 + part(k, .05, .3) * 4 * (1 - part(k, .7, 1)))); } c.globalAlpha = 1;
    /* the sun goes down behind you, the planet's edge comes into view */
    const sx = W * (slim ? .5 : .67), sun = H * .74 + up * .5; if (sun < H * 1.6) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .55; const r = H * .9; c.drawImage(warm, sx - r, sun - r, r * 2, r * 2); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#fff0cf'; c.beginPath(); c.arc(sx, sun, H * .15, 0, 7); c.fill(); }
    const land = H * .86 + up; if (land < H + 160) { hills(land - 8, H * .1, 7, 1.3, '#3a100c'); hills(land + 14, H * .05, 11, 4, '#150708'); c.fillStyle = '#0b0506'; c.fillRect(0, land + 18, W, H); c.fillStyle = '#ff9a4d55'; for (let i = 0; i < 16; i++) { const w = (150 - i * 7) * (1 + .2 * Math.sin(t * 2 + i)); c.fillRect(sx - w / 2, land + 26 + i * 9, w, 2.4); } }
    const orb = part(k, .62, 1); if (orb) { const R = Math.max(W, H) * 1.5, y = H + R - H * .2 * orb; let q = c.createRadialGradient(sx, y, R * .965, sx, y, R * 1.05); q.addColorStop(0, '#ff6a1f'); q.addColorStop(.2, '#ff5a1f90'); q.addColorStop(1, '#ff5a1f00'); c.fillStyle = q; c.beginPath(); c.arc(sx, y, R * 1.05, 0, 7); c.fill(); c.fillStyle = '#0a0405'; c.beginPath(); c.arc(sx, y, R * .985, 0, 7); c.fill(); }
    const ecl = part(k, .5, .95); if (ecl) { const r = Math.min(W, H) * .085, x = W * (slim ? .82 : .88), y = H * (.05 + .2 * ecl); c.globalAlpha = ecl; c.globalCompositeOperation = 'lighter'; c.drawImage(warm, x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#050203'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha = 1; }
    /* cloud layers rush past */
    for (const [x, y, s, d] of clouds) { const cy = H * .5 - y * H + up * (.75 + s * .3); if (cy < -300 || cy > H + 300) continue; const w = W * .7 * s, cx = x * W + d * t * 7; c.globalAlpha = .34 * (1 - part(k, .45, .75)); for (let i = 0; i < 5; i++) c.drawImage(puff, cx + (i - 2.5) * w * .22, cy + Math.sin(i * 2.2) * 26, w * .5, w * .15); } c.globalAlpha = 1;
    for (const [x, y, s, o] of chips) { const cy = -y * H + up * (.55 + s * .3); if (cy < -40 || cy > H + 40) continue; c.save(); c.translate(x * W, cy); c.rotate(t * .4 * s + o); c.transform(1, 0, -.36, 1, 0, 0); c.fillStyle = o > 3 ? '#ff5a1f' : '#ffd9c7'; c.globalAlpha = .75; c.fillRect(-9 * s, -5 * s, 18 * s, 10 * s); c.restore(); }
    /* the rocket */
    const S = Math.min(H * (slim ? .0026 : .0038), W * .0062), go = part(k, .015, .1), rx = sx + Math.sin(t * .9) * 10 * go, ry = H * ((slim ? .7 : .74) - (slim ? .3 : .27) * part(k, 0, .22) - .05 * part(k, .8, 1)) + Math.sin(t * 1.4) * 7 * go, a = -Math.PI / 2 + Math.sin(t * .7) * .05 * go + part(k, .78, 1) * .32, bx = rx - Math.cos(a) * 46 * S, by = ry - Math.sin(a) * 46 * S;
    const th = .25 + .75 * go; if (Math.random() < dt * 90 * th) puffs.push({ x: bx + (Math.random() - .5) * 14 * S, y: by, u: (Math.random() - .5) * (go < .6 ? 260 : 70), v: 130 + Math.random() * 180, l: 1, s: (9 + Math.random() * 14) * S });
    for (const f of puffs) { f.l -= dt * .85; f.x += f.u * dt; f.y += f.v * dt; f.u *= .985; const s = f.s * (1.6 - f.l); c.globalAlpha = Math.max(0, f.l) * .42; c.drawImage(f.l > .72 ? warm : puff, f.x - s, f.y - s, s * 2, s * 2); } c.globalAlpha = 1; puffs = puffs.filter(f => f.l > 0);
    c.save(); c.translate(rx, ry); c.rotate(a); c.scale(S, S); c.globalCompositeOperation = 'lighter'; const L = (46 + Math.random() * 14) * th; c.drawImage(warm, -52 - L * 1.5, -30, L * 2.1, 60); c.drawImage(warm, -50 - L, -12, L * 1.25, 24); c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#2a1712'; c.fillRect(-53, -10, 9, 20); c.fillStyle = finL; c.fill(fins); c.fillStyle = steel; c.fill(hull); c.save(); c.clip(hull); c.fillStyle = lava; c.fillRect(-46, -30, 6, 60); c.fillRect(1, -30, 1.6, 60); c.fillRect(-34, -30, 1.2, 60); c.restore(); c.fillStyle = lava; c.fill(nose); c.fillStyle = lava; c.beginPath(); c.arc(12, 0, 8.6, 0, 7); c.fill(); const wn = c.createRadialGradient(14, -3, 0, 12, 0, 7); wn.addColorStop(0, '#ffb27a'); wn.addColorStop(.3, '#7a2408'); wn.addColorStop(1, '#0b0506'); c.fillStyle = wn; c.beginPath(); c.arc(12, 0, 6.4, 0, 7); c.fill(); c.fillStyle = '#ffffffd0'; c.beginPath(); c.ellipse(14.4, -2.6, 1.6, .9, .7, 0, 7); c.fill();
    c.save(); c.translate(-19, 0); c.rotate(Math.PI / 2); c.scale(.0225, .0225); c.translate(-512, -676); c.fillStyle = '#ff5a1f'; c.fill(mark); c.restore(); c.restore();
  };
  const frame = ms => {
    requestAnimationFrame(frame); const dt = Math.min(.05, (ms - last) / 1000); last = ms; if (!seen || $('dialog[open]')) return;
    const raw = clamp(-sec.getBoundingClientRect().top / (sec.offsetHeight - pin.offsetHeight)); p += (raw - p) * (1 - Math.exp(-dt * 7)); const s = clamp((p - .06) / .94) * 4, n = Math.min(3, Math.floor(s));
    if (n !== now) { now = n; lis.forEach((l, i) => l.classList.toggle('on', i === n)); tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); }
    tabs.forEach((b, i) => b.style.setProperty('--f', clamp(s - i))); draw(ms / 1000, dt);
  };
  tabs.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: scrollY + sec.getBoundingClientRect().top + (sec.offsetHeight - pin.offsetHeight) * (.06 + .94 * (i + .5) / 4) })));
  new IntersectionObserver(([x]) => { seen = x.isIntersecting; }).observe(pin); new ResizeObserver(fit).observe(cv); fit(); requestAnimationFrame(frame);
}

/* ---------- questions ---------- */
const QA = [
  ['How is the price set?', 'You get a fixed quote after the discovery call, based on what needs to be built. You know the full price before work starts, and nothing is added without your written approval.'],
  ['Who owns the finished site?', 'You do. Once the final payment is made, the design, code and content transfer to you, along with all logins and documentation.'],
  ['Do you work with clients outside Maasin?', 'Yes. We are in the Philippines (UTC+8) and work with clients worldwide. Updates are written so you can read them on your own schedule, and calls are planned at a time that suits you.'],
  ['What happens after launch?', 'Every launch includes 30 days of free fixes. After that, book changes as you need them or choose a monthly care plan for hosting, updates and improvements.'],
];
{
  const qs = $('#qs'), say = $('#say'), booth = $('#booth'); let run = 0;
  qs.innerHTML = '<i class="slab" aria-hidden="true"></i>' + QA.map(([q], i) => `<button type="button" aria-pressed="false" data-i="${i}"><i aria-hidden="true"><b>?</b><b>!</b></i><span>${q}</span></button>`).join('');
  const btns = [...qs.querySelectorAll('button')], slab = qs.querySelector('.slab'), glide = () => { const b = btns.find(b => b.getAttribute('aria-pressed') === 'true'); slab.style.transform = `translateY(${b.offsetTop}px)`; slab.style.height = b.offsetHeight + 'px'; };
  const ask = i => {
    const mine = ++run; btns.forEach((b, k) => { b.setAttribute('aria-pressed', k === i); if (k === i) b.classList.add('told'); }); glide(); dispatchEvent(new CustomEvent('asked', { detail: i }));
    const tell = () => { if (mine !== run) return; booth.classList.remove('wait'); booth.classList.add('told'); say.innerHTML = QA[i][1].split(' ').map((w, k) => `<span style="--w:${k}">${w}</span>`).join(' '); };
    if (reduce) return tell(); booth.classList.remove('told'); booth.classList.add('wait'); setTimeout(tell, 620);
  };
  qs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(+b.dataset.i); }); new ResizeObserver(glide).observe(qs); ask(0);
  new IntersectionObserver((es, o) => { if (es[es.length - 1].isIntersecting) { o.disconnect(); if (run === 1) ask(0); } }, { threshold: .35 }).observe(booth);
}

/* ---------- motion extras ---------- */
if (!reduce) {
  /* headlines: words swing up as they enter; they are plain visible text otherwise */
  const see = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; see.unobserve(e.target); [...e.target.children].forEach((w, i) => w.animate([{ transform: 'translateY(90%) rotate(9deg) skewX(-14deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 760, delay: i * 75, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })); }), { threshold: .35 });
  document.querySelectorAll('h2:not(.plain)').forEach(h => { h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' '); see.observe(h); });
  /* buttons lean toward the pointer, demo scenes tilt */
  if (matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', e => { const b = e.target.closest?.('.btn'); if (b) { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.x - r.width / 2) * .16}px ${(e.clientY - r.y - r.height / 2) * .28}px`; b.onpointerleave = () => { b.style.translate = ''; }; } }, { passive: true });
    play.addEventListener('pointermove', e => { deck.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 9 + 'deg'); deck.style.setProperty('--rx', (.5 - e.clientY / innerHeight) * 7 + 'deg'); }, { passive: true });
  }
}
/* the ticker leans with your scroll speed */
if (!reduce) { let y = scrollY, v = 0; const tk = [...document.querySelectorAll('.tick')].map(t => t.parentNode), lean = () => { v += ((scrollY - y) - v) * .12; y = scrollY; tk.forEach(t => { t.style.setProperty('--lean', Math.max(-14, Math.min(14, v * .22)) + 'deg'); }); requestAnimationFrame(lean); }; requestAnimationFrame(lean); }

/* ---------- mini game: squash the bugs ---------- */
{
  const cv = $('#game'), c = cv.getContext('2d'), gate = $('#gate'); let stop = 0, W = 0, H = 0, bugs = [], bits = [], score = 0, combo = 0, hitAt = -9, shake = 0, left = 0, on = false, last = 0, born = 0, seen = false, best = 0;
  try { best = +localStorage.getItem('mw-bugs') || 0; } catch {}
  const fit = () => { const d = Math.min(devicePixelRatio, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
  const spawn = () => { const a = Math.random() * 6.28, gold = on && Math.random() < .09; bugs.push({ gold, x: W / 2 + Math.cos(a) * W * .56, y: H / 2 + Math.sin(a) * H * .6, a: a + 3.14 + (Math.random() - .5), v: (on ? 95 : 45) + Math.random() * 70 + score * 2.2, s: .8 + Math.random() * .5, h: gold ? '#ffe08a' : ['#ff5a1f', '#ffd9c7', '#c93400', '#ffc247'][Math.random() * 4 | 0], t: Math.random() * 9 }); };
  const bug = b => {
    c.save(); c.translate(b.x, b.y); if (b.gold) { c.shadowColor = '#ffb534'; c.shadowBlur = 34; } c.rotate(b.a); c.scale(b.s, b.s); c.lineWidth = 4; c.lineCap = 'round'; c.strokeStyle = b.h;
    for (let i = -1; i < 2; i++) for (const k of [-1, 1]) { const w = Math.sin(b.t * 16 + i * 2 + k) * 6; c.beginPath(); c.moveTo(i * 11, k * 10); c.lineTo(i * 14 + w, k * 24); c.lineTo(i * 17 + w * 1.6, k * 32); c.stroke(); }
    c.beginPath(); c.moveTo(26, -5); c.quadraticCurveTo(38, -8, 42, -16); c.moveTo(26, 5); c.quadraticCurveTo(38, 8, 42, 16); c.stroke();
    c.fillStyle = '#0b0a0a'; c.beginPath(); c.arc(22, 0, 11, 0, 7); c.fill(); c.fillStyle = b.h; c.beginPath(); c.ellipse(0, 0, 25, 18, 0, 0, 7); c.fill();
    c.fillStyle = '#ffffff50'; c.beginPath(); c.ellipse(-2, -8, 15, 5, -.1, 0, 7); c.fill();
    c.strokeStyle = '#0b0a0a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-25, 0); c.lineTo(16, 0); c.stroke(); c.fillStyle = '#0b0a0a'; for (const [x, y] of [[-9, -9], [6, -8], [-9, 9], [6, 8]]) { c.beginPath(); c.arc(x, y, 3.4, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(27, -5, 3, 0, 7); c.arc(27, 5, 3, 0, 7); c.fill(); c.restore();
  };
  const squash = b => { bugs.splice(bugs.indexOf(b), 1); const t = performance.now() / 1000; combo = t - hitAt < 1.1 ? Math.min(9, combo + 1) : 1; hitAt = t; const pts = (b.gold ? 5 : 1) * combo; score += pts; shake = b.gold ? 1 : .45; $('#g-score').textContent = score + ' points'; bits.push({ x: b.x, y: b.y, l: 1, txt: combo > 1 ? `+${pts}, ${combo} in a row` : '+' + pts }, { x: b.x, y: b.y, l: 1, ring: b.h }); for (let i = 0; i < 12; i++) { const a = i * .52; bits.push({ x: b.x, y: b.y, l: 1, u: Math.cos(a) * (90 + Math.random() * 150), w: Math.sin(a) * (90 + Math.random() * 150), h: b.h }); } };
  const near = (x, y) => bugs.map(b => [Math.hypot(b.x - x, b.y - y), b]).sort((p, q) => p[0] - q[0])[0];
  const end = () => { on = false; const rec = score > best; if (rec) { best = score; try { localStorage.setItem('mw-bugs', best); } catch {} } $('#g-msg').textContent = score ? `${score} points. ${rec ? 'That is your best yet.' : 'Your best is ' + best + '.'} Cleared for launch.` : 'The bugs won this one. Try again?'; $('#g-go').firstElementChild.textContent = 'Test again'; gate.hidden = false; };
  const frame = ms => {
    requestAnimationFrame(frame); const dt = Math.min(.05, (ms - last) / 1000); last = ms; if (!seen) return;
    if (on) { left = stop - ms / 1000; $('#g-time').textContent = Math.max(0, Math.ceil(left)) + ' s'; if (left <= 0) end(); }
    if ((born -= dt) < 0) { born = on ? Math.max(.24, .62 - score * .012) : .9; if (bugs.length < (on ? 16 : 9)) spawn(); }
    c.clearRect(0, 0, W, H); c.save(); shake = Math.max(0, shake - dt * 3); if (shake && !reduce) c.translate((Math.random() - .5) * 18 * shake, (Math.random() - .5) * 18 * shake); c.strokeStyle = '#3a2219'; c.lineWidth = 2; c.beginPath(); for (let x = -H * .36; x < W; x += 64) { c.moveTo(x + H * .364, 0); c.lineTo(x, H); } for (let y = 0; y < H; y += 64) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
    for (const b of bugs) { b.t += dt; b.a += Math.sin(b.t * 2.3) * dt * 1.6; b.x += Math.cos(b.a) * b.v * dt; b.y += Math.sin(b.a) * b.v * dt; bug(b); }
    bugs = bugs.filter(b => b.x > -W * .12 - 60 && b.x < W * 1.12 + 60 && b.y > -H * .2 - 60 && b.y < H * 1.2 + 60);
    for (const p of bits) { p.l -= dt * 1.5; if (p.txt) { c.globalAlpha = Math.max(0, p.l); c.fillStyle = '#fff'; c.font = '850 26px Archivo, Arial'; c.textAlign = 'center'; c.fillText(p.txt, p.x, p.y - (1 - p.l) * 60); c.globalAlpha = 1; } else if (p.ring) { c.globalAlpha = Math.max(0, p.l); c.strokeStyle = p.ring; c.lineWidth = 7 * Math.max(0, p.l); c.beginPath(); c.arc(p.x, p.y, 18 + (1 - p.l) * 130, 0, 7); c.stroke(); c.globalAlpha = 1; } else { p.x += p.u * dt; p.y += p.w * dt; p.w += 260 * dt; const s = Math.max(0, p.l) * 8; c.fillStyle = p.h; c.beginPath(); c.moveTo(p.x - s, p.y + s * .6); c.lineTo(p.x - s * .4, p.y - s * .6); c.lineTo(p.x + s, p.y - s * .6); c.lineTo(p.x + s * .4, p.y + s * .6); c.fill(); } }
    bits = bits.filter(p => p.l > 0); c.restore();
  };
  cv.addEventListener('pointerdown', e => { if (!on) return; const r = cv.getBoundingClientRect(), n = near(e.clientX - r.x, e.clientY - r.y); if (n && n[0] < 54) squash(n[1]); });
  cv.addEventListener('keydown', e => { if (e.key !== ' ') return; e.preventDefault(); const n = on && near(W / 2, H / 2); if (n && n[0] < W * .35) squash(n[1]); });
  $('#g-go').addEventListener('click', () => { bugs = []; bits = []; score = 0; left = 20; stop = performance.now() / 1000 + 20; born = 0; on = true; for (let i = 0; i < 7; i++) { spawn(); const b = bugs[i]; b.x = W * (.12 + Math.random() * .76); b.y = H * (.2 + Math.random() * .68); } gate.hidden = true; $('#g-score').textContent = '0 points'; combo = 0; cv.focus({ preventScroll: true }); });
  const eye = new IntersectionObserver(([x]) => { seen = x.isIntersecting; }); eye.observe(cv); const rs = new ResizeObserver(fit); rs.observe(cv); fit(); requestAnimationFrame(frame);
}

/* ---------- the launch pass fills in as you type ---------- */
{
  const pass = $('#pass'), name = $('#f-name'), type = $('#f-type'), msg = $('#f-msg'), bars = $('#p-bars');
  let goal = .2;
  const put = (el, v) => { if (el.textContent === v) return; el.textContent = v; if (!reduce) el.animate([{ transform: 'translateY(8px)', opacity: .2 }, { transform: 'none', opacity: 1 }], 260); };
  const sync = () => {
    put($('#p-name'), name.value.trim() || 'Your name'); put($('#p-type'), type.value);
    let h = 7; const s = name.value + type.value + msg.value; bars.innerHTML = times(44, i => { h = (h * 31 + (s.charCodeAt(i % (s.length || 1)) || 7) + i) % 9973; return `<i style="flex:${1 + h % 4};opacity:${h % 3 ? 1 : 0}"></i>`; });
    const ok = [!!name.value.trim(), !!msg.value.trim()]; goal = .2 + (ok[0] ? .3 : 0) + Math.min(1, msg.value.trim().length / 30) * .44; $('#ticket').classList.toggle('ready', ok[0] && ok[1]);
  };
  $('#form').addEventListener('input', sync); addEventListener('kind', () => setTimeout(sync)); sync();
  if (!reduce) {
    $('#contact').addEventListener('pointermove', e => { const r = pass.getBoundingClientRect(), k = v => Math.max(-1, Math.min(1, v)); pass.style.setProperty('--ry', -9 + k((e.clientX - r.x - r.width / 2) / 700) * 13 + 'deg'); pass.style.setProperty('--rx', k((r.y + r.height / 2 - e.clientY) / 500) * 6 + 'deg'); pass.style.setProperty('--gx', (e.clientX - r.x) / r.width * 100 + '%'); }, { passive: true });
    addEventListener('sent', () => { if (gone) return; gone = performance.now(); pass.firstElementChild.animate([{ transform: 'none' }, { transform: 'rotate(7deg) translateX(8px)', offset: .16 }, { transform: 'rotate(4deg) translateX(14px)', offset: .26 }, { transform: 'translate(46vw,-130vh) rotate(38deg)', offset: .62, easing: 'linear' }, { transform: 'translate(120px,-60px) rotate(9deg)', opacity: 0, offset: .63, easing: 'cubic-bezier(.16,1,.3,1)' }, { transform: 'none', opacity: 1 }], { duration: 2400, easing: 'cubic-bezier(.5,0,.4,1)' }); setTimeout(() => { gone = 0; at = -.1; }, 2300); });
  }
  /* the rocket along the top edge: it flies further as the form fills in */
  const cv = $('#route'), g = cv.getContext('2d'); let W = 0, H = 0, at = -.1, prev = 0, seen = false, fume = [], gone = 0;
  const fit = () => { const d = Math.min(devicePixelRatio, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); if (reduce) paint(1); }, X = u => 34 + u * (W - 68), Y = u => H * .7 - Math.sin(u * Math.PI) * H * .36 + Math.sin(u * 9) * 3, line = (a, b) => { g.beginPath(); for (let u = a; u < b; u += .012) g.lineTo(X(u), Y(u)); g.lineTo(X(b), Y(b)); g.stroke(); };
  const paint = now => {
    if (!W || !window.drawRocket) return; const dt = Math.min(.05, (now - prev) / 1000); prev = now; const t = now / 1000, to = gone ? 1.5 : goal, was = at; at = reduce ? goal : at + (to - at) * (1 - Math.exp(-dt * (gone ? 2.6 : 3.2))); const v = Math.abs(at - was) / (dt || 1), u = Math.min(1, Math.max(0, at)); g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineWidth = 4;
    g.strokeStyle = '#0b0a0a38'; g.setLineDash([1, 13]); g.lineDashOffset = -t * 10; line(0, 1); g.setLineDash([]); g.strokeStyle = '#ff5a1f'; g.lineWidth = 6; if (u > .01) line(0, u);
    for (const [k, r] of [[0, 11], [.5, 8], [1, 13]]) { const hit = at >= k - .02; g.fillStyle = hit ? '#ff5a1f' : '#fff6ee'; g.strokeStyle = '#0b0a0a'; g.lineWidth = 4; g.beginPath(); g.arc(X(k), Y(k), r + (k === 1 && goal > .9 ? Math.sin(t * 6) * 2 : 0), 0, 7); g.fill(); g.stroke(); }
    const x = X(at), y = Y(at) - 1, a = Math.atan2(Y(at + .01) - Y(at - .01), X(at + .01) - X(at - .01)) + Math.PI / 2, bob = reduce ? 0 : Math.sin(t * 2.4) * 2; if (!reduce && (v > .04 || Math.random() < .12)) fume.push({ x: x - 26, y: y + bob, r: 5 + Math.random() * 5, l: 1 }); fume = fume.filter(p => { p.l -= dt * 1.3; p.r += dt * 16; p.x -= dt * 14; if (p.l > 0) window.softPuff(g, p.l > .75 ? '#ff9a4a' : '#d8c3b8', p.x, p.y, p.r, p.l * .8); return p.l > 0; });
    window.drawRocket(g, x, y + bob, Math.min(.4, H / 300), a, reduce ? 0 : .22 + Math.min(.7, v * 2.4), '#ff5a1f');
  };
  const loop = now => { if (!seen) return; paint(now); requestAnimationFrame(loop); }; new ResizeObserver(fit).observe(cv); if (reduce) $('#form').addEventListener('input', () => paint(1)); else new IntersectionObserver(es => { const n = es[es.length - 1].isIntersecting; if (n && !seen) { seen = true; prev = performance.now(); requestAnimationFrame(loop); } seen = n; }).observe(cv); addEventListener('load', () => reduce && paint(1));
}

/* ---------- contact: composes a message, sends nothing itself ---------- */
const text = () => `Hi Maasin WebWorks,\n\n${$('#f-msg').value.trim()}\n\nProject: ${$('#f-type').value}\nFrom: ${$('#f-name').value.trim()}`;
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const a = document.createElement('a');
  a.href = `mailto:admin@maasinwebworks.com?subject=${encodeURIComponent('New project: ' + $('#f-type').value)}&body=${encodeURIComponent(text())}`;
  a.click(); dispatchEvent(new Event('sent'));
  $('#said').textContent = 'If your email app did not open, use Copy message and send it to admin@maasinwebworks.com.';
});
$('#tochat').addEventListener('click', e => {
  if (!$('#form').reportValidity()) return;
  const done = ok => { $('#said').textContent = ok ? 'Your message is copied. Paste it into the chat and press send.' : 'Messenger is open. Copy your message from the form and paste it there.'; };
  try { navigator.clipboard.writeText(text()).then(() => done(true), () => done(false)); } catch { done(false); }
  window.open(e.currentTarget.dataset.chat, '_blank', 'noopener'); dispatchEvent(new Event('sent'));
});
$('#copy').addEventListener('click', async () => {
  if (!$('#form').reportValidity()) return;
  try { await navigator.clipboard.writeText(text()); dispatchEvent(new Event('sent')); $('#said').textContent = 'Copied. Paste it into an email, WhatsApp or Messenger.'; }
  catch { $('#said').textContent = 'Your browser blocked copying. Select the text and copy it by hand.'; }
});
}

/* ---------- footer: the real time in Maasin ---------- */
{ const c = document.getElementById('clock'), tell = () => { c.textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' }); }; tell(); setInterval(tell, 15000); }
