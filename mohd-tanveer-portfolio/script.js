/**
 * Mohd Tanveer — Personal Portfolio Interactive Script
 * Pure Vanilla JavaScript (ES6+)
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==================== DOM REFERENCES ==================== */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTop');
  const currentYearEl = document.getElementById('currentYear');

  // Navigation & Drawer
  const navToggleBtn = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerCloseBtn = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const allNavLinks = document.querySelectorAll('.desktop-nav .nav-link, .drawer-link');
  const observedSections = document.querySelectorAll('.section-observer');

  // Hero Typing & Resume Placeholder
  const typingTextEl = document.getElementById('typingText');
  const downloadResumeBtn = document.getElementById('downloadResumeBtn');

  // Skills Filter
  const filterTabs = document.querySelectorAll('.filter-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  // Projects & Modal
  const pendingActionBtns = document.querySelectorAll('[data-pending-action]');
  const projectDetailBtns = document.querySelectorAll('.project-detail-btn');
  const infoModalBackdrop = document.getElementById('infoModalBackdrop');
  const modalTitleEl = document.getElementById('modalTitle');
  const modalBodyEl = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalAcknowledgeBtn = document.getElementById('modalAcknowledgeBtn');

  // Contact & Toast
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  const contactForm = document.getElementById('contactForm');
  const formStatusEl = document.getElementById('formStatus');
  const toastContainer = document.getElementById('toastContainer');

  /* ==================== 1. DYNAMIC COPYRIGHT YEAR ==================== */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ==================== 2. TOAST NOTIFICATION SYSTEM ==================== */
  function showToast(message, variant = 'success') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${variant}`;
    toast.setAttribute('role', 'status');

    const textSpan = document.createElement('span');
    textSpan.textContent = message;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.textContent = '×';

    closeBtn.addEventListener('click', () => {
      toast.remove();
    });

    toast.appendChild(textSpan);
    toast.appendChild(closeBtn);
    toastContainer.appendChild(toast);

    window.setTimeout(() => {
      if (toast.isConnected) {
        toast.remove();
      }
    }, 4500);
  }

  /* ==================== 3. DYNAMIC TOGGLE MOBILE NAVIGATION DRAWER ==================== */
  let isDrawerOpen = false;

  function openMobileDrawer() {
    if (!mobileDrawer || !drawerOverlay || !navToggleBtn) return;
    isDrawerOpen = true;
    mobileDrawer.classList.add('is-open');
    drawerOverlay.classList.add('is-open');
    navToggleBtn.classList.add('is-open');
    document.body.classList.add('no-scroll');

    navToggleBtn.setAttribute('aria-expanded', 'true');
    navToggleBtn.setAttribute('aria-label', 'Close navigation menu');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    drawerOverlay.setAttribute('aria-hidden', 'false');

    if (drawerCloseBtn) {
      drawerCloseBtn.focus();
    }
  }

  function closeMobileDrawer(restoreFocus = false) {
    if (!mobileDrawer || !drawerOverlay || !navToggleBtn || !isDrawerOpen) return;
    isDrawerOpen = false;
    mobileDrawer.classList.remove('is-open');
    drawerOverlay.classList.remove('is-open');
    navToggleBtn.classList.remove('is-open');
    document.body.classList.remove('no-scroll');

    navToggleBtn.setAttribute('aria-expanded', 'false');
    navToggleBtn.setAttribute('aria-label', 'Open navigation menu');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    drawerOverlay.setAttribute('aria-hidden', 'true');

    if (restoreFocus) {
      navToggleBtn.focus();
    }
  }

  if (navToggleBtn) {
    navToggleBtn.addEventListener('click', () => {
      if (isDrawerOpen) {
        closeMobileDrawer(true);
      } else {
        openMobileDrawer();
      }
    });
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', () => closeMobileDrawer(true));
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', () => closeMobileDrawer(true));
  }

  // Outside-click safety listener when drawer is open
  document.addEventListener('click', (event) => {
    if (!isDrawerOpen || !mobileDrawer || !navToggleBtn) return;
    const clickedInsideDrawer = mobileDrawer.contains(event.target);
    const clickedToggle = navToggleBtn.contains(event.target);
    if (!clickedInsideDrawer && !clickedToggle) {
      closeMobileDrawer(false);
    }
  });

  // Close drawer after clicking any drawer navigation link
  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileDrawer(false);
    });
  });

  // Auto-close mobile drawer if viewport resizes to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && isDrawerOpen) {
      closeMobileDrawer(false);
    }
  });

  /* ==================== 4. SMOOTH SCROLLING & ACTIVE NAV DETECTION ==================== */
  function setActiveNavSection(sectionId) {
    allNavLinks.forEach((link) => {
      const matches = link.dataset.section === sectionId;
      link.classList.toggle('active', matches);
      if (matches) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  // Smooth scrolling for in-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });

      const targetId = target.getAttribute('id');
      if (targetId && Array.from(desktopNavLinks).some((l) => l.dataset.section === targetId)) {
        setActiveNavSection(targetId);
      }
    });
  });

  // Deterministic Scrollspy based on scroll position
  function updateActiveNavOnScroll() {
    if (observedSections.length === 0) return;

    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    const viewportBottom = scrollPosition + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // If user scrolled to bottom of page, highlight Contact
    if (viewportBottom >= docHeight - 24) {
      setActiveNavSection('contact');
      return;
    }

    const probeY = scrollPosition + (siteHeader ? siteHeader.offsetHeight : 76) + 120;
    let currentSectionId = observedSections[0].getAttribute('id') || 'home';

    observedSections.forEach((section) => {
      if (probeY >= section.offsetTop) {
        currentSectionId = section.getAttribute('id') || currentSectionId;
      }
    });

    setActiveNavSection(currentSectionId);
  }

  /* ==================== 5. SCROLL PROGRESS, HEADER STATE & BACK TO TOP ==================== */
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollTop > 20);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollTop > 380);
    }

    updateActiveNavOnScroll();
    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ==================== 6. ANIMATED TYPING EFFECT ==================== */
  if (typingTextEl) {
    const roles = [
      'Aspiring Full Stack Developer',
      'AI Enthusiast',
      'Software Developer',
    ];

    if (prefersReducedMotion) {
      typingTextEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = roles[0].length;
      let isDeleting = true;

      const tickTyping = () => {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
          charIndex -= 1;
          typingTextEl.textContent = currentRole.slice(0, charIndex);

          if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            window.setTimeout(tickTyping, 320);
            return;
          }
          window.setTimeout(tickTyping, 42);
        } else {
          charIndex += 1;
          typingTextEl.textContent = currentRole.slice(0, charIndex);

          if (charIndex === currentRole.length) {
            isDeleting = true;
            window.setTimeout(tickTyping, 1850);
            return;
          }
          window.setTimeout(tickTyping, 72);
        }
      };

      window.setTimeout(tickTyping, 1800);
    }
  }

  /* ==================== 7. SCROLL REVEAL ANIMATIONS ==================== */
  const revealElements = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.revealDelay || 0);
          if (delay > 0) {
            entry.target.style.transitionDelay = `${delay}ms`;
          }
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ==================== 8. PREMIUM BUTTON HOVER SPOTLIGHT ==================== */
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('pointermove', (event) => {
      const rect = btn.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--mx', `${x}%`);
      btn.style.setProperty('--my', `${y}%`);
    });
  });

  /* ==================== 9. SKILLS CATEGORY FILTER ==================== */
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selectedFilter = tab.dataset.filter;

      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const matches = selectedFilter === 'all' || card.dataset.category === selectedFilter;
        card.classList.toggle('is-hidden', !matches);
        if (matches) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ==================== 10. ACCESSIBLE MODAL DIALOG (RESUME & PROJECT OVERVIEW) ==================== */
  let lastFocusedBeforeModal = null;

  function openModal(title, paragraphs, listItems = []) {
    if (!infoModalBackdrop || !modalTitleEl || !modalBodyEl) return;
    lastFocusedBeforeModal = document.activeElement;

    modalTitleEl.textContent = title;
    modalBodyEl.innerHTML = '';

    paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      modalBodyEl.appendChild(p);
    });

    if (listItems.length > 0) {
      const ul = document.createElement('ul');
      listItems.forEach((itemText) => {
        const li = document.createElement('li');
        li.textContent = itemText;
        ul.appendChild(li);
      });
      modalBodyEl.appendChild(ul);
    }

    infoModalBackdrop.classList.add('is-open');
    infoModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeModal() {
    if (!infoModalBackdrop || !infoModalBackdrop.classList.contains('is-open')) return;
    infoModalBackdrop.classList.remove('is-open');
    infoModalBackdrop.setAttribute('aria-hidden', 'true');
    if (!isDrawerOpen) {
      document.body.classList.remove('no-scroll');
    }
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalAcknowledgeBtn) modalAcknowledgeBtn.addEventListener('click', closeModal);
  if (infoModalBackdrop) {
    infoModalBackdrop.addEventListener('click', (event) => {
      if (event.target === infoModalBackdrop) closeModal();
    });
  }

  // Global Escape Key Handler (Drawer + Modal)
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (infoModalBackdrop && infoModalBackdrop.classList.contains('is-open')) {
      closeModal();
      return;
    }
    if (isDrawerOpen) {
      closeMobileDrawer(true);
    }
  });

  // Resume Download Toast Feedback (native <a download> handles file download)
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', () => {
      showToast('Downloading Mohd-Tanveer-Resume.pdf...', 'success');
    });
  }

  // Pending Project Action Buttons
  pendingActionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const msg = btn.dataset.pendingAction || 'This project link is currently a placeholder.';
      showToast(msg, 'info');
    });
  });

  // Project Overview Modal Data (strictly factual, no invented metrics)
  const projectDetailsData = {
    'skin-cancer': {
      title: 'Skin Cancer Detection Using AI',
      paragraphs: [
        'An AI-powered project that uses deep learning and computer vision techniques to analyze skin lesion images and assist in identifying potential skin cancer patterns.',
        'Note: Built strictly as an academic and technical exploration project. It does not claim clinical validation, diagnostic accuracy, or medical certification.',
      ],
      items: [
        'Core Technologies: Python, Deep Learning, Computer Vision, Artificial Intelligence',
        'Focus: Lesion image pattern analysis workflow',
        'Links Status: Repository & Live Demo URLs pending publication',
      ],
    },
    'driver-drowsiness': {
      title: 'Driver Drowsiness Detection Using AI',
      paragraphs: [
        'An AI-based driver drowsiness detection system designed to monitor driver alertness and identify signs of fatigue using computer vision techniques.',
      ],
      items: [
        'Core Technologies: Python, Artificial Intelligence, Computer Vision, Machine Learning',
        'Focus: Real-time alertness monitoring and visual fatigue sign detection concepts',
        'Links Status: Repository & Live Demo URLs pending publication',
      ],
    },
  };

  projectDetailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.project;
      const details = projectDetailsData[key];
      if (!details) return;
      openModal(details.title, details.paragraphs, details.items);
    });
  });

  /* ==================== 11. COPY EMAIL & PHONE NUMBER BUTTONS ==================== */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'mdtanveer.tajuddin123@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: mdtanveer.tajuddin123@gmail.com', 'success');
      } catch {
        showToast('Email: mdtanveer.tajuddin123@gmail.com', 'info');
      }
    });
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', async () => {
      const phoneNumber = '+91 7795398835';
      try {
        await navigator.clipboard.writeText(phoneNumber);
        showToast('Phone number copied: +91 7795398835', 'success');
      } catch {
        showToast('Phone number: +91 7795398835', 'info');
      }
    });
  }

  /* ==================== 12. CONTACT FORM VALIDATION (HONEST STATIC MODE) ==================== */
  if (contactForm) {
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('emailAddress');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    const fullNameErr = document.getElementById('fullNameError');
    const emailErr = document.getElementById('emailAddressError');
    const subjectErr = document.getElementById('subjectError');
    const messageErr = document.getElementById('messageError');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(inputEl, errorEl, message) {
      if (!inputEl || !errorEl) return;
      if (message) {
        inputEl.classList.add('is-invalid');
        inputEl.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
      } else {
        inputEl.classList.remove('is-invalid');
        inputEl.removeAttribute('aria-invalid');
        errorEl.textContent = '';
      }
    }

    function validateField(inputEl) {
      if (!inputEl) return true;
      const value = inputEl.value.trim();

      if (inputEl === fullNameInput) {
        if (!value) {
          setFieldError(inputEl, fullNameErr, 'Full name is required.');
          return false;
        }
        if (value.length < 2) {
          setFieldError(inputEl, fullNameErr, 'Please enter at least 2 characters.');
          return false;
        }
        setFieldError(inputEl, fullNameErr, '');
        return true;
      }

      if (inputEl === emailInput) {
        if (!value) {
          setFieldError(inputEl, emailErr, 'Email address is required.');
          return false;
        }
        if (!emailRegex.test(value)) {
          setFieldError(inputEl, emailErr, 'Please enter a valid email address.');
          return false;
        }
        setFieldError(inputEl, emailErr, '');
        return true;
      }

      if (inputEl === subjectInput) {
        if (!value) {
          setFieldError(inputEl, subjectErr, 'Subject is required.');
          return false;
        }
        if (value.length < 3) {
          setFieldError(inputEl, subjectErr, 'Subject must be at least 3 characters.');
          return false;
        }
        setFieldError(inputEl, subjectErr, '');
        return true;
      }

      if (inputEl === messageInput) {
        if (!value) {
          setFieldError(inputEl, messageErr, 'Please enter your message.');
          return false;
        }
        if (value.length < 10) {
          setFieldError(inputEl, messageErr, 'Message should be at least 10 characters long.');
          return false;
        }
        setFieldError(inputEl, messageErr, '');
        return true;
      }

      return true;
    }

    [fullNameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateField(input);
        }
      });
    });

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const validName = validateField(fullNameInput);
      const validEmail = validateField(emailInput);
      const validSubject = validateField(subjectInput);
      const validMessage = validateField(messageInput);

      if (!validName || !validEmail || !validSubject || !validMessage) {
        if (formStatusEl) {
          formStatusEl.hidden = false;
          formStatusEl.className = 'form-status error';
          formStatusEl.textContent = 'Please correct the highlighted fields before submitting.';
        }
        showToast('Please fix the validation errors in the contact form.', 'warn');
        return;
      }

      const senderName = fullNameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const subjectText = subjectInput.value.trim();
      const messageText = messageInput.value.trim();

      // Optional: set a real Formspree / Web3Forms endpoint URL here to enable direct email submission
      const FORM_ENDPOINT = '';
      const submitBtn = document.getElementById('submitFormBtn');
      const submitLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;

      if (FORM_ENDPOINT) {
        try {
          if (submitBtn) submitBtn.disabled = true;
          if (submitLabel) submitLabel.textContent = 'Sending...';

          const response = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: senderName,
              email: senderEmail,
              subject: subjectText,
              message: messageText,
            }),
          });

          if (!response.ok) {
            throw new Error('Submission request failed');
          }

          if (formStatusEl) {
            formStatusEl.hidden = false;
            formStatusEl.className = 'form-status success';
            formStatusEl.textContent = `Thanks, ${senderName}! Your message has been sent successfully.`;
          }
          showToast('Message sent successfully!', 'success');
          contactForm.reset();
        } catch {
          if (formStatusEl) {
            formStatusEl.hidden = false;
            formStatusEl.className = 'form-status error';
            formStatusEl.textContent = 'Could not send via the configured form endpoint. Please try WhatsApp or LinkedIn below.';
          }
          showToast('Form submission failed. Please use WhatsApp or LinkedIn.', 'warn');
        } finally {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = 'Send Message';
        }
        return;
      }

      // Direct client-side delivery via WhatsApp (+91 7795398835) / Copy / LinkedIn (no email backend configured)
      const formattedMessage = [
        `Hello Mohd Tanveer,`,
        ``,
        `Name: ${senderName}`,
        `Email: ${senderEmail}`,
        `Subject: ${subjectText}`,
        ``,
        `Message:`,
        messageText,
      ].join('\n');

      const whatsappUrl = `https://wa.me/917795398835?text=${encodeURIComponent(formattedMessage)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      if (formStatusEl) {
        formStatusEl.hidden = false;
        formStatusEl.className = 'form-status success';
        formStatusEl.textContent = `Thanks, ${senderName}`;
      }

      showToast(`Thanks, ${senderName}`, 'success');
      contactForm.reset();
    });
  }
});
