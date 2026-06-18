window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 1200);
});
document.body.style.overflow = 'hidden';

const navbar = document.getElementById('navbar');
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (navbar) navbar.classList.toggle('scrolled', scrolled > 40);
  if (backTop) backTop.classList.toggle('show', scrolled > 400);
}, { passive: true });

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function setNavOpen(open) {
  if (!navLinks) return;
  navLinks.classList.toggle('open', open);
  document.body.classList.toggle('nav-open', open);
  navToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => setNavOpen(!navLinks.classList.contains('open')));
  navToggle.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setNavOpen(!navLinks.classList.contains('open'));
    }
  });
  navLinks.querySelectorAll('a:not(.nav-dropdown-trigger)').forEach(link => {
    link.addEventListener('click', () => setNavOpen(false));
  });
}

document.querySelectorAll('.nav-dropdown-trigger').forEach(trigger => {
  trigger.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const dropdown = trigger.closest('.nav-dropdown');
      document.querySelectorAll('.nav-dropdown.open').forEach(d => {
        if (d !== dropdown) d.classList.remove('open');
      });
      dropdown.classList.toggle('open');
    }
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
  .forEach(el => revealObserver.observe(el));

if (window.location.search.includes('success=1')) {
  const successEl = document.getElementById('formSuccess');
  if (successEl) successEl.classList.add('show');
}
