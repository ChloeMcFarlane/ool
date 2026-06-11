
/* ─────────────────────────────────────────────
   NAV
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
   CONTACT FORM
───────────────────────────────────────────── */
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');
const formError   = document.getElementById('formError');

const fields = {
  name:    { el: document.getElementById('name'),         err: document.getElementById('nameError'),    validate: v => v.trim().length > 0 },
  email:   { el: document.getElementById('emailAddress'), err: document.getElementById('emailError'),   validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
  message: { el: document.getElementById('message'),      err: document.getElementById('messageError'), validate: v => v.trim().length > 0 },
};

function validateField(key) {
  const { el, err, validate } = fields[key];
  const valid = validate(el.value);
  el.classList.toggle('invalid', !valid);
  err.classList.toggle('visible', !valid);
  return valid;
}

Object.keys(fields).forEach(key => {
  fields[key].el.addEventListener('blur', () => validateField(key));
  fields[key].el.addEventListener('input', () => {
    if (fields[key].el.classList.contains('invalid')) validateField(key);
  });
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const allValid = Object.keys(fields).map(validateField).every(Boolean);
  if (!allValid) return;

  submitBtn.disabled = true;
  submitBtn.classList.add('sending');
  formSuccess.classList.remove('visible');
  formError.classList.remove('visible');

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form),
    });
    if (res.ok) {
      formSuccess.classList.add('visible');
      form.reset();
    } else {
      formError.classList.add('visible');
    }
  } catch {
    formError.classList.add('visible');
  } finally {
    submitBtn.disabled = false;
    submitBtn.classList.remove('sending');
  }
})