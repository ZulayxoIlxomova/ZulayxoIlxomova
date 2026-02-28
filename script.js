/* ========================================================
   WARM DATA — Portfolio JS for Zulayho Ilhomova
   Language toggle, animations, navigation, form handling
   ======================================================== */

// =====================================================
// THEME TOGGLE (global — called via onclick)
// =====================================================
function toggleTheme() {
  var html = document.documentElement;
  var current = html.getAttribute('data-theme') || 'light';
  var next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);

  var btn = document.getElementById('themeToggle');
  if (btn) {
    btn.textContent = next === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
  }
}

// Apply saved theme on load (before paint)
(function () {
  var saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  // Update icon once DOM is ready
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.textContent = saved === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
    }
  });
})();

(function () {
  'use strict';

  // ---- State ----
  let currentLang = 'uz';
  let navOpen = false;

  // ---- DOM refs ----
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  // =====================================================
  // LANGUAGE TOGGLE
  // =====================================================
  function setLanguage(lang) {
    currentLang = lang;
    langLabel.textContent = lang === 'uz' ? 'EN' : "O'Z";
    document.documentElement.lang = lang === 'uz' ? 'uz' : 'en';

    document.querySelectorAll('[data-uz][data-en]').forEach(function (el) {
      var text = lang === 'uz' ? el.getAttribute('data-uz') : el.getAttribute('data-en');
      if (text !== null) {
        el.textContent = text;
      }
    });
  }

  langToggle.addEventListener('click', function () {
    var newLang = currentLang === 'uz' ? 'en' : 'uz';
    setLanguage(newLang);
  });

  // =====================================================
  // MOBILE NAV
  // =====================================================
  function toggleNav() {
    navOpen = !navOpen;
    navToggle.classList.toggle('open', navOpen);
    navLinks.classList.toggle('open', navOpen);
    document.body.style.overflow = navOpen ? 'hidden' : '';
  }

  navToggle.addEventListener('click', toggleNav);

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (navOpen) toggleNav();
    });
  });

  // =====================================================
  // NAVBAR SCROLL
  // =====================================================
  var lastScroll = 0;

  function handleScroll() {
    var scrollY = window.pageYOffset;
    navbar.classList.toggle('scrolled', scrollY > 40);
    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // =====================================================
  // ACTIVE NAV LINK
  // =====================================================
  var sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    var scrollPos = window.pageYOffset + 120;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');

      var link = navLinks.querySelector('a[href="#' + id + '"]');
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // =====================================================
  // INTERSECTION OBSERVER — Reveal animations
  // =====================================================
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // =====================================================
  // SKILLS BAR CHART ANIMATION
  // =====================================================
  var chartBars = document.querySelectorAll('.chart-bar');

  if ('IntersectionObserver' in window) {
    var chartObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // Stagger animation
            var bars = entry.target.querySelectorAll('.chart-bar');
            bars.forEach(function (bar, index) {
              setTimeout(function () {
                bar.classList.add('animated');
              }, index * 100);
            });
            chartObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    var skillsChart = document.querySelector('.skills-chart');
    if (skillsChart) {
      chartObserver.observe(skillsChart);
    }
  } else {
    chartBars.forEach(function (bar) {
      bar.classList.add('animated');
    });
  }

  // =====================================================
  // HERO COUNTER ANIMATION
  // =====================================================
  function animateCounters() {
    var counters = document.querySelectorAll('.stat-number[data-count]');

    counters.forEach(function (counter) {
      var target = parseInt(counter.getAttribute('data-count'), 10);
      var current = 0;
      var increment = Math.max(1, Math.floor(target / 30));
      var duration = 1500;
      var stepTime = duration / (target / increment);

      function updateCount() {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          return;
        }
        counter.textContent = current;
        setTimeout(updateCount, stepTime);
      }

      updateCount();
    });
  }

  // Trigger counters when hero is visible
  if ('IntersectionObserver' in window) {
    var heroSection = document.getElementById('hero');
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setTimeout(animateCounters, 500);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (heroSection) {
      counterObserver.observe(heroSection);
    }
  } else {
    animateCounters();
  }

  // =====================================================
  // CONTACT FORM
  // =====================================================
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = contactForm.querySelector('#name').value.trim();
      var email = contactForm.querySelector('#email').value.trim();
      var message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        showFormStatus(
          currentLang === 'uz'
            ? 'Iltimos, barcha maydonlarni to\'ldiring.'
            : 'Please fill in all fields.',
          'error'
        );
        return;
      }

      // Email validation
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormStatus(
          currentLang === 'uz'
            ? 'Iltimos, to\'g\'ri email kiriting.'
            : 'Please enter a valid email address.',
          'error'
        );
        return;
      }

      // Simulate sending
      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = currentLang === 'uz' ? 'Yuborilmoqda...' : 'Sending...';

      setTimeout(function () {
        showFormStatus(
          currentLang === 'uz'
            ? 'Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beraman.'
            : 'Your message has been sent successfully! I will respond soon.',
          'success'
        );
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 1500);
    });
  }

  function showFormStatus(msg, type) {
    formStatus.textContent = msg;
    formStatus.className = 'form-status ' + type;

    setTimeout(function () {
      formStatus.textContent = '';
      formStatus.className = 'form-status';
    }, 5000);
  }

  // =====================================================
  // SMOOTH SCROLL (enhanced for Safari)
  // =====================================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offsetTop = target.offsetTop - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'), 10);
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth',
        });
      }
    });
  });

  // =====================================================
  // KEYBOARD ACCESSIBILITY
  // =====================================================
  document.addEventListener('keydown', function (e) {
    // Close mobile nav on Escape
    if (e.key === 'Escape' && navOpen) {
      toggleNav();
    }
  });

  // =====================================================
  // PERFORMANCE: Debounced resize handler
  // =====================================================
  var resizeTimeout;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      // Close mobile nav on resize to desktop
      if (window.innerWidth > 768 && navOpen) {
        toggleNav();
      }
    }, 250);
  });

})();
