// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

navToggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Contact form validation
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

const fields = {
  name: { el: document.getElementById('name'), error: document.getElementById('nameError') },
  email: { el: document.getElementById('email'), error: document.getElementById('emailError') },
  message: { el: document.getElementById('message'), error: document.getElementById('messageError') },
};

function validateField(key) {
  const { el, error } = fields[key];
  let message = '';

  if (el.validity.valueMissing) {
    message = 'This field is required.';
  } else if (key === 'email' && el.validity.typeMismatch) {
    message = 'Enter a valid email address.';
  } else if (el.validity.tooShort) {
    message = `Please enter at least ${el.minLength} characters.`;
  }

  error.textContent = message;
  el.closest('.form-row').classList.toggle('has-error', Boolean(message));
  return message === '';
}

Object.keys(fields).forEach(key => {
  fields[key].el.addEventListener('blur', () => validateField(key));
  fields[key].el.addEventListener('input', () => {
    if (fields[key].el.closest('.form-row').classList.contains('has-error')) {
      validateField(key);
    }
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const results = Object.keys(fields).map(validateField);
  const allValid = results.every(Boolean);

  if (allValid) {
    status.textContent = 'Thanks — your message is on its way. We\'ll reply within one business day.';
    status.className = 'form-status success';
    form.reset();
  } else {
    status.textContent = 'Please fix the highlighted fields and try again.';
    status.className = 'form-status error';
  }
});
