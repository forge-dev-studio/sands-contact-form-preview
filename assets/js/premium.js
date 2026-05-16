/**
 * Premium Enhancements JavaScript
 * Scroll animations, counters, and interactive effects
 */

document.addEventListener('DOMContentLoaded', () => {

    // ========== SCROLL REVEAL ANIMATION ==========
    const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // ========== ANIMATED COUNTERS ==========
    const counters = document.querySelectorAll('.stat-number[data-target]');
    const counterSpeed = 200; // Lower = faster

    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText.replace(/\D/g, '');
        const increment = target / counterSpeed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment).toLocaleString() + '+';
            setTimeout(() => animateCounter(counter), 1);
        } else {
            counter.innerText = target.toLocaleString() + '+';
        }
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counter.innerText = '0';
        counterObserver.observe(counter);
    });

    // ========== PARALLAX EFFECT ==========
    const parallaxBg = document.querySelector('.hero-parallax');
    if (parallaxBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            parallaxBg.style.backgroundPositionY = scrolled * 0.5 + 'px';
        });
    }

    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // ========== HEADER SCROLL STATE ==========
    const header = document.querySelector('.site-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ========== TYPING EFFECT FOR HERO (Optional) ==========
    const typingEl = document.querySelector('.typing-effect');
    if (typingEl) {
        const text = typingEl.dataset.text;
        const speed = 80;
        let i = 0;
        typingEl.textContent = '';

        const typeWriter = () => {
            if (i < text.length) {
                typingEl.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            }
        };
        typeWriter();
    }

});
