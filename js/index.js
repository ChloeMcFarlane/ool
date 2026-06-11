/* ─────────────────────────────────────────────
   NAV ELEMENTS
───────────────────────────────────────────── */
const nav    = document.getElementById('navbar');
const toggle = document.getElementById('nav-toggle');
const menu   = document.getElementById('nav-menu');

window.addEventListener('scroll', () => {
  nav.classList.toggle('solid', window.scrollY > 40);
});

toggle.addEventListener('click', () => {
  const open = toggle.classList.toggle('active');
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
});

/* ─────────────────────────────────────────────
   SCROLL REVEAL — triggers every scroll up/down
───────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.scroll-reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    } else {
      // Remove so it re-animates when scrolled back into view
      entry.target.classList.remove('revealed');
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => revealObserver.observe(el));