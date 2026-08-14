/**
 * Muskan Personal Portfolio - JavaScript Interactive Engine
 * Pure Vanilla JavaScript (DOM Manipulation, LocalStorage Theme, IntersectionObserver, Accessibility)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initThemeToggle();
  initMobileNav();
  initActiveNavOnScroll();
  initScrollReveal();
  initBackToTop();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Dark/Light Theme Toggle with LocalStorage
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  // Retrieve saved theme or check system preference
  const savedTheme = localStorage.getItem('muskan_portfolio_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  let currentTheme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');

  // Apply theme to root document
  applyTheme(currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    currentTheme = (currentTheme === 'light') ? 'dark' : 'light';
    applyTheme(currentTheme);
    localStorage.setItem('muskan_portfolio_theme', currentTheme);
  });

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
    }
  }
}

/* --------------------------------------------------------------------------
   2. Responsive Hamburger Mobile Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const navToggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!navToggleBtn || !navMenu) return;

  function toggleMenu() {
    const isExpanded = navToggleBtn.getAttribute('aria-expanded') === 'true';
    navToggleBtn.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('open');
  }

  function closeMenu() {
    navToggleBtn.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('open');
  }

  navToggleBtn.addEventListener('click', toggleMenu);

  // Close mobile nav when clicking any link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Close mobile nav when clicking outside header
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggleBtn.contains(e.target) && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  // Close mobile nav on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Active Navigation Link Highlighting on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        setActiveLink(id);
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  function setActiveLink(id) {
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${id}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal Animations (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elementsToReveal = document.querySelectorAll(
    '.about-card, .stat-card, .skill-category-card, .timeline-item, ' +
    '.experience-card, .featured-project-card, .cert-card, .info-card, .contact-form-wrapper'
  );

  elementsToReveal.forEach(el => {
    el.classList.add('reveal-item');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, unobserve to save performance
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elementsToReveal.forEach(el => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
   5. Back to Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --------------------------------------------------------------------------
   6. Contact Form Validation & Demonstration Modal
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('user-name');
  const emailInput = document.getElementById('user-email');
  const messageInput = document.getElementById('user-message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  const modal = document.getElementById('form-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalOkBtn = document.getElementById('modal-ok-btn');

  if (!form) return;

  // Real-time input clearing of error states
  [nameInput, emailInput, messageInput].forEach(input => {
    if (!input) return;
    input.addEventListener('input', () => {
      input.classList.remove('error');
      const errEl = document.getElementById(`${input.name}-error`);
      if (errEl) errEl.classList.remove('visible');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
      nameInput.classList.add('error');
      nameError.classList.add('visible');
      isValid = false;
    } else {
      nameInput.classList.remove('error');
      nameError.classList.remove('visible');
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
      emailInput.classList.add('error');
      emailError.classList.add('visible');
      isValid = false;
    } else {
      emailInput.classList.remove('error');
      emailError.classList.remove('visible');
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      messageInput.classList.add('error');
      messageError.classList.add('visible');
      isValid = false;
    } else {
      messageInput.classList.remove('error');
      messageError.classList.remove('visible');
    }

    if (isValid) {
      // Clear form inputs
      form.reset();

      // Show confirmation modal
      showModal();
    }
  });

  function showModal() {
    if (!modal) return;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    if (modalOkBtn) modalOkBtn.focus();
  }

  function hideModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', hideModal);
  if (modalOkBtn) modalOkBtn.addEventListener('click', hideModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        hideModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        hideModal();
      }
    });
  }
}
