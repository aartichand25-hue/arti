(function () {
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  const toTopBtn = document.querySelector('[data-to-top]');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(navLinks.classList.contains('open')));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (toTopBtn) {
    const toggleToTop = function () {
      if (window.scrollY > 240) toTopBtn.classList.add('show');
      else toTopBtn.classList.remove('show');
    };

    window.addEventListener('scroll', toggleToTop, { passive: true });
    toggleToTop();

    toTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const form = document.querySelector('#contactForm');
  if (!form) return;

  const fields = {
    name: form.querySelector('#name'),
    email: form.querySelector('#email'),
    message: form.querySelector('#message')
  };

  const errors = {
    name: form.querySelector('[data-error-for="name"]'),
    email: form.querySelector('[data-error-for="email"]'),
    message: form.querySelector('[data-error-for="message"]')
  };

  const status = form.querySelector('#formStatus');

  function setError(key, message) {
    if (errors[key]) errors[key].textContent = message || '';
  }

  function validate() {
    let ok = true;
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const message = fields.message.value.trim();

    setError('name', '');
    setError('email', '');
    setError('message', '');

    if (name.length < 2) {
      setError('name', 'Please enter at least 2 characters.');
      ok = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('email', 'Please enter a valid email address.');
      ok = false;
    }

    if (message.length < 10) {
      setError('message', 'Please enter at least 10 characters.');
      ok = false;
    }

    return ok;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    status.textContent = '';

    if (!validate()) return;

    status.textContent = 'Message sent successfully. We will get back to you soon.';
    form.reset();
  });
})();
