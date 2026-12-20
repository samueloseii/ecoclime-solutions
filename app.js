(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const open = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const form = document.getElementById('partner-form');
  const statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const org = document.getElementById('org').value.trim();
      const interest = document.getElementById('interest').value;
      const msg = document.getElementById('message').value.trim();
      const subject = encodeURIComponent(`[Ecoclime Solutions] ${interest} — ${org}`);
      const body = encodeURIComponent(`Name: ${name}\nOrganization: ${org}\nInterest: ${interest}\n\n${msg}`);
      statusEl.textContent = 'Opening your email client to send directly to the founding team.';
      window.location.href = `mailto:samuelosei9300@gmail.com?subject=${subject}&body=${body}`;
      form.reset();
    });
  }
})();
