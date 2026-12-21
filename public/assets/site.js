(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }));
  }

  const filters = document.querySelectorAll('[data-filter]');
  const projects = document.querySelectorAll('[data-category]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const filter = button.dataset.filter;
    projects.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  }));

  const config = window.SITE_CONFIG || {};
  document.querySelectorAll('[data-profile="github"]').forEach(link => {
    if (config.githubUrl) link.href = config.githubUrl;
    else link.hidden = true;
  });
  document.querySelectorAll('[data-profile="linkedin"]').forEach(link => {
    if (config.linkedinUrl) link.href = config.linkedinUrl;
    else link.hidden = true;
  });
  document.querySelectorAll('[data-profile="youtube"]').forEach(link => {
    if (config.youtubeUrl) link.href = config.youtubeUrl;
    else link.hidden = true;
  });
  document.querySelectorAll('[data-contact-email]').forEach(link => {
    if (config.email) {
      link.href = `mailto:${config.email}`;
      link.textContent = config.email;
    } else {
      link.removeAttribute('href');
      link.textContent = 'Add your preferred email in assets/site-config.js';
      link.classList.add('small-note');
    }
  });
  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
})();
