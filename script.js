document.documentElement.classList.add('js-enabled');

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Mobile Menu Toggle
    const setMobileMenuOpen = (isOpen) => {
        if (!navToggle || !mobileMenu) return;
        navToggle.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.hidden = !isOpen;
    };

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            setMobileMenuOpen(!expanded);
        });

        mobileLinks.forEach((link) => {
            link.addEventListener('click', () => setMobileMenuOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                setMobileMenuOpen(false);
            }
        });
    }

    // Sticky Navbar Elevation & Active Section Highlight
    const projectCards = document.querySelectorAll('.projects-grid .project-card');
    const appliedRowCard = projectCards.length >= 3 ? projectCards[2] : null;

    const observedTargets = [
        { id: 'projects', el: document.getElementById('projects') },
        { id: 'research', el: document.getElementById('research') },
        { id: 'projects', el: appliedRowCard },
        { id: 'skills', el: document.getElementById('skills') },
        { id: 'education', el: document.getElementById('education') },
        { id: 'contact', el: document.getElementById('contact') },
    ].filter((item) => item.el);

    const updateOnScroll = () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 24);
        }

        const scrollOffset = window.scrollY + 150;
        let activeId = '';

        for (const target of observedTargets) {
            const top = target.el.getBoundingClientRect().top + window.scrollY;
            if (scrollOffset >= top) {
                activeId = target.id;
            }
        }

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
            activeId = 'contact';
        }

        navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('active', isActive);
        });
    };

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();

    // Subtle Scroll Reveal
    const revealEls = document.querySelectorAll('.reveal');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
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
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
    }
});
