const body = document.body;
const nav = document.querySelector('.site-nav');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function setNavState() {
  nav?.classList.toggle('scrolled', window.scrollY > 80);
}

setNavState();
window.addEventListener('scroll', setNavState, { passive: true });

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navLinks.classList.toggle('mobile-visible', !open);
    nav?.classList.toggle('menu-visible', !open);
    body.classList.toggle('menu-open', !open);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('mobile-visible');
      nav?.classList.remove('menu-visible');
      body.classList.remove('menu-open');
    });
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animated = document.querySelectorAll('.animate-on-scroll');

if (reduceMotion || !('IntersectionObserver' in window)) {
  animated.forEach((element) => element.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animated.forEach((element) => observer.observe(element));
}

document.querySelectorAll('.stagger').forEach((group) => {
  [...group.children].forEach((child, index) => child.style.setProperty('--index', index));
});

const particleLayer = document.querySelector('.particle-layer');
if (particleLayer && !reduceMotion) {
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 24; index += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${8 + Math.random() * 12}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;
    particle.style.transform = `scale(${0.6 + Math.random() * 1.2})`;
    fragment.appendChild(particle);
  }
  particleLayer.appendChild(fragment);
}

document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', (event) => {
    if (reduceMotion) return;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    ripple.className = 'ripple';
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    button.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 700);
  });
});

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});
