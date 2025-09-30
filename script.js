/* script.js
   Behavior:
   - theme persistence across pages via localStorage key "hm-theme" ("dark"|"light")
   - theme toggle button sync on every page
   - mobile nav toggle
   - auto set .active on nav links
   - contact form modal success behavior
*/

document.addEventListener('DOMContentLoaded', function () {
  // Utility selectors
  const body = document.body;
  const themeButtons = document.querySelectorAll('#theme-toggle');
  const MOBILE_TOGGLE_ID = 'mobile-toggle';
  const mobileToggle = document.getElementById(MOBILE_TOGGLE_ID);
  const siteNav = document.querySelector('.site-nav');
  const navLinks = document.querySelectorAll('.site-nav a');

  /* ---------------------------
     THEME: load & apply persisted theme
     --------------------------- */
  const THEME_KEY = 'hm-theme';
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark') {
    body.classList.add('dark');
  } else {
    body.classList.remove('dark');
  }

  // Update theme button(s) display
  function updateThemeButton(btn) {
    if (!btn) return;
    btn.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
  }
  themeButtons.forEach(updateThemeButton);

  // Theme toggle handler (applies immediately and persists)
  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const isDark = body.classList.toggle('dark');
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
      // update all theme buttons (if multiple)
      document.querySelectorAll('#theme-toggle').forEach(updateThemeButton);
    });
  });

  // Listen for storage changes (sync across tabs)
  window.addEventListener('storage', (e) => {
    if (e.key === THEME_KEY) {
      if (e.newValue === 'dark') body.classList.add('dark');
      else body.classList.remove('dark');
      document.querySelectorAll('#theme-toggle').forEach(updateThemeButton);
    }
  });

  /* ---------------------------
     MOBILE NAV
     --------------------------- */
  if (mobileToggle && siteNav) {
    mobileToggle.addEventListener('click', () => {
      // toggle visibility for small screens
      if (siteNav.style.display === 'block') {
        siteNav.style.display = '';
      } else {
        siteNav.style.display = 'block';
      }
    });

    // Close nav on link click (mobile)
    siteNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (window.innerWidth <= 800) siteNav.style.display = '';
      });
    });

    // window resize cleanup
    window.addEventListener('resize', () => {
      if (window.innerWidth > 800) {
        siteNav.style.display = '';
      }
    });
  }

  /* ---------------------------
     NAV ACTIVE LINK
     --------------------------- */
  (function setActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(a => {
      const href = a.getAttribute('href');
      // handle index variations
      if ((href === path) || (href === 'index.html' && (path === '' || path === 'index.html'))) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  })();

  /* ---------------------------
     CONTACT FORM: modal success
     --------------------------- */
  const contactForm = document.getElementById('contact-form');
  const successModal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');

  if (contactForm && successModal) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      // Optionally: run validation here (fields required already)
      successModal.setAttribute('aria-hidden', 'false');
      // reset form
      contactForm.reset();
    });

    // close handlers
    if (modalClose) modalClose.addEventListener('click', () => {
      successModal.setAttribute('aria-hidden', 'true');
    });

    // close modal on outside click
    successModal.addEventListener('click', (ev) => {
      if (ev.target === successModal) successModal.setAttribute('aria-hidden', 'true');
    });

    // close on Escape
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') successModal.setAttribute('aria-hidden', 'true');
    });
  }
});
