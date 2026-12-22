const slides = document.querySelectorAll('.bg');
const num = document.getElementById('num');
const counters = document.querySelectorAll('[data-count]');
let current = 0;
let autoTimer;

// Number count: page load aagum bodhu oru thadava mattum
function countUp() {
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / 2000, 1);
    counters.forEach(el => {
      el.textContent = Math.floor(progress * el.dataset.count) + '+';
    });
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Hero slider
function show(i) {
  slides[current].classList.remove('active');
  current = (i + slides.length) % slides.length;
  slides[current].classList.add('active');
  num.textContent = '0' + (current + 1);
}

function startAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => show(current + 1), 5000);
}

document.querySelector('.next').onclick = () => { show(current + 1); startAuto(); };
document.querySelector('.prev').onclick = () => { show(current - 1); startAuto(); };

// Mobile menu
const nav = document.getElementById('nav');
const burger = document.querySelector('.burger');

function setMenu(open) {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? '✕' : '☰';
}
burger.onclick = () => setMenu(!nav.classList.contains('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => { if (innerWidth > 900) setMenu(false); });

// Dark / light toggle
document.querySelector('.theme-toggle').onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
};

// Testimonials: avatar letter + auto-scroll (touch / hover panna pause)
(() => {
  const card = document.querySelector('.t-card');
  const track = card.querySelector('.t-track');
  const total = track.children.length;
  let index = 0;
  let timer;

  card.querySelectorAll('.t-user').forEach(u => {
    u.querySelector('.t-avatar').textContent =
      u.querySelector('b').textContent.trim().charAt(0).toUpperCase();
  });

  const stop = () => clearInterval(timer);
  const start = () => {
    stop();
    timer = setInterval(() => {
      index = (index + 1) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
    }, 4000);
  };

  card.addEventListener('touchstart', stop, { passive: true });
  card.addEventListener('touchend', start);
  card.addEventListener('touchcancel', start);
  card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') stop(); });
  card.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') start(); });

  start();
})();

countUp();
startAuto();