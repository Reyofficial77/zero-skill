/* ==========================================================================
   Zero Skill Landing Page - Interactive Behavior
   Features: F-01 (Mobile Nav), F-05 (Copy Clipboard), F-06 (Contact Form),
             F-07 (Scroll Spy), F-08 (Install Tabs), Subtle Scroll Reveal
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Menu (F-01)
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const navMobile = document.getElementById('nav-mobile');

  function setMobileMenu(open) {
    if (!menuToggle || !navMobile) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    navMobile.hidden = !open;
  }

  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        menuToggle.getAttribute('aria-expanded') === 'true' &&
        !navMobile.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Copy to Clipboard Helper (F-05)
     ------------------------------------------------------------------------ */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  }

  function showCopiedState(button, originalLabel) {
    button.textContent = 'Tersalin!';
    button.classList.add('is-copied');

    window.clearTimeout(Number(button.dataset.copyTimer || 0));
    const timer = window.setTimeout(() => {
      button.textContent = originalLabel;
      button.classList.remove('is-copied');
    }, 2000);
    button.dataset.copyTimer = String(timer);
  }

  document.querySelectorAll('[data-copy]').forEach((button) => {
    const originalLabel = button.textContent.trim();
    button.addEventListener('click', async () => {
      try {
        await copyText(button.dataset.copy || '');
        showCopiedState(button, originalLabel);
      } catch {
        button.textContent = 'Gagal menyalin';
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Install Command Tabs & Copy (F-05 & F-08)
     ------------------------------------------------------------------------ */
  const INSTALL_COMMANDS = {
    all: [
      'git clone https://github.com/Reyofficial77/zero-prd.git',
      'git clone https://github.com/Reyofficial77/zero-design.git',
      'git clone https://github.com/Reyofficial77/zero-code.git',
    ].join('\n'),
    'zero-prd': 'git clone https://github.com/Reyofficial77/zero-prd.git',
    'zero-design': 'git clone https://github.com/Reyofficial77/zero-design.git',
    'zero-code': 'git clone https://github.com/Reyofficial77/zero-code.git',
  };

  const tabButtons = document.querySelectorAll('.tab-btn[data-skill]');
  const codeContent = document.getElementById('install-code-content');
  const installCopyBtn = document.getElementById('install-copy-btn');
  let activeSkillKey = 'all';

  if (tabButtons.length && codeContent) {
    tabButtons.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.skill || 'all';
        if (!INSTALL_COMMANDS[key]) return;

        activeSkillKey = key;
        tabButtons.forEach((btn) => {
          btn.setAttribute('aria-selected', String(btn === tab));
        });
        codeContent.textContent = INSTALL_COMMANDS[key];
      });
    });
  }

  if (installCopyBtn) {
    const originalLabel = installCopyBtn.textContent.trim();
    installCopyBtn.addEventListener('click', async () => {
      try {
        await copyText(INSTALL_COMMANDS[activeSkillKey]);
        showCopiedState(installCopyBtn, originalLabel);
      } catch {
        installCopyBtn.textContent = 'Gagal menyalin';
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Static Contact Form Validation & Mailto (F-06)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById('contact-name'),
        error: document.getElementById('error-name'),
        validate: (val) => (val.trim().length >= 2 ? '' : 'Masukkan nama minimal 2 karakter.'),
      },
      email: {
        input: document.getElementById('contact-email'),
        error: document.getElementById('error-email'),
        validate: (val) => {
          const trimmed = val.trim();
          if (!trimmed) return 'Alamat email wajib diisi.';
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailPattern.test(trimmed) ? '' : 'Format alamat email tidak valid.';
        },
      },
      message: {
        input: document.getElementById('contact-message'),
        error: document.getElementById('error-message'),
        validate: (val) => (val.trim().length >= 10 ? '' : 'Tuliskan pesan minimal 10 karakter.'),
      },
    };

    function validateField(key) {
      const field = fields[key];
      if (!field || !field.input || !field.error) return true;
      const message = field.validate(field.input.value);
      field.error.textContent = message;
      field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
      return !message;
    }

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (!field.input) return;
      field.input.addEventListener('blur', () => {
        if (field.input.value.trim().length > 0) {
          validateField(key);
        }
      });
      field.input.addEventListener('input', () => {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          validateField(key);
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const results = Object.keys(fields).map((key) => ({
        key,
        valid: validateField(key),
      }));

      const firstInvalid = results.find((item) => !item.valid);
      if (firstInvalid) {
        if (formStatus) formStatus.hidden = true;
        fields[firstInvalid.key].input.focus();
        return;
      }

      const senderName = fields.name.input.value.trim();
      const senderEmail = fields.email.input.value.trim();
      const senderMessage = fields.message.input.value.trim();

      const title = encodeURIComponent(`[Kontak] Pesan dari ${senderName}`);
      const body = encodeURIComponent(
        `Nama: ${senderName}\nEmail: ${senderEmail}\n\nPesan:\n${senderMessage}`
      );
      const issueUrl = `https://github.com/Reyofficial77/zero-skill/issues/new?title=${title}&body=${body}`;

      if (formStatus) {
        formStatus.textContent =
          'Pesan valid! Tab baru GitHub Issues dibuka untuk mengirim pesan Anda.';
        formStatus.hidden = false;
      }

      window.open(issueUrl, '_blank', 'noopener,noreferrer');
      contactForm.reset();
      Object.keys(fields).forEach((key) => {
        fields[key].input.setAttribute('aria-invalid', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Active Navigation Highlight - Scroll Spy (F-07)
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link[href^="#"]');

  function setActiveNav(sectionId) {
    allNavLinks.forEach((link) => {
      const isCurrent = link.getAttribute('href') === `#${sectionId}`;
      if (isCurrent) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     6. Subtle Scroll Reveal (respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }
})();
