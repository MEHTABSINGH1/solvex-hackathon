// Change these if the form or the dates change.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf4LhvD2XZcs13qyZGOOVUqenjHFHWpNgatwWd1bl3ep2-z2g/viewform';
// One sign-in link: mentors land on the dashboard, students on their own page.
const SIGNIN = 'https://script.google.com/macros/s/AKfycbw6CxDz03HPDfh_ojBt2cPs52G66VCHP-qu9Xakqfq5i9KFYUpEJSY_-A_Ra-4AqbKE/exec';
const START = new Date('2027-01-20T00:00:00+05:30');
const END = new Date('2027-01-23T00:00:00+05:30');

const TRACKS = [
  { pic: 'campus', alt: 'A small school building with a clock tower', name: 'Smart Campus', line: 'Make college life easier for every student.', ideas: ['Find free classrooms, labs or study spaces', 'One place for lost and found items', 'Help students track attendance or academic progress', 'Report and track campus repairs', 'Discover campus events, facilities and shared resources'] },
  { pic: 'health', alt: 'A first aid box with tablets beside it', name: 'Health and Wellbeing', line: 'Help people get care on time and stay well.', ideas: ['Reminders for medicines and health appointments', 'Hospital appointments and queues', 'Easy access to mental wellbeing support', 'Find blood donors and help in an emergency', 'Keep personal health information in order'] },
  { pic: 'mobility', alt: 'A red bus with a location pin above it', name: 'Smart Mobility and Safety', line: 'Make every trip safer and simpler.', ideas: ['Track public transport or college buses', 'Report road hazards and unsafe places', 'Find safer routes and share travel safety information', 'Find free parking spaces', 'Tell people quickly when transport is disrupted'] },
  { pic: 'environment', alt: 'A red tree, a wind turbine and a bin', name: 'Environment and Sustainability', line: 'Waste less and take care of shared spaces.', ideas: ['Help people separate waste correctly', 'Connect people who can reuse or exchange items', 'Report water leaks and wastage', 'Track electricity and encourage careful use', 'Support cleanliness drives in the neighbourhood'] },
  { pic: 'finance', alt: 'A phone showing a chart, with stacks of coins', name: 'Smart Finance and Daily Services', line: 'Take the stress out of money and daily work.', ideas: ['Student budgets and expense tracking', 'Shared expenses for roommates or groups', 'Find trusted local service providers', 'Simple stock tools for small businesses', 'Digital queues and tokens for local services'] },
  { pic: 'education', alt: 'A stack of books with a graduation cap on top', name: 'Education and Community Empowerment', line: 'Open more chances to learn, work and help.', ideas: ['Learning support that fits each learner', 'Students teaching and helping each other', 'Find scholarships, competitions and learning opportunities', 'Find suitable internships and entry-level jobs', 'Connect volunteers with community needs'] }
];
const HARD = ['Predict food waste in a canteen from past data', 'Predict electricity use and suggest ways to save', 'Find learning gaps and suggest the right practice', 'A voice assistant for local languages', 'Find potholes from road photos and report them', 'Disaster reports, resource requests and community help', 'Spot fake or suspicious job and internship posts', 'Help people with disabilities use everyday services'];

const $ = id => document.getElementById(id);

document.querySelectorAll('[data-signin]').forEach(a => { a.href = SIGNIN; a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-register]').forEach(a => { a.href = FORM; a.target = '_blank'; a.rel = 'noopener'; });

// Change to true to bring back the "See ideas" buttons.
const SHOW_IDEAS = false;
$('grid').innerHTML = TRACKS.map((t, i) => `<article class="card"><img src="assets/${t.pic}.webp" alt="${t.alt}" width="640" height="640" loading="lazy"><h3>${t.name}</h3><p>${t.line}</p>${SHOW_IDEAS ? `<button class="btn small" data-i="${i}" aria-label="See ideas for ${t.name}">See ideas</button>` : ''}</article>`).join('');
$('hard').innerHTML = HARD.map(h => `<li>${h}</li>`).join('');

// Track ideas window
const box = $('ideas');
$('grid').addEventListener('click', e => {
  const b = e.target.closest('[data-i]');
  if (!b) return;
  const t = TRACKS[b.dataset.i];
  $('ideas-pic').src = `assets/${t.pic}.webp`;
  $('ideas-title').textContent = t.name;
  $('ideas-list').innerHTML = t.ideas.map(x => `<li>${x}</li>`).join('');
  box.showModal();
  box.scrollTop = 0;
});
$('close').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });

// Phone menu
const burger = $('burger');
function menu(open) {
  document.body.classList.toggle('menu', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.documentElement.style.overflow = open ? 'hidden' : '';
}
burger.addEventListener('click', () => menu(!document.body.classList.contains('menu')));
$('menu').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
addEventListener('resize', () => { if (innerWidth > 1080) menu(false); });

// Countdown
function tick() {
  const now = Date.now();
  let s = Math.floor((START - now) / 1000);
  if (s <= 0) {
    $('count-label').textContent = now < END ? 'Happening now' : 'SolveX 2027 has ended. Thank you for taking part.';
    $('count').classList.add('off');
    return;
  }
  $('cd').textContent = Math.floor(s / 86400);
  $('ch').textContent = Math.floor(s / 3600) % 24;
  $('cm').textContent = Math.floor(s / 60) % 60;
  $('cs').textContent = s % 60;
  setTimeout(tick, 1000);
}
tick();

// Header colour, and the title sinking behind the cube on scroll
const title = document.querySelector('h1'), head = document.querySelector('header');
const still = matchMedia('(prefers-reduced-motion: reduce)');
function onScroll() {
  const y = scrollY;
  head.classList.toggle('solid', y > 60);
  if (!still.matches && y < innerHeight * 1.2) title.style.transform = `translateY(${y * 0.45}px)`;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
