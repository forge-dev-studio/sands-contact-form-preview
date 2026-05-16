document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const body = document.body;

  // Function to close mobile menu
  function closeMobileMenu() {
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      mobileToggle.classList.remove('active');
      body.classList.remove('menu-open');
    }
  }

  // Function to open mobile menu
  function openMobileMenu() {
    if (navLinks) {
      navLinks.classList.add('open');
      mobileToggle.classList.add('active');
      body.classList.add('menu-open');
    }
  }

  if (mobileToggle && navLinks) {
    // Toggle menu on hamburger click
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navLinks.classList.contains('open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close menu when clicking a nav link (delegated for dynamic dropdown links)
    navLinks.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;
      // Don't close menu when tapping the Services dropdown trigger on mobile
      if (link.parentElement && link.parentElement.classList.contains('nav-dropdown') && link === link.parentElement.firstElementChild && window.innerWidth <= 768) {
        return;
      }
      closeMobileMenu();
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !mobileToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMobileMenu();
        mobileToggle.focus(); // Return focus to toggle button
      }
    });

    // Handle window resize - close menu if window becomes desktop size
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > 768) {
          closeMobileMenu();
        }
      }, 100);
    });
  }

  // Services link - simple direct link, no dropdown

  // Parcel Tool link removed from nav

  // Active Link Highlighting
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.nav-links a');

  navItems.forEach(link => {
    if (link.getAttribute('href') === currentPath || (currentPath === '/' && link.getAttribute('href') === '/')) {
      link.classList.add('active');
    }
  });

  // Header Scroll Effect (Glassmorphism enhancement)
  const header = document.querySelector('.site-header');
  let scrolled = false;

  function handleScroll() {
    if (window.scrollY > 50 && !scrolled) {
      scrolled = true;
      header.classList.add('scrolled');
      header.style.boxShadow = 'var(--shadow-md)';
    } else if (window.scrollY <= 50 && scrolled) {
      scrolled = false;
      header.classList.remove('scrolled');
      header.style.boxShadow = 'none';
    }
  }

  // Use passive event listener for better scroll performance
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Smooth scroll for anchor links (mobile-friendly)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          closeMobileMenu();

          // Calculate offset for fixed header
          const headerHeight = header ? header.offsetHeight : 0;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Touch feedback for interactive elements
  if ('ontouchstart' in window) {
    document.querySelectorAll('.btn, .service-card, .service-card-premium, .quick-nav-item').forEach(element => {
      element.addEventListener('touchstart', function () {
        this.classList.add('touch-active');
      }, { passive: true });

      element.addEventListener('touchend', function () {
        this.classList.remove('touch-active');
      }, { passive: true });
    });
  }

  // Handle Contact Form Submission to GHL Webhook
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      // Prevent double submissions
      submitBtn.innerHTML = 'Sending...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      const payload = {
        firstName: document.getElementById('firstName')?.value || '',
        lastName: document.getElementById('lastName')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        county: document.getElementById('county')?.value || '',
        jobScope: document.getElementById('jobScope')?.value || '',
        timeline: document.getElementById('timeline')?.value || '',
        propertyAddress: document.getElementById('propertyAddress')?.value || '',
        message: document.getElementById('message')?.value || ''
      };

      try {
        const response = await fetch('https://us-central1-studio-3250918761-4550d.cloudfunctions.net/sssFormSubmit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok && data.success) {
          submitBtn.innerHTML = 'Request Sent Successfully!';
          submitBtn.style.backgroundColor = '#4CAF50';
          submitBtn.style.borderColor = '#4CAF50';
          submitBtn.style.color = '#fff';
          submitBtn.style.opacity = '1';
          contactForm.reset();
        } else {
          throw new Error(data.error || 'Submission failed');
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        submitBtn.innerHTML = 'Error - Please Call 678-873-3119';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';

        // Reset button after 6 seconds so user has time to see the number
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
        }, 6000);
      }
    });
  }
});
