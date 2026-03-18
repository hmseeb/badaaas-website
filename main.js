/**
 * BadAaaS — Main JavaScript
 * Handles: Navigation, Scroll Reveal, Stat Counters, FAQ Accordion, Mobile Menu
 */

(function () {
  'use strict';

  /* ============================================================
     1. NAVIGATION — scroll state + active link tracking
     ============================================================ */
  function initNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    const onScroll = () => {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* ============================================================
     2. MOBILE MENU
     ============================================================ */
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!hamburger || !mobileMenu) return;

    const navLinks = mobileMenu.querySelectorAll('a');

    function open() {
      hamburger.classList.add('open');
      mobileMenu.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
      if (mobileMenu.classList.contains('open')) {
        close();
      } else {
        open();
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', close);
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        close();
        hamburger.focus();
      }
    });
  }

  /* ============================================================
     3. SCROLL REVEAL — Intersection Observer
     ============================================================ */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    reveals.forEach(el => observer.observe(el));
  }

  /* ============================================================
     4. STAT COUNTERS — animate numbers when in view
     ============================================================ */
  function initCounters() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    if (!statNumbers.length) return;

    function animateCount(el) {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const decimal = parseInt(el.dataset.decimal) || 0;
      const duration = 1800;
      const startTime = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        el.textContent = prefix + current.toFixed(decimal) + suffix;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = prefix + target.toFixed(decimal) + suffix;
        }
      }

      requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(el => observer.observe(el));
  }

  /* ============================================================
     5. FAQ ACCORDION
     ============================================================ */
  function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close all other items
        faqItems.forEach(other => {
          if (other !== item && other.classList.contains('open')) {
            other.classList.remove('open');
            const otherBtn = other.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle this item
        if (isOpen) {
          item.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      // Keyboard: Enter and Space already work on button
    });
  }

  /* ============================================================
     6. SMOOTH SCROLL for anchor links (Safari fallback)
     ============================================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        const navHeight = document.getElementById('nav')?.offsetHeight || 72;
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth',
        });
      });
    });
  }

  /* ============================================================
     7. HERO PARALLAX — subtle depth on scroll
     ============================================================ */
  function initHeroParallax() {
    const heroGlow = document.querySelector('.hero-glow');
    const heroGrid = document.querySelector('.hero-grid-bg');
    if (!heroGlow && !heroGrid) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY > window.innerHeight) return; // only in hero range

      if (heroGlow) {
        heroGlow.style.transform = `translateX(-50%) translateY(${scrollY * 0.3}px)`;
      }
      if (heroGrid) {
        heroGrid.style.transform = `translateY(${scrollY * 0.1}px)`;
      }
    }, { passive: true });
  }

  /* ============================================================
     8. CARD HOVER GLOW — subtle mouse tracking
     ============================================================ */
  function initCardGlow() {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.removeProperty('--mouse-x');
        card.style.removeProperty('--mouse-y');
      });
    });
  }

  /* ============================================================
     9. ACTIVE NAV LINK — highlight based on scroll position
     ============================================================ */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id], div[id="social-proof"]');
    const navLinks = document.querySelectorAll('.nav-links a');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
              const href = link.getAttribute('href');
              if (href === `#${id}`) {
                link.style.color = 'var(--accent)';
              } else {
                link.style.color = '';
              }
            });
          }
        });
      },
      {
        threshold: 0.4,
        rootMargin: '-80px 0px -40% 0px',
      }
    );

    sections.forEach(sec => observer.observe(sec));
  }

  /* ============================================================
     10. PROCESS STEP ANIMATION — stagger on scroll
     ============================================================ */
  function initProcessSteps() {
    const steps = document.querySelectorAll('.process-step');
    if (!steps.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            steps.forEach((step, i) => {
              setTimeout(() => {
                step.style.opacity = '1';
                step.style.transform = 'translateY(0)';
              }, i * 150);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    // Set initial state
    steps.forEach(step => {
      step.style.opacity = '0';
      step.style.transform = 'translateY(24px)';
      step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const timeline = document.querySelector('.process-timeline');
    if (timeline) observer.observe(timeline);
  }

  /* ============================================================
     INIT — run everything on DOMContentLoaded
     ============================================================ */
  function init() {
    initNav();
    initMobileMenu();
    initScrollReveal();
    initCounters();
    initFAQ();
    initSmoothScroll();
    initHeroParallax();
    initCardGlow();
    initActiveNav();
    initProcessSteps();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
