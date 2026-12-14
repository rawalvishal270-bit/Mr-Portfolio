/* =========================================================
   Bishal Rawal - Portfolio script (Vanilla JavaScript)
   ========================================================= */
'use strict';

/* ---------- EDIT YOUR DETAILS HERE ----------
   Leave a value as '' until you have it. Empty links show
   a friendly "not added yet" message instead of breaking. */
const MY_LINKS = {
  email: '',     // e.g. 'you@example.com'
  github: '',    // full https:// address of your profile
  linkedin: '',  // full https:// address
  other: '',     // any other professional profile
};
const CV_URL = ''; // put your CV in this folder, then write 'cv.pdf'

const PROJECT_LINKS = {
  portfolio:  { github: '', demo: '' },
  timer:      { github: '', demo: '' },
  calculator: { github: '', demo: '' },
  landing:    { github: '', demo: '' },
  dashboard:  { github: '', demo: '' },
};

/* Contact form service (needed to receive messages).
   Create a free form at https://formspree.io and paste its address:
   'https://formspree.io/f/yourFormId' */
const FORM_ENDPOINT = '';

/* ---------- Helpers ---------- */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ---------- Loading animation ---------- */
const hideLoader = () => $('#loader').classList.add('hidden');
window.addEventListener('load', hideLoader);
setTimeout(hideLoader, 2000); // don't wait forever for slow fonts

/* ---------- Links (socials, CV, projects) ---------- */
function setLink(anchor, url, missingMessage) {
  if (url) {
    anchor.href = url;
    if (url.startsWith('http')) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
  } else {
    anchor.classList.add('is-placeholder');
    anchor.title = missingMessage;
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      showToast(missingMessage);
    });
  }
}

$$('[data-link]').forEach((anchor) => {
  const key = anchor.dataset.link;

  if (key === 'cv') {
    setLink(anchor, CV_URL, 'My CV is not uploaded yet.');
    if (CV_URL) anchor.setAttribute('download', '');
    return;
  }

  const value = MY_LINKS[key];
  const url = value && key === 'email' ? `mailto:${value}` : value;
  setLink(anchor, url, 'This link has not been added yet.');
  if (value && anchor.hasAttribute('data-show')) anchor.textContent = value;
});

$$('[data-project]').forEach((anchor) => {
  const { project, type } = anchor.dataset;
  const label = type === 'github' ? 'GitHub code' : 'Live demo';
  const url = PROJECT_LINKS[project][type];
  if (!url) { anchor.hidden = true; return; }
  setLink(anchor, url, label + ' coming soon.');
});

/* ---------- Dark / light theme ---------- */
const themeToggle = $('#themeToggle');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#070914' : '#f5f6fd';
}

applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
});

/* ---------- Mobile menu ---------- */
const menuBtn = $('#menuBtn');
const navLinks = $('#navLinks');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('#header')) setMenu(false);
});

/* ---------- Scroll: header, back-to-top, active nav link ---------- */
const header = $('#header');
const toTop = $('#toTop');
const sections = $$('main section[id]');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 20);
  toTop.classList.toggle('show', window.scrollY > 500);

  let current = 'home';
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
  });
  // At the very bottom the last section is the active one
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = 'contact';

  $$('.nav-links a').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});

/* ---------- Scroll reveal ---------- */
const revealItems = $$('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

/* ---------- Typing effect ---------- */
const phrases = ['Building websites', 'Learning Python', 'Exploring AI & ML', 'Solving problems'];
const typed = $('#typed');
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const phrase = phrases[phraseIndex];
  charIndex += deleting ? -1 : 1;
  typed.textContent = phrase.slice(0, charIndex);

  let delay = deleting ? 40 : 90;
  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 300;
  }
  setTimeout(type, delay);
}

if (reducedMotion) typed.textContent = phrases[0];
else type();

/* ---------- Interactive project cards (tilt on mouse) ---------- */
if (!reducedMotion && window.matchMedia('(hover: hover)').matches) {
  $$('.project').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  });
}

/* ---------- Contact form ---------- */
const form = $('#contactForm');
const formStatus = $('#formStatus');
const fields = ['name', 'email', 'subject', 'message'].map((id) => document.getElementById(id));

/* Returns an error message, or '' when the field is valid */
function getError(field) {
  const value = field.value.trim();
  const label = field.labels[0].textContent;

  if (!value) return `${label} is required.`;
  if (field.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    return 'Enter a valid email, like name@example.com.';
  }
  if (field.minLength > 0 && value.length < field.minLength) {
    return `${label} needs at least ${field.minLength} characters.`;
  }
  return '';
}

function validate(field) {
  const error = getError(field);
  document.getElementById(`${field.id}Error`).textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
}

function setStatus(message, state = '') {
  formStatus.textContent = message;
  formStatus.className = `form-status ${state}`;
}

fields.forEach((field) => {
  field.addEventListener('blur', () => validate(field));
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validate(field);
  });
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  setStatus('');

  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    setStatus('Please fix the highlighted fields.', 'bad');
    return;
  }

  // Be honest: nothing is sent until a form service is connected
  if (!FORM_ENDPOINT) {
    const subject = encodeURIComponent(form.elements.subject.value.trim());
    const body = encodeURIComponent('From: ' + form.elements.name.value.trim() + ' (' + form.elements.email.value.trim() + ')\n\n' + form.elements.message.value.trim());
    window.location.href = 'mailto:rawalvishal270@gmail.com?subject=' + subject + '&body=' + body;
    setStatus('Your email app should open with the message prepared. Review it and press Send there.', 'ok');
    return;
  }

  const button = $('#sendBtn');
  button.disabled = true;
  setStatus('Sending...');

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error('Request failed');

    form.reset();
    fields.forEach((field) => field.removeAttribute('aria-invalid'));
    setStatus('Thank you! Your message has been sent.', 'ok');
  } catch (error) {
    setStatus('Sorry, the message could not be sent. Please try again later.', 'bad');
  } finally {
    button.disabled = false;
  }
});

/* ---------- Footer year ---------- */
$('#year').textContent = new Date().getFullYear();