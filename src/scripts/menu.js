document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-toggle');
  const navOverlay = document.getElementById('site-navigation');
  
  if (!menuBtn || !navOverlay) return;

  function toggleMenu() {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      menuBtn.setAttribute('aria-expanded', 'false');
      navOverlay.classList.remove('is-active');
      navOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    } else {
      menuBtn.setAttribute('aria-expanded', 'true');
      navOverlay.classList.add('is-active');
      navOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const firstLink = navOverlay.querySelector('a');
      if (firstLink) firstLink.focus();
    }
  }

  menuBtn.addEventListener('click', toggleMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      toggleMenu();
      menuBtn.focus();
    }
  });
});
