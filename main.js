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

/* ---------- process: one website rides an assembly line through four rooms as you scroll ---------- */
const steps = [
  ['Discover', '1 to 3 days', 'A call about your goals, users and constraints. We agree on what gets built.', 'You get a written scope, a fixed quote and a timeline.'],
  ['Design', '1 to 2 weeks', 'Layouts and a clickable prototype to comment on before any code is written.', 'You get phone and desktop designs, revised until approved.'],
  ['Build', '2 to 8 weeks', 'Development on a private preview link, tested on real devices.', 'You get a live preview and weekly progress updates.'],
  ['Launch and support', 'Ongoing', 'We go live, hand everything over and stay available.', 'You get training, all your logins and 30 days of free fixes.'],
];
$('#steps').innerHTML = steps.map(([t, d, p, g]) => `<li><h3>${t}</h3><b><span>${d}</span></b><p>${p}</p><p class="get"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.500l5.500 5.500L20 6.500" fill="none" stroke="currentColor" stroke-width="4"/></svg><span>${g}</span></p></li>`).join('');
$('#ptabs').innerHTML = steps.map(([t]) => { const [a, ...r] = t.split(' '); return `<button type="button" aria-label="${t}"><span>${a}${r.length ? `<em>${r.join(' ')}</em>` : ''}</span></button>`; }).join('');
{
  const sec = $('#process'), pin = $('#ppin'), cv = $('#flight'), lis = [...$('#steps').children], tabs = [...$('#ptabs').children], TAU = 6.2832, INK = '#1b1210';
  let c = cv.getContext('2d'), W = 0, H = 0, K = 0, cx = 0, cy = 0, S = 1, slim = false, still = false;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), part = (x, a, b) => clamp((x - a) / (b - a)), ease = k => k * k * (3 - 2 * k), out = k => 1 - (1 - k) ** 3, back = k => { k -= 1; return 1 + 2.4 * k ** 3 + 1.4 * k * k; }, lerp = (a, b, k) => a + (b - a) * k;
  const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k))})`, mark = new Path2D($('#mwpath').getAttribute('d'));
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, stars = Array.from({ length: 130 }, () => [rnd(), rnd(), .4 + rnd()]), bits = Array.from({ length: 60 }, () => [rnd() * 2 - 1, rnd(), rnd(), rnd() * 6]);
  /* small drawing kit */
  const fill = (f, p) => { c.fillStyle = f; p ? c.fill(p) : c.fill(); }, box = (x, y, w, h, r, f) => { c.beginPath(); c.roundRect(x, y, w, h, r); fill(f); }, dot = (x, y, r, f) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fill(f); };
  const line = (pts, col, w, dash) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.stroke(); if (dash) c.setLineDash([]); };
  const at = (x, y, a, s, f) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (s !== 1) c.scale(s, s); f(); c.restore(); }, word = (t, x, y, px, col, al = 'center') => { c.font = `780 ${px}px Archivo,Arial`; c.textAlign = al; c.fillStyle = col; c.fillText(t, x, y); };
  const grad = (y0, y1, ...st) => { const g = c.createLinearGradient(0, y0, 0, y1); st.forEach(([o, v]) => g.addColorStop(o, v)); return g; }, halo = (x, y, r, a, b) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const logo = (x, y, w, col) => at(x, y, 0, w / 948, () => { c.translate(-512, -676); fill(col, mark); });
  /* part of a line, for things that draw themselves */
  const trace = (pts, k, col, w) => { if (k <= 0) return pts[0]; let L = 0; const seg = pts.slice(1).map((p, i) => { const d = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]); L += d; return d; }); let left = L * k, r = [pts[0]]; for (let i = 0; i < seg.length; i++) { const f = Math.min(1, left / (seg[i] || 1)); r.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); left -= seg[i]; if (left <= 0) break; } line(r, col, w); return r[r.length - 1]; };
  /* an astronaut, standing on 0,0. arms are angles from the shoulder: 0 points right, -1.57 up */
  const guy = (x, y, s, o) => at(x, y, o.lean || 0, s, () => {
    const b = Math.sin(o.t * 2.4 + x) * 1.5, f = o.flip ? -1 : 1; c.scale(f, 1); if (!o.fly) { c.beginPath(); c.ellipse(0, 2, 40, 7, 0, 0, TAU); fill('#0003'); }
    box(-25, -46, 21, 40, 8, '#e6d8ce'); box(4, -46, 21, 40, 8, '#fff'); box(-29, -15, 27, 15, 6, INK); box(3, -15, 27, 15, 6, INK); box(-42, -100 + b, 24, 54, 9, '#c9b5a8');
    const arm = (sx, a, front) => { const [q, e = 0] = a, ex = sx + Math.cos(q) * 24, ey = -88 + b + Math.sin(q) * 24, hx = ex + Math.cos(q + e) * 24, hy = ey + Math.sin(q + e) * 24; line([[sx, -88 + b], [ex, ey], [hx, hy]], front ? '#fff' : '#e0d0c5', 17); dot(hx, hy, 10, o.c); return [hx, hy]; };
    const h1 = arm(-16, o.a, 0); o.back?.(h1); box(-28, -104 + b, 56, 64, 16, '#fff'); box(-28, -62 + b, 56, 9, 0, o.c); c.save(); c.scale(f, 1); logo(2 * f, -78 + b, 26, o.c === '#fff' ? INK : o.c); c.restore();
    dot(0, -134 + b, 37, '#fff'); c.beginPath(); c.arc(0, -134 + b, 37, .5, 2.2); c.lineWidth = 7; c.strokeStyle = '#e0cfc3'; c.stroke(); box(-41, -146 + b, 11, 24, 4, o.c); box(31, -146 + b, 9, 24, 4, o.c); box(-20, -157 + b, 53, 42, 19, INK); c.beginPath(); c.arc(4, -136 + b, 15, 3.4, 4.5); c.strokeStyle = '#ffb27a'; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
    o.hat?.(b); const h2 = arm(16, o.b, 1); o.tool?.(h2);
  });
  window.drawGuy = (g, x, y, k, o) => { const old = c; c = g; guy(x, y, k, o); c = old; }; /* the bug game borrows our astronaut */
  const bubble = (x, y, w, h, k, f, inner, side = -1) => { if (k <= 0) return; at(x, y, 0, back(k), () => { c.beginPath(); c.roundRect(-w / 2, -h - 18, w, h, 16); fill(f); c.beginPath(); c.moveTo(side * 6, -20); c.lineTo(side * 22, 4); c.lineTo(side * 32, -20); fill(f); inner(); }); };
  const stamp = (k, label, col, x = 92, y = 62) => { if (k <= 0) return; const q = part(k, 0, .45), r = part(k, .4, 1); if (r > 0 && r < 1) { c.globalAlpha = 1 - r; c.beginPath(); c.arc(x, y, 60 + out(r) * 130, 0, TAU); c.strokeStyle = col; c.lineWidth = 9 * (1 - r); c.stroke(); } c.globalAlpha = Math.min(1, q * 2); at(x, y, -.2, lerp(2.6, 1, q * q), () => { c.font = '850 42px Archivo,Arial'; const w = c.measureText(label).width + 50; c.transform(1, 0, -.3, 1, 0, 0); box(-w / 2, -36, w, 70, 10, col); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.roundRect(-w / 2 + 7, -29, w - 14, 56, 6); c.stroke(); word(label, 0, 14, 42, '#fff'); }); c.globalAlpha = 1; };

  /* the website that travels down the line: the same blocks as a sketch, a wireframe, bricks and a finished page */
  const BL = [['nav', -205, -108, 410, 18], ['bar', -205, -78, 196, 25], ['bar', -205, -45, 158, 25], ['pic', 12, -78, 193, 124], ['txt', -205, -8, 184, 9], ['txt', -205, 8, 150, 9], ['btn', -205, 26, 92, 25], ['c1', -205, 64, 128, 66], ['c2', -64, 64, 128, 66], ['c3', 77, 64, 128, 66]], TINT = { c1: '#1fd0c0', c2: '#ffc247', c3: '#ff8a5c' };
  const block = ([k, x, y, w, h]) => {
    if (k === 'nav') { logo(x + 17, y + 9, 30, '#ff5a1f'); for (let i = 0; i < 3; i++) box(x + 246 + i * 40, y + 5, 28, 7, 3, '#b9a398'); box(x + 370, y, 40, 17, 5, INK); }
    else if (k === 'bar') box(x, y, w, h, 5, INK); else if (k === 'txt') box(x, y, w, h, 4, '#b9a398'); else if (k === 'btn') { box(x, y, w, h, 7, '#ff5a1f'); box(x + 20, y + 9, w - 40, 7, 3, '#fff'); }
    else if (k === 'pic') { c.save(); c.beginPath(); c.roundRect(x, y, w, h, 9); c.clip(); c.fillStyle = grad(y, y + h, [0, '#ff5a1f'], [1, '#ffc56b']); c.fillRect(x, y, w, h); dot(x + w * .62, y + h * .5, 25, '#fff1cf'); c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + h * .74); c.quadraticCurveTo(x + w * .26, y + h * .34, x + w * .5, y + h * .74); c.quadraticCurveTo(x + w * .74, y + h * .5, x + w, y + h * .7); c.lineTo(x + w, y + h); fill('#8f2408'); c.fillStyle = '#4a1206'; c.fillRect(x, y + h * .82, w, h); c.restore(); }
    else { box(x, y, w, h, 8, '#fff'); box(x + 8, y + 8, 42, h - 16, 6, TINT[k]); box(x + 60, y + 14, 54, 9, 4, INK); box(x + 60, y + 31, 44, 6, 3, '#b9a398'); box(x + 60, y + 43, 50, 6, 3, '#b9a398'); }
  };
  const frame = (body, bar, dots = 1) => { box(-222, -140, 456, 296, 18, '#0000002e'); box(-230, -150, 460, 300, 18, bar); box(-222, -120, 444, 262, 10, body); if (dots) ['#ff5a1f', '#ffc247', '#1fd0c0'].forEach((k, i) => dot(-206 + i * 17, -135, 5, k)); };
  const stand = (a, b) => { line([[-120, 140], [-150, 196]], a, 13); line([[120, 140], [150, 196]], a, 13); box(-190, 186, 380, 20, 8, b); };
  const page = () => { frame('#fff6ee', INK); box(-120, -143, 240, 15, 7, '#4a3a36'); BL.forEach(block); };

  /* floor and conveyor, shared by every room */
  const belt = (ox, top, side, roll) => { const y = 205 * S + cy, h = 34 * S; c.fillStyle = top; c.fillRect(0, y, W, H - y); c.fillStyle = '#0002'; c.fillRect(0, y + h, W, 8 * S); c.fillStyle = side; c.fillRect(0, y, W, h); c.fillStyle = '#ffffff30'; c.fillRect(0, y, W, 4 * S); const g = 74 * S, o = ((ox + cx) % g + g) % g; for (let x = o - g; x < W + g; x += g) { dot(x, y + h / 2, 11 * S, roll); at(x, y + h / 2, ox / (11 * S), 1, () => { c.fillStyle = side; c.fillRect(-8 * S, -1.5 * S, 16 * S, 3 * S); }); } };
  const unit = (dx, f) => { c.save(); c.translate(cx + dx, cy); c.scale(S, S); f(); c.restore(); };

  const ROOM = [
    /* Discover: the idea is talked through and sketched on paper */
    (ox, q, t) => {
      c.fillStyle = grad(0, H, [0, '#ffdca6'], [1, '#ffeccf']); c.fillRect(0, 0, W, H); const g = 34 * S, o = ox * .6 % g; c.fillStyle = '#c9742c40'; for (let y = g / 2; y < cy + 205 * S; y += g) for (let x = o - g; x < W + g; x += g) c.fillRect(x, y, 3 * S, 3 * S);
      unit(ox * .7, () => { dot(0, -10, 292, '#ffb347'); dot(0, -10, 236, '#ffc56b');
        if (slim && !still && H < 760) return; /* case board: facts joined by a thread; short phones need the room for the title */
        const P = [[-292, -150], [-150, -226], [120, -232], [288, -160], [292, 20]]; trace(P.map(([x, y]) => [x, y - 24]), part(q, .05, .7), '#d93c06', 4); P.forEach(([x, y], i) => { const k = part(q, i * .11, i * .11 + .16) * .999; if (k > 0) at(x, y, [-.12, .08, -.06, .1, -.08][i], back(k), () => { box(-34, -26, 74, 62, 5, '#0002'); box(-38, -32, 76, 64, 5, '#fff'); box(-31, -25, 62, 50, 3, ['#1fd0c0', '#ff8a5c', '#ffd06b', '#ff5a1f', '#1fd0c0'][i]);
          c.strokeStyle = c.fillStyle = INK; if (i === 0) { dot(0, -8, 9, INK); c.beginPath(); c.arc(0, 22, 18, 3.14, 0); c.fill(); } else if (i === 1) { line([[-18, -10], [-12, -10], [-6, 10], [14, 10], [19, -4], [-9, -4]], INK, 5); dot(-3, 18, 4, INK); dot(11, 18, 4, INK); } else if (i === 2) { c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.lineWidth = 5; c.stroke(); line([[0, -9], [0, 1], [8, 5]], INK, 4); } else if (i === 3) { dot(0, -6, 13, '#fff'); c.beginPath(); c.moveTo(-12, -1); c.lineTo(0, 20); c.lineTo(12, -1); fill('#fff'); dot(0, -6, 5, INK); } else { [10, 20, 32].forEach((h, j) => box(-20 + j * 14, 18 - h, 10, h, 2, INK)); } dot(0, -28, 6, '#d93c06'); }); }); });
      belt(ox, '#ffb866', '#a8480f', '#ffd9a8');
      unit(0, () => { stand('#8a3a0c', '#6a2a08'); box(-222, -140, 456, 296, 6, '#7a34082e'); box(-230, -150, 460, 300, 6, '#fffdf8'); for (let i = 0; i < 12; i++) { dot(-204 + i * 37, -134, 6, '#e6c9a6'); line([[-204 + i * 37, -156], [-204 + i * 37, -136]], '#6a2a08', 4); }
        c.fillStyle = '#ffdcb4'; for (let y = -104; y < 145; y += 22) c.fillRect(-222, y, 444, 1.5); let tip = null, n = BL.length + 2; const pen = (i, pts, w = 4) => { const k = part(q * 1.28, i / n, (i + 1) / n); if (k > 0) { const e = trace(pts, k, '#3a2a26', w); if (k < 1) tip = e; } }, j = (v, i) => v + Math.sin(i * 7.3 + v) * 3;
        BL.forEach(([k, x, y, w, h], i) => { if (k === 'txt') pen(i, Array.from({ length: 15 }, (_, a) => [x + w * a / 14, y + 5 + (a % 2 ? -3 : 3)]), 3); else if (k === 'bar') pen(i, Array.from({ length: 20 }, (_, a) => [x + w * a / 19, y + (a % 2 ? 2 : h - 2)]), 4); else pen(i, [[j(x, 1), j(y, 2)], [j(x + w, 3), j(y, 4)], [j(x + w, 5), j(y + h, 6)], [j(x, 7), j(y + h, 8)], [j(x, 1), j(y - 3, 2)]]); });
        pen(10, [[16, 40], [60, -14], [86, 14], [128, -34], [200, 38]], 5); pen(11, Array.from({ length: 24 }, (_, a) => [142 + Math.cos(a / 22 * TAU) * 17, -46 + Math.sin(a / 22 * TAU) * 17]), 5);
        [['Goals', '#ffc247', -226, -92, -.1], ['Users', '#1fd0c0', 226, 74, .07], ['Budget', '#ff8a5c', 246, 150, -.08]].forEach(([w, f, x, y, a], i) => { const k = out(part(q, .3 + i * .14, .48 + i * .14)); if (k) at(lerp(x * 2.6, x, k), lerp(-300, y, k), a + (1 - k) * 3, 1, () => { box(-36, -30, 82, 74, 3, '#0002'); box(-41, -36, 82, 74, 3, f); word(w, 0, 7, 21, INK); }); });
        stamp(part(q, .8, 1), 'Agreed', '#d93c06'); if (tip) at(tip[0], tip[1], .62 + Math.sin(t * 22) * .05, 1, () => { c.beginPath(); c.moveTo(0, 0); c.lineTo(-11, -30); c.lineTo(11, -30); fill('#f2cfa6'); c.beginPath(); c.moveTo(0, 0); c.lineTo(-4, -11); c.lineTo(4, -11); fill(INK); box(-11, -150, 22, 121, 0, '#ff5a1f'); box(-4, -150, 8, 121, 0, '#ff8a5c'); box(-11, -164, 22, 15, 0, '#d8c8bf'); box(-11, -184, 22, 22, 7, '#ffb0a0'); }); });
      unit(ox, () => { guy(slim ? -248 : -300, 205, slim ? .86 : .98, { t, c: '#ff5a1f', a: [2.2], b: [.3, -2.1], tool: ([x, y]) => at(x + 2, y - 8, .15, 1, () => { box(-9, -24, 19, 38, 5, INK); box(-6, -19, 13, 26, 2, '#1fd0c0'); }) }); bubble(slim ? -232 : -262, slim ? 34 : 14, 116, 50, part(q, .02, .1), '#fff', () => { for (let i = 0; i < 9; i++) { const h = 6 + Math.abs(Math.sin(t * 7 + i * 1.3)) * 22; box(-47 + i * 11, -43 - h / 2, 6, h, 3, i % 3 ? '#ff5a1f' : INK); } }); });
    },
    /* Design: a blueprint that fills with colour */
    (ox, q, t) => {
      c.fillStyle = grad(0, H, [0, '#07303c'], [1, '#0e5a60']); c.fillRect(0, 0, W, H); const g = 30 * S, o = ox * .6 % (g * 5); for (let i = -5, x = o - g * 5; x < W + g; x += g, i++) { c.fillStyle = (i + 5) % 5 ? '#7ff0e414' : '#7ff0e434'; c.fillRect(x, 0, 1.4, H); } for (let i = 0, y = 0; y < H; y += g, i++) { c.fillStyle = i % 5 ? '#7ff0e414' : '#7ff0e434'; c.fillRect(0, y, W, 1.4); }
      unit(ox * .7, () => { const L = '#7ff0e4'; c.lineWidth = 2; c.strokeStyle = '#7ff0e480'; for (const r of [292, 244]) { c.beginPath(); c.arc(0, -10, r, 0, TAU); c.stroke(); } line([[-330, -10], [330, -10]], '#7ff0e450', 2, [12, 8]); line([[0, -330], [0, 220]], '#7ff0e450', 2, [12, 8]); const a = -2.5 + ease(q) * 2.1; c.beginPath(); c.arc(0, -10, 292, -2.5, a); c.strokeStyle = '#ffc247'; c.lineWidth = 6; c.stroke();
        /* the compass that draws the arc */
        const hx = Math.cos(a) * 292, hy = -10 + Math.sin(a) * 292, mx = hx * .5 - Math.sin(a) * -120 * .2, my = -330; line([[hx, hy], [hx * .62, hy - 74]], '#d8efe9', 9); line([[hx * .62, hy - 74], [hx * .3, hy + 6]], '#a9cfc9', 9); dot(hx * .62, hy - 78, 13, '#ffc247'); dot(hx, hy, 6, '#ffc247'); });
      belt(ox, '#0a4149', '#052a31', '#1fd0c0');
      unit(0, () => { stand('#052a31', '#031c21'); frame('#0b4a55', '#052a31', 0); c.strokeStyle = '#7ff0e4'; c.lineWidth = 3; c.beginPath(); c.roundRect(-230, -150, 460, 300, 18); c.stroke(); line([[-222, -120], [222, -120]], '#7ff0e4', 2);
        const sweep = part(q, .22, .8), X = lerp(-240, 240, ease(sweep)); BL.forEach(([k, x, y, w, h]) => { c.strokeStyle = '#7ff0e4'; c.lineWidth = 2; c.setLineDash([7, 5]); c.beginPath(); c.roundRect(x, y, w, h, 5); c.stroke(); c.setLineDash([]); if (k === 'pic' || k[0] === 'c') { line([[x + 6, y + 6], [x + w - 6, y + h - 6]], '#7ff0e470', 1.5); line([[x + w - 6, y + 6], [x + 6, y + h - 6]], '#7ff0e470', 1.5); } });
        if (sweep) { c.save(); c.beginPath(); c.moveTo(-260, -170); c.lineTo(X + 54, -170); c.lineTo(X - 54, 170); c.lineTo(-260, 170); c.clip(); page(); c.restore(); if (sweep < 1) { line([[X + 54, -170], [X - 54, 170]], '#fff', 7); line([[X + 54, -170], [X - 54, 170]], '#ffc247', 3); } }
        /* measurements */
        const m = out(part(q, 0, .16)), D = (x0, y0, x1, y1) => { line([[x0, y0], [x1, y1]], '#ffc247', 2.5); const v = x0 === x1; for (const [x, y] of [[x0, y0], [x1, y1]]) line(v ? [[x - 8, y], [x + 8, y]] : [[x, y - 8], [x, y + 8]], '#ffc247', 2.5); }; D(-230 * m, -178, 230 * m, -178); box(-36, -192, 72, 26, 6, '#ffc247'); word(Math.round(1440 * m), 0, -173, 18, INK); D(-256, -150 * m, -256, 150 * m);
        /* the phone version, checked beside the desktop one */
        const f = back(part(q, .3, .46)); if (f > 0) at(238, 62, .05, Math.max(0, f), () => { box(-46, -86, 104, 186, 17, '#0003'); box(-52, -94, 104, 186, 17, INK); box(-45, -86, 90, 170, 11, '#fff6ee'); logo(-26, -72, 24, '#ff5a1f'); at(0, 0, 0, 1, () => { c.save(); c.beginPath(); c.roundRect(-38, -56, 76, 54, 6); c.clip(); c.fillStyle = grad(-56, -2, [0, '#ff5a1f'], [1, '#ffc56b']); c.fillRect(-38, -56, 76, 54); dot(10, -26, 11, '#fff1cf'); c.fillStyle = '#8f2408'; c.fillRect(-38, -17, 76, 20); c.restore(); }); box(-38, 7, 70, 10, 3, INK); box(-38, 21, 50, 10, 3, INK); box(-38, 39, 44, 15, 4, '#ff5a1f'); box(-38, 62, 36, 16, 4, '#1fd0c0'); box(2, 62, 36, 16, 4, '#ffc247'); });
        /* comments and the cursor that answers them */
        [[-120, -64, .36, 'Love this'], [-10, 96, .56, 'Bigger?']].forEach(([x, y, s, w]) => bubble(x, y, 104, 34, part(q, s, s + .08), '#fff', () => word(w, 0, -29, 18, INK))); const k = part(q, .5, .72), px = lerp(-190, -40, ease(k)) + Math.sin(t * 1.7) * 5, py = lerp(120, 112, k) - Math.sin(k * 3.14) * 90 + Math.cos(t * 2.1) * 4; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 8, py + 44); c.lineTo(px + 19, py + 32); c.lineTo(px + 35, py + 33); c.closePath(); fill('#ff5a1f'); c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineJoin = 'round'; c.stroke();
        stamp(part(q, .84, 1), 'Approved', '#0f8f84', 40, 74); });
      unit(ox, () => { ['#ff5a1f', '#ffc247', '#1fd0c0', '#fff6ee', '#c49bff'].forEach((f, i) => at(-262, 196, -1.25 + i * .3 * out(part(q, .08, .3)), 1, () => { box(-15, -112, 30, 112, 5, f); dot(0, -10, 3, INK); })); guy(slim ? -254 : -316, 205, slim ? .82 : .94, { t, c: '#ffc247', a: [2.1], b: [-.5 + Math.sin(t * 2) * .12, -.6], tool: ([x, y]) => at(x, y, .5, 1, () => { box(-5, -66, 10, 92, 4, '#e0a050'); box(-9, -84, 18, 20, 3, '#d8c8bf'); c.beginPath(); c.moveTo(-9, -84); c.quadraticCurveTo(-13, -108, 0, -124); c.quadraticCurveTo(13, -108, 9, -84); fill('#ff5a1f'); }) }); });
    },
    /* Build: robot arms set the real blocks */
    (ox, q, t) => {
      c.fillStyle = grad(0, H, [0, '#ff4d12'], [1, '#ff7a35']); c.fillRect(0, 0, W, H); const g = 190 * S, o = ox * .5 % g, base = cy + 205 * S; for (let x = o - g; x < W + g; x += g) { c.fillStyle = '#e63f08'; c.fillRect(x, 0, 16 * S, base); c.fillStyle = '#ffa05c'; for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { c.beginPath(); c.roundRect(x + (42 + k * 58) * S, cy + (-310 + r * 74) * S, 48 * S, 62 * S, 6 * S); c.fill(); } }
      const gear = (x, y, r, n, a, f, hole) => at(x, y, a, 1, () => { c.beginPath(); for (let i = 0; i < n * 4; i++) { const w = i / (n * 4) * TAU, R = i % 4 < 2 ? r : r * .82; c.lineTo(Math.cos(w) * R, Math.sin(w) * R); } fill(f); dot(0, 0, r * .5, hole); for (let i = 0; i < 5; i++) at(0, 0, i / 5 * TAU, 1, () => box(-r * .07, 0, r * .14, r * .62, 0, f)); dot(0, 0, r * .16, hole); });
      const turn = q * 5 + t * .25; unit(ox * .7, () => { gear(-20, -20, 262, 22, turn * .4, '#d93c06', '#ff5a1f'); gear(258, 118, 104, 11, -turn * .95, '#b82e00', '#ff5a1f'); gear(-280, -176, 82, 9, -turn * 1.15, '#b82e00', '#ff5a1f'); });
      belt(ox, '#ff8a45', INK, '#ffc247');
      const n = BL.length, z = part(q, .02, .72) * n, cur = Math.min(n - 1, Math.floor(z)), k = z >= n ? 1 : z - cur, tg = [0, 1].map(s => { const i = cur - ((cur + s) % 2), b = BL[Math.max(0, i)], w = i === cur ? out(part(k, 0, .72)) : 1; const rest = [s ? 250 : -250, -240], done = [b[1] + b[3] / 2, b[2] + b[4] / 2]; const m = i < 0 ? 0 : i === cur ? w : 1 - ease(part(k, .1, .8)); return z >= n ? rest : [lerp(rest[0], done[0], m), lerp(rest[1], done[1], m), i === cur && k < .8]; });
      unit(0, () => { stand('#4a1a0c', INK); frame('#fff6ee', INK); box(-120, -143, 240, 15, 7, '#4a3a36'); BL.forEach(([, x, y, w, h], i) => { c.strokeStyle = '#e0c8b8'; c.lineWidth = 2; c.setLineDash([6, 5]); c.beginPath(); c.roundRect(x, y, w, h, 5); c.stroke(); c.setLineDash([]); if (i < cur || z >= n) block(BL[i]); }); });
      /* arms hang from a rail and hold the block they carry */
      unit(ox, () => { const top = -cy / S - 10; box(-420, top + 10, 1200, 26, 0, INK); [0, 1].forEach(s => { const [x, y, hold] = tg[s], bx = s ? 200 : -200, by = Math.max(top + 40, -330), dx = x - bx, dy = y - 26 - by, d = Math.min(Math.hypot(dx, dy), 438), a = Math.atan2(dy, dx), L = 220, e = Math.acos(clamp(d / 2 / L)) * (s ? -1 : 1), jx = bx + Math.cos(a + e) * L, jy = by + Math.sin(a + e) * L, ex = bx + Math.cos(a) * d, ey = by + Math.sin(a) * d; box(bx - 34, top + 20, 68, by - top - 10, 8, INK); line([[bx, by], [jx, jy]], '#0002', 34); line([[bx, by], [jx, jy]], '#ffc247', 28); line([[jx, jy], [ex, ey]], '#ffd980', 20); dot(bx, by, 23, INK); dot(bx, by, 9, '#fff'); dot(jx, jy, 19, INK); dot(jx, jy, 7, '#fff'); box(ex - 20, ey - 8, 40, 18, 5, INK); line([[ex - 16, ey + 8], [ex - 18, ey + 24]], INK, 7); line([[ex + 16, ey + 8], [ex + 18, ey + 24]], INK, 7);
        if (hold) { const b = BL[cur]; at(x - b[1] - b[3] / 2, y - b[2] - b[4] / 2, 0, 1, () => block(b)); } }); });
      unit(0, () => { const hit = part(k, .66, 1); if (z < n && hit > 0 && hit < 1) { const b = BL[cur], x = b[1] + b[3] / 2, y = b[2] + b[4] / 2; halo(x, y, 90, `rgba(255,240,190,${.9 * (1 - hit)})`, 'rgba(255,200,90,0)'); for (let i = 0; i < 16; i++) { const a = bits[i][3], r = out(hit) * (50 + bits[i][1] * 90); line([[x + Math.cos(a) * r, y + Math.sin(a) * r + hit * hit * 40], [x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2 + hit * hit * 46]], i % 2 ? '#fff' : '#ffe27a', 4 * (1 - hit)); } }
        /* checks on a real phone and laptop */
        [[238, 150, .74], [-238, 158, .8]].forEach(([x, y, s], i) => { const f = part(q, s - .1, s); if (f > 0) at(x, y, 0, Math.max(0, back(f)), () => { if (i) { box(-52, -40, 104, 68, 8, INK); box(-45, -33, 90, 54, 4, '#fff6ee'); box(-64, 28, 128, 11, 5, '#4a3a36'); } else { box(-30, -58, 60, 104, 10, INK); box(-25, -51, 50, 90, 6, '#fff6ee'); } dot(0, -6, 20, '#0f9f6a'); trace([[-9, -6], [-2, 2], [11, -13]], part(q, s, s + .06), '#fff', 6); }); }); stamp(part(q, .84, 1), 'Tested', '#0f8f84', 40, 74); });
      unit(ox, () => guy(slim ? -254 : -318, 205, slim ? .82 : .94, { t, c: '#ffc247', a: [2.3], b: [-.9 + Math.sin(t * 5) * .14, .5], hat: b => { c.beginPath(); c.arc(0, -146 + b, 40, 3.14, 0); fill('#ffc247'); box(-44, -150 + b, 96, 10, 5, '#e09a10'); box(-6, -189 + b, 12, 40, 4, '#e09a10'); }, tool: ([x, y]) => at(x, y, .5, 1, () => { box(-5, -44, 10, 60, 4, '#d8e0e4'); c.beginPath(); c.arc(0, -54, 15, -.9, 4.05); c.strokeStyle = '#d8e0e4'; c.lineWidth = 9; c.lineCap = 'butt'; c.stroke(); }) }));
    },
    /* Launch: boosters on, off it goes, and one of us stays outside to look after it */
    (ox, q, t) => {
      const fly = part(q, .3, 1), up = ease(fly) * H * 1.7, h = ease(fly); c.fillStyle = grad(0, H, [0, mix([58, 16, 60], [6, 4, 18], h)], [.55, mix([190, 50, 60], [20, 10, 40], h)], [1, mix([255, 150, 74], [70, 22, 60], h)]); c.fillRect(0, 0, W, H);
      for (const [x, y, s] of stars) { c.globalAlpha = (.15 + h) * (.5 + .5 * Math.sin(t * 2 + x * 40)); c.fillStyle = '#fff'; const v = 2.2 * s; c.fillRect(x * W, (y * H + up * .1 * s) % H, v, v * (1 + 12 * Math.sin(fly * 3.14))); } c.globalAlpha = 1;
      const far = ox * .5; unit(far, () => { const y = up / S * .5; dot(-20, 40 + y, 250, '#ff8a3c40'); dot(-20, 40 + y, 190, '#ffb45e'); dot(-20, 40 + y, 150, '#ffe0a0'); });
      const e = cy + 205 * S + up; c.save(); c.beginPath(); c.moveTo(-20, H + up + 20); for (let x = -20; x <= W + 20; x += 16) { const v = (x - far * 1.3) / S; c.lineTo(x, e - (78 + 40 * Math.sin(v * .0085) + 20 * Math.sin(v * .021 + 1)) * S); } c.lineTo(W + 20, H + up + 20); fill('#6a1a3c'); c.restore();
      for (const [px, k] of [[-330, 1], [-396, .72], [318, .9]]) unit(ox, () => at(px, 205 + up / S, 0, k, () => { c.beginPath(); c.moveTo(-9, 0); c.quadraticCurveTo(2, -120, 22, -210); c.lineTo(32, -208); c.quadraticCurveTo(14, -110, 11, 0); fill('#2a0c1c'); for (let i = 0; i < 6; i++) { const a = 2.9 + i / 5 * 3.6 + Math.sin(t * 1.4 + i) * .04; c.beginPath(); c.moveTo(27, -208); c.quadraticCurveTo(27 + Math.cos(a) * 52, -218 + Math.sin(a) * 62, 27 + Math.cos(a) * 104, -196 + Math.sin(a) * 40); c.quadraticCurveTo(27 + Math.cos(a) * 46, -205 + Math.sin(a) * 34, 27, -208); fill('#2a0c1c'); } }));
      const y0 = cy + 205 * S; c.save(); c.translate(0, up); if (up < H) belt(ox, '#2a0f24', '#160712', '#ff5a1f'); c.restore();
      if (h > .55) { const k = part(h, .55, 1), R = W * 1.3; c.globalAlpha = k; const yy = H + R - H * .2 * k; halo(cx, yy, R * 1.06, '#ff7a3c', '#ff7a3c00'); dot(cx, yy, R, '#1c0a22'); c.globalAlpha = 1; }
      for (let i = 0; i < 6; i++) { const y = -H * .25 - i * H * .22 + up * 1.15; if (y > -200 && y < H + 200) { c.globalAlpha = .82; at(((bits[i][1] * 1.3 - .1) * W) + ox * .8, y, 0, S * (1 + bits[i][2]), () => { for (const [a, b, r] of [[-80, 8, 34], [-36, -12, 48], [18, -18, 56], [70, 4, 38]]) dot(a, b, r, i % 2 ? '#ffb08a' : '#ffd9c2'); box(-112, 6, 220, 36, 18, i % 2 ? '#ffb08a' : '#ffd9c2'); }); c.globalAlpha = 1; } }
      const hot = part(q, .14, .3), jit = hot * (1 - h * .8) * 3, tilt = Math.sin(t * 1.1) * .025 * fly; if (hot) for (let i = 0; i < 26; i++) { const a = (t * .8 + bits[i][1]) % 1, sd = bits[i][0]; c.globalAlpha = (1 - a) * .8 * hot * (1 - part(fly, .25, .6)); dot(cx + (Math.sign(sd) * 150 + sd * 330 * a) * S, y0 + up - 14 * S - a * 40 * S, (26 + a * 70) * S, i % 3 ? '#ffe3d0' : '#ffb27a'); } c.globalAlpha = 1;
      unit(Math.sin(t * 61) * jit, () => { c.translate(0, -part(fly, 0, .25) * 14 + Math.sin(t * 1.9) * 7 * fly); c.rotate(tilt);
        for (const s of [-1, 1]) { const L = (50 + Math.sin(t * 47 + s) * 9 + 62 * fly) * hot; if (L > 2) { halo(s * 238, 182 + L * .3, 100, '#ff9a3c90', '#ff9a3c00'); [[23, L, '#ff5a1f'], [16, L * .78, '#ffc247'], [8, L * .5, '#fff']].forEach(([w, l, f]) => { c.beginPath(); c.moveTo(s * 238 - w, 164); c.quadraticCurveTo(s * 238 - w, 164 + l * .5, s * 238, 164 + l); c.quadraticCurveTo(s * 238 + w, 164 + l * .5, s * 238 + w, 164); fill(f); }); }
          c.beginPath(); c.moveTo(s * 262, 60); c.lineTo(s * 312, 148); c.lineTo(s * 262, 138); fill('#c93400'); box(s * 238 - 19, 144, 38, 22, 5, '#3a2a2c'); box(s * 238 - 29, -70, 58, 218, 12, '#fff6ee'); box(s * 238 + 9, -70, 20, 218, 12, '#dcc4b6'); box(s * 238 - 29, -28, 58, 14, 0, '#ff5a1f'); box(s * 238 - 29, 108, 58, 14, 0, '#ff5a1f'); c.beginPath(); c.moveTo(s * 238 - 29, -66); c.quadraticCurveTo(s * 238 - 26, -128, s * 238, -154); c.quadraticCurveTo(s * 238 + 26, -128, s * 238 + 29, -66); fill('#ff5a1f'); logo(s * 238, 44, 44, '#ff5a1f'); }
        if (!fly) { line([[-120, 140], [-150, 196]], '#2a0f24', 13); line([[120, 140], [150, 196]], '#2a0f24', 13); } page();
        /* nose cone with the lights that count down */
        c.beginPath(); c.moveTo(-112, -148); c.quadraticCurveTo(-80, -226, 0, -262); c.quadraticCurveTo(80, -226, 112, -148); fill('#ff5a1f'); c.beginPath(); c.moveTo(0, -262); c.quadraticCurveTo(80, -226, 112, -148); c.lineTo(44, -148); c.quadraticCurveTo(40, -220, 0, -262); fill('#d93c06'); [0, 1, 2].forEach(i => { const lit = q > .06 + i * .08; if (lit) halo(-44 + i * 44, -172, 34, '#fff3a0c0', '#fff3a000'); dot(-44 + i * 44, -172, 12, lit ? '#fff3a0' : '#7a1c04'); });
        stamp(part(q, .62, .78), 'Live', '#0f8f84', 128, 98); });
      /* confetti, then the maintenance astronaut on a line */
      const cf = part(q, .62, 1); if (cf && cf < 1) bits.forEach(([x, y, z, a], i) => { c.globalAlpha = Math.min(1, (1 - cf) * 2.4); at(cx + x * out(cf) * 520 * S, cy - (Math.sin(cf * 2.4) * (170 + y * 260) - cf * 300) * S, a + cf * 9, S, () => { c.transform(1, 0, -.36, 1, 0, 0); c.fillStyle = ['#ff5a1f', '#ffc247', '#1fd0c0', '#fff'][i % 4]; c.fillRect(-9, -5, 18, 10); }); }); c.globalAlpha = 1;
      const w = ease(part(q, .55, .8)); if (w) unit(0, () => { const x = lerp(-460, slim ? -250 : -318, w) + Math.sin(t * .8) * 16, y = -196 + Math.cos(t * 1.1) * 14; c.beginPath(); c.moveTo(x - 6, y + 18); c.bezierCurveTo(x - 90, y + 90, -290, -20, -222, 20); c.strokeStyle = '#ffe2c4'; c.lineWidth = 5; c.stroke(); guy(x, y + 92, .82, { t, fly: 1, c: '#1fd0c0', lean: -.22 + Math.sin(t) * .06, a: [2.4], b: [-.5 + Math.sin(t * 4) * .2, -.4], tool: ([a, b]) => at(a, b, .6, 1, () => { box(-5, -44, 10, 56, 4, '#d8e0e4'); c.beginPath(); c.arc(0, -54, 15, -.9, 4.05); c.strokeStyle = '#d8e0e4'; c.lineWidth = 9; c.lineCap = 'butt'; c.stroke(); }) }); });
      if (!slim) { const v = c.createLinearGradient(ox, 0, ox + W * .5, 0); v.addColorStop(0, '#14060fd0'); v.addColorStop(1, '#14060f00'); c.fillStyle = v; c.fillRect(0, 0, W, H); } else if (!still) { c.fillStyle = grad(H * .5, H, [0, '#14060f00'], [.24, '#14060fe0'], [1, '#14060f']); c.fillRect(0, H * .5, W, H * .5); }
    }
  ];

  if (reduce || document.documentElement.classList.contains('flat')) { /* no motion: every step gets its finished picture */
    const pics = lis.map(l => { const k = document.createElement('canvas'); k.setAttribute('aria-hidden', 'true'); l.prepend(k); return k; }), paint = () => { slim = still = true; pics.forEach((k, i) => { W = 480; H = 380; cx = 240; cy = 205; S = .64; k.width = W * 1.5; k.height = H * 1.5; c = k.getContext('2d'); c.scale(1.5, 1.5); ROOM[i](0, i < 3 ? 1 : .82, 1); }); }; paint(); document.fonts?.ready.then(paint);
  } else {
    let seen = false, p = -1, last = 0, now = -1;
    const fit = () => { const d = Math.min(devicePixelRatio, 1.5); W = cv.clientWidth; H = cv.clientHeight; K = H * .364; slim = W < 861 || W / H < .95; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); if (slim) { cx = W * .5; S = Math.min(W / 640, H * .36 / 420); cy = H * (H < 740 ? .365 : .385); } else { cx = W * .69; S = Math.min(W * .56 / 690, H * .66 / 500); cy = H * .5; } };
    /* scroll plays a room, then slides to the next one */
    const STAY = .7, slide = s => { const i = Math.min(3, Math.floor(s)); return i === 3 ? 3 : i + ease(part(s - i, STAY, 1)); }, wall = (e, y) => e + K * (.5 - y / H);
    const draw = (t, s) => {
      const off = slide(s), step = W + K, L = j => (j - off) * step - K / 2; for (let i = 0; i < 4; i++) { if (Math.abs(i - off) >= 1) continue; const a = i ? L(i) : -W, b = i < 3 ? L(i + 1) : W * 3; c.save(); c.beginPath(); c.moveTo(wall(a, 0), 0); c.lineTo(wall(b, 0), 0); c.lineTo(wall(b, H), H); c.lineTo(wall(a, H), H); c.clip(); ROOM[i]((i - off) * step, i === 3 ? part(s, 3, 3.94) : part(s, i + (i ? .0 : 0), i + STAY), t); c.restore(); }
      /* the wall between two rooms is a scanner: a striped post with a bright edge */
      for (let j = 1; j < 4; j++) { const e = L(j), w = 30 * Math.max(.6, S); if (e < -K - 60 || e > W + K + 60) continue; c.save(); c.transform(1, 0, -K / H, 1, 0, 0); const x = e + K / 2; c.fillStyle = '#0004'; c.fillRect(x + w / 2, 0, 16, H); c.fillStyle = INK; c.fillRect(x - w / 2, 0, w, H); c.fillStyle = '#ffc247'; const g = 58; for (let y = -g + (t * 40) % g; y < H; y += g) { c.beginPath(); c.moveTo(x - w / 2 + 5, y + 20); c.lineTo(x + w / 2 - 5, y); c.lineTo(x + w / 2 - 5, y + 26); c.lineTo(x - w / 2 + 5, y + 46); c.fill(); } c.fillStyle = '#fff'; c.fillRect(x - w / 2 - 5, 0, 5, H); c.fillRect(x + w / 2, 0, 5, H); c.restore(); }
      lis.forEach((l, i) => { const d = i - off; l.style.setProperty('--d', d.toFixed(4)); l.style.transform = `translate3d(${d * step}px,0,0)`; }); head.style.transform = `translate3d(${-off * step}px,0,0)`;
      const n = Math.round(off); if (n !== now) { now = n; lis.forEach((l, i) => l.classList.toggle('on', i === n)); tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); }
      tabs.forEach((b, i) => b.style.setProperty('--f', clamp(s - i)));
    }, head = pin.querySelector('.phead');
    const loop = ms => { requestAnimationFrame(loop); const dt = Math.min(.05, (ms - last) / 1000); last = ms; if (!seen || window.RIDE || $('dialog[open]')) return; const raw = clamp(-sec.getBoundingClientRect().top / (sec.offsetHeight - pin.offsetHeight)); p = p < 0 ? raw : p + (raw - p) * (1 - Math.exp(-dt * 8)); draw(ms / 1000, p * 4); };
    tabs.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: scrollY + sec.getBoundingClientRect().top + (sec.offsetHeight - pin.offsetHeight) * (i + .62) / 4 })));
    new IntersectionObserver(([x]) => { seen = x.isIntersecting; }).observe(pin); new ResizeObserver(() => { fit(); if (p >= 0) draw(last / 1000, p * 4); }).observe(cv); fit(); draw(0, 0); requestAnimationFrame(loop);
  }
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

/* ---------- mini game: the bugs are eating a client's website, and you have the mallet ---------- */
{
  const cv = $('#game'), c = cv.getContext('2d'), gate = $('#gate'), hud = $('#hud'), chip = $('#g-combo'), INK = '#1b1210', TAU = 6.2832, R = Math.random, mark = new Path2D($('#mwpath').getAttribute('d'));
  let stop = 0, W = 0, H = 0, bugs = [], bits = [], goo = [], page = [], score = 0, combo = 0, hitAt = -9, shake = 0, left = 0, on = false, last = 0, born = 0, seen = false, best = 0, held = 0, won = 0, secs = -1;
  const mal = { x: 0, y: 0, tx: 0, ty: 0, k: 0, a: 0, touch: true };
  try { best = +localStorage.getItem('mw-bugs') || 0; } catch {}
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), pick = a => a[R() * a.length | 0];
  const box = (x, y, w, h, r, f) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = f; c.fill(); }, dot = (x, y, r, f) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fillStyle = f; c.fill(); }, rim = (w = 4, s = INK) => { c.lineWidth = w; c.strokeStyle = s; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
  const at = (x, y, a, s, f) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (s !== 1) c.scale(s, s); f(); c.restore(); }, logo = (x, y, w, f) => at(x, y, 0, w / 948, () => { c.translate(-512, -676); c.fillStyle = f; c.fill(mark); });
  const star = (rx, ry, n, dip, a = 0) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const q = a + i / (n * 2) * TAU, k = i % 2 ? dip : 1 + .12 * Math.sin(i * 5.1); c.lineTo(Math.cos(q) * rx * k, Math.sin(q) * ry * k); } c.closePath(); };

  /* the website: every block remembers how badly it has been chewed */
  const lay = () => {
    const P = (k, x, y, w, h, t) => ({ k, x: x * W, y: y * H, w: w * W, h: h * H, t, d: 0, b: 0, n: [0, 1, 2, 3, 4, 5].map(() => [R(), R(), .55 + R() * .6]), s: R() < .5 ? -1 : 1 });
    page = W > 700 ? [P('nav', .045, .045, .91, .07), P('bar', .045, .185, .4, .095), P('bar', .045, .305, .31, .095), P('txt', .045, .44, .37, .024), P('txt', .045, .49, .31, .024), P('btn', .045, .555, .17, .085), P('pic', .5, .175, .455, .47), P('card', .045, .715, .285, .225, '#1fd0c0'), P('card', .3575, .715, .285, .225, '#ffc247'), P('card', .67, .715, .285, .225, '#ff8a5c')]
      : [P('nav', .06, .035, .88, .06), P('bar', .06, .13, .8, .062), P('bar', .06, .21, .6, .062), P('txt', .06, .3, .76, .017), P('btn', .06, .34, .4, .068), P('pic', .06, .44, .88, .27), P('card', .06, .745, .42, .21, '#1fd0c0'), P('card', .52, .745, .42, .21, '#ffc247')];
  };
  const fit = () => { const d = Math.min(devicePixelRatio, 2), w = cv.clientWidth, h = cv.clientHeight; if (w === W && h === H) return; W = w; H = h; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); lay(); };
  const drawBlock = (b, t) => {
    const { k, w, h, d } = b; c.save(); c.translate(b.x + w / 2, b.y + h / 2 + (reduce ? 0 : Math.sin(b.b * 9) * b.b * 9)); c.rotate(d * .055 * b.s); c.translate(-w / 2, -h / 2 + d * 5); if (d > .55 && !reduce) c.translate(Math.sin(t * 41 + b.x) * 1.6 * d, 0);
    if (k === 'nav') { const u = h * .22; logo(h * .8, h / 2, h * 1.5, '#ff5a1f'); box(w - h * 2.4, 0, h * 2.4, h, 7, INK); for (let i = 1; i < 4 && w > 500; i++) box(w - h * 2.4 - i * h * 2, h / 2 - u / 2, h * 1.3, u, u, '#c9b2a4'); }
    else if (k === 'bar') box(0, 0, w, h, 9, INK); else if (k === 'txt') box(0, 0, w, h, h, '#c9b2a4'); else if (k === 'btn') { box(0, 0, w, h, 11, '#ff5a1f'); box(w * .24, h * .42, w * .52, h * .16, 5, '#fff'); }
    else if (k === 'pic') { c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 16); c.clip(); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ff5a1f'); g.addColorStop(1, '#ffc56b'); c.fillStyle = g; c.fillRect(0, 0, w, h); dot(w * .64, h * .48, h * .2, '#fff1cf'); c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * .74); c.quadraticCurveTo(w * .26, h * .34, w * .5, h * .74); c.quadraticCurveTo(w * .74, h * .5, w, h * .7); c.lineTo(w, h); c.fillStyle = '#8f2408'; c.fill(); c.fillStyle = '#4a1206'; c.fillRect(0, h * .82, w, h); c.restore(); }
    else { box(0, 0, w, h, 14, '#fff'); const m = h * .11, q = Math.min(h - m * 2, w * .4); box(m, m, q, h - m * 2, 9, b.t); box(m * 2 + q, h * .2, (w - q - m * 3) * .9, h * .11, 5, INK); box(m * 2 + q, h * .43, (w - q - m * 3) * .7, h * .07, 5, '#c9b2a4'); box(m * 2 + q, h * .58, (w - q - m * 3) * .8, h * .07, 5, '#c9b2a4'); }
    /* bites along the edges */
    const bite = Math.min(26, h * .42); b.n.forEach(([p, e, r], i) => { const s = clamp(d * 6.4 - i); if (!s) return; const x = p * w, y = e < .5 ? 0 : h; for (const o of [-.7, .1, .8]) dot(x + o * bite, y + (e < .5 ? 1 : -1) * Math.abs(o) * -3, bite * r * s * .72, '#ffeedd'); }); c.restore();
  };

  /* four kinds of pest, all drawn heading right */
  const KIND = [['beetle', '#ff5a1f', '#c93400'], ['beetle', '#a24bd8', '#7427a8'], ['fly', '#2f9bff', '#1663c0'], ['worm', '#53b93c', '#2f8a20'], ['fly', '#ff4d7a', '#c41f4e'], ['worm', '#ff8a2c', '#d25a05']];
  const spawn = () => { const a = R() * TAU, gold = on && R() < .09, [kind, h, h2] = gold ? ['beetle', '#ffc930', '#e09a10'] : pick(KIND); bugs.push({ gold, kind, h, h2, x: W / 2 + Math.cos(a) * W * .56, y: H / 2 + Math.sin(a) * H * .6, a: a + 3.14 + (R() - .5), v: ((on ? 95 : 45) + R() * 70 + score * 2.2) * (W < 500 ? .8 : 1), s: (.95 + R() * .45) * (W < 500 ? .82 : 1), t: R() * 9 }); };
  const eyes = (x, y, r, b) => { const q = Math.atan2(mal.y - b.y, mal.x - b.x) - b.a, m = on && !mal.touch ? 1 : 0, bl = (b.t % 3.4) < .12; for (const k of [-1, 1]) { dot(x, y * k, r, '#fff'); rim(3); if (bl) { c.beginPath(); c.moveTo(x, y * k - r); c.lineTo(x, y * k + r); rim(3); } else dot(x + (m ? Math.cos(q) : .8) * r * .42, y * k + (m ? Math.sin(q) : 0) * r * .42, r * .5, INK); } };
  const drawBug = (b, t) => {
    const w = b.t * 16; at(b.x + 5, b.y + (b.kind === 'fly' ? 20 : 8), b.a, b.s, () => { c.beginPath(); c.ellipse(0, 0, 34, 22, 0, 0, TAU); c.fillStyle = '#1b121026'; c.fill(); });
    if (b.gold && !reduce) at(b.x, b.y, t * .8, b.s, () => { star(56, 56, 9, .72); c.fillStyle = '#ffe27a99'; c.fill(); });
    at(b.x, b.y + (b.kind === 'fly' ? Math.sin(b.t * 7) * 4 : 0), b.a, b.s, () => {
      if (b.kind === 'worm') { for (let i = 4; i >= 0; i--) { const x = -i * 15 + 8, y = Math.sin(b.t * 9 - i * .9) * 7; c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x - 3, y - 22); c.moveTo(x, y + 14); c.lineTo(x - 3, y + 22); rim(5); dot(x, y, 16 - i * 1.3, i % 2 ? b.h2 : b.h); rim(); } const y = Math.sin(b.t * 9) * 7; c.translate(0, y); dot(20, 0, 19, b.h); rim(); c.beginPath(); c.moveTo(30, -14); c.quadraticCurveTo(38, -26, 47, -25); c.moveTo(30, 14); c.quadraticCurveTo(38, 26, 47, 25); rim(); dot(47, -25, 4, INK); dot(47, 25, 4, INK); eyes(27, 9, 8, b); return; }
      if (b.kind === 'fly') { const f = .55 + Math.abs(Math.sin(b.t * 30)) * .5; for (const k of [-1, 1]) { c.save(); c.scale(1, k); c.rotate(.5); c.beginPath(); c.ellipse(-20, 28 * f, 15, 28 * f, .5, 0, TAU); c.fillStyle = '#ffffffd9'; c.fill(); rim(3.5); c.restore(); } c.beginPath(); c.ellipse(-8, 0, 26, 15, 0, 0, TAU); c.fillStyle = b.h; c.fill(); c.save(); c.clip(); c.fillStyle = INK; for (const x of [-26, -12]) c.fillRect(x, -20, 6, 40); c.restore(); c.beginPath(); c.ellipse(-8, 0, 26, 15, 0, 0, TAU); rim(); dot(21, 0, 15, b.h2); rim(); eyes(25, 10, 10, b); return; }
      for (let i = -1; i < 2; i++) for (const k of [-1, 1]) { const s = Math.sin(w + i * 2 + k) * 6; c.beginPath(); c.moveTo(i * 13, k * 14); c.lineTo(i * 16 + s, k * 27); c.lineTo(i * 20 + s * 1.6 + 3, k * 35); rim(5); }
      c.beginPath(); c.moveTo(32, -8); c.quadraticCurveTo(46, -11, 50, -22); c.moveTo(32, 8); c.quadraticCurveTo(46, 11, 50, 22); rim(); dot(50, -22, 4, INK); dot(50, 22, 4, INK); dot(24, 0, 16, INK); eyes(30, 9, 9, b);
      const open = Math.max(0, Math.sin(b.t * 1.7) - .8) * 1.6; for (const k of [-1, 1]) { c.save(); c.translate(16, 0); c.rotate(-k * open); c.translate(-16, 0); c.beginPath(); c.ellipse(-4, 0, 30, 23, 0, k > 0 ? 0 : 3.1416, k > 0 ? 3.1416 : TAU); c.closePath(); c.fillStyle = k > 0 ? b.h2 : b.h; c.fill(); rim(); dot(-14, k * 10, 4.5, INK); dot(6, k * 11, 4, INK); c.restore(); } c.beginPath(); c.ellipse(-8, -14, 13, 3.5, -.12, 0, TAU); c.fillStyle = '#ffffff90'; c.fill();
      if (b.gold) at(-4, 0, 1.571, 1, () => { c.beginPath(); c.moveTo(-14, 9); c.lineTo(-16, -9); c.lineTo(-7, -1); c.lineTo(0, -13); c.lineTo(7, -1); c.lineTo(16, -9); c.lineTo(14, 9); c.closePath(); c.fillStyle = '#fff'; c.fill(); rim(3); });
    });
  };
  /* what is left of them */
  const drawGoo = g => { const k = Math.min(1, (3 - g.l) * 14), f = Math.min(1, g.l * 1.4); c.globalAlpha = f; at(g.x, g.y, g.a, g.s * (.6 + .4 * k), () => { c.beginPath(); const n = g.r.length, pt = i => { const q = i / n * TAU, r = g.r[(i + n) % n]; return [Math.cos(q) * r, Math.sin(q) * r]; }; for (let i = 0; i <= n; i++) { const p = pt(i), q = pt(i + 1), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; i ? c.quadraticCurveTo(p[0], p[1], mx, my) : c.moveTo(mx, my); } c.fillStyle = g.h; c.fill(); g.r.forEach((r, i) => i % 3 || dot(Math.cos(i / n * TAU) * (r + 15), Math.sin(i / n * TAU) * (r + 15), 5, g.h)); c.beginPath(); c.ellipse(-12, -13, 13, 5, -.5, 0, TAU); c.fillStyle = '#ffffff80'; c.fill(); c.beginPath(); for (const x of [-10, 12]) { c.moveTo(x - 6, -5); c.lineTo(x + 6, 7); c.moveTo(x + 6, -5); c.lineTo(x - 6, 7); } rim(5); c.beginPath(); c.moveTo(-7, 17); c.quadraticCurveTo(1, 11, 9, 17); rim(); }); c.globalAlpha = 1; };
  const mallet = () => { if (mal.a <= 0) return; c.globalAlpha = mal.a; const s = W < 500 ? .62 : 1; at(mal.x + 92 * s, mal.y + 80 * s, .95 * (1 - mal.k), s, () => { c.beginPath(); c.moveTo(0, 0); c.lineTo(-84, -73); rim(22); c.beginPath(); c.moveTo(0, 0); c.lineTo(-84, -73); rim(13, '#ffd9a8'); c.beginPath(); c.moveTo(2, 2); c.lineTo(-20, -17); rim(22); c.beginPath(); c.moveTo(1, 1); c.lineTo(-19, -16); rim(14, '#1fd0c0'); at(-92, -80, -.856, 1 + mal.k * .08, () => { c.beginPath(); c.roundRect(-56, -34, 112, 68, 15); c.fillStyle = '#ff5a1f'; c.fill(); c.save(); c.clip(); c.fillStyle = '#c93400'; c.fillRect(-60, 14, 120, 24); c.fillStyle = '#fff6ee'; c.fillRect(-56, -40, 17, 80); c.fillRect(39, -40, 17, 80); c.fillStyle = '#ffffff60'; c.fillRect(-36, -27, 72, 6); c.restore(); c.beginPath(); c.roundRect(-56, -34, 112, 68, 15); rim(5); logo(0, 2, 56, '#fff'); }); }); c.globalAlpha = 1; };

  const swing = (x, y) => { mal.x = mal.tx = x; mal.y = mal.ty = y; mal.k = 1; mal.a = 1; };
  const fix = (x, y) => { const near = page.filter(b => b.d > .02).sort((p, q) => Math.hypot(p.x + p.w / 2 - x, p.y + p.h / 2 - y) - Math.hypot(q.x + q.w / 2 - x, q.y + q.h / 2 - y))[0]; if (near) { near.d = Math.max(0, near.d - .45); near.b = 1; } };
  const squash = b => {
    bugs.splice(bugs.indexOf(b), 1); const t = performance.now() / 1000; combo = t - hitAt < 1.1 ? Math.min(9, combo + 1) : 1; hitAt = t; const pts = (b.gold ? 5 : 1) * combo; score += pts; shake = b.gold ? 1 : .5; held = .055; swing(b.x, b.y); fix(b.x, b.y);
    $('#g-score').textContent = score + (score === 1 ? ' point' : ' points'); chip.textContent = 'x' + combo; chip.classList.toggle('hot', combo > 1); if (!reduce) { $('#g-score').animate([{ transform: 'scale(1.22) skewX(-8deg)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.3,1.6,.5,1)' }); if (combo > 1) chip.animate([{ transform: 'scale(1.7) rotate(-14deg)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.3,1.6,.5,1)' }); }
    goo.push({ x: b.x, y: b.y, a: (R() - .5) * .7, s: b.s, h: b.h, l: 3, r: Array.from({ length: 12 }, (_, i) => (i % 2 ? 24 : 38) + R() * 13) }); if (goo.length > 14) goo.shift();
    bits.push({ k: 'burst', x: b.x, y: b.y, l: 1, h: b.gold ? '#ffe27a' : '#fff', a: R() * 6 }, { k: 'word', x: clamp(b.x, 96, W - 96), y: clamp(b.y - 48, 62, H - 20), l: 1, w: b.gold ? 'Jackpot!' : combo > 5 ? 'Unstoppable!' : combo > 2 ? combo + ' in a row!' : pick(['Splat!', 'Bonk!', 'Pow!', 'Fixed!', 'Squish!']), p: '+' + pts, h: b.gold || combo > 2 ? '#ffc247' : '#fff', a: -.12 + (R() - .5) * .16 });
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + R() * .3, v = 130 + R() * 260; bits.push({ k: 'drop', x: b.x, y: b.y, l: 1, u: Math.cos(a) * v, w: Math.sin(a) * v - 60, h: b.gold ? pick(['#ffc930', '#fff', '#ffe27a']) : i % 3 ? b.h : b.h2, s: 4 + R() * 6 }); }
  };
  const near = (x, y) => bugs.map(b => [Math.hypot(b.x - x, b.y - y), b]).sort((p, q) => p[0] - q[0])[0];
  const end = () => {
    on = false; won = score ? 1 : 0; combo = 0; chip.textContent = 'x1'; hud.classList.remove('late', 'live'); chip.classList.remove('hot'); const rec = score > best, hp = Math.round(100 - page.reduce((s, b) => s + b.d, 0) / page.length * 100); if (rec) { best = score; try { localStorage.setItem('mw-bugs', best); } catch {} }
    $('#g-msg').innerHTML = score ? `<b>${score} ${score === 1 ? 'point' : 'points'}</b><span>${rec ? 'That is your best yet.' : 'Your best is ' + best + '.'} You saved ${hp}% of the page. Cleared for launch!</span>` : '<b>The bugs won</b><span>They ate well. Try again?</span>'; $('#g-go').firstElementChild.textContent = 'Test again'; gate.hidden = false;
    if (won) { page.forEach((b, i) => setTimeout(() => { b.d = 0; b.b = 1; }, i * 70)); bugs.forEach(b => { b.v = 420; b.a = Math.atan2(b.y - H / 2, b.x - W / 2); }); if (!reduce) for (let i = 0; i < 90; i++) bits.push({ k: 'conf', x: W * (i % 2 ? .02 : .98), y: H * .95, l: 1.6 + R() * .8, u: (i % 2 ? 1 : -1) * (120 + R() * W * .75), w: -H * (.9 + R() * 1.1), a: R() * 6, h: pick(['#ff5a1f', '#ffc247', '#1fd0c0', '#a24bd8', '#fff']) }); }
  };
  const drawBit = (p, dt) => {
    if (p.k === 'word') { const k = 1 - p.l, z = k < .16 ? .4 + k / .16 * .85 : 1.25 - Math.min(.25, (k - .16) * 2); c.globalAlpha = Math.min(1, p.l * 3); at(p.x, p.y - k * 34, p.a, reduce ? 1 : z, () => { const px = W < 500 ? 27 : 38; c.textAlign = 'center'; c.lineJoin = 'round'; for (const [w, y, s] of [[p.w, 0, px], [p.p, px * .82, px * .74]]) { c.font = `italic 880 ${s}px Archivo,Arial`; c.lineWidth = 11; c.strokeStyle = INK; c.strokeText(w, 0, y); c.fillStyle = p.h; c.fillText(w, 0, y); } }); c.globalAlpha = 1; }
    else if (p.k === 'burst') { const k = 1 - p.l; if (k > .42) return; const s = .5 + Math.min(1, k * 6) * .5; at(p.x, p.y, p.a, s, () => { star(96, 96, 11, .6); c.fillStyle = '#ff5a1f'; c.fill(); rim(5); star(66, 66, 11, .6, .2); c.fillStyle = p.h; c.fill(); }); }
    else if (p.k === 'puff') { const k = 1 - p.l; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + p.a; dot(p.x + Math.cos(a) * (14 + k * 46), p.y + Math.sin(a) * (14 + k * 46), 13 * p.l, '#d9c0b0'); } }
    else if (p.k === 'conf') { p.x += p.u * dt; p.y += p.w * dt; p.w += H * 1.5 * dt; p.u *= .985; p.a += dt * 7; c.globalAlpha = Math.min(1, p.l * 2); at(p.x, p.y, p.a, 1, () => { c.transform(1, 0, -.36, 1, 0, 0); c.scale(1, Math.cos(p.a * 1.7)); c.fillStyle = p.h; c.fillRect(-9, -5, 18, 10); }); c.globalAlpha = 1; }
    else { p.x += p.u * dt; p.y += p.w * dt; p.w += 700 * dt; dot(p.x, p.y, p.s * Math.min(1, p.l * 1.6), p.h); }
  };
  const frame = ms => {
    requestAnimationFrame(frame); let dt = Math.min(.05, (ms - last) / 1000); last = ms; if (!seen || window.RIDE || $('dialog[open]')) return; const t = ms / 1000;
    if (on) { left = stop - t; const s = Math.max(0, Math.ceil(left)); hud.style.setProperty('--t', clamp(left / 20)); if (s !== secs) { secs = s; $('#g-time').textContent = s + ' s'; hud.classList.toggle('late', s <= 5); if (s <= 5 && s && !reduce) $('#g-time').animate([{ transform: 'skewX(20deg) scale(1.5)' }, { transform: 'skewX(20deg)' }], { duration: 400 }); } if (combo > 1 && t - hitAt > 1.1) { combo = 0; chip.classList.remove('hot'); } if (left <= 0) end(); }
    const real = dt; if (held > 0) { held -= dt; dt = reduce ? dt : 0; }
    if ((born -= dt) < 0) { born = on ? Math.max(.24, .62 - score * .012) : .9; if (bugs.length < (on ? 16 : 7) && (on || !reduce)) spawn(); }
    c.fillStyle = '#ffeedd'; c.fillRect(0, 0, W, H); c.save(); shake = Math.max(0, shake - real * 3.4); if (shake && !reduce) c.translate((R() - .5) * 20 * shake, (R() - .5) * 20 * shake);
    for (const b of page) { b.b = Math.max(0, b.b - real * 2); drawBlock(b, t); } for (const g of goo) { g.l -= real; drawGoo(g); } goo = goo.filter(g => g.l > 0);
    for (const b of bugs) { b.t += dt; b.a += Math.sin(b.t * 2.3) * dt * 1.6; b.x += Math.cos(b.a) * b.v * dt; b.y += Math.sin(b.a) * b.v * dt; if (!won || on) for (const q of page) if (b.x > q.x && b.x < q.x + q.w && b.y > q.y && b.y < q.y + q.h) q.d = Math.min(on ? 1 : .35, q.d + dt * (on ? .13 : .05)); drawBug(b, t); }
    bugs = bugs.filter(b => b.x > -W * .12 - 60 && b.x < W * 1.12 + 60 && b.y > -H * .2 - 60 && b.y < H * 1.2 + 60);
    if (!on) { /* waiting: a comic burst for the message, and the testers */
      const q = reduce ? 0 : Math.sin(t * 1.6) * .012, rx = W > 700 ? Math.min(W * .4, 470) : W * .62, ry = H * (W > 700 ? .47 : .4); c.fillStyle = '#1b121059'; c.fillRect(-30, -30, W + 60, H + 60); at(W / 2 + 9, H / 2 + 12, q, 1, () => { star(rx, ry, 17, .82); c.fillStyle = '#1b1210'; c.fill(); }); at(W / 2, H / 2, q, 1, () => { star(rx, ry, 17, .82); c.fillStyle = '#ffc247'; c.fill(); rim(6); star(rx * .88, ry * .86, 17, .84); c.fillStyle = '#ffd673'; c.fill(); });
      const g = window.drawGuy, tt = reduce ? 1 : t, up = won ? Math.abs(Math.sin(tt * 5)) * 16 : 0; if (g) { const s = W > 700 ? H / 330 : H / 680, dx = W > 700 ? Math.min(W * .4, 500) : W * .36, tool = ([x, y]) => { c.save(); c.translate(x, y); c.rotate(.25 + Math.sin(tt * 2.2) * .12); box(-6, -72, 12, 92, 5, '#ffd9a8'); rim(3); box(-36, -108, 72, 42, 10, '#ff5a1f'); rim(4); box(-36, -108, 13, 42, 4, '#fff6ee'); box(23, -108, 13, 42, 4, '#fff6ee'); c.restore(); }; g(c, W / 2 - dx, H + 4 - up, s, { t: tt, c: '#1fd0c0', a: won ? [-2.3, -.4] : [2.2, .3], b: [-.9, -.5], tool }); if (W > 700) g(c, W / 2 + dx, H + 4 - (won ? Math.abs(Math.cos(tt * 5)) * 16 : 0), s, { t: tt + 2, flip: 1, c: '#a24bd8', a: won ? [-2.3, -.4] : [2.2, .3], b: won ? [-.9, -.5] : [.6, -1.6 + Math.sin(tt * 3) * .2] }); }
    }
    for (const p of bits) { p.l -= real * (p.k === 'conf' ? .8 : p.k === 'drop' ? 1.9 : 1.25); if (p.l > 0) drawBit(p, real); } bits = bits.filter(p => p.l > 0); c.restore();
    mal.x += (mal.tx - mal.x) * (1 - Math.exp(-real * 26)); mal.y += (mal.ty - mal.y) * (1 - Math.exp(-real * 26)); mal.k = Math.max(0, mal.k - real * 5); mal.a = clamp(mal.a + (on && (!mal.touch || mal.k > 0) ? 1 : -1) * real * 6); mallet();
  };
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mal.touch = e.pointerType === 'touch'; mal.tx = e.clientX - r.x; mal.ty = e.clientY - r.y; }); cv.addEventListener('pointerleave', () => { mal.touch = true; });
  cv.addEventListener('pointerdown', e => { if (!on) return; const r = cv.getBoundingClientRect(), x = e.clientX - r.x, y = e.clientY - r.y, n = near(x, y); mal.touch = e.pointerType === 'touch'; if (n && n[0] < 58) squash(n[1]); else { swing(x, y); shake = Math.max(shake, .16); bits.push({ k: 'puff', x, y, l: 1, a: R() * 6 }); } });
  cv.addEventListener('keydown', e => { if (e.key !== ' ') return; e.preventDefault(); const n = on && near(W / 2, H / 2); if (n && n[0] < W * .35) squash(n[1]); });
  $('#g-go').addEventListener('click', () => { bugs = []; bits = []; goo = []; score = 0; combo = 0; won = 0; secs = -1; page.forEach(b => { b.d = 0; b.b = 1; }); left = 20; stop = performance.now() / 1000 + 20; born = 0; on = true; for (let i = 0; i < 7; i++) { spawn(); const b = bugs[i]; b.x = W * (.12 + R() * .76); b.y = H * (.2 + R() * .68); } bits.push({ k: 'word', x: W / 2, y: H / 2, l: 1.3, w: 'Go!', p: 'Swat them all', h: '#ffc247', a: -.08 }); gate.hidden = true; hud.classList.add('live'); $('#g-score').textContent = '0 points'; cv.focus({ preventScroll: true }); });
  new IntersectionObserver(([x]) => { seen = x.isIntersecting; }).observe(cv); new ResizeObserver(fit).observe(cv); fit(); requestAnimationFrame(frame);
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
